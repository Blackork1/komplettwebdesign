// Editorial English edition. Prices, publication flags, links, page counts and
// review allowances come from the current pricing catalogue.
const editions = {
  start: {
    name: 'Start', h1: 'A one-page website or a small starter site',
    shortDescription: 'A custom first website for a freelancer or local business with a focused offer.',
    longDescription: 'Introduce your business, outline your services and give visitors a direct way to get in touch. Choose a single scrolling page or a small set of separate pages.',
    targetGroup: 'Freelancers, founders and local businesses launching a first website.',
    notFor: 'Large migrations, a shop or a booking system.',
    textScope: 'I organise your supplied text and refine headings and calls to action.',
    seoScope: 'Page titles, descriptions, headings, internal links and image descriptions within the agreed scope.',
    features: ['Custom responsive layout', 'Your supplied content organised on the page', 'Contact option and technical SEO basics', 'Launch preparation'],
    question: 'When is a one-page website enough?',
    answer: 'When you have one clear offer and want people to call or enquire. Separate pages are useful when customers need to compare several services.'
  },
  business: {
    name: 'Business', h1: 'A business website for several services',
    shortDescription: 'A multi-page company website that connects each service to a clear enquiry route.',
    longDescription: 'Give your main services their own pages and introduce your team and past work. I organise the material you provide and connect the pages so customers can find the right service.',
    targetGroup: 'Small companies, trades, practices and consultants who need more than one page.',
    notFor: 'Large-scale migration, extensive search campaigns or complex integrations.',
    textScope: 'I structure supplied content and refine headings, introductions and calls to action.',
    seoScope: 'Metadata for the agreed main pages, headings, internal links and relevant local search basics.',
    features: ['Individual responsive design', 'Separate pages for your core services', 'Content editing and a clear contact route', 'Technical SEO and launch preparation'],
    question: 'Can I use this package to replace an existing website?',
    answer: 'Yes, for a small relaunch within the agreed page count. We review existing content and any migration or redirect work before quoting.'
  },
  wachstum: {
    name: 'Growth', h1: 'A larger website or a structured relaunch',
    shortDescription: 'A larger service website with a planned page structure, internal links and clear enquiry routes.',
    longDescription: 'Suitable when your business has outgrown its current website. We organise the services and existing content before design and agree which pages and redirects the relaunch requires.',
    targetGroup: 'Established businesses with several service lines, locations or existing pages to reorganise.',
    notFor: 'An unlimited migration, large online shop or a custom application.',
    textScope: 'I organise your material and edit headings, sections and calls to action. Long-form copy is quoted separately.',
    seoScope: 'Technical and local search foundations, internal links and agreed relaunch redirect guidance.',
    features: ['Planned site architecture', 'Custom layout for mobile and desktop', 'Metadata for the agreed pages and internal linking', 'Launch or relaunch preparation'],
    question: 'Are all my old pages included in the relaunch?',
    answer: 'We agree which pages to keep, update or redirect. A large archive or complex SEO migration needs a separate estimate.'
  },
  individuell: {
    name: 'Custom', h1: 'A custom website with the functions your business needs',
    shortDescription: 'A separately scoped project for bookings, a CMS, multilingual content, shop functions or integrations.',
    longDescription: 'We start with the workflow you need, the tools it must connect to and the people who will use it. After checking feasibility, I quote the features, testing and handover individually.',
    targetGroup: 'Businesses whose requirements extend beyond the standard website packages.',
    notFor: 'Open-ended development, enterprise platforms or round-the-clock support.',
    textScope: 'Content, copywriting and translations are scoped for the individual project.',
    seoScope: 'Technical SEO, structured data and migration planning can be included in the agreed scope.',
    features: ['Requirements discussion', 'Feasibility check and individual estimate', 'Implementation and tests to the agreed scope', 'Launch support as quoted'],
    question: 'Does the starting price cover a shop or booking system?',
    answer: 'The quote depends on the workflow, interfaces and third-party fees. We clarify those requirements before agreeing on the project price.'
  }
};

export const englishPackageNotes = [
  { title: 'Project price', body: 'The quote covers design and development within the agreed scope. Additional work is quoted separately.' },
  { title: 'Running costs', body: 'Hosting, domain, email, maintenance, licences and external services are separate unless explicitly included.' },
  { title: 'VAT and legal texts', body: 'VAT is not shown separately under section 19 of the German VAT Act. I can integrate supplied legal texts. Legal advice and review are separate.' }
];

const addonNames = {
  'zusatzseite-standard': 'Additional standard page', 'seo-leistungsseite': 'Additional service or SEO page',
  'texterstellung-erweitert': 'Extended copywriting', 'animationen-einfach': 'Simple animations', 'animationen-umfangreich': 'Advanced animation',
  'buchungssystem-integration': 'Booking system integration', 'cms-einfach': 'Basic content management', 'tracking-einrichtung': 'Analytics setup',
  'local-seo-basis': 'Local SEO setup', 'google-business-profil': 'Google Business Profile optimisation', 'mehrsprachigkeit': 'Multilingual website',
  'bildrecherche-bildbearbeitung': 'Image research and editing', inhaltsmigration: 'Content migration', landingpage: 'Landing page',
  'relaunch-konzept': 'Relaunch planning', 'website-audit': 'Website audit', fehlerbehebung: 'Website fixes', 'stundenweise-weiterentwicklung': 'Hourly development'
};

