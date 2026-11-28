import test from 'node:test';
import assert from 'node:assert/strict';
import ejs from 'ejs';
import { load } from 'cheerio';
import { buildWebsiteBudget } from '../data/websiteBudget.js';
import { englishPriceLabel, englishPackage } from '../data/englishPackageCopy.js';
import { mapPublicPackage, mapMaintenancePlan } from '../util/packageMapper.js';
import axios from 'axios';
import Mail from 'nodemailer/lib/mailer/index.js';
import { mailConversationRepository } from '../repositories/mailConversationRepository.js';
import { handleContact, listPackages, showPackage } from '../controllers/packagesController.js';
import { showForm } from '../controllers/contactController.js';
import pricing, { createPricingService } from '../services/pricingService.js';
import { createPricingRepository } from '../repositories/pricingRepository.js';
import { getIndex } from '../controllers/mainController.js';
import { packages as seededPackages } from '../data/packages.js';
import { renderPricingTokens } from '../util/pricingTokenRenderer.js';
import { interpolatePricingTokens } from '../util/pricingViewModel.js';
import pool from '../util/db.js';
import { SITE_FACTS } from '../helpers/siteFacts.js';

const baseUrl = 'https://www.komplettwebdesign.de';
const packs = ['start', 'business', 'wachstum', 'individuell'].map((key, index) => ({
  packageKey: key, slug: key, name: key, id: index + 1, canonicalPath: '/pakete/' + key,
  isVisible: true, allowDetailPage: true, priceLabel: 'ab 1.907 €', priceAmountCents: 190700,
  priceCurrency: 'EUR', priceType: 'from', pageScope: 'ca. 4 bis 7 Seiten', feedbackRounds: '2',
  shortDescription: 'Unübersetzter deutscher Katalogtext als Kontrollwert', h1: 'Deutsche Hauptüberschrift'
}));
const maintenance = [{id: 'wartung-basis', name: 'Wartung Basis', billingCycle: 'monthly', priceFromCents: 4100, priceLabel: 'ab 41 €/Monat'}];

function mockCatalogue(t, plans = maintenance) {
  t.mock.method(pricing, 'getVisibleMaintenancePlans', async () => plans);
  t.mock.method(pool, 'query', async () => ({ rows: [] }));
  for (const method of ['getPackageComparisonRows','getGlobalPricingNotes','getVisibleAddOns','getPackageFeatures','getPackageNotIncluded','getPackageUseCases','getPackageFaqs','getPackagesForContactForm']) {
    t.mock.method(pricing, method, async () => []);
  }
  for (const method of ['getPackagesForOverview','getPackagesForComparison']) t.mock.method(pricing, method, async () => packs);
  t.mock.method(pricing, 'getPackageWithDetailsBySlug', async slug => packs.find(p => p.slug === slug));
  t.mock.method(pricing, 'getPackageRedirectByOldPath', async () => null);
  t.mock.method(pricing, 'getLowestVisiblePackagePriceLabel', async () => '1.907 €');
}

async function renderPage(handler, pathname, query = {}, body = undefined) {
  const lng = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'de';
  const req = {
    originalUrl: pathname, path: pathname.replace(/^\/en/, ''), baseUrl: pathname.endsWith('kontakt') ? (lng === 'en' ? '/en/kontakt' : '/kontakt') : (lng === 'en' ? '/en' : ''),
    headers: {}, query, body, ip: '127.0.0.1', params: {slug: pathname.split('/').at(-1), lng}, get: () => ''
  };
  const locals = {
    assetVersion: 'test', siteFacts: SITE_FACTS, locals: {}, navPages: [], navIndustries: [],
    currentPathname: pathname, currentSearch: '', canonicalBaseUrl: baseUrl, canonicalUrl: baseUrl + pathname,
    alternateUrls: null, robots: '', lng, cssAsset: f => '/'+f, escapeJsonForHtml: JSON.stringify
  };
  let view;
  await handler(req, { locals, render: (name, payload) => {view = name; Object.assign(locals, payload);} });
  const html = await ejs.renderFile('views/' + view + '.ejs', locals);
  return load(html);
}

