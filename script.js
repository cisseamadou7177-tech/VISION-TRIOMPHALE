/* ==========================================================================
   Vision Triomphale — Script léger (Vanilla JS)
   ========================================================================== */

(function () {
  'use strict';

  // 1. Année dynamique dans le pied de page
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Gestion propre des emplacements d'images (/images/*.jpg)
  // Affiche le visuel dès que le fichier existe, sinon garde l'emplacement bien visible
  const photoSlots = document.querySelectorAll('.photo-slot');
  photoSlots.forEach((slot) => {
    const img = slot.querySelector('img');
    if (!img) return;

    const markLoaded = () => {
      if (img.naturalWidth > 0) {
        slot.classList.add('has-image');
        slot.classList.remove('is-empty');
      }
    };

    const markEmpty = () => {
      slot.classList.add('is-empty');
      slot.classList.remove('has-image');
    };

    if (img.complete) {
      if (img.naturalWidth > 0) {
        markLoaded();
      } else {
        markEmpty();
      }
    } else {
      img.addEventListener('load', markLoaded, { once: true });
      img.addEventListener('error', markEmpty, { once: true });
    }
  });

  // 3. Animations légères à l'apparition (IntersectionObserver)
  const revealEls = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -30px 0px'
    }
  );

  revealEls.forEach((el) => observer.observe(el));
})();
