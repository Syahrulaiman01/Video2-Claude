// "Satu Zikir, 3 Kali" — dark emerald / midnight navy / golden yellow motion graphics on the Zain VO.
// Mizan (balance) animation, Subuh→Duha sun & clock, kinetic typography, gold particles, full word-synced subtitles.
// No person is depicted (the story is told with an empty room, a prayer mat and a tasbih). Arabic = user-supplied text.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FPS, lin, rand, sp, useFonts } from "./brand";
import { Dust, Beams, Lattice, Sky, Sun, Ridge, Mosque, PrayerMat, Tasbih, ease, inout, mix } from "./kit";
import { Outro } from "./Outro";
import TJ from "./timing.json";
import LINES from "./lines.json";
const T = TJ as unknown as Record<string, number> & { Z: number[]; M: number[] };
export const DURATION = T.END;
const GOLD = "#f2c14e", GOLD2 = "#ffe08a", CREAM = "#fff6e0", EM = "#063d30", EM2 = "#0b5a45", NAVY = "#0a1430", TEAL = "#8fe3d0";
const cl = (o: number) => Math.min(0.999, Math.max(0, o));
const ap = (t: number, at: number, d = 0.45) => lin(t, at, at + d, 0, 1, ease);
const rise = (k: number, px = 30): React.CSSProperties => ({ opacity: cl(k), transform: `translateY(${(1 - k) * px}px)` });
const JK: React.CSSProperties = { fontFamily: "Jakarta", fontWeight: 800 };
// ﷺ is not in Jakarta: render it in Amiri
const Saw: React.FC<{ s: string }> = ({ s }) => <>{s.split("ﷺ").map((p, i) => <React.Fragment key={i}>{i ? <span style={{ fontFamily: "Amiri", fontWeight: 400 }}>ﷺ</span> : null}{p}</React.Fragment>)}</>;

