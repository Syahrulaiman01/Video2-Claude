// Cinematic building blocks for "Bekalan Sepanjang Hidup".
// Everything is deterministic (seeded) and driven by absolute time t in seconds.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, FONT_HEAD, lin, rand, sp } from "./brand";

// ---------- cinematic background: light level goes from dark & moody (0) to warm & hopeful (1) ----------
export const CineBG: React.FC<{ t: number; light: number; warm?: number; pattern?: number; spot?: [number, number] }> = ({ t, light, warm = 0, pattern = 0, spot = [50, 42] }) => {
  const l = Math.max(0, Math.min(1, light));
  const core = mix("#2a1150", C.royal, l), mid = mix("#14072a", "#4a2286", l), edge = mix("#05010c", C.deep, l);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(90% 60% at ${spot[0]}% ${spot[1]}%, ${core} 0%, ${mid} 45%, ${edge} 100%)` }}>
      <AbsoluteFill style={{ background: `radial-gradient(55% 35% at 50% 30%, rgba(255,211,78,${warm * 0.28}) 0%, rgba(255,211,78,0) 70%)` }} />
      <AbsoluteFill style={{ background: `radial-gradient(70% 45% at 50% 85%, rgba(196,154,245,${l * 0.22}) 0%, rgba(196,154,245,0) 70%)` }} />
      {pattern > 0 && <Geo opacity={pattern} t={t} />}
      <Dust t={t} amount={0.4 + l * 0.6} />
    </AbsoluteFill>
  );
};
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mix = (a: string, b: string, k: number) => {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(",")})`;
};

// slow drifting dust motes, depth-scaled
export const Dust: React.FC<{ t: number; amount?: number; n?: number; color?: string; freeze?: number }> = ({ t, amount = 1, n = 50, color = C.gold, freeze }) => {
  const tt = freeze !== undefined && t > freeze ? freeze : t;
  return (
    <AbsoluteFill>
      {Array.from({ length: n }).map((_, i) => {
        const z = 0.3 + rand(i + 7) * 0.7;
        const x = (rand(i) * 1180 + Math.sin(tt * 0.3 + i) * 30 * z) % 1180 - 50;
        const y = 1980 - ((rand(i + 50) * 2000 + tt * 22 * z) % 2040);
        const s = 2 + z * 6;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: "50%", background: i % 4 ? color : C.lav,
          opacity: amount * (0.15 + 0.45 * z) * (0.6 + 0.4 * Math.sin(tt * 2 + i)), filter: `blur(${(1 - z) * 2}px)`, boxShadow: `0 0 ${s * 2}px ${color}` }} />;
      })}
    </AbsoluteFill>
  );
};

// elegant 8-point star lattice, gold hairlines
export const Geo: React.FC<{ opacity: number; t: number; scale?: number }> = ({ opacity, t, scale = 1 }) => {
  const cells: React.ReactElement[] = [];
  const S = 180 * scale;
  for (let r = -1; r < 13; r++) for (let c = -1; c < 8; c++) {
    const x = c * S + (r % 2 ? S / 2 : 0), y = r * S * 0.87 + ((t * 6) % (S * 1.74));
    cells.push(<g key={`${r}-${c}`} transform={`translate(${x} ${y - S})`}>
      <rect x={-S * 0.26} y={-S * 0.26} width={S * 0.52} height={S * 0.52} fill="none" stroke={C.gold} strokeWidth={1.4} />
      <rect x={-S * 0.26} y={-S * 0.26} width={S * 0.52} height={S * 0.52} fill="none" stroke={C.gold} strokeWidth={1.4} transform="rotate(45)" />
      <circle r={S * 0.1} fill="none" stroke={C.lav} strokeWidth={1} />
    </g>);
  }
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: opacity * 0.16 }}>{cells}</svg>;
};

