/* Application bootstrap */
(() => {
  'use strict';

  const init = () => {
    const app = window.Portfolio || {};
    if (typeof app.initPortrait === 'function') app.initPortrait();
    if (typeof app.initNavigation === 'function') app.initNavigation();
    if (typeof app.initClipboard === 'function') app.initClipboard();
    if (typeof app.initLightbox === 'function') app.initLightbox();

    const yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
