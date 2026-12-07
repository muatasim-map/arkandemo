// Builds public/og.png (1200x630) from HTML so the card uses the site's own
// fonts and tokens. Type and logo only: no AI imagery on the share card,
// where it could not carry its caption.
// Run: node tools/og.mjs
import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

// Served from a routed origin: Chromium blocks file:// fonts and images here.
const ORIGIN = 'http://og.local';
const asset = (p) => `${ORIGIN}/${p}`;
const TYPES = { woff2: 'font/woff2', webp: 'image/webp', png: 'image/png' };

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Archivo; src: url('${asset('fonts/archivo-var.woff2')}') format('woff2'); font-weight: 100 900; font-stretch: 62% 125%; }
@font-face { font-family: Plex Mono; src: url('${asset('fonts/plex-mono-500.woff2')}') format('woff2'); font-weight: 500; }
@font-face { font-family: Plex Arabic; src: url('${asset('fonts/plex-arabic-500.woff2')}') format('woff2'); font-weight: 500; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #050a12; color: #f1f3f7; font-family: Archivo; overflow: hidden; position: relative; }
.grid { position: absolute; inset: 0; background-image: linear-gradient(rgb(255 255 255 / .045) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / .045) 1px, transparent 1px); background-size: 60px 60px; }
.glow { position: absolute; right: -180px; bottom: -260px; width: 820px; height: 620px; border-radius: 50%; background: radial-gradient(closest-side, rgb(22 32 90 / .9), transparent); }
.in { position: absolute; inset: 64px 72px 56px; display: flex; flex-direction: column; }
img { width: 230px; }
h1 { margin-top: auto; font-size: 92px; line-height: .9; letter-spacing: -.02em; font-weight: 800; font-stretch: 74%; }
h1 em { display: block; font-style: normal; font-weight: 300; font-stretch: 125%; letter-spacing: -.045em; color: #3ca8e0; font-size: 118px; }
.ar { margin-top: 22px; font-family: Plex Arabic; font-size: 24px; color: #a9b2c3; direction: rtl; text-align: left; unicode-bidi: isolate; }
.foot { margin-top: 30px; padding-top: 18px; border-top: 1px solid rgb(255 255 255 / .16); display: flex; justify-content: space-between; font-family: Plex Mono; font-size: 15px; letter-spacing: .14em; text-transform: uppercase; color: #a9b2c3; }
.foot b { color: #f1f3f7; font-weight: 500; }
</style></head><body>
<div class="grid"></div><div class="glow"></div>
<div class="in">
  <img src="${asset('brand/arkan-logo-light-664.webp')}" alt="">
  <h1>We keep Saudi industry <em>running.</em></h1>
  <p class="ar">التشغيل والصيانة والخدمات الصناعية في المملكة العربية السعودية</p>
  <div class="foot"><span><b>Arkan Saudi</b> · arkansaudi.co</span><span>Al Jubail · Eastern Province</span></div>
</div>
</body></html>`;

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.route(`${ORIGIN}/**`, async (route) => {
  const path = new URL(route.request().url()).pathname.slice(1);
  if (!path) return route.fulfill({ contentType: 'text/html', body: html });
  const ext = path.split('.').pop();
  route.fulfill({ contentType: TYPES[ext] ?? 'application/octet-stream', body: await readFile(resolve('public', path)) });
});
await p.goto(`${ORIGIN}/`, { waitUntil: 'load' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'public/og.png' });
await b.close();
console.log('public/og.png 1200x630');
