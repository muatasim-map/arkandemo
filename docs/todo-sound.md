# To do later: site-wide sound

Decided during the intro "lit fuse" grilling: ship the intro silent for now, add sound site-wide later.

## Scope
- **Header toggle**: a small SOUND ON / OFF control in the header, off by default, choice saved in `localStorage`.
  Browsers block audio until the visitor interacts, so nothing plays before the toggle is used.
- **Generated in code**: Web Audio API synthesis only (no audio files to license or download).
- **Intro**: fuse hiss (filtered noise that rises with the burn), ignition thump (low sine drop + noise burst).
  Only plays if sound was already switched on in an earlier visit and the browser allows it.
- **UI ticks**: soft tick on button / link hover, a click on press, a low whoosh on the divisions film stop changes.
- **Respect**: no sound under `prefers-reduced-motion`; volume capped low; one shared `AudioContext`.

## Open questions
- Does Arkan want sound at all on a corporate site? (Ask before building.)
- Mobile: hide the toggle on phones, or keep it?