// ---------- base: emerald → navy, lattice, gold dust ----------
const Base: React.FC<{ t: number; warm?: number }> = ({ t, warm = 0 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(110% 60% at 50% 30%, ${mix(EM2, "#6a5a1a", warm)} 0%, ${EM} 40%, ${NAVY} 85%)` }}>
    <Lattice t={t} o={0.9} />
    <Dust t={t} n={55} amount={0.8} />
  </AbsoluteFill>
);

// ---------- props ----------
const Orb: React.FC<{ s: number; o?: number }> = ({ s, o = 1 }) => (
  <div style={{ width: s, height: s, borderRadius: "50%", opacity: cl(o), background: `radial-gradient(circle at 35% 30%, #fffbe6, ${GOLD2} 35%, ${GOLD} 70%, #a87a10)`, boxShadow: `0 0 ${s * 0.6}px rgba(242,193,78,0.7)` }} />
);
const Clock: React.FC<{ r: number; h: number; glow?: number; face?: string }> = ({ r, h, glow = 0.5, face = "#0d2a24" }) => {
  const ha = ((h % 12) / 12) * 360, ma = (h % 1) * 360;
  return (
    <svg width={r * 2} height={r * 2} viewBox="-100 -100 200 200" style={{ overflow: "visible", filter: `drop-shadow(0 0 ${18 * glow}px rgba(242,193,78,${0.6 * glow}))` }}>
      <circle r={94} fill={face} stroke={GOLD} strokeWidth={7} />
      {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.sin(a) * 78} y1={-Math.cos(a) * 78} x2={Math.sin(a) * (i % 3 ? 70 : 62)} y2={-Math.cos(a) * (i % 3 ? 70 : 62)} stroke={GOLD2} strokeWidth={i % 3 ? 3 : 6} strokeLinecap="round" />; })}
      <line x1={0} y1={0} x2={Math.sin((ha * Math.PI) / 180) * 42} y2={-Math.cos((ha * Math.PI) / 180) * 42} stroke={CREAM} strokeWidth={9} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.sin((ma * Math.PI) / 180) * 66} y2={-Math.cos((ma * Math.PI) / 180) * 66} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
      <circle r={8} fill={GOLD} />
    </svg>
  );
};
const Tile: React.FC<{ w: number; k: number; label?: string; flip?: number }> = ({ w, k, label = "?", flip = 1 }) => (
  <div style={{ width: w, height: w * 1.25, borderRadius: w * 0.14, opacity: cl(k * 1.6), transform: `scale(${0.5 + 0.5 * k}) rotateY(${(1 - flip) * 90}deg)`,
    background: "linear-gradient(160deg, #13453a, #0a2a24)", border: `${Math.max(2, w * 0.03)}px solid ${GOLD}`, boxShadow: `0 0 ${w * 0.35}px rgba(242,193,78,${0.45 * k})`,
    display: "flex", alignItems: "center", justifyContent: "center", ...JK, fontSize: w * 0.5, color: GOLD2, textShadow: "0 0 20px rgba(242,193,78,0.7)" }}>{label}</div>
);
// the balance (mizan). tilt > 0: right pan goes down. Pans hang from the beam ends and stay level.
const Mizan: React.FC<{ y: number; w: number; tilt: number; left?: React.ReactNode; right?: React.ReactNode; o?: number; glow?: number }> = ({ y, w, tilt, left, right, o = 1, glow = 0.4 }) => {
  const L = w / 2, a = (tilt * Math.PI) / 180, H = w * 0.3, x = 540;
  const ends = [[x - L * Math.cos(a), y - L * Math.sin(a)], [x + L * Math.cos(a), y + L * Math.sin(a)]];
  const pw = w * 0.17;
  return (
    <AbsoluteFill style={{ opacity: cl(o) }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible", filter: `drop-shadow(0 0 ${24 * glow}px rgba(242,193,78,${0.5 * glow}))` }}>
        <defs><linearGradient id="gb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={GOLD2} /><stop offset="1" stopColor="#b8861a" /></linearGradient></defs>
        <path d={`M${x - 12} ${y} L${x + 12} ${y} L${x + 16} ${y + H + w * 0.32} L${x - 16} ${y + H + w * 0.32}Z`} fill="url(#gb)" />
        <path d={`M${x - 110} ${y + H + w * 0.36} Q${x} ${y + H + w * 0.26} ${x + 110} ${y + H + w * 0.36} Z`} fill="url(#gb)" />
        <path d={`M${x} ${y - 60} L${x + 16} ${y - 32} L${x} ${y - 6} L${x - 16} ${y - 32}Z`} fill={GOLD2} />
        <line x1={ends[0][0]} y1={ends[0][1]} x2={ends[1][0]} y2={ends[1][1]} stroke="url(#gb)" strokeWidth={14} strokeLinecap="round" />
        <circle cx={x} cy={y} r={20} fill={GOLD} stroke={GOLD2} strokeWidth={4} />
        {ends.map(([ex, ey], i) => <g key={i}>
          <circle cx={ex} cy={ey} r={9} fill={GOLD2} />
          <path d={`M${ex} ${ey} L${ex - pw} ${ey + H} M${ex} ${ey} L${ex + pw} ${ey + H}`} stroke={GOLD2} strokeWidth={3} opacity={0.85} />
          <path d={`M${ex - pw - 14} ${ey + H} Q${ex} ${ey + H + w * 0.12} ${ex + pw + 14} ${ey + H} Z`} fill="url(#gb)" />
        </g>)}
      </svg>
      {[left, right].map((c, i) => <div key={i} style={{ position: "absolute", left: ends[i][0] - 170, top: ends[i][1] + H - 300, width: 340, height: 300, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>{c}</div>)}
    </AbsoluteFill>
  );
};
const Pile: React.FC<{ n: number; k: number; s?: number }> = ({ n, k, s = 34 }) => (
  <div style={{ position: "relative", width: 300, height: 200 }}>
    {Array.from({ length: n }).map((_, i) => {
      const R = [6, 5, 4, 3, 2, 1]; let row = 0, acc = 0; while (row < 5 && i >= acc + R[row]) { acc += R[row]; row++; } const col = i - acc, perRow = R[row];
      const kk = lin(k * n, i, i + 1.2, 0, 1, ease), x = 150 + (col - (perRow - 1) / 2) * s * 0.95 - s / 2, y = 200 - s - row * s * 0.82;
      return <div key={i} style={{ position: "absolute", left: x, top: y - (1 - kk) * 220, opacity: cl(kk * 2) }}><Orb s={s} /></div>;
    })}
  </div>
);
const Chip: React.FC<{ k: number; children: React.ReactNode; top: number; gold?: boolean; size?: number }> = ({ k, children, top, gold, size = 32 }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...rise(k) }}>
    <span style={{ display: "inline-block", padding: "12px 30px", borderRadius: 999, ...JK, fontSize: size, letterSpacing: "0.12em", color: gold ? NAVY : GOLD2,
      background: gold ? `linear-gradient(90deg, ${GOLD}, ${GOLD2})` : "rgba(10,20,48,0.7)", border: `2px solid ${GOLD}`, boxShadow: "0 8px 30px rgba(0,0,0,0.4)" }}>{children}</span>
  </div>
);
// kinetic headline line: letters sweep in
const Kin: React.FC<{ t: number; at: number; text: string; size: number; top: number; color?: string; glow?: boolean; exit?: number }> = ({ t, at, text, size, top, color = CREAM, glow, exit }) => {
  const x = exit ? lin(t, exit - 0.3, exit, 1, 0) : 1;
  return <div style={{ position: "absolute", top, left: 30, right: 30, textAlign: "center", ...JK, fontSize: size, lineHeight: 1.05, color, opacity: cl(x), textShadow: glow ? "0 0 40px rgba(242,193,78,0.6), 0 6px 24px rgba(0,0,0,0.5)" : "0 6px 24px rgba(0,0,0,0.6)" }}>
    {text.split("").map((c, i) => { const k = ap(t, at + i * 0.025, 0.35); return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", opacity: cl(k), transform: `translateY(${(1 - k) * size * 0.5}px) scale(${0.6 + 0.4 * k})` }}>{c}</span>; })}
  </div>;
};

// ---------- scenes (t = absolute time) ----------
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const tilt = lin(t, 0.6, 1.4, 0, -10, inout) + lin(t, 5.4, 6.2, 0, 24, Easing2) + Math.sin(t * 2) * 0.6;
  return <>
    <Kin t={t} at={0.25} text="SATU ZIKIR," size={86} top={190} />
    <Kin t={t} at={3.3} text="3 KALI," size={150} top={285} color={GOLD} glow />
    <Kin t={t} at={5.5} text="LEBIH BERAT" size={86} top={450} />
    <Kin t={t} at={7.7} text="DARIPADA BERJAM-JAM!" size={64} top={555} color={GOLD2} glow />
    <Mizan y={790} w={760} tilt={tilt} o={ap(t, 0.3, 0.6)} glow={0.3 + 0.5 * lin(t, 5.4, 6.0, 0, 1)}
      left={<div style={{ marginBottom: 6, opacity: cl(ap(t, 0.8)) }}><Clock r={95} h={6 + t * 1.6} /></div>}
      right={<div style={{ display: "flex", gap: 8, marginBottom: 8 }}>{[3.38, 3.6, 3.82].map((a, i) => { const k = sp(t, a, { damping: 11 }); return <div key={i} style={{ transform: `translateY(${(1 - Math.min(1, k)) * -260}px)`, opacity: cl(k * 3) }}><Orb s={58} /></div>; })}</div>} />
    <Chip k={ap(t, 7.75)} top={1190}>BERJAM-JAM <span style={{ color: CREAM }}>vs</span> 3 KALI</Chip>
  </>;
};
function Easing2(x: number) { return 1 - Math.pow(1 - x, 3) * Math.cos(x * 4.2); }  // swing with a soft overshoot
const Question: React.FC<{ t: number }> = ({ t }) => {
  const u = t - T.q, k = sp(t, T.q + 0.05, { damping: 10 });
  return <>
    <div style={{ position: "absolute", left: 540 - 260, top: 560, width: 520, height: 520, borderRadius: "50%", border: `4px solid ${GOLD}`, opacity: 0.5, transform: `scale(${0.8 + 0.2 * Math.min(1, k) + 0.03 * Math.sin(u * 4)})`, boxShadow: "0 0 80px rgba(242,193,78,0.35), inset 0 0 80px rgba(242,193,78,0.2)" }} />
    <div style={{ position: "absolute", top: 560, left: 0, right: 0, height: 520, display: "flex", alignItems: "center", justifyContent: "center", ...JK, fontSize: 360, color: GOLD, textShadow: "0 0 60px rgba(242,193,78,0.8)", transform: `scale(${Math.min(1.1, k)}) rotate(${(1 - Math.min(1, k)) * -30}deg)` }}>?</div>
    <Kin t={t} at={T.q} text="NAK TAHU" size={84} top={250} />
    <Kin t={t} at={T.q + 0.5} text="APA ZIKIRNYA?" size={96} top={345} color={GOLD} glow />
  </>;
};
// the empty room from Subuh to Duha: sun climbs in the arched window, clock turns, the tasbih keeps moving
const Room: React.FC<{ t: number }> = ({ t }) => {
  const p = lin(t, T.room, T.kalimah, 0, 1, (x) => x), day = lin(t, 20.4, 24.5, 0, 1, inout), sunP = lin(t, 11.5, 13, 0, 0.12) + lin(t, 20.8, 26.5, 0, 0.88, inout);
  const hours = 5.75 + lin(t, 11, 20.6, 0, 0.6) + lin(t, 20.8, 23.6, 0, 3.0, inout);   // ~5:45 → ~9:20
  const door = lin(t, 13.5, 15.0, 1, 0, inout) + lin(t, 21.5, 22.6, 0, 1, inout) - lin(t, 24.6, 25.8, 0, 1, inout);
  const wx = 290, wy = 300, ww = 500, wh = 720, sx = wx + ww * (0.3 + 0.35 * sunP), sy = wy + wh * (0.86 - 0.62 * sunP);
  return <AbsoluteFill style={{ transform: `scale(${1.04 + 0.04 * p})`, transformOrigin: "50% 60%" }}>
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${mix("#062820", "#0e4a3a", day)} 0%, ${mix("#041c17", "#0b3a2e", day)} 70%)` }} />
    {/* arched window */}
    <div style={{ position: "absolute", left: wx, top: wy, width: ww, height: wh, borderRadius: `${ww / 2}px ${ww / 2}px 10px 10px`, overflow: "hidden", border: `8px solid ${GOLD}`, boxShadow: `0 0 ${60 + 80 * day}px rgba(242,193,78,${0.25 + 0.35 * day})` }}>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${mix("#0b1a3a", "#6fb4e0", day)} 0%, ${mix("#3a3a5a", "#bfe2f0", day)} 55%, ${mix("#e09a5a", "#fff0c0", day)} 88%)` }} />
      <div style={{ position: "absolute", left: sx - wx - 70, top: sy - wy - 70, width: 140, height: 140, borderRadius: "50%", background: `radial-gradient(circle, #fffbe6 0%, ${GOLD2} 45%, rgba(242,193,78,0) 72%)`, transform: `scale(${1 + 0.6 * day})` }} />
      <div style={{ position: "absolute", left: 40, bottom: -10 }}><Mosque w={420} color={mix("#0a1a2a", "#1d4a5a", day)} /></div>
      {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: wh * (0.42 + i * 0.25), height: 8, background: GOLD, opacity: 0.85 }} />)}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: ww / 2 - 4, width: 8, background: GOLD, opacity: 0.85 }} />
    </div>
    {/* light from the window on the floor */}
    <div style={{ position: "absolute", left: 140, top: 1020, width: 800, height: 520, background: `linear-gradient(180deg, rgba(255,226,160,${0.08 + 0.3 * day}) 0%, rgba(255,226,160,0) 100%)`, clipPath: `polygon(${36 - 10 * sunP}% 0, ${64 - 10 * sunP}% 0, ${92 - 30 * sunP}% 100%, ${8 - 10 * sunP}% 100%)`, filter: "blur(6px)" }} />
    {/* doorway on the left: light spills when it is open (no one is shown) */}
    <div style={{ position: "absolute", left: 0, top: 560, width: 150, height: 470, background: "#020e0b", borderRadius: "0 80px 0 0", border: `5px solid ${mix("#3a5a3a", GOLD, 0.6)}`, borderLeft: "none" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "0 74px 0 0", background: `linear-gradient(90deg, rgba(255,236,190,${0.75 * door}), rgba(255,226,160,${0.25 * door}))` }} />
      <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: 150 * (1 - door * 0.85), background: "linear-gradient(90deg, #3a2a1a, #5a3e22)", borderRadius: "0 74px 0 0" }} />
    </div>
    <div style={{ position: "absolute", left: 150, top: 1030, width: 260, height: 300, background: `rgba(255,226,160,${0.22 * door})`, clipPath: "polygon(0 0, 40% 0, 100% 100%, 0 100%)", filter: "blur(10px)" }} />
    {/* floor */}
    <div style={{ position: "absolute", left: 0, right: 0, top: 1030, height: 900, background: "linear-gradient(180deg, #0a2a22, #04120e)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 1026, height: 6, background: GOLD, opacity: 0.4 }} />
    {/* prayer mat + tasbih */}
    <div style={{ position: "absolute", left: 540 - 150, top: 980, transform: "perspective(900px) rotateX(62deg)", transformOrigin: "50% 100%" }}><PrayerMat w={300} /></div>
    <div style={{ position: "absolute", left: 640, top: 1170, transform: "scale(0.7)", filter: `drop-shadow(0 0 18px rgba(255,226,160,0.6))` }}><Tasbih r={60} t={t * 1.2} /></div>
    {/* clock */}
    <div style={{ position: "absolute", left: 830, top: 250 }}><Clock r={100} h={hours} /></div>
    <Chip k={ap(t, T.room + 0.4) * (1 - lin(t, 22.2, 22.5, 0, 1))} top={180} size={36}>SELEPAS SUBUH</Chip>
    <Chip k={ap(t, 22.6)} top={180} gold size={36}>WAKTU DUHA</Chip>
    <Dust t={t} n={30} amount={0.3 + 0.5 * day} rise={8} />
  </AbsoluteFill>;
};
const Kalimah: React.FC<{ t: number }> = ({ t }) => {
  const x3 = sp(t, 35.84, { damping: 9 });
  return <>
    <Chip k={ap(t, T.kalimah + 0.2)} top={200} size={34}>RASULULLAH <span style={{ fontFamily: "Amiri", fontWeight: 400 }}>ﷺ</span> MEMBERITAHU</Chip>
    <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", fontFamily: "Amiri", fontSize: 300, lineHeight: 1, color: GOLD, opacity: cl(ap(t, T.kalimah + 0.3) * (1 - 0.7 * ap(t, 33.9))), textShadow: "0 0 50px rgba(242,193,78,0.6)" }}>“</div>
    <Kin t={t} at={34.0} text="4 KALIMAH" size={110} top={360} color={GOLD} glow />
    <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26, perspective: 1200 }}>
      {[0, 1, 2, 3].map((i) => { const k = ap(t, 34.05 + i * 0.16, 0.5); return <div key={i} style={{ transform: `translateY(${Math.sin(t * 2 + i) * 8}px)` }}><Tile w={190} k={k} label={`${i + 1}`} flip={k} /></div>; })}
    </div>
    <div style={{ position: "absolute", top: 900, left: 0, right: 0, textAlign: "center", ...JK, fontSize: 200, color: CREAM, opacity: cl(x3 * 2), transform: `scale(${Math.min(1.15, 0.3 + 0.7 * x3)})`, textShadow: "0 0 50px rgba(242,193,78,0.7)" }}>
      <span style={{ color: GOLD }}>×</span>3</div>
  </>;
};
const Timbang: React.FC<{ t: number }> = ({ t }) => {
  const pile = lin(t, 37.6, 41.4, 0, 1, (x) => x), tilt = -9 * lin(t, 37.6, 41.4, 0, 1, inout) + lin(t, 42.9, 43.8, 0, 22, Easing2) + Math.sin(t * 1.8) * 0.5;
  const W = 700, a = (tilt * Math.PI) / 180, py = (side: number) => 600 + side * (W / 2) * Math.sin(a) + W * 0.3 + W * 0.12, px = (side: number) => 540 + side * (W / 2) * Math.cos(a);
  const hit = Math.max(0, 1 - Math.abs(t - 43.4) * 1.6);
  return <>
    <Kin t={t} at={T.timbang + 0.2} text="JIKA DITIMBANG…" size={76} top={210} exit={42.8} />
    <Kin t={t} at={42.9} text="LEBIH BERAT!" size={120} top={190} color={GOLD} glow />
    <Mizan y={600} w={W} tilt={tilt} glow={0.35 + hit}
      left={<Pile n={21} k={pile} s={34} />}
      right={<div style={{ display: "flex", gap: 6, marginBottom: 10, alignItems: "flex-end" }}>{[0, 1, 2, 3].map((i) => <Tile key={i} w={50} k={ap(t, 37.9 + i * 0.1)} label={`${i + 1}`} />)}
        <div style={{ ...JK, fontSize: 40, color: GOLD2, marginLeft: 6, opacity: cl(ap(t, 38.4)), textShadow: "0 0 20px rgba(242,193,78,0.8)" }}>×3</div></div>} />
    <div style={{ position: "absolute", left: px(-1) - 200, width: 400, top: py(-1) + 20, textAlign: "center", ...JK, fontSize: 30, color: CREAM, ...rise(ap(t, 39.4)) }}>ZIKIR<br /><span style={{ color: TEAL }}>SUBUH → DUHA</span></div>
    <div style={{ position: "absolute", left: px(1) - 200, width: 400, top: py(1) + 20, textAlign: "center", ...JK, fontSize: 30, color: CREAM, ...rise(ap(t, 41.7)) }}>4 KALIMAH<br /><span style={{ color: GOLD }}>× 3 KALI</span></div>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 72% 62%, rgba(255,226,160,${0.45 * hit}), rgba(255,226,160,0) 50%)` }} />
  </>;
};
const Apakah: React.FC<{ t: number }> = ({ t }) => {
  const k = ap(t, T.apakah, 0.6);
  return <>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 0%, rgba(2,6,16,${0.6 * k}) 70%)` }} />
    {[0, 1, 2].map((i) => { const r = ((t - T.apakah) * 0.6 + i / 3) % 1; return <div key={i} style={{ position: "absolute", left: 540 - 500 * r, top: 820 - 500 * r, width: 1000 * r, height: 1000 * r, borderRadius: "50%", border: `3px solid ${GOLD}`, opacity: (1 - r) * 0.6 * k }} />; })}
    <Kin t={t} at={T.apakah} text="APAKAH" size={110} top={640} />
    <Kin t={t} at={T.apakah + 0.4} text="ZIKIR ITU?" size={130} top={770} color={GOLD} glow />
  </>;
};
// ---------- the zikr card (user-supplied Arabic), phrase-synced to the recitation ----------
const AR = ["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ،", "عَدَدَ خَلْقِهِ،", "وَرِضَا نَفْسِهِ،", "وَزِنَةَ عَرْشِهِ،", "وَمِدَادَ كَلِمَاتِهِ"];
const LAT = ["Subhanallahi wa bihamdihi,", "‘adada khalqihi,", "wa ridha nafsihi,", "wa zinata ‘arsyihi,", "wa midada kalimatihi."];
const ROWS = [[0], [1, 2], [3, 4]];
const ZikirCard: React.FC<{ t: number; compact: number }> = ({ t, compact }) => {
  const Z = T.Z;
  const onK = (i: number) => lin(t, Z[i] - 0.2, Z[i] + 0.05, 0, 1) * (1 - lin(t, (i < 4 ? Z[i + 1] : Z[5] + 0.3) - 0.2, (i < 4 ? Z[i + 1] : Z[5] + 0.3) + 0.05, 0, 1)), seenK = (i: number) => lin(t, Z[i] - 0.2, Z[i] + 0.05, 0, 1);
  const fs = 74 - 30 * compact, top = 400 - 210 * compact;
  return <>
    <div style={{ position: "absolute", top: 180 - 200 * compact, left: 0, right: 0, textAlign: "center", opacity: cl(1 - compact) }}>
      <div style={{ ...JK, fontSize: 30, letterSpacing: "0.3em", color: TEAL }}>ZIKIR ISTIMEWA</div>
      <div style={{ ...JK, fontSize: 64, color: GOLD, textShadow: "0 0 30px rgba(242,193,78,0.5)" }}>RASULULLAH <span style={{ fontFamily: "Amiri", fontWeight: 400 }}>ﷺ</span></div>
    </div>
    <div style={{ position: "absolute", top, left: 40, right: 40, borderRadius: 40, padding: `${36 - 16 * compact}px 30px`, background: "linear-gradient(180deg, rgba(6,40,32,0.85), rgba(10,20,48,0.85))", border: `3px solid ${GOLD}`, boxShadow: "0 0 60px rgba(242,193,78,0.25), 0 30px 80px rgba(0,0,0,0.5)", textAlign: "center" }}>
      {ROWS.map((row, r) => <div key={r} dir="rtl" style={{ fontFamily: "AmiriQuran, Amiri", fontSize: fs, lineHeight: 1.75 - 0.15 * compact }}>
        {row.map((i) => { const on = onK(i); return <span key={i} style={{ margin: "0 10px", color: mix(CREAM, GOLD2, on), opacity: 0.32 + 0.68 * seenK(i), textShadow: `0 0 ${30 * on}px rgba(242,193,78,${0.9 * on})`, display: "inline-block", transform: `scale(${1 + 0.06 * on})` }}>{AR[i]}</span>; })}
      </div>)}
      <div style={{ height: 2, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`, margin: "14px 40px", opacity: 1 - compact }} />
      <div style={{ fontFamily: "Jakarta", fontWeight: 700, fontStyle: "italic", fontSize: 36, lineHeight: 1.45, opacity: cl(1 - compact * 1.5), height: 160 * (1 - compact), overflow: "hidden" }}>
        {LAT.map((l, i) => <span key={i} style={{ color: mix(CREAM, GOLD2, onK(i)), opacity: 0.35 + 0.65 * seenK(i) }}>{l} </span>)}
      </div>
    </div>
    <div style={{ position: "absolute", top: 1170, left: 60, right: 60, textAlign: "center", opacity: cl(1 - compact * 2) }}>
      <span style={{ display: "inline-block", padding: "14px 30px", borderRadius: 999, ...JK, fontSize: 32, color: NAVY, background: `linear-gradient(90deg, ${GOLD}, ${GOLD2})`, ...rise(ap(t, T.zikir + 0.8)) }}>Dibaca sebanyak tiga kali pada waktu pagi.</span>
      <div style={{ fontFamily: "Jakarta", fontWeight: 600, fontSize: 30, color: TEAL, marginTop: 22, ...rise(ap(t, T.zikir + 1.1)) }}>Sumber: Hadis riwayat Muslim, no. 2726</div>
    </div>
  </>;
};
const MK = [["Maha Suci Allah dan segala puji bagi-Nya,", "spark"], ["sebanyak bilangan makhluk-Nya,", "stars"], ["menurut kadar keredaan-Nya,", "glow"], ["seberat Arasy-Nya,", "scale"], ["dan sebanyak tinta kalimah-Nya.", "ink"]];
const MIcon: React.FC<{ k: string; t: number }> = ({ k, t }) => (
  <svg width={96} height={96} viewBox="-50 -50 100 100" style={{ overflow: "visible" }}>
    <circle r={46} fill="rgba(242,193,78,0.12)" stroke={GOLD} strokeWidth={3} />
    {k === "spark" && <path d="M0 -30 L8 -8 L30 0 L8 8 L0 30 L-8 8 L-30 0 L-8 -8Z" fill={GOLD2} transform={`rotate(${t * 20})`} />}
    {k === "stars" && Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={Math.cos(i * 2.4) * (8 + i * 2)} cy={Math.sin(i * 2.4) * (8 + i * 2)} r={2.5 + (i % 3)} fill={GOLD2} opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />)}
    {k === "glow" && <>{[0, 1, 2].map((i) => <circle key={i} r={10 + ((t * 14 + i * 10) % 30)} fill="none" stroke={GOLD2} strokeWidth={2} opacity={1 - ((t * 14 + i * 10) % 30) / 30} />)}<circle r={10} fill={GOLD2} /></>}
    {k === "scale" && <g stroke={GOLD2} strokeWidth={4} fill="none" strokeLinecap="round"><path d="M0 -26 V26 M-16 26 H16 M-28 -16 H28" /><path d="M-28 -16 L-36 6 H-20 Z M28 -16 L20 6 H36 Z" fill={GOLD2} /></g>}
    {k === "ink" && <g><path d="M-4 -30 C-4 -30 -22 -4 -22 8 C-22 20 -12 28 -2 28 C8 28 16 20 16 8 C16 -4 -4 -30 -4 -30Z" fill={GOLD2} /><path d="M10 -26 L28 -34 L22 -16Z" fill={GOLD} /></g>}
  </svg>
);
const Maksud: React.FC<{ t: number }> = ({ t }) => {
  const M = T.M;
  return <>
    <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center", ...JK, fontSize: 30, letterSpacing: "0.3em", color: TEAL, ...rise(ap(t, T.maksud + 0.1)) }}>MAKSUDNYA</div>
    {MK.map(([txt, ic], i) => { const k = ap(t, M[i] - 0.2, 0.5), on = lin(t, M[i] - 0.25, M[i] + 0.05, 0, 1) * (1 - lin(t, M[i + 1] - 0.25, M[i + 1] + 0.05, 0, 1));
      return <div key={i} style={{ position: "absolute", left: 70, right: 60, top: 630 + i * 168, display: "flex", alignItems: "center", gap: 26, ...rise(k, 40) }}>
        <div style={{ flex: "none", transform: `scale(${0.94 + 0.14 * on})`, filter: `drop-shadow(0 0 ${16 * on}px rgba(242,193,78,${0.8 * on}))` }}><MIcon k={ic} t={t} /></div>
        <div style={{ ...JK, fontSize: 42, lineHeight: 1.18, color: mix(CREAM, GOLD2, on), opacity: 0.75 + 0.25 * Math.max(on, lin(t, M[i + 1] - 0.25, M[i + 1] + 0.05, 0, 1)), textShadow: `0 0 ${24 * on}px rgba(242,193,78,0.5)` }}>{txt}</div>
      </div>; })}
  </>;
};
const Subhan: React.FC<{ t: number }> = ({ t }) => {
  const b = sp(t, 70.12, { damping: 9 }), k1 = ap(t, 71.3, 0.5), k2 = ap(t, 73.9, 0.5);
  return <>
    {[0, 1, 2].map((i) => { const r = lin(t, 70.1 + i * 0.2, 71.6 + i * 0.2, 0, 1, ease); return <div key={i} style={{ position: "absolute", left: 540 - 520 * r, top: 420 - 520 * r, width: 1040 * r, height: 1040 * r, borderRadius: "50%", border: `4px solid ${GOLD}`, opacity: (1 - r) * 0.8 }} />; })}
    <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", ...JK, fontSize: 122, color: GOLD, textShadow: "0 0 60px rgba(242,193,78,0.8)", opacity: cl(b * 2), transform: `scale(${Math.min(1.2, 0.4 + 0.6 * b)})` }}>SUBHANALLAH!</div>
    <div style={{ position: "absolute", top: 620, left: 60, right: 60, display: "flex", gap: 34 }}>
      {[{ k: k1, a: "RINGKAS", b: "di lidah", ic: "feather" }, { k: k2, a: "BESAR", b: "nilainya di sisi Allah", ic: "gem" }].map((c, i) => (
        <div key={i} style={{ flex: 1, height: 520, borderRadius: 36, background: "linear-gradient(180deg, rgba(6,40,32,0.85), rgba(10,20,48,0.85))", border: `3px solid ${i ? GOLD : "rgba(242,193,78,0.5)"}`, ...rise(c.k, 50),
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, boxShadow: i ? `0 0 ${60 * c.k}px rgba(242,193,78,0.4)` : "none" }}>
          {c.ic === "feather"
            ? <svg width={170} height={170} viewBox="-50 -50 100 100" style={{ transform: `translateY(${Math.sin(t * 2) * 10}px) rotate(${Math.sin(t * 1.5) * 10}deg)` }}><path d="M30 -40 C-10 -30 -30 0 -32 36 C-10 20 20 0 30 -40Z" fill={CREAM} opacity={0.9} /><path d="M30 -40 L-34 40" stroke={GOLD} strokeWidth={3} /></svg>
            : <svg width={170} height={170} viewBox="-50 -50 100 100" style={{ filter: "drop-shadow(0 0 20px rgba(242,193,78,0.9))", transform: `scale(${1 + 0.05 * Math.sin(t * 3)})` }}><path d="M-30 -14 L-16 -32 L16 -32 L30 -14 L0 36Z" fill={GOLD} /><path d="M-30 -14 H30 M-16 -32 L-6 -14 L0 36 M16 -32 L6 -14 L0 36" stroke={GOLD2} strokeWidth={2.5} fill="none" /></svg>}
          <div style={{ ...JK, fontSize: 60, color: i ? GOLD : CREAM }}>{c.a}</div>
          <div style={{ fontFamily: "Jakarta", fontWeight: 700, fontSize: 32, color: CREAM, textAlign: "center", padding: "0 20px", opacity: 0.85 }}>{c.b}</div>
        </div>))}
    </div>
  </>;
};
const Scroll: React.FC<{ t: number }> = ({ t }) => {
  const u = t - T.scroll, out = lin(t, T.minit - 0.3, T.minit + 0.4, 0, 1, inout), sc = (u * 900) % 2400;
  return <>
    <div style={{ position: "absolute", left: 540 - 220 - out * 700, top: 470, width: 440, height: 860, borderRadius: 60, background: "#05080f", border: "10px solid #2a3550", boxShadow: "0 30px 90px rgba(0,0,0,0.6), 0 0 60px rgba(255,107,107,0.15)", overflow: "hidden", transform: `rotate(${-6 + Math.sin(u) * 1.5}deg)`, opacity: cl(1 - out) }}>
      {Array.from({ length: 14 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 22, right: 22, top: 30 + i * 200 - sc + (i * 200 - sc < -220 ? 2800 : 0), height: 180, borderRadius: 20, background: `hsl(${(i * 47) % 360} 35% ${22 + (i % 3) * 6}%)` }}>
        <div style={{ position: "absolute", left: 16, top: 16, width: 46, height: 46, borderRadius: "50%", background: "rgba(255,255,255,0.25)" }} />
        <div style={{ position: "absolute", left: 76, top: 24, width: 180, height: 12, borderRadius: 6, background: "rgba(255,255,255,0.3)" }} />
        <div style={{ position: "absolute", left: 16, right: 16, bottom: 16, height: 80, borderRadius: 12, background: "rgba(255,255,255,0.12)" }} />
      </div>)}
    </div>
    <div style={{ position: "absolute", left: 700 - out * 300, top: 560, opacity: cl(1 - out) }}><Clock r={130} h={8 + u * 3} face="#2a0e14" /></div>
    <Kin t={t} at={77.9} text="BERJAM-JAM" size={96} top={250} color="#ff8a7a" exit={T.minit} />
    <div style={{ position: "absolute", top: 370, left: 0, right: 0, textAlign: "center", fontFamily: "Jakarta", fontWeight: 700, fontSize: 40, color: CREAM, opacity: cl(ap(t, 79.2) * (1 - out)) }}>untuk scroll media sosial…</div>
  </>;
};
const Minit: React.FC<{ t: number }> = ({ t }) => {
  const k = ap(t, T.minit + 0.1, 0.6), sweep = lin(t, 82.3, 84.6, 0, 0.92, inout), R = 230;
  return <>
    <Kin t={t} at={82.3} text="< 1 MINIT" size={130} top={240} color={GOLD} glow />
    <div style={{ position: "absolute", left: 540 - R - 30, top: 560, width: (R + 30) * 2, height: (R + 30) * 2, opacity: cl(k), transform: `scale(${0.7 + 0.3 * k})` }}>
      <svg width={(R + 30) * 2} height={(R + 30) * 2} viewBox={`${-R - 30} ${-R - 30} ${(R + 30) * 2} ${(R + 30) * 2}`} style={{ overflow: "visible", filter: "drop-shadow(0 0 30px rgba(242,193,78,0.6))" }}>
        <circle r={R} fill="rgba(6,40,32,0.7)" stroke="rgba(242,193,78,0.25)" strokeWidth={22} />
        <circle r={R} fill="none" stroke={GOLD} strokeWidth={22} strokeLinecap="round" strokeDasharray={`${2 * Math.PI * R * sweep} 9999`} transform="rotate(-90)" />
        {Array.from({ length: 60 }).map((_, i) => { const a = (i / 60) * Math.PI * 2; return <line key={i} x1={Math.sin(a) * (R - 30)} y1={-Math.cos(a) * (R - 30)} x2={Math.sin(a) * (R - (i % 5 ? 38 : 48))} y2={-Math.cos(a) * (R - (i % 5 ? 38 : 48))} stroke={GOLD2} strokeWidth={i % 5 ? 2 : 4} opacity={0.6} />; })}
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ transform: "scale(1.2)", filter: "drop-shadow(0 0 20px rgba(255,226,160,0.7))" }}><Tasbih r={80} t={t * 1.5} /></div></div>
    </div>
    <div style={{ position: "absolute", top: 1150, left: 0, right: 0, textAlign: "center", ...JK, fontSize: 48, color: CREAM, ...rise(ap(t, 84.1)) }}>untuk <span style={{ color: GOLD }}>mengingati Allah</span></div>
  </>;
};
const Amal: React.FC<{ t: number }> = ({ t }) => {
  const u = t - T.amal, light = lin(u, 0, 3.5, 0.15, 1, inout);
  return <AbsoluteFill>
    <Sky light={light} horizon={60} />
    <Sun x={540} y={1150 - 280 * lin(u, 0, 5, 0, 1, inout)} r={90} o={light} />
    <Beams t={t} x={540} y={1150 - 280 * lin(u, 0, 5, 0, 1, inout)} o={0.5 * light} a0={20} a1={160} n={9} len={1300} />
    <Ridge y={1180} amp={60} color={mix("#06231c", "#0f4a3a", light)} seed={2} />
    <div style={{ position: "absolute", left: 540 - 220, top: 1060 }}><Mosque w={440} color={mix("#041510", "#0a3a2e", light)} glow={0.3 * light} /></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, height: 600, background: "linear-gradient(180deg, #04150f, #020a08)" }} />
    <Kin t={t} at={87.9} text="SETIAP PAGI" size={110} top={200} color={GOLD} glow />
    <div style={{ position: "absolute", top: 380, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 40 }}>
      {[89.4, 90.0, 90.6].map((a, i) => { const k = sp(t, a, { damping: 10 }); return <div key={i} style={{ width: 170, height: 170, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", ...JK, fontSize: 90,
        background: k > 0 ? `radial-gradient(circle at 35% 30%, #fffbe6, ${GOLD2} 40%, ${GOLD})` : "rgba(10,20,48,0.5)", color: k > 0 ? NAVY : "rgba(242,193,78,0.5)", border: `4px solid ${GOLD}`,
        transform: `scale(${0.8 + 0.2 * Math.min(1.2, k)})`, boxShadow: k > 0 ? "0 0 60px rgba(242,193,78,0.8)" : "none", opacity: cl(ap(t, 88.9 + i * 0.1)) }}>{i + 1}</div>; })}
    </div>
    <div style={{ position: "absolute", top: 600, left: 0, right: 0, textAlign: "center", ...JK, fontSize: 52, color: CREAM, ...rise(ap(t, 89.2)), textShadow: "0 4px 20px rgba(0,0,0,0.6)" }}>BACA <span style={{ color: GOLD }}>3 KALI</span></div>
    <Dust t={t} n={40} amount={light} />
  </AbsoluteFill>;
};
const Semoga: React.FC<{ t: number }> = ({ t }) => {
  const u = t - T.semoga, tilt = lin(u, 0.3, 2.8, 0, 16, inout) + Math.sin(t * 1.6) * 0.6;
  return <>
    <Beams t={t} x={540} y={-100} o={0.7} a0={70} a1={110} n={8} len={1900} />
    <Kin t={t} at={94.4} text="PEMBERAT TIMBANGAN" size={74} top={200} color={GOLD} glow />
    <Kin t={t} at={95.6} text="AMAL KITA" size={92} top={290} />
    <Mizan y={640} w={760} tilt={tilt} glow={0.8}
      left={<div style={{ marginBottom: 14, opacity: 0.8 }}><svg width={90} height={90} viewBox="-50 -50 100 100"><path d="M30 -40 C-10 -30 -30 0 -32 36 C-10 20 20 0 30 -40Z" fill={CREAM} /></svg></div>}
      right={<div style={{ display: "flex", gap: 6, marginBottom: 10 }}>{[0, 1, 2, 3].map((i) => <Tile key={i} w={58} k={ap(u + T.semoga, T.semoga + 0.2 + i * 0.12)} label="✦" />)}</div>} />
    <Dust t={t} n={70} amount={1} rise={40} />
  </>;
};

