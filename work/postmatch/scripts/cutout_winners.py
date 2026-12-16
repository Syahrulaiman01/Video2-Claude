# Winner photos: remove the background (players + rackets kept), trim to the alpha bounding box.
import os, sys
from PIL import Image
from rembg import remove, new_session
import numpy as np
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ses = new_session("isnet-general-use")
# XD2: Rol's right elbow touches the next player's arm. Cut along a smooth contour: sleeve edge, then a
# rounded elbow cap, with a soft 2 px edge (photo coords, before the bbox crop).
def shape_xd2(a):
    h, w = a.shape; yy = np.arange(h)[:, None].astype(float); xx = np.arange(w)[None, :].astype(float)
    bound = np.full(h, 1e9)
    bound[300:428] = 697
    ys = np.arange(428, 502); bound[428:502] = 688 + 13 * np.sqrt(np.clip(1 - ((ys - 465) / 37.0) ** 2, 0, 1))
    bound[502:620] = 688
    k = np.clip((bound[:, None] - xx) / 2.0 + 0.5, 0, 1)
    a[:] = (a * k).astype(np.uint8)
# MD2: colour keys inside small boxes (photo coords before the bbox crop is applied below)
def key_md2(a, rgb):
    R, G, B = [rgb[..., i].astype(int) for i in range(3)]
    def box(x0, y0, x1, y1, cond):
        sub = cond[y0:y1, x0:x1]; a[y0:y1, x0:x1][sub] = 0
    edge = np.interp(np.arange(170, 234), [170, 196, 203, 210, 234], [334, 333, 327, 321, 320])
    for j, y in enumerate(range(170, 234)):                    # spectator's face/hijab beside Ammar's ear and jaw
        x0 = int(edge[j]); a[y, x0:360] = 0; a[y, x0 - 1] = a[y, x0 - 1] // 2
    white = (np.minimum(np.minimum(R, G), B) > 120) & ((np.maximum(np.maximum(R, G), B) - np.minimum(np.minimum(R, G), B)) < 70)
    maroon = (R > 100) & (G < 100) & (B < 105)
    box(380, 495, 416, 612, white)                             # net tape between torso and right arm
    box(385, 600, 425, 640, white | maroon)
    box(100, 530, 130, 612, white)                             # net tape by the left arm
    box(100, 598, 130, 625, white | maroon)
for k in ["md1", "md2", "xd1", "xd2"]:
    im = Image.open(f"{P}/rm/public/img/w_{k}.jpg").convert("RGB")
    cut = remove(im, session=ses, alpha_matting=True, alpha_matting_foreground_threshold=240, alpha_matting_background_threshold=15)
    if k == "md2":
        arr = np.array(cut); key_md2(arr[..., 3], np.array(im)); cut = Image.fromarray(arr)
    if k == "xd2":
        arr = np.array(cut); shape_xd2(arr[..., 3]); cut = Image.fromarray(arr)
    bb = cut.getchannel("A").point(lambda v: 255 if v > 30 else 0).getbbox()
    cut.crop(bb).save(f"{P}/rm/public/img/wc_{k}.png")
    print(k, im.size, bb)

# manual clean-up of background leftovers (boxes in cut-out pixels): a spectator behind Bader, the net tape,
# a sliver of the next player at the XD2 edge, a stray blob by Ammar's ear. Then drop tiny islands.
import numpy as np
from scipy import ndimage
ERASE = {"md1": [(60, 0, 148, 160), (300, 392, 368, 412), (688, 400, 715, 425)]}
for k, boxes in ERASE.items():
    p = f"{P}/rm/public/img/wc_{k}.png"; im = np.array(Image.open(p))
    for x0, y0, x1, y1 in boxes: im[y0:y1, x0:x1, 3] = 0
    lab, n = ndimage.label(im[..., 3] > 30); sizes = ndimage.sum(np.ones(lab.shape), lab, range(1, n + 1))
    for i, s in enumerate(sizes, 1):
        if s < 2000: im[lab == i, 3] = 0
    Image.fromarray(im).save(p)

# XD1 / XD2: put the man on the left and the woman on the right so the photo order matches the names
# (each player is moved as a whole, never mirrored, so jersey text and logos stay the right way round)
def swap_sides(k):
    p = f"{P}/rm/public/img/wc_{k}.png"; im = np.array(Image.open(p)); a = im[..., 3] > 30
    col = a.sum(0); w = len(col); j = min(range(int(w * 0.3), int(w * 0.7)), key=lambda x: col[x])
    L, R = im[:, :j], im[:, j:]
    def xr(x): c = np.where((x[..., 3] > 30).any(0))[0]; return c.min(), c.max() + 1
    l0, l1 = xr(L); r0, r1 = xr(R); gap = max(10, (r0 + j) - l1)
    L, R = L[:, l0:l1], R[:, r0:r1]
    out = np.zeros((im.shape[0], R.shape[1] + gap + L.shape[1], 4), np.uint8)
    out[:, :R.shape[1]] = R; out[:, R.shape[1] + gap:] = np.maximum(out[:, R.shape[1] + gap:], L)
    Image.fromarray(out).save(p); print(k, "swapped at", j, "gap", gap)
for k in ("xd1", "xd2"): swap_sides(k)

# XD2: replace Rol with the solo photo supplied by the user (assets/rol_solo.jpg), keep Fatin from the pair photo.
from PIL import ImageFile
ImageFile.LOAD_TRUNCATED_IMAGES = True
def replace_xd2_man(scale=0.9, gap=20):
    p = f"{P}/rm/public/img/wc_xd2.png"; im = np.array(Image.open(p)); H = im.shape[0]
    col = (im[..., 3] > 30).sum(0); w = len(col); j = min(range(int(w * 0.3), int(w * 0.7)), key=lambda x: col[x])
    F = im[:, j:]; c = np.where((F[..., 3] > 30).any(0))[0]; F = F[:, c.min():c.max() + 1]      # Fatin
    src = Image.open(f"{P}/assets/rol_solo.jpg").convert("RGB").crop((0, 0, 508, 926))           # drop grey bar at bottom
    cut = remove(src, session=ses, alpha_matting=True, alpha_matting_foreground_threshold=240, alpha_matting_background_threshold=15)
    a = np.array(cut); R_, G_, B_ = [a[..., i].astype(int) for i in range(3)]
    a[..., 3][(G_ > R_ + 12) & (G_ > B_ + 8)] = 0                                                 # green court showing between arm and torso
    lab, n = ndimage.label(a[..., 3] > 30); s = ndimage.sum(np.ones(lab.shape), lab, range(1, n + 1))
    a[..., 3][np.isin(lab, [i for i, v in enumerate(s, 1) if v < 2000])] = 0
    cut = Image.fromarray(a); cut = cut.crop(cut.getchannel("A").point(lambda v: 255 if v > 30 else 0).getbbox())
    cut = cut.resize((round(cut.width * scale), round(cut.height * scale)), Image.LANCZOS)
    if cut.height > H: cut = cut.crop((0, 0, cut.width, H))
    out = Image.new("RGBA", (cut.width + gap + F.shape[1], H), (0, 0, 0, 0))
    out.alpha_composite(cut, (0, H - cut.height)); out.alpha_composite(Image.fromarray(F), (cut.width + gap, 0))
    out.save(p); print("xd2 man replaced", out.size)
replace_xd2_man()
