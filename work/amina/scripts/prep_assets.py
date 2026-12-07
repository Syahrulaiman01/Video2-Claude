# Prepare video assets from the original screenshots and logo (originals in src/ are never modified)
import os
from collections import deque
from PIL import Image, ImageDraw, ImageFilter
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S, O = f"{P}/src", f"{P}/hf/assets/img"
K = 1159 / 900  # screenshots are 1159 px wide; coordinates below were read at 900 px
def box(x0, y0, x1, y1): return tuple(round(v * K) for v in (x0, y0, x1, y1))
TOP = 100  # status bar (clock, notification icons, battery) is cut off every screen

# 1. full screens without the status bar
for n in ("home", "quran", "ayat", "kuiz", "soalan", "chat"):
    im = Image.open(f"{S}/shot_{n}.jpg").convert("RGB")
    im.crop((0, round(TOP * K), im.width, im.height)).save(f"{O}/screen_{n}.jpg", quality=93)

# 2. logo: white paper -> transparent, tight crop
lg = Image.open(f"{S}/logo.png").convert("RGB")
px = lg.load(); w, h = lg.size
a = Image.new("L", lg.size)
ap = a.load()
for y in range(h):
    for x in range(w):
        r, g, b = px[x, y]; m = min(r, g, b)
        ap[x, y] = 0 if m > 238 else 255 if m < 200 else int((238 - m) / 38 * 255)
logo = lg.convert("RGBA"); logo.putalpha(a)
logo = logo.crop(a.getbbox()); logo.thumbnail((1400, 1400), Image.LANCZOS); logo.save(f"{O}/logo.png")

# 3. Cikgu Amina: round avatar from the chat screen (largest, sharpest copy)
ch = Image.open(f"{S}/shot_chat.jpg").convert("RGB")
cx, cy, r = 449 * K, 391 * K, 166 * K
av = ch.crop((round(cx - r), round(cy - r), round(cx + r), round(cy + r))).resize((640, 640), Image.LANCZOS)
m = Image.new("L", (640 * 4, 640 * 4)); ImageDraw.Draw(m).ellipse((0, 0, 640 * 4 - 1, 640 * 4 - 1), fill=255)
av = av.convert("RGBA"); av.putalpha(m.resize((640, 640), Image.LANCZOS)); av.save(f"{O}/amina.png")

# 4. Noori: cut out of the night-sky card on the home screen (flood fill the dark sky from the edges)
hm = Image.open(f"{S}/shot_home.jpg").convert("RGB")
nb = box(300, 540, 615, 880)
no = hm.crop(nb); W_, H_ = no.size; q = no.load()
bright = lambda c: 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]
sky = [[False] * H_ for _ in range(W_)]
dq = deque([(x, y) for x in range(W_) for y in (0, H_ - 1)] + [(x, y) for y in range(H_) for x in (0, W_ - 1)])
while dq:
    x, y = dq.popleft()
    if not (0 <= x < W_ and 0 <= y < H_) or sky[x][y] or bright(q[x, y]) > 120: continue
    sky[x][y] = True; dq.extend(((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)))
al = Image.new("L", no.size); alp = al.load()
for y in range(H_):
    for x in range(W_):
        if not sky[x][y]: alp[x, y] = 255
al = al.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
no = no.convert("RGBA"); no.putalpha(al)
no = no.crop(al.getbbox()); no = no.resize((no.width * 2, no.height * 2), Image.LANCZOS); no.save(f"{O}/noori.png")

# 5. crops of real UI pieces
def cut(src, name, *b):
    Image.open(f"{S}/shot_{src}.jpg").convert("RGB").crop(box(*b)).save(f"{O}/{name}.jpg", quality=94)
cut("home", "journey", 35, 1060, 865, 1200)     # Benih -> Bercahaya growth row
cut("home", "streak", 35, 1385, 865, 1632)      # streak card
cut("home", "noorbadge", 655, 320, 836, 395)    # 6 Noor badge
cut("home", "childcard", 35, 1660, 865, 1792)   # Jal · Tahap 3 · Modul 3/18
cut("kuiz", "progress", 35, 248, 865, 410)      # Tahap 3 · Sederhana, 2 daripada 18 selesai
cut("kuiz", "mastered", 35, 1013, 865, 1505)    # two quiz cards, stars, Dikuasai
cut("kuiz", "daily", 25, 432, 875, 626)         # Kuiz Harian card
cut("soalan", "question", 35, 462, 865, 1428)   # question + four options
cut("ayat", "verse", 50, 965, 850, 1218)        # verse card (original Arabic, unaltered)
cut("ayat", "ayatbtns", 35, 1588, 865, 1795)    # Perlahan / Dengar lagi / Cuba sebut
cut("chat", "chatq", 240, 750, 876, 862)        # user question bubble
cut("chat", "chata", 20, 882, 876, 1532)        # Cikgu Amina reply
cut("chat", "chatin", 20, 1538, 880, 1772)      # quick replies + input bar
print("ok", sorted(os.listdir(O)))
