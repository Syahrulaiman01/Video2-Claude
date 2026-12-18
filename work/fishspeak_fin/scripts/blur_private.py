# Blur personal / payment / access-token details on the original screenshots before publishing (as the brief requires).
# Reads the untouched crops in src/raw/ and writes the published versions to remotion/public/.
import os
from PIL import Image, ImageFilter
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOXES = {
    "dash_full": [(105, 135, 340, 205), (750, 1590, 1320, 1755)],   # user's name; buyer names + phone number
    "dash_tx": [(665, 160, 1235, 310)],                             # buyer names + phone number
    "sales_table": [(210, 100, 525, 700)],                          # buyer names + phone number
    "feed": [(295, 685, 585, 735), (340, 372, 615, 408)],           # supplier name
    "other": [(295, 705, 585, 1035), (95, 386, 465, 430)],          # supplier names
    "phone1": [(118, 1318, 648, 1462)],                             # access-token link
    "form_ai": [(310, 240, 600, 300)],                              # buyer name
}
for name, boxes in BOXES.items():
    im = Image.open(f"{P}/src/raw/{name}.png").convert("RGB")
    for b in boxes:
        reg = im.crop(b).filter(ImageFilter.GaussianBlur(14))
        im.paste(reg, b[:2])
    im.save(f"{P}/remotion/public/{name}.png")
    print("blurred", name, len(boxes))
