(() => {
  const content = document.getElementById('portfolio-content');
  const actions = document.getElementById('glass-hero-actions');
  if (!content || !actions) return;
  window.openPortfolioGate = () => {
    content.hidden = false;
    document.documentElement.classList.remove('entry-locked');
  };
  actions.addEventListener('click', event => {
    const fallback = event.target.closest('a[href="#about"]');
    if (fallback) window.openPortfolioGate();
  });
  if (location.hash && location.hash !== '#hero') {
    history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo(0, 0);
  }
})();
