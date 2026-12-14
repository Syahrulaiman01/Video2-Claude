# Build subtitle chunks: original script wording + measured word timings (words.json).
import json, re, os
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = ("Did you know that Malaysia still hasn't broken its aquaculture production record set back in 2012? "
 "That's more than 13 years ago! "
 "According to a recent publication by Khazanah Research Institute, or KRI, Malaysia produced over 634,000 metric tonnes of aquaculture products in 2012. "
 "But in 2025, that number stood at around 500,000 metric tonnes. "
 "That's 21.2 percent lower than our previous record. "
 "But why does this matter? "
 "Because aquaculture isn't just about farming fish and shrimp. It also plays an important role in supporting our nation's food security and the livelihoods of farmers. "
 "KRI's research also explores the industry's development, government policies and production challenges, including those in the shrimp farming sector. "
 "So, the big question is, how can we build an industry that doesn't just grow, but remains sustainable in the long run? "
 "Imagine a farmer achieving an excellent harvest this season. But can they maintain that success in the following seasons? "
 "That's the challenge we need to think about. "
 "From a farm management perspective, water quality, feeding management, livestock health monitoring and early detection of potential problems are important areas to focus on. "
 "Technology and data can also help farmers better understand their farm conditions and make more informed decisions. "
 "Because the success of aquaculture isn't just about how much we can produce today, but how consistently we can sustain that production for the future. "
 "Discover the world of aquaculture with FishSpeak. "
 "Your digital farming companion.")
sw = SCRIPT.split()
ww = json.load(open(f"{P}/scripts/words.json"))
m = []
for a, b, w in ww:
    if w.startswith("-") and m: m[-1] = [m[-1][0], b, m[-1][2] + w]
    else: m.append([a, b, w])
# align script words to whisper words (numbers/English spellings may differ); unmatched words are interpolated
import difflib
norm = lambda x: re.sub(r"\W", "", x.lower())
sm = difflib.SequenceMatcher(None, [norm(x) for x in sw], [norm(x[2]) for x in m], autojunk=False)
tim = [None] * len(sw)
for op, i1, i2, j1, j2 in sm.get_opcodes():
    if op == "equal":
        for k in range(i2 - i1): tim[i1 + k] = (m[j1 + k][0], m[j1 + k][1])
    elif j2 > j1:
        a0, b0 = m[j1][0], m[j2 - 1][1]; n = i2 - i1
        print("map:", " ".join(x[2] for x in m[j1:j2]), "->", " ".join(sw[i1:i2]))
        for k in range(n): tim[i1 + k] = (a0 + (b0 - a0) * k / n, a0 + (b0 - a0) * (k + 1) / n)
for i in range(len(tim)):
    if tim[i] is None:
        prv = next((tim[j] for j in range(i - 1, -1, -1) if tim[j]), (0, 0)); print("missing:", sw[i])
        tim[i] = (prv[1], prv[1] + 0.2)
