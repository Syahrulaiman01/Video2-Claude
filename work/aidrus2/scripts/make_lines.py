# Builds rm/src/lines.json for a lecture clip in Kelantan dialect.
# Each phrase = (on-screen text with *gold*/!red! markup, time window [start, end) of its transcript words).
# On-screen words take times spread over that transcript span, so lightly tidied wording still lands on the voice.
import json, os
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(f"{P}/scripts/words_raw.json"))
PH = [
 ("Apakah amalan yang paling *mudah*", 0, 2.4),
 ("tapi *besar* *pahalanya?*", 2.4, 5.3),
 ("*Dua* *amalan.*", 5.4, 6.8),
 ("Pertama, Nabi ﷺ kata: barang siapa yang *sedekah,*", 6.8, 10.3),
 ("maka jadilah setiap *suap* yang orang makan hartanya", 10.3, 13.2),
 ("sebesar *Gunung* *Uhud* pada hari kiamat.", 13.2, 16.0),
 ("Kita belanja kawan-kawan kita makan.", 16.0, 19.0),
 ("Duit kita, dia makan *sesuap.*", 19.0, 21.0),
 ("Jadi sebesar *Gunung* *Uhud* pada hari kiamat.", 21.0, 24.8),
 ("Kalau *tujuh* *suap,* *tujuh* *Gunung* *Uhud.*", 24.8, 27.5),
 ("Lalu sahabat kata: itu orang ada !duit,!", 27.5, 29.7),
 ("tapi orang !miskin…?!", 29.7, 32.4),
 ("Nabi ﷺ kata: mereka sebut", 32.4, 33.8),
 ("*Subhanallah* *wa* *bihamdihi,* *Subhanallahil* *'azim*", 33.8, 36.9),
 ("*Penuh* *neraca* pada hari kiamat.", 36.9, 39.5),
 ("*Mudah* tak?", 39.5, 40.7),
 ("Jadi orang *kaya* boleh,", 40.7, 42.4),
 ("orang *miskin* pun boleh juga.", 42.4, 44.45),
 ("Dah, penuh. *Mudah* tak?", 44.45, 47),
]
out = []
for text, a, b in PH:
    ws = text.split(" "); span = [x for x in W if a <= x[0] < b]; row = []
    for k, w in enumerate(ws):
        j = round(k * (len(span) - 1) / max(1, len(ws) - 1))
        key = 2 if w.startswith("*") else 1 if w.startswith("!") else 0
        row.append([round(span[j][0], 2), w.strip("*!"), key])
    out.append(row)
json.dump(out, open(f"{P}/rm/src/lines.json", "w"), ensure_ascii=False)
for (text, a, b), r in zip(PH, out): print(r[0][0], " ".join(x[2] for x in W if a <= x[0] < b), "=>", " ".join(w for _, w, _ in r))
print("words", len(W))
