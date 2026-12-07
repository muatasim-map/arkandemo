"""Trim the client logos supplied by the user to their content box.

Source images have uneven padding, which makes them look mismatched in a grid.
Colours are not altered: each logo keeps its own brand colours.
"""
import sys, os
from PIL import Image, ImageChops

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'clients')
NAMES = {1: 'saudi-aramco', 2: 'sar', 3: 'hyundai-ec', 4: 'sedres',
         5: 'almuzain', 6: 'sisco', 7: 'emkan', 8: 'abunayyan'}

for i, name in NAMES.items():
    im = Image.open(os.path.join(SRC, f'{i}.png')).convert('RGBA')
    white = Image.new('RGBA', im.size, (255, 255, 255, 255))
    flat = Image.alpha_composite(white, im).convert('RGB')
    diff = ImageChops.difference(flat, Image.new('RGB', im.size, (255, 255, 255)))
    box = diff.convert('L').point(lambda v: 255 if v > 18 else 0).getbbox()
    pad = 4
    box = (max(box[0]-pad, 0), max(box[1]-pad, 0), min(box[2]+pad, im.width), min(box[3]+pad, im.height))
    crop = flat.crop(box)
    crop.save(os.path.join(OUT, f'{name}.png'), optimize=True)
    print(name, crop.size)
