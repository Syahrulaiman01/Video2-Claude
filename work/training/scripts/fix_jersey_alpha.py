# Post-process the rembg jersey cut-out: make the shirt body fully opaque (the black fabric
# was read as background) and remove the hanger above the collar/shoulder line.
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

im = Image.open(sys.argv[1]).convert("RGBA")
arr = np.array(im)
a = arr[..., 3].astype(np.float32)
h, w = a.shape

# 1) fill interior holes, keep the original soft outer edge
solid = ndimage.binary_fill_holes(a > 8)
core = ndimage.binary_erosion(solid, iterations=3)
a = np.where(core, 255.0, a)

# 2) hanger: clear everything above the shoulder/collar line (cut-out pixel coords)
pts = [(300, 372), (475, 293), (540, 305), (655, 312), (770, 305),
       (845, 300), (855, 312), (1000, 385), (1060, 420)]
xs = np.array([p[0] for p in pts], float); ys = np.array([p[1] for p in pts], float)
cols = np.arange(w)
line = np.interp(cols, xs, ys)
inside = (cols >= xs[0]) & (cols <= xs[-1])
yy = np.arange(h)[:, None]
cut = (yy < line[None, :]) & inside[None, :]
m = np.where(cut, 0.0, 1.0).astype(np.float32)
m = np.array(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.5))) / 255.0
a = a * m

arr[..., 3] = np.clip(a, 0, 255).astype(np.uint8)
out = Image.fromarray(arr)
bbox = out.getchannel("A").point(lambda v: 255 if v > 40 else 0).getbbox()
out.crop(bbox).save(sys.argv[2])
print(out.size, bbox)
