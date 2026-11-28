export const INDEXABLE_STATIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: 1.0 },
  { path: '/en', changefreq: 'weekly', priority: 0.9 },
  { path: '/kontakt', changefreq: 'monthly', priority: 0.8 },
  { path: '/en/kontakt', changefreq: 'monthly', priority: 0.8 },
  { path: '/pakete', changefreq: 'monthly', priority: 0.8 },
  { path: '/pakete/start', changefreq: 'monthly', priority: 0.7 },
  { path: '/pakete/business', changefreq: 'monthly', priority: 0.7 },
  { path: '/pakete/wachstum', changefreq: 'monthly', priority: 0.7 },
  { path: '/pakete/individuell', changefreq: 'monthly', priority: 0.6 },
  { path: '/about', changefreq: 'monthly', priority: 0.6 },
  { path: '/blog', changefreq: 'weekly', priority: 0.8 },
  { path: '/website-tester', lastmod: '2026-11-28', changefreq: 'weekly', priority: 1.0 },
  { path: '/en/website-tester', lastmod: '2026-11-28', changefreq: 'weekly', priority: 0.95 },
  { path: '/website-tester/broken-links', lastmod: '2026-11-28', changefreq: 'weekly', priority: 0.9 },
  { path: '/en/website-tester/broken-links', lastmod: '2026-11-28', changefreq: 'weekly', priority: 0.85 },
  { path: '/website-tester/geo', lastmod: '2026-11-28', changefreq: 'weekly', priority: 0.9 },
  { path: '/en/website-tester/geo', lastmod: '2026-11-28', changefreq: 'weekly', priority: 0.85 },
  { path: '/website-tester/seo', lastmod: '2026-11-28', changefreq: 'weekly', priority: 0.9 },
  { path: '/en/website-tester/seo', lastmod: '2026-11-28', changefreq: 'weekly', priority: 0.85 },
  { path: '/website-tester/meta', lastmod: '2026-11-28', changefreq: 'weekly', priority: 0.9 },
  { path: '/en/website-tester/meta', lastmod: '2026-11-28', changefreq: 'weekly', priority: 0.85 },
  { path: '/ratgeber', changefreq: 'weekly', priority: 0.8 },
  { path: '/branchen', lastmod: '2026-11-28', changefreq: 'monthly', priority: 0.75 },
  { path: '/faq', changefreq: 'monthly', priority: 0.7 },
  { path: '/datenschutz', changefreq: 'yearly', priority: 0.2 },
  { path: '/hinweise-rechtstexte-seo-datenschutz', changefreq: 'yearly', priority: 0.2 },
  { path: '/impressum', changefreq: 'yearly', priority: 0.2 },
  { path: '/leistungen', changefreq: 'monthly', priority: 0.8 },
  { path: '/leistungen/website-relaunch', lastmod: '2026-11-28', changefreq: 'monthly', priority: 0.9 },
  { path: '/leistungen/website-audit', lastmod: '2026-11-28', changefreq: 'monthly', priority: 0.82 },
  { path: '/leistungen/landingpage-erstellen-lassen', lastmod: '2026-11-28', changefreq: 'monthly', priority: 0.85 },
  { path: '/webdesign-berlin/kosten-preise-pakete', lastmod: '2026-11-28', changefreq: 'monthly', priority: 0.9 },
  { path: '/leistungen/laufende-kosten-website', changefreq: 'monthly', priority: 0.75 },
  { path: '/leistungen/zusatzleistungen-webdesign', changefreq: 'monthly', priority: 0.75 },
  { path: '/leistungen/website-wartung', lastmod: '2026-11-28', changefreq: 'monthly', priority: 0.75 },
  { path: '/leistungen/local-seo', lastmod: '2026-11-28', changefreq: 'monthly', priority: 0.78 },
  { path: '/referenzen', changefreq: 'monthly', priority: 0.8 },
  { path: '/referenzen/zur-alten-backstube', changefreq: 'monthly', priority: 0.7 },
  { path: '/referenzen/tm-sauber-mehr', changefreq: 'monthly', priority: 0.7 },
  { path: '/referenzen/kurdisches-filmfestival', changefreq: 'monthly', priority: 0.7 },
  { path: '/ablauf', changefreq: 'monthly', priority: 0.8 }
];

export const PRIORITY_INDUSTRY_SLUGS = [
  'handwerker',
  'restaurant',
  'cafe',
  'reinigungsfirma',
  'reinigung',
  'blumenladen',
  'immobilienmakler',
  // Seit 25.10.2026 mit eigenem Inhalt statt Vorlage (data/fitnessPage.js).
  'fitnesscoach',
  // Seit 29.10.2026 mit eigenem Inhalt statt Vorlage (Analysen in docs/seo/content-briefs/2026-10-29-branchen).
  'arzt',
  'physiotherapie',
  'hebamme',
  'steuerberater',
  'autowerkstatt',
  'friseur',
  'beautysalon',
  'fotograf',
  'tattoo',
  'wellness',
  // Seit 10.11.2026 mit eigenem Inhalt (data/kitaPage.js); bis dahin war die Vorlage aus dem Index ausgeschlossen.
  'kita'
];

export const REVIEWED_DISTRICT_SLUGS = [
  'lichtenberg',
  'mitte',
  'kreuzberg',
  'friedrichshain',
  'charlottenburg',
  'prenzlauer-berg'
];

// Schulen bleiben draußen: Für sie gibt es keine geprüfte Seite.
const EXCLUDED_INDUSTRY_TERMS = [
  'schule',
  'schulen',
  'school',
  'schools'
];

export function normalizeIndustrySlug(slug = '') {
  return String(slug).trim().toLowerCase().replace(/^webdesign-/, '');
}

export function shouldIncludeIndustryInSitemap(row = {}) {
  const text = [row.slug, row.name, row.title, row.description]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (EXCLUDED_INDUSTRY_TERMS.some((term) => text.includes(term))) {
    return false;
  }

  return PRIORITY_INDUSTRY_SLUGS.includes(normalizeIndustrySlug(row.slug));
}

export function shouldIncludeDistrictInSitemap(slug = '') {
  return REVIEWED_DISTRICT_SLUGS.includes(String(slug).trim().toLowerCase());
}
