/* Headless screenshot sweep across breakpoints, using the browser Chrome ships with. */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = process.env.BASE || 'http://localhost:4331';
const OUT = 'tools/shots';
mkdirSync(OUT, { recursive: true });

const sizes = [
  ['1920', 1920, 1080],
  ['1440', 1440, 900],
  ['1280', 1280, 800],
  ['768', 768, 1024],
  ['390', 390, 844],
];
const pages = [
  ['home', '/'],
  ['division', '/divisions/operation-maintenance/'],
  ['notfound', '/404'],
];
const only = process.argv.slice(2);

const b = await chromium.launch();
for (const [sn, w, h] of sizes) {
  if (only.length && !only.includes(sn)) continue;
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  for (const [pn, path] of pages) {
    await p.goto(BASE + path, { waitUntil: 'networkidle' });
    await p.waitForTimeout(2600);
    await p.screenshot({ path: `${OUT}/${pn}-${sn}-top.png` });
    // full page: scroll through so scroll-triggered reveals fire
    const H = await p.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < H; y += Math.round(h * 0.7)) {
      await p.evaluate((v) => window.scrollTo(0, v), y);
      await p.waitForTimeout(420);
    }
    await p.waitForTimeout(900);
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(700);
    await p.screenshot({ path: `${OUT}/${pn}-${sn}-full.jpg`, fullPage: true, quality: 72, type: 'jpeg' });
  }
  if (errs.length) console.log(`[${sn}] console errors:\n  ` + [...new Set(errs)].join('\n  '));
  await ctx.close();
}
await b.close();
console.log('shots done');
