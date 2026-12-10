// Word timestamps measured from the supplied English voice-over (faster-whisper large-v3, word level).
export const VO = {
  // 1 hook
  you: 0.0, dayOff: 0.52, but: 1.12, fish: 1.7, never: 1.98, doo: 2.52,
  // 2 reality
  weekends: 3.38, publicH: 4.02, holidays: 4.34, even: 5.12, pouring: 5.84, outside: 6.12, farm1: 7.22, needs: 7.78,
  // 3 worries
  sometimes: 8.84, dinner: 10.06, family: 10.64, suddenly: 11.48, wondering: 12.48,
  fed: 13.12, water: 14.48, everything: 15.66, farm2: 17.1,
  // 4 connection
  thats: 17.78, reality: 18.38, farmer: 19.42,
  // 5 perspective
  butw: 19.9, world: 20.72, everything2: 21.36, digital: 22.36, why: 22.96, managing: 23.64, easier: 24.56,
  // 6 reveal
  thatsWhy: 25.52, created: 26.36, fishspeak1: 26.72,
  // 7 support
  not: 27.44, replace: 28.14, experience: 29.02, butt: 29.7, support: 30.08, technology: 30.84,
  // 8 future
  because: 31.56, future: 32.22, aquaculture: 32.74, growing: 34.34, its: 35.38, farming: 35.92, smarter: 36.4,
  // 9 outro
  fishspeak2: 37.54, your: 38.22, companion: 39.46,
  voEnd: 40.0,
} as const;

/** Scene windows in seconds; neighbours overlap for transitions. */
export const SCENES = {
  s1: [0, 3.55],
  s2: [3.2, 8.95],
  s3: [8.6, 17.95],
  s4: [17.6, 20.9],
  s5: [19.8, 25.75],
  s6: [25.3, 27.75],
  s7: [27.3, 31.85],
  s8: [31.4, 37.75],
  s9: [37.3, 43],
} as const;
