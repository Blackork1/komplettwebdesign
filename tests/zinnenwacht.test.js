import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { once } from 'node:events';
import express from 'express';
import { load } from 'cheerio';
import { createCssAssetResolver, createPublicAssetResolver } from '../helpers/cssHelper.js';
import { publicSeoMiddleware } from '../middleware/publicSeo.js';
import router from '../routes/zinnenwacht.js';

const locales = ['de', 'en', 'uk', 'fr', 'it', 'es'];

test('Zinnenwacht wird vor Sitzungen und Statistik bereitgestellt', () => {
  const script = readFileSync(new URL('../index.js', import.meta.url), 'utf8');
  const route = script.indexOf("app.use('/zinnenwacht', zinnenwachtRoutes)");
  assert.ok(route > script.indexOf('app.use(publicSeoMiddleware)'));
  assert.ok(route < script.indexOf('app.use(session('));
  assert.ok(route < script.indexOf('app.use(accessLog('));
});

test('Direkte App-Store-Links für Zinnenwacht in sechs Sprachen', async t => {
  const app = express();
  app.set('view engine', 'ejs');
  app.locals.asset = createPublicAssetResolver();
  app.locals.cssAsset = createCssAssetResolver();
  app.use(publicSeoMiddleware);
  app.use('/zinnenwacht', router);
  const server = app.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  const base = 'http://127.0.0.1:' + server.address().port;
  const paths = new Set();
  for (const language of locales) {
    const prefix = '/zinnenwacht/' + (language === 'de' ? '' : language + '/');
    for (const name of ['support', language === 'de' ? 'datenschutz' : 'privacy']) {
      const current = prefix + name;
      const response = await fetch(base + current, { redirect: 'manual' });
      assert.equal(response.status, 200, current);
      assert.equal(response.headers.get('content-language'), language);
      assert.equal(response.headers.get('set-cookie'), null);
      assert.doesNotMatch(response.headers.get('cache-control'), /immutable/);
      const $ = load(await response.text());
      assert.equal($('html').attr('lang'), language);
      assert.equal($('script,iframe,form').length, 0);
      assert.equal($('link[rel=canonical]').attr('href'), 'https://www.komplettwebdesign.de' + current);
      assert.equal($('.zw-picker a').length, 6);
      assert.equal($('.zw-picker a[aria-current]').attr('href'), current);
      assert.equal($('.zw-tabs a[aria-current]').attr('href'), current);
      assert.equal($('a[href^="mailto:"]').attr('href'), 'mailto:kontakt.towerdefense@komplettwebdesign.de');
      assert.equal($('a[href^="tel:"]').length, 0);
      assert.equal($('a[href="/impressum"]').length, 1);
      assert.match($('main').text(), /iCloud/);
      assert.match($('link[rel="stylesheet"]').attr('href'), /^\/zinnenwacht\.min\.css\?v=[0-9a-f]{12}$/);
      assert.equal($('img[width][height]').length, 2);
      if (name === 'support') {
        assert.equal($('.zw-questions details').length, 8);
        assert.equal($('a[href="https://reportaproblem.apple.com/"]').length, 1);
      } else {
        assert.equal($('.zw-policy section').length, 8);
        assert.match($('#web').text(), /IONOS/);
        assert.match($('#contact').text(), /Sören Blocksdorf/);
        assert.match($('#cloud').text(), /CloudKit/);
        $('.zw-toc a').each((_, el) => assert.equal($($(el).attr('href')).length, 1));
      }
      $('.zw-picker a,.zw-tabs a').each((_, el) => paths.add($(el).attr('href')));
    }
  }
  assert.equal(paths.size, 12);
  for (const link of paths) {
    const response = await fetch(base + link, { method: 'HEAD', redirect: 'manual' });
    assert.equal(response.status, 200, link);
  }
  assert.equal((await fetch(base + '/zinnenwacht/')).url, base + '/zinnenwacht/support');
});
