# AGENTS.md: Arkan Saudi website (v2)

Read this first. It is the entry point for any coding agent (Codex, Antigravity, Claude Code, others).
Then use **[CODEBASE_MAP.md](CODEBASE_MAP.md)** to find files, and **[docs/backlog.md](docs/backlog.md)** for what to do next.

## 0. Are you in the right place?

- The live project is **this folder**, `arkan-saudi/`. Git repo: `github.com/muatasim-map/arkandemo`, default branch `main`.
- The **parent folder** (`New nandu website/`) holds the **old v1 static site** (`index.html`, `assets/`, `functions/`, `gallery.html`). It is **legacy, reference only. Do not edit it** unless the user asks.
- `_archive/` (git-ignored) holds older v2 experiments. `_source/` (git-ignored) holds large source clips and downloads. Neither is built.

## 1. What this is

Corporate site for **Arkan Saudi (Arkan Al Tessa for Operation & Maintenance)**, Al Jubail, Saudi Arabia.
It's a static **Astro 7** multi-page site with **GSAP 3.15** (ScrollTrigger, Flip, SplitText, DrawSVG) and **Lenis** smooth scroll.
There is no CMS, no client framework and no backend. The goal is Awwwards-calibre visuals. Some buttons are deliberately dummy (`data-todo`).

```powershell
npm install
npm run dev        # or: astro dev --background  (then: astro dev stop | status | logs)
npm run build      # must pass before any change is called done (13 pages)
npm run preview
```

Astro docs: https://docs.astro.build (routing, components, styling guides).

## 2. Binding rules (never break these)

1. **No invented facts.** Never invent company history, years, clients, certifications, projects, testimonials, statistics, employee counts, office locations, contact details, equipment ownership or safety records. `src/data/company.ts` is the single source of truth: *"Never fill an empty field with an invented value."* Placeholders live only in `src/data/demo.ts` and must look like placeholders.
2. **Imagery honesty.** Never present stock or AI images as real Arkan staff, facilities or projects. Do not add visible "AI illustration" captions either. Disclosure is in `/terms` and `docs/imagery.md`.
3. **No filters on photos.** No duotone, CSS filters or blend modes on photographs or film frames. Logos, SVG and canvas effects are fine.
4. **Pinned sections:** only the **hero** and the **divisions film** may pin. Do not add new pinned or scroll-jacked sections.
5. **Do not register GSAP ScrollSmoother.** Lenis is the smooth scroller.
6. **Ask before** downloading files, installing packages or skills, or adding third-party requests. List each file or package and its source, then wait for the user's OK. Do not install or configure MCP servers.
7. **No fake delivery.** There is no form backend. Enquiry actions open the visitor's own email app (`mailto:`). Never claim an enquiry was sent or received.
8. **Reduced motion always works.** `html.motion-off` means a static, readable page. No intro, no particles, no scrubbing.
9. **Client approvals pending:** Vision 2030 logo use, the traced logo outline in the intro, and the Flow/Veo film imagery. Don't extend their use without flagging it.

## 3. Status

**The homepage is the core focus.** Keep refining it: polish, performance and real-device behaviour.

