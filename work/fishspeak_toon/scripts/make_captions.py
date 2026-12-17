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
norm = lambda x: re.sub(r"\W", "", x.lower())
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
 ("Kolam ni nampak tenang...", "This pond looks calm..."),
 ("Tapi malam ni,", "But tonight,"),
 ("ikan dalam tu boleh lemas.", "the fish in there could suffocate."),
 ("Kolam tanah biasa.", "An ordinary earthen pond."),
 ("Ada air, ada ikan,", "There's water, there's fish,"),
 ("ada makanan.", "there's feed."),
 ("Siang, semua nampak okay.", "By day, everything looks okay."),
 ("Korang tahu tak?", "Did you know?"),
 ("Siang, alga dalam air", "By day, algae in the water"),
 ("hasilkan oksigen.", "produce oxygen."),
 ("Tapi malam, alga pun", "But at night, algae also"),
 ("guna oksigen,", "use up oxygen,"),
 ("sama macam ikan.", "just like the fish."),
 ("Bila nak subuh,", "Just before dawn,"),
 ("oksigen dalam kolam", "the oxygen in the pond"),
 ("paling rendah.", "is at its lowest."),
 ("Ikan naik ke permukaan,", "Fish rise to the surface,"),
 ("tercungap-cungap.", "gasping for air."),
 ("Itulah oksigen jatuh", "That's the oxygen drop"),
 ("waktu subuh.", "at dawn."),
 ("Hidupkan kincir air awal,", "Switch on the aerator early,"),
 ("sebelum oksigen jatuh.", "before the oxygen drops."),
 ("Lepas tu, makanan", "Then, the feed"),
 ("yang ikan tak habis", "the fish don't finish"),
 ("tenggelam ke dasar,", "sinks to the bottom,"),
 ("reput, dan jadi ammonia.", "rots, and turns into ammonia."),
 ("Air boleh nampak jernih...", "The water can look clear..."),
 ("tapi ammonia tak nampak", "but ammonia can't be seen"),
 ("dengan mata.", "with the naked eye."),
 ("Itulah racun senyap.", "That's the silent poison."),
 ("Bagi makan sikit-sikit,", "Feed a little at a time,"),
 ("ikut berapa yang ikan", "based on how much the fish"),
 ("betul-betul habiskan.", "actually finish."),
 ("Panas terik,", "Scorching heat,"),
 ("lepas tu hujan lebat.", "then heavy rain."),
 ("Suhu dan pH air", "Water temperature and pH"),
 ("boleh berubah mendadak.", "can change suddenly."),
 ("Itulah kejutan cuaca.", "That's weather shock."),
 ("Satu pagi, seorang farmer", "One morning, a farmer"),
 ("buat round macam biasa.", "does the usual rounds."),
 ("Ikan tak naik makan.", "The fish don't come up to eat."),
 ("Ada yang dah terapung", "Some are already floating"),
 ("tepi kolam.", "at the pond's edge."),
 ("Malam tadi,", "Last night,"),
 ("takde siapa tahu", "nobody knew"),
 ("apa yang jadi dalam air.", "what happened in the water."),
 ("Masalahnya, semua ni berlaku", "The problem is, all this happens"),
 ("dalam air...", "underwater..."),
 ("waktu korang tidur.", "while you're asleep."),
 ("FishSpeak pantau oksigen,", "FishSpeak monitors oxygen,"),
 ("ammonia, pH, suhu", "ammonia, pH, temperature"),
 ("dan salinity air kolam", "and pond water salinity"),
 ("24 jam,", "24 hours a day,"),
 ("dan hantar amaran", "and sends alerts"),
 ("terus ke telefon", "straight to your phone"),
 ("bila bacaan mula bahaya.", "when readings turn dangerous."),
 ("Jadi korang sempat bertindak,", "So you can act in time,"),
 ("sebelum ikan terapung.", "before the fish float."),
 ("Itulah FishSpeak.", "That's FishSpeak."),
 ("Satu kolam,", "One pond,"),
 ("satu teman digital.", "one digital companion."),
 ("FishSpeak, teman digital", "FishSpeak, the digital companion"),
 ("untuk farm anda.", "for your farm."),
]
assert " ".join(u[0] for u in UNITS).split() == sw, "units must cover the script exactly"
chunks, en, k = [], [], 0
for ms, e in UNITS:
    n = len(ms.split()); chunks.append(words[k:k + n]); en.append(e); k += n
