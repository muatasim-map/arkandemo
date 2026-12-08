/* =========================================================================
   Divisions film. One pinned canvas, five stops. Scroll drives a single
   value `u` along a timeline of units:

     [wipe in]  a light sweep crosses from the last stop's frame to this one
     [blueprint] the cyan wireframe lingers: a slow drift and push-in
     [clip]     the blueprint becomes the real plant (frames scrubbed)
     [hold]     the real frame holds with a slow push while the copy reads

   Frames come from tools/film.py (src/data/film.json holds the ranges).
   They load in passes, nearest-loaded frame stands in, so it never blanks.
   ========================================================================= */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import film from '../../data/film.json';
import { lenis } from './main';

const WIPE = 0.5;
/** Scroll spent in the wireframe before it turns real. */
const BLUE = 1.1;
/** Share of a clip's frames that are still blueprint. */
const BLUE_SHARE = 0.3;
const CLIP = 1;
const HOLD = 0.9;
/** Copy arrives once the change is mostly done. */
const COPY_AT = 0.7;
/** Screen heights of scroll per timeline unit. */
const PACE = 0.85;

interface Seg { i: number; wipe: number; clip: number; go: number; hold: number; end: number; first: number; last: number }

export function initFilm() {
  const wrap = document.getElementById('film');
  const stage = document.getElementById('fm-stage');
  const canvas = document.getElementById('fm-canvas') as HTMLCanvasElement | null;
  if (!wrap || !stage || !canvas) return;
  if (document.documentElement.classList.contains('motion-off')) return; // stills stand in

  const ctx = canvas.getContext('2d')!;
  const narrow = matchMedia('(max-width: 860px)').matches;
  const set = narrow ? 'm' : 'd';
  const N = film[set];
  const frames: (HTMLImageElement | null)[] = new Array(N).fill(null);
  const src = (i: number) => `/divisions/film/${set}/f${String(i + 1).padStart(3, '0')}.webp`;

  /* ---- Timeline --------------------------------------------------------- */
  const segs: Seg[] = [];
  let t = 0;
  film.stops.forEach((s, i) => {
    const [first, len] = s[set] as [number, number];
    const wipe = t;
    const clip = wipe + (i ? WIPE : 0);
    const go = clip + BLUE;
    const hold = go + CLIP;
    t = hold + HOLD;
    segs.push({ i, wipe, clip, go, hold, end: t, first, last: first + len - 1 });
  });
  const TOTAL = t;

  /* ---- Loading ---------------------------------------------------------- */
  const order: number[] = [];
  const seen = new Set<number>();
  const push = (i: number) => { if (i >= 0 && i < N && !seen.has(i)) { seen.add(i); order.push(i); } };
  segs.forEach((s) => { push(s.first); push(s.last); });
  for (let i = 0; i < N; i += 4) push(i);
  for (let i = 0; i < N; i++) push(i);
  let next = 0;
  const pump = () => {
    if (next >= order.length) return;
    const i = order[next++];
    const img = new Image();
    img.decoding = 'async';
    img.src = src(i);
    img.decode().then(() => { frames[i] = img; render(); }).catch(() => {}).finally(pump);
  };
  let started = false;
  const begin = () => { if (started) return; started = true; for (let k = 0; k < 6; k++) pump(); };
  new IntersectionObserver((es, io) => {
    if (es.some((e) => e.isIntersecting)) { begin(); io.disconnect(); }
  }, { rootMargin: '200% 0px' }).observe(wrap);

  /** Nearest loaded frame inside the same stop, so a gap never shows another place. */
  const pick = (i: number, s: Seg) => {
    for (let d = 0; d <= s.last - s.first; d++) {
      if (i - d >= s.first && frames[i - d]) return frames[i - d];
      if (i + d <= s.last && frames[i + d]) return frames[i + d];
    }
    return null;
  };

  /* ---- Drawing ---------------------------------------------------------- */
  let w = 0, h = 0;
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = stage.clientWidth;
    h = stage.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    render();
  };
  const fx = narrow ? 0.5 : 0.6;
  const draw = (img: HTMLImageElement | null, zoom = 1) => {
    if (!img) return;
    if (narrow) {
      // Phones: the square frame spans the width in the top of the stage, the copy sits below it.
      const side = w * zoom;
      const top = Math.max(56, h * 0.07);
      ctx.drawImage(img, (w - side) / 2, top - (side - w) / 2, side, side);
      return;
    }
    const s = Math.max(w / img.naturalWidth, h / img.naturalHeight) * zoom;
    const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    ctx.drawImage(img, (w - dw) * fx, (h - dh) * 0.5, dw, dh);
  };
  const PUSH = 0.06;
  const ease = gsap.parseEase('power2.inOut');

  /** The light sweep: a warm band with a hot core, added on top. */
  const sweep = (x: number, a: number) => {
    const band = Math.max(80, w * 0.09);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(x - band, 0, x + band * 0.4, 0);
    g.addColorStop(0, 'rgba(255,170,70,0)');
    g.addColorStop(0.72, `rgba(255,185,95,${0.35 * a})`);
    g.addColorStop(0.9, `rgba(255,236,200,${0.9 * a})`);
    g.addColorStop(1, 'rgba(255,236,200,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - band, 0, band * 1.4, h);
    ctx.restore();
  };

  const state = { u: 0 };
  let active = -2;
  let cur = -1;
  function render() {
    const u = Math.max(0, Math.min(TOTAL, state.u));
    let s = segs[segs.length - 1];
    for (const x of segs) if (u < x.end) { s = x; break; }
    ctx.fillStyle = '#050a12';
    ctx.fillRect(0, 0, w, h);

    if (u < s.clip && s.i > 0) {
      // Wipe from the previous stop's held frame into this stop's blueprint.
      const prev = segs[s.i - 1];
      const k = ease((u - s.wipe) / (s.clip - s.wipe));
      draw(pick(prev.last, prev), 1 + PUSH);
      const x = k * (w + w * 0.1);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, x, h);
      ctx.clip();
      draw(pick(s.first, s));
      ctx.restore();
      sweep(x, Math.sin(Math.PI * k));
    } else if (u < s.go) {
      // Blueprint: drift through the wireframe-only frames while the camera pushes in.
      const k = (u - s.clip) / BLUE;
      draw(pick(Math.round(s.first + k * BLUE_SHARE * (s.last - s.first)), s), 1 + PUSH * 0.6 * k);
    } else if (u < s.hold) {
      const k = (u - s.go) / CLIP;
      const f = BLUE_SHARE + (1 - BLUE_SHARE) * k;
      draw(pick(Math.round(s.first + f * (s.last - s.first)), s), 1 + PUSH * 0.6 * (1 - k));
    } else {
      const k = (u - s.hold) / HOLD;
      draw(pick(s.last, s), 1 + PUSH * k);
    }

    // Copy and rail
    const copy = u >= s.go + COPY_AT * CLIP ? s.i : -1;
    if (copy !== active) {
      active = copy;
      stops.forEach((el, n) => {
        el.classList.toggle('is-on', n === copy);
        el.toggleAttribute('inert', n !== copy);
      });
      wrap!.classList.toggle('has-copy', copy >= 0);
    }
    if (s.i !== cur) {
      cur = s.i;
      rail.forEach((b, n) => b.classList.toggle('is-on', n === s.i));
    }
  }

  const stops = Array.from(wrap.querySelectorAll<HTMLElement>('.fm__stop'));
  const rail = Array.from(wrap.querySelectorAll<HTMLButtonElement>('.fm__rail button'));
  stops.forEach((el) => el.setAttribute('inert', ''));
  // Anywhere on the film opens the division on screen (the cursor reads "Explore").
  stage.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a, button')) return;
    stops.find((el) => !el.hasAttribute('inert'))?.querySelector<HTMLAnchorElement>('.fm__link')?.click();
  });
  addEventListener('resize', resize);
  resize();

  /* ---- Scroll ----------------------------------------------------------- */
  const st = ScrollTrigger.create({
    trigger: stage,
    start: 'top top',
    end: () => '+=' + Math.round(innerHeight * TOTAL * PACE),
    pin: true,
    anticipatePin: 1,
    onUpdate: (self) => {
      gsap.to(state, { u: self.progress * TOTAL, duration: 0.45, ease: 'power2.out', overwrite: true, onUpdate: render });
    },
  });

  // The rail jumps to each stop's hold, where its copy is fully in.
  rail.forEach((b, n) => b.addEventListener('click', () => {
    const y = st.start + ((segs[n].hold + 0.05) / TOTAL) * (st.end - st.start);
    if (lenis) lenis.scrollTo(y, { duration: 1.6 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  }));
}