const euroFormatter = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 2 });
function englishEuro(number) {
  return euroFormatter.format(Number(number.replaceAll('.', '').replace(',', '.')));
}

export function englishPriceLabel(value) {
  const label = String(value ?? '').trim();
  if (!label) return '';
  if (/^(nach Aufwand|nach Angebot|auf Anfrage)$/i.test(label)) return 'individually quoted';
  return label
    .replace(/(\d[\d.]*(?:,\d{1,2})?)\s*(?:€\s*)?[–—-]\s*(\d[\d.]*(?:,\d{1,2})?)\s*€/g,
      (_, low, high) => englishEuro(low) + '–' + englishEuro(high))
    .replace(/(\d[\d.]*(?:,\d{1,2})?)\s*€(?!\d)/g, (_, amount) => englishEuro(amount))
    .replace(/^(ab|von)\s+/i, 'from ').replace(/oder nach Aufwand/gi, 'or individually quoted')
    .replace(/\s*\/\s*Monat/gi, '/month').replace(/\s*\/\s*Jahr/gi, '/year').replace(/\s*\/\s*Stunde/gi, '/hour')
    .replace(/\b(pro Monat|monatlich)\b/gi, 'per month').replace(/(?:pro Jahr|jährlich)/gi, 'per year')
    .replace(/\b(pro Stunde|stündlich)\b/gi, 'per hour').replace(/\beinmalig\b/gi, 'one-time')
    .replace(/pro Seite|\/Seite/gi, 'per page').replace(/zzgl\.\s*Übersetzung/gi, 'plus translation');
}

function englishPageScope(value) {
  const scope = String(value ?? '').trim();
  if (/^(?:ein(?:e[nr]?)?\s+)?Onepager$/i.test(scope)) return 'One scrolling page';
  const match = /^(?:(bis zu|ca\.|circa|etwa|mindestens)\s+)?(\d+)(?:\s*(?:bis|–|-)\s*(\d+))?\s+(?:Inhalts)?seiten?(?:\s+oder\s+(?:ein(?:\s+klar strukturierter)?\s+)?(Onepager))?$/i.exec(scope);
  if (!match) return 'Individually agreed';
  const [, qualifier, first, last, onePage] = match;
  const prefix = qualifier ? ({ 'bis zu': 'Up to ', mindestens: 'At least ' }[qualifier.toLowerCase()] || 'Around ') : '';
  return prefix + first + (last ? '–' + last : '') + (first === '1' && !last ? ' content page' : ' content pages') + (onePage ? ' or one scrolling page' : '');
}

export function englishAddon(item) {
  const name = addonNames[item.addonKey || item.id];
  return name ? { ...item, name, shortDescription: '', priceLabel: englishPriceLabel(item.priceLabel) } : null;
}

export function englishPackage(pkg) {
  const key = pkg?.packageKey || pkg?.slug;
  const copy = Object.hasOwn(editions, key) ? editions[key] : {
    ...editions.individuell, name: pkg.name || 'Website', h1: (pkg.name || 'Website') + ' package',
    shortDescription: 'A website project with individually agreed requirements.',
    features: ['Scope and quote agreed before work starts.']
  };
  const pageScope = englishPageScope(pkg.pageScope);
  const rounds = /^(\d+)(?:\s*(?:bis|–|-)\s*(\d+))?(?:\s+Feedbackrunden?)?$/i.exec(String(pkg.feedbackRounds ?? '').trim());
  const priceLabel = englishPriceLabel(pkg.priceLabel);
  const faqs = [
    { question: copy.question, answer: copy.answer, schemaEligible: true },
    { question: 'How much does this package cost?', answer: 'The current project price is ' + (priceLabel || 'individually quoted') + '. Hosting, maintenance and external tools are agreed separately.', schemaEligible: true }
  ];
  return {
    ...pkg, ...copy, displayName: copy.name + ' package', priceLabel, metaTitle: copy.h1 + ' | Berlin',
    metaDescription: copy.shortDescription, positioning: copy.longDescription, pageScope,
    feedbackRounds: rounds ? [rounds[1], rounds[2]].filter(Boolean).join('–') : 'Agreed in the quote',
    timeline: 'We agree the schedule after reviewing content, features and feedback availability.',
    techScope: 'Custom responsive development, server-rendered pages and performance work within the agreed scope.',
    useCases: [copy.targetGroup], notIncluded: [copy.notFor, 'Third-party fees, ongoing SEO and maintenance unless agreed separately.'],
    recommendationLabel: pkg.isRecommended ? 'Recommended for small businesses' : '',
    overviewFaqs: faqs.slice(0, 1), faqs
  };
}

export function englishComparison(packages) {
  return Object.entries({priceLabel: 'Project price', pageScope: 'Page scope', feedbackRounds: 'Review rounds', textScope: 'Content', seoScope: 'Search optimisation', notFor: 'Scope limits'}).map(([field, label]) => ({
    label, valuesByPackage: Object.fromEntries(packages.map(pack => [pack.packageKey, pack[field]]))
  }));
}
