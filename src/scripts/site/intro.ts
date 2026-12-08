import { T, hasArabic } from './i18n';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';

/**
 * "Lit fuse", about 8 s (skippable with a click or any key):
 *   0.0  frame: corner crosshairs, ticker
 *   0.6  the fuse is struck: the spark sputters at the left edge  "LINE 01 — STOPPED"
 *   1.2  the burn: the spark runs the line; the camera pushes in;
 *        the counter follows the spark; the boot log ticks off a line per eighth;
 *        LINE 01 … READY blinks just before ignition
 *   5.4  ignition: white flash, shake, zoom punch
 *   5.4  the logo is already lit inside the flash; wordmarks rise; cyan line
 *        sweeps out from the logo                               "LINE 01 — RUNNING"
 *   7.2  the logo flies into the header; the overlay fades off the hero
 * Resolves when the page is clear to interact with.
 */
const GLYPHS = '01#/<>_|=+';
const T_LIT = 0.6;
const T_BURN = 1.2;
const T_IGNITE = 5.4;
const T_HANDOFF = 7.2;
const T_END = 8.0;

function scramble(el: HTMLElement, text: string, dur: number) {
  if (hasArabic(text)) { el.textContent = text; return gsap.to({}, { duration: dur }); }
  const o = { p: 0 };
  return gsap.to(o, {
    p: 1,
    duration: dur,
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

type Spark = { x: number; y: number; px: number; py: number; vx: number; vy: number; life: number; max: number };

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
  const lc = q('il-c');
  const mark = q('il-mark');
  const flash = q('intro-flash');
  const line = q('intro-line');
  const fx = q<HTMLCanvasElement>('intro-fx');
  const stage = intro?.querySelector<HTMLElement>('.intro__stage');
  const ctx = fx?.getContext('2d');
  if (!intro || !lockup || !target || !bg || !tag || !count || !lc || !mark || !flash || !line || !fx || !stage || !ctx) {
    finish();
    return Promise.resolve();
  }
  try { sessionStorage.setItem('arkan-intro', '1'); } catch {}

  const phone = matchMedia('(max-width: 860px)').matches;
  const reads = Array.from(document.querySelectorAll<HTMLElement>('#intro-reads li'));
  const cx = intro.querySelectorAll('.intro__cx');
  const trace = Array.from(intro.querySelectorAll<SVGPathElement>('.intro__trace-p'));
  const markFill = mark.querySelector('.intro__fill');
  const letters = Array.from(lockup.querySelectorAll<HTMLElement>('.intro__piece--l .intro__fill'));
  const arabic = Array.from(lockup.querySelectorAll<HTMLElement>('.intro__piece--a .intro__fill'));

  // Boot log: line i types in as the spark reaches i/8 and ticks off just before (i+1)/8.
  // The last line (READY) lands early enough to blink before ignition.
  const N = reads.length;
  const shown = reads.map(() => false);
  const ok = reads.map(() => false);
  const okAt = (i: number) => (i === N - 1 ? 0.9 : (i + 1) / N - 0.03);

  // ---- The fuse (canvas) ----
  const fuse = { p: 0, a: 0, spark: 0 };
  const sparks: Spark[] = [];
  const RATE = phone ? 1.8 : 3; // particles per frame while the spark is lit
  let W = 0, H = 0, dpr = 1;
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = stage.clientWidth;
    H = stage.clientHeight;
    fx.width = Math.round(W * dpr);
    fx.height = Math.round(H * dpr);
  };
  size();
  addEventListener('resize', size);
  const lineY = () => H * (phone ? 0.42 : 0.5);
  const sparkX = () => fuse.p * W;

  const emit = (n: number, x: number, y: number) => {
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.6;
      const v = 1.5 + Math.random() * 4.5;
      const max = 0.35 + Math.random() * 0.6;
      sparks.push({ x, y, px: x, py: y, vx: Math.cos(a) * v - 1.2, vy: Math.sin(a) * v, life: max, max });
    }
  };

  const draw = (_t: number, dt: number) => {
    const s = Math.min(dt / 1000, 0.05);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (fuse.a <= 0.001) return;
    const y = lineY();
    const x = sparkX();
    ctx.globalAlpha = fuse.a;

    // Unlit fuse ahead of the spark.
    ctx.globalCompositeOperation = 'source-over';
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(206, 10, 38, 0.55)';
    ctx.shadowColor = 'rgba(206, 10, 38, 0.6)';
    ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(W, y); ctx.stroke();

    // Burnt fuse behind it: char, warming to ember near the spark.
    if (x > 1) {
      const g = ctx.createLinearGradient(0, 0, x, 0);
      const hot = Math.max(0, 1 - 220 / x);
      g.addColorStop(0, 'rgba(70, 52, 50, 0.45)');
      g.addColorStop(hot, 'rgba(90, 50, 40, 0.55)');
      g.addColorStop(Math.min(1, hot + (1 - hot) * 0.6), 'rgba(255, 110, 40, 0.85)');
      g.addColorStop(1, 'rgba(255, 210, 150, 1)');
      ctx.strokeStyle = g;
      ctx.shadowColor = 'rgba(255, 110, 40, 0.7)';
      ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(x, y); ctx.stroke();
    }
    ctx.shadowBlur = 0;

    // The spark: white-hot head with a flickering orange bloom; it throws particles.
    if (fuse.spark > 0) {
      ctx.globalCompositeOperation = 'lighter';
      const r = (phone ? 26 : 38) * (0.75 + Math.random() * 0.5);
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, 'rgba(255, 255, 240, 1)');
      rg.addColorStop(0.18, 'rgba(255, 220, 150, 0.9)');
      rg.addColorStop(0.45, 'rgba(255, 120, 40, 0.35)');
      rg.addColorStop(1, 'rgba(255, 80, 20, 0)');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      const n = Math.floor(RATE) + (Math.random() < RATE % 1 ? 1 : 0);
      emit(n, x, y);
    }

    // Particles: short streaks that fall and cool.
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.life -= s;
      if (p.life <= 0) { sparks.splice(i, 1); continue; }
      p.px = p.x; p.py = p.y;
      p.vy += 14 * s;
      p.vx *= 0.985;
      p.x += p.vx * s * 60;
      p.y += p.vy * s * 60;
      const k = p.life / p.max;
      ctx.strokeStyle = k > 0.6 ? `rgba(255, 245, 220, ${k})` : `rgba(255, ${Math.round(120 + 120 * k)}, 50, ${k})`;
      ctx.lineWidth = 1 + k;
      ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  };

  // Text follows the spark.
  const follow = () => {
    count.textContent = String(Math.round(fuse.p * 100)).padStart(3, '0');
    reads.forEach((li, i) => {
      if (!shown[i] && fuse.p >= i / N) {
        shown[i] = true;
        li.classList.add('is-on');
        scramble(li, li.dataset.p ?? '', 0.3);
      }
      if (shown[i] && !ok[i] && fuse.p >= okAt(i)) {
        ok[i] = true;
        reads.forEach((r) => r.classList.remove('is-last'));
        li.classList.add('is-ok', 'is-last');
        scramble(li, li.dataset.t ?? '', i === N - 1 ? 0.12 : 0.3);
      }
    });
  };

  // Outlines start fully drawn but hidden: they glow around the lit mark after ignition.
  gsap.set(trace, { opacity: 0 });

  return new Promise((resolve) => {
    let done = false;
    const end = () => {
      if (done) return;
      done = true;
      tl.kill();
      gsap.ticker.remove(draw);
      removeEventListener('resize', size);
      sparks.length = 0;
      finish();
      resolve();
    };
    gsap.ticker.add(draw);

    const tl = gsap.timeline({ onComplete: end });
    // Dev only: ?introhold parks the timeline so frames can be inspected (window.__introTl.seek(t, false)).
    if (import.meta.env.DEV) {
      (window as unknown as { __introTl: gsap.core.Timeline; __gsap: typeof gsap }).__introTl = tl;
      (window as unknown as { __gsap: typeof gsap }).__gsap = gsap;
      if (location.search.includes('introhold')) tl.pause(0);
    }

    // 0.0: the frame
    tl.to(cx, { opacity: 1, duration: 0.5, stagger: 0.12 }, 0)
      .to('.intro__ticker', { opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.3)

      // 0.6: the fuse is struck. The spark sputters at the edge, then catches.
      .set(tag, { opacity: 1 }, T_LIT)
      .to(fuse, { a: 1, duration: 0.3 }, T_LIT);
    const strike = [[0, 1], [0.08, 0], [0.16, 1], [0.24, 0], [0.34, 1], [0.4, 0], [0.48, 1]] as const;
    strike.forEach(([t, on]) => {
      tl.add(() => { fuse.spark = on; if (on) emit(phone ? 8 : 14, 0, lineY()); }, T_LIT + t);
    });

    // 1.2: the burn. Counter and readouts follow the spark; the camera creeps in.
    tl.add(() => { tag.textContent = T('LINE 01 — STARTING'); }, T_BURN)
      .to(count, { opacity: 1, duration: 0.4 }, T_BURN)
      .to(fuse, { p: 1, duration: T_IGNITE - T_BURN, ease: 'power1.in', onUpdate: follow }, T_BURN)
      .to(stage, { scale: phone ? 1.03 : 1.06, duration: T_IGNITE - T_BURN, ease: 'sine.in' }, T_BURN)

      // READY blinks cyan twice: it is what sets off the ignition.
      .add(() => reads[N - 1]?.classList.add('is-ready'), T_IGNITE - 0.2)
      .add(() => reads[N - 1]?.classList.remove('is-ready'), T_IGNITE - 0.14)
      .add(() => reads[N - 1]?.classList.add('is-ready'), T_IGNITE - 0.08)

      // 5.4: ignition. Flash, shake, punch.
      .add(() => { fuse.spark = 0; }, T_IGNITE)
      .set(flash, { opacity: 1 }, T_IGNITE)
      .to(flash, { opacity: 0, duration: 0.6, ease: 'power2.out' }, T_IGNITE + 0.05)
      .set(fuse, { a: 0 }, T_IGNITE)
      .set(['#intro-reads', count, tag], { opacity: 0 }, T_IGNITE)
      .set(stage, { scale: phone ? 1.08 : 1.14 }, T_IGNITE)
      .to(stage, { scale: 1, duration: 0.9, ease: 'expo.out' }, T_IGNITE + 0.02)
      .to(stage, {
        keyframes: [
          { x: -9, y: 5 }, { x: 8, y: -6 }, { x: -6, y: -4 }, { x: 5, y: 6 }, { x: -3, y: 2 }, { x: 0, y: 0 },
        ],
        duration: 0.28,
        ease: 'none',
      }, T_IGNITE)

      // The logo is already lit inside the flash; its outline glows and fades.
      .set(markFill, { opacity: 1 }, T_IGNITE)
      .fromTo(mark, { filter: 'brightness(2.6)' }, { filter: 'brightness(1)', duration: 0.9, ease: 'power2.out' }, T_IGNITE)
      .set(trace, { opacity: 1 }, T_IGNITE)
      .to(trace, { opacity: 0, duration: 1.1, ease: 'power1.in' }, T_IGNITE + 0.2)
      .to(letters, { yPercent: 0, duration: 0.6, ease: 'expo.out', stagger: 0.05 }, T_IGNITE + 0.15)
      .to(arabic, { yPercent: 0, duration: 0.6, ease: 'expo.out', stagger: 0.06 }, T_IGNITE + 0.2)

      // The cyan line sweeps out from under the logo; "RUNNING".
      .add(() => {
        const r = lockup.getBoundingClientRect();
        const below = r.bottom + 28;
        line.style.top = `${below}px`;
        tag.style.top = `${below + 18}px`;
        tag.textContent = T('LINE 01 — RUNNING');
        tag.classList.add('is-live');
      }, T_IGNITE + 0.3)
      .to(lc, { scaleX: 1, duration: 1, ease: 'power4.out' }, T_IGNITE + 0.3)
      .to(tag, { opacity: 1, duration: 0.4 }, T_IGNITE + 0.5)

      // Hold, with a slow breath.
      .fromTo(lockup, { scale: 1 }, { scale: 1.03, duration: 1.3, ease: 'sine.inOut' }, T_IGNITE + 0.5)
      .to(['.intro__cx', '.intro__skip', '.intro__ticker', tag, line], { opacity: 0, duration: 0.4 }, T_HANDOFF - 0.3)

      // 7.2: handoff. The logo lands on the header while the overlay lifts off the hero.
      .add(() => {
        Flip.fit(lockup, target, { duration: 0.8, ease: 'expo.inOut', scale: true });
      }, T_HANDOFF)
      .to(bg, { opacity: 0, duration: 0.7, ease: 'power1.inOut' }, T_HANDOFF + 0.1)
      .set({}, {}, T_END);

    // The wordmarks wait below their masks.
    gsap.set([...letters, ...arabic], { yPercent: 105 });

    intro.addEventListener('click', end, { once: true });
    addEventListener('keydown', end, { once: true });
  });
}
