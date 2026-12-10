/* =========================================================================
   Hero: a 240-frame sequence scrubbed by scroll inside a pinned stage.
   Frames load in passes (the draw-in, then every sixth, then the rest), and
   the canvas always shows the nearest loaded frame, so it never blanks.
   ========================================================================= */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { beats, HERO_FRAMES as N, HERO_REST as REST, kinetic } from '../../data/home';
import { lenis } from './main';

export function initHero() {
  const stage = document.getElementById('hero-stage');
  const canvas = document.getElementById('hero-canvas') as HTMLCanvasElement | null;
  if (!stage || !canvas) return null;
  const root = document.documentElement;
  if (root.classList.contains('motion-off')) return null; // static poster stands in

  const ctx = canvas.getContext('2d')!;
  const narrow = matchMedia('(max-width: 860px)').matches;
  const dir = narrow ? 'm' : 'd';
  let scrubbing = false;
  let scrubP = 0;
  const frames: (HTMLImageElement | null)[] = new Array(N).fill(null);
  const src = (i: number) => `/hero/${dir}/f${String(i + 1).padStart(3, '0')}.webp`;

  /* ---- Loading ---------------------------------------------------------- */
  const order: number[] = [];
  const seen = new Set<number>();
  const push = (i: number) => { if (!seen.has(i)) { seen.add(i); order.push(i); } };
  for (let i = 0; i <= REST; i++) push(i);
  for (let i = REST; i < N; i += 6) push(i);
  for (let i = 0; i < N; i++) push(i);
  // Stage 1 (the draw-in frames) loads at once. The rest waits for release(), which
  // start() calls as the intro hands over, so the first screen has the bandwidth to itself.
  const stage1 = REST + 1;
  let open = false;
  let next = 0;
  const pump = () => {
    if (next >= (open ? order.length : stage1)) return;
    const i = order[next++];
    const img = new Image();
    img.decoding = 'async';
    img.src = src(i);
    img.decode().then(() => {
      frames[i] = img;
      if (Math.abs(i - Math.round(state.f)) < 7) render();
    }).catch(() => {}).finally(pump);
  };
  for (let k = 0; k < 6; k++) pump();
  const release = () => {
    if (open) return;
    open = true;
    const go = () => { for (let k = 0; k < 6; k++) pump(); };
    if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 1000 });
    else setTimeout(go, 300);
  };

  /* ---- Drawing ---------------------------------------------------------- */
  const state = { f: 0 };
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
  const nearest = (i: number) => {
    for (let d = 0; d < 24; d++) {
      if (frames[i - d]) return i - d;
      if (frames[i + d]) return i + d;
    }
    return -1;
  };
  // Desktop frames bias the plant to the right so the headline has room.
  const focusX = narrow ? 0.5 : 0.62;
  let lastDrawn = -1;
  function render() {
    const i = Math.max(0, Math.min(N - 1, Math.round(state.f)));
    const k = nearest(i);
    if (k < 0) return;
    const img = frames[k]!;
    const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    const dx = (w - dw) * focusX, dy = (h - dh) * 0.5;
    ctx.fillStyle = '#050a12';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, dx, dy, dw, dh);
    if (i !== lastDrawn) { lastDrawn = i; ui(i); }
  }
  addEventListener('resize', resize);
  resize();

  /* ---- Overlay ---------------------------------------------------------- */
  const frameEl = document.getElementById('hero-frame');
  const intro = document.getElementById('hero-intro');
  const fade = document.getElementById('hero-fade');
  const idx = Array.from(document.querySelectorAll<HTMLButtonElement>('#hero-index button'));
  const beatEls = Array.from(document.querySelectorAll<HTMLElement>('.hero__beat'));
  idx[1]?.classList.add('is-fault');
  let active = -1;
  function ui(i: number) {
    if (frameEl) frameEl.textContent = String(i).padStart(3, '0');
    let b = 0;
    beats.forEach((bt, n) => { if (i >= bt.from) b = n; });
    if (!scrubbing || scrubP < 0.018) b = 0;
    if (b !== active) {
      active = b;
      idx.forEach((el, n) => el.classList.toggle('is-on', n === b));
      beatEls.forEach((el) => el.classList.toggle('is-on', Number(el.dataset.beat) === b));
    }
  }

  /* ---- Kinetic word ----------------------------------------------------- */
  const word = document.getElementById('hero-word');
  let wi = 0;
  const roll = () => {
    if (!word || document.hidden || scrubP > 0.01) return;
    wi = (wi + 1) % kinetic.length;
    gsap.timeline()
      .to(word, { yPercent: -110, '--w': 62, duration: 0.42, ease: 'power3.in' })
      .add(() => { word.textContent = kinetic[wi] + '.'; })
      .fromTo(word, { yPercent: 110, '--w': 62 }, { yPercent: 0, '--w': 125, duration: 0.8, ease: 'expo.out' });
  };

  /* ---- Scroll ----------------------------------------------------------- */
  const setIntro = intro ? gsap.quickSetter(intro, 'css') : null;
  const st = ScrollTrigger.create({
    trigger: stage,
    start: 'top top',
    end: () => '+=' + Math.round(innerHeight * (narrow ? 5 : 6)),
    pin: true,
    anticipatePin: 1,
    onUpdate: (self) => {
      if (self.progress > 0) release();
      scrubP = self.progress;
      // The headline leaves before beat 01 enters so the two never overlap.
      const out = Math.min(1, self.progress / 0.015);
      setIntro?.({ opacity: 1 - out, y: -60 * out });
      if (intro) intro.style.pointerEvents = out > 0.6 ? 'none' : '';
      if (fade) fade.style.opacity = String(Math.max(0, (self.progress - 0.93) / 0.07));
      if (!scrubbing) return;
      const target = REST + self.progress * (N - 1 - REST);
      gsap.to(state, { f: target, duration: 0.35, ease: 'power2.out', overwrite: true, onUpdate: render });
    },
  });

  // Chapter index jumps to the start of each beat.
  idx.forEach((el, n) => el.addEventListener('click', () => {
    const from = Math.max(beats[n].from, REST);
    const p = (from - REST) / (N - 1 - REST) + (n === 1 ? 0.016 : n ? 0.004 : 0);
    const y = st.start + p * (st.end - st.start);
    if (lenis) lenis.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  }));

  return {
    /** Called once the intro has cleared: the plant draws itself in, then scroll takes over. */
    start() {
      if (document.readyState === 'complete') release();
      else window.addEventListener('load', release, { once: true });
      gsap.to(state, {
        f: REST,
        duration: 1.9,
        ease: 'power1.inOut',
        onUpdate: render,
        onComplete: () => {
          scrubbing = true;
          st.update();
          ui(Math.round(state.f));
          setInterval(roll, 2600);
        },
      });
      gsap.from('#hero-intro > *', { y: 28, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out', delay: 0.2 });
    },
  };
}
