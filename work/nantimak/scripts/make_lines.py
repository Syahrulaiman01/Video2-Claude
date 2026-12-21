# Builds rm/src/lines.json (subtitle phrases) for the Zain VO "Nanti Mak Ajar…".
# Each phrase = (on-screen text with *gold*/!red! markup, time window [start, end) of its transcript words).
# On-screen words take times spread over that transcript span, so lightly tidied wording still lands on the voice.
import json, os
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(f"{P}/scripts/words_raw.json"))
PH = [
 ("Ada seorang anak yang selalu *berjanji*", 0, 2.3),
 ("nak belajar *mengaji* dengan maknya.", 2.3, 3.9),
 ("Setiap malam, mak akan duduk di ruang tamu", 4.0, 6.9),
 ("sambil membuka *Al-Quran.*", 6.9, 8.4),
 ("“Jom mengaji dengan *mak.*”", 8.4, 9.8),
 ("Tapi anaknya terlalu asyik bermain *telefon.*", 9.8, 13.0),
 ("“Nanti la mak. *Esok* mak ajar.”", 13.0, 15.4),
 ("Mak hanya *tersenyum.*", 15.4, 17.4),
 ("Esoknya, perkara yang sama berulang.", 17.4, 20.0),
 ("Hari berganti hari.", 20.0, 21.7),
 ("*Tahun* berganti *tahun.*", 21.7, 23.4),
 ("Anak kecil itu semakin *dewasa.*", 23.4, 25.8),
 ("Rambut mak pula semakin *memutih.*", 25.8, 28.2),
 ("Namun, jawapannya masih sama.", 28.3, 31.0),
 ("“Nanti la *mak…*”", 31.0, 32.8),
 ("Sehinggalah pada suatu hari,", 32.8, 34.5),
 ("rumah itu menjadi begitu *sunyi.*", 34.5, 37.0),
 ("Tiada lagi suara yang mengajaknya *mengaji.*", 37.0, 39.5),
 ("Tiada lagi *mak* yang menunggunya di ruang tamu.", 39.5, 42.3),
 ("Yang tinggal hanyalah sehelai *sejadah*", 42.3, 45.0),
 ("dan sebuah *Al-Quran.*", 45.0, 46.6),
 ("Malam itu, dia membuka Al-Quran", 46.6, 49.2),
 ("peninggalan *maknya.*", 49.2, 50.3),
 ("Dia cuba membaca.", 50.3, 51.7),
 ("Namun, bacaannya masih *tersekat-sekat.*", 51.7, 54.8),
 ("Air matanya mula *mengalir.*", 54.8, 57.0),
 ("“Mak… hari ini saya dah ada *masa.*", 57.0, 59.9),
 ("Tapi mak dah tak ada nak *ajar* saya.”", 59.9, 62.5),
 ("Andai masa boleh *diulang,*", 62.5, 64.4),
 ("pasti dia mahu duduk di sebelah *maknya* sekali lagi.", 64.4, 67.7),
 ("Namun, masa yang telah berlalu *takkan* *kembali.*", 67.7, 71.2),
 ("Dia akhirnya *sedar.*", 71.2, 72.6),
 ("Masih ada *kesempatan* untuk memperbaiki dirinya", 72.6, 75.7),
 ("dan *mendoakan* maknya.", 75.7, 77.5),
 ("Telefon yang dahulu membuatkan dia leka,", 77.5, 79.9),
 ("kini digunakan untuk menuntut *ilmu* *agama.*", 79.9, 82.6),
 ("Bersama *AMINA,* dia mula belajar mengaji semula,", 82.6, 85.8),
 ("membaca *Al-Quran,*", 85.8, 86.9),
 ("dan mengukuhkan *ilmu* *asas* agama Islam.", 86.9, 89.8),
 ("Kita tak mampu mengubah *masa* *lalu.*", 89.8, 92.1),
 ("Tetapi kita masih boleh menentukan", 92.1, 94.5),
 ("bagaimana kita menjalani *hari* *ini.*", 94.5, 97.0),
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
