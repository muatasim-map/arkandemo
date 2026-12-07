"""
Cut the divisions film into scroll-scrubbed WebP frames.

  python -I tools/film.py

Sources live in _source/divisions-film/ (Flow/Veo clips, 1920x1080, 24 fps).
Writes public/divisions/film/{d,m}/fNNN.webp, the per-stop stills in
public/divisions/film/still/, and src/data/film.json (frame ranges per stop).

Stop order follows src/data/home.ts panels: Maintain, Fabricate, Supply, Staff, Move.
"""
import json, shutil, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "_source" / "divisions-film"
OUT = ROOT / "public" / "divisions" / "film"
D_SIZE = (1280, 720)          # desktop: same as the hero frames
M_SIZE = (600, 600)           # phones: square crop, drawn in the top half (copy sits below)
M_FOCUS = 0.6                 # subjects sit right of centre (text is on the left)
D_STEP = 2                    # 12 fps is enough once the scrub is smoothed
M_STEP = 3                    # phones: every 3rd frame (8 fps)


def frames(clip: str, tmp: Path) -> list[Image.Image]:
    d = tmp / clip
    d.mkdir()
    subprocess.run(["ffmpeg", "-v", "error", "-i", str(SRC / clip), str(d / "%03d.png")], check=True)
    return [Image.open(p).convert("RGB") for p in sorted(d.glob("*.png"))]


WM = 0.885   # desktop frames keep the top-left 88.5%, which leaves the generator's corner mark out of frame


def wm_crop(img: Image.Image) -> Image.Image:
    return img.crop((0, 0, round(img.width * WM), round(img.height * WM)))


def cover(img: Image.Image, size: tuple[int, int]) -> Image.Image:
    w, h = size
    s = max(w / img.width, h / img.height)
    r = img.resize((round(img.width * s), round(img.height * s)), Image.LANCZOS)
    x = round((r.width - w) * 0.5)
    y = round((r.height - h) * 0.5)
    return r.crop((x, y, x + w, y + h))


def portrait(img: Image.Image) -> Image.Image:
    cw = round(img.height * M_SIZE[0] / M_SIZE[1])
    x = round((img.width - cw) * M_FOCUS)
    return img.crop((x, 0, x + cw, img.height)).resize(M_SIZE, Image.LANCZOS)


def main():
    tmp = Path(tempfile.mkdtemp())
    try:
        maintain = frames("maintain.mp4", tmp)[::-1]   # generated real -> wire; play it backwards
        fabricate = frames("fabricate.mp4", tmp)
        supply = frames("supply.mp4", tmp)
        sm = frames("staff-move.mp4", tmp)
        # Staff: the wireframe crew, then a crossfade into the real crew still.
        split = 28
        r4 = cover(Image.open(SRC / "stills" / "R4.webp").convert("RGB"), sm[0].size)
        fade = []
        for k in range(1, 25):
            t = k / 24
            t = t * t * (3 - 2 * t)
            fade.append(Image.blend(sm[split - 1], r4, t))
        staff = sm[:split] + fade
        move = sm[split:]

        stops = [("maintain", maintain), ("fabricate", fabricate), ("supply", supply), ("staff", staff), ("move", move)]
        # Empty the folders rather than removing them (the dev server may be watching).
        for sub in ("d", "m", "still"):
            (OUT / sub).mkdir(parents=True, exist_ok=True)
            for f in (OUT / sub).glob("*.webp"):
                f.unlink()

        meta, n_d, n_m = [], 0, 0
        for name, seq in stops:
            d0, m0 = n_d, n_m
            for i, im in enumerate(seq):
                # Every stop keeps its first and last frame.
                end = i == len(seq) - 1
                if i % D_STEP == 0 or end:
                    n_d += 1
                    cover(wm_crop(im), D_SIZE).save(OUT / "d" / f"f{n_d:03d}.webp", quality=60, method=6)
                if i % M_STEP == 0 or end:
                    n_m += 1
                    portrait(im).save(OUT / "m" / f"f{n_m:03d}.webp", quality=60, method=6)
            last = seq[-1]
            cover(wm_crop(last), (1600, 900)).save(OUT / "still" / f"{name}.webp", quality=74, method=6)
            portrait(last).save(OUT / "still" / f"{name}-m.webp", quality=72, method=6)
            meta.append({"name": name, "d": [d0, n_d - d0], "m": [m0, n_m - m0]})
            print(f"{name:10s} desktop {d0:3d}+{n_d - d0:3d}  phone {m0:3d}+{n_m - m0:3d}")

        (ROOT / "src" / "data" / "film.json").write_text(
            json.dumps({"d": n_d, "m": n_m, "stops": meta}, indent=2) + "\n", encoding="utf-8")
        print("total", n_d, n_m)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    sys.exit(main())
