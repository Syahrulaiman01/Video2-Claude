import { DURATION_S } from "./theme";
import { VO } from "./timing";

/** Scene windows [from, to] in absolute seconds, keyed to VO words. */
export const SC = {
  s1: [0, VO.kini - 0.05],
  s2: [VO.kini - 0.35, VO.melalui - 0.1],
  s3: [VO.melalui - 0.4, VO.pantau - 0.1],
  s4: [VO.pantau - 0.4, VO.lebih1 - 0.05],
  s5: [VO.lebih1 - 0.35, VO.ambil - 0.1],
  s6: [VO.ambil - 0.4, VO.lebih6 - 0.08],
  s7: [VO.lebih6 - 0.35, VO.daftar - 0.08],
  s8: [VO.daftar - 0.35, VO.fs11 - 0.1],
  s9: [VO.fs11 - 0.45, DURATION_S],
} as const satisfies Record<string, readonly [number, number]>;
