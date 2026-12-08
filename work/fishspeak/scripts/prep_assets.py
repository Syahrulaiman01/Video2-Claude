# Crop the supplied product lineup into per-product images; flood-fill only the outer white
# background to transparency (product pixels untouched). Clean the logo: crop the screenshot
# edges off and make only the outer black background transparent.
import numpy as np
from PIL import Image, ImageFilter
from collections import deque
import sys, os
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = f"{P}/remotion/public"
os.makedirs(OUT, exist_ok=True)

def flood_bg(rgb, is_bg):
    h, w = is_bg.shape; seen = np.zeros_like(is_bg); q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if is_bg[y, x] and not seen[y, x]: seen[y, x] = 1; q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if is_bg[y, x] and not seen[y, x]: seen[y, x] = 1; q.append((y, x))
    while q:
        y, x = q.popleft()
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ny, nx = y + dy, x + dx
            if 0 <= ny < h and 0 <= nx < w and is_bg[ny, nx] and not seen[ny, nx]:
                seen[ny, nx] = 1; q.append((ny, nx))
    return seen

def holes(is_bg, bg, min_area):
    # enclosed background pockets (e.g. sky seen through a frame) that the border flood cannot reach
    from scipy import ndimage
    lab, n = ndimage.label(is_bg & ~bg.astype(bool))
    sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
    keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s >= min_area])
    return bg | keep

def cutout(img, thr, scale, name, light=True, hole_thr=None):
    a = np.asarray(img.convert("RGB")).astype(np.int16)
    is_bg = (a.min(2) >= thr) if light else (a.max(2) <= thr)
    bg = flood_bg(a, is_bg)
    if hole_thr: bg = holes(a.min(2) >= hole_thr, bg, 250).astype(np.uint8)
    alpha = Image.fromarray(((1 - bg) * 255).astype(np.uint8))
    alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    im = img.convert("RGB").resize((img.width * scale, img.height * scale), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=2))
    alpha = alpha.resize(im.size, Image.LANCZOS)
    im.putalpha(alpha); im.save(f"{OUT}/{name}.png")
    print(name, im.size)

L = Image.open(f"{P}/src/lineup.webp").convert("RGB")
boxes = {"cam": (112, 22, 652, 372), "feeder": (738, 18, 962, 376), "tray": (1036, 82, 1500, 358),
         "laptop": (318, 500, 928, 842), "phone": (1060, 472, 1292, 840)}
for k, b in boxes.items():
    cutout(L.crop(b), 244, 3, k, hole_thr=246 if k in ("cam", "tray") else None)
# plain upscaled crops (white bg kept) of the two screens for zooms
L.crop((398, 520, 850, 785)).resize((452 * 4, 265 * 4), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 70, 2)).save(f"{OUT}/dash_screen.png")
L.crop((1072, 492, 1280, 822)).resize((208 * 5, 330 * 5), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 70, 2)).save(f"{OUT}/wa_screen.png")

# Logo v2 (supplied on white): crop to the artwork with a margin, make only the white background
# (outside only) transparent. Artwork pixels untouched.
G = Image.open(f"{P}/src/logo_v2.webp").convert("RGB")
G = G.crop((327, 46, 1643, 1308))
cutout(G, 246, 1, "logo")
