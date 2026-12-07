# Divisions film: Flow prompt pack

One continuous camera move through a plant: it starts in the hero's cyan wireframe world and turns into a photoreal night scene at each of the five stops (Maintain → Supply → Fabricate → Staff → Move).
Scroll will scrub it frame by frame, so **smooth, steady, slow camera motion matters more than spectacle**.

## How it's built: 10 stills + 10 clips

1. Make **10 keyframe stills** in Flow (image generation): for each stop, one wireframe still (W) and one photoreal still (R), framed **identically**.
2. Make **10 clips** with *Frames to Video* (start frame → end frame):

| Clip | Start frame | End frame | What happens |
|---|---|---|---|
| 01 | `public/hero/d/f240.webp` (hero's last frame) | W1 | Camera flies down from the overview into the pipe rack |
| 02 | W1 | R1 | Wireframe turns real at **Maintain** |
| 03 | R1 | W2 | Scene returns to wireframe; camera moves to the warehouse |
| 04 | W2 | R2 | Turns real at **Supply** |
| 05 | R2 | W3 | Back to wireframe; move to the workshop |
| 06 | W3 | R3 | Turns real at **Fabricate** |
| 07 | R3 | W4 | Back to wireframe; move to the crew area |
| 08 | W4 | R4 | Turns real at **Staff** |
| 09 | R4 | W5 | Back to wireframe; move to the gate road |
| 10 | W5 | R5-out | Turns real at **Move**, the truck drives out through the gate |

Because each clip begins exactly where the previous one ended, I can join them seamlessly.
If a wireframe-to-real clip (02/04/06/08/10) looks bad, **skip it**: I'll crossfade W → R on the canvas instead.

## Settings (every generation)

- Aspect **16:9**, highest resolution available (1080p), **8 s** clips.
- Model: Veo (highest quality tier you have). Audio off / ignore audio.
- Generate 2–4 takes per clip and keep the best. Pick the take with the **steadiest camera and fewest morphing artefacts**, not the most dramatic one.

## Shared style block (paste at the end of every prompt)

> Night, deep navy-black sky. Cinematic, anamorphic 35mm look, shallow haze, subtle dust in the air. Slow, steady, continuous dolly camera movement, no cuts, no shake, no speed ramps. No visible faces, no readable text, no logos, no brand names, no signage, no watermarks, no flags.

Wireframe stills/clips add:
> Holographic cyan wireframe (#38e0ff glowing lines) on a black ground with a faint grid, like a 3D CAD blueprint. Same visual style as the reference image.

Photoreal stills/clips add:
> Photoreal industrial night photography, warm sodium-vapour lights mixed with cool blue ambient, wet reflective concrete, real materials (painted steel, galvanised pipe, insulation cladding).

**Upload `public/hero/d/f240.webp` as a style reference** for every wireframe still.

---

## Keyframe stills

Keep each W/R pair the same framing: generate W first, then make R by uploading W as the reference with *"same exact camera angle and composition, now photoreal"*.

### Stop 1: Maintain (Operation & Maintenance)
- **W1:** Low three-quarter view along a pipe rack in a gas processing plant: insulated pipelines, valves, a pump skid with a large flange in the foreground, a distillation column rising behind. Rendered as cyan holographic wireframe.
- **R1:** Same exact angle, now photoreal: the pump flange lit by a single portable work light, a technician's gloved hands and a torque wrench at the bolts (no face visible), steam drifting from a line behind.

### Stop 2: Supply
- **W2:** Interior of a large industrial warehouse, camera at eye level looking down a long aisle of tall pallet racking loaded with crates, valve boxes and pipe spools; a forklift parked mid-aisle. Cyan wireframe.
- **R2:** Same angle, photoreal: overhead high-bay lights, shrink-wrapped pallets, flanges and fittings on shelves, the forklift's amber beacon glowing, no people facing camera.

### Stop 3: Fabricate
- **W3:** Fabrication workshop: a welding bay with a large steel pipe spool on stands, a gantry crane overhead, steel plates stacked to one side. Cyan wireframe.
- **R3:** Same angle, photoreal: a welder seen from behind in a helmet and leather jacket, a bright shower of orange sparks lighting the spool, smoke curling in the crane's light.

### Stop 4: Staff (Manpower & Technical Support)
- **W4:** Open yard beside a plant unit at shift change: a line of workers in hard hats and coveralls walking away from camera toward the unit. Cyan wireframe figures.
- **R4:** Same angle, photoreal: crew seen **only from behind** in orange coveralls and white hard hats, reflective strips catching the light, long shadows on wet concrete. No faces.

### Stop 5: Move (Logistics)
- **W5:** The plant's exit road at night: a flatbed truck carrying a large wrapped skid, a security gate with a raised barrier, the desert road beyond. Cyan wireframe.
- **R5-out:** Same angle, photoreal: the truck's headlights on, rolling through the open gate onto the dark desert road, red tail-lights receding, dust in the beams. (Remove any lettering on the truck or gate.)

---

## Clip prompts (Frames to Video)

Each prompt = the line below + the shared style block (+ wireframe or photoreal add-on, whichever matches the **end** frame).

- **01:** The camera glides down from the aerial overview of the wireframe plant and flies low along the pipe rack, settling on the pump skid.
- **02 / 04 / 06 / 08:** The camera keeps creeping slowly forward while the cyan wireframe lines fill in with real materials, light and texture, as if the blueprint becomes the real plant. The transition sweeps across the frame from left to right.
- **03 / 05 / 07 / 09:** The real scene dissolves back into cyan wireframe lines, then the camera rises and travels smoothly through the wireframe plant to the next area, settling on the new view.
- **10:** The wireframe fills in with real materials as the camera follows the flatbed truck; the truck rolls through the open gate and away down the desert road.

## Hand-off

Name the files `clip-01.mp4` … `clip-10.mp4` (and stills `W1.png`, `R1.png`, …), put them in
`arkan-saudi/_source/divisions-film/` and tell me. Missing or rejected clips are fine; tell me which ones and I'll bridge them with crossfades.

## Rules

- Illustrative only. Nothing here may be captioned or implied as a real Arkan site, project or employee.
- No faces, no readable text or logos (re-roll any take that sprouts lettering).
- Check Google's current commercial-use terms for Flow/Veo output before launch (open item in `docs/qa-report.md`).
