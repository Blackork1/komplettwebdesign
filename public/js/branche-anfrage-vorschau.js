// Die Beispiele bleiben im Browser. Die Auswahl hat keine Formular- oder Speicheranbindung.
for (const preview of document.querySelectorAll('[data-inquiry-preview]')) {
  const choices = Array.from(preview.querySelectorAll('select'));
  const result = preview.querySelector('[data-preview-result]');
  const update = () => {
    result.textContent = choices.map((choice) => choice.value).join(' ');
  };
  update();
  preview.addEventListener('change', update);
  preview.hidden = false;
  preview.parentElement.querySelector('[data-preview-fallback]').hidden = true;
}
