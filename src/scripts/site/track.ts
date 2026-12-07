import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Fuse scroll tracker (see Track.astro). One small canvas on the left edge.
 * The spark glows and pulses when still; it throws particles only while the page
 * scrolls, more for faster scrolls. Tone-aware: additive glow on night sections,
 * deeper colours without the glow-blend on day sections.
 * Returns light(strike): call it when the intro hands off (strike: sputter alight),
 * or at once without an intro (strike false: it just fades in).
 */
type P = { x: number; y: number; px: number; py: number; vx: number; vy: number; life: number; max: number };

const X = 28;           // fuse x, px
const TOP = 0.14;       // fuse runs from 14% to 92% of the viewport height
const BOT = 0.92;

export function initTrack(scrollTo: (el: HTMLElement) => void): { light: (strike: boolean) => void } | null {
  const nav = document.getElementById('tr');
  const fx = document.getElementById('tr-fx') as HTMLCanvasElement | null;
  const label = document.getElementById('tr-label');
  const ctx = fx?.getContext('2d');
  if (!nav || !fx || !label || !ctx || matchMedia('(max-width: 860px)').matches) return null;

  const calm = document.documentElement.classList.contains('motion-off');
  const ticks = Array.from(nav.querySelectorAll<HTMLAnchorElement>('.tr__tick'));
  const secs = ticks.map((t) => document.getElementById(t.dataset.sec ?? ''));
  const parts: P[] = [];
  let W = 64, H = 0, dpr = 1, y0 = 0, y1 = 0;
  let starts: number[] = [];
  let lit = 0;            // 0..1, fades the fuse in when the intro lights it
  let spark = 0;          // spark on/off (the strike sputter toggles it)
  let lastY = scrollY;
  let vel = 0;
  let flared = false;
  let cur = -1;
  let tone: 'day' | 'night' = 'night';
  let moveT = 0;

  const max = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const prog = () => Math.min(1, Math.max(0, scrollY / max()));

  const layout = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    H = innerHeight;
    fx.width = W * dpr;
    fx.height = H * dpr;
    y0 = H * TOP;
    y1 = H * BOT;
    const m = max();
    starts = secs.map((s) => (s ? Math.max(0, s.getBoundingClientRect().top + scrollY) : 0));
    ticks.forEach((t, i) => t.style.setProperty('--y', `${y0 + Math.min(1, starts[i] / m) * (y1 - y0)}px`));
  };

  const emit = (n: number, x: number, y: number, power = 1) => {
    for (let i = 0; i < n; i++) {
      const a = Math.PI + (Math.random() - 0.5) * 2.4; // sprays into the page (vx is made positive below)
      const v = (1 + Math.random() * 3.5) * power;
      const max = 0.3 + Math.random() * 0.5;
      parts.push({ x, y, px: x, py: y, vx: Math.abs(Math.cos(a)) * v, vy: Math.sin(a) * v - 1, life: max, max });
    }
  };

  const toneAt = (y: number) => {
    const el = document.elementFromPoint(innerWidth / 2, y) as HTMLElement | null;
    const t = el?.closest<HTMLElement>('[data-tone]')?.dataset.tone;
    return t === 'day' ? 'day' : 'night';
  };

  const draw = (_t: number, dt: number) => {
    const s = Math.min(dt / 1000, 0.05);
    const y = scrollY;
    vel = vel * 0.8 + Math.abs(y - lastY) * 0.2;
    lastY = y;
    const p = prog();
    const sy = y0 + p * (y1 - y0);

    // Section + tone, cheap: only when the spark has moved.
    if (vel > 0.05 || cur < 0) {
      const probe = y + innerHeight * 0.4;
      let c = 0;
      starts.forEach((st, i) => { if (probe >= st) c = i; });
      if (c !== cur) {
        cur = c;
        ticks.forEach((t, i) => t.classList.toggle('is-cur', i === c));
        label.textContent = ticks[c]?.dataset.label ?? '';
      }
      const tn = toneAt(sy);
      if (tn !== tone) { tone = tn; nav.dataset.tone = tn; }
      label.style.setProperty('--y', `${sy}px`);
    }
    if (vel > 0.5) { moveT = 1.2; nav.classList.add('is-moving'); }
    else if (moveT > 0 && (moveT -= s) <= 0) nav.classList.remove('is-moving');

    // Flare at the bottom, once per arrival.
    if (p >= 0.995 && !flared && lit > 0.9) { flared = true; emit(calm ? 0 : 40, X, sy, 1.6); }
    if (p < 0.97) flared = false;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (lit <= 0.001) return;
    const day = tone === 'day';
    ctx.globalAlpha = lit;
    ctx.lineWidth = 2;
    ctx.lineCap = 'butt';
    ctx.globalCompositeOperation = 'source-over';

    // Unlit fuse below the spark.
    ctx.strokeStyle = day ? 'rgba(206, 10, 38, 0.7)' : 'rgba(206, 10, 38, 0.55)';
    ctx.shadowColor = day ? 'transparent' : 'rgba(206, 10, 38, 0.6)';
    ctx.shadowBlur = day ? 0 : 8;
    ctx.beginPath(); ctx.moveTo(X, sy); ctx.lineTo(X, y1); ctx.stroke();

    // Burnt fuse above it: char, warming to ember near the spark.
    if (sy - y0 > 1) {
      const g = ctx.createLinearGradient(0, y0, 0, sy);
      const hot = Math.max(0, 1 - 120 / (sy - y0));
      g.addColorStop(0, day ? 'rgba(30, 24, 24, 0.55)' : 'rgba(70, 52, 50, 0.5)');
      g.addColorStop(hot, day ? 'rgba(50, 30, 24, 0.65)' : 'rgba(90, 50, 40, 0.6)');
      g.addColorStop(1, day ? 'rgba(220, 80, 20, 1)' : 'rgba(255, 170, 90, 1)');
      ctx.strokeStyle = g;
      ctx.shadowColor = day ? 'transparent' : 'rgba(255, 110, 40, 0.7)';
      ctx.shadowBlur = day ? 0 : 10;
      ctx.beginPath(); ctx.moveTo(X, y0); ctx.lineTo(X, sy); ctx.stroke();
    }
    ctx.shadowBlur = 0;

    // The spark: pulses when still; throws particles while scrolling.
    if (spark) {
      const pulse = calm ? 1 : 0.85 + Math.sin(performance.now() / 260) * 0.15;
      const r = (10 + Math.min(10, vel * 0.6)) * pulse * (0.9 + Math.random() * 0.2);
      ctx.globalCompositeOperation = day ? 'source-over' : 'lighter';
      const rg = ctx.createRadialGradient(X, sy, 0, X, sy, r);
      if (day) {
        rg.addColorStop(0, 'rgba(255, 200, 120, 1)');
        rg.addColorStop(0.3, 'rgba(230, 90, 20, 0.85)');
        rg.addColorStop(1, 'rgba(206, 10, 38, 0)');
      } else {
        rg.addColorStop(0, 'rgba(255, 255, 240, 1)');
        rg.addColorStop(0.25, 'rgba(255, 210, 140, 0.9)');
        rg.addColorStop(1, 'rgba(255, 90, 20, 0)');
      }
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(X, sy, r, 0, Math.PI * 2); ctx.fill();
      if (!calm && vel > 0.4) {
        const rate = Math.min(6, vel * 0.25);
        emit(Math.floor(rate) + (Math.random() < rate % 1 ? 1 : 0), X, sy);
      }
    }

    // Particles.
    ctx.globalCompositeOperation = day ? 'source-over' : 'lighter';
    ctx.lineCap = 'round';
    for (let i = parts.length - 1; i >= 0; i--) {
      const q = parts[i];
      q.life -= s;
      if (q.life <= 0) { parts.splice(i, 1); continue; }
      q.px = q.x; q.py = q.y;
      q.vy += 12 * s;
      q.vx *= 0.97;
      q.x += q.vx * s * 60;
      q.y += q.vy * s * 60;
      const k = q.life / q.max;
      ctx.strokeStyle = day
        ? `rgba(${Math.round(200 + 40 * k)}, ${Math.round(60 + 60 * k)}, 20, ${k})`
        : k > 0.6 ? `rgba(255, 245, 220, ${k})` : `rgba(255, ${Math.round(120 + 120 * k)}, 50, ${k})`;
      ctx.lineWidth = 0.8 + k;
      ctx.beginPath(); ctx.moveTo(q.px, q.py); ctx.lineTo(q.x, q.y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  };

  layout();
  addEventListener('resize', layout);
  ScrollTrigger.addEventListener('refresh', layout);

  ticks.forEach((t, i) => t.addEventListener('click', (e) => {
    const s = secs[i];
    if (!s) return;
    e.preventDefault();
    e.stopPropagation();
    scrollTo(s);
  }));

  const light = (strike: boolean) => {
    nav.classList.add('is-lit');
    gsap.ticker.add(draw);
    const o = { v: 0 };
    gsap.to(o, { v: 1, duration: 0.5, onUpdate: () => { lit = o.v; } });
    if (calm || !strike) { spark = 1; return; }
    // The strike: a short sputter, then it holds.
    const sy = () => y0 + prog() * (y1 - y0);
    [[0, 1], [0.08, 0], [0.16, 1], [0.24, 0], [0.34, 1]].forEach(([t, on]) => {
      gsap.delayedCall(t, () => { spark = on; if (on) emit(10, X, sy(), 1.2); });
    });
  };

  return { light };
}