// film grain + vignette + letterbox-ish top/bottom shade (applied over everything)
export const Grade: React.FC<{ t: number; vignette?: number; grain?: number }> = ({ t, vignette = 0.75, grain = 0.07 }) => {
  const f = Math.floor(t * 24);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 45%, rgba(0,0,0,0) 45%, rgba(4,0,12,${vignette}) 100%)` }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: grain, mixBlendMode: "overlay" }}>
        <filter id={`g${f % 6}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 6} /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width={1080} height={1920} filter={`url(#g${f % 6})`} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------- cinematic headline: masked rise + tracking settle (not a bounce) ----------
export const Title: React.FC<{ t: number; at: number; exit?: number; size: number; color?: string; children: string; glow?: boolean; weight?: number; mode?: "rise" | "blur" | "slam" | "track" | "type"; style?: React.CSSProperties }> = ({
  t, at, exit, size, color = C.white, children, glow, weight = 700, mode = "rise", style,
}) => {
  const k = lin(t, at, at + (mode === "slam" ? 0.18 : 0.6), 0, 1, (x) => 1 - Math.pow(1 - x, 3));
  const o = exit !== undefined ? 1 - lin(t, exit, exit + 0.3, 0, 1) : 1;
  const base: React.CSSProperties = { fontFamily: FONT_HEAD, fontWeight: weight, fontSize: size, lineHeight: 1.05, color, whiteSpace: "pre", display: "inline-block",
    textShadow: glow ? `0 0 40px rgba(255,211,78,0.55), 0 0 90px rgba(255,211,78,0.3)` : "0 10px 40px rgba(0,0,0,0.5)", ...style };
  if (t < at) return <div style={{ ...base, opacity: 0 }}>{children}</div>;
  if (mode === "type") {
    const n = Math.floor(lin(t, at, at + children.length * 0.045, 0, children.length, (x) => x));
    return <div style={{ ...base, opacity: o }}>{children.slice(0, n)}<span style={{ opacity: 0 }}>{children.slice(n)}</span></div>;
  }
  const tr = mode === "rise" ? `translateY(${(1 - k) * size * 0.9}px)` : mode === "slam" ? `scale(${1 + (1 - sp(t, at, { damping: 14, stiffness: 260 })) * 0.9})`
    : mode === "track" ? `scale(${1.08 - 0.08 * k})` : `scale(${1.04 - 0.04 * k})`;
  const ls = mode === "track" ? `${(1 - k) * 0.35 + 0.01}em` : "0.01em";
  const blur = mode === "blur" ? (1 - k) * 18 : mode === "slam" ? (1 - k) * 8 : 0;
  return (
    <div style={{ overflow: mode === "rise" ? "hidden" : "visible", display: "inline-block", padding: mode === "rise" ? "0 10px" : 0, opacity: o }}>
      <div style={{ ...base, transform: tr, letterSpacing: ls, filter: blur > 0.2 ? `blur(${blur}px)` : undefined, opacity: mode === "rise" ? 1 : Math.min(1, k * 1.5) }}>{children}</div>
    </div>
  );
};
export const Line: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top, textAlign: "center", ...style }}>{children}</div>
);

