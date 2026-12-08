import { gsap } from 'gsap';

/**
 * Internal links: the night panel rises over the page (0.5 s), then we navigate.
 * On the next page `pt-in` (set before paint) keeps the panel covering until the
 * page is ready, then it lifts away upward. Failsafes: it always lifts within 3 s,
 * and it is cleared when the page is restored from the back/forward cache.
 */
const root = document.documentElement;
const KEY = 'arkan-pt';
/** Cross-document view transitions (Chrome/Edge, Safari 18.2+). Elsewhere the panel wipe runs. */
const NATIVE = 'onpagereveal' in window;
const MORPH = ['dv-media', 'dv-verb', 'dv-name'];

/** Name the clicked journey's elements so the browser morphs them into the next page's hero. */
function tagMorph(a: HTMLAnchorElement) {
  const name = (el: Element | null | undefined, n: string) => { if (el) (el as HTMLElement).style.viewTransitionName = n; };
  const stop = a.closest('.fm__stop');
  if (stop) {
    // The film draws on the shared canvas while motion is on; the still is the fallback.
    const canvas = document.getElementById('fm-canvas');
    const media = canvas && canvas.offsetWidth ? canvas : stop.querySelector('.fm__still img');
    name(media, 'dv-media');
    name(stop.querySelector('.fm__verb-w'), 'dv-verb');
    name(stop.querySelector('.fm__name'), 'dv-name');
    return;
  }
  if (a.matches('.dp-end__next')) {
    // This page's own hero carries the same names: stand it down so each name is unique.
    document.querySelectorAll('.dp__media, .dp__verb, .dp__name').forEach((el) => name(el, 'none'));
    name(a, 'dv-media');
    name(a.querySelector('.dp-end__next-t'), 'dv-name');
  }
}
const untag = () => document.querySelectorAll<HTMLElement>('[style*="view-transition-name"]').forEach((el) => {
  if (MORPH.includes(el.style.viewTransitionName) || el.style.viewTransitionName === 'none') el.style.viewTransitionName = '';
});

export function initTransition() {
  const pt = document.getElementById('pt');
  if (!pt || root.classList.contains('motion-off')) { root.classList.remove('pt-in'); return; }

  const reveal = () => {
    try { sessionStorage.removeItem(KEY); } catch {}
    if (!root.classList.contains('pt-in')) return;
    gsap.fromTo(pt, { y: 0, yPercent: 0 }, {
      yPercent: -100,
      duration: 0.7,
      ease: 'expo.inOut',
      onComplete: () => { root.classList.remove('pt-in'); gsap.set(pt, { clearProps: 'all' }); },
    });
  };
  if (root.classList.contains('pt-in')) {
    gsap.set(pt, { y: 0, yPercent: 0 });
    // Wait for the page's own intro/first paint to settle, never longer than 3 s.
    const go = () => requestAnimationFrame(() => setTimeout(reveal, 120));
    if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
    setTimeout(reveal, 3000);
  }

  let leaving = false;
  document.addEventListener('click', (e) => {
    if (leaving || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
    if (!a || a.target || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin) return;
    if (u.pathname === location.pathname && u.search === location.search) return; // in-page anchors
    if (/\.(pdf|xml|zip|png|jpe?g|webp|svg)$/i.test(u.pathname)) return;
    if (NATIVE) { tagMorph(a); return; } // the browser morphs; no panel
    e.preventDefault();
    leaving = true;
    try { sessionStorage.setItem(KEY, '1'); } catch {}
    gsap.fromTo(pt, { y: 0, yPercent: 100 }, {
      yPercent: 0,
      duration: 0.55,
      ease: 'power3.inOut',
      onComplete: () => { location.href = a.href; },
    });
    pt.style.pointerEvents = 'auto';
    setTimeout(() => { location.href = a.href; }, 1200); // never trap the click
  });

  addEventListener('pageshow', (e) => {
    if ((e as PageTransitionEvent).persisted) {
      leaving = false;
      untag();
      root.classList.remove('pt-in');
      gsap.set(pt, { clearProps: 'all' });
    }
  });
}
