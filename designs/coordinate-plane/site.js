/* Coordinate plane — progressive enhancement only. */
(function () {
  'use strict';
  var panel = document.getElementById('menu');
  var opener = document.querySelector('[data-menu-open]');
  if (panel && opener && typeof panel.showModal === 'function') {
    opener.addEventListener('click', function () { panel.showModal(); });
    panel.addEventListener('click', function (e) {
      if (e.target.closest('[data-menu-close]')) panel.close();
    });
    panel.addEventListener('close', function () { opener.focus(); });
  } else if (opener) {
    opener.hidden = true;
  }

  /* Light up the axis tick of the section currently in view. */
  if (!('IntersectionObserver' in window)) return;
  var ticks = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  if (!ticks.length) return;

  function clear() {
    document.querySelectorAll('.tick-head__x.is-current')
      .forEach(function (el) { el.classList.remove('is-current'); });
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var label = entry.target.querySelector('.tick-head__x');
      if (!label) return;
      clear();
      label.classList.add('is-current');
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  ticks.forEach(function (s) { io.observe(s); });
}());
