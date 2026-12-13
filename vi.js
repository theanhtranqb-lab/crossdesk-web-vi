// Vietnamese UI text. The translation table is bundled locally; no visitor text
// is sent to a translation service.
(() => {
  let translations = null;
  const attributes = ['title', 'placeholder', 'aria-label', 'alt', 'content'];
  const ignored = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'PRE']);
  const userContent = '.fm-entry-name, .fm-task-name, .fm-location';

  function translate(value) {
    if (!value || !/[\u3400-\u9fff]/u.test(value)) return value;
    const core = value.trim();
    if (!core) return value;
    const mapped = translations[core];
    if (mapped) return value.replace(core, mapped);
    // Interpolated status messages can contain a known complete sentence.
    let output = value;
    for (const [original, vietnamese] of Object.entries(translations)) {
      if (original.length >= 12 && output.includes(original)) {
        output = output.replaceAll(original, vietnamese);
      }
    }
    return output;
  }

  function visit(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.parentElement && !ignored.has(node.parentElement.tagName) &&
          !node.parentElement.closest(userContent) &&
          !node.parentElement.closest('[contenteditable="true"]')) {
        const updated = translate(node.nodeValue);
        if (updated !== node.nodeValue) node.nodeValue = updated;
      }
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    for (const attribute of attributes) {
      if (!node.hasAttribute(attribute)) continue;
      const current = node.getAttribute(attribute);
      const updated = translate(current);
      if (updated !== current) node.setAttribute(attribute, updated);
    }
    if (!ignored.has(node.tagName)) for (const child of node.childNodes) visit(child);
  }

  fetch('./vi_translations.json').then(response => {
    if (!response.ok) throw new Error(`Vietnamese translations: HTTP ${response.status}`);
    return response.json();
  }).then(data => {
    translations = data;
    visit(document.documentElement);
    new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'characterData') visit(record.target);
        else if (record.type === 'attributes') visit(record.target);
        else for (const added of record.addedNodes) visit(added);
      }
    }).observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: attributes,
    });
  }).catch(error => console.error(error));
})();
