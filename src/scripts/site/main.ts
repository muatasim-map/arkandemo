/* =========================================================================
   Site runtime (v2). GSAP + ScrollTrigger + Lenis. Everything degrades:
   reduced motion gets a static page, touch gets native scrolling.
   ========================================================================= */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import type Lenis from 'lenis';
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

export let lenis: Lenis | null = null;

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
  if (root.classList.contains('menu-open')) l.stop();
}

function sectionForHash(hash: string) {
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}

function scrollToSection(section: HTMLElement, immediate = false) {
  if (lenis && immediate) {
    // Browser history can move the window before Lenis receives the scroll event.
    const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    lenis.scrollTo(scrollY + section.getBoundingClientRect().top - padding, { immediate: true });
  } else if (lenis) lenis.scrollTo(section, { duration: 1.2 });
  else section.scrollIntoView({ behavior: immediate || reduced() ? 'instant' : 'smooth' });
}

function initAnchors(closeMenu: (() => void) | undefined) {
  addEventListener('hashchange', () => {
    // Let the browser restore history before aligning the fragment target.
    requestAnimationFrame(() => {
      const section = sectionForHash(location.hash);
      if (!section) return;
      closeMenu?.();
      scrollToSection(section, true);
    });
  });

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
    if (!a || a.target || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search || !url.hash) return;
    const section = sectionForHash(url.hash);
    if (!section) return;

    e.preventDefault();
    closeMenu?.();
    if (url.hash !== location.hash) history.pushState(null, '', url.hash);

    if (section.tabIndex < 0 && !section.hasAttribute('tabindex')) {
      section.setAttribute('tabindex', '-1');
    }
    section.focus({ preventScroll: true });
    scrollToSection(section);
  });
}

async function boot() {
  const initialHash = location.hash;
  const entry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  initHeader();
  const closeMenu = initMenu((open) => {
    if (open) lenis?.stop();
    else lenis?.start();
  });
  initToasts();
  initAnchors(closeMenu);
  initTransition();
  initCursor();
  await initSmooth();
  root.classList.add('js-ready');

  const hero = initHero();
  const track = initTrack();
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

  // A native fragment jump can happen before the homepage pins add their spacing.
  if (initialHash && location.hash === initialHash && entry?.type === 'navigate') {
    const section = sectionForHash(initialHash);
    if (section) {
      ScrollTrigger.refresh();
      lenis?.resize();
      scrollToSection(section, true);
    }
  }

  // Fonts change line metrics; anything measured before they land is stale.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
else boot();
