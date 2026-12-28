/* The site uses Bootstrap's collapse CSS; no jQuery or Bootstrap JS is needed. */
(function () {
  'use strict';
  document.querySelectorAll('[data-toggle="collapse"][aria-controls]').forEach(function (button) {
    var panel = document.getElementById(button.getAttribute('aria-controls'));
    if (!panel) return;
    button.addEventListener('click', function () {
      var open = panel.classList.toggle('show');
      button.setAttribute('aria-expanded', String(open));
    });
    panel.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && panel.classList.contains('show')) {
        panel.classList.remove('show');
        button.setAttribute('aria-expanded', 'false');
        button.focus();
      }
    });
  });
})();
