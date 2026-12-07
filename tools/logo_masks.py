"""Split the raster Arkan logo into clean 1-bit masks ready for vector tracing."""
import json, os
from collections import deque
import numpy as np
from PIL import Image

SRC = "raw-logo/logo-500.png"
OUT = "raw-logo/masks"
SCALE = 6
os.makedirs(OUT, exist_ok=True)

im = Image.open(SRC).convert("RGBA")
flat = Image.new("RGBA", im.size, (255, 255, 255, 255))
flat.alpha_composite(im)
rgb = flat.convert("RGB")

# Tight bounding box of the artwork (non-white)
a = np.asarray(rgb).astype(np.int16)
ink = ~((a[:, :, 0] > 244) & (a[:, :, 1] > 244) & (a[:, :, 2] > 244))
ys, xs = np.nonzero(ink)
box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
print("artwork bbox", box)

art = rgb.crop(box)
W, H = art.size
big = art.resize((W * SCALE, H * SCALE), Image.LANCZOS)
big.save(f"{OUT}/_art-big.png")
p = np.asarray(big).astype(np.int16)
R, G, B = p[:, :, 0], p[:, :, 1], p[:, :, 2]
mx = p.max(axis=2); mn = p.min(axis=2)
sat = mx - mn
lum = (R * 299 + G * 587 + B * 114) // 1000

red   = (sat > 55) & (R > mx - 1) & (R - G > 45) & (R - B > 45)
blue  = (sat > 45) & (B > mx - 1) & (B - R > 25)
black = (sat <= 60) & (lum < 150)

def components(mask, min_px=40):
    h, w = mask.shape
    seen = np.zeros_like(mask, dtype=bool)
    out = []
    for sy in range(h):
        row = mask[sy]
        if not row.any():
            continue
        for sx in np.nonzero(row & ~seen[sy])[0]:
            q = deque([(sy, sx)]); seen[sy, sx] = True
            px = []
            while q:
                y, x = q.popleft(); px.append((y, x))
                for dy, dx in ((1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)):
                    ny, nx = y + dy, x + dx
                    if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True; q.append((ny, nx))
            if len(px) >= min_px:
                arr = np.array(px)
                out.append({"pixels": arr, "n": len(px),
                            "y0": int(arr[:,0].min()), "y1": int(arr[:,0].max()),
                            "x0": int(arr[:,1].min()), "x1": int(arr[:,1].max())})
    out.sort(key=lambda c: -c["n"])
    return out

def save(mask, name):
    img = Image.fromarray(np.where(mask, 0, 255).astype(np.uint8), "L")
    img.save(f"{OUT}/{name}.png")
    return f"{OUT}/{name}.png"

meta = {"scale": SCALE, "art_size": [big.size[0], big.size[1]], "parts": {}}

for label, mask in (("red", red), ("blue", blue), ("black", black)):
    comps = components(mask)
    print(label, "components:", [(c["n"], c["x0"], c["x1"], c["y0"], c["y1"]) for c in comps[:6]])
    for i, c in enumerate(comps[:6]):
        m = np.zeros_like(mask); m[c["pixels"][:,0], c["pixels"][:,1]] = True
        # mean colour of this component
        cols = p[c["pixels"][:,0], c["pixels"][:,1]]
        meta["parts"][f"{label}{i}"] = {
            "n": c["n"], "bbox": [c["x0"], c["y0"], c["x1"], c["y1"]],
            "mean": [int(v) for v in cols.mean(axis=0)],
        }
        save(m, f"{label}{i}")
    # combined mask too
    save(mask, f"{label}-all")

json.dump(meta, open(f"{OUT}/meta.json", "w"), indent=1)
print(json.dumps(meta["parts"], indent=1))
