import assert from 'node:assert/strict';
import { once } from 'node:events';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import express from 'express';
import session from 'express-session';
import { load } from 'cheerio';
import contactRoutes from '../routes/contactRoutes.js';
import { attachCsrfToken } from '../middleware/csrf.js';
import { SITE_FACTS } from '../helpers/siteFacts.js';
import pricing from '../services/pricingService.js';
import pool from '../util/db.js';

test('Testergebnis wechselt DE–EN–DE ohne Ergebnisdaten in URLs oder frischen Kontaktaufrufen', async t => {
  t.mock.method(pool, 'query', async sql => {
    assert.match(sql, /SELECT/);
    return { rows: [] };
  });
  t.mock.method(pricing, 'getPackagesForContactForm', async () => []);
  t.mock.method(pricing, 'getLowestVisiblePackagePriceLabel', async () => '799 €');

  const app = express();
  app.set('view engine', 'ejs');
  Object.assign(app.locals, {
    assetVersion: 'test', siteFacts: SITE_FACTS, navPages: [], navIndustries: [], robots: '',
    canonicalBaseUrl: 'https://example.test', cssAsset: file => '/' + file, escapeJsonForHtml: JSON.stringify
  });
  app.use(express.urlencoded({extended: false}), session({secret: 'test-only-language-switch-session', resave: false, saveUninitialized: false}), attachCsrfToken);
  app.use((req, res, next) => {
    res.locals.currentPathname = req.path;
    next();
  });
  app.use(['/kontakt', '/en/kontakt'], contactRoutes);
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => server.close(resolve)));
  const origin = 'http://127.0.0.1:' + server.address().port;
  const query = new URLSearchParams({
    source: 'website-tester', auditId: 'id-nur-im-formular', domain: 'testprojekt.example',
    scoreBand: 'kritisch', topIssues: 'Langsames Titelbild', projektart: 'webdesign', freitext: 'nicht-weiterreichen'
  });
  let res = await fetch(origin + '/kontakt?' + query);
  const cookie = res.headers.get('set-cookie').split(';')[0];
  for (const [path, text] of [['/en/kontakt', 'Website-Tester-Ergebnis'], ['/kontakt', 'Website Tester result']]) {
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('referrer-policy'), 'no-referrer');
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const $ = load(await res.text());
    const scripts = $('head script').get().map(el => $(el).text());
    const addressScript = scripts.findIndex(script => script.includes('history.replaceState'));
    assert.ok(addressScript >= 0 && addressScript < scripts.findIndex(script => script.includes('googletagmanager.com')));
    const browserAddress = new URL(res.url);
    runInNewContext(scripts[addressScript], {
      location: browserAddress,
      history: {replaceState: (_state, _title, path) => { browserAddress.href = new URL(path, browserAddress).href; }}
    });
    assert.equal(browserAddress.search, '');
    assert.match($('#messageInput').val(), new RegExp(text));
    assert.equal($('#auditExistingWebsiteUrl').val(), 'https://testprojekt.example');
    assert.equal($('#contact-detailed-panel').attr('hidden'), undefined);
    const form = $('header form');
    assert.equal(form.attr('method'), 'post');
    assert.equal(form.attr('action'), path + '#projektanfrage');
    assert.equal(form.attr('rel'), 'noreferrer');
    const body = new URLSearchParams(form.find('input').get().map(el => [$(el).attr('name'), $(el).val()]));
    assert.deepEqual([...body.keys()].sort(), ['_csrf','ansicht','source','domain','scoreBand','topIssues','auditId'].sort());
    assert.equal(body.get('auditId'), 'id-nur-im-formular');
    for (const el of $('a[href], form[action], head link[href], head meta[content]').get()) {
      const url = $(el).attr('href') || $(el).attr('action') || $(el).attr('content');
      assert.doesNotMatch(url, /testprojekt\.example|id-nur-im-formular|Langsames Titelbild|nicht-weiterreichen/);
    }
    const foreign = await fetch(origin + form.attr('action'), {method: 'POST', body});
    assert.equal(foreign.status, 403);
    res = await fetch(origin + form.attr('action'), {method: 'POST', headers: {cookie}, body});
  }
  const de = load(await res.text());
  assert.match(de('#messageInput').val(), /Website-Tester-Ergebnis.*testprojekt\.example.*Langsames Titelbild/);
  const fresh = load(await (await fetch(origin + '/kontakt', {headers: {cookie}})).text());
  assert.equal(fresh('header form').length, 0);
  assert.ok(!fresh('head').text().includes('history.replaceState'));
  assert.equal(fresh('#messageInput').val(), '');
  assert.equal(fresh('#contact-detailed-panel').attr('hidden'), 'hidden');
});
