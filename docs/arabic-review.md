# Arabic copy: review list

The Arabic on `/ar/` is a **draft written by Claude, not reviewed by a native speaker**. It lives in one file, `src/i18n/ar.ts` (the English string is the key; change the Arabic value to fix a line). It should not be treated as final until a native reader signs it off.

## Rules the draft follows

- Company facts come only from the existing data. Nothing new is invented.
- The legal name **Arkan Al Tessa** stays in Latin: no official Arabic form has been supplied. The short brand `أركان` comes from `company.nameAr`.
- ISO wording stays "implemented in line with ISO 9001:2015", never "certified".
- Phone and hours stay marked as placeholders.
- Western digits (0-9) throughout. Instrument tags (P-101, XV-12, PI-03), frame counters, pipe tags and the ISO number stay Latin.
- Client names stay as supplied (Latin).

## 1. Story lines first (hero captions, highest visibility)

| English | Arabic draft |
|---|---|
| A plant at full output. | مصنع يعمل بكامل طاقته. |
| A line goes down. | يتوقف خط الإنتاج. |
| The fault is found and the job is scoped. | يُحدَّد العطل ويُحصر نطاق العمل. |
| The part is on the road. | القطعة في الطريق. |
| Spares sourced, loaded and delivered to the work front. | تُوفَّر قطع الغيار وتُحمَّل وتُسلَّم إلى موقع العمل. |
| The crew is on site. | الطاقم في الموقع. |
| Technicians and supervisors mobilised to the job. | يُحشَد الفنيون والمشرفون إلى العمل. |
| The fix is made and fitted. | يُنفَّذ الإصلاح وتُركَّب القطعة. |
| Fabrication, repair and installation on site. | التصنيع والإصلاح والتركيب في الموقع. |
| The line runs again. | يعود الخط إلى العمل. |
| Handed back to production. | يُسلَّم من جديد إلى الإنتاج. |
| Across Saudi industry. | عبر الصناعة السعودية. |

## 2. Lines flagged `// REVIEW` in `src/i18n/ar.ts`

The drafter was least sure of these (tone, term of art, or legal/quality wording):

- `'We keep Saudi industry': 'نُبقي الصناعة السعودية', // REVIEW`
- `'running': 'عاملة', // REVIEW (the five words complete the headline)`
- `'staffed': 'مأهولة', // REVIEW`
- `// REVIEW: the English says "Arkan Al Tessa"; the Arabic uses أركان (no official Arabic legal name supplied)`
- `"(awaiting Arkan's file)": '(بانتظار ملف أركان)', // REVIEW`
- `// REVIEW (legal wording): "implemented in line with", never "certified"`

## 3. Everything else

All other strings in `src/i18n/ar.ts` need the same read-through (nav, the five division names and twenty services, About, checklist, contact, footer, cookie bar, tracker, intro status words). Look hardest at the division names, service names, Vision 2030 wording and the cookie notice.

## 4. Not translated yet

- Division pages and legal pages (Privacy, Terms, Cookies) stay English; links from `/ar/` go to those English pages.
- Page title and meta description of `/ar/` are set in `src/pages/ar/index.astro`.
