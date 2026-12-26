import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ejs from 'ejs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('Impressum nennt die geltenden Gesetze (DDG, MStV) statt TMG und RStV', () => {
  const impressum = read('views/static/impressum.ejs');
  assert.match(impressum, /Angaben gemäß § 5 DDG/);
  assert.match(impressum, /Verantwortlich für den Inhalt nach § 18 Abs\. 2 MStV/);
  assert.doesNotMatch(impressum, /\bTMG\b|\bRStV\b/);
});

test('Datenschutzerklärung zeigt ein festes Stand-Datum statt des heutigen Tages', () => {
  const datenschutz = read('views/static/datenschutz.ejs');
  assert.doesNotMatch(datenschutz, /Stand:\s*<%=\s*new Date\(\)/);
  assert.match(datenschutz, /Stand: <time datetime="\d{4}-\d{2}-\d{2}">\d{2}\.\d{2}\.\d{4}<\/time>/);
});

test('Briefwerbung erscheint erst nach Freigabe der passenden Fassung', () => {
  const template = read('views/static/datenschutz.ejs');
  const render = (version) => ejs.render(template, {
    include: () => '',
    process: { env: { KWD_BRIEFWERBUNG_DATENSCHUTZ_VERSION: version } },
  });
  assert.doesNotMatch(render(''), /id="briefwerbung"/);
  assert.match(render(''), /datetime="2026-12-26"/);
  const approved = render('briefwerbung-2026-11-v2');
  assert.match(approved, /id="briefwerbung"/);
  assert.match(approved, /datetime="2026-12-26"/);
  assert.match(approved, /LetterXpress/);
  assert.match(approved, /Ihr Widerspruchsrecht gegen Direktwerbung/);
  assert.match(approved, /90 Tage nach bestätigter Auftragsübermittlung/);
});

test('Datenschutz beschreibt IONOS, lokale Schriften und die getrennte IP-Speicherung', () => {
  const template = read('views/static/datenschutz.ejs');
  for (const version of ['', 'briefwerbung-2026-11-v2']) {
    const html = ejs.render(template, {
      include: () => '',
      process: { env: { KWD_BRIEFWERBUNG_DATENSCHUTZ_VERSION: version } },
    }).replace(/\s+/g, ' ');
    assert.match(html, /Hosting bei IONOS/);
    assert.match(html, /IONOS SE<\/strong>, Elgendorfer Str\. 57, 56410 Montabaur/);
    assert.ok(html.includes('href="https://www.ionos.de/datenschutzerklaerung"'));
    assert.doesNotMatch(html, /Intel NUC|Ubuntu|Cloudflare|per CDN von Google/i);
    assert.match(html, /Ohne Ihre Einwilligung.*nur die gekürzte IP-Adresse/);
    assert.match(html, /Wenn Sie im Cookie-Banner der Statistik zustimmen.*zusätzlich die vollständige IP-Adresse/);
    assert.match(html, /Do Not Track/);
    assert.match(html, /Inter und Poppins.*direkt von meinem Server bei IONOS/);
    assert.equal(html.match(/<time datetime="2026-12-26">26\.12\.2026<\/time>/g)?.length, 1);
  }
});
