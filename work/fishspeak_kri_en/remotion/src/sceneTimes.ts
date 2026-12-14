import { DURATION_S } from "./theme";
import { VO } from "./timing";

/** Scene windows [from, to] in absolute seconds, all keyed to VO words. */
export const SC = {
  s1: [0, VO.according - 0.15],
  s2: [VO.according - 0.45, VO.y2025 - 0.9],
  s3: [VO.y2025 - 1.2, VO.why - 0.9],
  s4: [VO.why - 1.2, VO.kri2 - 0.3],
  s5: [VO.kri2 - 0.6, VO.so - 0.2],
  s6: [VO.so - 0.5, VO.imagine - 0.2],
  s7: [VO.imagine - 0.5, VO.from - 0.2],
  s8: [VO.from - 0.5, VO.technology - 0.2],
  s9: [VO.technology - 0.5, VO.because2 - 0.2],
  s10: [VO.because2 - 0.5, VO.discover - 0.2],
  s11: [VO.discover - 0.5, DURATION_S],
} as const satisfies Record<string, readonly [number, number]>;
