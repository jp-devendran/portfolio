/* Portrait photo loader with graceful monogram fallback */
window.Portfolio = window.Portfolio || {};

window.Portfolio.initPortrait = () => {
  'use strict';

  const container = document.getElementById('portraitContainer');
  const photo = document.getElementById('portraitPhoto');
  if (!container || !photo) return;

  const markLoaded = () => container.classList.add('has-photo');
  const handleError = () => {
    container.classList.remove('has-photo');
    photo.remove();
  };

  if (photo.complete) {
    if (photo.naturalWidth > 0) {
      markLoaded();
    } else {
      handleError();
    }
    return;
  }

  photo.addEventListener('load', markLoaded, { once: true });
  photo.addEventListener('error', handleError, { once: true });
};
