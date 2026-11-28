import { PACKAGE_GLOBAL_NOTES, packages } from './packages.js';
import { getAddOnById } from './addOns.js';
import { MARKETING_IMAGES } from './marketingImages.js';

const packageById = new Map(packages.map((pkg) => [pkg.id, pkg]));

function relaunchPackagePoint(id, text) {
  const pkg = packageById.get(id);
  if (!pkg) return text;
  return `${pkg.name} {{price.${id}}}: ${text}`;
}

function addOnPricePoint(id, fallbackName, fallbackPriceLabel, text) {
  const addOn = getAddOnById(id);
  const label = addOn ? `${addOn.name} ${addOn.priceLabel}` : `${fallbackName} ${fallbackPriceLabel}`;
  return text ? `${label}: ${text}` : label;
}

export const SEO_LANDING_PAGES = Object.freeze([
  {
    slug: 'website-relaunch-berlin',
    path: '/leistungen/website-relaunch',
    primaryKeyword: 'website relaunch berlin',
    parentBreadcrumb: { label: 'Leistungen', href: '/leistungen' },
    title: 'Website Relaunch Berlin | Website modernisieren',
    description: 'Website-Relaunch in Berlin für kleine Unternehmen. Sieh am Beispiel TM Sauber & Mehr, wie sich der Anfrageweg ändert, und besprich deine Website kostenlos.',
    h1: 'Website Relaunch Berlin für moderne Unternehmenswebsites',
    editorialImage: MARKETING_IMAGES.serviceRelaunch,
    overview: {
      title: 'Relaunch auf einen Blick',
      items: [
        { label: 'Ausgangslage', text: 'Die bestehende Website passt in Struktur, Design, Technik oder Inhalt nicht mehr zum Unternehmen.' },
        { label: 'Leistungsumfang', text: 'Bestandsaufnahme, URL- und Weiterleitungsplan, Inhaltsübernahme, neue Struktur, Design und technische Umsetzung.' },
        { label: 'Nicht enthalten', text: 'Vollständige Migration, alle Weiterleitungen, neue Langtexte, Sonderfunktionen und laufende SEO-Betreuung nur nach Vereinbarung.' },
        { label: 'Ablauf', text: 'Bestand prüfen, Ziele und URLs ordnen, Inhalte vorbereiten, umsetzen, testen, freigeben und nach dem Livegang kontrollieren.' },
        { label: 'Ergebnis oder Beleg', text: 'Die Arbeitsprobe für TM Sauber & Mehr zeigt Startseite und Leistungsseite vor und nach dem Relaunch.' },
        { label: 'Kosten und nächster Schritt', text: 'Der Preis richtet sich nach Umfang, Migration und Funktionen. Eine kurze Anfrage klärt Paket und Risiken.' }
      ],
      proof: {
        label: 'Vorher und nachher bei TM Sauber & Mehr ansehen',
        href: '/referenzen/tm-sauber-mehr',
        text: 'Vergleiche, wo Besucher die Reinigungsleistungen finden und wie sie eine Besichtigung anfragen können.'
      }
    },
    intro: 'Deine bestehende Website wirkt veraltet, ist mobil schwach, bringt zu wenig Anfragen oder passt nicht mehr zu deinem Angebot. Ich plane Website-Relaunches für kleine Unternehmen in Berlin und Brandenburg mit neuer Struktur, sauberer Technik, bewusster SEO-Risiko-Prüfung und klaren Anfragewegen.',
    service: {
      name: 'Website Relaunch Berlin',
      serviceType: 'Website-Relaunch und technische Neuaufsetzung',
      areaServed: ['Berlin', 'Brandenburg']
    },
    sections: [
      {
        id: 'intro',
        eyebrow: 'Einordnung',
        heading: 'Wann ein Relaunch sinnvoll ist',
        body: 'Ein Relaunch ist sinnvoll, wenn nicht nur das Design, sondern auch Struktur, Inhalte und technische Grundlage verbessert werden sollen. Das betrifft vor allem Websites, die mobil schlecht funktionieren, langsam laden, Angebote unklar erklären oder technisch nur noch schwer sauber weiterentwickelt werden können.',
        points: [
          'veraltetes Design, schwache mobile Darstellung oder lange Ladezeiten als Ausgangspunkt prüfen',
          'neue Leistungen, Zielgruppen und Kontaktwege in eine klare Seitenstruktur übersetzen',
          'alte Baukasten- oder Theme-Strukturen nur ablösen, wenn der Neustart fachlich sinnvoll ist'
        ]
      },
      {
        id: 'relaunchReasons',
        eyebrow: 'Gründe',
        heading: 'Typische Gründe für einen Website-Relaunch',
        body: 'Oft kommen mehrere Gründe zusammen: Die Website wirkt nicht mehr professionell, Inhalte sind gewachsen, Leistungen haben sich verändert oder Besucher finden den nächsten Schritt nicht schnell genug. Der Relaunch ordnet diese Themen gemeinsam, statt nur die Oberfläche auszutauschen.',
        points: [
          'neues Design, bessere mobile Darstellung und klarere Positionierung',
          'bessere Seitenstruktur, Anfrageführung und interne Verlinkung',
          'technische Modernisierung, lokale SEO-Struktur und weniger Altlasten als Ziel'
        ]
      },
      {
        id: 'risks',
        eyebrow: 'Risiken',
        heading: 'Ein Relaunch braucht Planung, weil er nicht risikofrei ist',
        body: 'Ein Relaunch sollte nicht nur optisch gedacht werden. Wenn bestehende Inhalte oder Sichtbarkeit wichtig sind, müssen Struktur, URLs, Weiterleitungen und Inhalte sorgfältig geprüft werden. Rankings können nach einer Umstellung schwanken, besonders wenn alte URLs, Inhalte oder interne Links ohne Plan verändert werden.',
        points: [
          'fehlende Weiterleitungen können 404-Fehler und Sichtbarkeitsprobleme auslösen',
          'Inhalte, Meta-Daten, interne Links oder Tracking können beim Neustart verloren gehen',
          'technische Fehler nach dem Livegang lassen sich reduzieren, aber nicht pauschal ausschließen'
        ]
      },
      {
        id: 'seoSafeMigration',
        eyebrow: 'SEO',
        heading: 'SEO-schonende Umstellung statt Ranking-Versprechen',
        body: 'Ziel ist eine möglichst SEO-schonende Umstellung. Dafür werden bestehende Seiten, relevante Inhalte, neue Seitenstruktur, Meta-Daten, Canonicals, interne Links, Sitemap, robots/noindex-Signale und strukturierte Daten im vereinbarten Umfang geprüft. Bestimmte Rankings oder ein vollständiger Ranking-Erhalt können aber nicht garantiert werden.',
        points: [
          'wichtige bestehende Seiten und Suchintentionen vor dem Relaunch einordnen',
          'Meta-Daten, Überschriften und interne Links neu setzen oder übernehmen',
          '404-Risiken reduzieren und nach dem Livegang wichtige Signale prüfen'
        ]
      },
      {
        id: 'redirects',
        eyebrow: 'Weiterleitungen',
        heading: 'Alte URLs und Weiterleitungen bewusst behandeln',
        body: 'Bei bestehenden Websites sollten alte URLs gesammelt und wichtigen neuen Zielen zugeordnet werden. 301-Weiterleitungen können sinnvoll sein, um 404-Fehler zu reduzieren. Der genaue Umfang hängt aber von Website-Größe, alter Struktur und relevanten Seiten ab.',
        points: [
          'wichtige alte URLs erfassen und passende neue Ziele planen',
          'Weiterleitungen im vereinbarten Umfang vorbereiten oder dokumentieren',
          'nicht jede alte URL muss unverändert weiterbestehen, wenn Inhalt und Ziel nicht mehr passen'
        ]
      },
      {
        id: 'contentMigration',
        eyebrow: 'Inhalte',
        heading: 'Inhaltsübernahme und Migration sauber abgrenzen',
        body: 'Bestehende Texte, Bilder, PDFs und Seiten können übernommen werden, wenn sie fachlich noch sinnvoll sind. Veraltete oder doppelte Inhalte sollten nicht ungeprüft in die neue Website wandern. Größere Migrationen, Bildrechte und redaktionelle Überarbeitung werden separat eingeordnet.',
        points: [
          'bestehende Inhalte prüfen, kürzen, strukturieren oder gezielt übernehmen',
          'umfangreiche Inhaltsmigration und neue Texte vorab kalkulieren',
          'Bildlizenzen, Rechte und rechtliche Prüfung alter Inhalte nicht als Standardleistung behandeln'
        ]
      },
      {
        id: 'newStructure',
        eyebrow: 'Angebotslogik',
        heading: 'Neue Seitenstruktur für klarere Angebote',
        body: 'Ein Relaunch ist eine gute Gelegenheit, Angebote verständlicher zu ordnen. Startseite, Leistungsseiten, Kontakt, FAQ, Referenzen und lokale Inhalte sollten so zusammenspielen, dass Besucher schneller erkennen, ob dein Unternehmen passt und wie sie anfragen können.',
        points: [
          'Leistungsseiten nach Angebot, Zielgruppe und Suchintention planen',
          'Startseite, Kontaktwege und Vertrauenselemente klarer verbinden',
          'Business eignet sich für kleinere Relaunches, Wachstum für umfangreichere Strukturen und Individuell für Sonderfunktionen'
        ]
      },
      {
        id: 'techImplementation',
        eyebrow: 'Technik',
        heading: 'Technische Neuaufsetzung mit Node.js und EJS',
        body: 'Die neue Website wird individuell mit Node.js, EJS, CSS und JavaScript umgesetzt. Hauptinhalte werden serverseitig als HTML gerendert. Das schafft eine saubere Grundlage für Struktur, Performance, Suchmaschinenlesbarkeit und spätere Erweiterungen, ohne Baukasten- oder Standard-Theme-Zwang.',
        points: [
          'serverseitig gerendertes HTML mit sauberen EJS-Templates',
          'wiederverwendbare Strukturen, individuelles CSS und sparsames JavaScript',
          'keine pauschale Abwertung anderer Systeme, aber bewusster Neustart ohne alte Theme-Altlasten'
        ]
      },
      {
        id: 'performance',
        eyebrow: 'Performance',
        heading: 'Mobile Darstellung, Ladezeit und Bilder verbessern',
        body: 'Ein Relaunch kann mobile Nutzung, Bildaufbereitung und Ladezeitgrundlage verbessern. Dafür werden Bildgrößen, responsive Darstellung, Lazy Loading, CSS/JavaScript-Umfang und sinnvolle Animationen geprüft. Konkrete Scores werden nicht zugesagt, weil Inhalt, Hosting, Tools und Drittanbieter eine Rolle spielen.',
        points: [
          'responsive Layouts für Smartphone und Desktop sauber testen',
          'Cloudinary-Bildoptimierung nutzen, soweit im Projekt vorgesehen',
          'Core Web Vitals als Orientierung betrachten, nicht als feste Zusage'
        ]
      },
      {
        id: 'pricing',
        eyebrow: 'Pakete',
        heading: 'Relaunch-Pakete und Preislogik',
        body: `Ein Relaunch fällt je nach Umfang häufig in Business, Wachstum oder Individuell. Start ist eher für kompakte neue Websites geeignet und nicht als pauschaler Relaunch-Einstieg gedacht. ${PACKAGE_GLOBAL_NOTES.vatNote}`,
        points: [
          relaunchPackagePoint('business', 'für kleinere Relaunches mit mehreren Inhaltsseiten und klarer Angebotsstruktur.'),
          relaunchPackagePoint('wachstum', 'für umfangreichere Relaunches, mehrere Leistungsseiten und stärkere Struktur.'),
          relaunchPackagePoint('individuell', 'für Sonderfunktionen, größere Migrationen, CMS, Buchungssysteme oder Mehrsprachigkeit.')
        ]
      },
      {
        id: 'audit',
        eyebrow: 'Audit',
        heading: 'Website-Audit vor dem Relaunch',
        body: 'Bei einer bestehenden Website ist eine Prüfung vor dem Relaunch sinnvoll. Der Website-Tester liefert einen ersten Überblick zu Technik, SEO, Metadaten und Fehlern. Das Website-Audit als vertiefte Relaunch-Analyse hilft, Inhalte, URLs, Risiken und nächste Schritte genauer zu bewerten.',
        points: [
          'Technik, Ladezeit, SEO-Grundlagen, UX, Trust und Anfragewege vorab prüfen',
          'Handlungsempfehlungen priorisieren, bevor Design und Umsetzung starten',
          'Website-Audit separat anfragen, wenn die bestehende Website vor dem Relaunch genauer bewertet werden soll'
        ]
      },
      {
        id: 'localSeo',
        eyebrow: 'Local SEO',
        heading: 'Local SEO beim Relaunch mitdenken',
        body: 'Ein Relaunch kann die lokale Seitenstruktur verbessern: lokale Begriffe, Leistungsseiten, Standort- oder Einzugsgebietsbezug, Google Business Profile und strukturierte Daten können zusammen geplant werden. Auch hier gilt: Local SEO schafft Grundlagen, aber keine festen Google-Positionen.',
        points: [
          'lokale Leistungsseiten und interne Links sinnvoll einplanen',
          'Google Business Profile und Website-Inhalte konsistent halten',
          'zur Local-SEO-Seite wechseln, wenn lokale Sichtbarkeit ein Hauptziel ist'
        ]
      },
      {
        id: 'process',
        eyebrow: 'Ablauf',
        heading: 'Ablauf eines Relaunch-Projekts',
        body: 'Der Relaunch läuft strukturiert von Anfrage, Prüfung und Seitenplanung über Inhalte, Design, technische Umsetzung, Weiterleitungsprüfung, Feedback und Freigabe bis zum Livegang. Nach dem Livegang ist eine Nachkontrolle sinnvoll, besonders bei bestehenden Inhalten und wichtigen URLs.',
        points: [
          'Anfrage, bestehende Website prüfen, Ziel, Umfang und Risiken klären',
          'Seitenstruktur, Inhalte, Migration, Angebot und Umsetzung abstimmen',
          'Feedbackrunden, technische Prüfung, Freigabe, Livegang und optionale Wartung sauber trennen'
        ]
      },
      {
        id: 'notIncluded',
        eyebrow: 'Abgrenzung',
        heading: 'Was nicht automatisch enthalten ist',
        body: 'Ein Relaunch kann viele Zusatzthemen berühren. Damit Angebot und Verantwortung klar bleiben, werden umfangreiche Migrationen, Spezialfunktionen, externe Tools und laufende Betreuung nicht automatisch als Standardumfang verstanden.',
        points: [
          'vollständige Inhaltsmigration, umfangreiche SEO-Migration oder alle alten URLs als Redirects',
          'laufende SEO-Betreuung, Google Ads, Social Media, Tracking-Neukonzept oder neue Texte in großem Umfang',
          'CMS, Buchungssystem, Shop-Funktionen, Mehrsprachigkeit, komplexe Schnittstellen, Hosting oder Wartung ohne Vereinbarung'
        ]
      }
    ],
    cta: {
      label: 'Relaunch besprechen',
      href: '/kontakt?projektart=website-relaunch',
      text: 'Beschreibe kurz deine aktuelle Website, was nicht mehr passt und welche Ziele du mit dem Relaunch erreichen möchtest. Danach klären wir Umfang, Risiken und sinnvolle Paketlogik.'
    },
    secondaryCta: {
      label: 'Website prüfen lassen',
      href: '/website-tester'
    },
    finalCta: {
      label: 'Website-Relaunch anfragen',
      href: '/kontakt?projektart=website-relaunch',
      text: 'Wenn deine Website nicht mehr zu deinem Unternehmen passt, planen wir den Neustart mit Struktur, Technik, Inhalten und realistischen Grenzen.',
      secondaryLabel: 'Pakete ansehen',
      secondaryHref: '/pakete'
    },
    faq: [
      {
        question: 'Was ist ein Website Relaunch?',
        answer: 'Ein Website Relaunch ist die strukturierte Erneuerung einer bestehenden Website. Dabei werden Design, Inhalte, Seitenstruktur, Technik, mobile Darstellung und wichtige SEO-Grundlagen neu eingeordnet.'
      },
      {
        question: 'Wann ist ein Website-Relaunch sinnvoll?',
        answer: 'Ein Relaunch ist sinnvoll, wenn Design, mobile Nutzung, Inhalte, Technik und Anfragewege gleichzeitig bremsen. Wenn nur einzelne Punkte schwach sind, kann eine gezielte Optimierung reichen.'
      },
      {
        question: 'Was kostet ein Website Relaunch in Berlin?',
        answer: 'Kleinere Relaunches können im Business-Paket {{price.business}} starten. Umfangreichere Relaunches liegen häufig im Wachstum-Paket {{price.wachstum}} oder bei individuellen Projekten {{price.individuell}}. Preise verstehen sich gemäß § 19 UStG ohne Ausweis der Umsatzsteuer.'
      },
      {
        question: 'Ist ein Relaunch im Business-Paket möglich?',
        answer: 'Ja, wenn die bestehende Website überschaubar ist und die neue Struktur ungefähr 4 bis 7 Inhaltsseiten umfasst. Größere Migrationen, Sonderfunktionen oder viele alte URLs werden separat geprüft.'
      },
      {
        question: 'Wann brauche ich das Wachstum-Paket?',
        answer: 'Wachstum passt, wenn mehrere Leistungsseiten, mehr Inhaltsstruktur, ein größerer Relaunch oder eine stärkere SEO- und Local-SEO-Grundlage benötigt werden.'
      },
      {
        question: 'Kann ich meine alten Inhalte übernehmen?',
        answer: 'Ja, wenn die Inhalte fachlich noch passen. Texte, Bilder und PDFs sollten aber geprüft werden, damit veraltete, doppelte oder rechtlich ungeklärte Inhalte nicht ungeprüft übernommen werden.'
      },
      {
        question: 'Was passiert mit alten URLs?',
        answer: 'Wichtige alte URLs sollten gesammelt und passenden neuen Zielen zugeordnet werden. Das reduziert 404-Fehler, ersetzt aber keine Garantie für bestimmte Suchpositionen.'
      },
      {
        question: 'Sind Weiterleitungen enthalten?',
        answer: 'Weiterleitungen können im vereinbarten Umfang vorbereitet werden. Bei vielen alten URLs oder komplexen Strukturen kann die Redirect-Arbeit eine eigene Zusatzleistung sein.'
      },
      {
        question: 'Kann ein Relaunch SEO-Rankings beeinflussen?',
        answer: 'Ja. URL-Änderungen, fehlende Inhalte, Metadaten, interne Links oder technische Fehler können Sichtbarkeit beeinflussen. Deshalb wird die Umstellung möglichst SEO-schonend geplant.'
      },
      {
        question: 'Gibt es eine Garantie für Ranking-Erhalt?',
        answer: 'Nein. Ich kann Risiken reduzieren und technische SEO-Grundlagen sauber vorbereiten. Bestimmte Positionen oder ein vollständiger Erhalt bestehender Sichtbarkeit können nicht zugesagt werden.'
      },
      {
        question: 'Wird die neue Website schneller?',
        answer: 'Die neue Website wird auf schlanke Technik, optimierte Bilder und mobile Nutzbarkeit ausgerichtet. Ein bestimmter PageSpeed-Score wird aber nicht zugesagt.'
      },
      {
        question: 'Wird die Website mit Node.js/EJS neu aufgebaut?',
        answer: 'Ja, die Umsetzung erfolgt individuell mit Node.js, EJS, CSS und JavaScript. Hauptinhalte werden serverseitig als HTML gerendert.'
      },
      {
        question: 'Ist ein Relaunch von WordPress/Baukasten möglich?',
        answer: 'Ja, wenn Inhalte und Ziele klar sind. Das bisherige System wird nicht pauschal schlechtgeredet, aber die neue Umsetzung wird ohne Standard-Theme-Zwang geplant.'
      },
      {
        question: 'Sind Texte enthalten?',
        answer: 'Gelieferte Inhalte können eingebunden und strukturiert werden. Umfangreiche Texterstellung oder komplette redaktionelle Überarbeitung wird separat kalkuliert.'
      },
      {
        question: 'Sind Rechtstexte enthalten?',
        answer: 'Impressum, Datenschutzerklärung und Cookie-Hinweise können technisch eingebunden werden. Die Erstellung oder rechtliche Prüfung dieser Texte ist keine Rechtsberatung.'
      },
      {
        question: 'Ist Local SEO beim Relaunch sinnvoll?',
        answer: 'Oft ja, besonders bei lokalen Dienstleistern in Berlin und Brandenburg. Lokale Seitenstruktur, Google Business Profile und interne Links können beim Relaunch sinnvoll mitgeplant werden.'
      },
      {
        question: 'Sollte ich vorher ein Website-Audit machen?',
        answer: 'Bei bestehenden Websites ist eine Vorprüfung sinnvoll. Der Website-Tester gibt einen ersten Überblick; eine vertiefte Relaunch-Analyse kann separat angefragt werden.'
      },
      {
        question: 'Wie lange dauert ein Relaunch?',
        answer: 'Kleinere Relaunches dauern oft einige Wochen. Der genaue Zeitraum hängt von Seitenumfang, Inhaltsstatus, Feedback, Migration und technischer Komplexität ab.'
      },
      {
        question: 'Was passiert nach dem Livegang?',
        answer: 'Nach dem Livegang sollten wichtige Seiten, Formulare, Weiterleitungen, Sitemap und technische Signale kontrolliert werden. Weitere Optimierungen können danach priorisiert werden.'
      },
      {
        question: 'Kann ich Wartung dazubuchen?',
        answer: 'Ja, Wartung und Support können separat vereinbart werden. Hosting, Wartung, Backups, Monitoring und Inhaltsänderungen sind nicht automatisch Teil jedes Relaunch-Projekts.'
      }
    ],
    internalLinks: [
      { label: 'Webdesign Berlin', href: '/', text: 'Die Hauptseite für Webdesign in Berlin' },
      { label: 'Pakete vergleichen', href: '/pakete', text: 'Business, Wachstum und Individuell einordnen' },
      { label: 'Business-Paket', href: '/pakete/business', text: 'Kleinerer Relaunch mit klarer Struktur' },
      { label: 'Wachstum-Paket', href: '/pakete/wachstum', text: 'Umfangreicherer Relaunch mit mehreren Leistungsseiten' },
      { label: 'Individuell', href: '/pakete/individuell', text: 'Sonderfunktionen, Migration oder größere Anforderungen' },
      { label: 'Website-Audit', href: '/leistungen/website-audit', text: 'Bestehende Website vor dem Relaunch vertieft prüfen' },
      { label: 'Website-Tester', href: '/website-tester', text: 'Aktuelle Website vor dem Relaunch prüfen' },
      { label: 'Audit anfragen', href: '/kontakt?projektart=website-audit', text: 'Vertiefte Relaunch-Analyse separat besprechen' },
      { label: 'Local SEO Berlin', href: '/leistungen/local-seo', text: 'Lokale Sichtbarkeit beim Relaunch mitplanen' },
      { label: 'Laufende Kosten', href: '/leistungen/laufende-kosten-website', text: 'Hosting, Domain, E-Mail und externe Tools einordnen' },
      { label: 'Website-Wartung', href: '/leistungen/website-wartung', text: 'Support nach dem Livegang separat planen' },
      { label: 'Kontakt', href: '/kontakt?projektart=website-relaunch', text: 'Relaunch-Aufwand einschätzen lassen' }
    ],
    todos: [
      'Nach Livegang prüfen, ob mehr interne Links von Paketdetailseiten auf /leistungen/website-relaunch sinnvoll sind.'
    ]
  },
  {
    slug: 'website-audit',
    path: '/leistungen/website-audit',
    primaryKeyword: 'website audit',
    parentBreadcrumb: { label: 'Leistungen', href: '/leistungen' },
    title: 'Website-Audit: SEO, Technik und Inhalte prüfen',
    description: 'Du möchtest wissen, warum deine Website wenige Anfragen bringt? Sieh dir einen Beispielbericht an und erfahre, wie ich SEO, Inhalte und Kontaktwege prüfe.',
    h1: 'Website-Audit für Unternehmen, die mehr Anfragen gewinnen möchten',
    editorialImage: MARKETING_IMAGES.serviceAudit,
    overview: {
      title: 'Website-Audit auf einen Blick',
      items: [
        { label: 'Ausgangslage', text: 'Die Website hat sichtbare oder vermutete Schwächen, aber der sinnvollste nächste Schritt ist noch unklar.' },
        { label: 'Leistungsumfang', text: 'SEO, Technik, Ladezeit, mobile Nutzung, Inhalte, Trust und Anfragewege werden im vereinbarten Rahmen zusammen geprüft.' },
        { label: 'Nicht enthalten', text: 'Kein Penetration-Test, kein Rechtsgutachten, keine vollständige Langzeit-SEO-Analyse und keine automatische Umsetzung aller Empfehlungen.' },
        { label: 'Ablauf', text: 'Ziel und Website-URL klären, Bereiche untersuchen, Auffälligkeiten bewerten, Maßnahmen priorisieren und Ergebnis besprechen.' },
        { label: 'Ergebnis oder Beleg', text: 'Im Beispielbericht siehst du drei Entscheidungen aus der Prüfung dieser Website und kannst die betreffenden Seiten selbst öffnen.' },
        { label: 'Kosten und nächster Schritt', text: 'Für ein Angebot schickst du mir deine Webadresse und dein Ziel. Vor der Beauftragung klären wir, welche Seiten ich prüfe und was das kostet.' }
      ],
      proof: {
        label: 'Beispielbericht dieser Website lesen',
        href: '#beispielbericht',
        text: 'Drei Befunde zeigen, wie ich die Reihenfolge festlege und woran du erkennst, ob eine Änderung funktioniert.'
      }
    },
    intro: 'Du möchtest wissen, ob Interessenten dein Angebot bei Google finden und wo der Weg zur Anfrage stockt. Ich prüfe beides an deiner Website. Du erfährst, welche Seite du zuerst ändern solltest, was dafür nötig ist und wie du das Ergebnis kontrollierst.',
    service: {
      name: 'Website Audit',
      serviceType: 'Website-Audit und Website-Analyse',
      areaServed: ['Berlin', 'Brandenburg']
    },
    sections: [
      {
        id: 'beispielbericht',
        eyebrow: 'Einblick in die Prüfung vom 28. November 2026',
        heading: 'Beispielbericht für Komplett Webdesign',
        body: 'Meine Prüffrage war, ob jemand vom Suchergebnis bis zur passenden Anfrage kommt. Diese drei Ausschnitte zeigen, was ich gefunden, wie ich es eingeordnet und wie ich es geprüft habe.',
        findings: [
          {
            title: 'Zuerst den Anfrageweg reparieren',
            text: 'Mitten auf der Business-Paketseite führte „Projekt anfragen“ zum allgemeinen Kontakt. Wer seinen Leistungsumfang schon gewählt hatte, verlor damit den Paketbezug. Der Button öffnet jetzt das Formular auf derselben Seite. Dort ist das Business-Paket bereits hinterlegt.',
            image: { src: '/images/leistungen/beispielaudit/business-anfrage.webp', width: 748, height: 416, alt: 'Im Business-Paket steht „Business-Website planen“ direkt über „Pakete vergleichen“.' },
            href: '/pakete/business#kontaktformular', label: 'Formular des Business-Pakets öffnen'
          },
          {
            title: 'Danach den nächsten Schritt im Ratgeber klären',
            text: 'Der Makler-Check erklärte ausführlich, wie Eigentümer eine Bewertung anfragen können. Oben schickte „Alle Artikel“ Leser wieder zur Blogübersicht. Wer den beschriebenen Ablauf für das eigene Büro umsetzen lassen möchte, erreicht jetzt direkt das Angebot für Makler-Websites.',
            image: { src: '/images/leistungen/beispielaudit/makler-check.webp', width: 765, height: 165, alt: 'Der Makler-Check bietet „Website für mein Maklerbüro planen“ als ersten Schritt an.' },
            href: '/blog/immobilienmakler-homepage-check', label: 'Einstieg des Makler-Checks ansehen'
          },
          {
            title: 'Eine funktionierende Weiterleitung beibehalten',
            text: 'Die frühere Adresse des Kostenratgebers leitet mit HTTP 301 direkt zum aktuellen Artikel weiter. Der Zielartikel lädt erfolgreich und zeigt auf seine eigene Adresse als Original. An diesem Übergang war keine Reparatur nötig.',
            image: { src: '/images/leistungen/beispielaudit/preisartikel.webp', width: 765, height: 249, alt: 'Am Ziel der Weiterleitung steht der Artikel „Webdesign-Preise 2027: Was kostet eine Website?“.' },
            href: '/blog/webdesign-preise-2027', label: 'Aktuellen Kostenratgeber ansehen'
          }
        ]
      },
      {
        id: 'freeVsPaid',
        eyebrow: 'Abgrenzung',
        heading: 'Kostenloser Schnellcheck oder bezahltes Audit?',
        body: 'Der kostenlose Schnellcheck ist eine erste Orientierung und kann automatisiert wichtige Signale prüfen. Das bezahlte Audit geht tiefer: Ich bewerte mehrere Bereiche im Zusammenhang, ordne Auffälligkeiten ein und formuliere konkrete Prioritäten für Optimierung, Relaunch oder Local SEO.',
        points: [
          'Schnellcheck: erste Orientierung, begrenzte Tiefe und guter Einstieg über den Website-Tester',
          'Audit: manuelle Einordnung, priorisierte Handlungsempfehlungen und klarere nächste Schritte',
          'beide Ansätze ersetzen keine Rechtsberatung und keine langfristige SEO-Strategie'
        ]
      },
      {
        id: 'targetGroups',
        eyebrow: 'Zielgruppen',
        heading: 'Für wen ein Website-Audit passt',
        body: 'Das Audit passt zu kleinen Unternehmen, Selbstständigen und lokalen Anbietern mit bestehender Website. Besonders sinnvoll ist es, wenn die Website veraltet wirkt, wenig Anfragen bringt, langsam lädt, mobil schwach ist oder unklar bleibt, ob Optimierung oder Relaunch der bessere nächste Schritt ist.',
        points: [
          'bestehende Websites mit schwacher Anfrageleistung, unklarer Struktur oder veralteter Technik',
          'Unternehmen vor Relaunch, Local-SEO-Ausbau oder Website-Optimierung',
          'nicht ausgelegt als Enterprise-Gutachten, Shop-Tiefenanalyse oder technischer Sicherheitstest'
        ]
      },
      {
        id: 'auditAreas',
        eyebrow: 'Überblick',
        heading: 'Analysebereiche im Audit',
        body: 'Je nach Umfang werden SEO, Technik, Ladezeit, mobile Darstellung, UX, Trust, Conversion, Local SEO, Inhalte, Struktur und Kontaktführung geprüft. Wichtig ist nicht nur, ob einzelne Punkte auffallen, sondern welche Maßnahmen für dein Projekt wirklich Priorität haben.',
        points: [
          'SEO, Indexierbarkeit, Struktur, Inhalte, interne Links und strukturierte Daten einordnen',
          'Technik, Ladezeit, mobile Nutzbarkeit, Formularwege und externe Skripte prüfen',
          'Trust, Angebot, Kontaktführung und lokale Sichtbarkeit aus Kundensicht bewerten'
        ]
      },
      {
        id: 'seo',
        eyebrow: 'SEO',
        heading: 'SEO-Analyse ohne Ranking-Versprechen',
        body: 'Die SEO-Analyse betrachtet Title, Meta Description, H1/H2-Struktur, Indexierbarkeit, Canonicals, interne Verlinkung, URL-Struktur, Inhalte, Keyword-Ausrichtung, Duplicate-Content-Risiken, strukturierte Daten sowie Sitemap- und robots-Signale im passenden Umfang. Bestimmte Positionen bei Google werden nicht zugesagt.',
        points: [
          'Onpage-Signale und Seitenstruktur mit der Suchintention abgleichen',
          'fehlende oder widersprüchliche Meta-Daten, Überschriften und interne Links markieren',
          'keine Zusage für bestimmte Rankings, sondern nachvollziehbare SEO-Prioritäten'
        ]
      },
      {
        id: 'technology',
        eyebrow: 'Technik',
        heading: 'Technische Grundlage und Fehlerquellen prüfen',
        body: 'Technisch geht es um HTML-Struktur, Serverausgabe, mobile Grundlage, JavaScript-Abhängigkeiten, Formularfunktion, Fehlerseiten, kaputte Links, HTTPS-Grundlage, externe Skripte und mögliche CMS- oder Plugin-Altlasten. Das ist eine technische Sichtprüfung, kein Penetration-Test.',
        points: [
          'HTML-Struktur, Formularwege, 404-Seiten und Linkfehler einordnen',
          'externe Skripte, unnötige Abhängigkeiten und technische Bremsen sichtbar machen',
          'Sicherheit nur als sichtbare technische Grundlage betrachten, nicht als tiefgreifenden Sicherheitstest'
        ]
      },
      {
        id: 'performance',
        eyebrow: 'Performance',
        heading: 'Ladezeit und Performance realistisch einordnen',
        body: 'Bei der Performance-Prüfung geht es um große Bilder, Bildformate, Optimierungsmöglichkeiten, Lazy Loading, JavaScript- und CSS-Ballast, mobile Ladezeit, Layout Shift und Core Web Vitals als Orientierung. Ein bestimmter PageSpeed-Wert wird nicht versprochen.',
        points: [
          'Bildgrößen, Formate und Cloudinary-Optionen prüfen, soweit sichtbar oder relevant',
          'JavaScript, CSS, Third-Party-Skripte und mobile Ladezeit priorisieren',
          'Core Web Vitals als Hinweis nutzen, nicht als feste Ergebniszusage'
        ]
      },
      {
        id: 'ux',
        eyebrow: 'UX',
        heading: 'UX und mobile Nutzung aus Kundensicht prüfen',
        body: 'Eine Website muss schnell verständlich und mobil gut bedienbar sein. Deshalb prüfe ich Navigation, Lesbarkeit, Kontaktwege, CTA-Sichtbarkeit, Formularlänge, Abschnittsstruktur, Verständlichkeit und Nutzerführung besonders mit Blick auf kleine Bildschirme.',
        points: [
          'mobile Lesbarkeit, Tap-Ziele, Abschnittslängen und visuelle Reihenfolge bewerten',
          'Kontaktwege, Formulare und zentrale Entscheidungen auf Reibung prüfen',
          'unklare Seitenführung und zu viele konkurrierende Wege sichtbar machen'
        ]
      },
      {
        id: 'trust',
        eyebrow: 'Trust',
        heading: 'Trust und Angebotskommunikation prüfen',
        body: 'Besucher müssen schnell verstehen, was angeboten wird, für wen es passt und warum sie anfragen sollten. Im Audit werden Angebot, Referenzen, echte Bewertungen, Preisrahmen, Ansprechpartner, lokale Ausrichtung, FAQ und rechtlich sensible Aussagen auf Verständlichkeit und Glaubwürdigkeit geprüft.',
        points: [
          'Angebot, Zielgruppe und nächster Schritt müssen ohne langes Suchen erkennbar sein',
          'Referenzen und Bewertungen nur als echte, vorhandene Vertrauenselemente einordnen',
          'überzogene oder rechtlich sensible Aussagen als Risiko markieren'
        ]
      },
      {
        id: 'conversion',
        eyebrow: 'Conversion',
        heading: 'CTA-Führung und Anfragewege bewerten',
        body: 'Conversion bedeutet hier nicht Garantien, sondern eine bessere Entscheidungsführung. Ich prüfe, ob es eine klare Haupt-CTA gibt, ob zu viele CTA-Wege konkurrieren, ob Kontaktformular und Paketführung sichtbar sind und ob Vertrauen aufgebaut wird, bevor Besucher anfragen sollen.',
        points: [
          'Haupt-CTA, sekundäre CTAs, Formulare und Kontaktwege auf Klarheit prüfen',
          'Nutzerpfad, Danke-Seite und spätere Messbarkeit als optionale Themen einordnen',
          'keine Zusage für mehr Anfragen, Leads oder Umsatz'
        ]
      },
      {
        id: 'localSeo',
        eyebrow: 'Local SEO',
        heading: 'Lokale Sichtbarkeit als eigener Prüfbereich',
        body: 'Für lokale Unternehmen kann das Audit prüfen, ob lokale Keywords, Standort- und Kontaktinformationen, Google Business Profile, lokale Seitenstruktur, interne Links, strukturierte Daten und lokale Trust-Signale zusammenpassen. Auch hier geht es um Grundlagen, nicht um feste Google-Positionen.',
        points: [
          'lokale Suchintention, Leistungsseiten und Einzugsgebiet einordnen',
          'Google Business Profile und Website-Inhalte auf Konsistenz prüfen',
          'bei Bedarf auf eine separate Local-SEO-Optimierung verweisen'
        ]
      },
      {
        id: 'legalBoundary',
        eyebrow: 'Rechtliches',
        heading: 'Rechtstexte nur technisch und sichtbar einordnen',
        body: 'Rechtliche Inhalte werden nicht verbindlich geprüft. Ich kann technische oder sichtbare Auffälligkeiten benennen, zum Beispiel fehlende Rechtstext-Seiten, externe Dienste oder Cookie-Hinweise. Das ersetzt keine Rechtsberatung; bei Bedarf sollte eine spezialisierte Prüfung erfolgen.',
        points: [
          'Impressum, Datenschutzerklärung und Cookie-Hinweise nur als sichtbare/technische Punkte einordnen',
          'externe Dienste und Consent-Themen vorsichtig dokumentieren',
          'ersetzt keine Rechtsberatung und kein Datenschutzgutachten'
        ]
      },
      {
        id: 'deliverables',
        eyebrow: 'Ergebnis',
        heading: 'Was du nach dem Audit bekommst',
        body: 'Das Ergebnis ist keine lose Liste von Einzelproblemen. Du bekommst priorisierte Schwachstellen, konkrete Empfehlungen, schnelle Verbesserungsmöglichkeiten und eine Einschätzung, ob Optimierung, Relaunch, Local SEO oder Wartung als nächster Schritt sinnvoll ist.',
        points: [
          'priorisierte Handlungsempfehlungen statt ungewichteter Fehlerliste',
          'SEO-, Technik-, UX-, Conversion- und Local-SEO-Hinweise im vereinbarten Umfang',
          'je nach Paket schriftliche Zusammenfassung, Checkliste, Maßnahmenplan oder Gespräch'
        ]
      },
      {
        id: 'relaunchConnection',
        eyebrow: 'Einordnung',
        heading: 'Audit als Vorbereitung für Relaunch oder Optimierung',
        body: 'Ein Audit hilft besonders dann, wenn du unsicher bist, ob deine Website repariert, optimiert oder neu aufgebaut werden sollte. Es kann Relaunch-Risiken sichtbar machen, Paketwahl erleichtern und zeigen, ob Local SEO oder laufende Wartung eine Rolle spielen.',
        points: [
          'Optimierung reicht, wenn Struktur und Technik grundsätzlich tragfähig sind',
          'Relaunch wird plausibler, wenn Design, Inhalte, Technik und Anfrageführung gleichzeitig bremsen',
          'Audit-Ergebnis kann als Grundlage für Angebot, Paketwahl oder Maßnahmenliste dienen'
        ]
      },
      {
        id: 'pricing',
        eyebrow: 'Preisrahmen',
        heading: 'Was ein Website-Audit kosten kann',
        body: `Der Umfang hängt von Website-Größe, Analysebereichen, gewünschter Auswertung und Besprechung ab. ${PACKAGE_GLOBAL_NOTES.vatNote}`,
        points: [
          addOnPricePoint('website-audit', 'Website-Audit', 'ab 199–699 €', 'als Orientierung für eine strukturierte Prüfung mit Empfehlungen.'),
          'Kurz-Audit ab 199 €: kompakte Auswertung mit wichtigsten Problemen und Empfehlungen.',
          'Standard-Audit ab 399 €: SEO, Technik, UX, Conversion, Local SEO und priorisierte Handlungsempfehlungen.',
          'Relaunch-Audit ab 699 €: umfangreichere Prüfung als Relaunch-Vorbereitung mit Struktur, Risiken und Prioritäten.'
        ]
      },
      {
        id: 'process',
        eyebrow: 'Ablauf',
        heading: 'So läuft ein Website-Audit ab',
        body: 'Der Ablauf startet mit deiner Anfrage und der Website-URL. Danach klären wir Ziel, Umfang und Analysebereiche. Anschließend folgt die Auswertung mit Empfehlungen und optionalem Gespräch. Bitte sende keine Passwörter oder vertraulichen Zugangsdaten über das Formular.',
        points: [
          'Anfrage stellen, Website-URL senden und Ziel des Audits klären',
          'Umfang festlegen, Website analysieren und Empfehlungen priorisieren',
          'nächsten Schritt als Optimierung, Relaunch, Local SEO oder Wartung einordnen'
        ]
      },
      {
        id: 'notIncluded',
        eyebrow: 'Grenzen',
        heading: 'Was nicht Teil des Audits ist',
        body: 'Das Audit ist eine Analyse- und Entscheidungsgrundlage. Umsetzung, laufende Betreuung und externe Kampagnen werden getrennt betrachtet, damit Aufwand und Verantwortung klar bleiben.',
        points: [
          'Rechtsberatung, Datenschutzgutachten, Penetration-Test, Backlinkaufbau, Google Ads oder Social Media',
          'Umsetzung aller Empfehlungen, Relaunch, Wartung, Tracking-Einrichtung, neue Texte oder Migration',
          'keine Zusage für Rankings, Anfragen, Leads, Umsatz oder bestimmte Performance-Werte'
        ]
      }
    ],
    cta: {
      label: 'Website-Audit anfragen',
      href: '/kontakt?projektart=website-audit',
      text: 'Schick mir die Website-URL und beschreibe kurz, was dich aktuell unsicher macht. Danach klären wir, ob ein Kurz-Audit, Standard-Audit oder Relaunch-Audit sinnvoll ist.'
    },
    secondaryCta: {
      label: 'Kostenlosen Schnellcheck starten',
      href: '/website-tester'
    },
    finalCta: {
      label: 'Website prüfen lassen',
      href: '/kontakt?projektart=website-audit',
      text: 'Wenn du wissen möchtest, ob Optimierung, Relaunch oder Local SEO der richtige nächste Schritt ist, liefert ein Audit eine klare Entscheidungsgrundlage.',
      secondaryLabel: 'Relaunch besprechen',
      secondaryHref: '/leistungen/website-relaunch'
    },
    faq: [
      {
        question: 'Was ist ein Website-Audit?',
        answer: 'Ein Website-Audit ist eine strukturierte Analyse einer bestehenden Website. Es bewertet SEO, Technik, Ladezeit, UX, Trust, Conversion, Local SEO und Anfragewege im vereinbarten Umfang.'
      },
      {
        question: 'Was ist der Unterschied zum kostenlosen Website-Check?',
        answer: 'Der kostenlose Website-Check liefert eine erste Orientierung. Das bezahlte Audit ist eine vertiefte manuelle Einordnung mit priorisierten Empfehlungen und klareren nächsten Schritten.'
      },
      {
        question: 'Für wen ist ein Website-Audit sinnvoll?',
        answer: 'Sinnvoll ist es für Unternehmen mit bestehender Website, wenig Anfragen, schwacher mobiler Nutzung, unklarer Struktur, langsamer Ladezeit oder bevor ein Relaunch entschieden wird.'
      },
      {
        question: 'Was wird geprüft?',
        answer: 'Je nach Umfang werden SEO, Technik, Ladezeit, mobile Darstellung, UX, Trust, Conversion, Local SEO, Inhalte, Struktur und Kontaktführung geprüft.'
      },
      {
        question: 'Wird SEO geprüft?',
        answer: 'Ja. Title, Meta Description, Überschriften, Indexierbarkeit, Canonicals, interne Links, URL-Struktur, Inhalte und strukturierte Daten können geprüft werden. Suchpositionen werden nicht zugesagt.'
      },
      {
        question: 'Wird die Technik geprüft?',
        answer: 'Ja. HTML-Struktur, Serverausgabe, JavaScript-Abhängigkeiten, Formularfunktion, Fehlerseiten, kaputte Links, HTTPS-Grundlage und externe Skripte können eingeordnet werden.'
      },
      {
        question: 'Wird die Ladezeit geprüft?',
        answer: 'Ja. Bilder, Formate, JavaScript, CSS, mobile Ladezeit, Layout Shift und Core-Web-Vitals-Signale können als Orientierung betrachtet werden. Ein bestimmter Score wird nicht versprochen.'
      },
      {
        question: 'Wird UX und Conversion geprüft?',
        answer: 'Ja. Navigation, Lesbarkeit, CTA-Führung, Kontaktwege, Formularlänge, Abschnittsstruktur, Trust und mobile Nutzung werden auf Klarheit und Reibung geprüft.'
      },
      {
        question: 'Wird Local SEO geprüft?',
        answer: 'Ja, wenn lokale Sichtbarkeit relevant ist. Dann werden lokale Begriffe, Seitenstruktur, Standortinfos, Google Business Profile und lokale Trust-Signale betrachtet.'
      },
      {
        question: 'Ist das Audit eine Rechtsberatung?',
        answer: 'Nein. Ich kann technische oder sichtbare Auffälligkeiten zu Rechtstext-Seiten, externen Diensten und Cookie-Hinweisen benennen. Das ersetzt keine Rechtsberatung.'
      },
      {
        question: 'Gibt es eine Garantie für bessere Rankings?',
        answer: 'Nein. Das Audit zeigt Schwachstellen und Prioritäten. Bestimmte Google-Positionen oder Sichtbarkeitsentwicklungen können nicht zugesagt werden.'
      },
      {
        question: 'Was kostet ein Website-Audit?',
        answer: 'Als Orientierung liegt ein Website-Audit bei 199–699 €. Kurz-Audits starten ab 199 €, Standard-Audits ab 399 € und umfangreichere Relaunch-Audits ab 699 €. Preise verstehen sich gemäß § 19 UStG ohne Ausweis der Umsatzsteuer.'
      },
      {
        question: 'Wie lange dauert ein Audit?',
        answer: 'Das hängt vom Umfang und von der Website-Größe ab. Kleine Kurz-Audits sind schneller einzuordnen, vertiefte Relaunch-Audits brauchen mehr Analyse- und Auswertungszeit.'
      },
      {
        question: 'Bekomme ich konkrete Empfehlungen?',
        answer: 'Ja. Ziel sind priorisierte Handlungsempfehlungen, damit klarer wird, welche Punkte zuerst verbessert werden sollten.'
      },
      {
        question: 'Kann das Audit vor einem Relaunch helfen?',
        answer: 'Ja. Es kann zeigen, welche Inhalte, URLs, Technikthemen und Nutzerführungsprobleme vor einem Relaunch beachtet werden sollten.'
      },
      {
        question: 'Kannst du die Empfehlungen auch umsetzen?',
        answer: 'Ja, viele Empfehlungen können später als Optimierung, Relaunch, Local SEO oder Wartung separat angeboten werden. Die Umsetzung ist nicht automatisch Teil des Audits.'
      },
      {
        question: 'Muss ich Zugangsdaten schicken?',
        answer: 'Nein. Für die erste Anfrage solltest du keine Passwörter oder vertraulichen Zugangsdaten senden. Falls später Zugriff nötig wird, wird das separat und bewusst geklärt.'
      },
      {
        question: 'Ist ein Audit besser als direkt ein Relaunch?',
        answer: 'Wenn unklar ist, ob ein Relaunch nötig ist, kann ein Audit helfen. Es zeigt, ob gezielte Optimierung reicht oder ob mehrere Grundprobleme für einen Relaunch sprechen.'
      },
      {
        question: 'Kann ich nur einen bestimmten Bereich prüfen lassen?',
        answer: 'Ja. Ein Audit kann auf SEO, Technik, Ladezeit, UX, Local SEO oder Relaunch-Vorbereitung fokussiert werden, wenn nur ein bestimmter Bereich relevant ist.'
      },
      {
        question: 'Wie frage ich ein Audit an?',
        answer: 'Nutze die Kontaktseite, sende die Website-URL und beschreibe kurz dein Ziel. Danach klären wir Umfang, Analysebereiche und passenden Preisrahmen.'
      }
    ],
    internalLinks: [
      { label: 'Kontakt', href: '/kontakt?projektart=website-audit', text: 'Website-Audit mit URL und Ziel anfragen' },
      { label: 'Kostenloser Website-Tester', href: '/website-tester', text: 'Erste Orientierung vor dem bezahlten Audit starten' },
      { label: 'Website-Relaunch Berlin', href: '/leistungen/website-relaunch', text: 'Audit-Ergebnisse für Relaunch-Entscheidungen nutzen' },
      { label: 'Local SEO Berlin', href: '/leistungen/local-seo', text: 'Lokale Sichtbarkeit als Folgethema einordnen' },
      { label: 'Webdesign Berlin', href: '/', text: 'Komplette Website-Umsetzung nach der Analyse prüfen' },
      { label: 'Pakete', href: '/pakete', text: 'Start, Business, Wachstum und Individuell vergleichen' },
      { label: 'Zusatzleistungen', href: '/leistungen/zusatzleistungen-webdesign', text: 'Audit, Tracking, Local SEO und weitere Add-ons einordnen' },
      { label: 'Laufende Kosten', href: '/leistungen/laufende-kosten-website', text: 'Betriebskosten und externe Tools nach dem Audit einplanen' }
    ],
    todos: [
      'Nach Phase-Finish prüfen, ob Startseite, Website-Tester, Footer und Zusatzleistungen prominent auf /leistungen/website-audit verlinken sollen.',
      'Falls ein eigenständiges Audit-Angebotsformat entsteht, Preisstaffeln in data/addOns.js weiter zentralisieren.'
    ]
  },
  {
    slug: 'landingpage-erstellen-lassen',
    path: '/leistungen/landingpage-erstellen-lassen',
    primaryKeyword: 'landingpage erstellen lassen',
    parentBreadcrumb: { label: 'Leistungen', href: '/leistungen' },
    title: 'Landingpage erstellen lassen ab 799 € | Berlin, 1–2 Wochen',
    description: 'Landingpage erstellen lassen vom Webdesigner aus Berlin: individuelles Design, klare Anfrageführung, schnelle Ladezeit. Ab 799 €, in 1–2 Wochen online.',
    h1: 'Landingpage erstellen lassen in Berlin',
    breadcrumbLabel: 'Landingpage erstellen lassen',
    editorialImage: MARKETING_IMAGES.homeSolution,
    overview: {
      title: 'Landingpage auf einen Blick',
      items: [
        { label: 'Ausgangslage', text: 'Du willst ein Angebot, eine Aktion oder eine Kampagne gezielt bewerben, und Besucher sollen genau eine Sache tun: anfragen, anrufen oder einen Termin buchen.' },
        { label: 'Leistungsumfang', text: 'Konzept und Seitenaufbau, individuelles Design, Umsetzung für Handy und Desktop, Formular oder Anruf-Button, SEO-Grundlage und Livegang. Texte und Tracking auf Wunsch.' },
        { label: 'Nicht enthalten', text: 'Anzeigenschaltung und laufende Kampagnenbetreuung, Rechtstexte sowie externe Tools. Das klären wir vorab, damit Umfang und Kosten klar sind.' },
        { label: 'Ablauf', text: 'Kurzes Gespräch, Inhalte sammeln, Entwurf und Umsetzung, Feedback und Livegang. Meist in 1–2 Wochen, sobald Texte und Bilder vorliegen.' },
        { label: 'Ergebnis oder Beleg', text: 'Am Muster für eine Büroreinigung siehst du, was eine Hausverwaltung nach dem Klick auf eine Anzeige vorfindet und wie daraus eine Besichtigungsanfrage wird.' },
        { label: 'Kosten und nächster Schritt', text: 'Ab 799 €, je nach Umfang bis etwa 1.499 €. Nach deiner kurzen Anfrage bekommst du ein Angebot mit klarem Preis für deinen Umfang.' }
      ],
      proof: {
        label: 'Muster-Landingpage für eine Büroreinigung ansehen',
        href: '#muster-landingpage',
        text: 'Vom konkreten Angebot bis zur Besichtigung. Du kannst den Anfrageweg auf dieser Seite ausprobieren.'
      }
    },
    intro: 'Du brauchst eine Seite für ein konkretes Angebot, eine Google-Ads-Kampagne oder eine neue Leistung? Ich erstelle dir eine individuelle Landingpage: klar aufgebaut, schnell geladen und auf genau eine Anfrage ausgerichtet. Ab 799 €, meist in 1–2 Wochen online, sobald Texte und Bilder vorliegen.',
    service: {
      name: 'Landingpage erstellen lassen',
      serviceType: 'Landingpage-Erstellung',
      areaServed: ['Berlin', 'Brandenburg'],
      offer: { minPrice: 799, maxPrice: 1499 }
    },
    sections: [
      {
        id: 'useCases',
        eyebrow: 'Einsatz',
        heading: 'Wann sich eine Landingpage lohnt',
        body: 'Eine Landingpage ist eine einzelne Seite mit genau einem Ziel. Sie lohnt sich immer dann, wenn Besucher mit einer konkreten Erwartung kommen und diese sofort erfüllt sehen sollen.',
        points: [
          'Google Ads oder Social-Media-Anzeigen: Besucher landen direkt beim beworbenen Angebot statt auf der Startseite',
          'neue Leistung, Aktion oder Veranstaltung schnell und eigenständig online bringen',
          'lokale Angebote wie „Fensterreinigung in Pankow“ gezielt für eine Suchanfrage aufbereiten',
          'als Ergänzung zu deiner bestehenden Website, ohne diese umbauen zu müssen'
        ]
      },
      {
        id: 'included',
        eyebrow: 'Leistungsumfang',
        heading: 'Das ist in deiner Landingpage enthalten',
        body: 'Du bekommst keine Vorlage, sondern eine Seite, die für dein Angebot geplant und gestaltet wird. Ich setze sie selbst um und bin während des ganzen Projekts dein direkter Ansprechpartner.',
        points: [
          'Konzept: Aufbau, Reihenfolge der Argumente und die eine Handlung, zu der die Seite führt',
          'individuelles Design passend zu deinem Auftritt, für Handy und Desktop',
          'Kontaktformular, Anruf-, WhatsApp- oder Terminbutton',
          'SEO-Grundlage mit Seitentitel, Beschreibung und sauberer Überschriften-Struktur',
          'schnelle Ladezeit durch optimierte Bilder und schlanken Code',
          'Livegang auf deiner Domain oder als Unterseite deiner bestehenden Website'
        ]
      },
      {
        id: 'structure',
        eyebrow: 'Aufbau',
        heading: 'So ist eine Landingpage aufgebaut, die Anfragen bringt',
        body: 'Gute Landingpages beantworten die Fragen der Besucher in genau der Reihenfolge, in der sie entstehen. Diese Bausteine plane ich für dein Angebot, nicht jede Seite braucht alle davon.',
        points: [
          'Überschrift mit klarem Nutzen: Was bekomme ich, und für wen ist das?',
          'Angebot und Vorteile in wenigen, konkreten Punkten statt Werbefloskeln',
          'Vertrauen: echte Bewertungen, Referenzen und Fotos von dir oder deinem Team',
          'Ablauf und Preisrahmen, damit niemand raten muss',
          'Antworten auf typische Einwände als kurze FAQ',
          'ein Kontaktweg, der mehrfach auf der Seite erreichbar ist und schnell funktioniert'
        ]
      },
      {
        id: 'pricing',
        eyebrow: 'Kosten',
        heading: 'Was kostet eine Landingpage?',
        body: `Eine Landingpage kostet bei mir ab 799 €. Der genaue Preis hängt vor allem von Textumfang, Anzahl der Abschnitte, Formular und Bildmaterial ab. ${PACKAGE_GLOBAL_NOTES.vatNote}`,
        points: [
          addOnPricePoint('landingpage', 'Landingpage', 'ab 799–1.499 €', 'für eine eigenständige Zielseite mit Konzept, Design, Umsetzung und Livegang.'),
          addOnPricePoint('texterstellung-erweitert', 'Texterstellung', 'ab 250–900 €', 'wenn ich die Texte für dich schreibe, statt deine Texte zu strukturieren.'),
          addOnPricePoint('tracking-einrichtung', 'Tracking-Einrichtung', 'ab 150–400 €', 'wenn du Anfragen und Klicks datenschutzbewusst auswerten möchtest.'),
          'Laufende Kosten: Hosting ab 5 € im Monat, falls die Seite nicht auf deiner bestehenden Website läuft.'
        ]
      },
      {
        id: 'process',
        eyebrow: 'Ablauf',
        heading: 'In 1–2 Wochen online: so läuft es ab',
        body: 'Wie schnell die Seite online ist, hängt vor allem davon ab, wann Texte, Bilder und Rückmeldungen da sind. Liegen die Inhalte vor, ist eine Landingpage meist in 1–2 Wochen live.',
        points: [
          'Kurzes Gespräch: Angebot, Zielgruppe und gewünschte Anfrage klären',
          'Inhalte sammeln: deine Texte und Bilder, auf Wunsch schreibe ich die Texte',
          'Entwurf und Umsetzung: Aufbau, Design und Technik aus einer Hand',
          'Feedback einarbeiten, gemeinsam prüfen und live stellen'
        ]
      },
      {
        id: 'landingpageVsWebsite',
        eyebrow: 'Abgrenzung',
        heading: 'Landingpage oder komplette Website?',
        body: 'Eine Landingpage konzentriert sich auf ein Angebot und eine Handlung. Eine Website stellt dein Unternehmen mit allen Leistungen, Referenzen und Kontaktwegen dauerhaft vor. Fehlt dir noch ein Gesamtauftritt, ist ein Website-Paket oft die bessere erste Investition.',
        points: [
          'Landingpage: ein Fokus, wenig Ablenkung, ideal für Anzeigen und Aktionen',
          'Website: mehrere Leistungen, Unternehmensinfos und langfristige Sichtbarkeit bei Google',
          'beides kombinierbar: eine Website mit zusätzlicher Landingpage für eine Kampagne'
        ]
      },
      {
        id: 'adsAndSeo',
        eyebrow: 'Google Ads & SEO',
        heading: 'Für Anzeigen und für die Google-Suche geeignet',
        body: 'Für Google Ads oder Social Ads baue ich die Seite so, dass sie genau zur Anzeige passt und schnell lädt. Relevanz und Ladezeit fließen bei Google Ads in die Qualitätsbewertung ein. Soll die Seite auch ohne Anzeigen bei Google gefunden werden, plane ich Inhalte, Überschriften und interne Links für die passende Suchanfrage.',
        points: [
          'Anzeige, Überschrift und Angebot passen zusammen, damit Besucher nicht abspringen',
          'Tracking kann optional eingerichtet werden, datenschutzbewusst und erst nach Zustimmung der Besucher',
          'keine Garantie für Leads, Verkäufe oder Umsatz, aber eine saubere Grundlage, die du messen kannst'
        ]
      },
      {
        id: 'whyMe',
        eyebrow: 'Persönlich',
        heading: 'Warum mit mir?',
        body: 'Ich bin Sören, Webdesigner aus Berlin-Lichtenberg. Du sprichst vom ersten Gespräch bis zum Livegang mit mir, nicht mit wechselnden Ansprechpartnern. Jede Seite setze ich individuell um, ohne Baukasten und ohne Template-Look.',
        points: [
          'direkter Draht per Telefon, WhatsApp oder E-Mail',
          'echte Projekte aus Berlin, zum Beispiel für TM Sauber & Mehr und das Café Zur alten Backstube',
          'schnelle, technisch saubere Seiten, so wie diese Website selbst'
        ]
      },
      {
        id: 'notIncluded',
        eyebrow: 'Transparenz',
        heading: 'Was nicht automatisch enthalten ist',
        body: 'Damit Aufwand und Kosten klar bleiben, besprechen wir diese Punkte vorab und kalkulieren sie bei Bedarf separat.',
        points: [
          'Anzeigenschaltung, Budgetverwaltung und laufende Kampagnenbetreuung',
          'professionelle Fotos, Bildlizenzen und Übersetzungen',
          'Buchungs- oder Zahlungssysteme, CRM-Anbindungen und Kosten externer Tools',
          'Rechtstexte: Impressum und Datenschutzerklärung binde ich ein, ihre Erstellung ist keine Rechtsberatung'
        ]
      }
    ],
    cta: {
      label: 'Landingpage anfragen',
      href: '/kontakt?projektart=landingpage',
      text: 'Beschreibe kurz dein Angebot, deine Zielgruppe und was Besucher tun sollen. Du bekommst eine Einschätzung zu Umfang, Preis und Zeitplan.'
    },
    secondaryCta: {
      label: 'Preise ansehen',
      href: '#pricing'
    },
    finalCta: {
      label: 'Landingpage-Projekt besprechen',
      href: '/kontakt?projektart=landingpage',
      text: 'Schreib mir kurz, worum es geht. Ich melde mich mit einer ehrlichen Einschätzung, ob eine Landingpage oder eine Website für dich sinnvoller ist.',
      secondaryLabel: 'Pakete ansehen',
      secondaryHref: '/pakete'
    },
    faq: [
      {
        question: 'Was kostet eine Landingpage?',
        answer: 'Eine Landingpage kostet bei mir ab 799 €, je nach Umfang bis etwa 1.499 €. Den Preis bestimmen vor allem Textumfang, Anzahl der Abschnitte, Formular und Bildmaterial. Preise verstehen sich gemäß § 19 UStG ohne Ausweis der Umsatzsteuer.'
      },
      {
        question: 'Wie schnell ist meine Landingpage online?',
        answer: 'Meist in 1–2 Wochen, sobald Texte und Bilder vorliegen. Schreibe ich die Texte für dich oder sind mehrere Feedbackrunden nötig, plane ich etwas mehr Zeit ein.'
      },
      {
        question: 'Was brauche ich für den Start?',
        answer: 'Eine kurze Beschreibung deines Angebots, deiner Zielgruppe und der gewünschten Handlung, zum Beispiel Anruf oder Anfrage. Dazu Logo, vorhandene Texte und Bilder. Fehlt etwas davon, finden wir gemeinsam eine Lösung.'
      },
      {
        question: 'Eignet sich die Landingpage für Google Ads?',
        answer: 'Ja. Ich baue sie passend zu deiner Anzeige und achte auf kurze Ladezeiten. Die Anzeigenschaltung selbst, das Budget und die Kampagnenbetreuung sind nicht enthalten.'
      },
      {
        question: 'Kann eine Landingpage bei Google gefunden werden?',
        answer: 'Ja, wenn sie für eine konkrete Suchanfrage geplant wird: mit passenden Inhalten, Überschriften, Seitentitel und internen Links. Bestimmte Positionen kann niemand seriös zusagen.'
      },
      {
        question: 'Landingpage oder Website: was brauche ich?',
        answer: 'Für ein einzelnes Angebot oder eine Kampagne reicht eine Landingpage. Ist dein Unternehmen online noch gar nicht oder nur veraltet vertreten, lohnt sich meist zuerst eine Website, etwa das Start-Paket.'
      },
      {
        question: 'Sind die Texte enthalten?',
        answer: 'Gelieferte Texte bringe ich in eine klare Struktur und kürze sie bei Bedarf. Soll ich die Texte komplett schreiben, kostet das je nach Umfang ab 250 €.'
      },
      {
        question: 'Kann ich die Inhalte später selbst ändern?',
        answer: 'Kleine Änderungen übernehme ich gern für dich. Auf Wunsch richte ich eine einfache Bearbeitung ein, mit der du Texte selbst anpasst.'
      },
      {
        question: 'Gibt es eine Garantie für Anfragen?',
        answer: 'Nein, das kann niemand seriös versprechen. Ich sorge für eine klare Seite, die schnell lädt und den Kontakt leicht macht. Wie viele Anfragen kommen, hängt auch von Angebot, Preis und Werbung ab.'
      },
      {
        question: 'Arbeitest du nur in Berlin?',
        answer: 'Ich sitze in Berlin-Lichtenberg und arbeite vor allem für Unternehmen aus Berlin und Brandenburg. Gespräche sind persönlich in Berlin oder online per Video möglich.'
      }
    ],
    internalLinks: [
      { label: 'Kontakt', href: '/kontakt?projektart=landingpage', text: 'Landingpage anfragen und Aufwand einschätzen lassen' },
      { label: 'Referenzen', href: '/referenzen', text: 'Echte Projekte aus Berlin ansehen' },
      { label: 'Pakete', href: '/pakete', text: 'Website-Pakete vergleichen, wenn mehr als eine Seite nötig ist' },
      { label: 'Zusatzleistungen', href: '/leistungen/zusatzleistungen-webdesign', text: 'Texte, Tracking und weitere Zusatzleistungen einordnen' },
      { label: 'Webdesign Berlin', href: '/', text: 'Komplette Website statt einzelner Zielseite prüfen' },
      { label: 'Website-Audit', href: '/leistungen/website-audit', text: 'Bestehende Website vor einer Landingpage prüfen lassen' },
      { label: 'Website-Tester', href: '/website-tester', text: 'Eigene Website kostenlos selbst testen' },
      { label: 'Local SEO Berlin', href: '/leistungen/local-seo', text: 'Lokale Landingpages für Suchanfragen in Berlin planen' },
      { label: 'Website-Relaunch Berlin', href: '/leistungen/website-relaunch', text: 'Landingpage mit einem größeren Relaunch verbinden' }
    ]
  },
  {
    slug: 'ablauf',
    path: '/ablauf',
    primaryKeyword: 'website projekt ablauf berlin',
    parentBreadcrumb: { label: 'Leistungen', href: '/leistungen' },
    title: 'Website Projekt Ablauf Berlin | Komplett Webdesign',
    description: 'Website Projekt Ablauf in Berlin: vom Erstgespräch über Struktur, Texte, Design und Technik bis zum sauberen Launch für kleine Unternehmen.',
    h1: 'Website Projekt Ablauf in Berlin',
    intro: 'Ein gutes Website-Projekt in Berlin braucht eine klare Reihenfolge. Erst werden Zielgruppe, Angebot, lokaler Wettbewerb und sinnvolle Seitenstruktur geklärt. Danach entstehen Texte, Design, technische Umsetzung und Launch-Checks, damit die Website nicht nur online geht, sondern verständlich, schnell und anfragefreundlich startet.',
    visual: {
      eyebrow: 'Ablauf im Überblick',
      heading: 'Von der Anfrage bis zum sauberen Livegang',
      text: 'Das Ablauf-Visual ordnet die wichtigsten Projektstationen: Anfrage, Struktur und Angebot, Design und Umsetzung, Feedback und Freigabe sowie Launch-Vorbereitung. Die einzelnen Schritte darunter erklären, was in jeder Phase konkret geklärt wird.',
      image: {
        src: '/images/webdesign-ablauf.webp',
        alt: 'Ablauf einer Website-Erstellung mit Anfrage, Struktur, Design, Feedback und Launch-Vorbereitung'
      }
    },
    sections: [
      {
        eyebrow: 'Start',
        heading: '1. Erstgespräch und lokale Zielklärung',
        body: 'Am Anfang stehen Angebot, Zielgruppe, Berliner Wettbewerb, Budget, vorhandene Inhalte und gewünschte Funktionen. Daraus entsteht ein realistischer Umfang statt einer losen Wunschliste.',
        points: [
          'Ziel der Website und wichtigste Zielgruppen in Berlin klären',
          'Bestehende Website, lokale Wettbewerber und Inhalte einordnen',
          'Paket, Seitenumfang und nächste Schritte abstimmen'
        ]
      },
      {
        eyebrow: 'Konzept',
        heading: '2. Struktur, Inhalte und lokale Nutzerführung',
        body: 'Die Seitenstruktur legt fest, welche Inhalte Besucher brauchen und welche Berliner Suchintentionen abgedeckt werden. Erst danach werden Texte und Anfragebereiche so geschrieben, dass sie zur Entscheidungssituation passen.',
        points: [
          'Sitemap und Navigationslogik festlegen',
          'Leistungstexte, Einwände und lokale Kontaktpunkte planen',
          'Interne Links für wichtige Seiten vorbereiten'
        ]
      },
      {
        eyebrow: 'Produktion',
        heading: '3. Design, Umsetzung und Feedback',
        body: 'Design und technische Umsetzung werden auf mobile Nutzung, Lesbarkeit, Performance und Anfrageziele ausgerichtet. Das ist besonders wichtig, weil viele lokale Suchanfragen direkt vom Smartphone kommen.',
        points: [
          'Layout und visuelle Richtung ausarbeiten',
          'Responsive Umsetzung und technische SEO-Grundlage bauen',
          'Feedbackrunden strukturiert einarbeiten'
        ]
      },
      {
        eyebrow: 'Livegang',
        heading: '4. Prüfung, Launch und Berliner Sichtbarkeit',
        body: 'Vor dem Launch werden Formulare, gelieferte Pflichtseiten, Metadaten, Indexierung, Weiterleitungen und zentrale Kontaktwege technisch geprüft. Danach können Inhalte, lokale Sichtbarkeit und Anfragewege gezielt weiterentwickelt werden.',
        points: [
          'Formulare, Links, gelieferte Pflichtseiten und mobile Darstellung testen',
          'Sitemap, Canonical und technische Signale prüfen',
          'Optimierungen nach dem Launch priorisieren'
        ]
      }
    ],
    cta: {
      label: 'Ablauf besprechen',
      href: '/kontakt',
      text: 'Wenn du ein Website-Projekt in Berlin planst, klären wir zuerst Ziele, Umfang und sinnvolle Reihenfolge.'
    },
    secondaryCta: {
      label: 'Website-Kosten lesen',
      href: '/webdesign-berlin/kosten-preise-pakete'
    },
    faq: [
      {
        question: 'Wie startet ein Website-Projekt in Berlin?',
        answer: 'Das Projekt startet mit einem Erstgespräch zu Ziel, Zielgruppe, lokalen Wettbewerbern, Leistungen, vorhandenen Inhalten, Budget und gewünschten Funktionen.'
      },
      {
        question: 'Wann entstehen die Website-Texte?',
        answer: 'Texte entstehen nach der Strukturplanung. So passen Inhalte, Reihenfolge, interne Links und Anfragebereiche zur geplanten Nutzerführung.'
      },
      {
        question: 'Wie viele Feedbackrunden sind sinnvoll?',
        answer: 'Sinnvoll sind gebündelte Feedbackrunden nach Struktur, Design und Umsetzung. Das hält Entscheidungen klar und vermeidet widersprüchliche Einzelkorrekturen.'
      },
      {
        question: 'Was wird vor dem Launch geprüft?',
        answer: 'Geprüft werden unter anderem mobile Darstellung, Formulare, Links, gelieferte Pflichtseiten, Metadaten, Canonicals, Sitemap, Ladezeit und wichtige Kontaktwege für Berliner Besucher.'
      }
    ],
    internalLinks: [
      { label: 'Webdesign Berlin', href: '/', text: 'Vom Ablauf direkt zur Projektanfrage' },
      { label: 'Website Relaunch Berlin', href: '/leistungen/website-relaunch', text: 'Bestehende Website neu strukturieren' },
      { label: 'Websites für kleine Unternehmen', href: '/', text: 'Überblick, Pakete und Ansprechpartner' },
      { label: 'Website-Kosten', href: '/webdesign-berlin/kosten-preise-pakete', text: 'Budget und laufende Kosten einordnen' },
      { label: 'Kontakt', href: '/kontakt', text: 'Projektstart vorbereiten' }
    ]
  }
]);

export function getSeoLandingPage(slug) {
  if (!slug) return null;
  return SEO_LANDING_PAGES.find((page) => page.slug === slug) || null;
}