// ---------- educational objects (flat, premium, not cartoony) ----------
export const Book: React.FC<{ c?: string; s?: number }> = ({ c = "#fff", s = 1 }) => (
  <svg width={150 * s} height={110 * s} viewBox="-75 -55 150 110" style={{ overflow: "visible" }}>
    <path d="M-68 -38 Q-34 -52 0 -36 Q34 -52 68 -38 V44 Q34 32 0 48 Q-34 32 -68 44Z" fill={c} />
    <path d="M0 -36 V48" stroke={C.royal} strokeWidth={4} />
    <path d="M-52 -16 H-14 M-52 0 H-14 M-52 16 H-24 M14 -16 H52 M14 0 H52 M14 16 H40" stroke={C.lav} strokeWidth={4} strokeLinecap="round" />
  </svg>
);
export const Pencil: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <svg width={200 * s} height={40 * s} viewBox="0 0 200 40">
    <rect x={20} y={8} width={150} height={24} rx={4} fill={C.gold} /><rect x={160} y={8} width={22} height={24} rx={3} fill="#f2a1d6" />
    <path d="M20 8 L0 20 L20 32Z" fill="#f6d2b8" /><path d="M0 20 L7 16 L7 24Z" fill="#3a2440" />
  </svg>
);
export const Star: React.FC<{ s?: number; c?: string }> = ({ s = 1, c = C.gold }) => (
  <svg width={90 * s} height={90 * s} viewBox="-45 -45 90 90"><path d="M0 -40 L11 -13 L40 -12 L17 6 L25 36 L0 19 L-25 36 L-17 6 L-40 -12 L-11 -13Z" fill={c} /></svg>
);
export const Glyph: React.FC<{ ch: string; s: number; c?: string }> = ({ ch, s, c = C.white }) => (
  <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: s, color: c, lineHeight: 1 }}>{ch}</div>
);
export const GradCap: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <svg width={180 * s} height={130 * s} viewBox="-90 -60 180 130">
    <path d="M-85 -20 L0 -55 L85 -20 L0 15Z" fill="#1b1030" stroke={C.gold} strokeWidth={3} />
    <path d="M-50 -4 V35 Q0 60 50 35 V-4 L0 15Z" fill="#1b1030" stroke={C.gold} strokeWidth={3} />
    <path d="M60 -16 V30" stroke={C.gold} strokeWidth={4} /><circle cx={60} cy={34} r={7} fill={C.gold} />
  </svg>
);
export const ExamPaper: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <svg width={220 * s} height={290 * s} viewBox="0 0 220 290">
    <rect width={220} height={290} rx={12} fill="#fbf8ff" />
    {[50, 90, 130, 170, 210].map((y) => <g key={y}><rect x={24} y={y} width={18} height={18} rx={4} fill="none" stroke={C.royal} strokeWidth={3} />
      <rect x={54} y={y + 4} width={130} height={10} rx={5} fill="#d9ccef" /></g>)}
    <text x={150} y={262} fontFamily={FONT_HEAD} fontWeight={700} fontSize={44} fill="#e2445b">A+</text>
  </svg>
);
export const Calendar: React.FC<{ day: number; s?: number }> = ({ day, s = 1 }) => (
  <div style={{ width: 160 * s, height: 180 * s, borderRadius: 18 * s, background: "#fff", overflow: "hidden", boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}>
    <div style={{ height: 46 * s, background: "#e2445b" }} />
    <div style={{ textAlign: "center", fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 90 * s, color: C.deep, lineHeight: `${130 * s}px` }}>{day}</div>
  </div>
);

// ---------- clock ----------
export const Clock: React.FC<{ t: number; r: number; hands: number; ring: number; tickOpacity?: number }> = ({ t, r, hands, ring, tickOpacity = 1 }) => {
  const S = r * 2 + 80, c = S / 2;
  return (
    <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`} style={{ overflow: "visible" }}>
      <defs><filter id="ringglow"><feGaussianBlur stdDeviation={10 * ring} /></filter></defs>
      <circle cx={c} cy={c} r={r} fill={`rgba(20,8,40,${0.75 * (1 - ring * 0.6)})`} stroke={mix("#e9e3ff", C.gold, ring)} strokeWidth={10 + ring * 14} />
      {ring > 0 && <circle cx={c} cy={c} r={r} fill="none" stroke={C.gold} strokeWidth={30} opacity={ring * 0.8} filter="url(#ringglow)" />}
      {Array.from({ length: 60 }).map((_, i) => {
        const a = (i / 60) * Math.PI * 2, big = i % 5 === 0, r1 = r - (big ? 46 : 28);
        return <line key={i} x1={c + Math.cos(a) * r1} y1={c + Math.sin(a) * r1} x2={c + Math.cos(a) * (r - 16)} y2={c + Math.sin(a) * (r - 16)}
          stroke={C.lav} strokeWidth={big ? 7 : 3} strokeLinecap="round" opacity={tickOpacity * (1 - ring * 0.7)} />;
      })}
      <g opacity={1 - ring}>
        <line x1={c} y1={c} x2={c} y2={c - r * 0.5} stroke="#fff" strokeWidth={14} strokeLinecap="round" transform={`rotate(${hands * 30} ${c} ${c})`} />
        <line x1={c} y1={c} x2={c} y2={c - r * 0.75} stroke={C.gold} strokeWidth={8} strokeLinecap="round" transform={`rotate(${hands * 360} ${c} ${c})`} />
        <circle cx={c} cy={c} r={14} fill={C.gold} />
      </g>
    </svg>
  );
};

// ---------- silhouettes for the life path (simple, dignified, no faces) ----------
export const Figure: React.FC<{ kind: "child" | "teen" | "adult" | "elder"; h: number; color?: string }> = ({ kind, h, color = "#0d0420" }) => {
  const paths: Record<string, string> = {
    child: "M50 18 a14 14 0 1 1 0.1 0 Z M34 40 Q50 34 66 40 L72 84 L62 84 L60 120 L52 120 L50 92 L48 120 L40 120 L38 84 L28 84Z",
    teen: "M50 12 a12 12 0 1 1 0.1 0 Z M36 30 Q50 24 64 30 L68 76 L60 76 L58 126 L51 126 L50 86 L49 126 L42 126 L40 76 L32 76Z",
    adult: "M50 10 a11 11 0 1 1 0.1 0 Z M33 26 Q50 20 67 26 L72 62 Q74 100 70 126 L30 126 Q26 100 28 62Z",
    elder: "M46 12 a11 11 0 1 1 0.1 0 Z M32 28 Q46 22 60 30 L64 70 L58 72 L56 126 L48 126 L46 86 L44 126 L36 126 L34 72 L28 70Z M70 50 L76 126 L72 126 L66 54Z",
  };
  return <svg width={h * 0.8} height={h} viewBox="0 0 100 126"><path d={paths[kind]} fill={color} /></svg>;
};

// ---------- golden particle stream along a path (deterministic) ----------
export const GoldStream: React.FC<{ t: number; pts: (u: number) => [number, number]; progress: number; n?: number; spread?: number; size?: number }> = ({ t, pts, progress, n = 90, spread = 26, size = 8 }) => (
  <AbsoluteFill>
    {Array.from({ length: n }).map((_, i) => {
      const u = ((rand(i) + t * 0.05 * (0.5 + rand(i + 9))) % 1);
      if (u > progress) return null;
      const [x, y] = pts(u), d = (rand(i + 3) - 0.5) * spread, s = size * (0.4 + rand(i + 5));
      return <div key={i} style={{ position: "absolute", left: x + d, top: y + (rand(i + 11) - 0.5) * spread * 0.6, width: s, height: s, borderRadius: "50%",
        background: C.gold, boxShadow: `0 0 ${s * 2.5}px ${C.gold}`, opacity: 0.4 + 0.6 * Math.sin(t * 3 + i) ** 2 }} />;
    })}
  </AbsoluteFill>
);

// ---------- character image wrapper (never altered, only moved) ----------
export const Character: React.FC<{ src: string; h: number; style?: React.CSSProperties; fade?: boolean }> = ({ src, h, style, fade }) => (
  <Img src={staticFile(`img/${src}`)} style={{ position: "absolute", height: h, filter: "drop-shadow(0 24px 40px rgba(10,2,30,0.55))",
    ...(fade ? { maskImage: "linear-gradient(to bottom, #000 72%, transparent 98%)", WebkitMaskImage: "linear-gradient(to bottom, #000 72%, transparent 98%)" } : {}), ...style }} />
);

// light sweep over any child (diagonal band)
export const Sweep: React.FC<{ k: number; w: number; h: number; radius?: number }> = ({ k, w, h, radius = 0 }) => (
  <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: radius, pointerEvents: "none" }}>
    <div style={{ position: "absolute", top: -h * 0.2, left: -w * 0.6 + k * w * 2.2, width: w * 0.35, height: h * 1.4, transform: "rotate(18deg)",
      background: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,240,200,0.45) 50%, rgba(255,255,255,0) 100%)", opacity: k > 0 && k < 1 ? 1 : 0 }} />
  </div>
);
