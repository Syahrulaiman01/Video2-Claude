import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Background, C, FONT_BODY, LogoGlow, Sparkle, lin, rand, sp } from "./brand";
import { Back, Beams, Cam, Cine, Dust, Fog, K, Lattice, Mosque, Mushaf, Person, Ridge, Sky, Small, Sun, Walker, Footprint, PrayerMat, Tasbih, ease, inout, mix } from "./kit";
import TJ from "./timing.json";
import CAPS from "./captions.json";
export const T = TJ as unknown as Record<string, number>;
type P = { t: number };

// ============ subtitles ============
const CAP = CAPS as [number, number, string, number][][];
export const Subs: React.FC<P> = ({ t }) => {
  let i = -1;
  for (let k = 0; k < CAP.length; k++) {
    const st = CAP[k][0][0] - 0.08, en = Math.min(k + 1 < CAP.length ? CAP[k + 1][0][0] - 0.08 : 1e9, CAP[k][CAP[k].length - 1][1] + 0.9);
    if (t >= st && t < en) { i = k; break; }
  }
  if (i < 0) return null;
  const en0 = i + 1 < CAP.length ? CAP[i + 1][0][0] - 0.08 : 1e9, out = 1 - lin(t, en0 - 0.14, en0, 0, 1);
  const ph = CAP[i], outro = t >= T.outro, gold = outro ? C.gold : K.gold2, k0 = lin(t, ph[0][0] - 0.08, ph[0][0] + 0.16, 0, 1, ease);
  const endO = 1 - lin(t, ph[ph.length - 1][1] + 0.6, ph[ph.length - 1][1] + 0.9, 0, 1);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: outro ? 1530 : 1450, textAlign: "center", opacity: k0 * endO * out, transform: `translateY(${(1 - k0) * 14}px)` }}>
      {ph.map(([a, , w, key], j) => {
        const on = lin(t, a - 0.05, a + 0.12, 0, 1);
        return <span key={j} style={{ display: "inline-block", margin: "0 9px", fontFamily: FONT_BODY, fontWeight: 800, fontSize: 52, lineHeight: 1.3, color: key ? gold : K.white,
          opacity: 0.35 + 0.65 * on, transform: `translateY(${(1 - on) * 6}px)`, textShadow: "0 2px 4px rgba(0,0,0,0.9), 0 0 18px rgba(0,0,0,0.75)" }}>{w}</span>;
      })}
    </div>
  );
};