test('English comparison leads to four English packages, with current prices, exclusions and English request actions', async t => {
  mockCatalogue(t);
  const overview = await renderPage(listPackages, '/en/pakete');
  assert.equal(overview('meta[name=robots]').attr('content'), 'noindex,follow');
  assert.match(overview('main').text(), /from €1,907/);
  assert.doesNotMatch(overview('main').text(), /Unübersetzter|Deutsche Hauptüberschrift|Individuelles Projekt| ansehen →/);
  for (const pack of packs) {
    const path = '/en' + pack.canonicalPath;
    assert.ok(overview('main a[href="'+path+'"]').length);
    const $ = await renderPage(showPackage, path);
    assert.equal($('meta[name=robots]').attr('content'), 'noindex,follow');
    assert.ok($('main h1').text().trim());
    assert.match($('main').text(), /from €1,907/);
    assert.match($('main').text(), /Not automatically included/);
    assert.doesNotMatch($('title, main h1, main p, main li, main h3').text(), /Unübersetzter|Deutsche Hauptüberschrift|nach Aufwand/);
    assert.equal($('main form').attr('action'), path + '/kontakt');
    assert.equal($('main input[name=locale]').val(), 'en');
  }
});

test('Budget choice survives the journey into an editable short request, including the older price article link', async t => {
  mockCatalogue(t);
  const query = { umfang: 'business', funktion: 'keine', betreuung: 'wartung-basis' };
  const budget = buildWebsiteBudget(query, packs, maintenance);
  assert.equal(budget.result.year, '2.399 €');
  const planner = load(await ejs.renderFile('views/partials/website-budget.ejs', {budget}));
  const target = new URL(planner('article a').attr('href'), baseUrl);
  const $ = await renderPage(showForm, target.pathname, Object.fromEntries(target.searchParams));
  assert.equal($('#contact-quick-panel').attr('hidden'), undefined);
  assert.equal($('#quick-project-type').val(), 'webdesign');
  assert.match($('#quick-message').val(), /Unternehmenswebsite.*Keine Sonderfunktion.*Wartung Basis/);
  assert.equal($('#quick-message').attr('name'), 'message');
  const article = await renderPage(showForm, '/kontakt', {projektart:'website-2027'});
  assert.equal(article('#contact-quick-panel').attr('hidden'), undefined);
  assert.match(article('#quick-message').val(), /Webdesign-Preisen 2027/);
  const shop = buildWebsiteBudget({...query, funktion:'shop'}, packs, maintenance);
  assert.equal(shop.result.year, '');
  assert.match(shop.result.feature, /Shop.*Aufwandsschätzung/);
  assert.equal(buildWebsiteBudget({...query, betreuung:'wartung-ungültig'}, packs, maintenance).result, null);
});

test('English package confirmation contains the selected package, with mail delivery and persistence replaced by mocks', async t => {
  mockCatalogue(t);
  const originalSecret = process.env.RECAPTCHA_SECRET;
  process.env.RECAPTCHA_SECRET = 'test-fixture';
  t.after(() => {
    if (originalSecret === undefined) delete process.env.RECAPTCHA_SECRET;
    else process.env.RECAPTCHA_SECRET = originalSecret;
  });
  t.mock.method(axios, 'post', async () => ({ data: {success:true, score:1, action:'package_contact'} }));
  t.mock.method(mailConversationRepository, 'createConversation', async () => ({id:1}));
  t.mock.method(mailConversationRepository, 'addMessage', async () => ({id:1}));
  const messages = [];
  t.mock.method(Mail.prototype, 'sendMail', async message => { messages.push(message); return {}; });
  const $ = await renderPage(handleContact, '/en/pakete/wachstum', {}, {
    token: 'fixture-only', locale:'en', name:'Example Studio', email:'studio@example.invalid'
  });
  assert.match($('.alert-success').text(), /received your request/);
  const customer = messages.find(message => message.to === 'studio@example.invalid');
  assert.match(customer.subject, /Growth package/);
  assert.match(customer.html, /en\/kontakt/);
  assert.doesNotMatch(customer.html, /Beratung buchen|Wachstum-Paket/);
});

