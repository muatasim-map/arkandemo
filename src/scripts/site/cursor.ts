import { gsap } from 'gsap';

/** Dot and ring cursor. Mounted only for a fine, hovering pointer with motion on. */
export function initCursor() {
  const root = document.documentElement;
  const mq = matchMedia('(hover: hover) and (pointer: fine)');
  if (!mq.matches || root.classList.contains('motion-off')) return;
  const cur = document.getElementById('cur');
  const label = document.getElementById('cur-label');
  if (!cur) return;
  const dot = cur.querySelector<HTMLElement>('.cur__dot')!;
  const ring = cur.querySelector<HTMLElement>('.cur__ring')!;
  root.classList.add('cursor-on');
  const dx = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3' });
  const dy = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3' });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.42, ease: 'power3' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.42, ease: 'power3' });

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    cur.classList.remove('is-hidden');
    dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
  }, { passive: true });
  document.addEventListener('pointerover', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('a, button, [data-cursor]');
    cur.classList.toggle('is-hover', !!t);
    if (label) label.textContent = t?.dataset.cursor ?? (t?.hasAttribute('data-todo') ? 'Soon' : t ? 'Open' : '');
  });
  document.addEventListener('pointerleave', () => cur.classList.add('is-hidden'));
}
