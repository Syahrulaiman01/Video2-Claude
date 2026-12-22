# Builds rm/src/lines.json (subtitle chunks) for the Zain VO "Dah Berkali-kali Bertaubat".
# Each phrase = (on-screen text with *gold*/!red! markup, time window [start, end) of its transcript words).
# On-screen words take times spread over that transcript span, so lightly tidied wording still lands on the voice.
import json, os
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(f"{P}/scripts/words_raw.json"))
PH = [
 ("Dah berkali-kali *bertaubat,*", 0, 1.6),
 ("tapi masih ulang !dosa! yang !sama?!", 1.6, 3.9),
 ("Dah *berjanji* nak berubah,", 3.9, 5.6),
 ("tapi akhirnya !jatuh! !lagi?!", 5.6, 8.0),
 ("Kita semua ada *struggle* masing-masing.", 8.0, 10.4),
 ("Ada dosa yang dah !bertahun-tahun!", 10.4, 12.65),
 ("kita cuba *tinggalkan.*", 12.65, 14.0),
 ("Dan di situlah *medan* *perjuangan*", 14.0, 16.2),
 ("kita yang *sebenar.*", 16.2, 17.5),
 ("Antara *perintah* *Allah*", 17.5, 19.0),
 ("dengan !kehendak! !nafsu! sendiri.", 19.0, 21.3),
 ("Tapi yang !bahaya,!", 21.3, 22.4),
 ("apabila kita mula !mencari! !alasan!", 22.4, 24.55),
 ("untuk !membenarkan! !dosa.!", 24.55, 26.5),
 ("“Ala, semua orang pun buat.”", 26.5, 28.6),
 ("“Zaman sekarang memang macam ni.”", 28.6, 30.9),
 ("“Tak apalah, nanti aku berubahlah.”", 30.9, 33.5),
 ("Tanpa sedar, kita lebih mengutamakan", 33.5, 35.9),
 ("!kehendak! !sendiri!", 35.9, 36.65),
 ("daripada *petunjuk* *Allah* dan *Rasul-Nya.*", 36.65, 39.6),
 ("*Ingat…*", 39.6, 40.5),
 ("Jangan jadikan dosa yang !biasa! !dilakukan!", 40.5, 43.05),
 ("sebagai dosa yang kita !anggap! !biasa.!", 43.05, 45.7),
 ("Kalau !jatuh,! *bangkit* *semula.*", 45.7, 48.0),
 ("Kalau !tersasar,! *kembali* *semula.*", 48.0, 50.7),
 ("Jangan pernah berputus asa", 50.7, 52.4),
 ("daripada *rahmat* *Allah.*", 52.4, 54.4),
 ("Belum mampu berubah sepenuhnya?", 54.4, 56.2),
 ("*Teruskan* *berusaha.*", 56.2, 57.5),
]
out = []
for text, a, b in PH:
    ws = text.split(" "); span = [x for x in W if a <= x[0] < b]; row = []
    for k, w in enumerate(ws):
        j = round(k * (len(span) - 1) / max(1, len(ws) - 1))
        key = 2 if w.startswith("*") else 1 if w.startswith("!") else 0
        row.append([round(span[j][0], 2), w.replace("*", "").replace("!", "", 2) if w.count("!") > 2 else w.replace("*", "").strip("!"), key])
    out.append(row)
json.dump(out, open(f"{P}/rm/src/lines.json", "w"), ensure_ascii=False)
for (text, a, b), r in zip(PH, out): print(r[0][0], " ".join(x[2] for x in W if a <= x[0] < b), "=>", " ".join(w for _, w, _ in r))
print("words", len(W))