// ============ reusable pieces ============
const Divider: React.FC<{ t: number; at: number; o?: number; top?: number }> = ({ t, at, o = 1, top = 560 }) => {
  const k = lin(t, at, at + 0.8, 0, 1, inout);
  return <div style={{ position: "absolute", left: 538, top, width: 4, height: (1420 - top) * k, opacity: Math.min(0.999, o), background: `linear-gradient(180deg, ${K.gold2}, ${K.gold})`, boxShadow: `0 0 24px ${K.gold}` }} />;
};
// premium gold numeral with a light sweep
const NumBadge: React.FC<{ t: number; at: number; n: string; top?: number; size?: number; exit?: number }> = ({ t, at, n, top = 110, size = 150, exit }) => {
  if (t < at - 0.05) return null;
  const k = lin(t, at, at + 0.9, 0, 1, ease), sw = lin(t, at + 0.15, at + 1.5, 0, 1, inout), o = k * (exit !== undefined ? 1 - lin(t, exit, exit + 0.4, 0, 1) : 1);
  const lw = 150 * lin(t, at + 0.2, at + 1.0, 0, 1, ease);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", opacity: o, transform: `scale(${1.25 - 0.25 * k})`, filter: `blur(${(1 - k) * 8}px)` }}>
      <div style={{ position: "absolute", left: 540 - 130 - lw, top: size * 0.62, width: lw, height: 2, background: `linear-gradient(90deg, rgba(212,175,55,0), ${K.gold})` }} />
      <div style={{ position: "absolute", left: 540 + 130, top: size * 0.62, width: lw, height: 2, background: `linear-gradient(90deg, ${K.gold}, rgba(212,175,55,0))` }} />
      <span style={{ fontFamily: "Cinzel", fontWeight: 800, fontSize: size, lineHeight: 1.1, letterSpacing: "0.04em", color: "transparent", WebkitBackgroundClip: "text", backgroundClip: "text",
        backgroundImage: "linear-gradient(100deg, #a07a22 0%, #d4af37 30%, #f2d78a 44%, #fffaf0 50%, #f2d78a 56%, #d4af37 70%, #a07a22 100%)", backgroundSize: "300% 100%",
        backgroundPosition: `${100 - sw * 100}% 0`, filter: "drop-shadow(0 0 24px rgba(212,175,55,0.45))" }}>{n}</span>
    </div>
  );
};
// falling rain streaks inside a box
const Rain: React.FC<{ t: number; x: number; y: number; w: number; h: number; n?: number; o?: number }> = ({ t, x, y, w, h, n = 90, o = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", opacity: o, pointerEvents: "none" }}>
    {Array.from({ length: n }).map((_, i) => {
      const z = 0.3 + rand(i + 11) * 0.7, len = 40 + z * 70, yy = ((rand(i + 3) * (h + len) + t * (900 + 900 * z)) % (h + len)) - len, xx = rand(i) * (w + 80) - 40 - (yy / h) * 30;
      return <div key={i} style={{ position: "absolute", left: xx, top: yy, width: 1.5 + z * 1.5, height: len, borderRadius: 2, transform: "rotate(10deg)", background: `linear-gradient(180deg, rgba(190,215,245,0), rgba(190,215,245,${0.25 + 0.4 * z}))` }} />;
    })}
  </div>
);
// polygon for a road/path with varying width along a centre line [x, y, width]
const road = (pts: number[][]) => {
  const L: string[] = [], R: string[] = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
    L.push(`${(p[0] + nx * p[2] / 2).toFixed(1)},${(p[1] + ny * p[2] / 2).toFixed(1)}`); R.unshift(`${(p[0] - nx * p[2] / 2).toFixed(1)},${(p[1] - ny * p[2] / 2).toFixed(1)}`);
  });
  return [...L, ...R].join(" ");
};
const curve = (p0: number[], p1: number[], p2: number[], p3: number[], w0: number, w1: number, n = 24, upto = 1) => Array.from({ length: n + 1 }).map((_, i) => {
  const s = (i / n) * upto, m = 1 - s;
  return [m * m * m * p0[0] + 3 * m * m * s * p1[0] + 3 * m * s * s * p2[0] + s * s * s * p3[0], m * m * m * p0[1] + 3 * m * m * s * p1[1] + 3 * m * s * s * p2[1] + s * s * s * p3[1], w0 + (w1 - w0) * s];
});
const Clock: React.FC<{ r: number; t: number; spin: number }> = ({ r, t, spin }) => (
  <svg width={r * 2 + 20} height={r * 2 + 20} viewBox={`${-r - 10} ${-r - 10} ${r * 2 + 20} ${r * 2 + 20}`}>
    <circle r={r} fill="#0f1826" stroke="#8aa0bf" strokeWidth={4} /><circle r={r - 10} fill="none" stroke="rgba(138,160,191,0.3)" strokeWidth={1.5} />
    {Array.from({ length: 12 }).map((_, i) => { const a = (i * Math.PI) / 6; return <line key={i} x1={Math.sin(a) * (r - 14)} y1={-Math.cos(a) * (r - 14)} x2={Math.sin(a) * (r - (i % 3 ? 22 : 30))} y2={-Math.cos(a) * (r - (i % 3 ? 22 : 30))} stroke="#cfdcf0" strokeWidth={i % 3 ? 2 : 4} />; })}
    <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke="#e6eef9" strokeWidth={6} strokeLinecap="round" transform={`rotate(${spin * 30})`} />
    <line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke="#e6eef9" strokeWidth={3.5} strokeLinecap="round" transform={`rotate(${spin * 360})`} />
    <circle r={6} fill={K.gold} />
  </svg>
);
const MONTHS = ["JAN", "FEB", "MAC", "APR", "MEI", "JUN", "JUL", "OGO", "SEP", "OKT", "NOV", "DIS"];
const Calendar: React.FC<{ w: number; p: number }> = ({ w, p }) => {
  const i = Math.floor(p), f = p - i, h = w * 1.15;
  const Page: React.FC<{ k: number }> = ({ k }) => (
    <div style={{ position: "absolute", inset: 0, top: w * 0.22, background: "#e9edf3", borderRadius: "0 0 10px 10px", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: w * 0.28, color: "#1b2a40", lineHeight: 1 }}>{MONTHS[k % 12]}</div>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: w * 0.12, color: "#7a8aa3", marginTop: 6 }}>{`TAHUN ${1 + Math.floor(k / 12)}`}</div>
    </div>
  );
  return (
    <div style={{ position: "relative", width: w, height: h, perspective: 600 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: w * 0.24, background: "#9b2f2f", borderRadius: "10px 10px 0 0" }} />
      <Page k={i + 1} />
      <div style={{ position: "absolute", inset: 0, transformOrigin: `50% ${w * 0.22}px`, transform: `rotateX(${f * 100}deg)`, opacity: 1 - Math.max(0, f - 0.8) * 5 }}><Page k={i} /></div>
      {[0.3, 0.7].map((x) => <div key={x} style={{ position: "absolute", left: w * x - 6, top: -10, width: 12, height: 26, borderRadius: 6, background: "#c8cfd9" }} />)}
    </div>
  );
};
const Hourglass: React.FC<{ h: number; flow: number; t: number }> = ({ h, flow, t }) => {
  const top = 1 - flow, bot = flow;
  return (
    <svg width={h * 0.6} height={h} viewBox="0 0 120 200" style={{ overflow: "visible", filter: "drop-shadow(0 0 18px rgba(212,175,55,0.35))" }}>
      <rect x={6} y={4} width={108} height={12} rx={4} fill={K.gold} /><rect x={6} y={184} width={108} height={12} rx={4} fill={K.gold} />
      <rect x={12} y={16} width={6} height={168} fill="#a07a22" /><rect x={102} y={16} width={6} height={168} fill="#a07a22" />
      <path d="M28 18 C28 70 56 86 58 100 C56 114 28 130 28 182 L92 182 C92 130 64 114 62 100 C64 86 92 70 92 18Z" fill="rgba(200,225,255,0.12)" stroke="rgba(230,240,255,0.55)" strokeWidth={2} />
      <clipPath id="hgTop"><path d="M28 18 C28 70 56 86 58 100 L62 100 C64 86 92 70 92 18Z" /></clipPath>
      <clipPath id="hgBot"><path d="M58 100 C56 114 28 130 28 182 L92 182 C92 130 64 114 62 100Z" /></clipPath>
      <rect x={20} y={100 - 76 * top} width={80} height={80} fill="#e7c477" clipPath="url(#hgTop)" />
      <path d={`M24 182 L96 182 L96 ${182 - 56 * bot} Q60 ${170 - 70 * bot} 24 ${182 - 56 * bot}Z`} fill="#e7c477" clipPath="url(#hgBot)" />
      {flow < 0.98 && <line x1={60} y1={100} x2={60} y2={182 - 40 * bot} stroke="#f2d78a" strokeWidth={2} strokeDasharray="3 4" strokeDashoffset={-t * 60} />}
    </svg>
  );
};
const House: React.FC<{ w: number; lit: number; color?: string }> = ({ w, lit, color = "#0d1626" }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 250 200">
    <path d="M10 90 L125 10 L240 90 L240 200 L10 200Z" fill={color} stroke="rgba(140,190,255,0.35)" strokeWidth={3} />
    {[[40, 110], [100, 110], [170, 110], [40, 155], [170, 155]].map(([x, y], i) => <rect key={i} x={x} y={y} width={40} height={30} fill={`rgba(150,200,255,${0.25 + 0.5 * lit})`} />)}
    <rect x={105} y={150} width={40} height={50} fill="#1b2a44" />
  </svg>
);
const Car: React.FC<{ w: number; color?: string }> = ({ w, color = "#0d1626" }) => (
  <svg width={w} height={w * 0.42} viewBox="0 0 240 100">
    <path d="M10 70 L22 46 L70 40 L95 16 L170 16 L200 40 L228 48 L232 72 L10 72Z" fill={color} stroke="rgba(140,190,255,0.45)" strokeWidth={3} />
    <path d="M100 22 L165 22 L188 40 L82 40Z" fill="rgba(150,200,255,0.35)" />
    <circle cx={60} cy={74} r={18} fill="#05080d" stroke="#5a7090" strokeWidth={4} /><circle cx={185} cy={74} r={18} fill="#05080d" stroke="#5a7090" strokeWidth={4} />
  </svg>
);
const Coins: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 100 100">
    {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={36} cy={86 - i * 11} rx={28} ry={9} fill="#7f97b8" stroke="#c7d6ec" strokeWidth={2} />)}
    {[0, 1, 2].map((i) => <ellipse key={i} cx={74} cy={86 - i * 11} rx={22} ry={8} fill="#7f97b8" stroke="#c7d6ec" strokeWidth={2} />)}
  </svg>
);
const MiniPhone: React.FC<{ w: number; t: number }> = ({ w, t }) => (
  <div style={{ position: "relative", width: w, height: w * 1.9, borderRadius: w * 0.14, background: "#0b1322", border: "4px solid #5a7090", boxShadow: "0 0 30px rgba(80,140,220,0.5)" }}>
    {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: "12%", right: "12%", top: `${14 + i * 26}%`, height: "18%", borderRadius: 8, background: `rgba(120,170,230,${0.25 + 0.1 * Math.sin(t * 3 + i)})` }} />)}
  </div>
);
const Icon: React.FC<{ kind: number; s: number }> = ({ kind, s }) => {
  const fg = "#cfe3ff";
  const icons = [
    <path key={0} d="M50 76 C20 56 18 34 32 28 C42 24 48 32 50 36 C52 32 58 24 68 28 C82 34 80 56 50 76Z" fill={fg} />,
    <path key={1} d="M30 48 H40 V76 H30Z M44 76 V46 L54 26 C58 22 64 26 62 32 L58 44 H74 C80 44 82 50 80 54 L74 72 C72 76 68 76 66 76Z" fill={fg} />,
    <path key={2} d="M50 20 L58 40 L80 42 L63 56 L68 78 L50 66 L32 78 L37 56 L20 42 L42 40Z" fill={fg} />,
  ];
  return <svg width={s} height={s} viewBox="0 0 100 100"><circle cx={50} cy={50} r={46} fill="#1f3b63" stroke="rgba(160,200,255,0.6)" strokeWidth={3} />{icons[kind % 3]}</svg>;
};
// low table with a shared meal (steam)
const Meal: React.FC<{ t: number; w: number }> = ({ t, w }) => (
  <div style={{ position: "relative", width: w, height: 120 }}>
    <div style={{ position: "absolute", left: w / 2 - 70, top: 22, width: 140, height: 40, borderRadius: "0 0 70px 70px", background: "#e8dcc4", boxShadow: "0 0 30px rgba(255,214,140,0.5)" }} />
    {[0, 1, 2].map((s) => <div key={s} style={{ position: "absolute", left: w / 2 - 30 + s * 26, top: -30 - ((t * 40 + s * 15) % 46), width: 6, height: 28, borderRadius: 3, background: "rgba(255,255,255,0.35)", filter: "blur(2px)", opacity: 0.8 }} />)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 60, height: 22, borderRadius: 6, background: "#6b4422" }} />
    <div style={{ position: "absolute", left: 30, top: 82, width: 16, height: 38, background: "#4a2f14" }} /><div style={{ position: "absolute", right: 30, top: 82, width: 16, height: 38, background: "#4a2f14" }} />
  </div>
);
const Chandelier: React.FC<{ w: number; t: number }> = ({ w, t }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 200 160" style={{ overflow: "visible", filter: "drop-shadow(0 0 20px rgba(255,220,150,0.6))" }}>
    <line x1={100} y1={0} x2={100} y2={50} stroke="#b89a5a" strokeWidth={3} />
    <path d="M30 80 Q100 130 170 80" stroke="#d4af37" strokeWidth={5} fill="none" /><path d="M55 70 Q100 100 145 70" stroke="#d4af37" strokeWidth={4} fill="none" />
    {[30, 65, 100, 135, 170].map((x, i) => <g key={i}><line x1={x} y1={x === 100 ? 100 : 80} x2={x} y2={x === 100 ? 116 : 96} stroke="#d4af37" strokeWidth={3} /><circle cx={x} cy={x === 100 ? 122 : 102} r={7} fill="#fff1c8" opacity={0.8 + 0.2 * Math.sin(t * 4 + i)} /></g>)}
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${40 + i * 15} 86 l4 14 l-4 6 l-4 -6Z`} fill="rgba(220,235,255,0.7)" />)}
  </svg>
);
const Sofa: React.FC<{ w: number }> = ({ w }) => (
  <svg width={w} height={w * 0.45} viewBox="0 0 300 135">
    <rect x={20} y={10} width={260} height={70} rx={20} fill="#5a3f6a" /><rect x={0} y={50} width={300} height={60} rx={22} fill="#6c4c80" />
    <rect x={0} y={40} width={40} height={70} rx={18} fill="#5a3f6a" /><rect x={260} y={40} width={40} height={70} rx={18} fill="#5a3f6a" />
    <rect x={30} y={110} width={14} height={22} fill="#2a1e14" /><rect x={256} y={110} width={14} height={22} fill="#2a1e14" />
  </svg>
);
const Lamp: React.FC<{ s: number; t: number }> = ({ s, t }) => (
  <svg width={s} height={s * 1.6} viewBox="0 0 60 96" style={{ overflow: "visible" }}>
    <circle cx={30} cy={36} r={40} fill="rgba(255,200,120,0.18)" />
    <path d="M14 20 L46 20 L40 48 L20 48Z" fill="#e9c98f" opacity={0.85 + 0.1 * Math.sin(t * 3)} /><rect x={28} y={48} width={4} height={38} fill="#6b4422" /><rect x={16} y={86} width={28} height={8} rx={3} fill="#6b4422" />
  </svg>
);
const Scale: React.FC<{ w: number; tilt: number; glow: number }> = ({ w, tilt, glow }) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 300 270" style={{ overflow: "visible", filter: `drop-shadow(0 0 ${24 * glow}px rgba(212,175,55,${0.7 * glow}))` }}>
    <rect x={146} y={40} width={8} height={200} fill={K.gold} /><path d="M100 260 Q150 226 200 260Z" fill={K.gold} /><circle cx={150} cy={36} r={12} fill={K.gold2} />
    <g transform={`rotate(${tilt} 150 50)`}>
      <rect x={30} y={47} width={240} height={7} rx={3} fill={K.gold} />
      {[40, 260].map((x, i) => (
        <g key={i} transform={`rotate(${-tilt} ${x} 50)`}>
          <line x1={x} y1={52} x2={x - 30} y2={150} stroke={K.gold2} strokeWidth={2} /><line x1={x} y1={52} x2={x + 30} y2={150} stroke={K.gold2} strokeWidth={2} />
          <path d={`M${x - 42} 150 Q${x} 180 ${x + 42} 150Z`} fill={K.gold} />
        </g>
      ))}
    </g>
  </svg>
);

// hands raised in du'a (user-supplied silhouette), with a soft rim light
const Hands: React.FC<{ w: number; rim: string; glow: number }> = ({ w, rim, glow }) => (
  <Img src={staticFile("img/dua_hands.png")} style={{ width: w, height: w * 1.17, filter: `drop-shadow(0 0 3px rgba(${rim},${0.9 * glow})) drop-shadow(0 0 18px rgba(${rim},${0.5 * glow}))` }} />
);

// ============ S1 HOOK: years of du'a by a rainy window ============
export const S1: React.FC<P> = ({ t }) => {
  const push = lin(t, 0, T.s2 + 0.3, 1.0, 1.12, (x) => x), cal = Math.min(23, t * 4.4 * lin(t, 0, 4.2, 0.6, 1.2));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0b1220, #080C12)" }}>
      <Cam s={push} y={lin(t, 0, T.s2, 0, -30)}>
        {/* window to the rainy night */}
        <div style={{ position: "absolute", left: 210, top: 470, width: 660, height: 820, borderRadius: "330px 330px 10px 10px", overflow: "hidden", background: "linear-gradient(180deg, #0a1526 0%, #12233d 60%, #1a2c46 100%)", boxShadow: "0 0 120px rgba(70,120,200,0.25)" }}>
          {Array.from({ length: 14 }).map((_, i) => <div key={i} style={{ position: "absolute", left: rand(i) * 640, top: 560 + rand(i + 5) * 200, width: 26 + rand(i + 2) * 30, height: 26 + rand(i + 2) * 30, borderRadius: "50%",
            background: i % 3 ? "rgba(255,200,120,0.5)" : "rgba(140,190,255,0.5)", filter: "blur(10px)", opacity: 0.6 + 0.3 * Math.sin(t * 2 + i) }} />)}
          <div style={{ position: "absolute", left: 0, right: 0, top: 690, bottom: 0, background: "linear-gradient(180deg, #0a1220, #05080d)" }} />
          <Rain t={t} x={0} y={0} w={660} h={820} n={110} />
          {Array.from({ length: 12 }).map((_, i) => { const yy = ((rand(i + 40) * 900 + t * (40 + rand(i) * 60)) % 900) - 40; return <div key={i} style={{ position: "absolute", left: rand(i + 20) * 640, top: yy, width: 8, height: 12, borderRadius: "50%", background: "rgba(220,235,255,0.55)", boxShadow: "0 0 6px rgba(200,225,255,0.6)" }} />; })}
        </div>
        <div style={{ position: "absolute", left: 200, top: 460, width: 680, height: 840, borderRadius: "340px 340px 12px 12px", border: "14px solid #070b12", boxSizing: "border-box" }} />
        <div style={{ position: "absolute", left: 533, top: 470, width: 14, height: 820, background: "#070b12" }} />
        <div style={{ position: "absolute", left: 210, top: 900, width: 660, height: 14, background: "#070b12" }} />
        <div style={{ position: "absolute", left: 160, top: 1290, width: 760, height: 30, background: "#0d1420", borderRadius: 4 }} />
        {/* time passing */}
        <div style={{ position: "absolute", left: 40, top: 520, opacity: lin(t, 0.3, 1.0, 0, 1) }}><Clock r={70} t={t} spin={t * 3.2} /></div>
        <div style={{ position: "absolute", left: 900, top: 520, opacity: lin(t, 0.6, 1.3, 0, 1) }}><Calendar w={130} p={cal} /></div>
        {/* hands raised */}
        <div style={{ position: "absolute", left: 540 - 210, top: 950 - lin(t, 0, 2, 0, 30, ease), opacity: lin(t, 0, 0.8, 0, 1) }}><Hands w={420} rim="150,190,240" glow={0.8} /></div>
      </Cam>
      <Cine t={t} at={0.0} exit={T.s2 - 3.4} top={170} size={62} parts={[["DAH BERTAHUN-TAHUN\nBER"], ["DOA", true], ["…"]]} />
      <Cine t={t} at={1.75} top={170} size={56} parts={[["TAPI KENAPA MASIH\n"], ["BELUM DIMAKBULKAN?", true]]} />
    </AbsoluteFill>
  );
};

// ============ S2: JAGA 3 PERKARA INI ============
export const S2: React.FC<P> = ({ t }) => {
  const a = T.s2;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(80% 60% at 50% 45%, #0b5a45 0%, #064E3B 30%, #03241b 70%, #080C12 100%)" }}>
      <Cam s={lin(t, a, T.s3, 1.06, 1.0, inout)}>
        <Lattice t={t} o={1.4} />
        <div style={{ position: "absolute", left: -300, top: 0, width: 300, height: 1920, transform: `translateX(${lin(t, a + 0.3, a + 2.4, 0, 1700, inout)}px) skewX(-18deg)`, background: "linear-gradient(90deg, rgba(255,240,200,0), rgba(255,240,200,0.12), rgba(255,240,200,0))" }} />
        {[0, 1, 2].map((i) => {
          const at = a + 0.5 + i * 0.45, k = sp(t, at, { damping: 15, stiffness: 120 }), pulse = Math.max(0, 1 - Math.abs(t - (T.tiga + i * 0.22)) * 3);
          return (
            <div key={i} style={{ position: "absolute", left: 140 + i * 290 - 100, top: 700, width: 200, height: 200, opacity: Math.min(1, k * 1.5), transform: `scale(${0.6 + 0.4 * k + 0.08 * pulse})` }}>
              <div style={{ position: "absolute", inset: 0, transform: "rotate(45deg)", border: `3px solid ${K.gold}`, boxShadow: `0 0 ${20 + 30 * pulse}px rgba(212,175,55,${0.35 + 0.4 * pulse})`, background: "rgba(3,36,27,0.6)" }} />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Cinzel", fontWeight: 800, fontSize: 76, color: K.gold2, textShadow: "0 0 24px rgba(212,175,55,0.6)" }}>{`0${i + 1}`}</div>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 540 - 66, top: 1010, opacity: lin(t, a + 1.2, a + 2, 0, 1) }}><Hourglass h={220} flow={lin(t, a + 1.2, T.s3 + 0.5, 0.1, 0.75, (x) => x)} t={t} /></div>
      </Cam>
      <Dust t={t} amount={0.7} />
      <Small t={t} at={a + 0.1} top={250} size={34}>DALAM MENUNGGU DOA DIMAKBULKAN</Small>
      <Cine t={t} at={T.jaga - 0.2} top={320} size={80} parts={[["JAGA "], ["3", true], [" PERKARA INI"]]} />
    </AbsoluteFill>
  );
};

// ============ S3: 01 HUSNUZON — fog on the path ============
export const S3: React.FC<P> = ({ t }) => {
  const a = T.s3, rev = lin(t, a + 2.2, T.s4, 0, 1, inout);
  const pts = curve([540, 1940], [560, 1500], [500, 1000], [540, 660], 640, 16);
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <Cam s={1.32 - 0.32 * rev} y={-260 + 260 * rev}>
        <Sky light={0.25 + 0.5 * rev} horizon={34.5} />
        <Sun x={540} y={665} r={48} o={0.3 + 0.7 * rev} />
        <Beams t={t} x={540} y={665} o={0.25 + 0.5 * rev} a0={-175} a1={-5} n={10} len={1300} />
        <Ridge y={690} amp={90} color="#2c2a3c" seed={2} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 662, bottom: 0, background: "linear-gradient(180deg, #2a2733 0%, #121419 30%, #090b10 100%)" }} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <defs><linearGradient id="rd3" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#1a1f2a" /><stop offset="0.7" stopColor="#3a3640" /><stop offset="1" stopColor={mix("#3a3640", "#e8c48a", rev)} /></linearGradient></defs>
          <polygon points={road(pts)} fill="url(#rd3)" />
        </svg>
        {/* dense fog hides the road ahead, thins as the view lifts */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 560, height: 640, opacity: 1 - 0.65 * rev, background: "linear-gradient(180deg, rgba(150,160,178,0) 0%, rgba(150,160,178,0.85) 30%, rgba(150,160,178,0.9) 60%, rgba(150,160,178,0) 100%)", filter: "blur(12px)" }} />
        <Fog t={t} y={900} o={1 - 0.5 * rev} h={420} />
        <div style={{ position: "absolute", left: 540 - 48, top: 1330 - 230 }}><Back h={230} phase={0} /></div>
      </Cam>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,12,18,0.75) 0%, rgba(8,12,18,0.55) 22%, rgba(8,12,18,0) 36%)" }} />
      <Dust t={t} amount={0.3 + 0.7 * rev} />
      <NumBadge t={t} at={a + 0.05} n="01" top={90} size={130} />
      <Cine t={t} at={T.jangan1 - 0.3} exit={T.hanya + 0.1} top={290} size={50} parts={[["JANGAN BERSANGKA BURUK\nTERHADAP "], ["ALLAH", true]]} />
      <Cine t={t} at={T.hanya + 0.45} exit={T.bukan3 + 0.5} top={300} size={48} parts={[["KITA TAK NAMPAK\nKESELURUHAN "], ["PERJALANAN", true]]} />
      <Cine t={t} at={T.bukan3 + 0.9} top={290} size={46} parts={[["TERUSLAH BERSANGKA BAIK"]]} />
      <Cine t={t} at={T.peduli - 0.2} top={370} size={112} parts={[["HUSNUZON", true]]} />
    </AbsoluteFill>
  );
};

// ============ S4: 02 don't make haram halal — the crossroads ============
export const S4: React.FC<P> = ({ t }) => {
  const a = T.s4, go = lin(t, T.menunggu + 0.2, T.s5 + 0.3, 0, 1, inout);
  const trunk = curve([540, 1960], [540, 1700], [540, 1500], [540, 1330], 520, 300, 10);
  const short = curve([520, 1330], [420, 1230], [330, 1150], [250, 1080], 280, 150, 14);
  const long = curve([560, 1330], [760, 1150], [330, 900], [560, 690], 280, 18, 30);
  const along = long[Math.round(go * 18)], wx = along[0], wy = along[1], sc = 0.25 + 0.75 * (1 - go * 0.62);
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <Cam s={lin(t, a, T.s5 + 0.3, 1.0, 1.08)} x={lin(t, a, T.s5 + 0.3, 0, -40)}>
        <Sky light={0.3} horizon={36} />
        <div style={{ position: "absolute", left: 640, top: 600, width: 300, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,200,130,0.4), rgba(255,200,130,0) 70%)" }} />
        <Ridge y={700} amp={110} color="#26243a" seed={4} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 690, bottom: 0, background: "linear-gradient(180deg, #1a1a24, #07090d 60%)" }} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <defs>
            <linearGradient id="sh4" gradientUnits="userSpaceOnUse" x1="530" y1="1340" x2="260" y2="1080"><stop offset="0" stopColor="#2a3d5a" /><stop offset="0.55" stopColor="#7fb2ff" /><stop offset="1" stopColor="#7fb2ff" stopOpacity="0" /></linearGradient>
            <linearGradient id="sh4g" gradientUnits="userSpaceOnUse" x1="530" y1="1340" x2="260" y2="1080"><stop offset="0" stopColor="#9cc8ff" /><stop offset="0.6" stopColor="#9cc8ff" /><stop offset="1" stopColor="#9cc8ff" stopOpacity="0" /></linearGradient>
            <linearGradient id="lg4" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#24242e" /><stop offset="1" stopColor="#c9a46a" /></linearGradient>
            <filter id="gl4"><feGaussianBlur stdDeviation="10" /></filter>
          </defs>
          <polygon points={road(trunk)} fill="#20232c" />
          <polygon points={road(long)} fill="url(#lg4)" />
          <polygon points={road(short)} fill="url(#sh4)" opacity={0.95} />
          <polygon points={road(short)} fill="url(#sh4g)" opacity={0.35 + 0.1 * Math.sin(t * 6)} filter="url(#gl4)" />
        </svg>
        {Array.from({ length: 16 }).map((_, i) => { const p = short[2 + Math.floor(rand(i) * 10)]; return <div key={i} style={{ position: "absolute", left: p[0] + (rand(i + 3) - 0.5) * p[2] * 0.7, top: p[1] - 10 - rand(i + 5) * 30, width: 6, height: 6, borderRadius: 3, background: "#e6f2ff", boxShadow: "0 0 12px #9cc8ff", opacity: 0.3 + 0.7 * Math.abs(Math.sin(t * 4 + i)) }} />; })}
        <div style={{ position: "absolute", left: wx - 46 * sc, top: wy - 230 * sc, transform: `scale(${sc})`, transformOrigin: "0 0" }}><Back h={230} phase={(t - a) * 5 * Math.min(1, go * 8)} /></div>
        <div style={{ position: "absolute", left: 860, top: 1170, opacity: lin(t, T.haram - 0.8, T.haram, 0, 1) }}><Hourglass h={150} flow={lin(t, T.haram - 0.8, T.s5 + 0.4, 0.2, 0.6, (x) => x)} t={t} /></div>
      </Cam>
      <Dust t={t} amount={0.5} />
      <NumBadge t={t} at={a + 0.05} n="02" top={90} size={130} />
      <Cine t={t} at={T.jangan2 - 0.35} exit={T.kita4 - 0.2} top={290} size={50} parts={[["JANGAN MENGHALALKAN\nYANG "], ["HARAM", true]]} />
      <Cine t={t} at={T.kita4 + 0.05} exit={T.haram - 0.45} top={290} size={48} parts={[["JANGAN KORBANKAN "], ["PRINSIP", true]]} />
      <Small t={t} at={T.kita4 + 0.5} exit={T.haram - 0.45} top={370} size={34}>KERANA TERLALU LAMA MENUNGGU</Small>
      <Cine t={t} at={T.haram - 0.15} top={300} size={128} parts={[["SABAR", true]]} />
    </AbsoluteFill>
  );
};

// ============ S5: 03 don't compare rezeki — split screen ============
export const S5: React.FC<P> = ({ t }) => {
  const a = T.s5, dis = lin(t, T.rezeki5 - 0.1, T.rezeki5 + 1.0, 0, 1, inout), merge = lin(t, T.lain - 0.2, T.s6 + 0.3, 0, 1, inout);
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <Cam s={lin(t, a, T.s6 + 0.3, 1.0, 1.05)}>
        {/* left: worldly possessions, cool light */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, overflow: "hidden", background: `linear-gradient(180deg, #0c1626 0%, ${mix("#13233d", "#2a2230", merge)} 60%, #080c12 100%)` }}>
          <div style={{ position: "absolute", left: 40, top: 760 }}><House w={300} lit={0.6} /></div>
          <div style={{ position: "absolute", left: 250, top: 1040 }}><Car w={260} /></div>
          <div style={{ position: "absolute", left: 50, top: 1060 }}><Coins s={150} /></div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 1150, bottom: 0, background: "#070b12" }} />
          <div style={{ position: "absolute", left: 360, top: 620, opacity: 1 - dis, filter: `blur(${dis * 10}px)`, transform: `translateY(${-dis * 40}px)` }}><MiniPhone w={110} t={t} /></div>
          {Array.from({ length: 6 }).map((_, i) => {
            const p = lin(t, T.rezeki5 + rand(i) * 0.4, T.rezeki5 + 1.2 + rand(i) * 0.3, 0, 1, ease), born = sp(t, a + 0.4 + i * 0.25, { damping: 12 });
            return <div key={i} style={{ position: "absolute", left: 60 + rand(i + 2) * 380, top: 560 + rand(i + 4) * 200 - p * 120 + Math.sin(t * 2 + i) * 8, opacity: Math.min(1, born) * (1 - p), transform: `scale(${born * (1 - 0.5 * p)})`, filter: `blur(${p * 6}px)` }}><Icon kind={i} s={70} /></div>;
          })}
          {Array.from({ length: 30 }).map((_, i) => { const p = lin(t, T.rezeki5 + rand(i) * 0.6, T.rezeki5 + 1.6 + rand(i) * 0.4, 0, 1, ease); if (p <= 0 || p >= 1) return null;
            return <div key={i} style={{ position: "absolute", left: 80 + rand(i + 9) * 380, top: 600 + rand(i + 3) * 300 - p * 220, width: 5, height: 5, borderRadius: 3, background: K.gold2, opacity: 1 - p, boxShadow: `0 0 8px ${K.gold}` }} />; })}
        </div>
        {/* right: everyday blessings, warm light */}
        <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, overflow: "hidden", background: "linear-gradient(180deg, #2a1d14 0%, #3a2a1c 60%, #0c0a08 100%)" }}>
          <div style={{ position: "absolute", left: 170, top: 560, width: 200, height: 270, borderRadius: "100px 100px 6px 6px", background: "#ffd99a", boxShadow: "0 0 140px #ffcf80", opacity: 0.85 }} />
          <Beams t={t} x={270} y={680} o={0.6} a0={60} a1={120} n={6} len={1000} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 1150, bottom: 0, background: "#1e150e" }} />
          <div style={{ position: "absolute", left: 90, top: 1150 - 250 }}><Person h={250} /></div>
          <div style={{ position: "absolute", left: 330, top: 1150 - 235 }}><Person h={235} /></div>
          <div style={{ position: "absolute", left: 230, top: 1150 - 150 }}><Person h={150} /></div>
          <div style={{ position: "absolute", left: 70, top: 1030 }}><Meal t={t} w={400} /></div>
          <div style={{ position: "absolute", left: 420, top: 1190, transform: "rotate(-8deg)" }}><Tasbih r={34} t={t} /></div>
        </div>
        <Divider t={t} at={a + 0.1} o={1 - merge} />
        <AbsoluteFill style={{ background: "radial-gradient(60% 40% at 50% 55%, rgba(255,210,140,0.25), rgba(0,0,0,0) 70%)", opacity: merge }} />
      </Cam>
      <Dust t={t} amount={0.3 + 0.6 * merge} />
      <NumBadge t={t} at={a + 0.05} n="03" top={90} size={130} />
      <Cine t={t} at={T.jangan3 - 0.3} exit={T.rezeki5 + 0.1} top={290} size={52} parts={[["JANGAN BANDINGKAN\n"], ["REZEKI", true]]} />
      <Cine t={t} at={T.rezeki5 + 0.4} top={290} size={44} parts={[["REZEKI BUKAN SEKADAR HARTA"]]} />
      <Cine t={t} at={T.lain - 0.25} top={360} size={48} parts={[["BELAJAR UNTUK "], ["BERSYUKUR", true]]} />
    </AbsoluteFill>
  );
};

