// Die Sprungziele gehören zum tatsächlich gerenderten Inhalt der jeweiligen Leistung.
const sections = {
  '/leistungen': ['Leistungen', [['uebersicht', 'Alle Leistungen'], ['auswahlhilfe', 'Auswahlhilfe'], ['wissen', 'Ratgeber']]],
  '/leistungen/website-relaunch': ['Website-Relaunch', [['seoSafeMigration', 'SEO beim Relaunch'], ['pricing', 'Kosten'], ['process', 'Ablauf']]],
  '/leistungen/website-audit': ['Website-Audit', [['beispielbericht', 'Beispielbericht'], ['deliverables', 'Das erhältst du'], ['pricing', 'Kosten']]],
  '/leistungen/landingpage-erstellen-lassen': ['Landingpages', [['muster-landingpage', 'Muster-Landingpage'], ['included', 'Leistungsumfang'], ['process', 'Ablauf']]],
  '/leistungen/laufende-kosten-website': ['Laufende Kosten', [['cost-overview', 'Kostenübersicht'], ['examples', 'Rechenbeispiele'], ['maintenance-plans', 'Wartungstarife']]],
  '/leistungen/zusatzleistungen-webdesign': ['Zusatzleistungen', [['add-on-overview', 'Erweiterungen'], ['package-boundary', 'Paketumfang'], ['faq', 'Häufige Fragen']]],
  '/leistungen/website-wartung': ['Website-Wartung', [['uebernahmebeispiel', 'Übernahmebeispiel'], ['plans', 'Wartungstarife'], ['plan-comparison', 'Tarifvergleich']]],
  '/leistungen/local-seo': ['Local SEO', [['arbeitsbereiche', 'Arbeitsbereiche'], ['pricing', 'Kosten'], ['process', 'Ablauf']]]
};

const cmsLabels = {
  'inhalte-texte-content': 'Inhalte & Texte',
  'rechtliches-sicherheit': 'Rechtliches & Sicherheit',
  'responsives-design-mobile': 'Responsives Design'
};

export function servicePageNavigation(page) {
  const entry = sections[page.canonicalPath || page.path];
  if (entry) return { label: entry[0], links: entry[1] };
  if (!Object.hasOwn(cmsLabels, page.slug)) return null;
  const links = [];
  if (page.services?.length || page.description?.length) links.push(['leistungsumfang', 'Leistungsumfang']);
  if (page.internalLinks?.length) links.push(['weitere-schritte', 'Passende Angebote']);
  if (page.faqItems?.length) links.push(['faq', 'Häufige Fragen']);
  return { label: cmsLabels[page.slug], links };
}
