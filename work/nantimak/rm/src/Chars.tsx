// Character rig for "Nanti Mak Ajar…": Mother (young/elderly) and Son (child/teen/adult), flat 2D vector,
// drawn in SVG groups. Joint angles are measured from straight down; + means toward the way the character faces.
// Everything is deterministic (pure functions of props).
import React from "react";

export type Face = { turn?: number; blink?: number; sad?: number; smile?: number; open?: number; look?: number; tear?: number; eyesClosed?: number };
export type Arm = [number, number];   // upper-arm angle, forearm angle (absolute), degrees
const D = Math.PI / 180;
const at = (x: number, y: number, len: number, a: number) => [x + Math.sin(a * D) * len, y + Math.cos(a * D) * len];
export const SKIN = "#f1c6a0", SKIN2 = "#d9a27c";
export const MOM = { hijab: "#7a58a8", hijab2: "#5f4288", baju: "#ead9c2", baju2: "#cdb79c" };
export const SON = { shirt: "#5b7fa6", shirt2: "#45658a", pants: "#3a4256", pants2: "#2c3244", hair: "#2a1d18" };

const ArmG: React.FC<{ sx: number; sy: number; arm: Arm; l1: number; l2: number; w: number; sleeve: string; hand?: React.ReactNode }> = ({ sx, sy, arm, l1, l2, w, sleeve, hand }) => {
  const e = at(sx, sy, l1, arm[0]), h = at(e[0], e[1], l2, arm[1]);
  return <g>
    <path d={`M${sx} ${sy} L${e[0]} ${e[1]} L${h[0]} ${h[1]}`} stroke={sleeve} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <circle cx={h[0]} cy={h[1]} r={w * 0.48} fill={SKIN} />
    {hand && <g transform={`translate(${h[0]} ${h[1]})`}>{hand}</g>}
  </g>;
};
export const handPos = (sx: number, sy: number, arm: Arm, l1: number, l2: number) => { const e = at(sx, sy, l1, arm[0]); return at(e[0], e[1], l2, arm[1]); };

