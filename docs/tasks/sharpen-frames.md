# Task: sharpen the hero and film frames (Real-ESRGAN upscale)

**Status:** approved by the user, not started. Read [../../AGENTS.md](../../AGENTS.md) and [../../CODEBASE_MAP.md](../../CODEBASE_MAP.md) first.
**Branch:** `feat/sharper-frames`. Do not merge into `main`; the user merges.

## Why
The wireframe plant video came from Gemini/Veo at **720p** (`assets-src/hero-source.mp4`, 1280x720, 24 fps, 480 frames, 11.5 MB). The site draws these frames full-screen on a canvas, so on a 1920 px screen it is a 1.5x upscale, and on a retina display 2-3x. Result: soft lines. Fix: upscale each frame once, offline, with an AI upscaler that rebuilds fine lines (lattice towers, handrails, pipe edges).

## Rule check (important)
AGENTS.md bans **live filters, duotone and blend modes on photos in the browser**. This task is **one-off offline image processing** done before the frames are saved. The result still looks like the original, only crisper. That is allowed. Do **not** add any CSS filter or canvas filter to compensate.

## Approvals
The user **approved this one download**: the portable **Real-ESRGAN ncnn Vulkan** Windows build.
- Source: official GitHub releases, `github.com/xinntao/Real-ESRGAN` (asset named like `realesrgan-ncnn-vulkan-<date>-windows.zip`, about 40 MB, includes the models).
- Put it in its **own new empty folder**, `_source/realesrgan/` (git-ignored). Do not run anything from inside that folder's parent; pass paths as arguments.
- Download nothing else. Install no packages. Do not set up MCP servers.
- If the build needs a GPU/Vulkan the machine lacks, stop and tell the user. Do not switch to another tool without asking.

## Scope
1. **Hero frames**: 240 frames, `public/hero/d/f001.webp` to `f240.webp` (desktop, 1280x720). Source: `assets-src/hero-source.mp4`.
2. **Divisions film frames**: `public/divisions/film/d/` (205 frames, 1280x720). Source clips: `_source/divisions-film/*.mp4` and `stills/`. Produced by `tools/film.py` (read it: it reverses Maintain, crossfades Staff to Move, crops the corner watermark with `WM = 0.885`, steps every 2nd frame, then writes WebP quality 60).
3. **Stills**: `public/divisions/film/still/*.webp` (division page and fallback images).
4. **Phone frames** (`public/hero/m/` 500x600 and `public/divisions/film/m/` 600x600) are small and viewed small. **Leave them as they are.**

## Plan
1. Create the branch. Download Real-ESRGAN as above. Confirm it runs on one test image.
2. **Spike first.** Pick 3 frames (one hero frame with the red pipe, one with the lattice tower, one film frame). Upscale 2x with the `realesrgan-x4plus` model (or the anime/line model if it suits wireframes better; compare both on the same 3 frames) and downscale to **1920x1080**. Save before/after crops in `_source/realesrgan/spike/`. Show the user the comparison and **wait for approval** before the full run.
3. After approval, extend `tools/hero_frames.py` (new) and `tools/film.py` (existing) with an `--upscale` step: for each frame, run the upscaler, resize to **1920x1080** with Lanczos, write WebP.
   - **Quality 70, method 6** (the current files are quality 60).
   - Keep the same frame counts, names and ranges (`src/data/film.json` stays valid).
   - Keep the watermark crop in `film.py` **before** upscaling, then cover-fit to 1920x1080.
4. Write the output to the same folders. Keep a backup of the old frames in `_source/frames-backup/` (git-ignored) until the user approves.
5. Update the code that assumes frame size, if any: search `1280`, `720` in `src/scripts/site/hero.ts`, `film.ts`, `division.ts` and `src/pages/divisions/[slug].astro` (the `width`/`height` attributes). Canvases use cover-fit, so aspect ratio (16:9) must not change.
6. Check **payload**: the hero should stay under about **20 MB** total desktop frames and the film under about **18 MB**. Frames load progressively (a first pass, then the rest). If it is too heavy, lower the quality to 64 before dropping resolution.
7. Verify in the browser at 1920x1080 and 1440x900: the hero scrubs smoothly, no visible banding or halos around the red pipe, no stutter while loading, and no console errors. Run `npm run build` (13 pages).
8. Update `AGENTS.md` status, `docs/backlog.md` (move "AVIF and first-frame preload" notes if relevant) and `CODEBASE_MAP.md`.
9. Commit in small steps. Push the branch. **Do not merge into `main`.**

## Done when
- Hero and film desktop frames are 1920x1080, visibly crisper on a 1920 px screen than before (show side-by-side crops).
- Payload within the limits above.
- `npm run build` passes, no console errors, reduced motion unaffected.
- The user has approved the spike comparison **before** the full run.

## Do not
- Add CSS or canvas filters, sharpening shaders or blend modes at runtime.
- Touch phone frames, the film's stop structure, or the watermark crop.
- Invent or regenerate imagery. Only upscale the existing frames.
- Merge into `main` or deploy.
