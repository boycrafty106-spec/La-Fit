(() => {
  const btn = document.querySelector('.menu-toggle'), nav = document.getElementById('nav');
  const setMenu = (o) => { btn.setAttribute('aria-expanded', o); btn.textContent = o ? 'Close' : 'Menu'; nav.classList.toggle('is-open', o); };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  document.querySelectorAll('.programs button').forEach((b) => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.programs button').forEach((o) => { o.setAttribute('aria-expanded', 'false'); document.getElementById(o.getAttribute('aria-controls')).hidden = true; });
    if (!open) { b.setAttribute('aria-expanded', 'true'); document.getElementById(b.getAttribute('aria-controls')).hidden = false; }
  }));
  document.getElementById('yr').textContent = new Date().getFullYear();
})();

/* Hero cover reveal: pin the hero only if all of it fits the small viewport (phone address bar must not flip it). */
(() => {
  const hero = document.getElementById('home');
  if (!hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const probe = document.createElement('div');
  probe.setAttribute('aria-hidden', 'true');
  probe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none';
  document.body.appendChild(probe);
  const update = () => { const fits = hero.offsetHeight <= (probe.offsetHeight || innerHeight) + 2; hero.classList.toggle('hero--pinned', fits); hero.classList.toggle('hero--unpinned', !fits); };
  update();
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(hero);
  addEventListener('resize', update, { passive: true });
  if (document.fonts) document.fonts.ready.then(update);
})();

(() => {
  const root = document.documentElement;
  const on = () => root.classList.toggle('is-scrolled', (window.scrollY || root.scrollTop) > 8);
  on();
  addEventListener('scroll', on, { passive: true });
})();
