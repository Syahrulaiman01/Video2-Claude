// Word timestamps measured from the supplied voice-over (faster-whisper large-v3, word level).
// Every scene boundary and cue below is taken from these.
export const VO = {
  // Scene 01
  orang: 0.0, senang: 1.52, bagi: 2.4, makan: 3.0, besar: 3.62, jual: 5.0,
  // Scene 02
  tapi: 5.52, farm1: 7.08, penatnya: 8.64,
  // Scene 03
  pagi: 9.82, kolam: 11.34, tengah: 11.8, makanan1: 13.62, malam: 14.32, kepala: 15.9, masih: 16.42, keadaan1: 17.22, ikan2: 17.6, farm2: 18.08,
  // Scene 04
  kadang: 18.58, teknologi1: 20.64, cuma: 21.26, mula1: 22.74, mana: 23.14,
  // Scene 05
  sebab1: 23.7, adanya: 24.46, fishspeak1: 25.04,
  // Scene 06
  kami: 25.54, pantau: 26.94, urus: 28.44, pemberian: 29.0, rekod: 30.16, farm3: 30.56, mudah: 31.98,
  // Scene 07
  tak: 32.48, ubah: 33.14, hari: 34.46, mula2: 35.18, langkah: 36.04, cukup: 37.22,
  // Scene 08
  sebab2: 37.72, teknologi2: 38.4, memudahkan: 39.74, kita: 40.76, bukan: 41.08, menambah: 41.62, kerja: 42.18,
  // Scene 09
  fishspeak2: 42.9, teman: 43.62, digital: 44.2, anda: 45.28,
  voEnd: 45.6,
} as const;

/** Scene windows in seconds (from, to). Neighbouring scenes overlap slightly for transitions. */
export const SCENES = {
  s1: [0, 5.75],
  s2: [5.35, 9.95],
  s3: [9.6, 18.75],
  s4: [18.4, 24.4],
  s5: [23.65, 26.6],
  s6: [25.95, 32.85],
  s7: [32.35, 38.05],
  s8: [37.6, 43.1],
  s9: [42.7, 48],
} as const;
