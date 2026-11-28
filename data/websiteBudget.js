import { formatCurrencyCents, maintenancePriceLabel, isOneTimePackagePrice } from '../util/priceFormatter.js';

export const budgetScopes = {
  start: 'Kompakter Auftritt oder Onepager',
  business: 'Unternehmenswebsite mit mehreren Leistungsseiten',
  wachstum: 'Umfangreiche Website oder Relaunch',
  individuell: 'Individuelles Projekt'
};
export const budgetFeatures = { keine: 'Keine Sonderfunktion', buchung: 'Online-Buchung', shop: 'Shop', cms: 'Redaktionssystem (CMS)' };
const careNamesEn = new Map([['Wartung Basis', 'Basic maintenance'], ['Wartung Standard', 'Standard maintenance'], ['Wartung Plus', 'Plus maintenance']]);

function availableCarePlans(plans) {
  return plans.filter(plan => plan?.isVisible !== false && plan.isActive !== false && !plan.archivedAt
    && typeof plan.id === 'string' && plan.id && plan.id !== 'keine' && plan.name);
}

function selected(source, key, choices) {
  const value = source?.[key];
  return typeof value === 'string' && Object.hasOwn(choices, value) ? value : '';
}

export function readBudgetSelection(query, maintenance = []) {
  const scope = selected(query, 'umfang', budgetScopes);
  const feature = selected(query, 'funktion', budgetFeatures);
  const care = query?.betreuung === 'keine' ? 'keine' : availableCarePlans(maintenance).find(plan => plan.id === query?.betreuung)?.id;
  if (!scope || !feature || !care) return null;
  return { scope, feature, care };
}

const budgetLabelsEn = {
  scopes: { start: 'Compact website or one-page site', business: 'Business website with several service pages', wachstum: 'Larger website or relaunch', individuell: 'Custom project' },
  features: { keine: 'No additional functionality', buchung: 'Online booking', shop: 'Online shop', cms: 'Content management system' }
};

export function budgetEnquiry(query, lng = 'de', maintenance = []) {
  if (query?.projektart === 'website-2027') {
    return lng === 'en'
      ? 'I read the 2027 web design pricing guide and would like an estimate for my website.'
      : 'Ich komme aus dem Ratgeber zu den Webdesign-Preisen 2027 und möchte das Budget für meine Website einschätzen lassen.';
  }
  if (query?.quelle !== 'budgetplaner') return '';
  const selection = readBudgetSelection(query, maintenance);
  if (!selection) return '';
  const { scope, feature, care } = selection;
  const planName = maintenance.find(plan => plan.id === care)?.name;
  if (lng === 'en') {
    const choices = [budgetLabelsEn.scopes[scope], budgetLabelsEn.features[feature], care === 'keine' ? 'No maintenance plan' : (careNamesEn.get(planName) || planName)];
    return 'My budget planner choices: ' + choices.join(' · ') + '. Please estimate the one-time and ongoing costs for my project.';
  }
  return 'Meine Auswahl im Budgetplaner: ' + [budgetScopes[scope], budgetFeatures[feature], care === 'keine' ? 'Keine Wartung einplanen' : planName].join(' · ') + '. Bitte schätze die einmaligen und laufenden Kosten für mein Projekt ein.';
}

export function buildWebsiteBudget(query, packages, maintenance) {
  const scopes = packages.filter(pkg => Object.hasOwn(budgetScopes, pkg.packageKey) && pkg.isVisible !== false);
  const plans = availableCarePlans(maintenance);
  const selection = readBudgetSelection(query, plans);
  const pack = scopes.find(pkg => pkg.packageKey === selection?.scope);
  const plan = plans.find(item => item.id === selection?.care);
  const vm = { scopes, plans, features: budgetFeatures, scopeLabels: budgetScopes, result: null, selection };
  if (!pack || (!plan && selection.care !== 'keine')) return vm;

  const needsQuote = selection.feature !== 'keine' || selection.scope === 'individuell';
  const careCents = plan ? plan.priceFromCents : 0;
  const params = new URLSearchParams({ projektart: 'webdesign', quelle: 'budgetplaner', umfang: selection.scope, funktion: selection.feature, betreuung: selection.care });
  const primaryCents = pack.priceAmountCents;
  const oneTimePackage = isOneTimePackagePrice(pack);
  const carePeriods = plan ? ({ monthly: 12, yearly: 1, one_time: 1 }[plan.billingCycle] || 0) : 0;
  const standardCare = !plan || (carePeriods > 0 && plan.priceLabel === maintenancePriceLabel(careCents, plan.billingCycle));
  const totalCents = primaryCents + carePeriods * careCents;
  const safeToTotal = !needsQuote && oneTimePackage && standardCare && Number.isSafeInteger(careCents) && careCents >= 0 && Number.isSafeInteger(totalCents);
  vm.result = {
    projectTitle: oneTimePackage ? 'Einmalige Erstellung im gewählten Grundumfang' : 'Katalogpreis im gewählten Grundumfang',
    project: pack.priceLabel || 'nach Angebot',
    careTitle: plan ? ({ monthly: 'Monatliche Wartung', yearly: 'Jährliche Wartung', one_time: 'Einmalige Betreuung' }[plan.billingCycle] || 'Betreuung nach Vereinbarung') : 'Wartung',
    care: plan ? plan.name + ' – ' + (plan.priceLabel || 'nach Angebot') : 'Keine Wartung ausgewählt.',
    feature: needsQuote ? (selection.feature === 'keine' ? 'Individueller Umfang' : budgetFeatures[selection.feature]) + ': nach persönlicher Aufwandsschätzung.' : '',
    year: safeToTotal ? formatCurrencyCents(totalCents, 'EUR') : '',
    contact: '/kontakt?' + params.toString() + '#schnellanfrage'
  };
  return vm;
}
