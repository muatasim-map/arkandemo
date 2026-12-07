import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Homepage touches:
 *  - scope builder: the Checklist's five answers fill a live RFQ email; a fuse burns per answer
 *  - tone shifts: a section's background eases in from the previous section's tone
 *  - tab title: "LINE 01 — STOPPED" while the tab is hidden, "RUNNING" on return
 *  - map: the KSA outline draws itself, the pin drops, coordinates type in
 *  - eyebrows: section labels scramble in once as they arrive
 * The scope builder and tab title also run under reduced motion; the rest do not.
 */
const GLYPHS = '01#/<>_|=+';

function scramble(el: Element, text: string, dur = 0.5) {
  const o = { p: 0 };
  gsap.to(o, {
    p: 1,
    duration: dur,
    ease: 'none',
    onUpdate: () => {
      const n = Math.floor(o.p * text.length);
      let s = text.slice(0, n);
      for (let i = n; i < text.length; i++) s += text[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      el.textContent = s;
    },
    onComplete: () => { el.textContent = text; },
  });
}

const once = (el: Element, fn: () => void, threshold = 0.3) => {
  const io = new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting)) { io.disconnect(); fn(); }
  }, { threshold });
  io.observe(el);
};

function scopeBuilder() {
  const list = document.getElementById('ck-list');
  const send = document.getElementById('ck-send') as HTMLAnchorElement | null;
  const count = document.getElementById('ck-count');
  const meter = document.querySelector<HTMLElement>('.ck__meter');
  if (!list || !send || !count) return;
  const ins = Array.from(list.querySelectorAll<HTMLTextAreaElement>('.ck__in'));
  const email = send.dataset.email ?? '';
  const update = () => {
    let n = 0;
    const body = ins.map((t) => {
      const v = t.value.trim();
      t.closest('li')?.classList.toggle('is-done', !!v);
      if (v) n++;
      return `${t.dataset.k}:\n${v}`;
    }).join('\n\n') + '\n';
    const p = String(n / ins.length);
    list.style.setProperty('--p', p);
    meter?.style.setProperty('--p', p);
    count.textContent = String(n);
    send.href = `mailto:${email}?subject=${encodeURIComponent('Request for quotation')}&body=${encodeURIComponent(body)}`;
  };
  ins.forEach((t) => t.addEventListener('input', () => {
    t.style.height = 'auto';
    t.style.height = `${t.scrollHeight}px`;
    update();
  }));
  update();
}

function tabTitle() {
  const base = document.title;
  let t = 0;
  document.addEventListener('visibilitychange', () => {
    clearTimeout(t);
    if (document.hidden) document.title = '■ LINE 01 — STOPPED';
    else {
      document.title = '▶ LINE 01 — RUNNING';
      t = window.setTimeout(() => { document.title = base; }, 1400);
    }
  });
}

function toneShifts() {
  const secs = Array.from(document.querySelectorAll<HTMLElement>('main > section[data-tone], main > * > section[data-tone]'));
  secs.forEach((sec, i) => {
    const prev = secs[i - 1];
    if (!prev || prev.dataset.tone === sec.dataset.tone || sec.id === 'top') return;
    const from = getComputedStyle(prev).backgroundColor;
    const to = getComputedStyle(sec).backgroundColor;
    if (!to || to === 'rgba(0, 0, 0, 0)' || from === to) return;
    gsap.fromTo(sec, { backgroundColor: from }, {
      backgroundColor: to,
      ease: 'none',
      scrollTrigger: { trigger: sec, start: 'top 85%', end: 'top 35%', scrub: 0.4 },
    });
  });
}

function mapDraw() {
  const map = document.querySelector<SVGSVGElement>('.rc__map svg');
  const land = map?.querySelector<SVGPathElement>('.rc__land');
  const pin = map?.querySelector<SVGGElement>('.rc__drop');
  const coord = map?.querySelector('.rc__coord');
  if (!map || !land || !pin) return;
  const len = land.getTotalLength();
  gsap.set(land, { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 });
  gsap.set(pin, { opacity: 0 });
  if (coord) coord.textContent = '';
  once(map, () => {
    gsap.timeline()
      .to(land, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' })
      .to(land, { fillOpacity: 1, duration: 0.6 }, '-=0.3')
      .fromTo(pin, { opacity: 0, y: -24 }, { opacity: 1, y: 0, duration: 0.6, ease: 'bounce.out' }, '-=0.2')
      .add(() => { if (coord) scramble(coord, coord.getAttribute('data-t') ?? '', 0.7); });
  });
}

function eyebrows() {
  document.querySelectorAll<HTMLElement>('main .eyebrow, main .bd__eyebrow').forEach((el) => {
    if (el.children.length) return;
    const text = el.textContent?.trim() ?? '';
    if (!text) return;
    once(el, () => scramble(el, text, Math.min(0.8, 0.25 + text.length * 0.02)), 0.6);
  });
}

export function initHome() {
  if (!document.getElementById('top')) return; // homepage only
  scopeBuilder();
  tabTitle();
  if (document.documentElement.classList.contains('motion-off')) return;
  toneShifts();
  mapDraw();
  eyebrows();
  ScrollTrigger.refresh();
}
