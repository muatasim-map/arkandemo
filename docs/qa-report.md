# QA report (v2)

Date: 2026-12-06. Checked in Chromium (the Claude desktop browser pane and headless Playwright). Safari, Firefox and real devices are **not yet tested**.

## Verified

| Check | Result |
| :--- | :--- |
| Production build | Passes, 10 pages |
| axe-core (WCAG 2.1 A/AA and best practice) on home, three division pages and the 404, at 1440 and 390, reduced motion | No violations |
| Console errors and failed requests on the homepage | None |
| Homepage at 1440 × 900 | Intro, hero scrub and all 7 beats, clients, 5 panels (draw → fill → full-bleed, stacking, dwell), about, checklist, band, footer |
| Homepage at 390 × 844 | Pinned story with portrait frames, AI caption visible, panels, mobile menu |
| 768 × 1024 and 1920 × 1080 | Hero and panels fit, no horizontal overflow |
| Reduced motion | Static hero poster, panels at their end state, no intro, no smooth scroll, verbs fit their columns |
| Division placeholder pages and 404 | Render on the v2 layout |

## Fixed during this pass

- Division verbs overflowed into the image. They are now sized to fill their column.
- Panel reveals finished after the panel had already been covered. They now finish as the panel settles, followed by a dwell.
- A blank gap appeared after the last panel. A sticky margin cannot dwell, so a spacer replaced it.
- The full-bleed end state left strips of ground showing. The cause was a clip union bug, and each shape now zooms from inside a solid part.
- The custom cursor ring showed at the top-left before the mouse moved.
- The hero chapter index was hard to read over the plant. It now has a dark backing.
- Header buttons collapsed next to the logo on mobile.
- The mobile hero hid the AI caption.
- The footer wordmark was clipped on the right.
- Three contrast issues: steel on concrete, the band eyebrow on crimson, and the division breadcrumb link.
- The reduced-motion CSS caused stale measurements: `0.01ms` transitions became `0s`.

## Open items

1. **Divisions film.** Five Flow/Veo clips scrubbed in one pinned canvas (19 MB desktop, 5.5 MB phone, loaded in passes). Staff uses a cleaned R4 still: replace it with a clean Flow edit and re-run `python -I tools/film.py`. Desktop frames are cropped to the top-left 88.5% to keep the generator's corner mark out of frame: confirm the Flow plan's terms allow this, or re-download clean files and drop the crop.
2. **Vision 2030 logo.** About closes with a Vision 2030 feature panel (ISO beside it). The logo is `public/brand/vision-2030.png`: an unofficial copy (Logowik listing, background removed, cropped, colours untouched), 469 px wide, so it is a stand-in. Replace it with Arkan's own file or the official vector (save as `public/brand/vision-2030.svg`, which takes priority) and have Arkan confirm they are happy for the mark to appear on the site.
3. **Cross-browser and device testing.** Safari and iOS behave differently with `svh`, sticky panels and canvas memory. Firefox needs checking for `@starting-style` (the menu entrance degrades to instant).
4. **Hero weight.** 7.7 MB of frames on desktop and 4.1 MB on mobile, loaded progressively: the first 30 frames, then every 6th, then the rest. Consider AVIF or fewer frames if field data shows slow starts.
5. **Main script.** 164 KB raw, 63 KB gzipped (GSAP with ScrollTrigger, Flip, SplitText and DrawSVG).
6. **Dummy controls.** Arabic, company profile and WhatsApp (see the README).
7. **Client confirmations.** The client list and logo permissions, the Gemini commercial-use terms, the ISO wording and the division copy.
8. **Demo content (src/data/demo.ts).** Visible placeholders until Arkan supplies real values in `company.ts`: phone `+966 5X XXX XXXX` (not clickable), working hours "(sample)", CR `0000000000`, VAT `3XXXXXXXXXXXXXX3`, LinkedIn (toast only). The WhatsApp float only shows the "coming soon" toast: a made-up number could reach a stranger. Set `DEMO = false` to hide every placeholder still unfilled. The address and email are Arkan's own, from the former site.
9. **Legal pages are draft templates.** `/privacy`, `/terms` and `/cookies` describe only what the site does today and carry a "Draft template. Not legal advice" banner. Arkan's legal adviser must review them, and the governing-law line is still open. The cookie bar defaults to Decline: when a live map or analytics is added it must wait for `window.arkanConsent() === 'accepted'`.
10. **Company profile.** The download button serves a blank one-page PDF (`public/company-profile.pdf`). Overwrite it with Arkan's approved profile.
11. **Map.** A stylised outline with the pin on Al Jubail, from the supplied address. No third-party requests.

## Intro: logo outline trace (needs client approval)
- The intro's mark outline is auto-traced from the official raster (`tools/logo_trace.py` -> `src/data/logoTrace.ts`). Wordmarks are sliced from the same raster; no redesign. Ask Arkan for the vector logo to replace the trace.
