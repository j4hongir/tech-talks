/* Optional GTranslate trial. The source content and URLs stay Russian. */
(() => {
  'use strict';
  const control = document.querySelector('.language-switch');
  if (!control) return;
  const excluded = 'time, pre, code, kbd, samp, .katex, .katex-display, .wordmark, #comments-mount';
  const protect = root => {
    if (!(root instanceof Element || root instanceof Document)) return;
    const elements = [...root.querySelectorAll(excluded)];
    if (root instanceof Element && root.matches(excluded)) elements.push(root);
    elements.forEach(el => { el.classList.add('notranslate'); el.setAttribute('translate', 'no'); });
  };
  protect(document);
  // Also protect code in README content inserted by the talks module.
  new MutationObserver(records => {
    records.forEach(record => record.addedNodes.forEach(protect));
  }).observe(document.body, {childList: true, subtree: true});
  const updateLabels = () => {
    control.querySelectorAll('a[data-gt-lang]').forEach(link => {
      const lang = link.dataset.gtLang;
      if (link.textContent !== lang.toUpperCase()) link.textContent = lang.toUpperCase();
      link.lang = lang;
      link.title = lang === 'en' ? 'English — automatic translation' : 'Русский — оригинал';
      link.setAttribute('aria-label', link.title);
      if (link.classList.contains('gt-current-lang')) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  window.gtranslateSettings = {
    default_language: 'ru', languages: ['ru', 'en'],
    wrapper_selector: '.gtranslate_wrapper',
    detect_browser_language: false, native_language_names: true,
    horizontal_position: 'inline', url_structure: 'none'
  };
  const script = document.createElement('script');
  script.src = 'https://cdn.gtranslate.net/widgets/latest/ln.js';
  script.async = true;
  script.addEventListener('load', () => {
    updateLabels();
    control.hidden = false;
    new MutationObserver(updateLabels).observe(control.querySelector('.gtranslate_wrapper'), {subtree: true, attributes: true, attributeFilter: ['class']});
  });
  // If the CDN is blocked, keep the original site readable and hide the widget.
  script.addEventListener('error', () => { control.hidden = true; });
  window.addEventListener('error', event => {
    if (event.target instanceof HTMLScriptElement && event.target.src.includes('cdn.gtranslate.net/widgets/latest/lib.min.js')) {
      control.querySelector('.translation-error').hidden = false;
    }
  }, true);
  document.head.appendChild(script);
})();
