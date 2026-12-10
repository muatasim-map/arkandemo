# Creative direction (v2)

## Concept: the stoppage

Every Arkan service exists because of one moment: a line goes down. The homepage tells that story once, in the hero, and the rest of the page is the answer to it.

> A line goes down. The part is on the road. The crew is on site. The fix is made and fitted. The line runs again.

Each beat names the division that owns it, so by the end of the hero a visitor has met all five divisions without a services grid. The divisions section then gives each one a full screen.

## Type

One family carries the voice: **Archivo**, a variable font with a width axis from 62% to 125%. The system rests on that width contrast.

- Fixed text is condensed and heavy (headlines at 72–88% width, weight 800).
- Moving or emphasised words are fully expanded and light (125%, weight 300). Examples are the hero's kinetic word, `<em>` inside headings, and the 404 page's second line.
- Width itself is animated. The hero word changes from 62 to 125. Division verbs open from 62 to 125 as their panel slides in. The crimson band widens from 62 to 100.
- **IBM Plex Mono** carries labels, indexes and captions. **IBM Plex Sans Arabic** sets the Arabic tagline.

Division verbs are sized to fill their column exactly (`panels.ts`, `fitVerbs`). Each verb gets its own size, so MOVE is large and FABRICATE is smaller, and the column edge stays crisp.

## Colour and grounds

Light-first. The paper grounds (`--paper #f3f1ec`, `--paper-2`, `--concrete`) carry most of the page. Dark navy chapters open and close it: the hero at night, the footer bookend, and the navy, steel and ink division panels.

Signal colours are used sparingly. Cyan (`#3ca8e0`) marks action and the live state. Crimson (`#ce0a26`) marks the fault and the closing band.

The header reads the tone of the section under it (`data-tone`) and swaps between the light and ink logos.

## Motion inventory

| Effect | Where | Trigger | Reduced motion |
| :--- | :--- | :--- | :--- |
| Logo intro and Flip into the header | First visit per session | Page load, skippable | Off |
| Smooth scroll (Lenis on the GSAP ticker) | Whole site | Always | Off (native scroll) |
| Scrubbed 240-frame plant | Hero, pinned for 6 screens (5 on mobile) | Scroll | Static poster frame |
| Kinetic headline word, width 62 → 125 | Hero | Every 2.6 s while at the top | Static "running." |
| Story beats and chapter index | Hero | Scroll position, or clicking a chapter | Hidden. The sectors appear on the page instead. |
| Outline draw → image fill → full-bleed zoom | Division panels | Scroll, scrubbed | End state shown |
| Verb width 62 → 125, column rises | Division panels | Scroll, scrubbed | End state shown |
| Stacking: the earlier panel sinks and shades | Division panels | Next panel arriving | Panels still stack (CSS sticky), with no sink |
| Line-by-line mask reveal | Section headings (`data-split`) | Entering view, once | Off |
| Word-by-word fill | About statement (`data-fill`) | Scroll, scrubbed | Off (full colour) |
| Band width 62 → 100 | Crimson band | Scroll, scrubbed | Off |
| Wordmark letters rise | Footer | Scroll, scrubbed | Off |
| Text roll on hover | Buttons and links | Hover (fine pointers only) | Instant |
| Custom cursor: dot and ring, with "Open" or "Soon" labels | Fine pointers | Pointer move | Off |
| Menu wipe and staggered items | Mobile menu | Open | Instant |

Easing follows Emil Kowalski's curves: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` and `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`. Pressed controls scale to 0.97.

Only `prefers-reduced-motion` turns motion off. Low-core devices are not downgraded. That rule was removed because it disabled Lenis and ScrollTrigger on ordinary laptops.

## Imagery

- The hero is an AI-generated wireframe plant (Gemini). It is captioned on every page where it appears, mobile included: "AI-generated illustration · not an Arkan facility".
- Photographs stay in natural full colour. There is no duotone, colour wash, blend-mode overlay or CSS filter grading on photos. The brand palette applies only to type, UI, linework and generated graphics.
- Only the hero gets the pinned, fullscreen treatment. No second photo section repeats it.
- The share cards (`public/og.jpg`, `public/og-ar.jpg`) pair the brand panel with one untouched still from the generated container clip. The still is generated imagery, not an Arkan facility; it falls under the pending client approval for generated film imagery. Source frame: `tools/og-src/container.jpg`.

## Decisions and limitations

- **Kinetic words.** The words are running, equipped, supplied, staffed and moving. "Fabricated" was dropped because "We keep Saudi industry fabricated" is ungrammatical.
- **Handoff from hero to story.** The kinetic word fades and lifts out as the story starts. It does not Flip into the first beat. A Flip of a word changing width inside a pinned, scrubbed section was unreliable.
- **Panel triggers.** Panels use `position: sticky`, so every ScrollTrigger is measured from the non-sticky stack plus each panel's slot, never from the panel itself. Each panel holds for a 55svh dwell before the next one arrives. The last panel's dwell is a spacer, because a sticky element cannot hold through its own margin.
- **Full-bleed end state.** Each clip shape zooms 24× about a point inside a solid part of the shape. A second full-frame rectangle in the same clipPath cancelled the shape out in Chrome, so it was not used.
- **The reduced-motion CSS** sets transitions to `0s`, not `0.01ms`. With a positive duration, every style change becomes a transition, and synchronous measurements read stale values.
- **The WebGL ripple** on photos is planned but not built. It waits for the real photographs (see `docs/imagery.md`).
