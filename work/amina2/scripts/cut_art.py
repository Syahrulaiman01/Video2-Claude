# Cut Cikgu Amina (model art) and Noori out of the supplied white-background artwork
import os, numpy as np
from PIL import Image, ImageFilter
from collections import deque
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
im = Image.open(f"{P}/src/amina_noori_art.webp").convert("RGB")
art = im.crop((0, 860, im.width, im.height)); a = np.asarray(art).astype(int); H, W, _ = a.shape
# background: flood fill near-white from the borders
white = (a.min(2) > 226) & (a.max(2) - a.min(2) < 22)
bg = np.zeros((H, W), bool); dq = deque()
for x in range(W): dq.extend([(0, x), (H - 1, x)])
for y in range(H): dq.extend([(y, 0), (y, W - 1)])
while dq:
    y, x = dq.popleft()
    if y < 0 or y >= H or x < 0 or x >= W or bg[y, x] or not white[y, x]: continue
    bg[y, x] = True; dq.extend(((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)))
fg = ~bg
r, g, b = a[..., 0], a[..., 1], a[..., 2]
purple = (b > g + 25) & (r > g)            # hijab, dress, tablet
skin = (r > 200) & (g > 150) & (b > 120) & (r - b > 30) & (r - b < 120) & ~((r > 230) & (g > 200) & (b < 140))
yellowgreen = (g > 140) & (b < 150) & ~purple  # Noori body, leaves, spark lines
np.save(f"{P}/scripts/_masks.npy", np.stack([fg, purple, yellowgreen]))
Image.fromarray((fg * 255).astype(np.uint8)).save(f"{P}/scripts/_fg.png")
Image.fromarray((yellowgreen * 255).astype(np.uint8)).save(f"{P}/scripts/_yg.png")
print(W, H)

# ---------- split Noori from Cikgu Amina: grow from seeds on Noori's yellow body + green leaves ----------
import colorsys
hsv = np.asarray(art.convert("HSV")).astype(int)  # PIL hue 0-255
hue = hsv[..., 0] * 360 / 255; sat = hsv[..., 1] / 255; val = hsv[..., 2] / 255
cand = fg & (hue > 34) & (hue < 150) & (sat > 0.18) & (val > 0.45)
seeds = [(1650 - 860, 1100), (1450 - 860, 950), (1300 - 860, 1000), (1350 - 860, 1050), (1550 - 860, 1150)]
noori = np.zeros((H, W), bool); dq = deque(seeds)
while dq:
    y, x = dq.popleft()
    if y < 0 or y >= H or x < 790 or x >= W or noori[y, x] or not cand[y, x]: continue
    noori[y, x] = True; dq.extend(((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)))
outside = np.zeros((H, W), bool); dq = deque()
for x in range(W): dq.extend([(0, x), (H - 1, x)])
for y in range(H): dq.extend([(y, 0), (y, W - 1)])
while dq:
    y, x = dq.popleft()
    if y < 0 or y >= H or x < 0 or x >= W or outside[y, x] or noori[y, x]: continue
    outside[y, x] = True; dq.extend(((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)))
noori = ~outside
nm = Image.fromarray((noori * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(7))
noori_d = (np.asarray(nm) > 0) & fg
amina = fg & ~noori_d
# spark lines right of Noori belong with Noori
lines = fg & (np.arange(W)[None, :] > 1150) & (np.arange(H)[:, None] < 720)
noori_d |= lines; amina &= ~lines
def save(mask, name, blur=0.8):
    al = Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(blur))
    o = art.convert("RGBA"); o.putalpha(al); o = o.crop(al.getbbox()); o.save(f"{P}/hf/assets/img/{name}.png"); print(name, o.size)
def largest(mask):
    seen = np.zeros(mask.shape, bool); best = None
    ys, xs = np.nonzero(mask[::4, ::4]); 
    for y0, x0 in zip(ys * 4, xs * 4):
        if seen[y0, x0] or not mask[y0, x0]: continue
        comp = []; dq = deque([(y0, x0)]); seen[y0, x0] = True
        while dq:
            y, x = dq.popleft(); comp.append((y, x))
            for yy, xx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if 0 <= yy < H and 0 <= xx < W and mask[yy, xx] and not seen[yy, xx]: seen[yy, xx] = True; dq.append((yy, xx))
        if best is None or len(comp) > len(best): best = comp
    out = np.zeros(mask.shape, bool); c = np.array(best); out[c[:, 0], c[:, 1]] = True
    return out
amina = largest(amina)
save(noori_d, "noori_model")
save(amina, "amina_model")
