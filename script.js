(() => {
  const root = document.documentElement;
  const btn = document.querySelector('.theme');
  const media = matchMedia('(prefers-color-scheme: dark)');
  let saved = null;
  try { saved = localStorage.getItem('portfolio-theme'); } catch (_) {}
  const apply = t => { root.dataset.theme = t; btn.textContent = t === 'dark' ? 'Light' : 'Dark'; };
  apply(saved || (media.matches ? 'dark' : 'light'));
  btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem('portfolio-theme', next); } catch (_) {}
  });

  // Mark the nav link for the section currently in view.
  const links = [...document.querySelectorAll('.links a')];
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => io.observe(s));
})();
