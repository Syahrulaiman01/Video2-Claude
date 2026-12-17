// "Dua Amalan Mudah, Pahala Besar" — flat-vector kinetic scenes with one glowing faceless protagonist.
// 1) Sedekah: one morsel you give becomes a golden mountain (Uhud). 2) Zikir: the scale (neraca) fills.
import React from "react";
import { AbsoluteFill } from "remotion";
import { lin, rand } from "./brand";
import { Dust, ease, inout, mix, Ridge, Tasbih } from "./kit";
import { Figure, P, Pose, lerpPose } from "./fig";
import { Bench, FlowerBed, Glow, Grad, Ground, Stars } from "./env";
import TJ from "./timing.json";
export const T = TJ as unknown as Record<string, number>;
type SP = { t: number };

const Cam: React.FC<{ s: number; cx: number; cy: number; sx?: number; sy?: number; children: React.ReactNode }> = ({ s, cx, cy, sx = 540, sy, children }) => (
  <AbsoluteFill style={{ transform: `translate(${sx - cx * s}px, ${(sy ?? cy + 90) - cy * s}px) scale(${s})`, transformOrigin: "0 0" }}>{children}</AbsoluteFill>
);
const kf = (t: number, keys: [number, number][], e = inout) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) if (t <= keys[i + 1][0]) return lin(t, keys[i][0], keys[i + 1][0], keys[i][1], keys[i + 1][1], e);
  return keys[keys.length - 1][1];
};
const poseAt = (t: number, keys: [number, Pose][], d = 0.45): Pose => {
  let p = keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t >= keys[i][0]) p = lerpPose(keys[i - 1][1], keys[i][1], lin(t, keys[i][0], keys[i][0] + d, 0, 1, inout)); else break;
  return p;
};
const breathe = (p: Pose, t: number, a = 1): Pose => ({ ...p, tor: p.tor + Math.sin(t * 1.6) * 1.2 * a, head: (p.head ?? 0) + Math.sin(t * 1.1) * 1.5 * a });
const CREAM = "#ffe6b0";

