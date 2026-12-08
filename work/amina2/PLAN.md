# AMINA – Video Kesedaran "Seisi Keluarga" (9:16) · Pelan v1

**Spesifikasi:** 1080×1920, 30 fps, MP4 H.264. VO 50.4 s ditambah ~2 s untuk tahan outro, jadi **~52.5 s**. Brief minta 30–40 s, tapi VO yang dibekalkan 50.4 s dan VO ialah garis masa utama.
**Gaya:** "Magical Islamic Learning": gradien ungu #240F46 → #803CCB, lavender #C49AF5, emas #FFD34E, putih. Zarah emas halus, objek 3D terapung (CSS 3D perspective), corak geometri Islam halus.
**Framework:** Remotion + React + TypeScript seperti diminta. Ada komponen boleh guna semula: `AminaTheme`, `Phone`, `KineticText`, `Sparkles`, `AminaSignatureOutro`.
**Teks:** tipografi kinetik terpilih sahaja, bukan sari kata penuh.

## Transkrip VO (Whisper, dibetulkan)
Pembetulan: "Aminah" → AMINA, "kuis kafar" → kuiz KAFA, "Nuri" → Noori.

## Beat table

| # | Masa | VO | Visual | Teks di skrin |
|---|---|---|---|---|
| 1 | 0.0–4.3 | Pernah tak anak tiba-tiba tanya soalan agama, | Gelembung cakap besar pop di tengah dari frame 0, tanda soal terapung, kamera push-in | ANAK TANYA SOALAN AGAMA? (perkataan masuk ikut sebutan: 0.6 / 1.6 / 2.1) |
| 2 | 4.3–5.85 | sampai kita sendiri terkedu nak jawab? | Slam + impak + beku sekejap (freeze ~0.3 s) pada "terkedu" | TERKEDU NAK JAWAB? |
| 3 | 5.9–8.9 | Kadang-kadang soalan dia nampak simple je. | Ilustrasi vektor ringkas ibu/bapa dan anak (siluet bulat, mesra), gelembung soalan, parallax | SIMPLE (masuk yakin pada 7.96) |
| 4 | 9.0–13.9 | Tapi bila nak terangkan supaya dia faham, bukan senang rupanya. | "SIMPLE" pecah jadi banyak tanda soal pada "Tapi"; buku dan ikon terapung keliling ibu bapa | BUKAN SENANG (12.0) |
| 5 | 14.3–16.5 | Sebab tu adanya AMINA. | Tanda soal larut jadi zarah emas → logo AMINA glow (15.5) → telefon naik + Cikgu Amina di sisi, sapuan cahaya | (logo) |
| 6 | 16.6–19.4 | Dalam satu aplikasi ni, anak boleh belajar | Telefon berputar 3D, kamera orbit kecil | SATU APLIKASI |
| 7 | 19.4–20.9 | asas agama, | Skrin Utama (modul Tahap 3) + buku 3D terapung | ASAS FARDU AIN |
| 8 | 20.9–22.0 | buat kuiz KAFA, | Skrin soalan kuiz sebenar, kad kuiz + tanda ✓ + bintang | KUIZ KAFA |
| 9 | 22.0–23.2 | belajar mengaji. | Skrin ayat (Al-'Asr) asal + ikon mikrofon + waveform | BELAJAR MENGAJI |
| 10 | 23.3–26.2 | Malah boleh bertanya terus dengan Cikgu Amina. | Skrin chat sebenar + gelembung bertebaran | TANYA CIKGU AMINA |
| 11 | 26.2–30.0 | Yang menariknya, sambil belajar, anak boleh tengok | Noori masuk melantun, cincin bercahaya | BELAJAR SAMBIL NOORI MEMBESAR! |
| 12 | 30.0–32.9 | karakter comel bernama Noori membesar! | 6 peringkat: Benih → Tunas → Anak Pokok → Mekar → Berbunga → Bercahaya, satu demi satu dengan zarah emas | (nama peringkat) |
| 13 | 33.0–35.2 | Mak ayah pun boleh guna AMINA untuk | Peralihan ke suasana tenang/elegan: garisan emas, corak geometri | MAK AYAH PUN BOLEH |
| 14 | 35.3–39.6 | baca Al-Quran, semak waktu solat dan bertanya tentang agama. | 3 kad ciri muncul ikut perkataan: Al-Quran (35.3), Waktu Solat (36.4), Tanya Amina (38.0), dengan mockup telefon | AL-QURAN · WAKTU SOLAT · TANYA AMINA |
| 15 | 39.7–45.3 | Tak perlu lama pun. Cuba luangkan 10 minit sehari untuk belajar bersama. | Jam bulat besar; angka 10 jadi fokus (42.3); buku, bintang, watak AMINA keliling; gerakan lebih perlahan | 10 MINIT SEHARI |
| 16 | 45.4–52.5 | Jom kenali AMINA. Satu aplikasi Islam untuk seisi keluarga. | **AMINA Signature Outro**: Cikgu Amina masuk dari kiri, logo di tengah (scale-up), Noori melantun dari kanan, lencana Google Play + App Store, chime akhir, tahan ~2 s | Satu Aplikasi Islam Untuk Seisi Keluarga · Jom Muat Turun AMINA! |

## Audio
VO asal tanpa diubah. Muzik latar lembut disintesis dengan kod (tiada sampel luar), ~16 dB di bawah suara dan diduck. SFX lembut: pop, whoosh, sparkle, tap UI, chime. Tiada audio bacaan Al-Quran dimainkan. Master −14 LUFS, puncak ≤ −1.5 dBTP.

## Aset

| Aset | Guna | Status |
|---|---|---|
| Logo AMINA | Babak 5, outro | Ada |
| Gambar baru Cikgu Amina + Noori (tudung ungu, pegang tablet) | Babak 5, 15, outro | Ada (perlu dipotong daripada latar putih) |
| Screenshot: Utama, Quran, Ayat, Kuiz, Soalan, Chat | Babak 7–10, 14 | Ada |
| Lencana Google Play (BM) + App Store (EN) | Outro | Ada (dari video lepas) |
| **Skrin Waktu Solat** | Babak 14 | **Tiada** |
| **Skrin "sisi dewasa" / ibu bapa** | Babak 13–14 | **Tiada**: guna skrin Quran dan Chat yang ada |
| **Artwork rasmi 6 peringkat Noori (resolusi tinggi)** | Babak 12 | **Tiada**: hanya ikon kecil (~60 px) dalam skrin Utama |
| Ilustrasi ibu bapa + anak | Babak 3–4 | Saya lukis sebagai grafik vektor ringkas (bukan watak AMINA) |

## Peraturan
Tiada "AMINA AI", tiada QOF Digital, tiada FishSpeak. Tiada teks Al-Quran dijana atau diubah (ayat hanya dari screenshot asal). Bar status telefon dipotong daripada semua screenshot. Ejaan: "Fardu Ain" ikut ejaan standard DBP (brief tulis "Fardhu"), sama seperti video lepas.