words = [[a, b, s] for (a, b), s in zip(tim, sw)]
json.dump({f"{i}:{w[2]}": round(w[0], 2) for i, w in enumerate(words)}, open(f"{P}/scripts/word_times.json", "w"), ensure_ascii=False, indent=0)
# Bilingual units: (English phrase in script order, Malay translation). EN words keep the VO timings.
UNITS = [
 ("Did you know that Malaysia", "Korang tahu tak, Malaysia"),
 ("still hasn't broken its", "masih belum memecahkan"),
 ("aquaculture production record", "rekod pengeluaran aquaculture"),
 ("set back in 2012?", "yang dicatat pada tahun 2012?"),
 ("That's more than 13 years ago!", "Dah lebih 13 tahun!"),
 ("According to a recent publication", "Menurut penerbitan terbaru"),
 ("by Khazanah Research Institute,", "oleh Khazanah Research Institute,"),
 ("or KRI,", "atau KRI,"),
 ("Malaysia produced over", "Malaysia menghasilkan lebih"),
 ("634,000 metric tonnes", "634,000 tan metrik"),
 ("of aquaculture products in 2012.", "hasil aquaculture pada tahun 2012."),
 ("But in 2025,", "Tapi pada tahun 2025,"),
 ("that number stood at around", "jumlah tu hanya sekitar"),
 ("500,000 metric tonnes.", "500,000 tan metrik."),
 ("That's 21.2 percent lower", "Masih 21.2 peratus lebih rendah"),
 ("than our previous record.", "berbanding rekod sebelum ni."),
 ("But why does this matter?", "Tapi kenapa perkara ni penting?"),
 ("Because aquaculture isn't just", "Sebab aquaculture bukan sekadar"),
 ("about farming fish and shrimp.", "tentang ternak ikan dan udang."),
 ("It also plays an important role", "Industri ni juga penting"),
 ("in supporting our nation's food security", "untuk memastikan bekalan makanan negara"),
 ("and the livelihoods of farmers.", "dan menyokong pendapatan para penternak."),
 ("KRI's research also explores", "Kajian KRI turut melihat"),
 ("the industry's development,", "perkembangan industri,"),
 ("government policies", "dasar kerajaan"),
 ("and production challenges,", "dan cabaran pengeluaran,"),
 ("including those in", "termasuk dalam"),
 ("the shrimp farming sector.", "sektor penternakan udang."),
 ("So, the big question is,", "Persoalannya sekarang,"),
 ("how can we build an industry", "macam mana kita nak bina industri"),
 ("that doesn't just grow,", "yang bukan sekadar berkembang,"),
 ("but remains sustainable", "tetapi mampu bertahan"),
 ("in the long run?", "untuk jangka panjang?"),
 ("Imagine a farmer achieving", "Bayangkan seorang farmer dapat"),
 ("an excellent harvest this season.", "hasil yang tinggi musim ni."),
 ("But can they maintain that success", "Tapi adakah dia mampu kekalkannya"),
 ("in the following seasons?", "pada musim-musim seterusnya?"),
 ("That's the challenge", "Itulah cabaran"),
 ("we need to think about.", "yang perlu kita fikirkan."),
 ("From a farm management perspective,", "Dari sudut pengurusan farm,"),
 ("water quality,", "kualiti air,"),
 ("feeding management,", "pengurusan pemakanan,"),
 ("livestock health monitoring", "pemantauan kesihatan ternakan"),
 ("and early detection of", "dan pengesanan awal"),
 ("potential problems", "masalah yang mungkin timbul"),
 ("are important areas to focus on.", "ialah perkara penting untuk diberi perhatian."),
 ("Technology and data can also", "Teknologi dan data juga boleh"),
 ("help farmers better understand", "membantu farmer lebih memahami"),
 ("their farm conditions", "keadaan farm mereka"),
 ("and make more informed decisions.", "dan membuat keputusan dengan lebih baik."),
 ("Because the success of aquaculture", "Sebab kejayaan aquaculture"),
 ("isn't just about how much", "bukan sekadar berapa banyak"),
 ("we can produce today,", "yang mampu kita hasilkan hari ini,"),
 ("but how consistently we can", "tetapi sejauh mana kita mampu"),
 ("sustain that production", "mengekalkan pengeluaran itu"),
 ("for the future.", "untuk masa depan."),
 ("Discover the world of aquaculture", "Kenali dunia aquaculture"),
 ("with FishSpeak.", "bersama FishSpeak."),
 ("Your digital farming companion.", "Teman digital untuk farm anda."),
]
assert " ".join(u[0] for u in UNITS).split() == sw, "units must cover the script exactly"
chunks, bm, k = [], [], 0
for en, ms in UNITS:
    n = len(en.split()); chunks.append(words[k:k + n]); bm.append(ms); k += n
