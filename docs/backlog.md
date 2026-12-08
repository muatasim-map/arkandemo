# Backlog

Pending work, highest priority first. Rules and workflow: [../AGENTS.md](../AGENTS.md). Files: [../CODEBASE_MAP.md](../CODEBASE_MAP.md).
When you finish an item, move it to **Done** at the bottom with the date and branch, and update the status table in `AGENTS.md`.

Items needing Arkan's input live in [qa-report.md](qa-report.md). Sound is planned in [todo-sound.md](todo-sound.md).

## Homepage (core focus: refine continuously)

1. **Verify the footer ARKAN ignite** (`src/scripts/site/band.ts`). It was rewritten (baseline spark, letters burn through) and hasn't been checked in a browser.
   *Done when:* it plays once as the footer arrives, falls back cleanly under reduced motion, and has no console errors.
2. **Real-device QA pass.** Test on iOS Safari and Android Chrome: the intro, the hero and film pins, 100vh and toolbar jumps, frame rate, the scope builder fields, and transitions.
   *Done when:* the issues found are fixed or logged here.
3. **AVIF and first-frame preload** for hero and film frames. Encode alongside WebP and preload the first frames.
   *Approval:* ask before installing any encoder.
   *Done when:* LCP and blank frames improve and the build passes.
4. **Floating "Request a Quote" pill.** Show it after the hero, hide it near the Checklist and footer, and make it magnetic for the cursor.
5. **Clients wall hover.** Cyan corner brackets on hover, neighbouring tiles dim. No filters on the logos beyond opacity.
6. **Hero mouse parallax.** A few pixels of depth between the headline and the plant. Desktop only.
7. **Docs refresh:** update the walkthrough in `README.md` and rewrite or retire `docs/creative-direction.md`.

## Arabic

- **Native review of the `/ar/` copy** (`docs/arabic-review.md`: story lines first, then the `// REVIEW` lines). Then decide whether to translate the division and legal pages.
- **Real-device RTL QA** (iOS Safari, Android Chrome): hero index panel and beats, film, cookie bar and WhatsApp button on the left.

## Division pages (5)

8. **Content depth.** Use only the approved copy in `src/data/divisions.ts`. A design pass could add a sticky service index, a scope diagram and stronger section rhythm.
   *Rule:* no invented projects, clients or statistics.
9. **Real imagery** once Arkan supplies photos. Until then, the film stills are illustrative.
10. **Phone check** of the division hero clip (`m` frames) at 375 px.

## Site-wide

11. **Sound** (deferred). Follow `docs/todo-sound.md`. Ask whether Arkan wants sound at all.
12. **Arabic version.** The `data-todo` button exists. A full RTL build is pending scope.
13. **Legal review** of `/privacy`, `/terms` and `/cookies` by Arkan's adviser.
14. **Deployment** target and domain are not decided. `main` is code only.

## Client-supplied (blocked on Arkan)

These are tracked in `qa-report.md`:
- Phone, hours, CR, VAT, LinkedIn and WhatsApp.
- The company profile PDF.
- The official Vision 2030 logo or approval.
- A clean R4 still, then re-run `tools/film.py`.
- Permission to show the client logos.
- Approval of the traced logo outline used in the intro.
- Confirmation that cropping the Flow/Veo watermark is allowed.

## Done

- 2026-12-07, `intro-fuse` (merged to `main`):
  - Lit-fuse intro with the boot log.
  - The desktop fuse tracker.
  - Page transitions, hover scramble and the footer ignite.
  - Division page hero film.
  - Scope builder, tone shifts, tab title and eyebrow scramble.
  - The Natural Earth contact map.