| Area | State | Notes and next step |
|---|---|---|
| Homepage: intro "lit fuse" (~8 s) | Done | Fuse burn, 8-line boot log, flash, logo ignite, Flip to header. Tune in `intro.ts` `T_*` constants. |
| Homepage: hero (pinned, 240-frame scrub) | Done | Headline word cycles. |
| Homepage: divisions film (pinned, 5 stops) | Done | R4 still needs a clean version from the client. |
| Homepage: fuse scroll tracker (desktop) | Done | Hidden at 860 px and below, by the user's decision. |
| Homepage: scope builder (Checklist) | Done | mailto only. |
| Homepage: contact map (Natural Earth) | Done | Regenerate with `tools/map_ksa.py`. |
| Homepage: section seams, eyebrow scramble, tab title | Done | `seams.ts`: desktop curtains at hero -> clients and intro -> film (orange/cyan line), scroll-scrubbed tone washes elsewhere and on phones. |
| Site-wide: cursor, page transitions, hover scramble, footer ARKAN ignite | Done | Page transitions: native cross-document morphs (film stop / next-division card into the division hero) in Chrome, Edge, Safari 18.2+; the night panel wipe elsewhere (`transition.ts`). Footer ignite (`band.ts`) was rewritten. Verify it in the browser. |
| Arabic home page (`/ar/`) | Draft | Right-to-left home page only; other pages stay English. Copy is an unreviewed draft in `src/i18n/ar.ts` (review list: `docs/arabic-review.md`). English string is the key, so a missing key falls back to English. Noto Kufi Arabic (123 KB) for headlines, Plex Sans Arabic for body, Western digits. Artwork does not mirror. Scramble effects skip Arabic text. Needs a native-speaker read before launch. |
| WhatsApp / social share cards | Done | Division pages have their own cards (`public/og/<slug>.jpg`: film verb, division name, the four approved service names, the division's own film still). The home and `/ar/` cards are below. |
| WhatsApp / social share cards (home, AR) | Done | `public/og.jpg` (EN) and `public/og-ar.jpg` (AR, mirrored): split card, brand panel plus one untouched frame, the hero plant blueprint (`public/hero/running.webp`). About 95 KB each (WhatsApp skips large images). Rebuild with `node tools/og.mjs`; source frame in `tools/og-src/`. The plant is a generated render, as in the hero. WhatsApp caches previews, so refresh with a debugger or send to a new chat after deploy. |
| Division pages (5) | Partial | Hero film clip and entrance done, placeholder marker removed. Pending: deeper content, real imagery, design pass. |
| Legal pages | Draft | Templates with a banner. They need legal review. |
| Sound | Pending | Plan in `docs/todo-sound.md`. Ask the client first. |
| Real-device QA, AVIF re-encode | Pending | See the backlog. |
| Client-supplied data | Pending | Phone, hours, CR, VAT, LinkedIn, WhatsApp, profile PDF, official logos. See `docs/qa-report.md`. |

Full prioritised list: **[docs/backlog.md](docs/backlog.md)**.

## 4. Workflow

1. **Branch per change:** `feat/<name>` or `fix/<name>`. Never commit straight to `main`; `main` is the live site.
2. **Big visual or UX changes:** start with a short decision round. Ask one question at a time, give your recommendation, and build only after the user confirms.
3. **Before calling it done:**
   - `npm run build` passes.
   - The change is checked in a browser at desktop width and at **375 px**.
   - There are no console errors.
   - The reduced-motion path still works.
4. **Update the docs:** the status table above, `docs/backlog.md`, and `CODEBASE_MAP.md` if files were added or renamed.
5. **Push your branch.** Merge into `main` **only when the user says so**.
6. **Generated files:** never hand-edit `src/data/film.json`, `src/data/logoTrace.ts` or `src/data/ksaMap.ts`. Re-run their tool (see the map).

## 5. Dev tricks and gotchas (learned the hard way)

- **The intro plays once per session.** To replay it, run `sessionStorage.clear()` and reload. To skip it, run `sessionStorage.setItem('arkan-intro','1')`.
- **Inspect the intro frame by frame:** open `/?introhold` in dev. The timeline is paused. Then call `window.__introTl.seek(t, false)`. `window.__gsap.ticker.tick()` advances one frame by hand. Both hooks are dev only.
- **Background or hidden browser tabs freeze `requestAnimationFrame`.** GSAP timelines won't advance. Step frames manually, or keep the tab visible.
- **Lenis fights scripted scrolling.** A `window.scrollTo` jump gets smoothed back. Use `element.scrollIntoView()` and wait, or test triggers with IntersectionObserver-based code.
- **A global `max-width: 100%` squashes canvases** inside zero-width parents. Give fixed canvases an explicit `max-width: none` and a sized parent.
- **One element, one SplitText.** `band.ts` already splits `.ft__word` with `autoSplit`. Don't split it again elsewhere, because the re-split wipes your styles.
- **GSAP on SVG `<g>`:** `y`/`x` tweens overwrite the group's `transform` attribute. Animate an inner group instead (see `.rc__drop` in `Contact.astro`).
- **GSAP plus CSS transforms:** if CSS sets `translateY(100%)`, set `y: 0` together with `yPercent` in GSAP, or the offsets stack.
- **Windows:** CRLF warnings on commit are harmless (`.gitattributes` marks binaries). Run Python tools with `python -I`.