// eyes, brows, nose, mouth, blush, tear — head centre (0,0), facing +x
const Features: React.FC<{ f: Face; r: number; old?: number; glasses?: boolean }> = ({ f, r, old = 0, glasses }) => {
  const turn = f.turn ?? 0.35, fx = turn * r * 0.28, look = f.look ?? 0, blink = Math.max(f.blink ?? 0, f.eyesClosed ?? 0), sad = f.sad ?? 0, smile = f.smile ?? 0;
  const ey = r * 0.02 + look * r * 0.06, gap = r * 0.34 * (1 - 0.25 * Math.abs(turn));
  const eyes = [fx - gap, fx + gap];
  const ery = r * 0.13 * (1 - blink);
  return <g>
    {eyes.map((ex, i) => {
      const inner = i === 0 ? 1 : -1, far = (turn > 0 ? i === 0 : i === 1) ? 0.9 : 1;
      return <g key={i}>
        {ery > 0.6 ? <ellipse cx={ex} cy={ey} rx={r * 0.1 * far} ry={ery * far} fill="#2a1a14" /> : <path d={`M${ex - r * 0.11} ${ey} Q${ex} ${ey + r * 0.07} ${ex + r * 0.11} ${ey}`} stroke="#2a1a14" strokeWidth={r * 0.045} fill="none" strokeLinecap="round" />}
        {ery > 2 && <circle cx={ex + r * 0.03} cy={ey - ery * 0.35} r={r * 0.03} fill="#fff" />}
        <path d={`M${ex - inner * r * 0.14} ${ey - r * 0.24} L${ex + inner * r * 0.12} ${ey - r * 0.24 - sad * r * 0.09 + (smile > 0 ? -smile * r * 0.02 : 0)}`} stroke="#3a2418" strokeWidth={r * 0.05} strokeLinecap="round" />
        {old > 0 && <path d={`M${ex - r * 0.12} ${ey + r * 0.16} q${r * 0.12} ${r * 0.05} ${r * 0.24} 0`} stroke={SKIN2} strokeWidth={r * 0.025} fill="none" opacity={old} />}
        {glasses && <circle cx={ex} cy={ey} r={r * 0.2} fill="rgba(255,255,255,0.08)" stroke="#8a6a4a" strokeWidth={r * 0.035} opacity={old} />}
      </g>;
    })}
    {glasses && <path d={`M${eyes[0] + r * 0.2} ${ey} L${eyes[1] - r * 0.2} ${ey}`} stroke="#8a6a4a" strokeWidth={r * 0.035} opacity={old} />}
    <path d={`M${fx + turn * r * 0.12} ${r * 0.12} q${r * 0.06} ${r * 0.12} ${-r * 0.04} ${r * 0.15}`} stroke={SKIN2} strokeWidth={r * 0.04} fill="none" strokeLinecap="round" />
    {[-1, 1].map((s) => <ellipse key={s} cx={fx + s * r * 0.5} cy={r * 0.3} rx={r * 0.13} ry={r * 0.07} fill="#f08a8a" opacity={0.28} />)}
    <path d={`M${fx - r * 0.17 + turn * r * 0.06} ${r * 0.47} Q${fx + turn * r * 0.06} ${r * 0.47 + smile * r * 0.2} ${fx + r * 0.17 + turn * r * 0.06} ${r * 0.47}`} stroke="#8a3a3a" strokeWidth={r * 0.05} fill={(f.open ?? 0) > 0 ? "#8a3a3a" : "none"} strokeLinecap="round" />
    {old > 0 && <path d={`M${fx - r * 0.42} ${r * 0.36} q${r * 0.05} ${r * 0.12} ${r * 0.1} ${r * 0.18} M${fx + r * 0.42} ${r * 0.36} q${-r * 0.05} ${r * 0.12} ${-r * 0.1} ${r * 0.18}`} stroke={SKIN2} strokeWidth={r * 0.025} fill="none" opacity={old * 0.9} />}
    {(f.tear ?? 0) > 0 && <path d={`M${eyes[turn > 0 ? 1 : 0]} ${ey + r * 0.14 + f.tear! * r * 0.55} q${-r * 0.05} ${r * 0.09} 0 ${r * 0.12} q${r * 0.05} ${-r * 0.03} 0 ${-r * 0.12}Z`} fill="#bfe6ff" opacity={Math.min(1, f.tear! * 3) * (1 - Math.max(0, f.tear! - 0.85) * 6)} />}
  </g>;
};

// ---------- Mother: seated on the floor (bersila, baju kurung covers the lap) ----------
export const Mother: React.FC<{ x: number; y: number; s?: number; flip?: boolean; lean?: number; age?: number; face?: Face; front?: Arm; back?: Arm; tilt?: number; o?: number; ghost?: number; holdFront?: React.ReactNode }> = ({ x, y, s = 1, flip, lean = 0, age = 0, face = {}, front = [20, 80], back = [14, 70], tilt = 0, o = 1, ghost = 0, holdFront }) => {
  const hunch = age * 7, L = lean + hunch;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o} style={ghost ? { filter: `sepia(${ghost * 0.6}) brightness(${1 + ghost * 0.25}) drop-shadow(0 0 ${ghost * 30}px rgba(255,214,140,0.9))` } : undefined}>
    <ellipse cx={14} cy={10} rx={130} ry={16} fill="rgba(0,0,0,0.18)" />
    <g transform={`rotate(${L} 0 -30)`}><ArmG sx={2} sy={-150} arm={back} l1={66} l2={60} w={22} sleeve={MOM.baju2} /></g>
    <path d="M-100 8 C-104 -40 -44 -58 8 -54 C70 -52 124 -32 130 8 Z" fill={MOM.baju2} />
    <g transform={`rotate(${L} 0 -30)`}>
      <path d="M-50 -22 C-56 -80 -46 -132 -30 -160 L32 -160 C44 -132 52 -80 48 -22 Z" fill={MOM.baju} />
      <g transform={`rotate(${tilt + hunch * 0.6} 2 -168)`}>
        <path d="M-66 -214 C-70 -298 74 -298 70 -214 C74 -168 66 -128 58 -106 L-54 -106 C-66 -140 -70 -176 -66 -214Z" fill={MOM.hijab} />
        <g transform="translate(6 -212)">
          <ellipse cx={(face.turn ?? 0.35) * 8} cy={0} rx={40} ry={46} fill={SKIN} />
          <Features f={face} r={44} old={age} glasses={age > 0.05} />
        </g>
        <path d={`M-40 -232 Q${6 + (face.turn ?? 0.35) * 8} -268 52 -232`} stroke={MOM.hijab} strokeWidth={16} fill="none" strokeLinecap="round" />
        {age > 0 && <path d={`M${-14 + (face.turn ?? 0.35) * 8} -244 q8 7 16 1 M${4 + (face.turn ?? 0.35) * 8} -246 q8 6 15 2`} stroke="#f4f4f4" strokeWidth={3.2} fill="none" opacity={age} strokeLinecap="round" />}
        <path d="M-58 -150 C-40 -132 40 -132 60 -150 C58 -128 54 -114 50 -106 L-48 -106 C-54 -118 -58 -132 -58 -150Z" fill={MOM.hijab2} opacity={0.5} />
      </g>
      <ArmG sx={14} sy={-150} arm={front} l1={66} l2={60} w={24} sleeve={MOM.baju} hand={holdFront} />
    </g>
  </g>;
};

