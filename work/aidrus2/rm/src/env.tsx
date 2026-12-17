// Flat-vector environment kit (original artwork): skies, city, rain, trees, benches, lamps, flowers, buildings, river, island.
import React from "react";
import { AbsoluteFill } from "remotion";
import { lin, rand } from "./brand";
import { ease, mix } from "./kit";

// oversized so camera moves never expose an edge; stops are in % of the 1920 frame
export const Grad: React.FC<{ stops: [string, number][] }> = ({ stops }) => (
  <div style={{ position: "absolute", left: -1000, top: -1000, width: 3080, height: 3920,
    background: `linear-gradient(180deg, ${stops.map(([c, p]) => `${c} ${((1000 + p * 19.2) / 39.2).toFixed(2)}%`).join(", ")})` }} />
);
export const Stars: React.FC<{ t: number; n?: number; h?: number; o?: number }> = ({ t, n = 60, h = 900, o = 1 }) => (
  <>{Array.from({ length: n }).map((_, i) => {
    const s = 1.5 + rand(i + 4) * 3;
    return <div key={i} style={{ position: "absolute", left: rand(i) * 1080, top: rand(i + 40) * h, width: s, height: s, borderRadius: "50%", background: "#fff",
      opacity: o * (0.3 + 0.6 * Math.abs(Math.sin(t * (0.6 + rand(i + 9)) + i))) }} />;
  })}</>
);
// crescent: moon disc masked by an offset dark disc of the sky colour
export const Crescent: React.FC<{ x: number; y: number; r: number; sky: string; o?: number }> = ({ x, y, r, sky, o = 1 }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, opacity: o }}>
    <div style={{ position: "absolute", inset: -r * 1.8, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,246,214,0.22) 0%, rgba(255,246,214,0) 60%)" }} />
    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#fff3cf", boxShadow: `0 0 ${r * 0.8}px rgba(255,240,200,0.7)` }} />
    <div style={{ position: "absolute", left: r * 0.5, top: -r * 0.25, width: r * 2, height: r * 2, borderRadius: "50%", background: sky }} />
  </div>
);
export const Cloud: React.FC<{ x: number; y: number; w: number; color: string; o?: number }> = ({ x, y, w, color, o = 1 }) => (
  <svg width={w} height={w * 0.42} viewBox="0 0 200 84" style={{ position: "absolute", left: x, top: y, opacity: o, overflow: "visible" }}>
    <path d="M20 80 C0 80 0 54 22 52 C20 30 48 22 62 36 C70 10 112 4 124 32 C140 18 170 26 168 50 C196 48 200 80 176 80Z" fill={color} />
  </svg>
);
export const Rain: React.FC<{ t: number; n?: number; o?: number; x?: number; y?: number; w?: number; h?: number; slant?: number }> = ({ t, n = 120, o = 1, x = -60, y = 0, w = 1200, h = 1920, slant = 10 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", opacity: o, pointerEvents: "none" }}>
    {Array.from({ length: n }).map((_, i) => {
      const z = 0.3 + rand(i + 11) * 0.7, len = 36 + z * 60, yy = ((rand(i + 3) * (h + len) + t * (1000 + 900 * z)) % (h + len)) - len, xx = rand(i) * (w + 120) - 60 - (yy / h) * slant * 6;
      return <div key={i} style={{ position: "absolute", left: xx, top: yy, width: 1.5 + z * 1.6, height: len, borderRadius: 2, transform: `rotate(${slant}deg)`,
        background: `linear-gradient(180deg, rgba(200,222,250,0), rgba(200,222,250,${0.22 + 0.4 * z}))` }} />;
    })}
  </div>
);
// skyline band of flat buildings with lit windows
export const City: React.FC<{ base: number; color: string; win: string; seed?: number; scale?: number; o?: number; lit?: number }> = ({ base, color, win, seed = 1, scale = 1, o = 1, lit = 0.45 }) => {
  const out: React.ReactElement[] = [];
  let x = -40, i = 0;
  while (x < 1120) {
    const w = (70 + rand(seed * 31 + i) * 90) * scale, h = (180 + rand(seed * 17 + i) * 380) * scale;
    const cols = Math.max(2, Math.floor(w / (22 * scale))), rows = Math.floor(h / (34 * scale));
    out.push(<rect key={`b${i}`} x={x} y={base - h} width={w} height={h} fill={color} />);
    for (let r = 0; r < rows - 1; r++) for (let c = 0; c < cols - 1; c++) {
      if (rand(seed * 7 + i * 13 + r * 5 + c) > lit) continue;
      out.push(<rect key={`w${i}-${r}-${c}`} x={x + 10 * scale + c * (w - 14 * scale) / (cols - 1)} y={base - h + 16 * scale + r * 34 * scale} width={8 * scale} height={12 * scale} fill={win} opacity={0.5 + 0.5 * rand(i + r + c)} />);
    }
    x += w + 4; i++;
  }
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: o }}>{out}</svg>;
};
export const Ground: React.FC<{ y: number; color: string; top?: string; h?: number }> = ({ y, color, top, h = 1920 }) => (
  <div style={{ position: "absolute", left: -1000, width: 3080, top: y, height: h, background: top ? `linear-gradient(180deg, ${top} 0px, ${color} 40px)` : color }} />
);
// rounded flat tree
export const Tree: React.FC<{ x: number; y: number; s: number; c1: string; c2: string; sway?: number }> = ({ x, y, s, c1, c2, sway = 0 }) => (
  <svg width={160 * s} height={240 * s} viewBox="-80 -240 160 240" style={{ position: "absolute", left: x - 80 * s, top: y - 240 * s, overflow: "visible" }}>
    <path d="M-7 0 L-5 -110 L5 -110 L7 0Z" fill="#3b2a26" />
    <g transform={`rotate(${sway} 0 -100)`}>
      <circle cx={0} cy={-150} r={62} fill={c1} /><circle cx={-38} cy={-118} r={42} fill={c1} /><circle cx={40} cy={-116} r={44} fill={c1} />
      <circle cx={16} cy={-170} r={34} fill={c2} /><circle cx={42} cy={-128} r={24} fill={c2} />
    </g>
  </svg>
);
export const Pine: React.FC<{ x: number; y: number; s: number; c: string }> = ({ x, y, s, c }) => (
  <svg width={100 * s} height={220 * s} viewBox="-50 -220 100 220" style={{ position: "absolute", left: x - 50 * s, top: y - 220 * s }}>
    <rect x={-5} y={-30} width={10} height={30} fill="#2e2320" /><path d="M0 -220 L40 -90 L22 -90 L50 -30 L-50 -30 L-22 -90 L-40 -90Z" fill={c} />
  </svg>
);
export const Bench: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#7a4a2e" }) => (
  <svg width={260 * s} height={120 * s} viewBox="-130 -120 260 120" style={{ position: "absolute", left: x - 130 * s, top: y - 120 * s, overflow: "visible" }}>
    <rect x={-120} y={-118} width={240} height={14} rx={4} fill={c} /><rect x={-120} y={-96} width={240} height={14} rx={4} fill={c} />
    <rect x={-124} y={-64} width={248} height={14} rx={4} fill={mix(c, "#000000", 0.1)} />
    <rect x={-112} y={-52} width={10} height={52} fill="#2c2c34" /><rect x={102} y={-52} width={10} height={52} fill="#2c2c34" />
    <rect x={-104} y={-110} width={8} height={50} fill="#2c2c34" /><rect x={96} y={-110} width={8} height={50} fill="#2c2c34" />
  </svg>
);
export const Lamp: React.FC<{ x: number; y: number; h: number; on?: number; t?: number }> = ({ x, y, h, on = 1, t = 0 }) => (
  <>
    <div style={{ position: "absolute", left: x - 230, top: y - h + 10, width: 460, height: h + 40, opacity: on * (0.55 + 0.04 * Math.sin(t * 7)),
      background: "radial-gradient(50% 30% at 50% 0%, rgba(255,214,140,0.55) 0%, rgba(255,214,140,0) 100%)", clipPath: "polygon(46% 0, 54% 0, 100% 100%, 0 100%)" }} />
    <div style={{ position: "absolute", left: x - 5, top: y - h, width: 10, height: h, background: "#2b2d3a" }} />
    <div style={{ position: "absolute", left: x - 22, top: y - h - 30, width: 44, height: 34, borderRadius: "10px 10px 4px 4px", background: "#2b2d3a" }} />
    <div style={{ position: "absolute", left: x - 14, top: y - h - 2, width: 28, height: 14, borderRadius: 7, background: mix("#555", "#ffe7b0", on), boxShadow: `0 0 ${40 * on}px rgba(255,220,150,${on})` }} />
  </>
);
export const Flower: React.FC<{ x: number; y: number; s: number; c: string; k: number }> = ({ x, y, s, c, k }) => {
  if (k <= 0) return null;
  const kk = Math.min(1, k);
  return (
    <svg width={40 * s} height={60 * s} viewBox="-20 -50 40 60" style={{ position: "absolute", left: x - 20 * s, top: y - 50 * s, overflow: "visible" }}>
      <path d={`M0 10 L0 ${10 - 40 * kk}`} stroke="#3f8f4e" strokeWidth={3} />
      <g transform={`translate(0 ${10 - 40 * kk}) scale(${kk})`}>
        {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-8} rx={6} ry={9} fill={c} transform={`rotate(${a})`} />)}
        <circle r={5} fill="#ffe27a" />
      </g>
    </svg>
  );
};
export const FlowerBed: React.FC<{ t: number; at: number; x0: number; x1: number; y: number; n?: number; seed?: number; dur?: number }> = ({ t, at, x0, x1, y, n = 40, seed = 1, dur = 1.6 }) => {
  const cols = ["#ff9ab3", "#ffd166", "#c7a2ff", "#ffffff", "#ff8a65", "#8fd3ff"];
  return <>{Array.from({ length: n }).map((_, i) => {
    const r = rand(seed * 19 + i), x = x0 + (x1 - x0) * rand(seed * 7 + i), yy = y + rand(seed + i * 3) * 50, d = Math.abs(x - (x0 + x1) / 2) / ((x1 - x0) / 2);
    return <Flower key={i} x={x} y={yy} s={0.8 + r * 0.7} c={cols[i % cols.length]} k={lin(t, at + d * dur * 0.6, at + d * dur * 0.6 + 0.6, 0, 1, ease)} />;
  })}</>;
};
// god-ray spotlight from above
export const Spot: React.FC<{ x: number; y0: number; y1: number; w0: number; w1: number; o: number; color?: string }> = ({ x, y0, y1, w0, w1, o, color = "255,244,214" }) => (
  <>
    <div style={{ position: "absolute", left: x - w1 / 2, top: y0, width: w1, height: y1 - y0, opacity: o, mixBlendMode: "screen",
      clipPath: `polygon(${50 - (w0 / w1) * 50}% 0, ${50 + (w0 / w1) * 50}% 0, 100% 100%, 0 100%)`, background: `linear-gradient(180deg, rgba(${color},0.55) 0%, rgba(${color},0.25) 70%, rgba(${color},0.08) 100%)` }} />
    <div style={{ position: "absolute", left: x - w1 * 0.7, top: y1 - 60, width: w1 * 1.4, height: 120, borderRadius: "50%", opacity: o, background: `radial-gradient(50% 50% at 50% 50%, rgba(${color},0.55) 0%, rgba(${color},0) 100%)` }} />
  </>
);
export const Glow: React.FC<{ x: number; y: number; r: number; color?: string; o?: number }> = ({ x, y, r, color = "255,214,140", o = 1 }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", opacity: o, background: `radial-gradient(circle, rgba(${color},0.6) 0%, rgba(${color},0.18) 40%, rgba(${color},0) 70%)` }} />
);
// soft circular icon badge with a glow
export const Orb: React.FC<{ x: number; y: number; r: number; k: number; color: string; children: React.ReactNode; label?: string }> = ({ x, y, r, k, color, children, label }) => {
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, opacity: Math.min(0.999, k * 1.4), transform: `scale(${0.5 + 0.5 * Math.min(1.08, k)})` }}>
      <div style={{ position: "absolute", inset: -r * 0.5, borderRadius: "50%", background: `radial-gradient(circle, ${color}66 0%, ${color}00 70%)` }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "rgba(14,22,38,0.72)", border: `4px solid ${color}`, boxShadow: `0 0 30px ${color}88`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width={r * 1.2} height={r * 1.2} viewBox="-50 -50 100 100">{children}</svg>
      </div>
      {label && <div style={{ position: "absolute", left: -100, right: -100, top: r * 2 + 14, textAlign: "center", fontFamily: "Jakarta", fontWeight: 800, fontSize: 30, letterSpacing: "0.08em", color }}>{label}</div>}
    </div>
  );
};
// icon glyphs (viewBox -50..50)
export const I = {
  wallet: <g fill="none" stroke="currentColor" strokeWidth={7} strokeLinejoin="round"><rect x={-38} y={-24} width={76} height={54} rx={8} /><path d="M-30 -24 L18 -40 L24 -24" /><rect x={10} y={-4} width={28} height={16} rx={4} /></g>,
  health: <g fill="none" stroke="currentColor" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"><path d="M0 34 C-50 4 -40 -38 -14 -34 C-6 -33 -2 -28 0 -24 C2 -28 6 -33 14 -34 C40 -38 50 4 0 34Z" /><path d="M-34 0 L-14 0 L-6 -14 L4 14 L12 0 L34 0" /></g>,
  family: <g fill="currentColor"><circle cx={-22} cy={-22} r={10} /><circle cx={22} cy={-22} r={10} /><circle cx={0} cy={0} r={8} /><path d="M-36 34 C-36 4 -8 4 -8 34Z" /><path d="M8 34 C8 4 36 4 36 34Z" /><path d="M-10 34 C-10 14 10 14 10 34Z" /></g>,
  peace: <g fill="none" stroke="currentColor" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"><path d="M-36 4 L0 -28 L36 4" /><path d="M-26 -4 L-26 34 L26 34 L26 -4" /><path d="M-8 34 L-8 14 L8 14 L8 34" /></g>,
  heart: <g><path d="M0 34 C-50 4 -40 -38 -14 -34 C-6 -33 -2 -28 0 -24 C2 -28 6 -33 14 -34 C40 -38 50 4 0 34Z" fill="currentColor" /><path d="M-14 -2 L-4 10 L16 -14" fill="none" stroke="#0e1626" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></g>,
};
// flat building cross-section; rooms rendered by caller via render(i, x, y, w, h)
export const Cutaway: React.FC<{ x: number; y: number; cols: number; rows: number; cw: number; ch: number; wall: string; room: (i: number, w: number, h: number) => React.ReactNode; facade?: number; facadeColor?: string }> = ({
  x, y, cols, rows, cw, ch, wall, room, facade = 0, facadeColor = "#2a3350",
}) => (
  <div style={{ position: "absolute", left: x, top: y, width: cols * cw + 24, height: rows * ch + 24, background: wall, borderRadius: 6, boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
    {Array.from({ length: rows * cols }).map((_, i) => {
      const c = i % cols, r = Math.floor(i / cols);
      return <div key={i} style={{ position: "absolute", left: 12 + c * cw + 6, top: 12 + r * ch + 6, width: cw - 12, height: ch - 12, overflow: "hidden", borderRadius: 3 }}>{room(i, cw - 12, ch - 12)}
        {facade > 0 && <div style={{ position: "absolute", inset: 0, background: facadeColor, opacity: Math.min(1, facade), transform: `translateY(${(1 - Math.min(1, facade)) * -100}%)` }}>
          <div style={{ position: "absolute", left: "18%", top: "22%", width: "64%", height: "56%", background: "rgba(255,214,140,0.25)", border: "4px solid rgba(255,255,255,0.12)" }} />
        </div>}
      </div>;
    })}
  </div>
);
export const Car: React.FC<{ x: number; y: number; s: number; color?: string }> = ({ x, y, s, color = "#e0383e" }) => (
  <svg width={300 * s} height={110 * s} viewBox="0 0 300 110" style={{ position: "absolute", left: x, top: y - 110 * s, overflow: "visible" }}>
    <path d="M10 80 L14 56 C20 46 40 42 70 40 L110 18 C130 10 180 10 200 20 L232 40 C262 42 286 48 292 62 L294 80Z" fill={color} />
    <path d="M118 24 C134 18 176 18 192 26 L214 40 L104 40Z" fill="#bfe4ff" opacity={0.85} />
    <rect x={150} y={22} width={6} height={18} fill={color} />
    <circle cx={74} cy={84} r={24} fill="#1f1f27" /><circle cx={74} cy={84} r={10} fill="#bbb" />
    <circle cx={236} cy={84} r={24} fill="#1f1f27" /><circle cx={236} cy={84} r={10} fill="#bbb" />
    <rect x={280} y={56} width={14} height={8} rx={3} fill="#fff3b0" />
  </svg>
);
export const Mansion: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <svg width={400 * s} height={300 * s} viewBox="0 0 400 300" style={{ position: "absolute", left: x, top: y - 300 * s, overflow: "visible" }}>
    <rect x={30} y={110} width={340} height={190} fill="#f3e6cf" /><path d="M10 116 L200 30 L390 116Z" fill="#b5523b" />
    {[60, 130, 250, 320].map((xx) => <rect key={xx} x={xx} y={140} width={34} height={46} fill="#8fd0ff" stroke="#fff" strokeWidth={4} />)}
    {[60, 130, 250, 320].map((xx) => <rect key={`d${xx}`} x={xx} y={214} width={34} height={46} fill="#8fd0ff" stroke="#fff" strokeWidth={4} />)}
    <rect x={176} y={200} width={48} height={100} fill="#7a4a2e" /><rect x={160} y={110} width={80} height={14} fill="#e8d7b8" />
    {[40, 360].map((xx) => <rect key={xx} x={xx - 6} y={116} width={12} height={184} fill="#fff" />)}
  </svg>
);
export const Shack: React.FC<{ x: number; y: number; s: number; lit?: number }> = ({ x, y, s, lit = 1 }) => (
  <svg width={220 * s} height={200 * s} viewBox="0 0 220 200" style={{ position: "absolute", left: x, top: y - 200 * s, overflow: "visible" }}>
    <rect x={20} y={80} width={180} height={120} fill="#4a4f6a" /><path d="M6 86 L110 20 L214 86Z" fill="#363a52" />
    <rect x={44} y={110} width={46} height={40} fill={mix("#2a2e44", "#ffd98a", lit)} /><rect x={130} y={120} width={40} height={80} fill="#2a2e44" />
  </svg>
);
export const Boulder: React.FC<{ x: number; y: number; s: number; crack?: number }> = ({ x, y, s, crack = 0 }) => (
  <svg width={300 * s} height={240 * s} viewBox="-150 -240 300 240" style={{ position: "absolute", left: x - 150 * s, top: y - 240 * s, overflow: "visible" }}>
    <path d="M-140 0 C-150 -80 -110 -200 -20 -230 C70 -240 140 -170 146 -80 C150 -30 136 0 120 0Z" fill="#6c6f80" />
    <path d="M-110 -40 C-110 -120 -70 -190 -10 -210 C-60 -170 -80 -110 -70 -40Z" fill="#7d8193" />
    <path d="M60 -200 C110 -170 130 -120 128 -60 L100 -60 C104 -120 90 -160 60 -200Z" fill="#5a5d6c" />
    {crack > 0 && <path d={`M10 -236 L-4 -190 L20 -150 L-10 -100 L14 -60 L-6 ${-60 + 60 * crack}`} stroke="#2a2b33" strokeWidth={6} fill="none" strokeDasharray="400" strokeDashoffset={400 * (1 - crack)} strokeLinejoin="round" />}
  </svg>
);
// river band with flowing highlight lines
export const River: React.FC<{ t: number; y: number; h: number; c1?: string; c2?: string }> = ({ t, y, h, c1 = "#3aa6a0", c2 = "#2c7f90" }) => (
  <div style={{ position: "absolute", left: -100, width: 1280, top: y, height: h, background: `linear-gradient(180deg, ${c1}, ${c2})`, overflow: "hidden" }}>
    {Array.from({ length: 14 }).map((_, i) => (
      <div key={i} style={{ position: "absolute", left: ((rand(i) * 1400 + t * (40 + rand(i + 3) * 40)) % 1500) - 200, top: 20 + rand(i + 7) * (h - 40), width: 80 + rand(i + 2) * 140, height: 5, borderRadius: 3, background: "rgba(255,255,255,0.35)" }} />
    ))}
  </div>
);
export const Stone: React.FC<{ x: number; y: number; w: number; lit?: number }> = ({ x, y, w, lit = 0 }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y - w * 0.18, width: w, height: w * 0.32, borderRadius: "50%", background: mix("#8d8a85", "#ffe7a8", lit), boxShadow: `0 6px 0 #5f5c58${lit ? `, 0 0 ${30 * lit}px rgba(255,220,150,${lit})` : ""}` }} />
);
// floating island with grass top, waterfall and hanging rock
export const Island: React.FC<{ t: number; x: number; y: number; w: number }> = ({ t, x, y, w }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, height: w }}>
    <svg width={w} height={w * 0.8} viewBox="0 0 400 320" style={{ position: "absolute", top: 0, overflow: "visible" }}>
      <path d="M10 40 C40 30 360 30 392 40 L330 150 L250 230 L190 300 L150 220 L70 150Z" fill="#8a6a55" />
      <path d="M10 40 C40 30 360 30 392 40 L370 76 C300 90 100 90 30 76Z" fill="#6f523f" />
      <path d="M0 40 C30 14 370 14 400 40 C380 58 20 58 0 40Z" fill="#7cc46a" />
      <path d="M0 40 C30 26 370 26 400 40 L398 46 C300 60 100 60 2 46Z" fill="#5ea852" />
      <rect x={300} y={44} width={22} height={220} fill="rgba(200,240,255,0.75)" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={302 + i * 4} y={44 + ((t * 160 + i * 60) % 220)} width={3} height={30} fill="#fff" opacity={0.8} />)}
    </svg>
  </div>
);
