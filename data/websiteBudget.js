import { formatCurrencyCents, maintenancePriceLabel, isOneTimePackagePrice } from '../util/priceFormatter.js';

import { selectBudgetEstimate } from '../public/js/website-budget.js';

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

function careOption(plan, scopes) {
  const periods = { monthly: 12, yearly: 1, one_time: 1 };
  const titles = { monthly: 'Monatliche Wartung', yearly: 'Jährliche Wartung', one_time: 'Einmalige Betreuung' };
  const count = plan && periods[plan.billingCycle];
  const knownCost = !plan || (count && Number.isSafeInteger(plan.priceFromCents) && plan.priceFromCents >= 0
    && plan.priceLabel === maintenancePriceLabel(plan.priceFromCents, plan.billingCycle));
  const years = {};
  if (knownCost) {
    const careCost = plan ? plan.priceFromCents * count : 0;
    for (const pkg of scopes) {
      const total = pkg.priceAmountCents + careCost;
      if (pkg.packageKey !== 'individuell' && isOneTimePackagePrice(pkg) && Number.isSafeInteger(total)) {
        years[pkg.packageKey] = formatCurrencyCents(total);
      }
    }
  }
  return {
    id: plan?.id || 'keine',
    title: plan ? titles[plan.billingCycle] || 'Betreuung nach Vereinbarung' : 'Wartung',
    label: plan ? plan.name + ' – ' + (plan.priceLabel || 'nach Angebot') : 'Keine Wartung ausgewählt.',
    years
  };
}

export function buildWebsiteBudget(query, packages, maintenance) {
  const scopes = packages.filter(pkg => Object.hasOwn(budgetScopes, pkg.packageKey) && pkg.isVisible !== false);
  const plans = availableCarePlans(maintenance);
  const catalog = {
    scopes: scopes.map(pkg => ({
      key: pkg.packageKey,
      title: isOneTimePackagePrice(pkg) ? 'Einmalige Erstellung' : 'Katalogpreis',
      price: pkg.priceLabel || 'nach Angebot'
    })),
    care: [null, ...plans].map(plan => careOption(plan, scopes)),
    features: budgetFeatures
  };
  const initial = { scope: scopes[0]?.packageKey, feature: 'keine', care: 'keine' };
  const requested = readBudgetSelection(query, plans);
  const hasInput = ['umfang', 'funktion', 'betreuung'].some(key => query?.[key] !== undefined);
  const selection = hasInput ? requested : initial;
  const result = selectBudgetEstimate(catalog, selection);
  return { scopes, plans, features: budgetFeatures, catalog, selection, result, initial, initialResult: result || selectBudgetEstimate(catalog, initial) };
}
