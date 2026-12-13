// Word timestamps measured from the supplied Malay voice-over (Rizal; faster-whisper large-v3, word level).
export const VO = {
  // 1 hook
  ingat: 0.0, banyak1: 1.12, makan1: 1.4, ikan1: 1.94, cepat: 2.52, besar: 2.82, silap: 3.54,
  // 2 lebih banyak ≠ lebih baik
  dalam1: 4.56, akuakultur1: 5.16, lebih1: 5.84, makanan1: 6.54, tak1: 7.04, semestinya: 7.32, lebih2: 7.92, baik: 8.12,
  // 3 kenyang, terkumpul
  kalau: 8.56, kenyang: 9.38, makanan2: 9.88, habis: 10.74, terkumpul: 11.54, kolam: 12.3,
  // 4 kesan
  lama: 12.82, kualiti: 13.68, terjejas: 14.76, ikan3: 15.42, stres: 16.6, duit: 17.18, membazir: 18.3,
  // 5 apa / bila / berapa
  nak: 19.04, besarkan: 19.38, bukan1: 20.28, apa: 21.44, makan5: 22.26, tapi1: 22.66, bila: 23.6, berapa: 24.4, banyak5: 24.88,
  // 6 tabiat
  sebab: 25.88, memahami: 26.74, tabiat: 27.28, pemakanan: 27.7, penting: 28.9, akuakultur2: 29.7,
  // 7 pengurusan
  kadang: 30.42, bukan2: 31.32, perlukan1: 32.28, banyak7: 32.8, makanan7: 33.12, tapi2: 33.7, kita: 34.14, cara: 35.1, pengurusan: 35.36, bijak: 36.24,
  // 8 outro
  kenali: 36.84, akuakultur3: 37.46, bersama: 38.02, fishspeak: 38.48, teman: 39.14, anda: 40.6,
  voEnd: 41.05,
} as const;

/** Scene windows in seconds; neighbours overlap for transitions. */
export const SCENES = {
  s1: [0, 4.55],
  s2: [4.3, 8.7],
  s3: [8.35, 12.95],
  s4: [12.6, 19.15],
  s5: [18.85, 26.0],
  s6: [25.6, 30.55],
  s7: [30.2, 37.0],
  s8: [36.6, 44.5],
} as const;
