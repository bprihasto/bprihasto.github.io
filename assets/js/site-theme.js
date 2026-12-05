(function () {
  'use strict';
  var key = 'sld-theme';
  var root = document.documentElement;
  var theme = 'light';
  try { if (localStorage.getItem(key) === 'dark') theme = 'dark'; } catch (e) { /* default to light */ }
  root.setAttribute('data-theme', theme);

  document.addEventListener('DOMContentLoaded', function () {
    var select = document.getElementById('site-theme');
    if (!select) return;
    select.value = theme;
    function translateOptions() {
      var language = root.lang === 'en' ? 'en' : 'id';
      Array.prototype.forEach.call(select.options, function (option) {
        option.textContent = option.getAttribute('data-' + language);
      });
    }
    translateOptions();
    new MutationObserver(translateOptions).observe(root, { attributes: true, attributeFilter: ['lang'] });
    select.addEventListener('change', function () {
      theme = select.value === 'dark' ? 'dark' : 'light';
      root.classList.add('theme-switching');
      root.setAttribute('data-theme', theme);
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { root.classList.remove('theme-switching'); });
      });
      try { localStorage.setItem(key, theme); } catch (e) { /* choice still applies on this page */ }
    });
    select.parentElement.hidden = false;
  });
}());