// ============ S6: Surah Taha 20:131 reference ============
export const S6: React.FC<P> = ({ t }) => {
  const a = T.s6, card = lin(t, T.surah - 0.3, T.surah + 0.6, 0, 1, ease), cardOut = lin(t, T.rezeki6 - 0.7, T.rezeki6 - 0.2, 0, 1), msg = T.rezeki6 - 0.2;
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <Cam s={lin(t, a, T.s7 + 0.3, 1.08, 1.0, inout)}>
        <AbsoluteFill style={{ background: "radial-gradient(70% 50% at 50% 60%, #3a2a1c 0%, #1a130d 55%, #080C12 100%)" }} />
        <Lattice t={t} o={1.1} />
        <div style={{ position: "absolute", left: 340, top: 520, width: 400, height: 520, borderRadius: "200px 200px 10px 10px", background: "linear-gradient(180deg, #ffe7b8, #d9a860)", opacity: 0.3, boxShadow: "0 0 160px rgba(255,207,128,0.6)" }} />
        <Beams t={t} x={540} y={560} o={0.55} a0={65} a1={115} n={7} len={1300} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1200, bottom: 0, background: "linear-gradient(180deg, #2a1e14, #0c0906)" }} />
        <div style={{ position: "absolute", left: 540 - 220, top: 880, filter: "drop-shadow(0 0 40px rgba(255,214,140,0.45))" }}><Mushaf w={440} /></div>
      </Cam>
      <Dust t={t} amount={0.8} />
      {/* reference card */}
      <div style={{ position: "absolute", left: 140, right: 140, top: 190, height: 300, opacity: card * (1 - cardOut), transform: `translateY(${(1 - card) * 30}px) scale(${0.96 + 0.04 * card})`,
        border: `2px solid ${K.gold}`, borderRadius: 18, background: "linear-gradient(180deg, rgba(6,78,59,0.75), rgba(3,36,27,0.85))", boxShadow: "0 0 60px rgba(212,175,55,0.25)", textAlign: "center" }}>
        <div style={{ position: "absolute", inset: 12, border: "1px solid rgba(212,175,55,0.5)", borderRadius: 12 }} />
        <div style={{ marginTop: 52, fontFamily: "Cinzel", fontWeight: 800, fontSize: 66, letterSpacing: "0.08em", color: K.gold2, textShadow: "0 0 24px rgba(212,175,55,0.5)" }}>SURAH TAHA</div>
        <div style={{ marginTop: 6, fontFamily: "Cinzel", fontWeight: 700, fontSize: 46, letterSpacing: "0.12em", color: K.cream, opacity: lin(t, T.ayat - 0.2, T.ayat + 0.4, 0, 1) }}>AYAT 131</div>
        <div style={{ marginTop: 10, fontFamily: "Cinzel", fontWeight: 600, fontSize: 28, letterSpacing: "0.1em", color: "rgba(255,248,231,0.75)", opacity: lin(t, T.n131, T.n131 + 0.6, 0, 1) }}>Surah Taha, 20:131</div>
      </div>
      {/* key message (summary of meaning) */}
      <div style={{ position: "absolute", left: 40, right: 40, top: 200, textAlign: "center", opacity: lin(t, msg, msg + 0.6, 0, 1), transform: `translateY(${(1 - lin(t, msg, msg + 0.8, 0, 1, ease)) * 24}px)` }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 62, lineHeight: 1.15, color: K.white, textShadow: "0 6px 30px rgba(0,0,0,0.6)" }}>REZEKI DARIPADA <span style={{ color: K.gold2 }}>ALLAH</span></div>
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 290, textAlign: "center", opacity: lin(t, T.baik - 0.6, T.baik, 0, 1), transform: `scale(${0.94 + 0.06 * lin(t, T.baik - 0.6, T.baik + 0.3, 0, 1, ease)})` }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 60, lineHeight: 1.15, color: K.gold2, textShadow: "0 0 30px rgba(212,175,55,0.5)" }}>LEBIH BAIK DAN LEBIH KEKAL</div>
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 400, textAlign: "center", opacity: lin(t, msg + 0.3, msg + 0.9, 0, 1), fontFamily: "Cinzel", fontWeight: 600, fontSize: 28, letterSpacing: "0.08em", color: "rgba(255,248,231,0.8)" }}>
        Ringkasan maksud · Surah Taha, 20:131
      </div>
    </AbsoluteFill>
  );
};

