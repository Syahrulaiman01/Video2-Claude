# Builds rm/src/lines.json (subtitle chunks) for the Zain VO "Satu Zikir, 3 Kali".
# Each phrase = (on-screen text with *gold*/!red! markup, time window [start, end) of its transcript words).
# On-screen words take times spread over that transcript span, so lightly tidied wording still lands on the voice.
import json, os
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(f"{P}/scripts/words_raw.json"))
PH = [
 ("Bayangkan…", 0, 0.7),
 ("ada satu *zikir*", 0.7, 2.1),
 ("yang hanya perlu dibaca *tiga* *kali,*", 2.1, 4.1),
 ("tetapi *timbangannya* *lebih* *berat*", 4.1, 6.8),
 ("daripada zikir selama !berjam-jam!!", 6.8, 9.1),
 ("Nak tahu apa *zikirnya?*", 9.1, 10.9),
 ("Suatu pagi, Rasulullah ﷺ", 11.0, 13.5),
 ("keluar selepas solat *Subuh,*", 13.5, 16.1),
 ("meninggalkan isterinya,", 16.1, 17.7),
 ("Saidatina Juwairiyah,", 17.7, 19.2),
 ("yang sedang *berzikir.*", 19.2, 20.8),
 ("Apabila baginda kembali", 20.8, 22.5),
 ("pada waktu *Duha,*", 22.5, 23.4),
 ("isterinya masih berada", 23.4, 25.2),
 ("di tempat yang sama,", 25.2, 26.2),
 ("*mengingati* *Allah.*", 26.2, 27.4),
 ("Lalu Rasulullah ﷺ memberitahu", 27.4, 31.7),
 ("bahawa baginda telah mengucapkan", 31.7, 33.9),
 ("*empat* *kalimah*", 33.9, 35.2),
 ("sebanyak *tiga* *kali.*", 35.2, 36.9),
 ("Jika ditimbang dengan segala zikir", 36.9, 39.3),
 ("yang diucapkan isterinya sejak pagi tadi,", 39.3, 41.6),
 ("kalimah tersebut", 41.6, 42.9),
 ("*lebih* *berat* *timbangannya.*", 42.9, 44.7),
 ("*Apakah* *zikir* *itu?*", 44.7, 46.5),
 ("Maksudnya:", 56.3, 57.4),
 ("Maha Suci Allah dan segala puji bagi-Nya,", 57.4, 61.1),
 ("sebanyak bilangan makhluk-Nya,", 61.1, 63.3),
 ("menurut kadar keredaan-Nya,", 63.3, 65.6),
 ("seberat Arasy-Nya", 65.6, 66.9),
 ("dan sebanyak tinta kalimah-Nya.", 66.9, 69.6),
 ("*Subhanallah!*", 70.0, 71.2),
 ("Begitu *ringkas* di lidah,", 71.2, 73.1),
 ("namun begitu *besar* *nilainya*", 73.1, 75.6),
 ("di sisi *Allah.*", 75.6, 76.4),
 ("Kita mampu luangkan !berjam-jam!", 76.5, 78.9),
 ("untuk !scroll! !media! !sosial.!", 78.9, 80.4),
 ("Apa kata kita luangkan", 80.4, 82.3),
 ("*kurang* *daripada* *satu* *minit*", 82.3, 84.0),
 ("untuk *mengingati* *Allah?*", 84.0, 85.4),
 ("Jom, jadikan", 85.5, 87.1),
 ("*zikir* *ini* amalan *setiap* *pagi.*", 87.1, 89.1),
 ("*Baca* sebanyak *tiga* *kali.*", 89.1, 91.5),
 ("Semoga kalimah yang *ringan* di lidah ini", 91.5, 93.8),
 ("menjadi *pemberat* *timbangan* *amal* kita", 93.8, 96.1),
 ("di akhirat kelak.", 96.1, 97.6),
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
