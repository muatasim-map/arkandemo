import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';

/**
 * The real Arkan logo holds on navy, then flies into its place in the header
 * while the shutter lifts. Resolves when the page is clear to interact with.
 */
export function runIntro(): Promise<void> {
  const root = document.documentElement;
  const finish = () => {
    root.classList.remove('intro-on');
    root.classList.add('intro-done');
  };
  if (!root.classList.contains('intro-on')) return Promise.resolve();
  const intro = document.getElementById('intro');
  const logo = document.getElementById('intro-logo');
  const target = document.getElementById('hd-logo');
  const shutter = document.getElementById('intro-shutter');
  const bar = document.getElementById('intro-bar');
  if (!intro || !logo || !target || !shutter) {
    finish();
    return Promise.resolve();
  }
  try { sessionStorage.setItem('arkan-intro', '1'); } catch {}

  return new Promise((resolve) => {
    const tl = gsap.timeline({
      onComplete: () => {
        finish();
        resolve();
      },
    });
    tl.from(logo, { opacity: 0, y: 14, scale: 0.96, duration: 0.6, ease: 'expo.out' })
      .fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power2.inOut' }, 0.1)
      .to('.intro__bar, .intro__skip', { opacity: 0, duration: 0.25 }, 1.05)
      .add(() => {
        Flip.fit(logo, target, { duration: 0.95, ease: 'expo.inOut', absolute: true });
      }, 1.1)
      .to(shutter, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.95, ease: 'expo.inOut' }, 1.15)
      .set({}, {}, 2.1);

    const skip = () => tl.progress(1);
    intro.addEventListener('click', skip, { once: true });
    addEventListener('keydown', skip, { once: true });
  });
}
