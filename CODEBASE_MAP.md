# CODEBASE_MAP.md

Where things live. Read [AGENTS.md](AGENTS.md) first for the rules and status. All paths are relative to `arkan-saudi/`.

## 1. "I want to change X → go here"

| Task | Files |
|---|---|
| Intro timing or beats | `src/scripts/site/intro.ts` (`T_LIT`, `T_BURN`, `T_IGNITE`, `T_HANDOFF`, `T_END`) |
| Intro layout, type sizes, ticker, boot-log lines | `src/components/site/Intro.astro` (`LOG`, `TICK`, CSS) |
| Intro logo outline (trace) | `tools/logo_trace.py` → regenerates `src/data/logoTrace.ts` |
| Intro failsafe timeout, motion and intro flags | `src/layouts/Site.astro` (inline head script) |
| Hero frames, headline word, chapters | `src/components/site/Hero.astro`, `src/scripts/site/hero.ts`, `src/data/home.ts` (`kinetic`, `HERO_FRAMES`) |
| Divisions film (homepage) | `src/components/site/Divisions.astro`, `src/scripts/site/film.ts` (`WIPE`, `CLIP`, `HOLD`, `PACE`), `src/data/home.ts` (`panels`) |
| Re-cut the film frames | `tools/film.py` (reads `_source/divisions-film/`) → `public/divisions/film/{d,m,still}/`, `src/data/film.json` |
| Division names and services (approved copy) | `src/data/divisions.ts` (names are fixed by the client brief) |
| Division page layout or hero clip | `src/pages/divisions/[slug].astro`, `src/scripts/site/division.ts` |
| Fuse scroll tracker | `src/components/site/Track.astro` (`STOPS`), `src/scripts/site/track.ts` |
| Page transition overlay | `src/components/site/Transition.astro`, `src/scripts/site/transition.ts` |
| SVG system (stroke tiers, colour meaning, shared icons) | `docs/svg-system.md`, `--svg-*` / `--lit*` tokens in `src/styles/site.css`, `src/data/icons.ts` |
| Arabic home page (`/ar/`, RTL) | `src/pages/ar/index.astro`, `src/i18n/ar.ts` (all Arabic copy; English string = key), `src/i18n/index.ts` (`tr`, `lh`, `langOf`), `src/scripts/site/i18n.ts` (`T`, script strings from `window.__i18n`), `html[dir='rtl']` block at the end of `src/styles/site.css`, review list `docs/arabic-review.md` |
| Section seams (curtains, tone washes) | `src/scripts/site/seams.ts`, `.seam-*` in `src/styles/site.css` |
| Scope builder (Request a quote) | `src/components/site/Checklist.astro`, `src/scripts/site/home.ts` (`scopeBuilder`), `src/data/home.ts` (`checklist`) |
| Tone shifts, tab title, map draw, eyebrow scramble | `src/scripts/site/home.ts` |
| Contact map outline, neighbours, Jubail dots | `tools/map_ksa.py` → `src/data/ksaMap.ts`, `src/components/site/Contact.astro` |
| Contact details, phone, hours, CR/VAT | `src/data/company.ts` (real values), `src/data/demo.ts` (placeholders, `DEMO` switch) |
| Custom cursor modes and labels | `src/components/site/Cursor.astro`, `src/scripts/site/cursor.ts` (`classify`) |
| Hover scramble targets | `src/scripts/site/polish.ts` (selector list) |
| Footer ARKAN rise and ignite | `src/scripts/site/band.ts`, `src/components/site/Footer.astro` |
| Crimson band headline | `src/components/site/Band.astro`, `src/scripts/site/band.ts` |
| About, Vision 2030, ISO | `src/components/site/About.astro`, `public/brand/vision-2030.png` |
| Client logos | `src/components/site/Clients.astro`, `public/clients/`, `tools/client_logos.py` |
| Header, menu, nav links | `src/components/site/Header.astro`, `src/scripts/site/header.ts` |
| Heading and text reveals (`data-split`, `data-rise`) | `src/scripts/site/reveals.ts` |
| Dummy buttons ("not live yet" toast) | `data-todo` attribute, handled by `src/scripts/site/toast.ts` |
| Cookie bar | `src/components/site/Consent.astro` (`window.arkanConsent()`, `arkan:consent` event) |
| WhatsApp float | `src/components/site/Float.astro` |
| Design tokens, colours, type, buttons | `src/styles/site.css` |
| Legal pages | `src/components/site/Legal.astro`, `src/pages/{privacy,terms,cookies}.astro` |
| SEO, sitemap, share image | `src/layouts/Site.astro` (meta, JSON-LD), `src/pages/sitemap.xml.ts`, `tools/og.mjs` → `public/og.jpg and public/og-ar.jpg` |
| Old v1 URLs | `src/pages/{company,enquire}.astro`, `src/pages/divisions/index.astro` (via `Redirect.astro`) |

