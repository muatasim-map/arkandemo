"""Produce faithful, optimised raster logo assets from the official Arkan logo."""
import os
import numpy as np
from PIL import Image

SRC = "raw-logo/logo-500.png"
OUT = "public/brand"
os.makedirs(OUT, exist_ok=True)

im = Image.open(SRC).convert("RGBA")
flat = Image.new("RGBA", im.size, (255, 255, 255, 255))
flat.alpha_composite(im)
p = np.asarray(flat).astype(np.int32)
R, G, B = p[:, :, 0], p[:, :, 1], p[:, :, 2]
mx = p[:, :, :3].max(axis=2); mn = p[:, :, :3].min(axis=2)
sat = mx - mn
lum = (R * 299 + G * 587 + B * 114) // 1000

# Alpha from "how far from white" so edges stay smooth, with no white halo.
alpha = np.clip(255 - mn, 0, 255)
alpha = np.where(sat > 20, np.clip(255 - (mn - sat).clip(0, 255), 0, 255), alpha)
# Un-premultiply against white so colours stay saturated on any background.
a = alpha.astype(np.float64) / 255.0
a_safe = np.where(a < 0.02, 1.0, a)
out = np.empty((p.shape[0], p.shape[1], 4), dtype=np.uint8)
for i in range(3):
    c = (p[:, :, i] - 255.0 * (1 - a_safe)) / a_safe
    out[:, :, i] = np.clip(c, 0, 255).astype(np.uint8)
out[:, :, 3] = alpha.astype(np.uint8)
rgba = Image.fromarray(out, "RGBA")

neutral = (sat <= 55) & (lum < 170) & (alpha > 8)   # the black "ARKAN" + Arabic wordmarks

def variant(word_rgb):
    arr = out.copy()
    arr[neutral, 0] = word_rgb[0]; arr[neutral, 1] = word_rgb[1]; arr[neutral, 2] = word_rgb[2]
    return Image.fromarray(arr, "RGBA")

BOX_FULL = (84, 160, 416, 340)
BOX_MARK = (88, 168, 172, 274)

def emit(img, box, name, widths, pad=0):
    c = img.crop(box)
    if pad:
        bg = Image.new("RGBA", (c.width + pad * 2, c.height + pad * 2), (0, 0, 0, 0))
        bg.alpha_composite(c, (pad, pad)); c = bg
    for w in widths:
        h = round(c.height * w / c.width)
        r = c.resize((w, h), Image.LANCZOS)
        r.save(f"{OUT}/{name}-{w}.png", optimize=True)
        r.save(f"{OUT}/{name}-{w}.webp", quality=92, method=6)
        print(name, w, r.size)

dark_word = variant((9, 11, 16))      # on light backgrounds
light_word = variant((255, 255, 255)) # on dark backgrounds

emit(dark_word, BOX_FULL, "arkan-logo-ink", [1328, 664, 332])
emit(light_word, BOX_FULL, "arkan-logo-light", [1328, 664, 332])
emit(rgba, BOX_MARK, "arkan-mark", [672, 336, 168, 84])

# Favicon / app icons from the mark, padded on the brand night ground.
mark = rgba.crop(BOX_MARK)
for size, name in ((512, "icon-512"), (192, "icon-192"), (180, "apple-touch-icon")):
    canvas = Image.new("RGBA", (size, size), (6, 9, 16, 255))
    inner = round(size * 0.68)
    w = round(mark.width * inner / mark.height)
    canvas.alpha_composite(mark.resize((w, inner), Image.LANCZOS), ((size - w) // 2, (size - inner) // 2))
    canvas.convert("RGB").save(f"public/{name}.png", optimize=True)
    print(name, size)

ico = []
for s in (16, 32, 48):
    canvas = Image.new("RGBA", (s, s), (6, 9, 16, 255))
    inner = round(s * 0.76)
    w = max(1, round(mark.width * inner / mark.height))
    canvas.alpha_composite(mark.resize((w, inner), Image.LANCZOS), ((s - w) // 2, (s - inner) // 2))
    ico.append(canvas.convert("RGB"))
ico[0].save("public/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)], append_images=ico[1:])
print("favicon.ico")
