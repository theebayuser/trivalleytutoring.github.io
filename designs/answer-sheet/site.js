/* Answer sheet — progressive enhancement only. Everything below is optional:
   with JS off the dialog link list is still reachable through the footer nav
   and the rail is a plain list of in-page anchors. */
(function () {
  'use strict';

  /* Mobile menu ------------------------------------------------------- */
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

  /* Section rail ------------------------------------------------------ */
  var links = Array.prototype.slice.call(document.querySelectorAll('.rail a[data-rail]'));
  if (!links.length || !('IntersectionObserver' in window)) return;

  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute('data-rail')] = a; });

  function mark(id) {
    links.forEach(function (a) {
      a.setAttribute('aria-current', a.getAttribute('data-rail') === id ? 'true' : 'false');
    });
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) mark(entry.target.id);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  Object.keys(byId).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) io.observe(el);
  });
}());
