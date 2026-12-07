import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';

/**
 * "Line goes live", about 8 s (skippable with a click or any key):
 *   0.0  corner crosshairs
 *   0.7  crimson line stutters on        "LINE 01 — STOPPED"
 *   1.6  readouts scramble in; counter climbs 000 -> 034 -> 067 -> 100
 *   3.8  line turns cyan, left to right  "LINE 01 — RUNNING"
 *   4.9  flame mark traced, then filled; wordmarks rise letter by letter; hold
 *   7.1  the logo flies into the header; the overlay fades off the hero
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

    // 0.0: the frame. Crosshairs settle in one corner at a time.
    tl.to(cx, { opacity: 1, duration: 0.5, stagger: 0.12 }, 0)
      .to('.intro__ticker', { opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.3)
      // 0.7: the fault. The crimson line stutters, catches, drops, then holds.
      .set(tag, { opacity: 1 }, 0.7)
      .set(lr, { opacity: 1 }, 0.7).set(lr, { opacity: 0.1 }, 0.82).set(lr, { opacity: 1 }, 0.9)
      .set(lr, { opacity: 0.2 }, 1.05).set(lr, { opacity: 0.85 }, 1.12).set(lr, { opacity: 0.05 }, 1.3)
      .set(lr, { opacity: 1 }, 1.45)
      // 1.6: commissioning. The counter climbs in stages, stalling as each check runs.
      .to(count, { opacity: 1, duration: 0.4 }, 1.6);
    const steps: [number, number, number][] = [[1.6, 34, 0.55], [2.35, 67, 0.55], [3.1, 100, 0.5]];
    steps.forEach(([at, v, d]) => {
      tl.to(num, {
        v, duration: d, ease: 'expo.out',
        onUpdate: () => { count.textContent = String(Math.round(num.v)).padStart(3, '0'); },
      }, at);
    });
    reads.forEach((li, i) => {
      const at = 1.6 + i * 0.75;
      // The previous readout steps aside on phones (CSS shows one at a time).
      tl.add(() => reads.forEach((r, n) => r.classList.toggle('is-cur', n === i)), at);
      tl.add(scramble(li, li.dataset.t ?? '', 0.6), at);
    });

    // 3.8: the line goes live, slowly, left to right.
    tl.add(() => { tag.textContent = 'LINE 01 — RUNNING'; tag.classList.add('is-live'); }, 3.8)
      .to(lc, { scaleX: 1, duration: 1.1, ease: 'power4.inOut' }, 3.8)
      .fromTo(lh, { left: '0%', opacity: 0 }, { left: '100%', opacity: 1, duration: 1.1, ease: 'power4.inOut' }, 3.8)
      .to(lr, { opacity: 0, duration: 0.6 }, 4.1)
      .to(lh, { opacity: 0, duration: 0.3 }, 4.85)
      .to(['#intro-reads', count, tag], { opacity: 0, duration: 0.5 }, 4.7)
      .to('#intro-line', { y: '28vh', opacity: 0, duration: 0.8, ease: 'power2.in' }, 5.0)

      // 4.9: the logo. The mark is outlined stroke by stroke, then its colours wash in.
      .to(trace, { strokeDashoffset: 0, duration: 0.9, ease: 'power3.inOut', stagger: 0.15 }, 4.9)
      .to(markFill, { opacity: 1, duration: 0.6, ease: 'power1.out' }, 5.65)
      .to(trace, { opacity: 0, duration: 0.5 }, 6.0)
      .to(letters, { yPercent: 0, duration: 0.8, ease: 'expo.out', stagger: 0.08 }, 5.7)
      .to(arabic, { yPercent: 0, duration: 0.8, ease: 'expo.out', stagger: 0.1 }, 5.8)
      // A short hold so the full logo registers, with a slow breath.
      .fromTo(lockup, { scale: 1 }, { scale: 1.03, duration: 1.2, ease: 'sine.inOut' }, 5.9)
      .to('.intro__cx, .intro__skip, .intro__ticker', { opacity: 0, duration: 0.4 }, 6.9)

      // 7.1: handoff. The logo lands on the header while the overlay lifts off the hero.
      .add(() => {
        Flip.fit(lockup, target, { duration: 0.9, ease: 'expo.inOut', scale: true });
      }, 7.1)
      .to(bg, { opacity: 0, duration: 0.8, ease: 'power1.inOut' }, 7.2)
      .set({}, {}, 8.0);

    // The wordmarks wait below their masks.
    gsap.set([...letters, ...arabic], { yPercent: 105 });

    intro.addEventListener('click', end, { once: true });
    addEventListener('keydown', end, { once: true });
  });
}
