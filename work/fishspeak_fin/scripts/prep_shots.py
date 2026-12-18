# Crop the user's clean app screenshots (src/user/, kept local) into the shots the video uses,
# and blur personal details (names, phone numbers, supplier names, access-token link) as the brief requires.
# Box coordinates are in the cropped image's pixels.
import os, sys
from PIL import Image, ImageFilter
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = {  # name: (source, crop box, [blur boxes])
    "dash_full":   ("dashboard_bm.png",   (428, 62, 1452, 980),  [(54, 2, 134, 42), (375, 822, 625, 905)]),
    "dash_tx":     ("dashboard_bm.png",   (438, 805, 1442, 980), [(360, 62, 615, 150)]),
    "sales_table": ("jualan_full_bm.png", (440, 186, 1445, 968), [(106, 128, 264, 742)]),
    "sales_status":("jualan_full_bm.png", (720, 286, 1280, 666), []),
    "feed":        ("makanan_bm.png",     (336, 78, 1545, 577),  [(98, 176, 180, 196), (178, 398, 268, 430)]),
    "other":       ("belian_lain_bm.png", (333, 78, 1542, 588),  []),
    "phone1":      ("whatsapp_bot.jpg",   (24, 8, 628, 1226),    [(232, 990, 462, 1080), (84, 1018, 236, 1080)]),
    "phone2":      ("whatsapp_bot.jpg",   (646, 48, 1230, 1146), []),
}
blur = "--noblur" not in sys.argv
for name, (src, crop, boxes) in SHOTS.items():
    im = Image.open(f"{P}/src/user/{src}").convert("RGB").crop(crop)
    if blur:
        for b in boxes:
            im.paste(im.crop(b).filter(ImageFilter.GaussianBlur(12)), b[:2])
    im.save(f"{P}/remotion/public/{name}.png")
    print(name, im.size, len(boxes) if blur else 0)