function languageLink($, language) {
  const link = $('header a').filter((i, el) => $(el).text().trim() === language).first().attr('href');
  assert.ok(link, 'Language switch ' + language);
  return new URL(link, baseUrl);
}

test('Contact language switch keeps only validated choices and localises both directions', async t => {
  mockCatalogue(t);
  const project = {projektart:'webdesign', quelle:'budgetplaner', umfang:'business', funktion:'shop', betreuung:'keine'};
  const cases = [
    [project, /Business website.*Online shop.*No maintenance plan/, /Meine Auswahl/],
    [{projektart:'website-2027'}, /2027 web design pricing guide/, /Webdesign-Preisen 2027/],
    [{floristik:'abholung'}, /collecting flowers/, /zur Abholung/],
    [{floristik:'vorbestellung'}, /confirmed pre-orders/, /verbindliche Vorbestellungen/],
    [{floristik:'lieferung'}, /local delivery/, /Onlinezahlung und Lieferung/]
  ];
  for (const [query, english, german] of cases) {
    const de = await renderPage(showForm, '/kontakt', {...query, email:'private@example.invalid', extra:'unknown'});
    const toEn = languageLink(de, 'EN');
    assert.equal(toEn.pathname, '/en/kontakt');
    assert.equal(toEn.hash, '#schnellanfrage');
    assert.deepEqual(Object.fromEntries(toEn.searchParams), query);
    const en = await renderPage(showForm, toEn.pathname, Object.fromEntries(toEn.searchParams));
    assert.match(en('#quick-message').val(), english);
    const toDe = languageLink(en, 'DE');
    assert.equal(toDe.pathname, '/kontakt');
    assert.equal(toDe.search + toDe.hash, toEn.search + toEn.hash);
    assert.match(de('#quick-message').val(), german);
  }
  const invalid = await renderPage(showForm, '/kontakt', {...project, betreuung:'unknown', floristik:'stranger'});
  assert.equal(languageLink(invalid, 'EN').search, '?projektart=webdesign');
  assert.equal(invalid('#quick-message').val(), '');
});

