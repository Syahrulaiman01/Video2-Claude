# Coach photo: crop off the baked-in name text, remove the white background (rembg), keep pixels untouched.
import sys
from PIL import Image
from rembg import remove, new_session
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
w, h = im.size
im = im.crop((0, int(h * 0.115), w, h))  # drop the "COACH REEZ / COACH LOSO" text band
cut = remove(im, session=new_session("isnet-general-use"), alpha_matting=True, alpha_matting_foreground_threshold=245, alpha_matting_background_threshold=12)
cut.save(out)
print(cut.size)

# rembg drops the thin racket head behind Coach REEZ: restore it by keying out only near-white pixels in that box.
import numpy as np
rgb = np.asarray(im).astype(np.float32); a = np.asarray(cut)[:, :, 3].astype(np.float32)
x0, x1, y0, y1 = int(w * 0.29), int(w * 0.54), int(h * 0.03), int(h * 0.24)   # box in the cropped image
d = np.sqrt(((255 - rgb[y0:y1, x0:x1]) ** 2).sum(2))
key = np.clip((d - 28) / 40, 0, 1) * 255
a[y0:y1, x0:x1] = np.maximum(a[y0:y1, x0:x1], key)
outa = np.dstack([np.asarray(im), a.astype(np.uint8)])
Image.fromarray(outa, "RGBA").save(out)
print("racket restored", (x0, y0, x1, y1))
