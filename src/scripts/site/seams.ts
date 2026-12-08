import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Homepage seams: how one section hands over to the next where the tone flips.
 *
 *  - Curtains (desktop, two big moments: hero -> clients, division intro -> film):
 *    the outgoing section holds still, eases back to 96% and dims, while the
 *    incoming one slides over it carrying a thin glowing line on its top edge
 *    (orange into day, cyan into night).
 *  - Washes (everywhere else, and for the curtains on phones): the incoming
 *    section's background blends from the previous tone, scrubbed by scroll.
 *
 * Reduced motion gets neither: the hard edges stay as they are.
 */

const MOBILE = '(max-width: 767px)';
const DESKTOP = '(min-width: 768px)';

/** Scroll-scrubbed background blend on a section. */
function wash(sec: HTMLElement, from: string) {
  const to = getComputedStyle(sec).backgroundColor;
  if (!to || to === 'rgba(0, 0, 0, 0)' || from === to) return null;
  return gsap.fromTo(sec, { backgroundColor: from }, {
    backgroundColor: to,
    ease: 'none',
    immediateRender: false,
    scrollTrigger: { trigger: sec, start: 'top 85%', end: 'top 35%', scrub: 0.4 },
  });
}

/** Wash for a section whose background is covered (the film): a fading tinted veil instead. */
function veilWash(sec: HTMLElement, from: string) {
  const v = document.createElement('div');
  v.className = 'seam-veil';
  v.setAttribute('aria-hidden', 'true');
  v.style.background = `linear-gradient(${from} 35%, transparent)`;
  sec.prepend(v);
  const t = gsap.fromTo(v, { opacity: 1 }, {
    opacity: 0,
    ease: 'none',
    scrollTrigger: { trigger: sec, start: 'top 85%', end: 'top 25%', scrub: 0.4 },
  });
  return () => { t.scrollTrigger?.kill(); t.kill(); v.remove(); };
}

/**
 * The outgoing section is counter-translated so it holds still while the next
 * one rises over it. Styles are written by hand and fully cleared at rest, so a
 * lingering transform never becomes a containing block for the hero's fixed pin.
 */
function curtain(out: HTMLElement, inc: HTMLElement, into: 'day' | 'night') {
  const line = document.createElement('div');
  line.className = `seam-line seam-line--${into}`;
  line.setAttribute('aria-hidden', 'true');
  inc.prepend(line);
  inc.classList.add('seam-in');

  const dim = document.createElement('div');
  dim.className = 'seam-dim';
  dim.setAttribute('aria-hidden', 'true');
  out.append(dim);
  out.classList.add('seam-out');

  const rest = () => {
    out.style.transform = '';
    out.style.transformOrigin = '';
    dim.style.opacity = '0';
    line.style.opacity = '0';
  };
  rest();

  const ease = gsap.parseEase('power1.in');
  // Hold distance: a full screen, or the outgoing section's own height when it
  // is shorter, so the hold starts once it fills the top of the screen.
  const span = () => Math.min(out.offsetHeight, innerHeight);
  const st = ScrollTrigger.create({
    trigger: inc,
    start: () => `top ${span()}px`,
    end: 'top top',
    onUpdate: (self) => {
      const p = self.progress;
      if (p <= 0 || p >= 1) {
        rest();
        // Fully covered: keep it parked behind the incoming section.
        if (p >= 1) out.style.transform = `translate3d(0, ${span()}px, 0)`;
        return;
      }
      const e = ease(p);
      const h = span();
      const hold = p * h;
      const s = 1 - 0.04 * e;
      out.style.transformOrigin = `50% ${out.offsetHeight - h / 2}px`;
      out.style.transform = `translate3d(0, ${hold}px, 0) scale(${s})`;
      dim.style.opacity = String(0.3 * e);
      line.style.opacity = String(p < 0.8 ? 1 : (1 - p) / 0.2);
    },
  });

  return () => {
    st.kill();
    rest();
    line.remove();
    dim.remove();
    inc.classList.remove('seam-in');
    out.classList.remove('seam-out');
  };
}

export function initSeams() {
  if (!document.getElementById('top')) return; // homepage only
  if (document.documentElement.classList.contains('motion-off')) return;

  const hero = document.getElementById('top');
  const clients = document.getElementById('clients');
  const head = document.querySelector<HTMLElement>('.dv__head');
  const film = document.getElementById('film');
  const about = document.getElementById('about');
  const bg = (el: Element | null) => (el ? getComputedStyle(el).backgroundColor : '');
  const night = bg(film) || 'rgb(5, 10, 18)';
  const paper = bg(head);

  // Plain washes on every remaining tone flip between sibling sections.
  const secs = Array.from(document.querySelectorAll<HTMLElement>('main > section[data-tone], main > * > section[data-tone]'));
  secs.forEach((sec, i) => {
    const prev = secs[i - 1];
    if (!prev || sec === clients || prev.dataset.tone === sec.dataset.tone) return;
    wash(sec, bg(prev));
  });
  // Film -> about: the film is a div, so the sibling scan above misses it.
  if (about) wash(about, night);

  const mm = gsap.matchMedia();
  mm.add(DESKTOP, () => {
    document.documentElement.classList.add('seams-curtain');
    const undo = [
      hero && clients ? curtain(hero, clients, 'day') : null,
      head && film ? curtain(head, film, 'night') : null,
    ];
    ScrollTrigger.refresh();
    return () => {
      document.documentElement.classList.remove('seams-curtain');
      undo.forEach((u) => u?.());
    };
  });
  mm.add(MOBILE, () => {
    const t = clients && hero ? wash(clients, bg(hero)) : null;
    const undo = film && paper ? veilWash(film, paper) : null;
    return () => { t?.scrollTrigger?.kill(); t?.kill(); undo?.(); };
  });
}
