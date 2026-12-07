import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

/**
 * The crimson headline widens from condensed to full width as it arrives,
 * and the footer's ARKAN wordmark rises letter by letter into place, then
 * ignites: each letter flashes ember and settles to solid when the footer arrives.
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
    let lit = false;
    let chars: Element[] = [];
    const ignite = () => {
      lit = true;
      gsap.timeline()
        .to(chars, { color: '#ffd9a8', textShadow: '0 0 40px rgba(255,140,60,0.9)', duration: 0.18, stagger: 0.1, ease: 'power2.out' }, 0)
        .to(chars, { color: '#f4f6f9', textShadow: '0 0 0px rgba(255,140,60,0)', duration: 0.9, stagger: 0.1, ease: 'power2.inOut' }, 0.18);
    };
    SplitText.create(word, {
      type: 'chars',
      autoSplit: true,
      onSplit: (self) => {
        chars = self.chars;
        // autoSplit can re-split (fonts, resize): keep the lit state.
        gsap.set(chars, lit ? { color: '#f4f6f9' } : { color: 'rgba(0,0,0,0)', textShadow: '0 0 0px rgba(255,140,60,0)' });
        return gsap.from(chars, {
          yPercent: 85,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: { trigger: foot, start: 'top 70%', end: 'bottom bottom', scrub: 0.6 },
        });
      },
    });
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { io.disconnect(); setTimeout(ignite, 250); }
    }, { threshold: 0.35 });
    io.observe(word);
  }
}
