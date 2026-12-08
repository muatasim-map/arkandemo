import { hasArabic } from './i18n';
import { gsap } from 'gsap';

/**
 * Signature touch:
 *  - hover scramble: plain-text links glitch through glyphs on hover (like the intro readouts)
 * Skipped under reduced motion and on touch. (The footer finale lives in band.ts.)
 */
const GLYPHS = '01#/<>_|=+';

function scramble(el: HTMLElement, text: string) {
  if (hasArabic(text)) return;
  const o = { p: 0 };
  gsap.killTweensOf(o);
  gsap.to(o, {
    p: 1,
    duration: Math.min(0.5, 0.18 + text.length * 0.02),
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

export function initPolish() {
  const root = document.documentElement;
  if (root.classList.contains('motion-off')) return;

  if (!root.classList.contains('is-touch')) {
    const sel = '.ft__col li a, .ft__laws a, .ft__mail, .hd__menu a, .dp__idx a, .tr__label';
    document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
      if (el.children.length || !el.textContent?.trim()) return; // plain text only
      const text = el.textContent.trim();
      el.addEventListener('pointerenter', () => scramble(el, text));
    });
  }
}