## 2. Boot order (`src/scripts/site/main.ts`)

The head script in `Site.astro` runs first, before paint. It sets `motion-on` or `motion-off`, `is-touch`, `intro-on` (first visit, homepage, not reduced motion) or `intro-done`, and `pt-in` (arriving from a page transition).

Then `main.ts` `boot()`:

1. `initHeader`, `initMenu`, `initToasts`, `initAnchors` (in-page anchors clear the header), `initTransition`, `initCursor`
2. `await initSmooth()`: Lenis on the GSAP ticker (skipped under reduced motion). Then the `js-ready` class.
3. `initHero()` builds the hero. `initTrack()` builds the fuse tracker (homepage, desktop).
4. `await runIntro()` plays the intro and resolves when the logo lands. Then `track.light(hadIntro)` and `hero.start()`.
5. `initFilm`, `initDivision`, `initPolish`, `initHome`, `initBand`, `initReveals`
6. `ScrollTrigger.refresh()` runs on fonts ready and on window load.

**Key ids:**

- `#intro`, `#intro-lockup`, `#hd-logo` (the Flip target)
- `#top` (hero, and the homepage marker), `#hero-stage`, `#fm-stage` (pinned)
- `#clients`, `#divisions`, `#about`, `#enquire`, `#contact` (band), `#reach` (contact)
- `#tr` (tracker), `#pt` (transition), `#ck-list` and `#ck-send` (scope builder)

**Tone:** sections carry `data-tone="day|night"`. The cursor, the tracker and the tone shifts read it.

## 3. Files

### `src/pages/`
| File | Purpose |
|---|---|
| `index.astro` | Homepage: Hero, Clients, Divisions, About, Checklist, Band, Contact, Track |
| `divisions/[slug].astro` | The five division pages (static paths from `divisions.ts`) |
| `divisions/index.astro`, `company.astro`, `enquire.astro` | v1 URL redirects to homepage sections |
| `privacy.astro`, `terms.astro`, `cookies.astro` | Draft legal pages |
| `404.astro` | Not found |
| `sitemap.xml.ts` | Sitemap |

### `src/layouts/`
| `Site.astro` | Shell: head meta and JSON-LD, motion and intro script, Intro, Transition, Cursor, Header, Footer, Float, Consent, toast, `main.ts` |
|---|---|

### `src/components/site/`
| File | Purpose |
|---|---|
| `Intro.astro` | Lit-fuse intro markup and CSS: canvas, flash, boot log, counter, ticker, logo lockup sliced from the raster |
| `Hero.astro` | Pinned 240-frame hero with headline and chapter index |
| `Clients.astro` | Client logo grid |
| `Divisions.astro` | Pinned five-stop divisions film with rail and still fallbacks |
| `About.astro` | Statement, sectors, Vision 2030 and ISO panels |
| `Checklist.astro` | Request a quote: five fields, fuse, meter, mailto |
| `Band.astro` | Crimson stretch headline (`#contact`) |
| `Contact.astro` | Contact list and SVG map (`#reach`) |
| `Track.astro` | Fuse scroll tracker (desktop) |
| `Transition.astro` | Page-transition panel |
| `Header.astro`, `Footer.astro` | Site header with menu; footer with ARKAN wordmark |
| `Cursor.astro` | Custom cursor |
| `Float.astro` | WhatsApp float |
| `Consent.astro` | Cookie bar |
| `Legal.astro` | Legal page template |
| `Redirect.astro` | Static refresh redirect |

