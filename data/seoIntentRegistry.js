function freezeTarget(target) {
  return Object.freeze({
    ...target,
    requiredLinks: Object.freeze([...(target.requiredLinks || [])]),
    primaryAction: target.primaryAction ? Object.freeze({ ...target.primaryAction }) : null,
    supportingAction: target.supportingAction ? Object.freeze({ ...target.supportingAction }) : null
  });
}

export const SEO_RECOVERY_TARGETS = Object.freeze([
  freezeTarget({
    path: '/',
    intentId: 'webdesign-berlin',
    state: 'active',
    priority: 'A',
    primaryQuery: 'webdesign berlin',
    contentRole: 'Hauptseite für Webdesign Berlin, Webdesigner Berlin und Website erstellen lassen in Berlin',
    requiredLinks: ['/pakete', '/leistungen', '/referenzen', '/webdesign-berlin/kreuzberg', '/webdesign-berlin/lichtenberg'],
    primaryAction: { label: 'Website-Projekt anfragen', href: '/kontakt' },
    supportingAction: { label: 'Pakete ansehen', href: '/pakete' }
  }),
  freezeTarget({
    path: '/webdesign-berlin',
    intentId: 'webdesign-berlin',
    state: 'redirect',
    priority: 'A',
    primaryQuery: 'webdesign berlin',
    requiredLinks: [],
    redirectTo: '/'
  }),
  freezeTarget({
    path: '/website-erstellen-lassen-berlin',
    intentId: 'webdesign-berlin',
    state: 'redirect',
    priority: 'A',
    primaryQuery: 'website erstellen lassen berlin',
    requiredLinks: [],
    redirectTo: '/'
  }),
  freezeTarget({
    path: '/webdesign-kleine-unternehmen-berlin',
    intentId: 'webdesign-berlin',
    state: 'redirect',
    priority: 'B',
    primaryQuery: 'webdesign kleine unternehmen berlin',
    requiredLinks: [],
    redirectTo: '/'
  }),
  freezeTarget({
    path: '/pakete',
    intentId: 'webdesign-preise-berlin',
    state: 'active',
    priority: 'A',
    primaryQuery: 'webdesign preise berlin',
    contentRole: 'Preis- und Paketauswahl, Webdesign-Pakete im Vergleich',
    requiredLinks: ['/', '/leistungen/laufende-kosten-website'],
    primaryAction: { label: 'Passendes Paket anfragen', href: '/kontakt' },
    supportingAction: { label: 'Leistungen einordnen', href: '/leistungen' }
  }),
  // Paket-Detailseiten mit eigener Suchabsicht laut Search Console (30.10.2026), Inhalte in data/packageSearchIntent.js.
  freezeTarget({
    path: '/pakete/start',
    intentId: 'website-starter-paket',
    state: 'active',
    priority: 'B',
    primaryQuery: 'website starter paket',
    contentRole: 'Starter-Paket: Onepager oder kleine Website mit bis zu drei Seiten',
    requiredLinks: ['/pakete', '/pakete/business', '/leistungen/landingpage-erstellen-lassen'],
    primaryAction: { label: 'Start-Paket anfragen', href: '/kontakt?paket=start' },
    supportingAction: { label: 'Pakete vergleichen', href: '/pakete' }
  }),
  freezeTarget({
    path: '/pakete/business',
    intentId: 'business-website',
    state: 'active',
    priority: 'B',
    primaryQuery: 'business website erstellen lassen',
    contentRole: 'Business-Website als Unternehmenswebsite für kleine Unternehmen mit vier bis sieben Seiten',
    requiredLinks: ['/pakete', '/pakete/wachstum'],
    primaryAction: { label: 'Business-Website planen', href: '/kontakt?paket=business' },
    supportingAction: { label: 'Pakete vergleichen', href: '/pakete' }
  }),
  freezeTarget({
    path: '/pakete/wachstum',
    intentId: 'premium-website-relaunch',
    state: 'active',
    priority: 'B',
    primaryQuery: 'premium webdesign',
    contentRole: 'Premium-Website mit acht bis zwölf Seiten, Relaunch oder Ausbau',
    requiredLinks: ['/pakete', '/leistungen/website-relaunch'],
    primaryAction: { label: 'Wachstum-Paket anfragen', href: '/kontakt?paket=wachstum' },
    supportingAction: { label: 'Pakete vergleichen', href: '/pakete' }
  }),
  freezeTarget({
    path: '/webdesign-berlin/kosten-preise-pakete',
    intentId: 'website-kosten-berlin-beispielrechnungen',
    state: 'active',
    priority: 'B',
    primaryQuery: 'website kosten berlin',
    contentRole: 'Kostenerklärung mit Beispielrechnungen; „Webdesign Preise Berlin“ gehört zu /pakete',
    requiredLinks: ['/pakete', '/leistungen/laufende-kosten-website'],
    primaryAction: { label: 'Pakete vergleichen', href: '/pakete' },
    supportingAction: { label: 'Laufende Kosten einordnen', href: '/leistungen/laufende-kosten-website' }
  }),
  freezeTarget({
    path: '/leistungen',
    intentId: 'webdesign-leistungen-overview',
    state: 'active',
    priority: 'A',
    primaryQuery: 'webdesign leistungen',
    contentRole: 'Auswahlhilfe nach Ausgangslage und Ziel',
    requiredLinks: ['/', '/leistungen/website-relaunch', '/leistungen/website-audit'],
    primaryAction: { label: 'Website prüfen', href: '/website-tester' },
    supportingAction: { label: 'Ausgangslage beschreiben', href: '/kontakt' }
  }),
  freezeTarget({
    path: '/leistungen/website-relaunch',
    intentId: 'website-relaunch',
    state: 'active',
    priority: 'A',
    primaryQuery: 'website relaunch',
    contentRole: 'Kommerzielle Relaunch-Leistung',
    requiredLinks: ['/referenzen/tm-sauber-mehr', '/leistungen/website-audit', '/pakete'],
    primaryAction: { label: 'Relaunch anfragen', href: '/kontakt?projektart=website-relaunch' },
    supportingAction: { label: 'Relaunch-Referenz ansehen', href: '/referenzen/tm-sauber-mehr' }
  }),
  freezeTarget({
    path: '/leistungen/website-audit',
    intentId: 'website-audit',
    state: 'active',
    priority: 'A',
    primaryQuery: 'website audit',
    contentRole: 'Individuelle Analyse einer bestehenden Website',
    requiredLinks: ['/website-tester', '/leistungen/website-relaunch'],
    primaryAction: { label: 'Website-Audit anfragen', href: '/kontakt' },
    supportingAction: { label: 'Kostenlosen Tester starten', href: '/website-tester' }
  }),
  freezeTarget({
    path: '/leistungen/local-seo',
    intentId: 'local-seo-berlin',
    state: 'active',
    priority: 'A',
    primaryQuery: 'local seo berlin',
    contentRole: 'Kommerzielle Local-SEO-Leistung mit klaren Grenzen',
    requiredLinks: ['/', '/branchen/webdesign-blumenladen', '/blog/seo-fuer-blumenladen'],
    primaryAction: { label: 'Local SEO anfragen', href: '/kontakt?projektart=local-seo' },
    supportingAction: { label: 'Praxisbeispiel Blumenladen', href: '/blog/seo-fuer-blumenladen' }
  }),
  freezeTarget({
    path: '/leistungen/website-wartung',
    intentId: 'website-wartung-berlin',
    state: 'active',
    priority: 'A',
    primaryQuery: 'website wartung berlin',
    contentRole: 'Laufende Betreuung und technische Wartung',
    requiredLinks: ['/pakete', '/leistungen/laufende-kosten-website'],
    primaryAction: { label: 'Wartung anfragen', href: '/kontakt?projektart=website-wartung' },
    supportingAction: { label: 'Laufende Kosten verstehen', href: '/leistungen/laufende-kosten-website' }
  }),
  freezeTarget({
    path: '/branchen/webdesign-blumenladen',
    intentId: 'webdesign-blumenladen-commercial',
    state: 'active',
    priority: 'A',
    primaryQuery: 'website erstellen lassen blumenladen',
    contentRole: 'Kommerzielle Branchenlösung für Blumenläden',
    requiredLinks: ['/blog/seo-fuer-blumenladen', '/pakete'],
    primaryAction: { label: 'Blumenladen-Website anfragen', href: '/kontakt' },
    supportingAction: { label: 'Local-SEO-Ratgeber lesen', href: '/blog/seo-fuer-blumenladen' }
  }),
  freezeTarget({
    path: '/handwerker',
    intentId: 'website-fuer-handwerker-berlin',
    state: 'active',
    priority: 'A',
    primaryQuery: 'website für handwerker berlin',
    contentRole: 'Kommerzielle Seite für Handwerksbetriebe mit Gewerken, Inhalten, Preisen und Ablauf',
    requiredLinks: ['/pakete', '/leistungen/local-seo'],
    primaryAction: { label: 'Kostenloses Erstgespräch', href: '/kontakt' },
    supportingAction: { label: 'Pakete vergleichen', href: '/pakete' }
  }),
  // Kostenthema gebündelt (25.10.2026): ein Ratgeber für allgemeine Kosten, eine Seite für Berliner Beispielrechnungen.
  freezeTarget({
    path: '/ratgeber/website-kosten-berlin',
    intentId: 'website-kosten-berlin-beispielrechnungen',
    state: 'redirect',
    priority: 'B',
    primaryQuery: 'website kosten berlin',
    requiredLinks: [],
    redirectTo: '/webdesign-berlin/kosten-preise-pakete'
  }),
  freezeTarget({
    path: '/ratgeber/kosten-einfache-website',
    intentId: 'website-kosten-informational',
    state: 'redirect',
    priority: 'B',
    primaryQuery: 'kosten einfache website',
    requiredLinks: [],
    redirectTo: '/blog/webdesign-preise-2027'
  }),
  freezeTarget({
    path: '/ratgeber/website-kosten-zeitplan',
    intentId: 'website-kosten-informational',
    state: 'redirect',
    priority: 'B',
    primaryQuery: 'website kosten zeitplan',
    requiredLinks: [],
    redirectTo: '/blog/webdesign-preise-2027'
  }),
  freezeTarget({
    path: '/ratgeber/website-erstellen-berlin-ablauf-dauer-kosten',
    intentId: 'website-projekt-ablauf',
    state: 'redirect',
    priority: 'C',
    primaryQuery: 'website erstellen ablauf dauer',
    requiredLinks: [],
    redirectTo: '/ablauf'
  }),
  // Doppelte Seiten zusammengeführt (26.10.2026).
  freezeTarget({
    path: '/ratgeber/professionellen-website-vs-baukasten',
    intentId: 'baukasten-vs-professionelle-website',
    state: 'redirect',
    priority: 'C',
    primaryQuery: 'baukasten oder professionelle website',
    requiredLinks: [],
    redirectTo: '/ratgeber/baukasten-vs-professionelle-website'
  }),
  freezeTarget({
    path: '/ratgeber/website-relaunch-berlin',
    intentId: 'website-relaunch-checkliste',
    state: 'redirect',
    priority: 'C',
    primaryQuery: 'website relaunch berlin checkliste',
    requiredLinks: [],
    redirectTo: '/blog/website-relaunch-berlin-checkliste'
  }),
  freezeTarget({
    path: '/webdesign-blumenladen/kosten',
    intentId: 'webdesign-blumenladen',
    state: 'redirect',
    priority: 'C',
    primaryQuery: 'blumenladen website kosten',
    requiredLinks: [],
    redirectTo: '/branchen/webdesign-blumenladen'
  }),
  freezeTarget({
    path: '/webdesign-cafe/kosten',
    intentId: 'webdesign-cafe',
    state: 'redirect',
    priority: 'C',
    primaryQuery: 'café website kosten',
    requiredLinks: [],
    redirectTo: '/branchen/webdesign-cafe'
  }),
  // Die Branchenseite Restaurant hat seit 25.10.2026 eigenen Inhalt.
  freezeTarget({
    path: '/ratgeber/website-fuer-restaurants-cafes-berlin',
    intentId: 'webdesign-restaurant',
    state: 'redirect',
    priority: 'C',
    primaryQuery: 'website für restaurants berlin',
    requiredLinks: [],
    redirectTo: '/branchen/webdesign-restaurant'
  }),
  freezeTarget({
    path: '/ratgeber/website-fuer-handwerker-berlin',
    intentId: 'website-fuer-handwerker-berlin',
    state: 'redirect',
    priority: 'A',
    primaryQuery: 'website für handwerker berlin',
    requiredLinks: [],
    redirectTo: '/handwerker'
  }),
  freezeTarget({
    path: '/blog/immobilienmakler-homepage-check',
    intentId: 'makler-homepage-selbst-pruefen',
    state: 'active',
    priority: 'B',
    primaryQuery: 'immobilienmakler homepage check',
    contentRole: 'Selbstprüfung für die Website eines Maklerbüros',
    requiredLinks: ['/branchen/webdesign-immobilienmakler', '/website-tester'],
    primaryAction: { label: 'Website für mein Maklerbüro planen', href: '/branchen/webdesign-immobilienmakler' },
    supportingAction: { label: 'Technik meiner Website prüfen', href: '/website-tester' }
  }),
  freezeTarget({
    path: '/blog/seo-fuer-blumenladen',
    intentId: 'seo-blumenladen-informational',
    state: 'active',
    priority: 'A',
    primaryQuery: 'seo für blumenladen',
    contentRole: 'Informationeller Local-SEO-Ratgeber für Blumenläden',
    requiredLinks: ['/branchen/webdesign-blumenladen', '/leistungen/local-seo'],
    primaryAction: { label: 'Local-SEO-Leistung ansehen', href: '/leistungen/local-seo' },
    supportingAction: { label: 'Blumenladen-Website planen', href: '/branchen/webdesign-blumenladen' }
  }),
  freezeTarget({
    // Blog-Bereinigung 25.10.2026: die Bezirksseite deckt das Thema ab.
    path: '/blog/webdesign-lichtenberg-berlin',
    intentId: 'webdesign-lichtenberg',
    state: 'redirect',
    priority: 'C',
    primaryQuery: 'webdesign lichtenberg',
    requiredLinks: [],
    redirectTo: '/webdesign-berlin/lichtenberg'
  }),
  freezeTarget({
    // Blog-Bereinigung 25.10.2026: „Webdesign Berlin“ gehört zur Startseite.
    path: '/blog/webdesign-berlin-warum-eine-website-fuer-unternehmen-unverzichtbar-ist',
    intentId: 'webdesign-berlin',
    state: 'redirect',
    priority: 'C',
    primaryQuery: 'webdesign berlin',
    requiredLinks: [],
    redirectTo: '/'
  }),
  freezeTarget({
    path: '/blog/webdesign-preise-2027',
    intentId: 'website-kosten-informational',
    state: 'active',
    priority: 'A',
    primaryQuery: 'website kosten',
    contentRole: 'Informationelle Kosten- und Preisorientierung',
    requiredLinks: ['/pakete', '/leistungen/laufende-kosten-website'],
    primaryAction: { label: 'Pakete vergleichen', href: '/pakete' },
    supportingAction: { label: 'Laufende Kosten einordnen', href: '/leistungen/laufende-kosten-website' }
  }),
  freezeTarget({
    path: '/blog/website-kosten-2025-einfach-erklaert',
    intentId: 'website-kosten-informational',
    state: 'redirect',
    priority: 'A',
    primaryQuery: 'website kosten',
    requiredLinks: [],
    redirectTo: '/blog/webdesign-preise-2027'
  }),
  freezeTarget({
    path: '/blog/website-kosten-2026-berlin-vergleich-2025',
    intentId: 'website-kosten-informational',
    state: 'redirect',
    priority: 'A',
    primaryQuery: 'website kosten',
    requiredLinks: [],
    redirectTo: '/blog/webdesign-preise-2027'
  }),
  freezeTarget({
    path: '/website-tester',
    intentId: 'website-test-free',
    state: 'active',
    priority: 'B',
    primaryQuery: 'webseite testen',
    contentRole: 'Kostenloser technischer Website-Einstiegstest',
    requiredLinks: ['/website-tester/seo', '/leistungen/website-audit'],
    primaryAction: { label: 'Website umfassend prüfen lassen', href: '/leistungen/website-audit' },
    supportingAction: { label: 'SEO-Test starten', href: '/website-tester/seo' }
  }),
  freezeTarget({
    path: '/ratgeber/homepage-checker-website-check',
    intentId: 'homepage-check-checkliste',
    state: 'active',
    priority: 'C',
    primaryQuery: 'homepage check',
    contentRole: 'Checkliste zum Selbstprüfen; „Webseite testen“ mit dem Tool gehört zu /website-tester',
    requiredLinks: ['/website-tester', '/leistungen/website-audit'],
    primaryAction: { label: 'Webseite kostenlos testen', href: '/website-tester' },
    supportingAction: { label: 'Website-Audit ansehen', href: '/leistungen/website-audit' }
  }),
  freezeTarget({
    path: '/website-tester/seo',
    intentId: 'seo-test-free',
    state: 'active',
    priority: 'B',
    primaryQuery: 'seo test',
    contentRole: 'Kostenloser SEO-Grundlagentest',
    requiredLinks: ['/website-tester', '/leistungen/website-audit'],
    primaryAction: { label: 'Individuelles Audit ansehen', href: '/leistungen/website-audit' },
    supportingAction: { label: 'Alle Website-Tests öffnen', href: '/website-tester' }
  })
]);

export const SEO_RECOVERY_REDIRECTS = Object.freeze(Object.fromEntries(
  SEO_RECOVERY_TARGETS
    .filter((entry) => entry.state === 'redirect' && entry.redirectTo)
    .map((entry) => [entry.path, entry.redirectTo])
));

export function getSeoRecoveryTarget(pathname) {
  return SEO_RECOVERY_TARGETS.find((entry) => entry.path === pathname) || null;
}

export function findActiveIntentCollisions(targets = SEO_RECOVERY_TARGETS) {
  const grouped = new Map();
  for (const entry of targets.filter((item) => item.state === 'active')) {
    const paths = grouped.get(entry.intentId) || [];
    paths.push(entry.path);
    grouped.set(entry.intentId, paths);
  }
  return [...grouped.entries()]
    .filter(([, paths]) => paths.length > 1)
    .map(([intentId, paths]) => ({ intentId, paths }));
}
