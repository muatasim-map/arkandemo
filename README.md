# Arkan Saudi website (v2)

Corporate site for Arkan Saudi (Arkan Al Tessa for Operation & Maintenance). A static Astro site with GSAP and Lenis for motion. There is no CMS and no client-side framework.

v2 is a ground-up redesign focused on the homepage. The previous version is kept, unchanged, in `_archive/v1/` and is not built.

## Setup

Requires Node.js 22.23.4 or later.

```powershell
npm install
npm run dev
```

| Command | Action |
| :--- | :--- |
| `npm run dev` | Local dev server |
| `npm run build` | Production build to `dist/` (10 pages, including 3 redirect pages) |
| `npm run preview` | Serve `dist/` locally |

## The homepage, top to bottom

1. **Intro** (first visit in a session only). The real logo holds on navy, then flies into the header. Click or press any key to skip it. It is skipped entirely under reduced motion.
2. **Hero and story.** A pinned, scroll-scrubbed plant (240 frames on a canvas) tells the stoppage story in seven chapters: plant, fault, supply, crew, repair, restart, sectors. The headline's last word changes in place (running, equipped, supplied, staffed, moving). Request a Quote sits in the hero.
3. **Clients.** A still grid of eight client logos in their original colours.
4. **Divisions.** Five full-screen panels that stack. In each panel the object outline draws, the image fills it, then it opens to full-bleed. The verb opens from condensed to full width.
5. **About.** The company statement fills word by word on scroll, followed by the six sectors, the ISO 9001:2015 sentence and Vision 2030 support.
6. **Request a quote.** The five things to send.
7. **Band.** "Line down? Talk to Arkan." in crimson, with type that widens on scroll.
8. **Footer.** Contact details, the plant behind, and a giant ARKAN wordmark that rises letter by letter.

## Where things live

| What | File |
| :--- | :--- |
| Company facts, contact, sectors, clients, nav | `src/data/company.ts` |
| The approved 5 divisions and 20 services | `src/data/divisions.ts` |
| Homepage story beats, kinetic words, panels, checklist | `src/data/home.ts` |
| Layout, head, SEO, pre-paint motion flags | `src/layouts/Site.astro` |
| Sections | `src/components/site/*.astro` |
| Motion and behaviour | `src/scripts/site/*.ts` (entry: `main.ts`) |
| Tokens and shared styles | `src/styles/site.css` |
| Division pages (placeholders) | `src/pages/divisions/[slug].astro` |

## Placeholders and dummy controls

Visuals came first in this phase. These controls look finished but are not wired up yet:

| Control | Current behaviour |
| :--- | :--- |
| Arabic toggle (header, footer) | Shows a "coming soon" toast. There is no Arabic version yet. |
| Download company profile | Toast. No PDF has been supplied. |
| WhatsApp | Toast. No number has been supplied. |
| Send RFQ | Opens the visitor's own mail app, addressed to info@arkansaudi.co with the five headings filled in. The site sends nothing, so it never claims that an enquiry was delivered. |
| Request a Quote | Scrolls to the "Send us five things" section. |
| Division pages | Placeholder pages, marked as such on the page. |
| Division panel images | Temporary frames from the AI hero video. Replace them with approved photographs (see `docs/imagery.md`). |

Any element with `data-todo="…"` shows the toast. Remove the attribute once the control is wired.

`/company/`, `/enquire/` and `/divisions/` are kept as instant redirects to the matching homepage sections, so old links still work.

## Must be confirmed by Arkan before launch

- The client list, and permission to show each logo.
- Gemini's terms for commercial use of the AI hero video. The video is captioned on every page where it appears: "AI-generated illustration · not an Arkan facility".
- The ISO wording. It reads "implemented in line with ISO 9001:2015" and must never say "certified" unless a certificate is supplied.
- Division copy: the descriptions and "covers" lists rewrite the approved scope.

## Content rules

Never invent company history, years of experience, clients or partnerships, certifications, completed projects, testimonials, statistics, employee counts, office locations, contact details, equipment ownership or safety records. Unverified information stays unpublished.

Phone, WhatsApp, CR and VAT numbers are empty in `src/data/company.ts`. Add them only when Arkan supplies them, and never put placeholder numbers on the page.

## Imagery rules

- Photographs stay in natural full colour. Do not use duotone, colour washes, blend-mode overlays or CSS filter grading on photos. The brand palette applies to type, UI, linework and generated graphics only.
- Stock or AI imagery must never be presented as Arkan's own staff, facilities or projects. Captions say "Illustration" or "AI-generated illustration · not an Arkan facility".

## Deployment

`dist/` is static and can go on any static host.

1. If the production domain changes, update `site` in `astro.config.mjs` (currently `https://www.arkansaudi.co`).
2. Run `npm run build`.
3. Publish `dist/` over HTTPS. The 404 page is `dist/404.html`.

HTML should revalidate. Files in `dist/_astro/*` are fingerprinted and can be cached for a year. Files in `/fonts/*` and `/hero/*` change rarely and can be cached for a long time.

## Tools

The test tools need Playwright (`npx playwright install chromium`). They run against `http://localhost:4331` unless `BASE` is set.

- `node tools/a11y.mjs`: axe-core audit at 1440 and 390 with reduced motion.
- `node tools/shoot.mjs [1440 390 …]`: breakpoint screenshots into `tools/shots/`.
- `node tools/og.mjs`: rebuilds `public/og.jpg and public/og-ar.jpg` from the site's own fonts.
- `python tools/client_logos.py`: trims client logos from `assets-src/client-logos/` without changing their colours.
- `python tools/logo_assets.py`: logo, mark and favicon rasters from `raw-logo/`.

## Further documentation

- `docs/creative-direction.md`: concept, systems, the motion inventory and its decisions
- `docs/imagery.md`: photo slots and the sourcing brief
- `docs/qa-report.md`: what was verified, and the open items
