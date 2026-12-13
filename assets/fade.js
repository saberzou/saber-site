// Only the two view switches fade. Project pages navigate normally.
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var veil = document.querySelector('.fade');

  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[data-fade]');
    if (!link || e.defaultPrevented || reduced.matches || !veil) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    veil.classList.add('on');
    setTimeout(function () { window.location.href = link.href; }, 340);
  });

  // Coming back through the history cache: lift the veil again.
  window.addEventListener('pageshow', function () {
    if (veil) veil.classList.remove('on');
  });
})();
