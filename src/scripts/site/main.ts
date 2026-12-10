/* =========================================================================
   Site runtime (v2). GSAP + ScrollTrigger + Lenis. Everything degrades:
   reduced motion gets a static page, touch gets native scrolling.
   ========================================================================= */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { initHeader, initMenu } from './header';
import { initCursor } from './cursor';
import { initToasts } from './toast';
import { runIntro } from './intro';
import { initHero } from './hero';
import { initFilm } from './film';
import { initBand } from './band';
import { initReveals } from './reveals';
import { initTrack } from './track';
import { initDivision } from './division';
import { initTransition } from './transition';
import { initPolish } from './polish';
import { initHome } from './home';

gsap.registerPlugin(ScrollTrigger, Flip, SplitText, DrawSVGPlugin);

const root = document.documentElement;
export const reduced = () => root.classList.contains('motion-off');

export let lenis: { scrollTo: (t: number | HTMLElement, o?: object) => void; destroy?: () => void } | null = null;

async function initSmooth() {
  if (reduced()) return; // native scroll, untouched
  const { default: Lenis } = await import('lenis');
  const l = new Lenis({
    lerp: 0.1,
    wheelMultiplier: 1,
    smoothWheel: true,
    syncTouch: false,
    prevent: (node: HTMLElement) => !!node.closest('#hd-menu'),
  });
  l.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => l.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis = l;
  root.classList.add('lenis-on');

  new MutationObserver(() => (root.classList.contains('menu-open') ? l.stop() : l.start())).observe(root, {
    attributes: true,
    attributeFilter: ['class'],
  });
}

/** In-page anchors clear the fixed header, with or without Lenis. */
function initAnchors() {
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash) return;
    const t = document.querySelector<HTMLElement>(url.hash);
    if (!t) return;
    e.preventDefault();
    const off = (document.getElementById('hd')?.offsetHeight ?? 76) * -1;
    if (lenis) lenis.scrollTo(t, { offset: off, duration: 1.2 });
    else window.scrollTo({ top: t.getBoundingClientRect().top + scrollY + off, behavior: reduced() ? 'auto' : 'smooth' });
    root.classList.remove('menu-open');
  });
}

async function boot() {
  initHeader();
  initMenu();
  initToasts();
  initAnchors();
  initTransition();
  initCursor();
  await initSmooth();
  root.classList.add('js-ready');

  const hero = initHero();
  const track = initTrack((el) => {
    const off = (document.getElementById('hd')?.offsetHeight ?? 76) * -1;
    if (lenis) lenis.scrollTo(el, { offset: off, duration: 1.2 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + off, behavior: reduced() ? 'auto' : 'smooth' });
  });
  const hadIntro = root.classList.contains('intro-on');
  await runIntro();
  track?.light(hadIntro);
  hero?.start();
  initFilm();
  initDivision();
  initPolish();
  initHome();
  initBand();
  initReveals();

  // Fonts change line metrics; anything measured before they land is stale.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());

  // Respond to live reduced-motion changes (e.g., OS setting or DevTools emulation).
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => {
    if (e.matches) {
      root.classList.remove('motion-on', 'lenis-on');
      root.classList.add('motion-off');
      ScrollTrigger.getAll().forEach((st) => st.kill());
      lenis?.destroy?.();
      lenis = null;
    } else {
      location.reload();
    }
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
else boot();
