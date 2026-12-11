// Word timestamps measured from the supplied Malay voice-over (Rizal; faster-whisper large-v3, word level).
export const VO = {
  // 1 hook
  air1: 0.0, bersih: 0.78, jangan: 1.32, anggap: 2.24, ikan1: 2.72, okey: 3.62,
  // 2 tak nampak
  dalam1: 4.26, akuakultur1: 4.94, ada: 5.68, benda: 6.52, mata: 7.1, tak1: 7.64, nampak: 8.16,
  // 3 tiga faktor
  kandungan: 8.74, oksigen: 9.36, tahap: 10.16, ph: 10.56, suhu: 11.22, semua: 12.2, mempengaruhi: 13.46, kesihatan: 14.24, tumbesaran: 15.1,
  // 4 air jernih
  malah: 16.16, air2: 16.84, jernih: 17.78, belum: 18.38, tentu: 18.88, sesuai: 19.38, hidup: 20.22,
  // 5 pemerhatian
  sebab: 20.64, industri: 21.6, pemerhatian: 23.04, sahaja: 23.9, tak2: 24.4, semestinya: 24.72, mencukupi: 25.36,
  // 6 data
  kita: 25.98, perlukan: 26.56, data: 27.04, memahami: 28.14, sebenarnya: 29.46, berlaku: 30.12, kolam: 30.8,
  // 7 teknologi
  di: 31.26, teknologi: 32.1, memainkan: 32.96, peranan: 33.46, membantu: 34.16, farmer: 34.78, membuat: 35.02, keputusan: 35.54, baik: 36.7,
  // 8 outro
  kenali: 37.22, akuakultur3: 37.88, dekat: 39.02, bersama: 39.44, fishspeak: 40.04, teman: 40.68, anda: 42.46,
  voEnd: 42.95,
} as const;

/** Scene windows in seconds; neighbours overlap for transitions. */
export const SCENES = {
  s1: [0, 4.45],
  s2: [4.1, 8.85],
  s3: [8.55, 16.3],
  s4: [16.0, 20.75],
  s5: [20.45, 26.1],
  s6: [25.8, 31.4],
  s7: [31.05, 37.35],
  s8: [36.95, 46.5],
} as const;
