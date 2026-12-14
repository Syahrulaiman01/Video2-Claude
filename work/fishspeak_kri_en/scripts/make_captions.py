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
 ("Did you know that Malaysia", "Tahukah anda, Malaysia"),
 ("still hasn't broken its", "masih belum memecahkan"),
 ("aquaculture production record", "rekod pengeluaran akuakultur"),
 ("set back in 2012?", "yang dicatat pada tahun 2012?"),
 ("That's more than 13 years ago!", "Itu lebih 13 tahun yang lalu!"),
 ("According to a recent publication", "Menurut penerbitan terbaru"),
 ("by Khazanah Research Institute,", "oleh Khazanah Research Institute,"),
 ("or KRI,", "atau KRI,"),
 ("Malaysia produced over", "Malaysia menghasilkan lebih"),
 ("634,000 metric tonnes", "634,000 tan metrik"),
 ("of aquaculture products in 2012.", "hasil akuakultur pada tahun 2012."),
 ("But in 2025,", "Tetapi pada tahun 2025,"),
 ("that number stood at around", "jumlah itu hanya sekitar"),
 ("500,000 metric tonnes.", "500,000 tan metrik."),
 ("That's 21.2 percent lower", "Itu 21.2 peratus lebih rendah"),
 ("than our previous record.", "berbanding rekod kita sebelum ini."),
 ("But why does this matter?", "Tetapi kenapa perkara ini penting?"),
 ("Because aquaculture isn't just", "Kerana akuakultur bukan sekadar"),
 ("about farming fish and shrimp.", "tentang ternak ikan dan udang."),
 ("It also plays an important role", "Ia juga memainkan peranan penting"),
 ("in supporting our nation's food security", "dalam menyokong keselamatan makanan negara"),
 ("and the livelihoods of farmers.", "dan pendapatan para penternak."),
 ("KRI's research also explores", "Kajian KRI turut meneliti"),
 ("the industry's development,", "perkembangan industri,"),
 ("government policies", "dasar kerajaan"),
 ("and production challenges,", "dan cabaran pengeluaran,"),
 ("including those in", "termasuk dalam"),
 ("the shrimp farming sector.", "sektor penternakan udang."),
 ("So, the big question is,", "Jadi, persoalannya,"),
 ("how can we build an industry", "bagaimana kita membina industri"),
 ("that doesn't just grow,", "yang bukan sekadar berkembang,"),
 ("but remains sustainable", "tetapi kekal mampan"),
 ("in the long run?", "untuk jangka panjang?"),
 ("Imagine a farmer achieving", "Bayangkan seorang penternak mencapai"),
 ("an excellent harvest this season.", "hasil yang cemerlang musim ini."),
 ("But can they maintain that success", "Tetapi mampukah dia mengekalkan kejayaan itu"),
 ("in the following seasons?", "pada musim-musim seterusnya?"),
 ("That's the challenge", "Itulah cabaran"),
 ("we need to think about.", "yang perlu kita fikirkan."),
 ("From a farm management perspective,", "Dari sudut pengurusan ladang,"),
 ("water quality,", "kualiti air,"),
 ("feeding management,", "pengurusan pemakanan,"),
 ("livestock health monitoring", "pemantauan kesihatan ternakan"),
 ("and early detection of", "dan pengesanan awal"),
 ("potential problems", "masalah yang mungkin timbul"),
 ("are important areas to focus on.", "ialah aspek penting untuk diberi tumpuan."),
 ("Technology and data can also", "Teknologi dan data juga boleh"),
 ("help farmers better understand", "membantu penternak lebih memahami"),
 ("their farm conditions", "keadaan ladang mereka"),
 ("and make more informed decisions.", "dan membuat keputusan yang lebih tepat."),
 ("Because the success of aquaculture", "Kerana kejayaan akuakultur"),
 ("isn't just about how much", "bukan sekadar berapa banyak"),
 ("we can produce today,", "yang mampu kita hasilkan hari ini,"),
 ("but how consistently we can", "tetapi sejauh mana kita mampu"),
 ("sustain that production", "mengekalkan pengeluaran itu"),
 ("for the future.", "untuk masa depan."),
 ("Discover the world of aquaculture", "Kenali dunia akuakultur"),
 ("with FishSpeak.", "bersama FishSpeak."),
 ("Your digital farming companion.", "Teman digital untuk farm anda."),
]
assert " ".join(u[0] for u in UNITS).split() == sw, "units must cover the script exactly"
chunks, bm, k = [], [], 0
for en, ms in UNITS:
    n = len(en.split()); chunks.append(words[k:k + n]); bm.append(ms); k += n
out = []
for k, c in enumerate(chunks):
    start = max(0, c[0][0] - 0.04)
    end = c[-1][1] + 0.25
    if k + 1 < len(chunks): end = min(end, chunks[k + 1][0][0] - 0.04)
    out.append({"start": round(start, 2), "end": round(end, 2), "bm": bm[k], "words": [{"t": round(w[0], 2), "w": w[2]} for w in c]})
open(f"{P}/remotion/src/captions.ts", "w").write(
    "// Generated by scripts/make_captions.py — original script wording, VO word timings.\n"
    "export type Cap = { start: number; end: number; bm: string; words: { t: number; w: string }[] };\n"
    f"export const CAPTIONS: Cap[] = {json.dumps(out, ensure_ascii=False, indent=1)};\n")
for c in out: print(c["start"], c["end"], " ".join(w["w"] for w in c["words"]), "|", c["bm"])