test('Planner and both contact languages resolve selected plans against the same current visible catalogue', async t => {
  const plans = [
    {plan_key:'jahresservice', name:'Studio Care', billing_cycle:'yearly', price_from_cents:46800, price_label:'ab 39 €/Monat'},
    {plan_key:'wartung-basis', name:'Support Team', billing_cycle:'monthly', price_from_cents:4100},
    {plan_key:'einrichtung', name:'Setup', billing_cycle:'one_time', price_from_cents:12500},
    {plan_key:'nach-angebot', name:'By quote', billing_cycle:'custom', price_from_cents:10000},
    {plan_key:'versteckt', name:'Hidden', billing_cycle:'yearly', price_from_cents:10000, is_visible:false}
  ].map(plan => mapMaintenancePlan({is_active:true, is_visible:true, ...plan}));
  mockCatalogue(t, plans);
  const cases = [
    ['jahresservice', 'ab 468 €/Jahr', 'Jährliche Wartung', '2.375 €'],
    ['wartung-basis', 'ab 41 €/Monat', 'Monatliche Wartung', '2.399 €'],
    ['einrichtung', 'ab 125 € einmalig', 'Einmalige Betreuung', '2.032 €'],
    ['nach-angebot', 'nach Angebot', 'Betreuung nach Vereinbarung', '']
  ];
  for (const [key, label, title, year] of cases) {
    const budget = buildWebsiteBudget({umfang:'business',funktion:'keine',betreuung:key}, packs, plans);
    assert.equal(budget.result.year, year);
    assert.equal(budget.result.careTitle, title);
    const plan = plans.find(plan => plan.id === key);
    assert.equal(budget.result.care, plan.name + ' – ' + label);
    const $ = load(await ejs.renderFile('views/partials/website-budget.ejs', {budget}));
    assert.equal($('#budget-betreuung').val(), key);
    assert.ok(!$('#budget-betreuung option[value="versteckt"]').length);
    const target = new URL($('article a').attr('href'), baseUrl);
    const de = await renderPage(showForm, target.pathname, Object.fromEntries(target.searchParams));
    assert.ok(de('#quick-message').val().includes(plan.name));
    const toEn = languageLink(de, 'EN');
    assert.equal(toEn.searchParams.get('betreuung'), key);
    const en = await renderPage(showForm, toEn.pathname, Object.fromEntries(toEn.searchParams));
    assert.ok(en('#quick-message').val().includes(plan.name));
  }
  const custom = mapPublicPackage({package_key:'business', name:'Abo', price_type:'custom', price_suffix:'pro Monat', price_amount_cents:9900, is_visible:true});
  const recurring = buildWebsiteBudget({umfang:'business', funktion:'keine', betreuung:'jahresservice'}, [custom], plans).result;
  assert.equal(recurring.project, '99 € pro Monat');
  assert.doesNotMatch(recurring.projectTitle, /einmalig/i);
  assert.equal(recurring.year, '');
  assert.equal(englishPackage(custom).priceLabel, '€99 per month');
  assert.equal(buildWebsiteBudget({umfang:'business', funktion:'keine', betreuung:'versteckt'}, packs, plans).result, null);
});

test('English package formatters preserve ranges, qualifiers, currencies and catalogue units', () => {
  for (const [de, en] of [
    ['ab 799–1.499 €', 'from €799–€1,499'],
    ['ab 60–150 € pro Seite zzgl. Übersetzung', 'from €60–€150 per page plus translation'],
    ['ab 468 €/Jahr', 'from €468/year'],
    [null, '']
  ]) assert.equal(englishPriceLabel(de), en);
  for (const [de, en] of [
    ['Bis zu 5 Inhaltsseiten', 'Up to 5 content pages'],
    ['ca. 4 bis 7 Seiten', 'Around 4–7 content pages'],
    ['1 bis 3 Seiten oder Onepager', '1–3 content pages or one scrolling page'],
    ['5 Seiten und 2 Sprachen', 'Individually agreed']
  ]) assert.equal(englishPackage({...packs[0], pageScope:de}).pageScope, en);
});

test('Package language links follow the loaded CMS slug and an unavailable price produces a readable heading', async t => {
  mockCatalogue(t);
  const pack = {...packs[1], slug:'business-plus', canonicalPath:'/pakete/business-plus', priceLabel:null};
  pricing.getPackageWithDetailsBySlug.mock.mockImplementation(async () => pack);
  const de = await renderPage(showPackage, pack.canonicalPath);
  assert.equal(languageLink(de, 'EN').pathname, '/en/pakete/business-plus');
  const en = await renderPage(showPackage, '/en' + pack.canonicalPath);
  assert.equal(languageLink(en, 'DE').pathname, pack.canonicalPath);
  pricing.getLowestVisiblePackagePriceLabel.mock.mockImplementation(async () => null);
  pricing.getPackagesForOverview.mock.mockImplementation(async () => [pack]);
  const list = await renderPage(listPackages, '/en/pakete');
  assert.doesNotMatch(list('h1').text(), /null|from from|from\s*$/i);
});

