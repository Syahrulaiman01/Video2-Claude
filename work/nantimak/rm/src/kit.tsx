// Cinematic Islamic reminder kit: night-to-dawn skies, layered landscapes, fog, volumetric light, gold dust,
// symbolic silhouettes and Cinzel kinetic typography. Everything is deterministic and driven by absolute time t (s).
import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { FONT_BODY, lin, rand } from "./brand";

export const K = { black: "#080C12", navy: "#101B2D", em: "#064E3B", gold: "#D4AF37", gold2: "#F2D78A", cream: "#FFF8E7", white: "#FFFFFF", sil: "#05080d" };
export const SERIF = "Cinzel";
export const ease = Easing.out(Easing.cubic);
export const inout = Easing.inOut(Easing.cubic);
const hex = (h: string) => h.startsWith("rgb") ? (h.match(/[\d.]+/g) as string[]).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mix = (a: string, b: string, k: number) => { const A = hex(a), B = hex(b), kk = Math.max(0, Math.min(1, k)); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * kk)).join(",")})`; };

// ---------- sky: night (0) -> dawn (1) ----------
export const Sky: React.FC<{ light: number; horizon?: number }> = ({ light, horizon = 62 }) => {
  const top = mix(K.black, "#1b2c48", light), mid = mix(K.navy, "#3a4a6a", light), low = mix("#0d1a24", "#c98a4a", light), hz = mix("#101b2d", "#ffd79a", light);
  return <AbsoluteFill style={{ background: `linear-gradient(180deg, ${top} 0%, ${mid} ${horizon - 30}%, ${low} ${horizon - 6}%, ${hz} ${horizon}%, ${mix("#0b1218", "#3b3020", light)} ${horizon + 0.5}%, ${K.black} 100%)` }} />;
};
export const Sun: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => (
  <>
    <div style={{ position: "absolute", left: x - r * 6, top: y - r * 6, width: r * 12, height: r * 12, borderRadius: "50%", opacity: o, background: "radial-gradient(circle, rgba(255,214,140,0.55) 0%, rgba(255,190,110,0.18) 30%, rgba(255,190,110,0) 65%)" }} />
    <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", opacity: o, background: "radial-gradient(circle, #fffaf0 0%, #ffe6b0 55%, #ffcf80 100%)", boxShadow: `0 0 ${r}px #ffe2a8` }} />
  </>
);
// layered mountain ridge (seeded), parallax by dx
export const Ridge: React.FC<{ y: number; amp: number; color: string; seed: number; dx?: number; o?: number }> = ({ y, amp, color, seed, dx = 0, o = 1 }) => {
  const pts: string[] = [];
  for (let x = -200; x <= 1300; x += 40) {
    const xx = x + dx, h = Math.sin(xx * 0.004 + seed) * amp * 0.6 + Math.sin(xx * 0.011 + seed * 2.3) * amp * 0.3 + Math.sin(xx * 0.027 + seed * 5.1) * amp * 0.1;
    pts.push(`${x},${(y - h).toFixed(1)}`);
  }
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: o }}><polygon points={`-200,1920 ${pts.join(" ")} 1300,1920`} fill={color} /></svg>;
};
// drifting fog bands
export const Fog: React.FC<{ t: number; y: number; o: number; h?: number }> = ({ t, y, o, h = 260 }) => (
  <>
    {[0, 1, 2].map((i) => (
      <div key={i} style={{ position: "absolute", left: -400 + ((t * (14 + i * 6) + i * 300) % 400), top: y + i * h * 0.3 - h / 2, width: 1900, height: h, opacity: o * (0.55 - i * 0.12),
        background: "radial-gradient(50% 50% at 50% 50%, rgba(220,228,240,0.45) 0%, rgba(220,228,240,0) 70%)", filter: "blur(18px)" }} />
    ))}
  </>
);
// golden dust with depth
export const Dust: React.FC<{ t: number; amount?: number; n?: number; rise?: number }> = ({ t, amount = 1, n = 60, rise = 16 }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    {Array.from({ length: n }).map((_, i) => {
      const z = 0.25 + rand(i + 7) * 0.75, x = ((rand(i) * 1200 + Math.sin(t * 0.25 + i) * 40 * z) % 1200) - 60, y = 1980 - ((rand(i + 50) * 2040 + t * rise * z) % 2040), s = 2 + z * 6;
      return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: "50%", background: i % 6 ? K.gold2 : K.cream,
        opacity: amount * (0.1 + 0.5 * z) * (0.55 + 0.45 * Math.sin(t * 1.6 + i)), boxShadow: `0 0 ${s * 2.4}px ${K.gold}`, filter: z < 0.45 ? "blur(1.5px)" : undefined }} />;
    })}
  </AbsoluteFill>
);
// volumetric light beams from a point (angle range in deg)
export const Beams: React.FC<{ t: number; x: number; y: number; o: number; a0?: number; a1?: number; n?: number; len?: number; color?: string }> = ({ t, x, y, o, a0 = 60, a1 = 120, n = 7, len = 1700, color = "255,226,160" }) => (
  <div style={{ position: "absolute", inset: 0, opacity: o, mixBlendMode: "screen", pointerEvents: "none" }}>
    {Array.from({ length: n }).map((_, i) => {
      const a = a0 + ((a1 - a0) * (i + 0.5)) / n + Math.sin(t * 0.3 + i) * 1.5, w = 60 + rand(i + 3) * 120;
      return <div key={i} style={{ position: "absolute", left: x - w / 2, top: y, width: w, height: len, transformOrigin: "50% 0%", transform: `rotate(${a - 90}deg)`,
        background: `linear-gradient(180deg, rgba(${color},${0.22 + 0.12 * Math.sin(t * 0.7 + i * 2)}) 0%, rgba(${color},0) 100%)`, filter: "blur(14px)" }} />;
    })}
  </div>
);
// thin gold Islamic star lattice
export const Lattice: React.FC<{ t: number; o: number }> = ({ t, o }) => {
  const S = 180, cells: React.ReactElement[] = [];
  for (let r = -1; r < 13; r++) for (let c = -1; c < 8; c++) {
    const cx = c * S + (r % 2 ? S / 2 : 0), cy = r * S * 0.9 + ((t * 4) % (S * 1.8)) - S, pts: string[] = [];
    for (let k = 0; k < 16; k++) { const rr = k % 2 ? 34 : 62, a = (k * Math.PI) / 8 + Math.PI / 16; pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`); }
    cells.push(<polygon key={`${r}-${c}`} points={pts.join(" ")} fill="none" stroke={K.gold} strokeWidth={1.3} />);
  }
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: o * 0.12 }}>{cells}</svg>;
};
// film finish: vignette + grain + subtle letterbox
export const Finish: React.FC<{ t: number }> = ({ t }) => {
  const f = Math.floor(t * 24) % 6;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "radial-gradient(115% 75% at 50% 45%, rgba(0,0,0,0) 48%, rgba(3,5,9,0.72) 100%)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.07, mixBlendMode: "overlay" }}>
        <filter id={`gr${f}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f} /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width={1080} height={1920} filter={`url(#gr${f})`} />
      </svg>
    </AbsoluteFill>
  );
};
// camera wrapper: slow push / pull / drift
export const Cam: React.FC<{ s: number; x?: number; y?: number; children: React.ReactNode }> = ({ s, x = 0, y = 0, children }) => (
  <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px) scale(${s})`, transformOrigin: "50% 50%" }}>{children}</AbsoluteFill>
);

// ---------- cinematic typography (Cinzel). parts: [text, gold?] ----------
export const Cine: React.FC<{ t: number; at: number; exit?: number; size: number; parts: [string, boolean?][]; top: number; color?: string; ls?: number; weight?: number; dissolve?: number }> = ({
  t, at, exit, size, parts, top, color = K.cream, ls = 0.06, weight = 700, dissolve,
}) => {
  if (t < at) return null;
  const k = lin(t, at, at + 1.1, 0, 1, ease), o = Math.min(1, k * 1.4) * (exit !== undefined ? 1 - lin(t, exit, exit + 0.45, 0, 1) : 1);
  const d = dissolve !== undefined ? lin(t, dissolve, dissolve + 0.9, 0, 1, inout) : 0;
  if (o <= 0.001) return null;
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top, textAlign: "center", opacity: o * (1 - d), filter: `blur(${(1 - k) * 10 + d * 14}px)`,
      transform: `translateY(${(1 - k) * 26 - d * 40}px) scale(${1 + (1 - k) * 0.06 + d * 0.08})` }}>
      <span style={{ fontFamily: SERIF, fontWeight: weight, fontSize: size, lineHeight: 1.12, letterSpacing: `${ls}em`, whiteSpace: "pre-wrap" }}>
        {parts.map(([s, g], i) => <span key={i} style={{ color: g ? K.gold2 : color, textShadow: g ? "0 0 30px rgba(212,175,55,0.6), 0 0 70px rgba(212,175,55,0.3)" : "0 6px 30px rgba(0,0,0,0.6)" }}>{s}</span>)}
      </span>
    </div>
  );
};
export const Small: React.FC<{ t: number; at: number; exit?: number; top: number; children: string; color?: string; size?: number }> = ({ t, at, exit, top, children, color = K.cream, size = 34 }) => {
  if (t < at) return null;
  const k = lin(t, at, at + 0.9, 0, 1, ease), o = k * (exit !== undefined ? 1 - lin(t, exit, exit + 0.4, 0, 1) : 1);
  return <div style={{ position: "absolute", left: 40, right: 40, top, textAlign: "center", opacity: o, fontFamily: FONT_BODY, fontWeight: 700, fontSize: size, letterSpacing: `${0.3 - 0.1 * k}em`, color, textShadow: "0 4px 20px rgba(0,0,0,0.6)" }}>{children}</div>;
};

// ---------- symbolic silhouettes ----------
// standing person (anonymous). h = height px
export const Person: React.FC<{ h: number; color?: string; glow?: number }> = ({ h, color = K.sil, glow = 0 }) => (
  <svg width={h * 0.42} height={h} viewBox="0 0 84 200" style={{ overflow: "visible", filter: glow > 0 ? `drop-shadow(0 0 ${14 * glow}px rgba(255,214,140,${0.8 * glow}))` : undefined }}>
    <ellipse cx={42} cy={17} rx={13} ry={15} fill={color} />
    <path d="M42 33 C24 33 16 40 14 52 L8 104 C7 110 15 112 17 106 L24 64 L24 116 L22 196 L36 196 L41 124 L43 124 L48 196 L62 196 L60 116 L60 64 L67 106 C69 112 77 110 76 104 L70 52 C68 40 60 33 42 33Z" fill={color} />
  </svg>
);
// walking person in side view, legs/arms swing with phase
export const Walker: React.FC<{ h: number; phase: number; color?: string; flip?: boolean }> = ({ h, phase, color = K.sil, flip }) => {
  const sw = Math.sin(phase) * 22, ar = Math.sin(phase) * 18, bob = Math.abs(Math.cos(phase)) * 3;
  return (
    <svg width={h * 0.5} height={h} viewBox="0 0 100 200" style={{ overflow: "visible", transform: flip ? "scaleX(-1)" : undefined }}>
      <g transform={`translate(0 ${-bob})`}>
        <ellipse cx={52} cy={16} rx={12} ry={14} fill={color} />
        <g transform={`rotate(${-ar} 50 40)`}><path d="M46 38 L40 92 C39 97 46 98 47 93 L55 42Z" fill={color} /></g>
        <path d="M50 30 C36 30 34 40 35 52 L37 108 L63 108 L64 52 C65 40 62 30 50 30Z" fill={color} />
        <g transform={`rotate(${sw} 50 104)`}><path d="M42 102 L40 194 L52 194 L57 104Z" fill={color} /><path d="M40 190 L56 190 L60 197 L40 197Z" fill={color} /></g>
        <g transform={`rotate(${-sw} 50 104)`}><path d="M44 102 L42 194 L54 194 L59 104Z" fill={color} /><path d="M42 190 L58 190 L62 197 L42 197Z" fill={color} /></g>
        <g transform={`rotate(${ar} 50 40)`}><path d="M48 38 L50 94 C51 99 58 98 57 93 L58 42Z" fill={color} /></g>
      </g>
    </svg>
  );
};
// person seen from behind (walking away), gentle sway
export const Back: React.FC<{ h: number; phase: number; color?: string }> = ({ h, phase, color = K.sil }) => {
  const s = Math.sin(phase) * 6, sh = Math.sin(phase) * 2;
  return (
    <svg width={h * 0.42} height={h} viewBox="0 0 84 200" style={{ overflow: "visible" }}>
      <ellipse cx={42 + sh * 0.3} cy={17} rx={13} ry={15} fill={color} />
      <path d={`M42 33 C24 33 16 40 14 52 L10 104 L18 106 L24 66 L24 116 L${24 + s * 0.2} 196 L36 ${196 - Math.max(0, s)} L41 124 L43 124 L48 ${196 + Math.min(0, s)} L${60 - s * 0.2} 196 L60 116 L60 66 L66 106 L74 104 L70 52 C68 40 60 33 42 33Z`} fill={color} />
    </svg>
  );
};
export const Mosque: React.FC<{ w: number; color?: string; glow?: number }> = ({ w, color = K.sil, glow = 0 }) => (
  <svg width={w} height={w * 0.66} viewBox="0 0 300 198" style={{ overflow: "visible", filter: glow ? `drop-shadow(0 0 ${30 * glow}px rgba(255,214,140,${0.7 * glow}))` : undefined }}>
    <path d="M150 20 Q150 6 156 2 Q148 4 147 12 Q146 20 150 20Z" fill={color} />
    <path d="M150 24 V34" stroke={color} strokeWidth={3} />
    <path d="M92 198 V112 Q92 52 150 36 Q208 52 208 112 V198Z" fill={color} />
    <path d="M60 198 V132 Q60 104 80 98 Q100 104 100 132 V198Z" fill={color} /><path d="M200 198 V132 Q200 104 220 98 Q240 104 240 132 V198Z" fill={color} />
    <rect x={24} y={62} width={16} height={136} fill={color} /><path d="M22 62 L32 30 L42 62Z" fill={color} /><rect x={20} y={96} width={24} height={6} fill={color} />
    <rect x={260} y={62} width={16} height={136} fill={color} /><path d="M258 62 L268 30 L278 62Z" fill={color} /><rect x={256} y={96} width={24} height={6} fill={color} />
    <rect x={36} y={160} width={228} height={38} fill={color} />
  </svg>
);
// two hands raised in supplication (silhouette, palms up), w = total width
export const DuaHands: React.FC<{ w: number; color?: string; rim?: number }> = ({ w, color = K.sil, rim = 0 }) => {
  const hand = "M58 300 L56 214 C40 200 31 176 30 144 L28 62 C28 44 40 34 50 36 C54 18 70 14 78 26 C86 20 98 26 98 40 C106 40 112 50 110 62 L106 150 C104 178 96 198 86 212 L86 300Z";
  const thumb = "M100 152 C110 132 124 120 133 124 C140 130 132 148 122 166 C115 178 107 188 96 196Z";
  const lines = "M51 40 L54 120 M78 28 L77 120 M98 42 L94 122";
  const H: React.FC = () => <><path d={hand} fill={color} /><path d={thumb} fill={color} /><path d={lines} stroke={`rgba(255,214,140,${0.25 * rim})`} strokeWidth={2} fill="none" /></>;
  return (
    <svg width={w} height={w * 1.05} viewBox="0 0 280 300" style={{ overflow: "visible", filter: rim ? `drop-shadow(0 0 ${10 * rim}px rgba(255,214,140,${0.9 * rim}))` : undefined }}>
      <g transform="translate(62 20) rotate(-12 70 300) scale(1 0.92)"><H /></g>
      <g transform="translate(218 20) scale(-1 1) rotate(-12 70 300) scale(1 0.92)"><H /></g>
    </svg>
  );
};
export const Footprint: React.FC<{ s: number; lit: number; left?: boolean }> = ({ s, lit, left }) => (
  <svg width={s * 0.5} height={s} viewBox="0 0 50 100" style={{ overflow: "visible", transform: left ? "scaleX(-1)" : undefined, filter: lit > 0 ? `drop-shadow(0 0 ${16 * lit}px rgba(255,214,140,${lit}))` : undefined }}>
    <path d="M25 30 C12 30 8 48 10 64 C12 82 18 96 27 96 C36 96 40 84 39 66 C38 48 36 30 25 30Z" fill={mix("#1d2a3a", "#ffe2a0", lit)} />
    {[[14, 20, 6], [23, 14, 5], [31, 13, 4.5], [38, 16, 4], [43, 22, 3.5]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={mix("#1d2a3a", "#ffe2a0", lit)} />)}
  </svg>
);
export const Mushaf: React.FC<{ w: number; open?: number }> = ({ w, open = 1 }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 250 200" style={{ overflow: "visible" }}>
    <path d="M30 120 L220 190 M220 120 L30 190" stroke="#6b4422" strokeWidth={14} strokeLinecap="round" />
    <path d="M30 120 L220 190 M220 120 L30 190" stroke="#a87038" strokeWidth={5} strokeLinecap="round" />
    <g transform={`translate(125 40) scale(${0.6 + 0.4 * open} 1)`}>
      <path d="M0 10 C-30 0 -70 2 -100 12 L-100 110 C-70 100 -30 98 0 108Z" fill="#fbf3df" stroke={K.gold} strokeWidth={3} />
      <path d="M0 10 C30 0 70 2 100 12 L100 110 C70 100 30 98 0 108Z" fill="#fbf3df" stroke={K.gold} strokeWidth={3} />
      {[-50, 50].map((x) => <g key={x} transform={`translate(${x} 56)`}><rect x={-18} y={-18} width={36} height={36} fill="none" stroke={K.gold} strokeWidth={2.5} /><rect x={-18} y={-18} width={36} height={36} fill="none" stroke={K.gold} strokeWidth={2.5} transform="rotate(45)" /><circle r={7} fill={K.gold} opacity={0.7} /></g>)}
    </g>
  </svg>
);
export const PrayerMat: React.FC<{ w: number }> = ({ w }) => (
  <svg width={w} height={w * 1.5} viewBox="0 0 200 300">
    <rect x={10} y={10} width={180} height={280} rx={8} fill={K.em} stroke={K.gold} strokeWidth={5} />
    <rect x={24} y={24} width={152} height={252} rx={4} fill="none" stroke="rgba(212,175,55,0.6)" strokeWidth={2} />
    <path d="M50 250 V110 Q50 60 100 44 Q150 60 150 110 V250Z" fill="#0a5e48" stroke={K.gold} strokeWidth={3} />
    <circle cx={100} cy={94} r={8} fill={K.gold} />
    {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={20 + i * 20} y1={290} x2={20 + i * 20} y2={300} stroke={K.gold} strokeWidth={2} />)}
  </svg>
);
export const Tasbih: React.FC<{ r: number; t: number }> = ({ r, t }) => {
  const n = 33, cur = Math.floor(t * 4) % n;
  return (
    <svg width={r * 2 + 40} height={r * 2 + 90} viewBox={`${-r - 20} ${-r - 20} ${r * 2 + 40} ${r * 2 + 90}`} style={{ overflow: "visible" }}>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + Math.PI / 2, d = (i - cur + n) % n, g = d < 3 ? 1 - d / 3 : 0;
        return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={r * 0.1 * (1 + g * 0.3)} fill={g ? "#ffe2a0" : "#8a6a3a"} stroke="#4a3418" strokeWidth={1} />;
      })}
      <path d={`M0 ${r} L0 ${r + 40}`} stroke="#8a6a3a" strokeWidth={4} /><circle cx={0} cy={r + 50} r={r * 0.12} fill={K.gold} />
    </svg>
  );
};
