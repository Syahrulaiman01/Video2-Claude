# Jersey front: remove the studio background (and the hanger), keep the shirt pixels untouched.
import sys
from PIL import Image
from rembg import remove, new_session
im = Image.open(sys.argv[1]).convert("RGB")
im.thumbnail((1400, 1800))
cut = remove(im, session=new_session("isnet-general-use"))
bbox = cut.getchannel("A").point(lambda v: 255 if v > 40 else 0).getbbox()
cut.crop(bbox).save(sys.argv[2])
print(im.size, bbox)
