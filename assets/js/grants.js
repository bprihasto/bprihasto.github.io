(() => {
  document.querySelectorAll('.grant-directory').forEach(root => {
    const year = root.querySelector('[data-grant-year]');
    const source = root.querySelector('[data-grant-source]');
    const sections = [...root.querySelectorAll('.grant-year')];
    const count = root.querySelector('[data-grant-count]');
    const empty = root.querySelector('.grant-empty');
    const syncLanguage = () => {
      const lang = document.documentElement.lang === 'id' ? 'id' : 'en';
      root.querySelectorAll('option[data-id]').forEach(option => { option.textContent = option.dataset[lang]; });
    };
    const filter = () => {
      let total = 0;
      sections.forEach(section => {
        let shown = 0;
        section.querySelectorAll('.grant-card').forEach(card => {
          card.hidden = Boolean((year.value && section.dataset.year !== year.value) ||
            (source?.value && card.dataset.source !== source.value));
          if (!card.hidden) shown++;
        });
        section.hidden = shown === 0;
        total += shown;
      });
      count.textContent = total;
      empty.hidden = total !== 0;
    };
    syncLanguage();
    filter();
    new MutationObserver(syncLanguage).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    year.addEventListener('change', filter);
    source?.addEventListener('change', filter);
    root.querySelector('.grant-controls').hidden = false;
  });
})();
