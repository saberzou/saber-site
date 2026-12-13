// Both views use the same project drawer. The room keeps its original
// keyboard tour, while the flat page includes a static no-script list.
(function () {
  'use strict';
  var panel = document.getElementById('index');
  var catalog = document.getElementById('catalog');
  var toggle = document.getElementById('index-open');
  var skip = document.querySelector('.skip');
  var chat = panel.querySelector('[data-chat]');
  if (panel.open) panel.close();

  function show(event) {
    event.preventDefault();
    if (!catalog.children.length) {
      document.querySelectorAll('#projects li').forEach(function (li) {
        catalog.appendChild(li.cloneNode(true));
      });
    }
    catalog.querySelectorAll('a').forEach(function (link) {
      if (link.querySelector('img')) return;
      var icon = new Image(40, 40);
      icon.alt = '';
      icon.src = link.dataset.icon;
      link.prepend(icon);
    });
    panel.showModal();
    toggle.setAttribute('aria-expanded', 'true');
  }

  toggle.addEventListener('click', show);
  if (skip) skip.addEventListener('click', show);
  panel.addEventListener('close', function () {
    toggle.setAttribute('aria-expanded', 'false');
  });
  document.getElementById('index-close').addEventListener('click', function () { panel.close(); });
  panel.addEventListener('click', function (event) {
    if (event.target !== panel) return;
    var box = panel.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) panel.close();
  });
  if (chat) chat.addEventListener('click', function () {
    panel.close();
    document.getElementById('archer-chat-open').click();
  });
})();