# EN word -> BM words it translates (normalised)
PAIRS = {"pond": ["kolam"], "ponds": ["kolam"], "looks": ["nampak"], "look": ["nampak"], "calm": ["tenang"], "tonight": ["malam"], "fish": ["ikan"],
 "suffocate": ["lemas"], "ordinary": ["biasa"], "earthen": ["tanah"], "water": ["air"], "theres": ["ada"], "feed": ["makanan", "makan"],
 "day": ["siang"], "everything": ["semua"], "okay": ["okay"], "know": ["tahu"], "algae": ["alga"], "produce": ["hasilkan"],
 "oxygen": ["oksigen"], "night": ["malam"], "use": ["guna"], "like": ["macam"], "dawn": ["subuh"], "lowest": ["rendah"], "rise": ["naik"],
 "surface": ["permukaan"], "gasping": ["tercungapcungap"], "thats": ["itulah"], "drop": ["jatuh"], "drops": ["jatuh"], "switch": ["hidupkan"],
 "aerator": ["kincir"], "early": ["awal"], "before": ["sebelum"], "then": ["lepas"], "finish": ["habis", "habiskan"], "sinks": ["tenggelam"],
 "bottom": ["dasar"], "rots": ["reput"], "turns": ["jadi"], "ammonia": ["ammonia"], "clear": ["jernih"], "seen": ["nampak"], "eye": ["mata"],
 "silent": ["senyap"], "poison": ["racun"], "little": ["sikitsikit"], "much": ["berapa"], "actually": ["betulbetul"], "scorching": ["terik"],
 "heat": ["panas"], "heavy": ["lebat"], "rain": ["hujan"], "temperature": ["suhu"], "ph": ["ph"], "change": ["berubah"], "suddenly": ["mendadak"],
 "weather": ["cuaca"], "shock": ["kejutan"], "one": ["satu"], "morning": ["pagi"], "farmer": ["farmer"], "rounds": ["round"], "usual": ["biasa"],
 "eat": ["makan"], "come": ["naik"], "floating": ["terapung"], "some": ["ada"], "already": ["dah"], "edge": ["tepi"], "last": ["tadi"],
 "nobody": ["siapa"], "knew": ["tahu"], "happened": ["jadi"], "problem": ["masalahnya"], "happens": ["berlaku"], "all": ["semua"],
 "underwater": ["dalam"], "asleep": ["tidur"], "youre": ["korang"], "fishspeak": ["fishspeak"], "monitors": ["pantau"], "salinity": ["salinity"],
 "24": ["24"], "hours": ["jam"], "sends": ["hantar"], "alerts": ["amaran"], "straight": ["terus"], "phone": ["telefon"], "readings": ["bacaan"],
 "turn": ["mula"], "dangerous": ["bahaya"], "act": ["bertindak"], "so": ["jadi"], "time": ["sempat"], "you": ["korang"], "float": ["terapung"],
 "digital": ["digital"], "companion": ["teman"], "farm": ["farm"], "your": ["anda"], "but": ["tapi"], "and": ["dan"], "in": ["dalam"],
 "this": ["ni"], "could": ["boleh"], "can": ["boleh"], "did": ["tak"], "just": ["sama"], "the": [], "a": [], "at": []}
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
    out.append({"start": round(start, 2), "end": round(end, 2), "enw": en_sync(c, en[k], c[-1][1]), "words": [{"t": round(w[0], 2), "w": w[2]} for w in c]})
open(f"{P}/remotion/src/captions.ts", "w").write(
    "// Generated by scripts/make_captions.py: BM = original script wording on the VO word timings (bottom line);\n"
    "// EN = phrase-for-phrase translation, each word anchored to the BM word it translates (top line).\n"
    "export type Cap = { start: number; end: number; enw: { t: number; w: string }[]; words: { t: number; w: string }[] };\n"
    f"export const CAPTIONS: Cap[] = {json.dumps(out, ensure_ascii=False, indent=1)};\n")
for c in out: print(f"{c['start']:6.2f}-{c['end']:6.2f}", " ".join(w["w"] for w in c["words"]), "|", " ".join(f"{w['w']}@{w['t']}" for w in c["enw"]))