// ============ S7: hardship & wealth are both tests ============
export const S7: React.FC<P> = ({ t }) => {
  const a = T.s7, lf = lin(t, T.kekurangan - 0.3, T.kekurangan + 0.3, 0, 1) * (1 - lin(t, T.kekayaan - 0.5, T.kekayaan, 0, 1)), rf = lin(t, T.kekayaan - 0.5, T.kekayaan, 0, 1);
  const merge = lin(t, T.ujian2 - 0.6, T.ujian2 + 0.4, 0, 1, inout), tilt = (lf - rf) * 8 * (1 - merge) + Math.sin(t * 2) * 1.5 * (1 - merge);
  const dimL = 0.55 + 0.45 * Math.max(lf, 1 - rf), dimR = 0.55 + 0.45 * Math.max(rf, 1 - lf);
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <Cam s={lin(t, a, T.s8 + 0.3, 1.04, 1.0, inout)}>
        <div style={{ position: "absolute", inset: 0, opacity: Math.min(0.999, 1 - 0.75 * merge) }}>
          {/* modest home */}
          <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, overflow: "hidden", background: "linear-gradient(180deg, #1d2430 0%, #2a2a30 60%, #0a0b0e 100%)", filter: `brightness(${dimL})`, transform: `translate3d(${-merge * 120}px, 0, 0)`, willChange: "transform" }}>
            <div style={{ position: "absolute", left: 190, top: 640, width: 160, height: 180, background: "#5a7090", border: "8px solid #1a1f28", opacity: 0.8 }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: 1150, bottom: 0, background: "#16161a" }} />
            <div style={{ position: "absolute", left: 130, top: 1110, width: 280, height: 40, background: "#5a4a38", borderRadius: 6 }} />
            <div style={{ position: "absolute", left: 60, top: 1150 - 96 }}><Lamp s={50} t={t} /></div>
            <div style={{ position: "absolute", left: 230, top: 1150 - 250 }}><Person h={250} /></div>
          </div>
          {/* comfortable home */}
          <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, overflow: "hidden", background: "linear-gradient(180deg, #2c2238 0%, #3c2c44 60%, #0c0a0e 100%)", filter: `brightness(${dimR})`, transform: `translate3d(${merge * 120}px, 0, 0)`, willChange: "transform" }}>
            <div style={{ position: "absolute", left: 60, top: 560, width: 420, height: 380, background: "linear-gradient(180deg, #13203a, #2a3c5a)", border: "8px solid #1a1422" }}>
              {Array.from({ length: 18 }).map((_, i) => <div key={i} style={{ position: "absolute", left: rand(i) * 400, top: 200 + rand(i + 3) * 160, width: 6, height: 10, background: "rgba(255,210,140,0.7)" }} />)}
            </div>
            <div style={{ position: "absolute", left: 170, top: 380 }}><Chandelier w={200} t={t} /></div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 1150, bottom: 0, background: "#1c1620" }} />
            <div style={{ position: "absolute", left: 90, top: 1150 - 160 }}><Sofa w={360} /></div>
            <div style={{ position: "absolute", left: 250, top: 1150 - 250 }}><Person h={250} /></div>
          </div>
          <Divider t={t} at={a} o={1 - merge} />
        </div>
        <AbsoluteFill style={{ background: "radial-gradient(55% 40% at 50% 52%, rgba(212,175,55,0.22), rgba(0,0,0,0) 70%)", opacity: 0.4 + 0.6 * merge }} />
        <div style={{ position: "absolute", left: 540 - 170, top: 740 + (1 - merge) * 60, opacity: 0.35 + 0.65 * merge, transform: `scale(${0.85 + 0.15 * merge})`, transformOrigin: "50% 100%" }}><Scale w={340} tilt={tilt} glow={0.4 + 0.6 * merge} /></div>
      </Cam>
      <Dust t={t} amount={0.3 + 0.7 * merge} />
      <Cine t={t} at={T.kekurangan - 0.35} exit={T.kekayaan - 0.55} top={250} size={54} parts={[["KEKURANGAN\nITU "], ["UJIAN", true]]} />
      <Cine t={t} at={T.kekayaan - 0.3} exit={T.ujian2 - 0.5} top={250} size={54} parts={[["KEKAYAAN\nJUGA "], ["UJIAN", true]]} />
      <Cine t={t} at={T.ujian2 - 0.2} top={270} size={64} parts={[["KEDUA-DUANYA\n"], ["UJIAN", true]]} />
    </AbsoluteFill>
  );
};

