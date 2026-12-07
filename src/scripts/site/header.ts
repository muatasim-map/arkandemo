import { gsap } from 'gsap';

export function initHeader() {
  const hd = document.getElementById('hd');
  const bar = document.getElementById('hd-progress');
  if (!hd) return;
  const toned = () => Array.from(document.querySelectorAll<HTMLElement>('main [data-tone], footer[data-tone]'));
  let sections = toned();
  const setBar = bar ? gsap.quickSetter(bar, 'scaleX') : null;

  const tick = () => {
    const y = scrollY;
    hd.classList.toggle('is-stuck', y > 12);
    const max = document.documentElement.scrollHeight - innerHeight;
    setBar?.(max > 0 ? y / max : 0);
    // Tone: whichever section sits under the header's bottom edge.
    const line = hd.offsetHeight - 2;
    let tone = 'night';
    for (const s of sections) {
      const r = s.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) tone = s.dataset.tone === 'day' ? 'day' : 'night';
    }
    if (document.documentElement.classList.contains('menu-open')) tone = 'night';
    if (hd.dataset.tone !== tone) hd.dataset.tone = tone;
  };
  gsap.ticker.add(tick);
  addEventListener('resize', () => (sections = toned()));
}

export function initMenu() {
  const btn = document.getElementById('hd-burger');
  const menu = document.getElementById('hd-menu');
  if (!btn || !menu) return;
  const root = document.documentElement;
  const set = (open: boolean) => {
    btn.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    root.classList.toggle('menu-open', open);
    if (open) menu.querySelector<HTMLElement>('a')?.focus();
  };
  btn.addEventListener('click', () => set(menu.hidden));
  menu.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) set(false);
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      set(false);
      btn.focus();
    }
  });
}
