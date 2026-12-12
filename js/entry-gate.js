(() => {
  const content = document.getElementById('portfolio-content');
  const actions = document.getElementById('glass-hero-actions');
  if (!content || !actions) return;
  window.openPortfolioGate = () => {
    content.hidden = false;
    document.documentElement.classList.remove('entry-locked');
    window.dispatchEvent(new Event('portfolio:enter'));
    const highlights = document.querySelectorAll('.about-highlight');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      }), { threshold: .3 });
      highlights.forEach(item => observer.observe(item));
    } else highlights.forEach(item => item.classList.add('is-visible'));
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
