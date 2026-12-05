/* Optional paired variants: siblings data-i18n="id" / "en", each with lang.
 * Existing sibling section[lang=id/en] pairs are also supported. Unpaired
 * content is never hidden. Without JavaScript all variants remain visible. */
(function () {
  'use strict';
  var menu = document.querySelector('.academic-menu-toggle');
  if (menu) {
    menu.addEventListener('click', function () {
      menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
    });
    var header = menu.closest('.academic-header');
    if ('ResizeObserver' in window) {
      var headerObserver = new ResizeObserver(function () {
        document.documentElement.style.setProperty('--academic-header-height', header.offsetHeight + 'px');
      });
      headerObserver.observe(header);
    }
    header.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || !menu.offsetWidth || menu.getAttribute('aria-expanded') !== 'true') return;
      menu.setAttribute('aria-expanded', 'false');
      menu.focus();
      event.preventDefault();
    });
    menu.hidden = false;
  }
  var controls = document.querySelector('.language-switcher');
  if (!controls) return;
  var buttons = controls.querySelectorAll('[data-language]');
  var variants = document.querySelectorAll('[data-i18n], section[lang="id"], section[lang="en"]');
  var pairs = [];
  var key = 'blog-language';

  function language(node) {
    var value = node.hasAttribute('data-i18n') ? node.getAttribute('data-i18n') : node.getAttribute('lang');
    return value === 'id' || value === 'en' ? value : null;
  }
  Array.prototype.forEach.call(variants, function (node) {
    var lang = language(node);
    if (!lang || !node.parentElement) return;
    var counterpart = Array.prototype.some.call(node.parentElement.children, function (sibling) {
      if (sibling === node) return false;
      // Do not mix explicit data-i18n variants with implicit sections.
      if (node.hasAttribute('data-i18n') !== sibling.hasAttribute('data-i18n')) return false;
      if (!node.hasAttribute('data-i18n') && sibling.tagName !== 'SECTION') return false;
      return language(sibling) === (lang === 'id' ? 'en' : 'id');
    });
    if (counterpart) pairs.push(node);
  });
  function select(lang, save) {
    document.documentElement.lang = lang;
    pairs.forEach(function (node) { node.hidden = language(node) !== lang; });
    Array.prototype.forEach.call(buttons, function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-language') === lang));
    });
    if (save) { try { localStorage.setItem(key, lang); } catch (e) { /* storage may be blocked */ } }
  }
  var initial = 'en';
  try { var saved = localStorage.getItem(key); if (saved === 'id' || saved === 'en') initial = saved; } catch (e) { /* use default */ }
  Array.prototype.forEach.call(buttons, function (button) {
    button.addEventListener('click', function () {
      var lang = button.getAttribute('data-language');
      var linked = hashVariant();
      // Do not leave a URL pointing to a now-hidden language on reload.
      if (linked && language(linked) !== lang) {
        window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
      }
      select(lang, true);
    });
  });
  function hashVariant() {
    var target = document.getElementById(window.location.hash.slice(1));
    while (target && pairs.indexOf(target) === -1) target = target.parentElement;
    return target;
  }
  // Deep links take precedence over a saved preference for this page only.
  var linked = hashVariant();
  select(linked ? language(linked) : initial, false);
  window.addEventListener('hashchange', function () {
    var target = hashVariant();
    if (!target || !target.hidden) return;
    select(language(target), false);
    document.getElementById(window.location.hash.slice(1)).scrollIntoView();
  });
  controls.hidden = false;
  document.documentElement.classList.add('i18n-ready');
}());