// ============ S8 CLIMAX: keep praying, keep striving, keep trusting — sunrise ============
export const S8: React.FC<P> = ({ t }) => {
  const a = T.s8, l = lin(t, a, T.sabar + 0.5, 0.15, 1, inout), hands = lin(t, a, a + 0.6, 0, 1) * (1 - lin(t, T.teruskan2 + 0.1, T.teruskan2 + 0.7, 0, 1));
  const walk = lin(t, T.teruskan2, T.outro, 0, 1, (x) => x), path = curve([540, 1960], [560, 1600], [500, 1200], [540, 1015], 560, 20, 30);
  const p = path[Math.round(9 + walk * 16)], sc = 0.8 - walk * 0.45;
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <Cam s={lin(t, a, T.outro + 0.4, 1.18, 1.0, inout)} y={lin(t, a, T.outro + 0.4, -60, 0, inout)}>
        <Sky light={l} horizon={53} />
        <Sun x={540} y={lin(t, a, T.outro, 1100, 960, inout)} r={80} o={0.2 + 0.8 * l} />
        <Beams t={t} x={540} y={980} o={0.15 + 0.75 * l} a0={-175} a1={-5} n={12} len={1600} />
        <Ridge y={1010} amp={180} color={mix("#1b2030", "#6f5f78", l)} seed={5} o={0.8} />
        <div style={{ position: "absolute", left: 540 - 110, top: 1018 - 150 }}><Mosque w={220} color="#0e1018" /></div>
        <Ridge y={1030} amp={80} color={mix("#141821", "#4a4258", l)} seed={9} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1015, bottom: 0, background: `linear-gradient(180deg, ${mix("#141821", "#2a2430", l)}, #08090d)` }} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><polygon points={road(path)} fill={mix("#1c2030", "#5a4a3a", l)} /></svg>
        {Array.from({ length: 8 }).map((_, i) => { const q = path[Math.round(9 + (i / 8) * 16)]; const lit = Math.max(0, Math.min(1, (walk * 8 - i) * 0.8)) * (i / 8 < walk ? 1 : 0);
          return <div key={i} style={{ position: "absolute", left: q[0] - 14 + (i % 2 ? 16 : -16) * (1 - i / 16), top: q[1] - 30, transform: `scale(${1 - (i / 8) * 0.55})`, opacity: lit }}><Footprint s={60} lit={lit} left={i % 2 === 0} /></div>; })}
        <div style={{ position: "absolute", left: p[0] - 50 * sc, top: p[1] - 250 * sc, transform: `scale(${sc})`, transformOrigin: "0 0", opacity: lin(t, T.teruskan2 - 0.2, T.teruskan2 + 0.3, 0, 1) }}><Back h={250} phase={(t - a) * 5} /></div>
      </Cam>
      <div style={{ position: "absolute", left: 540 - 210, top: 900, opacity: hands, transform: `translateY(${(1 - hands) * 40}px)` }}><Hands w={420} rim="255,214,140" glow={1} /></div>
      <Dust t={t} amount={0.4 + 0.6 * l} />
      <Cine t={t} at={a + 0.0} exit={T.teruskan2 - 0.2} top={230} size={64} parts={[["TERUSKAN "], ["BERDOA", true]]} />
      <Cine t={t} at={T.teruskan2 - 0.1} exit={T.jangan8 - 0.1} top={230} size={64} parts={[["TERUSKAN "], ["BERUSAHA", true]]} />
      <Cine t={t} at={T.jangan8 + 0.2} exit={T.sabar - 0.6} top={220} size={56} parts={[["TERUS PERCAYA\nKEPADA "], ["ALLAH", true]]} />
      <Cine t={t} at={T.sabar - 0.3} top={260} size={84} parts={[["SABAR & TAWAKKUL", true]]} />
    </AbsoluteFill>
  );
};

