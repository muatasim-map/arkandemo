/* =========================================================================
   Contextual cursor. Fine pointers with motion on only.

   Colour follows the section under the pointer (data-tone day/night).
   Shape follows the target. An element can set its own with
   data-cursor-mode and data-cursor (label); otherwise:

     tel: / mailto: links ............ label  "Call" / "Email"
     [data-todo] ..................... soon   "Soon"
     division links .................. explore "Explore"
     .btn ............................ magnet (button leans toward the pointer)
     other links and buttons ......... disc
     sector tiles .................... snap   (ring frames the tile)
     hero and film stages ............ scroll "Scroll"
     inputs and running text ......... text   (dot only)
     [data-cursor-mode=reticle] ...... reticle (SVG sight; e.g. the contact map)
   ========================================================================= */
import { T } from './i18n';
import { gsap } from 'gsap';

type Mode = '' | 'disc' | 'label' | 'magnet' | 'explore' | 'soon' | 'scroll' | 'snap' | 'text' | 'reticle';

const EXPLORE = '.fm__link, .pn__link, a[href^="/divisions/"]:not(.btn)';
const SNAP = '.ab__list li';
const STAGE = '#hero-stage';
const FILM = '#fm-stage';
const TEXT = 'input, textarea, select, p, h1, h2, h3, li';

function classify(el: Element | null): { mode: Mode; label: string; target: HTMLElement | null } {
  if (!el) return { mode: '', label: '', target: null };
  const own = el.closest<HTMLElement>('[data-cursor-mode]');
  const hit = el.closest<HTMLElement>('a, button, [data-cursor]');
  if (own && (!hit || own.contains(hit))) {
    return { mode: own.dataset.cursorMode as Mode, label: own.dataset.cursor ?? '', target: own };
  }
  if (hit) {
    if (hit.hasAttribute('data-todo')) return { mode: 'soon', label: 'Soon', target: hit };
    const href = hit.getAttribute('href') ?? '';
    if (href.startsWith('tel:')) return { mode: 'label', label: 'Call', target: hit };
    if (href.startsWith('mailto:')) return { mode: 'label', label: 'Email', target: hit };
    if (hit.matches(EXPLORE)) return { mode: 'explore', label: hit.dataset.cursor ?? 'Explore', target: hit };
    if (hit.classList.contains('btn')) {
      const label = hit.dataset.cursor ?? (href.includes('#enquire') ? 'Quote' : '');
      return { mode: 'magnet', label, target: hit };
    }
    if (hit.dataset.cursor) return { mode: 'label', label: hit.dataset.cursor, target: hit };
    return { mode: 'disc', label: '', target: hit };
  }
  const tile = el.closest<HTMLElement>(SNAP);
  if (tile) return { mode: 'snap', label: '', target: tile };
  if (el.closest(FILM)) return { mode: 'explore', label: 'Explore', target: null };
  if (el.closest(STAGE)) return { mode: 'scroll', label: 'Scroll', target: null };
  if (el.closest(TEXT)) return { mode: 'text', label: '', target: null };
  return { mode: '', label: '', target: null };
}