// ---------- subtitles: chunk on screen, the spoken word lights up ----------
type W = [number, string, number];
const Subs: React.FC<{ t: number }> = ({ t }) => {
  const L = LINES as W[][];
  return <>{L.map((r, idx) => {
    const st = r[0][0] - 0.12, nx = L[idx + 1] ? Math.min(L[idx + 1][0][0] - 0.12, r[r.length - 1][0] + 1.6) : r[r.length - 1][0] + 1.6;
    if (t < st - 0.05 || t > nx + 0.25) return null;
    const k = ap(t, st, 0.25), ko = 1 - lin(t, nx - 0.02, nx + 0.2, 0, 1);
    return <div key={idx} style={{ position: "absolute", left: 50, right: 50, top: 1390, textAlign: "center", opacity: cl(k * ko), transform: `translateY(${(1 - k) * 16 - (1 - ko) * 14}px)` }}>
      <div style={{ display: "inline-block", padding: "14px 26px", borderRadius: 26, background: "rgba(4,12,24,0.55)" }}>
        {r.map(([at, w, key], j) => { const nxt = r[j + 1] ? r[j + 1][0] : 1e9, on = lin(t, at - 0.08, at + 0.04, 0, 1) * (1 - lin(t, nxt - 0.08, nxt + 0.04, 0, 1)), seen = lin(t, at - 0.08, at + 0.04, 0, 1);
          const c = key === 2 ? GOLD : key === 1 ? "#ff8a7a" : CREAM;
          return <span key={j} style={{ display: "inline-block", margin: "0 8px", ...JK, fontSize: 54, lineHeight: 1.25, color: c, opacity: 0.42 + 0.58 * seen, transform: `scale(${1 + 0.08 * on})`,
            textShadow: `0 0 ${22 * on}px ${key === 1 ? "rgba(255,138,122,0.6)" : "rgba(242,193,78,0.6)"}, 0 4px 14px rgba(0,0,0,0.6)`, borderBottom: `5px solid ${key === 1 ? `rgba(255,138,122,${on})` : `rgba(242,193,78,${on})`}` }}><Saw s={w} /></span>; })}
      </div>
    </div>;
  })}</>;
};

