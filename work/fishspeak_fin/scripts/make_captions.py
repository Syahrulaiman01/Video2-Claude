# Bilingual subtitles for a MALAY VO: the BM (bottom) line uses the original script wording on the VO word timings;
# the EN (top) line is a phrase-for-phrase translation whose words are anchored to the BM words they translate.
import json, re, os, difflib
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = re.sub(r"\s+", " ", open(f"{P}/SCRIPT_CLEAN.txt").read()).strip()
sw = SCRIPT.split()
ww = json.load(open(f"{P}/scripts/words.json"))
m = []
for a, b, w in ww:
    if w.startswith("-") and m: m[-1] = [m[-1][0], b, m[-1][2] + w]
    else: m.append([a, b, w])
norm = lambda x: re.sub(r"\W", "", x.lower()).replace("fishpeak", "fishspeak").replace("otomatik", "automatik").replace("tren", "trend").replace("trendd", "trend")
sm = difflib.SequenceMatcher(None, [norm(x) for x in sw], [norm(x[2]) for x in m], autojunk=False)
tim = [None] * len(sw)
for op, i1, i2, j1, j2 in sm.get_opcodes():
    if op == "equal":
        for k in range(i2 - i1): tim[i1 + k] = (m[j1 + k][0], m[j1 + k][1])
    elif j2 > j1 and i2 > i1:
        a0, b0 = m[j1][0], m[j2 - 1][1]; n = i2 - i1
        print("map:", " ".join(x[2] for x in m[j1:j2]), "->", " ".join(sw[i1:i2]))
        for k in range(n): tim[i1 + k] = (a0 + (b0 - a0) * k / n, a0 + (b0 - a0) * (k + 1) / n)
for i in range(len(tim)):
    if tim[i] is None:
        prv = next((tim[j] for j in range(i - 1, -1, -1) if tim[j]), (0, 0)); print("missing:", sw[i])
        tim[i] = (prv[1], prv[1] + 0.2)
words = [[a, b, s] for (a, b), s in zip(tim, sw)]
json.dump({f"{i}:{w[2]}": round(w[0], 2) for i, w in enumerate(words)}, open(f"{P}/scripts/word_times.json", "w"), ensure_ascii=False, indent=0)
# (BM phrase from the VO script, EN translation). BM keeps the VO timings; EN sits on top.
UNITS = [
 ("Berapa banyak hasil jualan ladang anda?", "How much does your farm sell?"),
 ("Berapa pula jumlah perbelanjaan?", "And how much does it spend?"),
 ("Dan berapa sebenarnya", "And how much"),
 ("baki yang tinggal?", "is actually left?"),
 ("Kini, FishSpeak menawarkan", "Now, FishSpeak offers"),
 ("sistem Rekod Kewangan Digital", "a Digital Financial Records system"),
 ("secara PERCUMA", "for FREE"),
 ("kepada penternak ikan dan udang!", "to fish and shrimp farmers!"),
 ("Melalui dashboard FishSpeak,", "Through the FishSpeak dashboard,"),
 ("anda boleh merekod jualan,", "you can record sales,"),
 ("pembelian makanan, kos peralatan,", "feed purchases, equipment costs,"),
 ("utiliti, benih dan pelbagai", "utilities, fry and all kinds of"),
 ("perbelanjaan ladang.", "farm expenses."),
 ("Pantau jumlah jualan,", "Track total sales,"),
 ("status pembayaran, baki bersih,", "payment status, net balance,"),
 ("pecahan perbelanjaan", "expense breakdown"),
 ("serta trend kewangan ladang anda", "and your farm's financial trends"),
 ("dalam satu platform.", "in one platform."),
 ("Lebih menarik,", "Even better,"),
 ("anda juga boleh merekod transaksi", "you can also record transactions"),
 ("hanya melalui WhatsApp!", "just through WhatsApp!"),
 ("Ambil gambar resit,", "Snap the receipt,"),
 ("hantar kepada FishSpeak Bot", "send it to FishSpeak Bot"),
 ("dan pilih kategori transaksi.", "and choose the transaction category."),
 ("Teknologi AI akan membaca", "AI technology reads"),
 ("maklumat resit dan merekodkannya", "the receipt details and records them"),
 ("secara automatik", "automatically"),
 ("ke dalam dashboard anda.", "into your dashboard."),
 ("Lebih mudah.", "Easier."),
 ("Lebih tersusun.", "More organised."),
 ("Lebih jelas.", "Clearer."),
 ("Tak perlu lagi pening", "No more headaches"),
 ("mengurus timbunan resit", "managing piles of receipts"),
 ("dan rekod kewangan secara manual.", "and financial records by hand."),
 ("Daftar sekarang dan nikmati", "Register now and enjoy"),
 ("akses percuma sistem", "free access to the"),
 ("Rekod Kewangan Digital FishSpeak!", "FishSpeak Digital Financial Records system!"),
 ("FishSpeak.", "FishSpeak."),
 ("Helping Farmers Make Better Decisions.", "Membantu farmer membuat keputusan lebih baik."),
]
# Units spoken in English in the VO: there the EN (top) line is the VO wording and the BM (bottom) line is the translation.
EN_VO = {"Helping Farmers Make Better Decisions."}
assert " ".join(u[0] for u in UNITS).split() == sw, "units must cover the script exactly"
chunks, en, k = [], [], 0
for ms, e in UNITS:
    n = len(ms.split()); chunks.append(words[k:k + n]); en.append(e); k += n
