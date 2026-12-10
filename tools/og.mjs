// Builds the WhatsApp / social share cards from HTML so they use the site's own
// fonts and tokens: public/og.jpg (English) and public/og-ar.jpg (Arabic, mirrored).
// Split layout: the left (Arabic: right) half is the dark brand panel, the other half is
// one untouched frame (tools/og-src/plant.jpg, the hero plant frame, public/hero/running.webp).
// No overlay, filter or blend on the frame. It is the generated cyan blueprint render from the site hero.
// Run: node tools/og.mjs
import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

// Served from a routed origin: Chromium blocks file:// fonts and images here.
const ORIGIN = 'http://og.local';
const asset = (p) => `${ORIGIN}/${p}`;
const TYPES = { woff2: 'font/woff2', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg' };

const COPY = {
  en: {
    dir: 'ltr',
    h1: 'We keep Saudi industry <em>running.</em>',
    services: 'Operation · Maintenance · Fabrication · Supply · Manpower · Logistics',
    foot: 'arkansaudi.co · Al Jubail',
    out: 'public/og.jpg',
  },
  ar: {
    dir: 'rtl',
    h1: 'نُبقي الصناعة السعودية <em>عاملة.</em>',
    services: 'التشغيل · الصيانة · التصنيع · التوريد · القوى العاملة · اللوجستيات',
    foot: 'arkansaudi.co · الجبيل',
    out: 'public/og-ar.jpg',
  },
};

const html = (c) => `<!doctype html><html lang="${c.dir === 'rtl' ? 'ar' : 'en'}" dir="${c.dir}"><head><meta charset="utf-8"><style>
@font-face { font-family: Archivo; src: url('${asset('fonts/archivo-var.woff2')}') format('woff2'); font-weight: 100 900; font-stretch: 62% 125%; }
@font-face { font-family: Plex Mono; src: url('${asset('fonts/plex-mono-500.woff2')}') format('woff2'); font-weight: 500; }
@font-face { font-family: Plex Arabic; src: url('${asset('fonts/plex-arabic-500.woff2')}') format('woff2'); font-weight: 500; }
@font-face { font-family: Kufi; src: url('${asset('fonts/noto-kufi-arabic-var.woff2')}') format('woff2'); font-weight: 700 800; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #050a12; color: #f1f3f7; font-family: Archivo; overflow: hidden; display: flex; }
.panel { position: relative; width: 600px; height: 630px; flex: none; background: #050a12; overflow: hidden; }
.grid { position: absolute; inset: 0; background-image: linear-gradient(rgb(255 255 255 / .045) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / .045) 1px, transparent 1px); background-size: 60px 60px; }
.glow { position: absolute; inset-inline-start: -160px; bottom: -240px; width: 640px; height: 520px; border-radius: 50%; background: radial-gradient(closest-side, rgb(22 32 90 / .85), transparent); }
.in { position: absolute; inset: 52px 52px 44px; display: flex; flex-direction: column; }
.logo { width: 250px; }
h1 { margin-top: auto; font-size: 66px; line-height: .98; letter-spacing: -.02em; font-weight: 800; font-stretch: 74%; }
h1 em { display: block; font-style: normal; font-weight: 300; font-stretch: 125%; letter-spacing: -.045em; color: #3ca8e0; font-size: 84px; }
[dir=rtl] h1 { font-family: Kufi; font-weight: 800; font-stretch: normal; letter-spacing: 0; line-height: 1.25; font-size: 48px; }
[dir=rtl] h1 em { font-weight: 800; letter-spacing: 0; font-size: 64px; line-height: 1.15; }
.svc { margin-top: 26px; font-family: Plex Mono; font-size: 14px; line-height: 1.7; letter-spacing: .12em; text-transform: uppercase; color: #a9b2c3; }
[dir=rtl] .svc { font-family: Plex Arabic; font-size: 20px; letter-spacing: 0; text-transform: none; line-height: 1.6; }
.foot { margin-top: 22px; padding-top: 16px; border-top: 1px solid rgb(255 255 255 / .16); font-family: Plex Mono; font-size: 14px; letter-spacing: .14em; text-transform: uppercase; color: #f1f3f7; }
[dir=rtl] .foot { font-family: Plex Arabic; letter-spacing: 0; text-transform: none; font-size: 19px; }
.pic { width: 600px; height: 630px; flex: none; background: url('${asset('tools/og-src/plant.jpg')}') 78% 50% / cover no-repeat; }
</style></head><body>
<div class="panel"><div class="grid"></div><div class="glow"></div>
  <div class="in">
    <img class="logo" src="${asset('brand/arkan-logo-light-664.webp')}" alt="">
    <h1>${c.h1}</h1>
    <p class="svc">${c.services}</p>
    <p class="foot">${c.foot}</p>
  </div>
</div>
<div class="pic"></div>
</body></html>`;

const b = await chromium.launch();
for (const c of Object.values(COPY)) {
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.route(`${ORIGIN}/**`, async (route) => {
    const path = new URL(route.request().url()).pathname.slice(1);
    if (!path) return route.fulfill({ contentType: 'text/html', body: html(c) });
    const ext = path.split('.').pop();
    const file = path.startsWith('tools/') ? resolve(path) : resolve('public', path);
    route.fulfill({ contentType: TYPES[ext] ?? 'application/octet-stream', body: await readFile(file) });
  });
  await p.goto(`${ORIGIN}/`, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: c.out, type: 'jpeg', quality: 84 });
  await p.close();
  console.log(`${c.out} 1200x630`);
}
await b.close();
