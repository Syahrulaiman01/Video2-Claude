// "Nanti Mak Ajar…" — the story timeline. One living room, the VO as the master clock (timing.json / lines.json).
import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FPS, lin, rand, useFonts } from "./brand";
import { ease, inout } from "./kit";
import { Arm, Face, Mother, Son, Phone, Rehal, handPos } from "./Chars";
import { RoomBack, RoomFront, RoomState, Sejadah } from "./Room";
import { Outro } from "./Outro";
import TJ from "./timing.json";
import LINES from "./lines.json";
const T = TJ as unknown as Record<string, number>;
export const DURATION = T.END;
const cl = (o: number) => Math.min(0.999, Math.max(0, o));
const ap = (t: number, a: number, d = 0.5) => lin(t, a, a + d, 0, 1, ease);
type K<V> = [number, V][];
const num = (t: number, keys: K<number>, d = 0.5) => { let v = keys[0][1]; for (let i = 1; i < keys.length; i++) if (t >= keys[i][0]) v = keys[i - 1][1] + (keys[i][1] - keys[i - 1][1]) * lin(t, keys[i][0], keys[i][0] + d, 0, 1, inout); else break; return v; };
const arm = (t: number, keys: K<Arm>, d = 0.5): Arm => [num(t, keys.map(([a, v]) => [a, v[0]] as [number, number]), d), num(t, keys.map(([a, v]) => [a, v[1]] as [number, number]), d)];
const blinkAt = (t: number, seed: number) => { const p = (t + seed * 1.37) % 3.9; return p < 0.16 ? Math.sin((Math.PI * p) / 0.16) : 0; };
const win = (t: number, a: number, b: number, f = 0.35) => lin(t, a, a + f, 0, 1, inout) * (1 - lin(t, b - f, b, 0, 1, inout));

// ---------- positions ----------
const MOM_X = 230, FLOOR = 1330, REHAL_X = 430, SON_SOFA: [number, number] = [800, 1192], SON_FLOOR = 300, MEM_X = 140, PHONE_FLOOR: [number, number] = [575, 1352];

// ---------- room state over time ----------
const roomAt = (t: number): RoomState => {
  let sky = 0;
  if (t >= 17.5 && t < 20.1) sky = 0.5 - 0.5 * Math.cos((2 * Math.PI * (t - 17.5)) / 2.6);
  else if (t >= 20.1 && t < 23.6) sky = (0.5 - 0.5 * Math.cos((2 * Math.PI * (t - 20.1)) / 0.8)) * (1 - lin(t, 23.0, 23.6, 0, 1));
  sky = Math.max(sky, lin(t, 73.2, 77.0, 0, 1, inout));
  if (t > 89) sky = 0.85;
  const rain = lin(t, 33.5, 36, 0, 1) * (1 - lin(t, 71, 73.5, 0, 1));
  const lamp = 1 - lin(t, 32.9, 35.5, 0, 0.8) - lin(t, 72.8, 75.5, 0, 0.2);
  const clockH = 21 + t * 0.01 + lin(t, 20.1, 23.4, 0, 22, (x) => x) + lin(t, 17.5, 20.0, 0, 3, (x) => x);
  const cal = lin(t, 18.6, 19.4, 0, 1) + lin(t, 20.1, 23.3, 0, 40, (x) => x);
  const year = 2012 + Math.round(lin(t, 21.8, 23.3, 0, 14, (x) => x));
  const cool = lin(t, 32.9, 36.5, 0, 1, inout) * (1 - lin(t, 73.0, 77.0, 0, 1, inout)) * (1 - 0.35 * win(t, 57.6, 70.6, 1.2));
  const morning = lin(t, 73.5, 77.5, 0, 1, inout);
  return { t, sky, rain, lamp: Math.max(0, lamp), clockH, cal, year, cool, morning };
};