// ---------- timeline ----------
const SEG: [number, number, React.FC<{ t: number }>, boolean][] = [   // start, end, scene, own background?
  [0, T.q, Hook, false], [T.q, T.room, Question, false], [T.room, T.kalimah, Room, true], [T.kalimah, T.timbang, Kalimah, false], [T.timbang, T.apakah, Timbang, false],
  [T.apakah, T.zikir, Apakah, false], [T.subhan, T.scroll, Subhan, false], [T.scroll, T.minit, Scroll, false], [T.minit, T.amal, Minit, false], [T.amal, T.semoga, Amal, true], [T.semoga, T.outro, Semoga, false],
];
export const Video: React.FC = () => {
  useFonts();
  const t = useCurrentFrame() / FPS, X = 0.45;
  const warm = lin(t, T.subhan, T.subhan + 1, 0, 0.6) * (1 - lin(t, T.scroll - 0.3, T.scroll + 0.3, 0, 1)) + lin(t, T.semoga - 0.4, T.semoga + 0.4, 0, 0.7);
  const zk = t >= T.zikir - X && t < T.subhan + X, compact = lin(t, T.maksud - 0.1, T.maksud + 0.6, 0, 1, inout);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Base t={t} warm={warm} />
      {SEG.map(([a, b, S], i) => {
        if (t < a - X || t > b + X) return null;
        const kin = a === 0 ? 1 : lin(t, a - X, a + 0.05, 0, 1, inout), kout = lin(t, b - 0.05, b + X, 0, 1, inout);
        return <AbsoluteFill key={i} style={{ opacity: cl(kin * (1 - kout)), transform: `scale(${1 + 0.05 * (1 - kin) - 0.04 * kout})`, isolation: "isolate" }}><S t={t} /></AbsoluteFill>;
      })}
      {zk && <AbsoluteFill style={{ opacity: cl(lin(t, T.zikir - X, T.zikir + 0.1, 0, 1) * (1 - lin(t, T.subhan - 0.05, T.subhan + X, 0, 1))), isolation: "isolate" }}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, rgba(242,193,78,0.10), rgba(2,6,16,0.55) 70%)" }} />
        <ZikirCard t={t} compact={compact} />
        {t >= T.maksud - 0.2 && <Maksud t={t} />}
      </AbsoluteFill>}
      {t < T.outro && <AbsoluteFill style={{ opacity: cl(1 - lin(t, T.zikir - 0.4, T.zikir, 0, 1) + lin(t, T.subhan - 0.2, T.subhan + 0.1, 0, 1)) }}><Subs t={t} /></AbsoluteFill>}
      {t >= T.outro - 0.45 && <AbsoluteFill style={{ isolation: "isolate", opacity: cl(lin(t, T.outro - 0.45, T.outro + 0.05, 0, 1)) }}><Outro t={t} /></AbsoluteFill>}
      <Audio src={staticFile("mix.wav")} />
    </AbsoluteFill>
  );
};
export { rand };
