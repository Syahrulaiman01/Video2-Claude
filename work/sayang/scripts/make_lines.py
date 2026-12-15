# Builds rm/src/lines.json: on-screen phrases (top text block) word-timed to the VO.
# Markup: *word* = gold (hope), !word! = red (pain). Words are matched in order to the transcription.
import json, re, os
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(f"{P}/scripts/words_raw.json"))
# Whisper mishears a few dialect words; fix the transcript tokens (same count, same timing).
FIX = {"mu'min.": "mukmin.", "fasih.": "fasik.", "maafkan": "Maha", "apa.": "Pengampun."}
for x in W: x[2] = FIX.get(x[2], x[2])
PH = [
 "Apakah tanda Allah masih *sayang* pada kita",
 "walaupun kita banyak berbuat !dosa?!",
 "Buat dosa ke, tak buat dosa ke,",
 "semua orang *beriman,* Allah *sayang.*",
 "Sehingga yang buat !dosa! pun Allah *sayang,* ya.",
 "Orang dosa macam mana?",
 "Yang *minta* *maaf* pada Allah.",
 "Orang yang *minta* *maaf* pada Allah, Allah *sayang* dia.",
 "Kita ni ada *baik,* ada !jahat.!",
 "Tapi, sama-sama *beriman* pada Allah dan Rasul.",
 "Dia panggil orang *mukmin.*",
 "Kata Imam Nawawi, semua orang beriman *kekasih* Allah walaupun !fasik.!",
 "Allah tak suka kita buat !salah.!",
 "Allah suka kita… banyaknya !dosa,!",
 "tapi banyak pula *minta* *maaf.*",
 "Seribu kali buat !dosa,! seribu kali pula *minta* *maaf.*",
 "Allah *kasih* orang lagu tu.",
 "Bukan kasih !dosa! dia tu.",
 "Kerana dia sedar, Aku *Maha* *Pengampun.*",
 "Hak tu dia nak. Dah.",
]
norm = lambda s: re.sub(r"[^a-z]", "", s.lower().replace("…",""))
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
