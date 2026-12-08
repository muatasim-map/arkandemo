import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

/** Headings rise line by line through a mask; statements fill word by word; supporting blocks fade up once. */
export function initReveals() {
  const root = document.documentElement;
  if (root.classList.contains('motion-off')) return;

  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }),
    { rootMargin: '0px 0px -12% 0px' },
  );
  document.querySelectorAll('[data-rise], [data-wave]').forEach((el) => io.observe(el));

  const go = () => {
    gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.1,
            stagger: 0.08,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          }),
      });
    });
    // Statements fill word by word as they cross the screen.
    gsap.utils.toArray<HTMLElement>('[data-fill]').forEach((el) => {
      SplitText.create(el, {
        type: 'words',
        autoSplit: true,
        onSplit: (self) =>
          gsap.fromTo(self.words, { opacity: 0.2 }, {
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true },
          }),
      });
    });
    ScrollTrigger.refresh();
  };
  (document.fonts?.ready ?? Promise.resolve()).then(go);
}