// ---------- characters over time ----------
const MomNow: React.FC<{ t: number }> = ({ t }) => {
  const o = 1 - lin(t, 33.3, 35.6, 0, 1, inout); if (o <= 0) return null;
  const age = lin(t, 25.9, 27.9, 0, 1, inout);
  const atSon = Math.max(win(t, 8.4, 17.3, 0.5), win(t, 17.9, 19.8, 0.4), win(t, 28.6, 33.2, 0.7));
  const front = arm(t, [[0, [20, 80]], [7.0, [48, 100]], [8.6, [76, 96]], [15.7, [46, 100]], [18.1, [76, 96]], [19.5, [46, 100]], [28.8, [72, 94]], [31.9, [30, 84]]], 0.6);
  const back = arm(t, [[0, [14, 70]], [7.0, [44, 98]], [32.4, [14, 70]]], 0.6);
  const smile = num(t, [[0, 0.45], [13.3, 0.1], [15.5, 1.0], [17.5, 0.5], [31.4, -0.1], [32.6, 0.2]], 0.5);
  const f: Face = { turn: 0.35 + 0.4 * atSon, look: 1 - atSon, smile, sad: num(t, [[0, 0], [13.3, 0.35], [15.5, 0], [31.3, 0.5]], 0.5), blink: blinkAt(t, 1) };
  return <Mother x={MOM_X} y={FLOOR} s={1.05} age={age} face={f} front={front} back={back} tilt={10 - 14 * atSon} o={o} lean={4 - 4 * atSon} />;
};
const SonSofa: React.FC<{ t: number }> = ({ t }) => {
  const o = 1 - lin(t, 33.8, 35.4, 0, 1, inout); if (o <= 0) return null;
  const age = lin(t, 23.6, 25.6, 0, 2, inout);
  const up = Math.max(win(t, 13.1, 14.8, 0.3), win(t, 18.5, 19.7, 0.3), 0.45 * win(t, 31.1, 32.2, 0.35));
  const shake = (Math.sin((t - 13.95) * 22) * win(t, 13.95, 14.6, 0.12) + Math.sin((t - 19.0) * 22) * win(t, 19.0, 19.5, 0.12)) * 6;
  const f: Face = { turn: 0.25 + 0.45 * up, look: 1 - up, smile: 0.1, blink: blinkAt(t, 2) };
  const glow = 0.85 + 0.15 * Math.sin(t * 7);
  return <g>
    <Son x={SON_SOFA[0]} y={SON_SOFA[1]} s={1.05} flip age={age} pose="sofa" face={f} tilt={14 - 18 * up + shake} front={[28, 152]} back={[22, 146]} o={o} holdFront={<Phone glow={glow} />} />
    {age > 0.02 && age < 1.98 && <circle cx={SON_SOFA[0] - 10} cy={SON_SOFA[1] - 150} r={160} fill="rgba(255,236,190,0.5)" opacity={Math.sin(Math.PI * age / 2) * 0.25} />}
  </g>;
};
// adult son: walks in, sits where his mother sat, reads, cries, makes du'a, picks up the phone, reads in the morning
const SonLater: React.FC<{ t: number }> = ({ t }) => {
  if (t < 46.3) return null;
  if (t < 48.75) {
    const x = lin(t, 46.3, 48.6, 1180, SON_FLOOR + 40, (v) => 1 - Math.pow(1 - v, 1.6)), ph = (t - 46.3) * 7.5, sw = Math.sin(ph) * 14;
    return <Son x={x} y={FLOOR + 6} s={1.05} flip age={2} pose="stand" walk={ph} lean={4} tilt={8} face={{ turn: 0.4, look: 0.5, sad: 0.5, blink: blinkAt(t, 3) }} front={[sw, sw + 8]} back={[-sw, -sw + 8]} o={cl(lin(t, 46.3, 46.5, 0, 1) * (1 - lin(t, 48.55, 48.75, 0, 1)))} />;
  }
  const mem = win(t, 59.0, 70.6, 0.9);
  const read = win(t, 50.3, 51.9, 0.4), struggle = win(t, 51.8, 57.4, 0.5), dua = win(t, 72.8, 77.2, 0.6), lookMom = win(t, 59.3, 70.4, 0.6), lift = win(t, 71.3, 72.9, 0.4);
  const pick = lin(t, 77.7, 78.4, 0, 1, inout), raise = lin(t, 78.4, 79.3, 0, 1, inout), morningRead = t > 89 ? 1 : 0;
  let front: Arm = [46, 100], back: Arm = [44, 98];
  front = [front[0] + 6 * read - 16 * struggle, front[1] + 4 * read - 20 * struggle];
  if (dua > 0) { front = [front[0] + (24 - front[0]) * dua, front[1] + (170 - front[1]) * dua]; back = [back[0] + (20 - back[0]) * dua, back[1] + (166 - back[1]) * dua]; }
  if (t > 77.5 && t < 89) { front = [46 + (70 - 46) * pick + (24 - 70) * raise, 100 + (112 - 100) * pick + (165 - 112) * raise]; }
  if (morningRead) front = [52, 104];
  const sad = Math.max(0.55 * struggle + 0.3 * win(t, 54.8, 62.6, 0.6), 0.5 * (t < 50.3 ? 1 : 0), 0.35 * lookMom) * (1 - dua) * (1 - morningRead);
  const f: Face = { turn: 0.35 - 0.9 * lookMom, look: Math.max(0, 1 - lookMom - lift - dua * 0.6 - raise * 0.8), sad, smile: 0.15 * lookMom + 0.35 * win(t, 76.4, 77.6, 0.4) + 0.4 * morningRead - 0.2 * struggle,
    tear: lin(t, 55.2, 57.6, 0, 1), eyesClosed: Math.max(win(t, 73.4, 76.4, 0.4), 0.3 * win(t, 55, 57.2, 0.4)), blink: blinkAt(t, 4) };
  const tilt = 12 + 8 * struggle - 14 * lift - 16 * lookMom - 10 * dua - 12 * raise;
  const handPhone = t > 78.35 && t < 89;
  return <g>
    {mem > 0 && <MemoryMom t={t} k={mem} />}
    <Son x={SON_FLOOR} y={FLOOR} s={1.05} age={2} pose="floor" face={f} tilt={tilt} lean={4 + 6 * read + 3 * struggle} front={front} back={back} o={cl(lin(t, 48.55, 48.8, 0, 1))}
      holdFront={handPhone ? <Phone glow={raise} r={-60 + 40 * raise} /> : undefined} />
  </g>;
};
const MemoryMom: React.FC<{ t: number; k: number }> = ({ t, k }) => {
  const dissolve = lin(t, 67.9, 70.6, 0, 1, inout);
  const front = arm(t, [[0, [20, 80]], [60.1, [76, 98]], [62.4, [30, 86]]], 0.7);
  return <g>
    <Mother x={MEM_X} y={FLOOR - 4} s={1.05} age={1} ghost={1} o={0.82 * k * (1 - dissolve)} face={{ turn: 0.6, smile: 0.9, look: num(t, [[0, 0], [60.1, 0.8], [62.4, 0]], 0.6), blink: blinkAt(t, 5) }} front={front} tilt={-2 + 8 * win(t, 60.1, 62.4)} />
    {dissolve > 0 && Array.from({ length: 46 }).map((_, i) => { const x0 = MEM_X - 80 + rand(i) * 180, y0 = FLOOR - 300 + rand(i + 50) * 300, d = lin(dissolve, rand(i + 9) * 0.4, rand(i + 9) * 0.4 + 0.6, 0, 1);
      return d > 0 && d < 1 ? <circle key={i} cx={x0 + Math.sin(i + d * 4) * 30} cy={y0 - d * 260} r={3 + rand(i + 3) * 5} fill="#ffe2a0" opacity={(1 - d) * 0.9} /> : null; })}
  </g>;
};