### `src/scripts/site/`
| File | Purpose |
|---|---|
| `main.ts` | Boot sequence, Lenis, anchors |
| `intro.ts` | Intro timeline and fuse canvas |
| `hero.ts` | Hero frame scrubbing and chapters |
| `film.ts` | Divisions film: pinned canvas segments, wipes, rail |
| `division.ts` | Division page hero: verb rise, one-shot film clip |
| `track.ts` | Fuse tracker canvas, sections, tone, flare |
| `transition.ts` | Page-transition leave and arrive |
| `home.ts` | Scope builder, tone shifts, tab title, map draw, eyebrows |
| `polish.ts` | Hover scramble |
| `band.ts` | Band stretch; footer ARKAN rise and ignite |
| `cursor.ts` | Cursor classification, magnet, tone |
| `header.ts` | Header state and menu |
| `reveals.ts` | `data-split` and `data-rise` reveals |
| `toast.ts` | `data-todo` toast |

### `src/data/`
| File | Purpose |
|---|---|
| `company.ts` | **Source of truth** for company facts (never invent) |
| `demo.ts` | Visible placeholders (`DEMO=true`); real values in `company.ts` win |
| `divisions.ts` | Approved divisions and services copy |
| `home.ts` | Homepage content: kinetic words, panels, checklist, hero constants |
| `film.json` | **Generated** by `tools/film.py`: frame ranges per stop |
| `logoTrace.ts` | **Generated** by `tools/logo_trace.py`: mark outline paths |
| `ksaMap.ts` | **Generated** by `tools/map_ksa.py`: KSA and neighbour paths, Jubail dots |

### `src/styles/`
| `site.css` | Tokens (colours, type, z-index), base, buttons, utilities |
|---|---|

### `tools/` (run Python with `python -I`)
| File | Purpose |
|---|---|
| `film.py` | Cut the Flow/Veo clips into film frames and `film.json` |
| `logo_trace.py` | Trace the logo mark into `logoTrace.ts` |
| `map_ksa.py` | Natural Earth to `ksaMap.ts` (needs `_source/naturalearth/*.zip`) |
| `logo_assets.py`, `logo_masks.py` | Raster logo assets and masks |
| `client_logos.py` | Trim client logos |
| `og.mjs` | Build the share cards `public/og.jpg`, `public/og-ar.jpg` and `public/og/<slug>.jpg` (one per division; reads `src/data`). Node 22.18+ |
| `shoot.mjs` | Playwright screenshots (`tools/shots/`, git-ignored) |
| `a11y.mjs` | axe-core accessibility check |

## 4. `public/` (by folder)

| Folder | Contents |
|---|---|
| `brand/` | Official logo rasters (`arkan-logo-light-1328.webp` etc.), `vision-2030.png` (unofficial stand-in) |
| `hero/` | Hero frames and stills |
| `divisions/film/d`, `m`, `still/` | Film frames: desktop 1280×720 (`d`), phone 600×600 (`m`), and the per-division stills |
| `clients/` | Client logos (permission pending) |
| `fonts/` | Self-hosted fonts |
| `company-profile.pdf` | Blank placeholder; the real PDF is pending |
| `og.jpg`, `og-ar.jpg`, icons, `site.webmanifest`, `robots.txt` | Meta assets |

## 5. Docs

| File | State |
|---|---|
| `docs/backlog.md` | **Current** prioritised to-do |
| `docs/qa-report.md` | Current: open items needing Arkan's input or approval |
| `docs/todo-sound.md` | Current: deferred sound plan |
| `docs/imagery.md`, `docs/divisions-film-prompts.md` | Current: imagery sources and film prompts |
| `docs/creative-direction.md` | **Outdated**: still describes the old panels and intro |
| `README.md` | **Partly outdated** in its homepage walkthrough (old intro and panels) |