// ============ shared props ============
const OFFER: Pose = { tor: 6, hip: 91, a1: -6, a2: -4, b1: 62, b2: 80, l1: -4, l2: -4, r1: 4, r2: 4, head: 6 };
const PALM: Pose = { tor: 0, hip: 92, a1: -6, a2: -4, b1: 40, b2: 100, l1: -3, l2: -3, r1: 3, r2: 3, head: 14 };
const EAT: Pose = { ...P.sit, b1: 40, b2: 150 };
// golden mountain that rises out of the ground (k 0 → 1)
const Mountain: React.FC<{ x: number; y: number; w: number; h: number; k: number; label?: string; glow?: number }> = ({ x, y, w, h, k, label, glow = 1 }) => {
  if (k <= 0) return null;
  const hh = h * k;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - hh, width: w, height: hh, opacity: Math.min(0.999, k * 2) }}>
      <svg width={w} height={hh} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ position: "absolute", inset: 0, overflow: "visible", filter: `drop-shadow(0 0 ${30 * glow}px rgba(255,200,90,${0.6 * glow}))` }}>
        <defs><linearGradient id={`mg${Math.round(x)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff1b8" /><stop offset="0.45" stopColor="#f2c24a" /><stop offset="1" stopColor="#b8782a" /></linearGradient></defs>
        <path d={`M0 ${h} L${w * 0.32} ${h * 0.12} L${w * 0.44} ${h * 0.24} L${w * 0.58} 0 L${w} ${h}Z`} fill={`url(#mg${Math.round(x)})`} />
        <path d={`M${w * 0.58} 0 L${w * 0.66} ${h * 0.3} L${w * 0.56} ${h * 0.24} L${w * 0.5} ${h * 0.36} L${w * 0.44} ${h * 0.24}Z`} fill="#fffaf0" opacity={0.85} />
        <path d={`M${w * 0.58} 0 L${w} ${h} L${w * 0.7} ${h}Z`} fill="#000" opacity={0.12} />
      </svg>
      {label && <div style={{ position: "absolute", left: 0, right: 0, top: hh * 0.55, textAlign: "center", fontFamily: "Jakarta", fontWeight: 800, fontSize: 40, letterSpacing: "0.2em", color: "#7a4a12", opacity: lin(k, 0.7, 1, 0, 1) }}>{label}</div>}
    </div>
  );
};
const Morsel: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <div style={{ position: "absolute", left: x - 16 * s, top: y - 14 * s, width: 32 * s, height: 26 * s, borderRadius: "50% 50% 44% 44%", background: "#fffaf0", opacity: Math.min(0.999, o),
    boxShadow: `0 0 ${18 * s}px rgba(255,220,140,0.9)` }} />
);
const Chip: React.FC<{ t: number; at: number; n: string; label: string; top?: number; color?: string }> = ({ t, at, n, label, top = 660, color = "#ffc94a" }) => {
  const k = lin(t, at, at + 0.5, 0, 1, ease);
  return <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", opacity: Math.min(0.999, k), transform: `scale(${0.85 + 0.15 * k})` }}>
    <span style={{ display: "inline-flex", alignItems: "center", gap: 18, padding: "12px 36px 12px 14px", borderRadius: 999, background: "rgba(16,12,36,0.78)", border: `4px solid ${color}`, boxShadow: `0 0 34px ${color}55` }}>
      <span style={{ width: 62, height: 62, borderRadius: "50%", background: color, display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: "Jakarta", fontWeight: 800, fontSize: 40, color: "#1a1030" }}>{n}</span>
      <span style={{ fontFamily: "Jakarta", fontWeight: 800, fontSize: 44, letterSpacing: "0.12em", color: "#fff" }}>{label}</span>
    </span>
  </div>;
};
const Dusk: React.FC<{ t: number; k?: number }> = ({ t, k = 0 }) => (
  <>
    <Grad stops={[[mix("#2a2250", "#5a3e7e", k), 0], [mix("#6a4a7a", "#e0907a", k), 52], [mix("#c07a6a", "#f7c07e", k), 70]]} />
    <Stars t={t} n={30} h={700} o={0.5 - 0.4 * k} />
  </>
);
const Table: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <svg width={w} height={110} viewBox={`0 0 ${w} 110`} style={{ position: "absolute", left: x - w / 2, top: y - 110, overflow: "visible" }}>
    <rect x={0} y={0} width={w} height={16} rx={6} fill="#8a5a3a" /><rect x={20} y={16} width={12} height={94} fill="#5a3a22" /><rect x={w - 32} y={16} width={12} height={94} fill="#5a3a22" />
    {[0.25, 0.5, 0.75].map((f, i) => <g key={i}><ellipse cx={w * f} cy={-4} rx={44} ry={10} fill="#f3eee4" /><ellipse cx={w * f} cy={-10} rx={26} ry={12} fill="#fffaf0" /></g>)}
  </svg>
);

