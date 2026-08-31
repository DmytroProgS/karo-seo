/* KARO PRO — kleine UI-Helfer (Vanilla JS, keine Abhängigkeiten)
   1) Mobiles Menü öffnen/schließen
   2) Dropdown "Leistungen" auf Touch/Mobil
   3) Galerie "Mehr Bilder anzeigen"
   4) Aktiven Menüpunkt anhand der URL markieren
   5) Formular: einfache Bestätigung statt Backend (Platzhalter)
*/
(function () {
  'use strict';

  var header = document.querySelector('.site-header');

  /* --- 1) Mobiles Menü --- */
  var toggle = document.querySelector('.nav-toggle');
  if (toggle && header) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* --- 2) Dropdown --- */
  var dropdownItems = document.querySelectorAll('.nav__item.has-dropdown');
  Array.prototype.forEach.call(dropdownItems, function (item) {
    var link = item.querySelector('.nav__link');
    if (!link) return;

    link.addEventListener('click', function (event) {
      // Auf Mobil/Touch erster Klick = aufklappen, nicht navigieren.
      if (window.matchMedia('(max-width: 1080px)').matches) {
        event.preventDefault();
        item.classList.toggle('is-open');
        link.setAttribute('aria-expanded', item.classList.contains('is-open') ? 'true' : 'false');
      }
    });
  });

  document.addEventListener('click', function (event) {
    if (window.matchMedia('(max-width: 1080px)').matches) return;
    Array.prototype.forEach.call(dropdownItems, function (item) {
      if (!item.contains(event.target)) item.classList.remove('is-open');
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    Array.prototype.forEach.call(dropdownItems, function (item) { item.classList.remove('is-open'); });
    if (header) header.classList.remove('is-open');
  });

  /* --- 3) Galerie --- */
  var galleryBtn = document.querySelector('[data-gallery-toggle]');
  if (galleryBtn) {
    galleryBtn.addEventListener('click', function () {
      var gallery = document.querySelector('.gallery');
      if (!gallery) return;
      var expanded = gallery.classList.toggle('is-expanded');
      galleryBtn.textContent = expanded ? 'Weniger Bilder anzeigen' : 'Mehr Bilder anzeigen';
    });
  }

  /* --- 4) Aktiver Menüpunkt --- */
  var path = window.location.pathname.replace(/index\.html$/, '');
  Array.prototype.forEach.call(document.querySelectorAll('.nav__link[href]'), function (link) {
    var href = link.getAttribute('href');
    if (!href || href.charAt(0) === '#') return;
    var target = new URL(href, window.location.href).pathname.replace(/index\.html$/, '');
    if (target !== '/' && path.indexOf(target) === 0) link.setAttribute('aria-current', 'page');
  });

  /* --- 5) Formular-Platzhalter ---
     Der Entwickler ersetzt das durch echten Versand (PHP-Endpoint, Formspree o. ä.). */
  Array.prototype.forEach.call(document.querySelectorAll('form[data-demo-form]'), function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var note = form.querySelector('.form__note');
      if (note) {
        note.textContent = 'Demo-Modus: Es wurde noch kein Versand eingerichtet. Bitte rufen Sie uns an oder schreiben Sie per WhatsApp.';
        note.style.color = '#b3141a';
      }
    });
  });
})();
