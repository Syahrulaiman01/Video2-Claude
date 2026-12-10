// Rejab educational video: emerald + gold Islamic theme. Everything is driven by absolute time t (seconds).
import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { FONT_BODY, FONT_HEAD, lin, rand, sp } from "./brand";

export const E = { deep: "#021a15", em: "#0a4d3c", em2: "#13805f", mint: "#7fe0bd", gold: "#E8C36A", gold2: "#FFE29A", cream: "#FFF6E2", red: "#e46a5a" };
export const ease = Easing.out(Easing.cubic);

export const BG: React.FC<{ t: number; glow?: number; spot?: [number, number] }> = ({ t, glow = 0.5, spot = [50, 40] }) => (
  <AbsoluteFill style={{ background: `radial-gradient(95% 65% at ${spot[0]}% ${spot[1]}%, #11634c 0%, #073a2e 45%, ${E.deep} 100%)` }}>
    <AbsoluteFill style={{ background: `radial-gradient(55% 32% at 50% 36%, rgba(232,195,106,${0.1 + glow * 0.22}) 0%, rgba(232,195,106,0) 70%)` }} />
    <Pattern t={t} opacity={0.6} />
    <Motes t={t} />
  </AbsoluteFill>
);

// 8-point star lattice in fine gold lines
export const Pattern: React.FC<{ t: number; opacity: number }> = ({ t, opacity }) => {
  const S = 170, cells: React.ReactElement[] = [];
  for (let r = -1; r < 14; r++) for (let c = -1; c < 8; c++) {
    const x = c * S + (r % 2 ? S / 2 : 0), y = r * S * 0.87 + ((t * 5) % (S * 1.74)) - S;
    cells.push(<g key={`${r}-${c}`} transform={`translate(${x} ${y})`}>
      <rect x={-40} y={-40} width={80} height={80} fill="none" stroke={E.gold} strokeWidth={1.3} />
      <rect x={-40} y={-40} width={80} height={80} fill="none" stroke={E.gold} strokeWidth={1.3} transform="rotate(45)" />
      <circle r={16} fill="none" stroke={E.mint} strokeWidth={1} />
    </g>);
  }
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: opacity * 0.13 }}>{cells}</svg>;
};

export const Motes: React.FC<{ t: number; n?: number }> = ({ t, n = 46 }) => (
  <AbsoluteFill>
    {Array.from({ length: n }).map((_, i) => {
      const z = 0.3 + rand(i + 7) * 0.7, x = ((rand(i) * 1180 + Math.sin(t * 0.3 + i) * 30 * z) % 1180) - 50, y = 1980 - ((rand(i + 50) * 2000 + t * 20 * z) % 2040), s = 2 + z * 6;
      return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: "50%", background: i % 5 ? E.gold2 : E.mint,
        opacity: (0.12 + 0.4 * z) * (0.6 + 0.4 * Math.sin(t * 2 + i)), boxShadow: `0 0 ${s * 2}px ${E.gold}` }} />;
    })}
  </AbsoluteFill>
);

// cinematic vignette + grain
export const Grade: React.FC<{ t: number }> = ({ t }) => {
  const f = Math.floor(t * 24) % 6;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "radial-gradient(120% 80% at 50% 45%, rgba(0,0,0,0) 50%, rgba(0,10,6,0.55) 100%)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.05, mixBlendMode: "overlay" }}>
        <filter id={`g${f}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f} /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width={1080} height={1920} filter={`url(#g${f})`} />
      </svg>
    </AbsoluteFill>
  );
};

// headline: masked rise with a soft blur settle; optional exit
export const H: React.FC<{ t: number; at: number; exit?: number; size: number; color?: string; children: string; glow?: boolean; font?: "head" | "body"; ls?: number }> = ({
  t, at, exit, size, color = E.cream, children, glow, font = "body", ls = 0.01,
}) => {
  const k = lin(t, at, at + 0.55, 0, 1, ease), o = (exit !== undefined ? 1 - lin(t, exit, exit + 0.3, 0, 1) : 1) * Math.min(1, k * 1.6);
  return (
    <div style={{ overflow: "hidden", display: "inline-block", padding: "6px 14px", opacity: t < at ? 0 : o }}>
      <div style={{ fontFamily: font === "head" ? FONT_HEAD : FONT_BODY, fontWeight: font === "head" ? 700 : 800, fontSize: size, lineHeight: 1.08, color, letterSpacing: `${ls}em`, whiteSpace: "pre",
        transform: `translateY(${(1 - k) * size}px)`, filter: k < 0.98 ? `blur(${(1 - k) * 8}px)` : undefined,
        textShadow: glow ? "0 0 36px rgba(232,195,106,0.55), 0 0 80px rgba(232,195,106,0.25)" : "0 8px 30px rgba(0,0,0,0.55)" }}>{children}</div>
    </div>
  );
};
export const Row: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", left: 40, right: 40, top, textAlign: "center", ...style }}>{children}</div>
);

