import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

/**
 * The crimson headline widens from condensed to full width as it arrives,
 * and the footer's ARKAN wordmark rises letter by letter into place, then
 * ignites when the footer arrives: a spark runs the baseline, each letter
 * catches and burns through left to right throwing sparks, then an ember
 * afterglow breathes and cools to solid white.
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
    // Ignite: a spark runs the baseline; each letter catches as it passes and a
    // ragged, flickering flame front burns through it left to right, throwing
    // sparks; the embers behind it cool back to the outline with a faint fill.
    const WHITE = '#f4f6f9';
    // At rest the word cools back to its cyan outline with a faint white fill.
    const REST = 'rgba(244,246,249,0.1)';
    // Fire texture, clipped to each letter (background-clip: text). One wide strip:
    // white (cooled) -> faint red -> deep orange-red embers -> yellow -> white-hot
    // edge -> nothing. A turbulence displacement makes every edge ragged; a few
    // seeds are swapped at random so the flame flickers. Ember specks sit in the
    // hot band. Distance behind the front stands in for time spent cooling.
    const fireSvg = (seed: number) => {
      const specks = Array.from({ length: 26 }, () => {
        const x = 150 + Math.random() * 75, y = Math.random() * 100, r = 0.6 + Math.random() * 1.6;
        const c = Math.random() < 0.5 ? '#ffd27a' : '#ff7a2a';
        return `<circle cx='${x.toFixed(1)}' cy='${y.toFixed(1)}' r='${r.toFixed(1)}' fill='${c}'/>`;
      }).join('');
      const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 100' preserveAspectRatio='none'>
<defs><linearGradient id='g'>
<stop offset='0' stop-color='${WHITE}' stop-opacity='.1'/><stop offset='.36' stop-color='${WHITE}' stop-opacity='.1'/>
<stop offset='.46' stop-color='#c8603a' stop-opacity='.45'/><stop offset='.56' stop-color='#b8321a'/>
<stop offset='.66' stop-color='#d9481a'/><stop offset='.72' stop-color='#ff8a2a'/>
<stop offset='.755' stop-color='#ffd27a'/><stop offset='.772' stop-color='#fffbe8'/>
<stop offset='.776' stop-color='#fffbe8' stop-opacity='0'/><stop offset='1' stop-color='#fff' stop-opacity='0'/>
</linearGradient>
<filter id='f' x='-10%' y='-10%' width='120%' height='120%'>
<feTurbulence type='fractalNoise' baseFrequency='0.035 0.09' numOctaves='3' seed='${seed}'/>
<feDisplacementMap in='SourceGraphic' scale='26' xChannelSelector='R' yChannelSelector='G'/></filter></defs>
<g filter='url(#f)'><rect x='-20' y='-10' width='340' height='120' fill='url(#g)'/>${specks}</g></svg>`;
      return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    };
    const FIRE = [1, 7, 13, 21, 34].map(fireSvg);
    // The front sits at 232/300 of the strip; the strip is 3 letter-widths wide.
    const placeFire = (el: HTMLElement, b: number, w: number) => {
      el.style.backgroundImage = FIRE[(Math.random() * FIRE.length) | 0];
      el.style.backgroundSize = `${w * 3}px 112%`;
      el.style.backgroundPosition = `${b * w - 2.32 * w}px ${-6 + Math.random() * 4}%`;
    };
    const ignite = () => {
      lit = true;
      const host = foot as HTMLElement;
      const cv = document.createElement('canvas');
      cv.setAttribute('aria-hidden', 'true');
      cv.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;z-index:2';
      host.appendChild(cv);
      const ctx = cv.getContext('2d')!;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const box = () => host.getBoundingClientRect();
      const size = () => {
        const r = box();
        cv.width = r.width * dpr; cv.height = r.height * dpr;
        cv.style.width = `${r.width}px`; cv.style.height = `${r.height}px`;
      };
      size();
      const local = (el: Element) => {
        const r = el.getBoundingClientRect(), h = box();
        return { x: r.left - h.left, y: r.top - h.top, w: r.width, h: r.height };
      };
      type P = { x: number; y: number; px: number; py: number; vx: number; vy: number; life: number; max: number };
      const parts: P[] = [];
      const emit = (n: number, x: number, y: number, up = 1) => {
        for (let i = 0; i < n; i++) {
          const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
          const v = (2 + Math.random() * 5) * up;
          const max = 0.4 + Math.random() * 0.7;
          parts.push({ x, y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: max, max });
        }
      };

      const first = local(chars[0]);
      const last = local(chars[chars.length - 1]);
      const base = first.y + first.h * 0.86; // the letters' baseline, roughly
      const spark = { x: first.x - 40, on: 1 };
      const caught = chars.map(() => false);

      chars.forEach((c) => {
        const el = c as HTMLElement;
        el.style.webkitBackgroundClip = 'text';
        el.style.backgroundClip = 'text';
        el.style.backgroundRepeat = 'no-repeat';
        el.style.color = 'rgba(0,0,0,0)';
      });
      const catchAt = (i: number) => {
        caught[i] = true;
        const el = chars[i] as HTMLElement;
        const r = local(el);
        const o = { b: -0.1 };
        let t = 0;
        placeFire(el, o.b, r.w);
        // The flame crosses the letter (b: -0.1 -> 1.1), then keeps going so the
        // ember tail behind it cools to white (b -> 2.4).
        gsap.to(o, {
          b: 2.45, duration: 1.9, ease: 'power1.in',
          onUpdate: () => {
            // flicker: new seed and jitter ~every other frame
            if ((t++ & 1) === 0) placeFire(el, o.b, r.w);
            else el.style.backgroundPosition = `${o.b * r.w - 2.32 * r.w}px ${-6 + Math.random() * 4}%`;
            if (o.b < 1.1 && Math.random() < 0.7) emit(2, r.x + r.w * Math.max(0, o.b), r.y + r.h * (0.1 + Math.random() * 0.5), 0.8);
          },
          onComplete: () => { el.style.backgroundImage = 'none'; el.style.color = REST; },
        });
        // Afterglow: ember breathes, then cools.
        gsap.timeline()
          .to(el, { textShadow: '0 0 36px rgba(255,120,40,0.85), 0 0 8px rgba(255,190,120,0.7)', duration: 0.3, ease: 'power2.out' })
          .to(el, { textShadow: '0 0 18px rgba(255,100,30,0.4), 0 0 4px rgba(255,170,110,0.35)', duration: 0.6, ease: 'sine.inOut', repeat: 3, yoyo: true })
          .to(el, { textShadow: '0 0 0px rgba(255,140,60,0)', duration: 1.2, ease: 'power2.inOut' });
        emit(14, r.x + r.w * 0.1, base, 1.1);
      };

      let last_t = performance.now();
      const draw = () => {
        const now = performance.now();
        const s = Math.min((now - last_t) / 1000, 0.05);
        last_t = now;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cv.width, cv.height);
        // letters catch as the spark passes their left edge
        chars.forEach((c, i) => { if (!caught[i] && spark.x >= local(c).x + 6) catchAt(i); });
        ctx.globalCompositeOperation = 'lighter';
        if (spark.on) {
          // burnt trail behind the spark, then the spark itself
          const g = ctx.createLinearGradient(spark.x - 160, 0, spark.x, 0);
          g.addColorStop(0, 'rgba(255,110,40,0)');
          g.addColorStop(1, 'rgba(255,170,90,0.9)');
          ctx.strokeStyle = g; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(Math.max(0, spark.x - 160), base); ctx.lineTo(spark.x, base); ctx.stroke();
          const r = 22 * (0.8 + Math.random() * 0.4);
          const rg = ctx.createRadialGradient(spark.x, base, 0, spark.x, base, r);
          rg.addColorStop(0, 'rgba(255,255,240,1)');
          rg.addColorStop(0.25, 'rgba(255,210,140,0.9)');
          rg.addColorStop(1, 'rgba(255,90,20,0)');
          ctx.fillStyle = rg;
          ctx.beginPath(); ctx.arc(spark.x, base, r, 0, Math.PI * 2); ctx.fill();
          emit(3, spark.x, base, 0.9);
        }
        ctx.lineCap = 'round';
        for (let i = parts.length - 1; i >= 0; i--) {
          const q = parts[i];
          q.life -= s;
          if (q.life <= 0) { parts.splice(i, 1); continue; }
          q.px = q.x; q.py = q.y;
          q.vy += 14 * s; q.vx *= 0.985;
          q.x += q.vx * s * 60; q.y += q.vy * s * 60;
          const k = q.life / q.max;
          ctx.strokeStyle = k > 0.6 ? `rgba(255,245,220,${k})` : `rgba(255,${Math.round(120 + 120 * k)},50,${k})`;
          ctx.lineWidth = 1 + k;
          ctx.beginPath(); ctx.moveTo(q.px, q.py); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
        ctx.globalCompositeOperation = 'source-over';
        if (!spark.on && !parts.length) { gsap.ticker.remove(draw); cv.remove(); }
      };
      gsap.ticker.add(draw);
      gsap.to(spark, {
        x: last.x + last.w + 40,
        duration: 0.5 + chars.length * 0.32,
        ease: 'power1.in',
        onComplete: () => { spark.on = 0; },
      });
    };
    SplitText.create(word, {
      type: 'chars',
      autoSplit: true,
      onSplit: (self) => {
        chars = self.chars;
        // autoSplit can re-split (fonts, resize): keep the lit state.
        gsap.set(chars, lit ? { color: REST, backgroundImage: 'none' } : { color: 'rgba(0,0,0,0)', textShadow: '0 0 0px rgba(255,140,60,0)' });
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

/**
 * Band schematic restart. Hovering a call to action restarts the line (.is-run);
 * leaving keeps it running a moment, then it idles back to down. Touch screens
 * have no hover, so there it restarts once, a moment after the down state settles.
 */
export function initBandRestart() {
  const art = document.querySelector<SVGSVGElement>('.bd__art');
  const acts = document.querySelector('.bd__acts');
  if (!art || !acts || document.documentElement.classList.contains('motion-off')) return;
  let idle = 0;
  const run = (on: boolean) => {
    clearTimeout(idle);
    if (on) art.classList.add('is-run');
    else idle = window.setTimeout(() => art.classList.remove('is-run'), 2500);
  };
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    acts.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('pointerenter', () => run(true));
      el.addEventListener('pointerleave', () => run(false));
      el.addEventListener('focus', () => run(true));
      el.addEventListener('blur', () => run(false));
    });
    return;
  }
  const io = new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting)) { io.disconnect(); setTimeout(() => art.classList.add('is-run'), 4500); }
  }, { threshold: 0.5 });
  io.observe(art);
}