// ---------- Son ----------
// age: 0 child … 1 teen … 2 adult. pose: "sofa" (seated, legs forward), "floor" (bersila), "stand" (with walk phase)
const ageScale = (a: number) => (a < 1 ? 0.64 + 0.22 * a : 0.86 + 0.14 * (a - 1));
const headScale = (a: number) => (a < 1 ? 1.2 - 0.14 * a : 1.06 - 0.06 * (a - 1));
export const Son: React.FC<{ x: number; y: number; s?: number; flip?: boolean; age?: number; pose?: "sofa" | "floor" | "stand"; walk?: number; lean?: number; tilt?: number; face?: Face; front?: Arm; back?: Arm; o?: number; holdFront?: React.ReactNode; holdBack?: React.ReactNode }> = ({ x, y, s = 1, flip, age = 2, pose = "sofa", walk = -1, lean = 0, tilt = 0, face = {}, front = [25, 150], back = [20, 140], o = 1, holdFront, holdBack }) => {
  const A = ageScale(age) * s, H = headScale(age), turn = face.turn ?? 0.35;
  const hip = pose === "stand" ? -190 : 0;
  const legs = (() => {
    if (pose === "sofa") return <g><path d="M-6 -6 L84 -6 L90 86" stroke={SON.pants} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" fill="none" /><ellipse cx={100} cy={92} rx={24} ry={10} fill="#2a2a32" /></g>;
    if (pose === "floor") return <path d="M-84 8 C-88 -34 -36 -48 10 -44 C64 -42 110 -26 116 8 Z" fill={SON.pants} />;
    const ph = walk < 0 ? 0 : walk, sw = walk < 0 ? 0 : 1;
    const leg = (p: number, c: string) => { const a1 = Math.sin(p) * 24 * sw, k = at(0, hip, 96, a1), f = at(k[0], k[1], 92, a1 - Math.max(0, -Math.cos(p)) * 30 * sw); return <g><path d={`M0 ${hip} L${k[0]} ${k[1]} L${f[0]} ${f[1]}`} stroke={c} strokeWidth={32} strokeLinecap="round" strokeLinejoin="round" fill="none" /><ellipse cx={f[0] + 14} cy={f[1] + 4} rx={22} ry={9} fill="#2a2a32" /></g>; };
    return <g>{leg(ph + Math.PI, SON.pants2)}{leg(ph, SON.pants)}</g>;
  })();
  return <g transform={`translate(${x} ${y}) scale(${flip ? -A : A} ${A})`} opacity={o}>
    <ellipse cx={20} cy={pose === "stand" ? 4 : 10} rx={pose === "floor" ? 120 : 90} ry={14} fill="rgba(0,0,0,0.18)" />
    <g transform={`translate(0 ${hip}) rotate(${lean} 0 -30)`}><ArmG sx={0} sy={-150} arm={back} l1={64} l2={58} w={22} sleeve={SON.shirt2} hand={holdBack} /></g>
    {legs}
    <g transform={`translate(0 ${hip}) rotate(${lean} 0 -30)`}>
      <path d="M-46 -14 C-52 -80 -44 -134 -26 -160 L28 -160 C42 -134 50 -80 46 -14 Z" fill={SON.shirt} />
      <path d="M-14 -160 L0 -140 L14 -160" stroke={SON.shirt2} strokeWidth={5} fill="none" />
      <g transform={`rotate(${tilt} 2 -160) translate(2 -160) scale(${H}) translate(-2 160)`}>
        <rect x={-10} y={-178} width={22} height={22} rx={8} fill={SKIN2} />
        <g transform="translate(4 -214)">
          <ellipse cx={-turn * 30} cy={4} rx={9} ry={13} fill={SKIN2} />
          <ellipse cx={turn * 7} cy={0} rx={41} ry={age > 1.4 ? 47 : 44} fill={SKIN} />
          <Features f={face} r={43} />
          <path d={`M-44 -4 C-52 -58 46 -66 46 -14 C30 -30 ${12 + turn * 10} -36 ${-6 + turn * 10} -30 C${4 + turn * 14} -22 ${18 + turn * 18} -22 ${26 + turn * 16} -26 C${8 + turn * 8} -46 -30 -36 -44 -4Z`} fill={SON.hair} />
          {age > 1.6 && <path d={`M${-18 + turn * 8} 40 Q${turn * 8} 50 ${20 + turn * 8} 40`} stroke="#5a4038" strokeWidth={3} fill="none" opacity={(age - 1.6) * 1.5 * 0.5} />}
        </g>
      </g>
      <ArmG sx={12} sy={-150} arm={front} l1={64} l2={58} w={24} sleeve={SON.shirt} hand={holdFront} />
    </g>
  </g>;
};
// a phone held in the hand (screen glow optional)
export const Phone: React.FC<{ glow?: number; r?: number }> = ({ glow = 1, r = -18 }) => (
  <g transform={`rotate(${r})`}>
    {glow > 0 && <ellipse cx={0} cy={-10} rx={60} ry={70} fill="rgba(140,190,255,0.22)" opacity={glow} />}
    <rect x={-13} y={-36} width={26} height={44} rx={5} fill="#141820" />
    <rect x={-10} y={-32} width={20} height={36} rx={3} fill={`rgb(${120 + 80 * glow},${170 + 50 * glow},${255})`} opacity={0.4 + 0.6 * glow} />
  </g>
);
// rehal (wooden Quran stand) with a Quran: open 0 (closed) … 1 (open). No text is drawn on the pages.
export const Rehal: React.FC<{ x: number; y: number; s?: number; open?: number; glow?: number }> = ({ x, y, s = 1, open = 1, glow = 0 }) => {
  const o = Math.max(0, Math.min(1, open));
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <ellipse cx={0} cy={-70} rx={120} ry={70} fill="rgba(255,214,140,0.35)" opacity={glow} />}
    <path d="M-70 0 L60 -86 M70 0 L-60 -86" stroke="#7a4a26" strokeWidth={12} strokeLinecap="round" />
    <path d="M-70 0 L60 -86 M70 0 L-60 -86" stroke="#a8703e" strokeWidth={4} strokeLinecap="round" />
    <g transform="translate(0 -84)">
      {/* right half (always there) */}
      <path d={`M0 0 L${74} ${-10} L${74} ${-62} L0 ${-52}Z`} fill={o > 0.02 ? "#fbf4e4" : "#1f6a4e"} stroke="#c9a24a" strokeWidth={3} />
      {o > 0.02 && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M10 ${-14 - i * 8} L64 ${-20 - i * 8}`} stroke="#d8ccb2" strokeWidth={2.5} />)}
      {/* left half: the cover swings open */}
      <g transform={`scale(${1 - 2 * o} 1)`}>
        <path d={`M0 0 L${74} ${-10} L${74} ${-62} L0 ${-52}Z`} fill={1 - 2 * o > 0 ? "#1f6a4e" : "#fbf4e4"} stroke="#c9a24a" strokeWidth={3} />
        {1 - 2 * o > 0 ? <circle cx={38} cy={-30} r={11} fill="none" stroke="#e8c06a" strokeWidth={3} /> : [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M10 ${-14 - i * 8} L64 ${-20 - i * 8}`} stroke="#d8ccb2" strokeWidth={2.5} />)}
      </g>
    </g>
  </g>;
};