// numbered badge for "Pertama / Kedua / Ketiga"
export const NumBadge: React.FC<{ t: number; at: number; n: number; top?: number }> = ({ t, at, n, top = 210 }) => {
  const k = sp(t, at, { damping: 11, stiffness: 140 });
  return (
    <div style={{ position: "absolute", left: 540 - 70, top, width: 140, height: 140, transform: `scale(${k}) rotate(${(1 - k) * -90}deg)`, opacity: Math.min(1, k * 2) }}>
      <svg width={140} height={140} viewBox="-70 -70 140 140" style={{ position: "absolute" }}>
        <rect x={-50} y={-50} width={100} height={100} fill={E.em} stroke={E.gold} strokeWidth={4} />
        <rect x={-50} y={-50} width={100} height={100} fill={E.em} stroke={E.gold} strokeWidth={4} transform="rotate(45)" />
        <circle r={44} fill="#0c5d48" />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 70, color: E.gold2 }}>{n}</div>
    </div>
  );
};

// ---------- illustrations (flat, premium) ----------
export const Crescent: React.FC<{ s: number; glow?: number }> = ({ s, glow = 1 }) => (
  <svg width={s} height={s} viewBox="-50 -50 100 100" style={{ overflow: "visible", filter: `drop-shadow(0 0 ${30 * glow}px rgba(255,226,154,${0.7 * glow}))` }}>
    <defs><mask id="cm"><rect x={-60} y={-60} width={120} height={120} fill="white" /><circle cx={16} cy={-10} r={38} fill="black" /></mask></defs>
    <circle r={44} fill={E.gold2} mask="url(#cm)" />
  </svg>
);
export const Moon: React.FC<{ s: number }> = ({ s }) => (
  <div style={{ width: s, height: s, borderRadius: "50%", background: "radial-gradient(circle at 38% 35%, #fffdf3 0%, #fbeec8 55%, #e9d39a 100%)",
    boxShadow: `0 0 ${s * 0.4}px rgba(255,236,180,0.75), 0 0 ${s}px rgba(255,226,154,0.35)` }}>
    <svg width={s} height={s} viewBox="0 0 100 100" style={{ opacity: 0.18 }}><circle cx={34} cy={60} r={9} fill="#b69c5c" /><circle cx={62} cy={36} r={6} fill="#b69c5c" /><circle cx={66} cy={66} r={5} fill="#b69c5c" /></svg>
  </div>
);
export const Mosque: React.FC<{ w: number; color?: string }> = ({ w, color = E.gold }) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 200 124">
    <path d="M60 124 V70 Q60 30 100 18 Q140 30 140 70 V124 Z" fill={color} />
    <path d="M100 18 V4" stroke={color} strokeWidth={3} /><circle cx={100} cy={4} r={3} fill={color} />
    <rect x={20} y={40} width={16} height={84} fill={color} /><path d="M20 40 L28 22 L36 40 Z" fill={color} />
    <rect x={164} y={40} width={16} height={84} fill={color} /><path d="M164 40 L172 22 L180 40 Z" fill={color} />
    <rect x={36} y={88} width={128} height={36} fill={color} />
    <path d="M90 124 V100 Q100 88 110 100 V124 Z" fill={E.deep} />
  </svg>
);
export const ClockIcon: React.FC<{ s: number; t: number }> = ({ s, t }) => (
  <svg width={s} height={s} viewBox="-50 -50 100 100">
    <circle r={44} fill="#0c5d48" stroke={E.gold} strokeWidth={5} />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={-36} x2={0} y2={-31} stroke={E.gold2} strokeWidth={3} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={0} x2={0} y2={-24} stroke={E.cream} strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * 30})`} />
    <line x1={0} y1={0} x2={0} y2={-32} stroke={E.gold2} strokeWidth={3} strokeLinecap="round" transform={`rotate(${t * 240})`} />
    <circle r={4} fill={E.gold2} />
  </svg>
);
export const Coin: React.FC<{ s: number }> = ({ s }) => (
  <div style={{ width: s, height: s, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #fff1b8, #e8c36a 60%, #b98f35)", border: "4px solid #a67c28", boxShadow: "0 6px 18px rgba(0,0,0,0.4)" }} />
);
export const Box: React.FC<{ w: number }> = ({ w }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 120 96">
    <rect x={6} y={20} width={108} height={72} rx={10} fill="#0c5d48" stroke={E.gold} strokeWidth={4} />
    <rect x={40} y={14} width={40} height={10} rx={4} fill={E.deep} stroke={E.gold} strokeWidth={3} />
    <path d="M60 44 C50 34 36 44 46 56 L60 70 L74 56 C84 44 70 34 60 44Z" fill={E.gold2} />
  </svg>
);
export const Ornament: React.FC<{ s: number; c?: string }> = ({ s, c = E.gold }) => (
  <svg width={s} height={s} viewBox="-50 -50 100 100">
    <rect x={-30} y={-30} width={60} height={60} fill="none" stroke={c} strokeWidth={4} />
    <rect x={-30} y={-30} width={60} height={60} fill="none" stroke={c} strokeWidth={4} transform="rotate(45)" />
    <circle r={13} fill={c} opacity={0.75} />
  </svg>
);
// Mushaf on a rehal: ornament only, never any script
export const Mushaf: React.FC<{ open: number; t: number; x: number; y: number; scale?: number }> = ({ open, t, x, y, scale = 1 }) => {
  const W = 230, Hh = 320, ang = 180 - 160 * open;
  const Orn: React.FC = () => (
    <svg width={W - 40} height={Hh - 40} viewBox="0 0 190 280" style={{ position: "absolute", left: 20, top: 20 }}>
      <rect x={4} y={4} width={182} height={272} rx={6} fill="none" stroke={E.gold} strokeWidth={3} />
      <rect x={14} y={14} width={162} height={252} rx={4} fill="none" stroke="rgba(201,162,74,0.6)" strokeWidth={2} />
      <g transform="translate(95 140)"><rect x={-34} y={-34} width={68} height={68} fill="none" stroke={E.gold} strokeWidth={3} /><rect x={-34} y={-34} width={68} height={68} fill="none" stroke={E.gold} strokeWidth={3} transform="rotate(45)" /><circle r={14} fill={E.gold} opacity={0.7} /></g>
    </svg>
  );
  return (
    <div style={{ position: "absolute", left: x - W, top: y, width: W * 2, height: Hh + 200, perspective: 1400, transform: `translateY(${Math.sin(t * 1.2) * 6}px) scale(${scale})`, transformOrigin: "50% 0%" }}>
      <svg width={W * 2 + 120} height={300} viewBox="0 0 580 300" style={{ position: "absolute", left: -60, top: Hh - 110 }}>
        <path d="M60 40 L520 260 M520 40 L60 260" stroke="#7a4f24" strokeWidth={26} strokeLinecap="round" />
        <path d="M60 40 L520 260 M520 40 L60 260" stroke="#b07a3f" strokeWidth={10} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", left: W, top: 0, width: W, height: Hh, background: "#fbf3df", borderRadius: "4px 12px 12px 4px", boxShadow: "0 20px 50px rgba(0,0,0,0.5)", transform: "rotateX(18deg)" }}><Orn /></div>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: Hh, transform: "rotateX(18deg)", transformStyle: "preserve-3d" }}>
        <div style={{ position: "absolute", inset: 0, background: "#fbf3df", borderRadius: "12px 4px 4px 12px", boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}><Orn /></div>
        <div style={{ position: "absolute", left: W, top: 0, width: W, height: Hh, transformOrigin: "0% 50%", transform: `rotateY(${-ang}deg)`, backfaceVisibility: "hidden",
          background: "linear-gradient(140deg, #0f6b52, #063326)", borderRadius: "4px 12px 12px 4px", border: `3px solid ${E.gold}` }}>
          <svg width={W} height={Hh} viewBox="0 0 230 320"><g transform="translate(115 160)"><rect x={-48} y={-48} width={96} height={96} fill="none" stroke={E.gold} strokeWidth={4} /><rect x={-48} y={-48} width={96} height={96} fill="none" stroke={E.gold} strokeWidth={4} transform="rotate(45)" /><circle r={22} fill="none" stroke={E.gold} strokeWidth={3} /></g></svg>
        </div>
      </div>
      <div style={{ position: "absolute", left: W - 3, top: 0, width: 6, height: Hh, background: "#c9a24a", transform: "rotateX(18deg)" }} />
    </div>
  );
};
// glowing light rays behind a hero object
export const Rays: React.FC<{ t: number; x: number; y: number; o: number; r?: number; color?: string }> = ({ t, x, y, o, r = 700, color = "232,195,106" }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", opacity: o, transform: `rotate(${t * 8}deg)`,
    background: `repeating-conic-gradient(rgba(${color},0.16) 0deg 5deg, rgba(${color},0) 5deg 15deg)`,
    WebkitMaskImage: "radial-gradient(circle, black 0%, transparent 68%)", maskImage: "radial-gradient(circle, black 0%, transparent 68%)" }} />
);
export const Halo: React.FC<{ x: number; y: number; r: number; o: number; color?: string }> = ({ x, y, r, o, color = "232,195,106" }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", opacity: o, background: `radial-gradient(circle, rgba(${color},0.55) 0%, rgba(${color},0) 70%)` }} />
);