# --- word-level sync for the BM line: anchor BM words to the EN words they translate, interpolate the rest ---
PAIRS = {"malaysia": ["malaysia"], "broken": ["memecahkan"], "aquaculture": ["aquaculture"], "production": ["pengeluaran"],
 "record": ["rekod"], "2012": ["2012"], "13": ["13"], "years": ["tahun"], "according": ["menurut"], "publication": ["penerbitan"],
 "recent": ["terbaru"], "khazanah": ["khazanah"], "research": ["research", "kajian"], "institute": ["institute"], "kri": ["kri"],
 "produced": ["menghasilkan"], "over": ["lebih"], "634000": ["634000"], "metric": ["metrik"], "tonnes": ["tan"], "products": ["hasil"],
 "2025": ["2025"], "number": ["jumlah"], "around": ["sekitar"], "500000": ["500000"], "212": ["212"], "percent": ["peratus"],
 "lower": ["rendah"], "previous": ["sebelum"], "why": ["kenapa"], "matter": ["penting"], "because": ["sebab"], "just": ["sekadar"],
 "farming": ["ternak", "penternakan"], "fish": ["ikan"], "shrimp": ["udang"], "important": ["penting"], "food": ["bekalan"],
 "nations": ["negara"], "livelihoods": ["pendapatan"], "farmers": ["penternak", "farmer"], "kris": ["kri"], "explores": ["melihat"],
 "industrys": ["industri"], "development": ["perkembangan"], "government": ["kerajaan"], "policies": ["dasar"], "challenges": ["cabaran"],
 "including": ["termasuk"], "sector": ["sektor"], "question": ["persoalannya"], "build": ["bina"], "industry": ["industri"],
 "grow": ["berkembang"], "sustainable": ["bertahan"], "long": ["jangka"], "run": ["panjang"], "imagine": ["bayangkan"], "farmer": ["farmer"],
 "harvest": ["hasil"], "excellent": ["tinggi"], "season": ["musim"], "maintain": ["kekalkannya"], "following": ["seterusnya"],
 "seasons": ["musimmusim"], "challenge": ["cabaran"], "think": ["fikirkan"], "farm": ["farm"], "management": ["pengurusan"],
 "perspective": ["sudut"], "water": ["air"], "quality": ["kualiti"], "feeding": ["pemakanan"], "livestock": ["ternakan"],
 "health": ["kesihatan"], "monitoring": ["pemantauan"], "early": ["awal"], "detection": ["pengesanan"], "problems": ["masalah"],
 "potential": ["mungkin"], "focus": ["perhatian"], "technology": ["teknologi"], "data": ["data"], "help": ["membantu"],
 "understand": ["memahami"], "conditions": ["keadaan"], "decisions": ["keputusan"], "informed": ["baik"], "success": ["kejayaan"],
 "much": ["banyak"], "produce": ["hasilkan"], "today": ["hari"], "consistently": ["sejauh"], "sustain": ["mengekalkan"],
 "future": ["depan"], "discover": ["kenali"], "world": ["dunia"], "fishspeak": ["fishspeak"], "digital": ["digital"],
 "companion": ["teman"], "your": ["anda"], "know": ["tahu"], "still": ["masih"], "set": ["dicatat"], "or": ["atau"],
 "but": ["tapi", "tetapi"], "and": ["dan"], "that": ["yang"], "supporting": ["memastikan", "menyokong"]}
nz = lambda x: re.sub(r"\W", "", x.lower())
def bm_sync(en_words, bm_text, t_end):
    bw = bm_text.split(); n = len(bw); used = set(); cand = []
    for i, b in enumerate(bw):
        for j, e in enumerate(en_words):
            if j not in used and nz(b) in PAIRS.get(nz(e[2]), [nz(e[2])]):
                used.add(j); cand.append((i, e[0])); break
    anchors = [(0, en_words[0][0])]
    for i, tm in cand:
        if i == 0: continue
        if tm >= anchors[-1][1] + 0.12 * (i - anchors[-1][0]): anchors.append((i, tm))   # drop anchors that run backwards (word-order swaps) or crowd earlier words
    anchors.append((n, max(t_end, anchors[-1][1])))
    ts = [0.0] * n
    for (i0, a0), (i1, a1) in zip(anchors, anchors[1:]):
        for i in range(i0, i1): ts[i] = a0 + (a1 - a0) * (i - i0) / max(1, i1 - i0)
    return [{"t": round(x, 2), "w": w} for x, w in zip(ts, bw)]
out = []
for k, c in enumerate(chunks):
    start = max(0, c[0][0] - 0.04)
    end = c[-1][1] + 0.25
    if k + 1 < len(chunks): end = min(end, chunks[k + 1][0][0] - 0.04)
    out.append({"start": round(start, 2), "end": round(end, 2), "bm": bm[k], "bmw": bm_sync(c, bm[k], c[-1][1]), "words": [{"t": round(w[0], 2), "w": w[2]} for w in c]})
open(f"{P}/remotion/src/captions.ts", "w").write(
    "// Generated by scripts/make_captions.py — original script wording, VO word timings.\n"
    "export type Cap = { start: number; end: number; bm: string; bmw: { t: number; w: string }[]; words: { t: number; w: string }[] };\n"
    f"export const CAPTIONS: Cap[] = {json.dumps(out, ensure_ascii=False, indent=1)};\n")
for c in out: print(c["start"], c["end"], " ".join(w["w"] for w in c["words"]), "|", c["bm"])