# EN word -> BM words it translates (normalised)
PAIRS = {"much": ["banyak", "berapa"], "sell": ["jualan"], "farm": ["ladang"], "farms": ["ladang"], "your": ["anda"], "spend": ["perbelanjaan"],
 "actually": ["sebenarnya"], "left": ["tinggal", "baki"], "now": ["kini"], "fishspeak": ["fishspeak"], "offers": ["menawarkan"],
 "digital": ["digital"], "financial": ["kewangan"], "records": ["rekod", "merekodkannya"], "system": ["sistem"], "free": ["percuma"],
 "fish": ["ikan"], "shrimp": ["udang"], "farmers": ["penternak"], "through": ["melalui"], "dashboard": ["dashboard"], "you": ["anda"],
 "can": ["boleh"], "record": ["merekod"], "sales": ["jualan"], "feed": ["makanan"], "purchases": ["pembelian"], "equipment": ["peralatan"],
 "costs": ["kos"], "utilities": ["utiliti"], "fry": ["benih"], "kinds": ["pelbagai"], "expenses": ["perbelanjaan"], "track": ["pantau"],
 "total": ["jumlah"], "payment": ["pembayaran"], "status": ["status"], "net": ["bersih"], "balance": ["baki"], "expense": ["perbelanjaan"],
 "breakdown": ["pecahan"], "trends": ["trend"], "and": ["dan", "serta"], "one": ["satu"], "platform": ["platform"], "better": ["menarik"],
 "even": ["lebih"], "also": ["juga"], "transactions": ["transaksi"], "transaction": ["transaksi"], "just": ["hanya"], "whatsapp": ["whatsapp"],
 "snap": ["ambil"], "receipt": ["resit"], "receipts": ["resit"], "send": ["hantar"], "bot": ["bot"], "choose": ["pilih"], "category": ["kategori"],
 "ai": ["ai"], "technology": ["teknologi"], "reads": ["membaca"], "details": ["maklumat"], "automatically": ["automatik"], "into": ["dalam"],
 "easier": ["mudah"], "organised": ["tersusun"], "clearer": ["jelas"], "more": ["lebih"], "no": ["tak"], "headaches": ["pening"],
 "managing": ["mengurus"], "piles": ["timbunan"], "hand": ["manual"], "register": ["daftar"], "enjoy": ["nikmati"], "access": ["akses"],
 "to": ["kepada"], "how": ["berapa"], "the": [], "a": [], "it": [],
 # BM translation words -> the English VO words they translate (for EN_VO units)
 "membantu": ["helping"], "farmer": ["farmers"], "membuat": ["make"], "keputusan": ["decisions"], "baik": ["better"]}
nz = lambda x: re.sub(r"\W", "", x.lower())
def en_sync(bm_words, en_text, t_end):
    ew = en_text.split(); n = len(ew); used = set(); cand = []
    for i, e in enumerate(ew):
        for j, b in enumerate(bm_words):
            if j not in used and nz(b[2]) in PAIRS.get(nz(e), [nz(e)]):
                used.add(j); cand.append((i, b[0])); break
    anchors = [(0, bm_words[0][0])]
    for i, tm in cand:
        if i == 0: continue
        if tm >= anchors[-1][1] + 0.12 * (i - anchors[-1][0]): anchors.append((i, tm))   # drop backwards / crowding anchors
    anchors.append((n, max(t_end, anchors[-1][1])))
    ts = [0.0] * n
    for (i0, a0), (i1, a1) in zip(anchors, anchors[1:]):
        for i in range(i0, i1): ts[i] = a0 + (a1 - a0) * (i - i0) / max(1, i1 - i0)
    # keep every word lit long enough to read: spread squeezed words (e.g. adjective/noun order swaps) inside the phrase
    gap = min(0.2, (t_end - ts[0]) / (n + 0.5))
    ts[-1] = min(ts[-1], t_end - gap)
    for i in range(n - 2, 0, -1): ts[i] = min(ts[i], ts[i + 1] - gap)
    for i in range(1, n): ts[i] = max(ts[i], ts[i - 1] + gap)
    return [{"t": round(x, 2), "w": w} for x, w in zip(ts, ew)]
out = []
for k, c in enumerate(chunks):
    start = max(0, c[0][0] - 0.04)
    end = c[-1][1] + 0.3
    if k + 1 < len(chunks): end = min(end, chunks[k + 1][0][0] - 0.04)
    vo_words = [{"t": round(w[0], 2), "w": w[2]} for w in c]
    if UNITS[k][0] in EN_VO:   # English VO: EN line is the VO wording; BM line is the synced translation
        out.append({"start": round(start, 2), "end": round(end, 2), "enw": vo_words, "words": en_sync(c, en[k], c[-1][1])})
    else:
        out.append({"start": round(start, 2), "end": round(end, 2), "enw": en_sync(c, en[k], c[-1][1]), "words": vo_words})
open(f"{P}/remotion/src/captions.ts", "w").write(
    "// Generated by scripts/make_captions.py: BM (bottom) / EN (top); the VO-language line uses the script wording on the VO timings,\n"
    "// the other line is a phrase-for-phrase translation, each word anchored to the word it translates.\n"
    "export type Cap = { start: number; end: number; enw: { t: number; w: string }[]; words: { t: number; w: string }[] };\n"
    f"export const CAPTIONS: Cap[] = {json.dumps(out, ensure_ascii=False, indent=1)};\n")
for c in out: print(f"{c['start']:6.2f}-{c['end']:6.2f}", " ".join(f"{w['w']}@{w['t']}" for w in c["words"]), "|", " ".join(f"{w['w']}@{w['t']}" for w in c["enw"]))