// ============ AMINA SIGNATURE OUTRO ============
export const Outro: React.FC<P> = ({ t }) => {
  const o = T.outro;
  const am = sp(t, T.nak + 0.1, { damping: 16, stiffness: 110 }), no = sp(t, T.nak + 0.45, { damping: 8, stiffness: 150, mass: 0.9 });
  const lg = sp(t, T.jom - 0.05, { damping: 13, stiffness: 120 }), shine = lin(t, T.chime - 0.1, T.chime + 0.9, 0, 1);
  const h1 = sp(t, T.nak, { damping: 18 }), cta = sp(t, T.jom + 0.15, { damping: 12 }), tag = lin(t, T.jom + 0.5, T.jom + 1.1, 0, 1), b = (i: number) => sp(t, T.amina - 0.2 + i * 0.15, { damping: 12 });
  const bob = Math.sin(t * 2.4) * 8, bob2 = Math.sin(t * 2 + 1) * 6;
  return (
    <AbsoluteFill>
      <Background t={t} warm={0.5} pattern={0.8} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(196,154,245,0) 55%, rgba(196,154,245,0.35) 100%)" }} />
      <div style={{ position: "absolute", left: 540 - 480, top: 520 - 480, width: 960, height: 960, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,211,78,0.3) 0%, rgba(255,211,78,0) 62%)", opacity: lg }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", opacity: Math.min(1, h1 * 1.5), transform: `translateY(${(1 - h1) * 30}px)` }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 66, lineHeight: 1.1, color: C.white, textShadow: "0 6px 24px rgba(20,5,40,0.6)" }}>KUKUHKAN <span style={{ color: C.gold }}>ASAS</span></div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 66, lineHeight: 1.1, color: C.gold, textShadow: "0 0 30px rgba(255,211,78,0.45)" }}>ILMU AGAMA</div>
      </div>
      <LogoGlow width={400} sweep={shine > 0 && shine < 1 ? shine : -1} style={{ left: 540 - 250, top: 300, opacity: Math.min(1, lg * 1.5), transform: `scale(${0.3 + 0.7 * lg})` }} />
      <Img src={staticFile("img/amina_model.png")} style={{ position: "absolute", left: -10, top: 760, height: 600, maskImage: "linear-gradient(to bottom, #000 74%, transparent 98%)", WebkitMaskImage: "linear-gradient(to bottom, #000 74%, transparent 98%)",
        transform: `translateX(${(1 - am) * -480}px) translateY(${bob2}px)`, opacity: Math.min(1, am * 2), filter: "drop-shadow(0 20px 36px rgba(10,2,30,0.55))" }} />
      <Img src={staticFile("img/noori_model.png")} style={{ position: "absolute", left: 790, top: 880, height: 330, transform: `translateX(${(1 - Math.min(1, no)) * 420}px) translateY(${bob - Math.abs(Math.sin(no * Math.PI)) * 50}px) scale(${0.85 + 0.15 * no})`,
        opacity: Math.min(1, no * 2), filter: "drop-shadow(0 20px 36px rgba(10,2,30,0.5))" }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 860, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        <Img src={staticFile("img/badge_gplay.png")} style={{ height: 92, opacity: Math.min(1, b(0) * 2), transform: `scale(${0.5 + 0.5 * b(0)})` }} />
        <Img src={staticFile("img/badge_appstore.svg")} style={{ height: 92, opacity: Math.min(1, b(1) * 2), transform: `scale(${0.5 + 0.5 * b(1)})` }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1230, textAlign: "center" }}>
        <span style={{ display: "inline-block", padding: "20px 52px", borderRadius: 999, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 50, color: C.deep, background: `linear-gradient(90deg, ${C.gold}, #ffe48f)`,
          boxShadow: "0 16px 46px rgba(255,211,78,0.35)", opacity: Math.min(1, cta * 2), transform: `scale(${0.5 + 0.5 * cta})` }}>JOM MUAT TURUN AMINA</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1372, textAlign: "center", opacity: tag, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 36, color: "#f3eaff", textShadow: "0 4px 16px rgba(20,5,40,0.7)" }}>
        Satu Aplikasi Islam Untuk Seisi Keluarga
      </div>
      {[[250, 380, 46], [830, 360, 60], [860, 760, 34], [210, 720, 30]].map(([x, y, s], i) => (
        <Sparkle key={i} x={x} y={y} size={s} rot={t * 40 + i * 30} opacity={Math.min(1, lg) * (0.6 + 0.4 * Math.sin(t * 3 + i))} scale={1 + 0.4 * Math.max(0, 1 - Math.abs(t - T.chime) * 1.5)} />
      ))}
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #fff3d6, #d4af37 60%, #6a4a10)", opacity: 1 - lin(t, o, o + 0.7, 0, 1, ease), pointerEvents: "none" }} />
      <AbsoluteFill style={{ background: "#000", opacity: lin(t, T.END - 0.6, T.END, 0, 1) }} />
    </AbsoluteFill>
  );
};
