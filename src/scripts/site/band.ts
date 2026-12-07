import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

/**
 * The crimson headline widens from condensed to full width as it arrives,
 * and the footer's ARKAN wordmark rises letter by letter into place.
 */
export function initBand() {
  if (document.documentElement.classList.contains('motion-off')) return;
  const lines = gsap.utils.toArray<HTMLElement>('[data-stretch]');
  lines.forEach((el, i) => {
    gsap.fromTo(el, { '--w': 62 }, {
      '--w': 100,
      ease: 'none',
      scrollTrigger: { trigger: el, start: `top ${92 - i * 6}%`, end: `top ${48 - i * 6}%`, scrub: 0.5 },
    });
  });

  const word = document.querySelector<HTMLElement>('.ft__word');
  const foot = word?.closest('footer');
  if (word && foot) {
    SplitText.create(word, {
      type: 'chars',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.chars, {
          yPercent: 85,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: { trigger: foot, start: 'top 70%', end: 'bottom bottom', scrub: 0.6 },
        }),
    });
  }
}