// ---------- camera shots ----------
type Cam = [number, number, number];   // scale, focus x, focus y (world)
const SHOTS: [number, number, (t: number) => Cam][] = [
  [0, 9.8, (t) => [lin(t, 0, 9.8, 1.18, 1.3, (x) => x), 560, lin(t, 0, 9.8, 1040, 1100, (x) => x)]],
  [9.8, 13.0, (t) => [lin(t, 9.8, 13, 1.5, 1.58, (x) => x), 790, 1070]],
  [13.0, 17.4, (t) => [lin(t, 13, 17.4, 1.18, 1.24, (x) => x), 540, 1090]],
  [17.4, 20.1, (t) => [lin(t, 17.4, 20.1, 1.16, 1.2, (x) => x), 560, 1060]],
  [20.1, 23.4, (t) => [lin(t, 20.1, 23.4, 1.7, 1.85, (x) => x), 760, 600]],
  [23.4, 25.8, (t) => [lin(t, 23.4, 25.8, 1.45, 1.4, (x) => x), 800, 1050]],
  [25.8, 28.2, (t) => [lin(t, 25.8, 28.2, 1.6, 1.7, (x) => x), 270, 1100]],
  [28.2, 32.8, (t) => [lin(t, 28.2, 32.8, 1.12, 1.2, (x) => x), 540, 1080]],
  [32.8, 42.4, (t) => [lin(t, 32.8, 42.4, 1.14, 1.4, inout), lin(t, 32.8, 42.4, 560, 380, inout), lin(t, 32.8, 42.4, 1040, 1160, inout)]],
  [42.4, 46.4, (t) => [lin(t, 42.4, 46.4, 1.9, 2.05, (x) => x), 400, 1280]],
  [46.4, 48.75, (t) => [1.02, 600, 1000]],
  [48.75, 57.0, (t) => [lin(t, 48.75, 54.8, 1.55, 1.62, (x) => x) + lin(t, 54.8, 56, 0, 0.25, inout), lin(t, 54.8, 56, 390, 330, inout), lin(t, 54.8, 56, 1140, 1060, inout)]],
  [57.0, 71.2, (t) => [lin(t, 57, 71.2, 1.38, 1.3, (x) => x), 290, 1120]],
  [71.2, 77.5, (t) => [lin(t, 71.2, 77.5, 1.3, 1.08, inout), lin(t, 71.2, 77.5, 360, 470, inout), lin(t, 71.2, 77.5, 1110, 1020, inout)]],
  [77.5, 79.85, (t) => { const hp = phoneWorld(t); return [lin(t, 77.5, 79.1, 2.2, 2.6, inout) * Math.pow(7, lin(t, 79.1, 79.85, 0, 1, (x) => x * x)), hp[0], hp[1]]; }],
  [89.85, 97.2, (t) => [lin(t, 89.85, 97.2, 1.04, 1.14, (x) => x), 470, 1060]],
];
const phoneWorld = (t: number): [number, number] => {
  const pick = lin(t, 77.7, 78.4, 0, 1, inout), raise = lin(t, 78.4, 79.3, 0, 1, inout), fr: Arm = [46 + (70 - 46) * pick + (24 - 70) * raise, 100 + (112 - 100) * pick + (165 - 112) * raise];
  const s = 1.05, lean = 4, sh = [12, -150], hp = handPos(sh[0], sh[1], fr, 64, 58);
  const a = (lean * Math.PI) / 180, hx = hp[0] * Math.cos(a) - (hp[1] + 30) * Math.sin(a), hy = hp[0] * Math.sin(a) + (hp[1] + 30) * Math.cos(a) - 30;
  return [SON_FLOOR + hx * s, FLOOR + hy * s - 14];
};
const World: React.FC<{ t: number; cam: Cam }> = ({ t, cam }) => {
  const r = roomAt(t), [s, fx, fy] = cam, quranOpen = t < 33 ? lin(t, 7.3, 8.2, 0, 1, inout) : t < 48.8 ? 0 : lin(t, 48.9, 49.9, 0, 1, inout);
  const sat = 1 - 0.5 * r.cool + 0.08 * r.morning;
  return <AbsoluteFill style={{ filter: `saturate(${sat})` }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <g transform={`translate(${540 - fx * s} ${960 - fy * s}) scale(${s})`}>
        <RoomBack r={r} />
        <Sejadah x={REHAL_X - 140} y={FLOOR + 4} w={440} />
        {t > 46 && t < 78.35 && <g transform={`translate(${PHONE_FLOOR[0]} ${PHONE_FLOOR[1]})`}><rect x={-24} y={-8} width={48} height={16} rx={4} fill="#141820" transform="skewX(-30)" /></g>}
        {t > 89 && <g transform={`translate(${PHONE_FLOOR[0] + 20} ${PHONE_FLOOR[1]})`}><rect x={-24} y={-8} width={48} height={16} rx={4} fill="#141820" transform="skewX(-30)" /><rect x={-20} y={-6} width={40} height={10} rx={3} fill="#b9a2ff" opacity={0.8} transform="skewX(-30)" /></g>}
        <MomNow t={t} />
        <Rehal x={REHAL_X} y={FLOOR + 10} s={1.05} open={quranOpen} glow={0.5 * win(t, 57.6, 70.6, 1) + 0.4 * r.morning} />
        <SonSofa t={t} />
        <SonLater t={t} />
        <RoomFront r={r} />
      </g>
    </svg>
    <AbsoluteFill style={{ background: "radial-gradient(120% 80% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)" }} />
  </AbsoluteFill>;
};

// ---------- the AMINA app sequence (real footage + screenshots, unaltered) ----------
const SS = [
  { src: "app/ss1.jpg", a: 82.6, cap: "Studio Surah — 114 surah, ayat demi ayat", hl: [906, 1163, 225, 103] },
  { src: "app/ss2.jpg", a: 84.25, cap: "Dengar qari, kemudian cuba sebut", hl: [623, 2159, 540, 135] },
  { src: "app/ss3.jpg", a: 85.85, cap: "Tekan perkataan untuk dengar sebutan", hl: [120, 797, 974, 190] },
  { src: "app/ss4.jpg", a: 87.35, cap: "Tip sebutan daripada Cikgu Amina", hl: [71, 671, 1069, 187] },
];
const PW = 520, PH = 1110, SC = PW / 1215;
const PhoneFrame: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", left: 540 - PW / 2 - 16, top: 300, width: PW + 32, height: PH + 32, borderRadius: 70, background: "linear-gradient(160deg, #2a2440, #0e0b1a)", padding: 16, boxShadow: "0 50px 120px rgba(40,10,80,0.55), 0 0 0 3px rgba(255,255,255,0.12) inset", ...style }}>
    <div style={{ position: "relative", width: PW, height: PH, borderRadius: 56, overflow: "hidden", background: "#120c24" }}>{children}</div>
    <div style={{ position: "absolute", left: "50%", top: 30, width: 110, height: 28, marginLeft: -55, borderRadius: 20, background: "#0a0814" }} />
  </div>
);
const AppShow: React.FC<{ t: number }> = ({ t }) => {
  const u = t - T.app, inK = lin(t, T.app - 0.1, T.app + 0.5, 0, 1, ease);
  return <AbsoluteFill>
    <AbsoluteFill style={{ background: "radial-gradient(120% 80% at 50% 35%, #f3e6ff 0%, #d9c2f5 40%, #b48ce8 75%, #8a62c8 100%)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(60% 30% at 50% 20%, rgba(255,214,140,0.45), rgba(255,214,140,0) 70%)" }} />
    {Array.from({ length: 30 }).map((_, i) => { const x = rand(i) * 1080, y = 1920 - ((rand(i + 30) * 2000 + u * 40 * (0.5 + rand(i + 60))) % 2000), s = 4 + rand(i + 7) * 8;
      return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: "50%", background: i % 3 ? "#fff" : "#ffd27a", opacity: 0.5, boxShadow: "0 0 12px #fff" }} />; })}
    {/* ghost of the previous screenshot, sliding away */}
    {SS.map((s, i) => { const out = lin(t, (SS[i + 1]?.a ?? 99) - 0.05, (SS[i + 1]?.a ?? 99) + 0.55, 0, 1, inout); if (t < s.a || out >= 1 || !SS[i + 1] || t < SS[i + 1].a - 0.05) return null;
      return <div key={i} style={{ position: "absolute", left: 540 - 150, top: 520, width: 300, height: 640, borderRadius: 34, overflow: "hidden", opacity: cl(0.9 * (1 - out) * lin(t, SS[i + 1].a - 0.05, SS[i + 1].a + 0.25, 0, 1)), transform: `translateX(${-260 - out * 260}px) rotate(${-8 - out * 6}deg) scale(${0.9 - 0.1 * out})`, boxShadow: "0 30px 60px rgba(40,10,80,0.4)" }}>
        <Img src={staticFile(s.src)} style={{ width: 300 }} /></div>; })}
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - inK) * 300}px) scale(${0.85 + 0.15 * inK}) rotate(${Math.sin(u * 0.8) * 1.2}deg)`, opacity: cl(inK * 1.5) }}>
      <PhoneFrame>
        {/* home screen footage, sped up to fit "kini digunakan untuk menuntut ilmu agama" */}
        <div style={{ position: "absolute", inset: 0, opacity: cl(1 - lin(t, SS[0].a - 0.1, SS[0].a + 0.3, 0, 1)) }}>
          <Sequence from={Math.round(T.app * FPS)} layout="none">
            <OffthreadVideo src={staticFile("app/clip.mp4")} playbackRate={T.clipRate} muted style={{ position: "absolute", top: -54, left: 0, width: PW }} />
          </Sequence>
        </div>
        {SS.map((s, i) => { const k = lin(t, s.a - 0.1, s.a + 0.45, 0, 1, inout); if (k <= 0 || (SS[i + 1] && t > SS[i + 1].a + 0.5)) return null;
          const pan = s.src === "app/ss3.jpg" || s.src === "app/ss4.jpg" ? 0 : 0;
          return <div key={i} style={{ position: "absolute", inset: 0, clipPath: `inset(${(1 - k) * 100}% 0 0 0 round 0)` }}>
            <Img src={staticFile(s.src)} style={{ position: "absolute", left: 0, top: -pan, width: PW }} />
            {(() => { const hk = win(t, s.a + 0.45, (SS[i + 1]?.a ?? 89.9) + 0.1, 0.3), pulse = 1 + 0.03 * Math.sin((t - s.a) * 6); const [x, y, w, h] = s.hl;
              return <div style={{ position: "absolute", left: x * SC - 6, top: y * SC - 6, width: w * SC + 12, height: h * SC + 12, borderRadius: 22, border: "4px solid #ffd27a", boxShadow: "0 0 24px rgba(255,210,122,0.9), inset 0 0 18px rgba(255,210,122,0.4)", opacity: cl(hk), transform: `scale(${pulse})` }} />; })()}
          </div>; })}
      </PhoneFrame>
    </div>
    {[{ a: T.app + 0.2, cap: "Telefon yang sama — kini untuk ilmu" }, ...SS].map((c, i, arr) => { const nx = arr[i + 1]?.a ?? 99, k = ap(t, c.a, 0.4) * (1 - lin(t, nx - 0.15, nx + 0.1, 0, 1)); if (k <= 0) return null;
      return <div key={i} style={{ position: "absolute", top: 172, left: 0, right: 0, textAlign: "center", opacity: cl(k), transform: `translateY(${(1 - k) * 20}px)` }}>
      <span style={{ display: "inline-block", padding: "14px 34px", borderRadius: 999, fontFamily: "Jakarta", fontWeight: 800, fontSize: 36, color: "#3a1a6e", background: "rgba(255,255,255,0.92)", boxShadow: "0 12px 34px rgba(80,30,140,0.3)", border: "3px solid #ffd27a" }}>{c.cap}</span>
    </div>; })}
  </AbsoluteFill>;
};

// ---------- subtitles: sentence-level, gentle fades, gold emphasis, dialogue in italics ----------
type W = [number, string, number];
const Subs: React.FC<{ t: number }> = ({ t }) => {
  const L = LINES as W[][];
  return <>{L.map((r, i) => {
    const st = r[0][0] - 0.15, nx = L[i + 1] ? Math.min(L[i + 1][0][0] - 0.15, r[r.length - 1][0] + 2.2) : r[r.length - 1][0] + 2.2;
    if (t < st - 0.05 || t > nx + 0.3) return null;
    const k = ap(t, st, 0.3) * (1 - lin(t, nx - 0.02, nx + 0.25, 0, 1)), dlg = r[0][1].startsWith("“");
    return <div key={i} style={{ position: "absolute", left: 70, right: 70, top: 1445, textAlign: "center", opacity: cl(k), transform: `translateY(${(1 - k) * 10}px)` }}>
      <span style={{ fontFamily: "Jakarta", fontWeight: 700, fontStyle: dlg ? "italic" : "normal", fontSize: 46, lineHeight: 1.32, color: "#fff8ec", textShadow: "0 2px 4px rgba(0,0,0,0.85), 0 6px 22px rgba(0,0,0,0.7)" }}>
        {r.map(([, w, key], j) => <span key={j} style={{ color: key === 2 ? "#ffd98a" : undefined }}>{w}{j < r.length - 1 ? " " : ""}</span>)}
      </span>
    </div>;
  })}</>;
};
const Kinetic: React.FC<{ t: number }> = ({ t }) => {
  const line = (txt: string, at: number, top: number, size: number, color: string) => <div style={{ position: "absolute", top, left: 60, right: 60, textAlign: "center", fontFamily: "Jakarta", fontWeight: 800, fontSize: size, lineHeight: 1.15, color, textShadow: "0 4px 24px rgba(60,30,10,0.55)" }}>
    {txt.split(" ").map((w, i) => { const k = ap(t, at + i * 0.12, 0.6); return <span key={i} style={{ display: "inline-block", margin: "0 9px", opacity: cl(k), transform: `translateY(${(1 - k) * 24}px)`, filter: `blur(${(1 - k) * 6}px)` }}>{w}</span>; })}</div>;
  return <><div style={{ position: "absolute", left: 0, right: 0, top: 1160, height: 760, background: "linear-gradient(0deg, rgba(30,16,8,0.75) 0%, rgba(30,16,8,0.55) 55%, rgba(30,16,8,0) 100%)", opacity: cl(ap(t, 89.7, 0.6)) }} />{line("Kita tak mampu mengubah masa lalu.", 89.95, 1290, 58, "#fff8ec")}{line("Tetapi kita masih boleh menentukan", 92.25, 1470, 44, "#fff3d8")}{line("bagaimana kita menjalani hari ini.", 94.6, 1530, 50, "#ffd98a")}</>;
};

// ---------- timeline ----------
export const Film: React.FC = () => {
  useFonts();
  const t = useCurrentFrame() / FPS, X = 0.35;
  const inApp = t >= T.app - 0.2 && t < T.appEnd + 0.6;
  return <AbsoluteFill style={{ background: "#120c24" }}>
    {SHOTS.map(([a, b, cam], i) => {
      const fadeIn = i === 0 ? 1 : lin(t, a - X, a + 0.02, 0, 1, inout), fadeOut = 1 - lin(t, b - 0.02, b + X, 0, 1, inout);
      if (t < a - X || t > b + X) return null;
      return <AbsoluteFill key={i} style={{ opacity: cl(fadeIn * fadeOut), isolation: "isolate" }}><World t={t} cam={cam(t)} /></AbsoluteFill>;
    })}
    {inApp && <AbsoluteFill style={{ opacity: cl(lin(t, T.app - 0.2, T.app + 0.25, 0, 1) * (1 - lin(t, T.appEnd, T.appEnd + 0.6, 0, 1))), isolation: "isolate" }}><AppShow t={t} /></AbsoluteFill>}
    {t > 89.6 && t < T.outro + 0.4 && <AbsoluteFill style={{ opacity: cl(1 - lin(t, T.outro - 0.4, T.outro, 0, 1)) }}><Kinetic t={t} /></AbsoluteFill>}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 70%, rgba(0,0,0,0.35) 86%, rgba(0,0,0,0) 100%)", opacity: cl(1 - (inApp ? 0.5 : 0)) }} />
    {t < 89.7 && <Subs t={t} />}
    {t >= T.outro - 0.45 && <AbsoluteFill style={{ isolation: "isolate", opacity: cl(lin(t, T.outro - 0.45, T.outro + 0.05, 0, 1)) }}><Outro t={t} /></AbsoluteFill>}
    <Audio src={staticFile("mix.wav")} />
  </AbsoluteFill>;
};
