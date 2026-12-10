// Word timestamps measured from the supplied Malay voice-over (faster-whisper large-v3, word level).
export const VO = {
  // 1 hook
  kita: 0.0, cuti1: 0.36, tapi1: 0.86, ikan1: 1.48, tak1: 2.98, pernah: 3.12, cuti2: 3.34,
  // 2 tanggungjawab
  hari1: 3.92, ahad: 4.44, hari2: 5.26, raya: 5.56, tengah1: 6.42, hujan: 6.84, lebat: 7.12, farm1: 8.16, tetap: 8.7, jaga: 9.58,
  // 3 fikiran
  kadang: 10.02, makan1: 11.14, keluarga: 11.56, tiba: 12.74, terfikir1: 13.2,
  ikan2: 13.78, air: 15.14, okey: 15.92, ada: 16.5, masalah: 17.3, farm2: 18.08,
  // 4 emosi
  itulah: 18.88, kehidupan: 19.4, farmer1: 20.06,
  // 5 digital
  tapi2: 20.68, terfikir2: 22.2, dalam: 22.82, dunia: 23.3, semuanya: 24.3, digital: 25.14, kenapa: 25.72, pengurusan: 26.46, mudah: 28.06,
  // 6 reveal
  sebab1: 28.48, kami1: 29.3, bangunkan: 29.62, fishspeak1: 30.16,
  // 7 bantu
  bukan1: 30.68, gantikan: 31.36, pengalaman: 31.86, tapi3: 33.1, bantu: 33.92, teknologi: 35.12,
  // 8 masa depan
  sebab2: 35.9, percaya: 36.66, masa: 37.26, depan: 37.66, akuakultur: 38.08, bukan2: 38.74, sekadar: 39.04, berapa: 39.84, banyak: 40.32, hasilkan: 41.72,
  tapi4: 42.32, bagaimana: 42.8, mengurusnya: 44.0, dengan: 44.58, lebih: 44.88, bijak: 45.28,
  // 9 outro
  fishspeak2: 45.82, teman: 46.64, anda: 48.18,
  voEnd: 48.6,
} as const;

/** Scene windows in seconds; neighbours overlap for transitions. */
export const SCENES = {
  s1: [0, 4.3],
  s2: [3.85, 10.25],
  s3: [9.9, 18.95],
  s4: [18.6, 21.6],
  s5: [20.6, 28.95],
  s6: [28.4, 31.2],
  s7: [30.8, 36.25],
  s8: [35.8, 46.05],
  s9: [45.6, 51.5],
} as const;
