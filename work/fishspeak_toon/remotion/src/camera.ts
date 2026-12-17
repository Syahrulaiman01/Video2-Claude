import { VO } from "./timing";
import { lerp, track } from "./components/kf";

/** World box (diorama coordinates) is 1000 × 900. At zoom 1 its centre sits at screen (540, 975). */
export const WORLD = { w: 1000, h: 900 };
export const SCREEN_C = { x: 540, y: 975 };
export type Cam = { x: number; y: number; z: number };
const K = (t: number, d: number, x: number, y: number, z: number) => ({ t, d, v: { x, y, z } });
const KEYS = [
  K(0, 0, 500, 330, 1.38),
  K(0.2, 4.6, 500, 410, 1.08),
  K(VO.kolam1 - 0.1, 0.9, 500, 450, 1.0),
  K(VO.korang1 + 0.2, 1.1, 500, 505, 1.62), // into the water cutaway: algae and oxygen
  K(VO.subuh1 - 0.2, 1.0, 500, 430, 1.4), // surface + water at dawn
  K(VO.hidupkan - 0.2, 0.9, 430, 400, 1.32), // aerator
  K(VO.lepas1 - 0.1, 0.9, 520, 440, 1.02), // feeding from the bank
  K(VO.tenggelam - 0.1, 1.0, 500, 560, 1.62), // pond bottom
  K(VO.bagi - 0.1, 0.9, 540, 455, 1.15),
  K(VO.panas - 0.15, 0.8, 500, 440, 0.96), // weather: wide
  K(VO.satu1 - 0.1, 1.0, 660, 330, 1.28), // morning story on the right bank
  K(VO.malam3 - 0.1, 0.7, 500, 500, 1.35), // flashback into the water
  K(VO.waktu - 0.2, 1.1, 690, 300, 1.3), // hut: asleep
  K(VO.fs1 - 0.25, 0.9, 330, 330, 1.25), // FishSpeak camera on the bank
  K(VO.oks5 + 0.2, 1.4, 500, 430, 1.0),
  K(VO.jadi6 - 0.15, 0.9, 640, 360, 1.12), // farmer acts
  K(VO.satu7 - 0.2, 1.2, 500, 440, 0.94), // payoff: wide
];
export const camAt = (t: number): Cam => {
  const c = track(t, KEYS, (a, b, p) => ({ x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p), z: lerp(a.z, b.z, p) }));
  return { ...c, z: c.z * (1 + 0.008 * Math.sin(t * 0.7)) };
};
/** World point → screen point. */
export const toScreen = (cam: Cam, wx: number, wy: number) => ({ x: SCREEN_C.x + (wx - cam.x) * cam.z, y: SCREEN_C.y + (wy - cam.y) * cam.z });
