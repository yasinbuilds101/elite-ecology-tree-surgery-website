/* Elite Ecology site script: menu, scroll reveals, the slow crossfade, the office finder and the enquiry form.
   Every piece degrades to a working page without it. */
(function () {
  'use strict';
  var root = document.documentElement;
  // The fallback timer in <head> shows all content if this file never runs.
  if (window.__siteFallback) { clearTimeout(window.__siteFallback); window.__siteFallback = null; }

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Stagger indexes: children marked data-reveal or data-rise inside a data-stagger group follow each other.
  document.querySelectorAll('[data-stagger]').forEach(function (group) {
    group.querySelectorAll('[data-reveal], [data-rise]').forEach(function (el, i) {
      el.style.setProperty('--i', String(Math.min(i, 7)));
    });
  });

  // Scroll reveals
  var revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  // The crossfade only runs while its ring is on screen
  var rings = document.querySelectorAll('.ring');
  if ('IntersectionObserver' in window) {
    var ringObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle('is-live', entry.isIntersecting);
      });
    }, { threshold: 0.05 });
    rings.forEach(function (ring) { ringObserver.observe(ring); });
  } else {
    rings.forEach(function (ring) { ring.classList.add('is-live'); });
  }

  // Mobile menu sheet
  var nav = document.getElementById('site-nav');
  var toggle = document.querySelector('.menu-toggle');
  var closeBtn = nav ? nav.querySelector('.nav__close') : null;
  function setMenu(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    var label = toggle.querySelector('.menu-toggle__text');
    if (label) label.textContent = open ? 'Close' : 'Menu';
    if (open) {
      (closeBtn || nav.querySelector('a')).focus();
    } else {
      toggle.focus();
    }
  }
  if (nav && toggle) {
    toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); });
    nav.addEventListener('click', function (event) { if (event.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) setMenu(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && nav.classList.contains('is-open')) setMenu(false);
    });
  }

  // Office finder: the buttons show one office; without script every office stays listed
  var offices = document.querySelector('.offices');
  if (offices) {
    var tabs = offices.querySelectorAll('.offices__tab');
    var items = offices.querySelectorAll('.offices__list > li');
    if (tabs.length && items.length) {
      var showOffice = function (id) {
        tabs.forEach(function (tab) { tab.setAttribute('aria-pressed', String(tab.getAttribute('data-office') === id)); });
        items.forEach(function (item) { item.classList.toggle('is-current', item.getAttribute('data-office') === id); });
      };
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () { showOffice(tab.getAttribute('data-office')); });
      });
      showOffice(tabs[0].getAttribute('data-office'));
      offices.classList.add('is-fitted');
    }
  }

  // Enquiry form: static hosting has no server, so the visitor's own email app carries the message
  var form = document.getElementById('enquiry-form');
  if (form) {
    var note = document.getElementById('form-note');
    form.addEventListener('submit', function (event) {
      if (!form.checkValidity()) return; // the browser shows its own messages
      event.preventDefault();
      var value = function (name) { return form.elements[name].value.trim(); };
      var subject = value('subject') || 'Website enquiry';
      var body = 'First name: ' + value('firstname') + '\nLast name: ' + value('lastname') +
        '\nEmail: ' + value('email') + '\n\n' + value('message');
      var mailto = 'mailto:admin@eliteecology.co.uk?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      if (note) {
        note.textContent = 'Thank you, ' + value('firstname') + '. Your email app should now open with your ' +
          'enquiry ready to send. If it does not, email admin@eliteecology.co.uk or call 01782 308418.';
      }
      window.location.href = mailto;
    });
  }
})();
