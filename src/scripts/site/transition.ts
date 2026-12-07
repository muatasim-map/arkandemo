import { gsap } from 'gsap';

/**
 * Internal links: the night panel rises over the page (0.5 s), then we navigate.
 * On the next page `pt-in` (set before paint) keeps the panel covering until the
 * page is ready, then it lifts away upward. Failsafes: it always lifts within 3 s,
 * and it is cleared when the page is restored from the back/forward cache.
 */
const root = document.documentElement;
const KEY = 'arkan-pt';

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
      root.classList.remove('pt-in');
      gsap.set(pt, { clearProps: 'all' });
    }
  });
}
