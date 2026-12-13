# Builds rm/src/lines.json: on-screen phrases (top text block) word-timed to the VO.
# Markup: *word* = gold (hope), !word! = red (pain). Words are matched in order to the transcription.
import json, re, os
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(f"{P}/scripts/words_raw.json"))
PH = [
 "Pernah tak kau rasa, kenapa hidup orang lain nampak *mudah,*",
 "tapi hidup kau !diuji! !bertubi-tubi?!",
 "Kau dah cuba jadi *baik,* dah banyak *berdoa…*",
 "tapi !masalah! tetap !datang.!",
 "Adakah Allah !tak! !sayang?!",
 "Nabi Muhammad ﷺ bersabda:",
 "“Apabila Allah *mencintai* sesuatu kaum, Allah akan *menguji* mereka.”",
 "Ada yang diuji dengan !kewangan,! ada yang diuji dengan !kesihatan,! ada yang diuji dengan !keluarga.!",
 "Masing-masing ada *perjuangan* yang orang lain !tak! !nampak.!",
 "Tapi ingat, hidup yang !susah! bukan bermakna Allah !membenci! kita.",
 "Dan hidup yang *senang* bukan *jaminan* Allah meredai kita.",
 "Jangan minta ujian yang !berat.!",
 "Mintalah *kesihatan,* *kesejahteraan* dan hati yang *tetap* *teguh* ketika diuji.",
 "Ya Allah, *tetapkanlah* *hatiku* di atas agama-Mu.",
 "Kalau !penat,! *berehatlah.*",
 "Kalau !sedih,! *mengadulah* kepada Allah.",
 "Kalau tak mampu hadapi !seorang! !diri,!",
 "*mintalah* *pertolongan.*",
 "*Sabar* bukan bermaksud kau tak boleh !menangis.!",
 "*Sabar* juga bukan bermaksud kau perlu menanggung semuanya !sendirian.!",
 "Teruskan *berbuat* *baik,* walaupun hidup tak selalu baik kepada kau.",
 "Semoga setiap *kesabaran* kita menjadi *bekalan* menuju *syurga.*",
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
