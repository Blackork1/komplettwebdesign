// The server supplies eligible year-one amounts from the current price catalogue.
export function selectBudgetEstimate(catalog, selection) {
  if (!selection) return null;
  const { scope, feature, care } = selection;
  const pkg = catalog.scopes.find(item => item.key === scope);
  const plan = catalog.care.find(item => item.id === care);
  if (!pkg || !plan || !Object.hasOwn(catalog.features, feature)) return null;
  const extra = feature !== 'keine' ? catalog.features[feature] : (scope === 'individuell' ? 'Individueller Umfang' : '');
  const params = new URLSearchParams({ projektart: 'webdesign', quelle: 'budgetplaner', umfang: scope, funktion: feature, betreuung: care });
  return {
    projectTitle: pkg.title,
    project: pkg.price,
    feature: extra ? extra + ': nach persönlicher Aufwandsschätzung.' : '',
    careTitle: plan.title,
    care: plan.label,
    year: extra ? '' : (plan.years[scope] || ''),
    contact: '/kontakt?' + params + '#schnellanfrage'
  };
}

function enhanceBudget(planner) {
  const form = planner.querySelector('form');
  const catalog = JSON.parse(planner.querySelector('[data-budget-catalog]').textContent);
  const display = planner.querySelector('[data-budget-summary]');
  function update(event) {
    const fields = new FormData(form);
    const result = selectBudgetEstimate(catalog, {
      scope: fields.get('umfang'), feature: fields.get('funktion'), care: fields.get('betreuung')
    });
    if (!result) return;
    for (const node of display.querySelectorAll('[data-value]')) {
      node.textContent = result[node.dataset.value];
    }
    display.querySelector('[data-year-price]').hidden = !result.year;
    display.querySelector('[data-individual]').hidden = Boolean(result.year);
    display.querySelector('[data-feature-row]').hidden = !result.feature;
    display.querySelector('a').href = result.contact;
    planner.querySelector('[data-budget-short]').textContent = result.year ? 'ab ' + result.year : 'nach Angebot';
    display.querySelector('[data-budget-announcement]').textContent = result.year
      ? 'Schätzung für das erste Jahr: ab ' + result.year
      : 'Der Gesamtpreis wird individuell kalkuliert.';
    if (event?.type === 'change') {
      const address = new URL(window.location.href);
      for (const key of ['umfang', 'funktion', 'betreuung']) address.searchParams.set(key, fields.get(key));
      window.history.replaceState(window.history.state, '', address);
    }
  }
  form.addEventListener('change', update);
  form.addEventListener('submit', event => {
    if (event.submitter?.hasAttribute('formaction')) return;
    event.preventDefault();
    update();
    display.focus();
  });
  window.addEventListener('pageshow', update);
  update();
  planner.dataset.enhanced = 'true';
}

if (typeof document !== 'undefined') {
  for (const planner of document.querySelectorAll('[data-budget-planner]')) enhanceBudget(planner);
}
