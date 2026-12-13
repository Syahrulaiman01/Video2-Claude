# Builds rm/src/lines.json: on-screen phrases (top text block) word-timed to the VO.
# Markup: *word* = gold (hope), !word! = red (pain). Words are matched in order to the transcription.
import json, re, os
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(f"{P}/scripts/words_raw.json"))
PH = [
 "Nak hidup lebih *tenang?* *Perbaiki* *solat.*",
 "Nak rezeki lebih *berkat?* *Perbaiki* *solat.*",
 "Nak lebih *dekat* dengan Allah? *Perbaiki* *solat.*",
 "Kadang-kadang kita !sibuk! nak betulkan hidup,",
 "tapi !lupa! nak betulkan *hubungan* dengan Allah.",
 "Cuba tanya diri sendiri…",
 "Berapa kali *azan* berkumandang, kita jawab, !“Nantilah…”!",
 "!Berjam-jam! menghadap !telefon,!",
 "tapi *lima* *minit* untuk solat pun terasa !berat.!",
 "Dalam Surah Taha, ayat 132,",
 "Allah memerintahkan kita supaya *menjaga* *solat* dan *bersabar* dalam mengerjakannya.",
 "Ingat, amalan *pertama* yang akan dihisab pada hari kiamat ialah *solat.*",
 "Nak mula *memperbaiki* hidup?",
 "Mulakan dengan memperbaiki *solat.*",
 "Tak perlu tunggu !sempurna! baru nak *solat.*",
]
norm = lambda s: re.sub(r"[^a-z]", "", s.lower())
wi = 0; out = []
for ph in PH:
    toks = ph.split(" "); row = []
    for tk in toks:
        key = 2 if tk.startswith("*") else 1 if tk.startswith("!") else 0
        txt = tk.strip("*!")
        n = norm(txt)
        if txt == "ﷺ":   # glyph: takes the transcribed 'SAW' timing
            row.append([W[wi][0], txt, key]); wi += 1; continue
        # transcription splits "bertubi -tubi", "Masing -masing"; join
        a = W[wi][0]; acc = norm(W[wi][2]); wi += 1
        while acc != n and wi < len(W) and len(acc) < len(n):
            acc += norm(W[wi][2]); wi += 1
        if acc != n and n not in ("meredai", "agamamu") and not (n == "agamamu"):
            print("MISMATCH", txt, acc)
        row.append([round(a, 2), txt, key])
    out.append(row)
print("words used", wi, "of", len(W))
json.dump(out, open(f"{P}/rm/src/lines.json", "w"), ensure_ascii=False)
for r in out: print(r[0][0], " ".join(w for _, w, _ in r))