// ============ S1: the easiest deed, the biggest reward — a tiny light in the palm grows ============
export const S1: React.FC<SP> = ({ t }) => {
  const big = lin(t, 2.6, 4.2, 0, 1, inout), s = kf(t, [[0, 1.16], [2.6, 1.16], [5.3, 1.0]]);
  return (
    <AbsoluteFill style={{ background: "#2a2250" }}>
      <Cam s={s} cx={540} cy={1120} sy={1260}>
        <Dusk t={t} k={big * 0.6} />
        <Ridge y={1080} amp={110} color="#4a3466" seed={3} /><Ridge y={1150} amp={60} color="#3a2a56" seed={8} />
        <Ground y={1300} color="#251c40" top="#3e2f64" />
        <Glow x={600} y={1110} r={60 + 520 * big} o={0.6 + 0.4 * big} color="255,214,120" />
        <Figure x={540} y={1310} h={300} pose={breathe(poseAt(t, [[0, PALM], [2.6, { ...PALM, head: -18 }]], 0.8), t)} heart={0.4 + 0.6 * big} />
        <div style={{ position: "absolute", left: 600 - 14 - 10 * big, top: 1110 - 14 - 10 * big, width: 28 + 20 * big, height: 28 + 20 * big, borderRadius: "50%", background: "#fff6d8",
          boxShadow: `0 0 ${30 + 90 * big}px #ffd27a`, transform: `scale(${1 + 0.08 * Math.sin(t * 5)})` }} />
        <Dust t={t} amount={0.3 + 0.7 * big} n={50} rise={22} />
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S2: two deeds — the first: sedekah ============
const Card: React.FC<{ x: number; k: number; hi: number; n: string; label: string; icon: React.ReactNode }> = ({ x, k, hi, n, label, icon }) => (
  <div style={{ position: "absolute", left: x - 170, top: 860, width: 340, height: 430, borderRadius: 34, opacity: Math.min(0.999, k) * (0.45 + 0.55 * hi),
    transform: `translateY(${(1 - k) * 120}px) scale(${0.9 + 0.14 * hi})`, background: "rgba(22,16,44,0.82)", border: `5px solid ${mix("#6a5a8a", "#ffc94a", hi)}`,
    boxShadow: `0 0 ${60 * hi}px rgba(255,201,74,0.45)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
    <div style={{ fontFamily: "Jakarta", fontWeight: 800, fontSize: 120, lineHeight: 1, color: mix("#9a8ab8", "#ffc94a", hi) }}>{n}</div>
    <svg width={150} height={130} viewBox="-75 -65 150 130">{icon}</svg>
    <div style={{ fontFamily: "Jakarta", fontWeight: 800, fontSize: 40, letterSpacing: "0.12em", color: "#fff" }}>{label}</div>
  </div>
);
export const S2: React.FC<SP> = ({ t }) => {
  const k1 = lin(t, 5.4, 6.0, 0, 1, ease), k2 = lin(t, 5.7, 6.3, 0, 1, ease), hi = lin(t, 9.0, 9.6, 0, 1, ease);
  return (
    <AbsoluteFill style={{ background: "#2a2250" }}>
      <Cam s={kf(t, [[5.3, 1.04], [10.3, 1.0]])} cx={540} cy={1120} sy={1210}>
        <Dusk t={t} k={0.25} />
        <Ridge y={1250} amp={70} color="#3a2a56" seed={5} />
        <Ground y={1380} color="#251c40" top="#3e2f64" />
        <Card x={330} k={k1} hi={0.35 + 0.65 * hi} n="1" label={hi > 0.5 ? "SEDEKAH" : "AMALAN"} icon={<g>
          <path d="M-60 30 Q-20 10 20 22 L52 10 Q64 8 60 22 L28 44 Q0 56 -60 50Z" fill={CREAM} />
          {[0, 1, 2].map((i) => <ellipse key={i} cx={20} cy={-4 - i * 14} rx={28} ry={9} fill="#f2c45a" stroke="#b8862a" strokeWidth={3} />)}</g>} />
        <Card x={750} k={k2} hi={0.35 * (1 - hi)} n="2" label="AMALAN" icon={<text x={0} y={30} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={100} fill="#9a8ab8">?</text>} />
        <Dust t={t} amount={0.3 + 0.5 * hi} n={30} />
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S3: one morsel given → a mountain the size of Uhud ============
export const S3: React.FC<SP> = ({ t }) => {
  const give = lin(t, 10.6, 11.8, 0, 1, inout), m = lin(t, 13.2, 15.2, 0, 1, inout), s = kf(t, [[10.25, 1.18], [12.8, 1.18], [15.9, 1.0]]);
  const mx = mix0(560, 640, give), my = mix0(1150, 1140, give);
  return (
    <AbsoluteFill style={{ background: "#3a2a5a" }}>
      <Cam s={s} cx={kf(t, [[10.25, 600], [12.8, 600], [15.9, 540]])} cy={kf(t, [[10.25, 1150], [12.8, 1150], [15.9, 1060]])} sy={1240}>
        <Dusk t={t} k={0.4 + 0.5 * m} />
        <Glow x={540} y={1000} r={200 + 420 * m} o={m} color="255,214,120" />
        <Mountain x={540} y={1300} w={760} h={720} k={m} label="UHUD" />
        <Ridge y={1250} amp={40} color="#3a2a56" seed={2} o={1 - m * 0.4} />
        <Ground y={1300} color="#251c40" top="#3e2f64" />
        <Figure x={460} y={1310} h={300} pose={breathe(lerpPose(PALM, OFFER, give), t)} heart={0.5 + 0.5 * m} />
        <Figure x={760} y={1310} h={290} pose={breathe(poseAt(t, [[10.25, P.stand], [11.6, { ...P.reach, tor: 4, head: 4 }], [12.6, { ...EAT, tor: 0, hip: 92, l1: -3, l2: -3, r1: 3, r2: 3 }]], 0.6), t)} color={CREAM} glow={0.4} flip />
        <Morsel x={mx} y={my} o={1 - lin(t, 12.6, 12.9, 0, 1)} />
        <Dust t={t} amount={0.2 + 0.8 * m} n={50} rise={24} />
      </Cam>
    </AbsoluteFill>
  );
};
const mix0 = (a: number, b: number, k: number) => a + (b - a) * k;

// ============ S4: treating friends — every bite sends light to a growing mountain ============
export const S4: React.FC<SP> = ({ t }) => {
  const bites = [17.0, 18.3, 19.9, 20.6, 22.0], grow = lin(t, 19.9, 23.0, 0.35, 1, inout);
  return (
    <AbsoluteFill style={{ background: "#3a2a5a" }}>
      <Cam s={kf(t, [[15.95, 1.08], [24.7, 1.0]])} cx={540} cy={1120} sy={1250}>
        <Dusk t={t} k={0.55} />
        <Glow x={540} y={900} r={240 + 260 * grow} o={0.5 + 0.4 * grow} color="255,214,120" />
        <Mountain x={540} y={1150} w={560 + 200 * grow} h={560 * grow} k={1} label={grow > 0.9 ? "UHUD" : undefined} glow={0.6 + 0.4 * grow} />
        <Ridge y={1180} amp={40} color="#4a3466" seed={6} />
        <Ground y={1300} color="#2a2046" top="#463670" />
        {/* the host (protagonist) and two friends */}
        <Bench x={260} y={1310} s={1.15} /><Bench x={820} y={1310} s={1.15} />
        <Table x={540} y={1300} w={360} />
        <Figure x={250} y={1300} h={280} pose={breathe(poseAt(t, [[15.95, P.sit], [16.4, { ...P.sit, b1: 70, b2: 84, head: -4 }]], 0.6), t)} heart={0.6 + 0.4 * grow} />
        {[[780, 0], [880, 1]].map(([x, i]) => {
          const ph = (t * 1.4 + i * 0.5) % 1, eat = Math.sin(ph * Math.PI) ** 2;
          return <Figure key={i} x={x} y={1300} h={270} pose={breathe(lerpPose(P.sit, EAT, eat), t + i)} color={CREAM} glow={0.35} flip />;
        })}
        {/* sparks from each bite fly up into the mountain */}
        {bites.map((b, i) => {
          const k = lin(t, b, b + 1.1, 0, 1, inout); if (k <= 0 || k >= 1) return null;
          const x0 = i % 2 ? 860 : 760, y0 = 1110, x = x0 + (540 - x0) * k, y = y0 - 260 * Math.sin(k * Math.PI) * 0.6 + (850 - y0) * k;
          return <div key={i} style={{ position: "absolute", left: x - 10, top: y - 10, width: 20, height: 20, borderRadius: "50%", background: "#fff6d8", boxShadow: "0 0 24px #ffd27a", opacity: 1 - k * 0.3 }} />;
        })}
        <Dust t={t} amount={0.4 + 0.4 * grow} n={40} rise={18} />
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S5: seven morsels, seven mountains ============
export const S5: React.FC<SP> = ({ t }) => {
  const xs = [140, 300, 460, 620, 780, 940, 540], at = (i: number) => 25.0 + i * 0.3;
  const n = xs.filter((_, i) => t >= at(i)).length;
  return (
    <AbsoluteFill style={{ background: "#5a3e6e" }}>
      <Cam s={kf(t, [[24.7, 1.06], [27.5, 0.96]])} cx={540} cy={1120} sy={1240}>
        <Dusk t={t} k={0.75} />
        <Glow x={540} y={1000} r={600} o={0.3 + 0.1 * n} color="255,214,120" />
        {xs.map((x, i) => <Mountain key={i} x={x} y={1300 - (i === 6 ? 0 : 20)} w={i === 6 ? 380 : 240} h={i === 6 ? 520 : 300 + rand(i) * 120} k={lin(t, at(i), at(i) + 0.45, 0, 1, ease)} glow={0.6} />)}
        <Ground y={1300} color="#33264e" top="#5a467e" />
        <div style={{ position: "absolute", left: 340, width: 400, top: 1360, textAlign: "center", fontFamily: "Jakarta", fontWeight: 800, fontSize: 110, color: "#ffc94a", textShadow: "0 0 34px rgba(255,201,74,0.6)",
          opacity: Math.min(0.999, lin(t, 25.0, 25.3, 0, 1)) }}>{Math.max(1, n)}<span style={{ fontSize: 64 }}>×</span></div>
        <Dust t={t} amount={0.6} n={40} rise={20} />
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S6: "the rich have money — what about the poor?" ============
const EMPTY: Pose = { tor: 10, hip: 91, a1: 30, a2: 70, b1: 36, b2: 76, l1: -3, l2: -3, r1: 3, r2: 3, head: 26 };
export const S6: React.FC<SP> = ({ t }) => {
  const sad = lin(t, 29.8, 30.8, 0, 1, inout), s = kf(t, [[27.5, 1.0], [32.4, 1.1]]);
  return (
    <AbsoluteFill style={{ background: "#1c1838" }}>
      <Cam s={s} cx={kf(t, [[27.5, 540], [29.8, 540], [32.4, 580]])} cy={1120} sy={1240}>
        <Grad stops={[["#141230", 0], ["#2e2756", 52], ["#5a3e66", 72]]} />
        <Stars t={t} n={50} h={900} o={0.6} />
        <Ridge y={1100} amp={80} color="#262050" seed={9} />
        <Ground y={1300} color="#15122e" top="#2a2454" />
        {/* the one with wealth: a stack of coins */}
        <Figure x={320} y={1310} h={290} pose={breathe(OFFER, t)} color="#5a6aa0" glow={0} />
        {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ position: "absolute", left: 400, top: 1180 - i * 16, width: 70, height: 20, borderRadius: "50%", background: "#f2c45a", border: "3px solid #b8862a" }} />)}
        {/* the poor one: empty hands, an empty bowl */}
        <Figure x={740} y={1310} h={300} pose={breathe(lerpPose(P.stand, EMPTY, sad), t)} heart={0.45} flip />
        <svg width={110} height={50} viewBox="0 0 110 50" style={{ position: "absolute", left: 640, top: 1150 + 20 * sad, opacity: sad }}><path d="M0 0 L110 0 Q100 50 55 50 Q10 50 0 0Z" fill="#8a7a9a" /></svg>
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S7: the second deed — zikir fills the scale ============
const Scale: React.FC<{ x: number; y: number; tilt: number; fill: number; t: number }> = ({ x, y, tilt, fill, t }) => {
  const a = tilt * 14 * Math.PI / 180, L = 230, lx = x - Math.cos(a) * L, ly = y - Math.sin(a) * L, rx = x + Math.cos(a) * L, ry = y + Math.sin(a) * L;
  const pan = (px: number, py: number, full: number) => (
    <g>
      <path d={`M${px} ${py} L${px - 80} ${py + 150} M${px} ${py} L${px + 80} ${py + 150}`} stroke="#c9a24a" strokeWidth={4} />
      <path d={`M${px - 110} ${py + 150} L${px + 110} ${py + 150} Q${px + 90} ${py + 200} ${px} ${py + 200} Q${px - 90} ${py + 200} ${px - 110} ${py + 150}Z`} fill="#d4af37" />
      {full > 0 && Array.from({ length: 14 }).map((_, i) => {
        const k = lin(full, i / 16, i / 16 + 0.2, 0, 1); if (k <= 0) return null;
        return <circle key={i} cx={px - 70 + (i % 5) * 35 + (Math.floor(i / 5) % 2) * 17} cy={py + 140 - Math.floor(i / 5) * 26} r={16 * k} fill="#fff3c4" style={{ filter: "drop-shadow(0 0 10px #ffd27a)" }} />;
      })}
    </g>
  );
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <path d={`M${x} ${y} L${x} ${y + 470} M${x - 120} ${y + 470} L${x + 120} ${y + 470}`} stroke="#c9a24a" strokeWidth={14} strokeLinecap="round" />
      <path d={`M${lx} ${ly} L${rx} ${ry}`} stroke="#e0bb56" strokeWidth={12} strokeLinecap="round" />
      <circle cx={x} cy={y} r={20} fill="#f2d78a" />
      {pan(lx, ly, 0)}{pan(rx, ry, fill)}
    </svg>
  );
};
export const S7: React.FC<SP> = ({ t }) => {
  const fill = lin(t, 33.9, 37.4, 0, 1), tilt = lin(t, 34.0, 37.6, 0, 1, inout), glow = lin(t, 37.0, 38.0, 0, 1, ease);
  return (
    <AbsoluteFill style={{ background: "#1f1a40" }}>
      <Cam s={kf(t, [[32.4, 1.05], [39.5, 0.97]])} cx={540} cy={1120} sy={1250}>
        <Grad stops={[["#16133a", 0], ["#3a2c62", 50], [mix("#6a4a7a", "#c98a7a", glow), 72]]} />
        <Stars t={t} n={50} h={900} o={0.6} />
        <Glow x={770} y={1100} r={180 + 200 * glow} o={0.3 + 0.6 * glow} color="255,214,120" />
        <Scale x={540} y={820} tilt={tilt} fill={fill} t={t} />
        <Ground y={1300} color="#18143a" top="#302a60" />
        <Figure x={250} y={1310} h={280} pose={breathe(P.kneelDua, t, 0.4)} heart={0.5 + 0.5 * glow}>
          <div style={{ position: "absolute", left: 30, top: -190, transform: "scale(0.5)", transformOrigin: "0 0" }}><Tasbih r={46} t={t} /></div>
        </Figure>
        {/* light rising from each phrase of zikir into the pan */}
        {[33.9, 34.6, 35.2, 35.8, 36.4].map((b, i) => {
          const k = lin(t, b, b + 1.1, 0, 1, inout); if (k <= 0 || k >= 1) return null;
          const x = 290 + (770 - 290) * k, y = 1080 - 300 * Math.sin(k * Math.PI) + (1000 - 1080) * k;
          return <div key={i} style={{ position: "absolute", left: x - 11, top: y - 11, width: 22, height: 22, borderRadius: "50%", background: "#fff6d8", boxShadow: "0 0 24px #ffd27a" }} />;
        })}
        <Dust t={t} amount={0.3 + 0.6 * glow} n={40} rise={20} />
      </Cam>
      <Chip t={t} at={32.5} n="2" label="ZIKIR" top={680} />
    </AbsoluteFill>
  );
};

// ============ S8: rich or poor, both can do it — easy ============
export const S8: React.FC<SP> = ({ t }) => {
  const dawn = lin(t, 39.5, 42.0, 0, 1, inout), poor = lin(t, 42.5, 43.4, 0, 1, ease), joy = lin(t, 44.6, 45.4, 0, 1, ease);
  const rich = lin(t, 40.8, 41.7, 0, 1, ease), s = kf(t, [[39.45, 1.1], [46.3, 1.0]]);
  const JOY: Pose = { ...P.joy, a1: 120, a2: 130, b1: 118, b2: 128 };
  return (
    <AbsoluteFill style={{ background: "#5a3e6e" }}>
      <Cam s={s} cx={540} cy={1120} sy={1250}>
        <Grad stops={[[mix("#3a2a5a", "#f4c89a", dawn), 0], [mix("#6a4a7a", "#ffe0b0", dawn), 50], [mix("#b07a7a", "#fff1d0", dawn), 70]]} />
        <Mountain x={300} y={1240} w={420} h={380} k={1} glow={0.4 + 0.4 * dawn} />
        <Glow x={760} y={1000} r={320} o={0.4 + 0.4 * dawn} color="255,214,120" />
        <Ridge y={1200} amp={50} color={mix("#4a3466", "#c9907a", dawn)} seed={4} />
        <Ground y={1300} color={mix("#2a2046", "#7a5a50", dawn)} top={mix("#463670", "#d6a77a", dawn)} />
        <FlowerBed t={t} at={43.0} x0={60} x1={1020} y={1310} n={34} seed={3} />
        <Figure x={400} y={1310} h={300} pose={breathe(poseAt(t, [[39.45, P.stand], [40.8, OFFER], [44.6, JOY]], 0.7), t)} heart={0.4 + 0.6 * rich} />
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 470, top: 1180 - i * 14, width: 56, height: 16, borderRadius: "50%", background: "#f2c45a", border: "3px solid #b8862a", opacity: rich * (1 - joy) }} />)}
        <Figure x={680} y={1310} h={300} pose={breathe(poseAt(t, [[39.45, EMPTY], [42.5, P.kneelDua], [44.6, JOY]], 0.7), t)} heart={0.4 + 0.6 * poor} flip>
          {poor > 0 && joy < 1 && <div style={{ position: "absolute", left: -110, top: -170, transform: "scale(0.45)", transformOrigin: "0 0", opacity: 1 - joy }}><Tasbih r={46} t={t} /></div>}
        </Figure>
        <Dust t={t} amount={0.5 + 0.5 * dawn} n={50} rise={18} />
      </Cam>
    </AbsoluteFill>
  );
};
export { Chip };
