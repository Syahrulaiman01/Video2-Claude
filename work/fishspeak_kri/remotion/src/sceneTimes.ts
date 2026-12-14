import { DURATION_S } from "./theme";
import { VO } from "./timing";

/** Scene windows [from, to] in absolute seconds, all keyed to VO words. */
export const SC = {
  s1: [0, VO.menurut - 0.15],
  s2: [VO.menurut - 0.45, VO.y2025 - 0.75],
  s3: [VO.y2025 - 1.05, VO.kenapa - 0.3],
  s4: [VO.kenapa - 0.6, VO.kajian - 0.3],
  s5: [VO.kajian - 0.6, VO.persoalannya - 0.2],
  s6: [VO.persoalannya - 0.5, VO.bayangkan - 0.2],
  s7: [VO.bayangkan - 0.5, VO.antara - 0.2],
  s8: [VO.antara - 0.5, VO.penggunaan - 0.2],
  s9: [VO.penggunaan - 0.5, VO.sebab3 - 0.2],
  s10: [VO.sebab3 - 0.5, VO.kenali - 0.2],
  s11: [VO.kenali - 0.5, DURATION_S],
} as const satisfies Record<string, readonly [number, number]>;
