(function () {
  'use strict';
  // Use native anchor scrolling so CSS scroll-padding clears the sticky header.
  if (window.jQuery) window.jQuery(function ($) {
    $('.pub-sections a').off('click.smoothscroll');
  });
  document.querySelectorAll('.pub-filter').forEach(function (filter) {
    var select = filter.querySelector('select');
    var list = document.getElementById(select.getAttribute('aria-controls'));
    var count = filter.querySelector('.pub-filter-count');
    if (!list || !count) return;
    var rows = Array.from(list.children);
    var lang = filter.closest('section').lang;
    function update() {
      var shown = 0;
      rows.forEach(function (row) {
        row.hidden = select.value !== 'all' && row.getAttribute('data-index-family') !== select.value;
        if (!row.hidden) shown++;
      });
      count.textContent = lang === 'id' ? shown + ' dari ' + rows.length + ' artikel jurnal' : shown + ' of ' + rows.length + ' journal articles';
    }
    select.addEventListener('change', update);
    window.addEventListener('pageshow', update);
    update();
    filter.hidden = false;
  });
})();
