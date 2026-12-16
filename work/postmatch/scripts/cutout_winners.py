# Winner photos: remove the background (players + rackets kept), trim to the alpha bounding box.
import os, sys
from PIL import Image
from rembg import remove, new_session
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ses = new_session("isnet-general-use")
for k in ["md1", "md2", "xd1", "xd2"]:
    im = Image.open(f"{P}/rm/public/img/w_{k}.jpg").convert("RGB")
    cut = remove(im, session=ses, alpha_matting=True, alpha_matting_foreground_threshold=240, alpha_matting_background_threshold=15)
    bb = cut.getchannel("A").point(lambda v: 255 if v > 30 else 0).getbbox()
    cut.crop(bb).save(f"{P}/rm/public/img/wc_{k}.png")
    print(k, im.size, bb)

# manual clean-up of background leftovers (boxes in cut-out pixels): a spectator behind Bader, the net tape,
# a sliver of the next player at the XD2 edge, a stray blob by Ammar's ear. Then drop tiny islands.
import numpy as np
from scipy import ndimage
ERASE = {"md1": [(60, 0, 148, 160), (300, 392, 368, 412), (688, 400, 715, 425)],
         "md2": [(272, 135, 302, 192)],
         "xd2": [(672, 330, 703, 475)]}
for k, boxes in ERASE.items():
    p = f"{P}/rm/public/img/wc_{k}.png"; im = np.array(Image.open(p))
    for x0, y0, x1, y1 in boxes: im[y0:y1, x0:x1, 3] = 0
    lab, n = ndimage.label(im[..., 3] > 30); sizes = ndimage.sum(np.ones(lab.shape), lab, range(1, n + 1))
    for i, s in enumerate(sizes, 1):
        if s < 2000: im[lab == i, 3] = 0
    Image.fromarray(im).save(p)
