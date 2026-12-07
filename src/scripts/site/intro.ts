import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';

/**
 * "Line goes live", about 2.5 s:
 *   0.0  corner crosshairs
 *   0.2  crimson line stutters on        "LINE 01 — STOPPED"
 *   0.45 readouts scramble in, counter 000 -> 100
 *   1.25 line turns cyan, left to right  "LINE 01 — RUNNING"
 *   1.45 flame mark traced, then filled; wordmarks rise letter by letter
 *   1.95 the logo flies into the header; the overlay fades off the hero
 * Resolves when the page is clear to interact with.
 */
const GLYPHS = '01#/<>_|=+';

function scramble(el: HTMLElement, text: string, dur: number) {
  const o = { p: 0 };
  return gsap.to(o, {
    p: 1,
    duration: dur,
    ease: 'none',
    onStart: () => el.classList.add('is-on'),
    onUpdate: () => {
      const n = Math.floor(o.p * text.length);
      let s = text.slice(0, n);
      for (let i = n; i < text.length; i++) s += text[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      el.textContent = s;
    },
    onComplete: () => { el.textContent = text; },
  });
}

export function runIntro(): Promise<void> {
  const root = document.documentElement;
  const finish = () => {
    root.classList.remove('intro-on');
    root.classList.add('intro-done');
  };
  if (!root.classList.contains('intro-on')) return Promise.resolve();

  const q = <T extends HTMLElement>(id: string) => document.getElementById(id) as T | null;
  const intro = q('intro');
  const lockup = q('intro-lockup');
  const target = q('hd-logo');
  const bg = q('intro-bg');
  const tag = q('intro-tag');
  const count = q('intro-count');
  const lr = q('il-r');
  const lc = q('il-c');
  const lh = q('il-h');
  const mark = q('il-mark');
  if (!intro || !lockup || !target || !bg || !tag || !count || !lr || !lc || !lh || !mark) {
    finish();
    return Promise.resolve();
  }
  try { sessionStorage.setItem('arkan-intro', '1'); } catch {}

  const reads = Array.from(document.querySelectorAll<HTMLElement>('#intro-reads li'));
  const cx = intro.querySelectorAll('.intro__cx');
  const trace = Array.from(intro.querySelectorAll<SVGPathElement>('.intro__trace-p'));
  const markFill = mark.querySelector('.intro__fill');
  const letters = Array.from(lockup.querySelectorAll<HTMLElement>('.intro__piece--l .intro__fill'));
  const arabic = Array.from(lockup.querySelectorAll<HTMLElement>('.intro__piece--a .intro__fill'));

  // Outlines start undrawn.
  trace.forEach((p) => {
    const len = p.getTotalLength();
    p.style.strokeDasharray = String(len);
    p.style.strokeDashoffset = String(len);
  });

  return new Promise((resolve) => {
    let done = false;
    const end = () => {
      if (done) return;
      done = true;
      tl.kill();
      finish();
      resolve();
    };

    const tl = gsap.timeline({ onComplete: end });
    const num = { v: 0 };
    // Dev only: ?introhold parks the timeline so frames can be inspected (window.__introTl.seek(t, false)).
    if (import.meta.env.DEV) {
      (window as unknown as { __introTl: gsap.core.Timeline }).__introTl = tl;
      if (location.search.includes('introhold')) tl.pause(0);
    }

    // 0.0: crosshairs
    tl.to(cx, { opacity: 1, duration: 0.25, stagger: 0.03 }, 0)
      // 0.2: the fault. Two flickers, then it holds.
      .set(lr, { opacity: 1 }, 0.2).set(tag, { opacity: 1 }, 0.2)
      .set(lr, { opacity: 0.15 }, 0.28).set(lr, { opacity: 1 }, 0.33)
      .set(lr, { opacity: 0.25 }, 0.4).set(lr, { opacity: 1 }, 0.44)
      // 0.45: commissioning
      .to(count, { opacity: 1, duration: 0.15 }, 0.45)
      .to(num, {
        v: 100,
        duration: 0.85,
        ease: 'power3.out',
        onUpdate: () => { count.textContent = String(Math.round(num.v)).padStart(3, '0'); },
      }, 0.45);
    reads.forEach((li, i) => {
      // The previous readout steps aside on phones (CSS shows one at a time).
      tl.add(() => reads.forEach((r, n) => r.classList.toggle('is-cur', n === i)), 0.45 + i * 0.27);
      tl.add(scramble(li, li.dataset.t ?? '', 0.26), 0.45 + i * 0.27);
    });

    // 1.25: the line goes live
    tl.add(() => { tag.textContent = 'LINE 01 — RUNNING'; tag.classList.add('is-live'); }, 1.25)
      .to(lr, { opacity: 0, duration: 0.3 }, 1.3)
      .to(lc, { scaleX: 1, duration: 0.5, ease: 'power2.inOut' }, 1.25)
      .fromTo(lh, { left: '0%', opacity: 0 }, { left: '100%', opacity: 1, duration: 0.5, ease: 'power2.inOut' }, 1.25)
      .to(lh, { opacity: 0, duration: 0.15 }, 1.62)

      // 1.45: the logo. The mark is outlined first, then the real colours wash in.
      .to(trace, { strokeDashoffset: 0, duration: 0.4, ease: 'power2.inOut', stagger: 0.05 }, 1.45)
      .to(markFill, { opacity: 1, duration: 0.3, ease: 'power1.out' }, 1.72)
      .to(trace, { opacity: 0, duration: 0.3 }, 1.86)
      .to(letters, { yPercent: 0, duration: 0.45, ease: 'expo.out', stagger: 0.04 }, 1.7)
      .to(arabic, { yPercent: 0, duration: 0.45, ease: 'expo.out', stagger: 0.05 }, 1.74)
      // Readouts and the line leave; the line drops away.
      .to(['#intro-reads', count, tag], { opacity: 0, duration: 0.25 }, 1.5)
      .to('#intro-line', { y: '28vh', opacity: 0, duration: 0.45, ease: 'power2.in' }, 1.62)
      .to('.intro__cx, .intro__skip', { opacity: 0, duration: 0.25 }, 1.9)

      // 1.95: handoff. The logo lands on the header while the overlay lifts off the hero.
      .add(() => {
        Flip.fit(lockup, target, { duration: 0.6, ease: 'expo.inOut', scale: true });
      }, 1.95)
      .to(bg, { opacity: 0, duration: 0.5, ease: 'power1.inOut' }, 2.0)
      .set({}, {}, 2.6);

    // The wordmarks wait below their masks.
    gsap.set([...letters, ...arabic], { yPercent: 105 });

    intro.addEventListener('click', end, { once: true });
    addEventListener('keydown', end, { once: true });
  });
}
