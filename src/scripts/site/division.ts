import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

/**
 * Division page hero. The verb rises letter by letter, the name and lede follow,
 * and the media frame plays the division's own film clip once (wireframe to real)
 * on a canvas, drawing cover-fit. Frames are the homepage film's (film.json ranges).
 * Reduced motion: the still image only, no motion.
 */
export function initDivision() {
  const hero = document.querySelector<HTMLElement>('.dp');
  if (!hero || document.documentElement.classList.contains('motion-off')) return;

  const verb = hero.querySelector<HTMLElement>('.dp__verb');
  const rest = hero.querySelectorAll('.dp__idx, .dp__name, .dp__lede');
  if (verb) {
    const split = new SplitText(verb, { type: 'chars', mask: 'chars' });
    gsap.from(split.chars, { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.04, delay: 0.1 });
  }
  gsap.from(rest, { y: 24, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, delay: 0.35 });

  const fig = hero.querySelector<HTMLElement>('[data-dp-film]');
  const cv = fig?.querySelector<HTMLCanvasElement>('.dp__film');
  const scan = fig?.querySelector<HTMLElement>('.dp__scan');
  const ctx = cv?.getContext('2d');
  if (!fig || !cv || !ctx) return;

  const phone = matchMedia('(max-width: 860px)').matches;
  const r = JSON.parse(fig.dataset.dpFilm ?? '{}') as { d?: [number, number]; m?: [number, number] };
  const range = phone ? r.m : r.d;
  if (!range) return;
  const [start, count] = range;
  const set = phone ? 'm' : 'd';
  const imgs: HTMLImageElement[] = [];
  let loaded = 0;

  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(fig.clientWidth * dpr);
    cv.height = Math.round(fig.clientHeight * dpr);
  };
  const draw = (i: number) => {
    const im = imgs[i];
    if (!im?.complete || !im.naturalWidth) return;
    const s = Math.max(cv.width / im.naturalWidth, cv.height / im.naturalHeight);
    const w = im.naturalWidth * s, h = im.naturalHeight * s;
    ctx.drawImage(im, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
  };

  const play = () => {
    size();
    draw(0);
    fig.classList.add('is-playing');
    const o = { f: 0 };
    const dur = Math.max(1.6, count / 20);
    gsap.timeline({ delay: 0.3 })
      .to(o, { f: count - 1, duration: dur, ease: 'power1.inOut', onUpdate: () => draw(Math.round(o.f)) }, 0)
      .fromTo(scan ?? {}, { top: '0%', opacity: 1 }, { top: '100%', duration: dur, ease: 'power1.inOut' }, 0)
      .to(scan ?? {}, { opacity: 0, duration: 0.3 }, dur - 0.2);
  };

  for (let i = 0; i < count; i++) {
    const im = new Image();
    im.decoding = 'async';
    im.onload = () => { if (++loaded === count) play(); };
    im.onerror = () => { if (++loaded === count) play(); };
    im.src = `/divisions/film/${set}/f${String(start + i + 1).padStart(3, '0')}.webp`;
    imgs.push(im);
  }
  addEventListener('resize', () => { if (fig.classList.contains('is-playing')) { size(); draw(count - 1); } });
}
