import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Living drawings that need script (the sector mechanisms are pure CSS).
 * Pipe dividers open as they scroll past: --o runs 0 (shut) -> 1 (open) and
 * drives the rising-stem valve and the gauge needle in CSS; fully open adds
 * .is-open (orange valve, flow runs). Scrolling back closes them again.
 * Reduced motion keeps the CSS default: open and running.
 */
export function initLiving() {
  if (document.documentElement.classList.contains('motion-off')) return;
  document.querySelectorAll<HTMLElement>('.pipe').forEach((pipe) => {
    pipe.style.setProperty('--o', '0');
    ScrollTrigger.create({
      trigger: pipe,
      start: 'top 85%',
      end: 'top 40%',
      onUpdate: (self) => {
        const o = Math.round(self.progress * 1000) / 1000;
        pipe.style.setProperty('--o', String(o));
        pipe.classList.toggle('is-open', o >= 0.98);
      },
    });
  });
}
