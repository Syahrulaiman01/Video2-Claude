# Cut the jersey out of each design board (front, back A/B/C). The shirt is mostly black on a dark set,
# so use a binary rembg mask with holes filled (no alpha matting), keep the largest piece, drop the hanger hook.
import numpy as np, sys
from PIL import Image, ImageFilter
from rembg import remove, new_session
from scipy import ndimage
P = sys.argv[1]; ses = new_session("isnet-general-use")
for k in ["front", "back_a", "back_b", "back_c"]:
    im = Image.open(f"{P}/assets/{k}.webp").convert("RGB").resize((1584, 2000), Image.LANCZOS)
    m = np.array(remove(im, session=ses, only_mask=True)) > 100
    lab, n = ndimage.label(m); sizes = ndimage.sum(m, lab, range(1, n + 1)); m = lab == (np.argmax(sizes) + 1)
    m = ndimage.binary_fill_holes(m)
    w = m.sum(1); top = np.argmax(w > 0.12 * w.max())          # first row that is shirt (collar), not hook
    m[:top] = False
    lab, n = ndimage.label(m); sizes = ndimage.sum(m, lab, range(1, n + 1)); m = lab == (np.argmax(sizes) + 1)
    # the black hem melts into the dark floor: fill the torso row by row, then extend each column to a smooth hem
    H, W = m.shape; ys = np.where(m.any(1))[0]; y0, y1 = ys[0], ys[-1]; ya = int(y0 + 0.55 * (y1 - y0))
    L = np.array([np.argmax(m[y]) if m[y].any() else -1 for y in range(H)]); R = np.array([W - 1 - np.argmax(m[y][::-1]) if m[y].any() else -1 for y in range(H)])
    lo, hi = L[ya], R[ya]
    for y in range(ya, y1 + 1):
        if L[y] >= 0: lo, hi = min(L[y], lo + 2), max(R[y], hi - 2)
        m[y, lo:hi + 1] = True
    cb = np.array([np.where(m[:, x])[0].max() if m[:, x].any() else 0 for x in range(W)])
    xs = np.where(cb > ya)[0]; hem = ndimage.maximum_filter1d(cb, 121); hem = ndimage.uniform_filter1d(hem.astype(float), 61)
    for x in range(xs.min() + 20, xs.max() - 20): m[ya:int(hem[x]) + 1, x] |= True
    a = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
    out = im.convert("RGBA"); out.putalpha(a)
    out = out.crop(a.point(lambda v: 255 if v > 30 else 0).getbbox())
    out.save(f"{P}/rm/public/img/{k}.png"); print(k, out.size, "top", top)