test('Global starting price uses the same comparable catalogue prices as the planner', async () => {
  const rows = seededPackages.map(pkg => ({
    package_key:pkg.id, price_type:pkg.id === 'individuell' ? 'custom' : 'from', price_prefix:'ab',
    price_amount_cents:pkg.priceFrom * 100, price_currency:'EUR', price_suffix:pkg.id === 'individuell' ? 'oder nach Aufwand' : null
  }));
  let catalogue = rows;
  const repository = createPricingRepository({ async query(sql) {
    assert.match(sql, /is_visible = TRUE[\s\S]*archived_at IS NULL/);
    return {rows:catalogue};
  }});
  const service = createPricingService(repository);
  assert.equal(await service.getLowestVisiblePackagePrice(), 79900);
  assert.equal(await service.getLowestVisiblePackagePriceLabel(), '799 €');
  const unconfirmed = [
    {price_type:'custom', price_suffix:'pro Monat', price_amount_cents:9900},
    {price_type:'fixed', price_suffix:'/Jahr', price_amount_cents:1000},
    {price_type:'range', price_amount_cents:500},
    {price_type:'from', price_label_override:'ab 60–150 € pro Seite', price_amount_cents:6000},
    {price_type:'fixed', price_amount_cents:null},
    {price_type:'fixed', price_currency:'USD', price_amount_cents:1200}
  ].map(row => ({price_currency:'EUR', ...row}));
  catalogue = [...unconfirmed, ...rows];
  assert.equal(await service.getLowestVisiblePackagePriceLabel(), '799 €');
  catalogue = [...unconfirmed, {price_type:'fixed', price_amount_cents:75500, price_currency:'EUR', price_suffix:'einmalig'}];
  assert.equal(await service.getLowestVisiblePackagePriceLabel(), '755 €');
  catalogue = unconfirmed;
  assert.equal(await service.getLowestVisiblePackagePrice(), null);
  assert.equal(await service.getLowestVisiblePackagePriceLabel(), null);
});

test('Home, package overview, contact and CMS copy render an honest fallback with subscriptions only', async t => {
  mockCatalogue(t);
  const subscription = {...packs[0], priceType:'custom', priceAmountCents:9900, priceLabel:'99 € pro Monat'};
  pricing.getLowestVisiblePackagePriceLabel.mock.mockImplementation(async () => null);
  pricing.getPackagesForOverview.mock.mockImplementation(async () => [subscription]);
  t.mock.method(pricing, 'getPackagesForHome', async () => [subscription]);
  t.mock.method(pricing, 'getPackagePriceMap', async () => ({}));
  for (const lng of ['de','en']) {
    const prefix = lng === 'en' ? '/en' : '';
    const home = await renderPage(getIndex, prefix || '/');
    const list = await renderPage(listPackages, prefix + '/pakete');
    const contact = await renderPage(showForm, prefix + '/kontakt');
    const quoted = lng === 'en' ? /by quote/i : /auf Anfrage/i;
    assert.match(home('title').text(), quoted);
    assert.match(home('.home-usp-item strong').text(), quoted);
    assert.match(home('main').text(), lng === 'en' ? /I quote each project/ : /Du erhältst ein individuelles Angebot/);
    assert.doesNotMatch(home('title').text() + list('h1').text() + contact('meta[name=description]').attr('content'), /99|\bnull\b|Packages from EUR|Pakete ab\s*[,.:]/);
    const monthly = lng === 'en' ? /€99 per month/ : /99 € pro Monat/;
    assert.match(list('main').text(), monthly);
    const tokenText = lng === 'en' ? 'Packages from {{lowestPackagePriceLabel.en}}' : 'Pakete ab {{lowestPackagePriceLabel}}';
    const quotedText = lng === 'en' ? 'Packages by quote' : 'Pakete auf Anfrage';
    assert.equal(renderPricingTokens(tokenText, {}, {lng}), quotedText);
    assert.equal(interpolatePricingTokens(tokenText, {}, {lng}), quotedText);
  }
});
