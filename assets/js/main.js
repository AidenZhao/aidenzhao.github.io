/* Small progressive enhancements. The page is fully readable without this file. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- Light / dark theme ---------- */

  var toggle = document.querySelector('[data-theme-toggle]');
  var themeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    var other = theme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', theme);
    if (themeColor) themeColor.setAttribute('content', theme === 'dark' ? '#0f1217' : '#f7f2e8');
    if (!toggle) return;
    toggle.setAttribute('aria-label', 'Switch to ' + other + ' theme');
    var label = toggle.querySelector('[data-theme-label]');
    if (label) label.textContent = other === 'dark' ? 'Dark mode' : 'Light mode';
  }

  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  if (toggle) {
    toggle.addEventListener('click', function () {
      var theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(theme);
      try {
        localStorage.setItem('theme', theme);
      } catch (e) {
        /* Private browsing: the choice just will not be remembered. */
      }
    });
  }

  /* ---------- Fade content in as it scrolls into view ---------- */

  if (!reduceMotion && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        observer.unobserve(el);
        el.classList.add('is-visible');
        /* Drop the helper classes afterwards so they never fight hover effects. */
        window.setTimeout(function () { el.classList.remove('reveal', 'is-visible'); }, 900);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

    var viewportHeight = window.innerHeight;
    Array.prototype.forEach.call(document.querySelectorAll('.section-title, .paper, .job, .card'), function (el) {
      /* Only hide what starts below the fold, so nothing on screen ever flashes. */
      if (el.getBoundingClientRect().top > viewportHeight) {
        el.classList.add('reveal');
        observer.observe(el);
      }
    });
  }
})();
