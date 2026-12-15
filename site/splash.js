(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const root = document.documentElement;
  const started = performance.now();
  root.classList.add('splash-active');

  const deadline = setTimeout(hideSplash, 1800);

  function hideSplash() {
    clearTimeout(deadline);
    root.classList.remove('splash-active');
  }

  window.addEventListener('load', () => {
    const remaining = Math.max(0, 280 - (performance.now() - started));
    setTimeout(hideSplash, remaining);
  }, { once: true });
})();