export function initCursor() {
  const root = document.documentElement;
  const mq = matchMedia('(hover: hover) and (pointer: fine)');
  if (!mq.matches || root.classList.contains('motion-off')) return;
  const cur = document.getElementById('cur');
  const label = document.getElementById('cur-label');
  if (!cur || !label) return;
  const dot = cur.querySelector<HTMLElement>('.cur__dot')!;
  const ring = cur.querySelector<HTMLElement>('.cur__ring')!;
  root.classList.add('cursor-on');

  const dx = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3' });
  const dy = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3' });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.4, ease: 'power3' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.4, ease: 'power3' });

  let px = -100, py = -100;
  let mode: Mode = '';
  let target: HTMLElement | null = null;

  /* ---- Magnetic buttons -------------------------------------------------- */
  let magnet: HTMLElement | null = null;
  const pull = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    const ox = (px - (r.left + r.width / 2)) * 0.3;
    const oy = (py - (r.top + r.height / 2)) * 0.4;
    gsap.to(el, { '--mx': `${ox}px`, '--my': `${oy}px`, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
  };
  const release = (el: HTMLElement) =>
    gsap.to(el, { '--mx': '0px', '--my': '0px', duration: 0.7, ease: 'elastic.out(1, 0.45)', overwrite: 'auto' });

  /* ---- Snap: the ring frames the tile ------------------------------------ */
  const frame = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    ring.style.width = `${r.width}px`;
    ring.style.height = `${r.height}px`;
    rx(r.left + r.width / 2);
    ry(r.top + r.height / 2);
  };

  const apply = (el: Element | null) => {
    const c = classify(el);
    if (c.mode !== mode || c.target !== target) {
      if (magnet && magnet !== c.target) { release(magnet); magnet = null; }
      if (mode === 'snap' && c.mode !== 'snap') { ring.style.width = ''; ring.style.height = ''; }
      mode = c.mode;
      target = c.target;
      cur.dataset.mode = mode;
      label.textContent = T(c.label);
      if (mode === 'magnet' && target) magnet = target;
    }
    // Colour from the section under the pointer.
    const tone = el?.closest<HTMLElement>('[data-tone]')?.dataset.tone ?? 'night';
    if (cur.dataset.tone !== tone) cur.dataset.tone = tone;
  };

  const move = () => {
    dx(px); dy(py);
    if (mode === 'snap' && target) frame(target);
    else { rx(px); ry(py); }
    if (magnet) pull(magnet);
  };

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    px = e.clientX; py = e.clientY;
    cur.classList.remove('is-hidden');
    apply(e.target as Element);
    move();
  }, { passive: true });

  // Scrolling moves the page under a still pointer: look again.
  let raf = 0;
  addEventListener('scroll', () => {
    if (raf || px < 0) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      apply(document.elementFromPoint(px, py));
      move();
    });
  }, { passive: true });

  /* ---- Click sparks: a small burst on every click --------------------- */
  const fx = document.getElementById('cur-fx') as HTMLCanvasElement | null;
  const ctx = fx?.getContext('2d') ?? null;
  const calm = root.classList.contains('motion-off');
  const sparks: { x: number; y: number; vx: number; vy: number; life: number; day: boolean }[] = [];
  let fxOn = false;
  const size = () => {
    if (!fx || !ctx) return;
    const d = Math.min(devicePixelRatio || 1, 2);
    fx.width = innerWidth * d; fx.height = innerHeight * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  size();
  addEventListener('resize', size);
  const draw = () => {
    if (!ctx) return;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx; s.y += s.vy; s.vy += 0.16; s.vx *= 0.95; s.life -= 0.033;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.globalCompositeOperation = s.day ? 'source-over' : 'lighter';
      ctx.strokeStyle = s.day
        ? `rgba(${s.life > 0.5 ? '214,78,14' : '178,34,52'},${s.life})`
        : `rgba(255,${110 + s.life * 120 | 0},${40 + s.life * 60 | 0},${s.life})`;
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * 1.6, s.y - s.vy * 1.6);
      ctx.stroke();
    }
    if (sparks.length) requestAnimationFrame(draw);
    else fxOn = false;
  };
  const burst = (x: number, y: number) => {
    if (!ctx || calm) return;
    const day = cur.dataset.tone === 'day';
    const n = 6 + (Math.random() * 5 | 0);
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2, v = 2 + Math.random() * 3.5;
      sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.5, life: 0.8 + Math.random() * 0.2, day });
    }
    if (!fxOn) { fxOn = true; requestAnimationFrame(draw); }
  };

  addEventListener('pointerdown', (e) => {
    cur.classList.add('is-down');
    if (e.pointerType === 'mouse') burst(e.clientX, e.clientY);
  });
  addEventListener('pointerup', () => cur.classList.remove('is-down'));
  document.addEventListener('pointerleave', () => cur.classList.add('is-hidden'));
  addEventListener('blur', () => cur.classList.add('is-hidden'));
}
