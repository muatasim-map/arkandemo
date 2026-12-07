import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const BASE = process.env.BASE ?? 'http://localhost:4331';
const pages = ['/', '/divisions/operation-maintenance/', '/divisions/industrial-services-fabrication/', '/divisions/trading-procurement/', '/404'];
const b = await chromium.launch();
let total = 0;
for (const w of [1440, 390]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
  for (const path of pages) {
    const p = await ctx.newPage();
    await p.goto(BASE + path, { waitUntil: 'networkidle' });
    await p.waitForTimeout(1400);
    await p.addScriptTag({ content: axe });
    const res = await p.evaluate(async () =>
      await window.axe.run(document, {
        resultTypes: ['violations'],
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
      }),
    );
    if (res.violations.length) {
      console.log(`\n== ${w} ${path}`);
      for (const v of res.violations) {
        total++;
        console.log(`  [${v.impact}] ${v.id}: ${v.help}`);
        v.nodes.slice(0, 3).forEach((n) => console.log('      ' + n.target.join(' ') + ' | ' + (n.failureSummary||'').split('\n').slice(1,3).join(' / ')));
      }
    }
    await p.close();
  }
  await ctx.close();
}
console.log(total ? `\n${total} violation groups` : '\nNo axe violations');
await b.close();
