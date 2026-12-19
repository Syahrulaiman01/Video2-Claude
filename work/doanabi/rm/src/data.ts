// "Doa Yang Menyelamatkan Para Nabi" — content.
// Arabic: Quranic text of each du'a (and al-Bukhari 4563 for Ibrahim). Malay lines are "maksud" (meaning),
// answers marked `ringkas` are a summary of the verses, not a translation. To be checked by an ustaz before posting.
export type Dua = {
  icon: string; tag: string; name: string; story: string;
  ar: string; maksud: string; ref: string;
  ans: string; ansRef: string; ringkas?: boolean;
};
export const DUAS: Dua[] = [
  { icon: "leaf", tag: "BILA KAU TERBUAT SILAP", name: "Nabi Adam a.s.", story: "Baginda dan isterinya makan daripada pohon yang dilarang.",
    ar: "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
    maksud: "“Wahai Tuhan kami, kami telah menzalimi diri kami sendiri. Jika Engkau tidak mengampuni dan merahmati kami, pasti kami termasuk orang yang rugi.”", ref: "Surah al-A‘raf 7:23",
    ans: "“Lalu Adam menerima beberapa kalimah daripada Tuhannya, maka Allah menerima taubatnya.”", ansRef: "Surah al-Baqarah 2:37" },
  { icon: "whale", tag: "BILA KAU RASA TERPERANGKAP", name: "Nabi Yunus a.s.", story: "Ditelan ikan besar, seorang diri dalam kegelapan.",
    ar: "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",
    maksud: "“Tiada Tuhan melainkan Engkau. Maha Suci Engkau, sesungguhnya aku termasuk orang yang zalim.”", ref: "Surah al-Anbiya’ 21:87",
    ans: "“Maka Kami perkenankan doanya dan Kami selamatkan dia daripada kesedihan.”", ansRef: "Surah al-Anbiya’ 21:88" },
  { icon: "well", tag: "BILA KAU PERLUKAN REZEKI", name: "Nabi Musa a.s.", story: "Seorang diri di negeri asing, lapar, tiada rumah dan kerja.",
    ar: "رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",
    maksud: "“Wahai Tuhanku, sesungguhnya aku sangat memerlukan apa jua kebaikan yang Engkau turunkan kepadaku.”", ref: "Surah al-Qasas 28:24",
    ans: "Sejurus selepas doa itu, baginda dijemput, mendapat perlindungan, pekerjaan dan isteri.", ansRef: "Rujuk: Surah al-Qasas 28:25–27", ringkas: true },
  { icon: "ark", tag: "BILA KAU RASA KALAH", name: "Nabi Nuh a.s.", story: "Menyeru kaumnya 950 tahun, hampir tiada yang mendengar.",
    ar: "أَنِّي مَغْلُوبٌ فَانتَصِرْ",
    maksud: "“Sesungguhnya aku telah dikalahkan, maka tolonglah aku.”", ref: "Surah al-Qamar 54:10",
    ans: "“Maka Kami perkenankan doanya, lalu Kami selamatkan dia dan keluarganya daripada bencana yang besar.”", ansRef: "Surah al-Anbiya’ 21:76" },
  { icon: "spring", tag: "BILA KAU SAKIT ATAU DIUJI", name: "Nabi Ayyub a.s.", story: "Hilang kesihatan, harta dan anak-anak, namun tetap sabar.",
    ar: "أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ",
    maksud: "“Sesungguhnya aku ditimpa kesusahan, dan Engkaulah Yang Maha Penyayang di antara semua penyayang.”", ref: "Surah al-Anbiya’ 21:83",
    ans: "“Maka Kami perkenankan doanya, lalu Kami hilangkan kesusahan yang menimpanya.”", ansRef: "Surah al-Anbiya’ 21:84" },
  { icon: "fire", tag: "BILA KAU TAKUT", name: "Nabi Ibrahim a.s.", story: "Kaumnya menyalakan api besar dan mencampakkan baginda ke dalamnya.",
    ar: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    maksud: "“Cukuplah Allah bagi kami, dan Dialah sebaik-baik Pelindung.”", ref: "Diucapkan Nabi Ibrahim · HR al-Bukhari (4563)",
    ans: "“Kami berfirman: Wahai api, jadilah sejuk dan selamat bagi Ibrahim.”", ansRef: "Surah al-Anbiya’ 21:69" },
  { icon: "mihrab", tag: "BILA KAU MENANTI YANG MUSTAHIL", name: "Nabi Zakaria a.s.", story: "Sudah sangat tua dan isterinya mandul. Namun baginda tetap meminta.",
    ar: "رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ",
    maksud: "“Wahai Tuhanku, janganlah Engkau biarkan aku seorang diri, dan Engkaulah sebaik-baik Yang Mewarisi.”", ref: "Surah al-Anbiya’ 21:89",
    ans: "“Maka Kami perkenankan doanya dan Kami kurniakan kepadanya Yahya.”", ansRef: "Surah al-Anbiya’ 21:90" },
  { icon: "shirt", tag: "BILA HATIMU HANCUR", name: "Nabi Yaakub a.s.", story: "Kehilangan Yusuf bertahun-tahun, menangis hingga matanya menjadi putih.",
    ar: "إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ",
    maksud: "“Sesungguhnya hanya kepada Allah aku mengadukan kesusahan dan kesedihanku.”", ref: "Surah Yusuf 12:86",
    ans: "Penglihatannya kembali, dan baginda bertemu semula dengan Yusuf.", ansRef: "Rujuk: Surah Yusuf 12:96–100", ringkas: true },
];
export const CLOSE = { ar: "ادْعُونِي أَسْتَجِبْ لَكُمْ", maksud: "“Berdoalah kepada-Ku, nescaya Aku perkenankan bagimu.”", ref: "Surah Ghafir 40:60" };
