/* Accessible Tally ERP 9 certificate lightbox modal */
window.Portfolio = window.Portfolio || {};

window.Portfolio.initLightbox = () => {
  'use strict';

  const lightbox = document.getElementById('certLightbox');
  const openBtns = [
    document.getElementById('openCertBtn'),
    document.getElementById('openCertBtnSecondary')
  ].filter(Boolean);
  const closeBtn = document.getElementById('closeCertBtn');
  const backdrop = document.getElementById('lightboxBackdrop');
  let lastTrigger = null;

  if (!lightbox) return;

  const openLightbox = (trigger) => {
    lastTrigger = trigger;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  };

  openBtns.forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(btn));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (backdrop) backdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) {
      closeLightbox();
    }
  });
};
