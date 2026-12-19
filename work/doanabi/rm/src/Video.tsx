// "Doa Yang Menyelamatkan Para Nabi" — kinetic card carousel (no voice-over, music only).
// Midnight-navy & gold, an animated icon medallion per du'a (symbols only: never a depiction of any prophet).
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FPS, lin, rand, useFonts } from "./brand";
import { ease, inout, mix } from "./kit";
import { Outro } from "./Outro";
import { CLOSE, DUAS, Dua } from "./data";
import { SCENES, DUA_AT } from "./Roleplay";
import TJ from "./timing.json";
const T = TJ as unknown as Record<string, number>;
export const DURATION = T.END;
const GOLD = "#e8c06a", CREAM = "#fbf3df", INK = "#0b1430";
const cl = (o: number) => Math.min(0.999, Math.max(0, o));

// ---------- background: night gradient, slow star lattice, drifting dust ----------
const Star8: React.FC<{ x: number; y: number; r: number; o: number; rot: number }> = ({ x, y, r, o, rot }) => (
  <svg width={r * 2} height={r * 2} viewBox="-50 -50 100 100" style={{ position: "absolute", left: x - r, top: y - r, opacity: o, transform: `rotate(${rot}deg)` }}>
    <path d="M0 -46 L12 -12 L46 0 L12 12 L0 46 L-12 12 L-46 0 L-12 -12Z M-33 -33 L-5 -12 L33 -33 L12 -5 L33 33 L5 12 L-33 33 L-12 5Z" fill="none" stroke={GOLD} strokeWidth={2} />
  </svg>
);
const BG: React.FC<{ t: number; hue: string }> = ({ t, hue }) => (
  <AbsoluteFill style={{ background: `radial-gradient(120% 70% at 50% 26%, ${hue} 0%, #12204a 38%, ${INK} 78%)` }}>
    {Array.from({ length: 18 }).map((_, i) => (
      <Star8 key={i} x={(i % 6) * 216 + (Math.floor(i / 6) % 2) * 108 - 20} y={Math.floor(i / 6) * 760 - 80 + ((t * 6) % 760)} r={70} o={0.07} rot={t * 4 + i * 10} />
    ))}
    {Array.from({ length: 50 }).map((_, i) => {
      const z = 0.3 + rand(i + 3) * 0.7, x = (rand(i) * 1140 + Math.sin(t * 0.3 + i) * 30) % 1140 - 30, y = 1960 - ((rand(i + 40) * 2000 + t * 22 * z) % 2000), s = 2 + z * 4;
      return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: "50%", background: i % 4 ? "#ffe6a8" : "#fff", opacity: 0.12 + 0.4 * z * (0.6 + 0.4 * Math.sin(t * 2 + i)), boxShadow: `0 0 ${s * 3}px #e8c06a` }} />;
    })}
  </AbsoluteFill>
);

// ---------- animated icons (viewBox -100..100) ----------
const Waves: React.FC<{ t: number; y: number; c?: string }> = ({ t, y, c = "#7fb6d9" }) => (
  <>{[0, 1, 2].map((k) => <path key={k} d={Array.from({ length: 25 }).map((_, i) => `${i ? "L" : "M"}${-80 + i * 6.7} ${y + k * 12 + Math.sin(i * 0.8 + t * 3 + k) * 4}`).join(" ")} fill="none" stroke={c} strokeWidth={3} opacity={0.9 - k * 0.25} strokeLinecap="round" />)}</>
);
const Icon: React.FC<{ kind: string; t: number; u: number }> = ({ kind, t, u }) => {
  const s = Math.sin(t * 2);
  switch (kind) {
    case "leaf": {
      const d = (u * 0.8) % 1.6;
      return <g><g transform={`rotate(${-35 + s * 6} -40 50)`}><path d="M-40 50 C-40 0 10 -50 60 -50 C60 0 20 50 -40 50Z" fill="#9cc9a6" stroke="#4f8a62" strokeWidth={4} /><path d="M-40 50 L45 -35" stroke="#4f8a62" strokeWidth={3} /></g>
        <path d={`M40 ${20 + d * 40} q-9 14 0 18 q9 -4 0 -18Z`} fill="#8fd0ef" opacity={1 - lin(d, 1.1, 1.6, 0, 1)} /></g>;
    }
    case "whale": return <g>
      <circle cx={-6} cy={-6} r={22 + 4 * s} fill="#ffe7a0" opacity={0.35} /><path d="M-78 10 C-70 -40 30 -48 52 -8 L78 -34 L70 2 L82 26 L52 10 C40 40 -60 46 -78 10Z" fill="#4f7fa8" transform={`translate(0 ${s * 3})`} />
      <circle cx={-6} cy={-6} r={8} fill="#fff4c4" /><Waves t={t} y={30} /></g>;
    case "well": return <g>
      <g transform={`rotate(${s * 2} -40 60)`}><rect x={-44} y={-10} width={8} height={70} fill="#8a5a3a" /><circle cx={-40} cy={-30} r={30} fill="#86b98f" /><circle cx={-62} cy={-10} r={20} fill="#9cc9a6" /><circle cx={-18} cy={-10} r={20} fill="#9cc9a6" /></g>
      <rect x={10} y={10} width={56} height={50} fill="none" stroke={GOLD} strokeWidth={5} /><path d="M10 -30 L66 -30 M18 -30 L18 10 M58 -30 L58 10" stroke={GOLD} strokeWidth={5} />
      <path d={`M38 -30 L38 ${-14 + s * 6}`} stroke="#c9a24a" strokeWidth={2} /><rect x={31} y={-14 + s * 6} width={14} height={12} fill="#c9a24a" /><path d="M-80 60 L80 60" stroke={GOLD} strokeWidth={4} /></g>;
    case "ark": return <g>
      <g transform={`translate(0 ${s * 5}) rotate(${s * 3})`}><path d="M-66 0 L66 0 L50 30 L-50 30Z" fill="#c9a07a" stroke="#8a6a4a" strokeWidth={3} /><rect x={-30} y={-34} width={60} height={34} fill="#f0dcc0" stroke="#8a6a4a" strokeWidth={3} />
        <path d="M-40 -34 L0 -56 L40 -34Z" fill="#a8805a" />{[-14, 0, 14].map((x) => <circle key={x} cx={x} cy={-17} r={4} fill="#8a6a4a" />)}</g>
      <Waves t={t} y={34} /></g>;
    case "spring": {
      const drops = Array.from({ length: 8 }).map((_, i) => { const p = (u * 0.9 + i / 8) % 1; const a = -1 + (i % 4) * 0.66; return [a * 50 * p, -70 * Math.sin(p * Math.PI) + 40 * p, 1 - p]; });
      return <g><path d="M0 50 Q0 -10 -10 -40 M0 50 Q0 -20 0 -55 M0 50 Q0 -10 10 -40" stroke="#6fb3d6" strokeWidth={5} fill="none" strokeLinecap="round" />
        {drops.map(([x, y, o], i) => <path key={i} d={`M${x} ${y - 8} q-6 10 0 13 q6 -3 0 -13Z`} fill="#8fd0ef" opacity={o} />)}<path d="M-80 52 L80 52" stroke={GOLD} strokeWidth={4} /></g>;
    }
    case "fire": {
      const cool = lin(u, 1.4, 2.6, 0, 1, inout), f = 1 - cool;
      return <g>
        <g transform={`translate(-20 50) scale(${0.25 + 0.75 * f})`}><path d={`M-40 0 C-50 -40 -20 -60 -10 ${-100 + s * 8} C0 -60 30 -50 30 0Z`} fill="#f29a4a" /><path d={`M-20 0 C-26 -26 -8 -40 0 ${-66 - s * 6} C6 -40 18 -30 14 0Z`} fill="#ffd27a" /></g>
        {[[20, 20, "#f4a6c0"], [46, 4, "#ffd166"], [60, 30, "#c7a2ff"], [34, 40, "#ffffff"], [-30, 30, "#f4a6c0"], [-56, 14, "#ffd166"]].map(([x, y, c], i) => {
          const k = lin(cool, i / 8, i / 8 + 0.5, 0, 1, ease);
          return <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><path d={`M0 0 L0 ${50 - (y as number)}`} stroke="#6aa86f" strokeWidth={3} />{[0, 1, 2, 3, 4].map((p) => <circle key={p} cx={Math.cos(p * 1.256) * 9} cy={Math.sin(p * 1.256) * 9} r={7} fill={c as string} />)}<circle r={5} fill="#ffd166" /></g>;
        })}
        <path d="M-80 52 L80 52" stroke={GOLD} strokeWidth={4} /></g>;
    }
    case "mihrab": return <g>
      <path d="M-46 60 L-46 -10 C-46 -50 -20 -62 0 -78 C20 -62 46 -50 46 -10 L46 60" fill="none" stroke={GOLD} strokeWidth={6} /><path d="M-80 60 L80 60" stroke={GOLD} strokeWidth={4} />
      <path d="M0 -78 L0 -40" stroke="#c9a24a" strokeWidth={2} /><circle cx={0} cy={-10} r={26 + 6 * s} fill="#ffd27a" opacity={0.3} />
      <path d="M0 -40 L14 -22 L14 2 L0 18 L-14 2 L-14 -22Z" fill="#ffd27a" stroke="#c9a24a" strokeWidth={3} /><circle cx={0} cy={-10} r={5} fill="#fff8e0" /></g>;
    case "shirt": return <g>
      <path d="M-30 -56 Q0 -36 30 -56 L72 -32 L56 0 L40 -8 L40 60 L-40 60 L-40 -8 L-56 0 L-72 -32Z" fill="none" stroke={GOLD} strokeWidth={6} strokeLinejoin="round" />
      {[[-60, -66, 0], [66, -10, 1], [-66, 40, 2], [60, 50, 3]].map(([x, y, i]) => { const k = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7); return <path key={i} transform={`translate(${x} ${y}) scale(${0.5 + 0.7 * k})`} d="M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3Z" fill="#ffd27a" opacity={k} />; })}</g>;
    case "moon": return <g>
      <circle cx={0} cy={0} r={46 + 3 * s} fill="#ffd27a" opacity={0.18} /><path d="M10 -50 A50 50 0 1 0 40 30 A40 40 0 1 1 10 -50Z" fill={GOLD} />
      <path transform={`translate(34 -8) scale(${1 + 0.15 * s})`} d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4Z" fill="#fff1c0" /></g>;
  }
  return null;
};
const Medallion: React.FC<{ kind: string; t: number; u: number; size: number; k?: number }> = ({ kind, t, u, size, k = 1 }) => (
  <div style={{ position: "relative", width: size, height: size, opacity: cl(k * 1.5), transform: `scale(${0.6 + 0.4 * k})` }}>
    <div style={{ position: "absolute", inset: -size * 0.22, opacity: 0.5 }}><Star8 x={size * 0.72} y={size * 0.72} r={size * 0.72} o={0.6} rot={t * 8} /></div>
    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 50% 40%, #fffaf0 0%, #f6e8c8 100%)", border: `5px solid ${GOLD}`,
      boxShadow: `0 0 0 8px rgba(232,192,106,0.18), 0 0 60px rgba(232,192,106,0.35)` }} />
    <svg width={size} height={size} viewBox="-100 -100 200 200" style={{ position: "absolute", inset: 0 }}><Icon kind={kind} t={t} u={u} /></svg>
  </div>
);
const Divider: React.FC<{ k: number }> = ({ k }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, opacity: cl(k) }}>
    <div style={{ width: 120 * k, height: 3, background: GOLD, borderRadius: 2 }} /><div style={{ width: 14, height: 14, background: GOLD, transform: "rotate(45deg)" }} /><div style={{ width: 120 * k, height: 3, background: GOLD, borderRadius: 2 }} />
  </div>
);
const appear = (u: number, at: number, d = 0.45) => lin(u, at, at + d, 0, 1, ease);
const rise = (k: number, px = 24): React.CSSProperties => ({ opacity: cl(k), transform: `translateY(${(1 - k) * px}px)` });

const Dots: React.FC<{ t: number }> = ({ t }) => {
  const cur = (t - T.card0) / T.block;
  return <div style={{ position: "absolute", left: 0, right: 0, top: 1660, display: "flex", justifyContent: "center", gap: 14, opacity: cl(lin(t, T.card0 - 0.3, T.card0 + 0.3, 0, 1) * (1 - lin(t, T.close - 0.4, T.close, 0, 1))) }}>
    {DUAS.map((_, i) => { const on = Math.max(0, 1 - Math.abs(cur - i - 0.5) * 2); return <div key={i} style={{ width: 16 + 34 * on, height: 16, borderRadius: 8, background: cur > i ? GOLD : "rgba(232,192,106,0.3)" }} />; })}
  </div>;
};

// ---------- hook ----------
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const icons = ["leaf", "whale", "well", "ark", "spring", "fire", "mihrab", "shirt"];
  return (
    <AbsoluteFill style={{ alignItems: "center", textAlign: "center" }}>
      <div style={{ position: "absolute", top: 260, left: 80, right: 80, ...rise(appear(t, 0.1, 0.6)), fontFamily: "Jakarta", fontWeight: 500, fontSize: 38, lineHeight: 1.35, color: "rgba(251,243,223,0.75)" }}>
        Bila tiada lagi yang mampu membantu,<br />para nabi <span style={{ color: GOLD, fontWeight: 800 }}>berdoa.</span></div>
      <div style={{ position: "absolute", top: 430, left: 60, right: 60, fontFamily: "Jakarta", fontWeight: 800, fontSize: 92, lineHeight: 1.04, color: CREAM, textShadow: "0 0 40px rgba(232,192,106,0.3)" }}>
        {["Doa Yang", "Menyelamatkan", "Para Nabi"].map((w, i) => <div key={i} style={rise(appear(t, 0.6 + i * 0.22, 0.5), 40)}>{w}</div>)}</div>
      <div style={{ position: "absolute", top: 760, left: 60, right: 60, ...rise(appear(t, 1.4)), fontFamily: "Jakarta", fontWeight: 800, fontSize: 44, color: GOLD }}>& bila kau boleh mengamalkannya</div>
      <div style={{ position: "absolute", top: 880, left: 0, right: 0 }}><Divider k={appear(t, 1.6)} /></div>
      <div style={{ position: "absolute", top: 1000, left: 80, right: 80, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", rowGap: 46, justifyItems: "center" }}>
        {icons.map((k, i) => <Medallion key={k} kind={k} t={t} u={t} size={196} k={lin(t, 1.7 + i * 0.12, 2.2 + i * 0.12, 0, 1, ease)} />)}
      </div>
    </AbsoluteFill>
  );
};

// ---------- closing ----------
const Close: React.FC<{ t: number }> = ({ t }) => {
  const u = t - T.close;
  return (
    <AbsoluteFill style={{ alignItems: "center", textAlign: "center" }}>
      <div style={{ position: "absolute", top: 300 }}><Medallion kind="moon" t={t} u={u} size={240} k={appear(u, 0.0, 0.6)} /></div>
      <div dir="rtl" style={{ position: "absolute", top: 600, left: 60, right: 60, opacity: cl(appear(u, 0.3, 0.6)), fontFamily: "AmiriQuran, Amiri", fontSize: 80, lineHeight: 1.6, color: "#fff6dc", textShadow: "0 0 30px rgba(255,220,150,0.4)" }}>{CLOSE.ar}</div>
      <div style={{ position: "absolute", top: 790, left: 80, right: 80, ...rise(appear(u, 0.7)), fontFamily: "Jakarta", fontWeight: 700, fontSize: 40, lineHeight: 1.3, color: CREAM }}>
        <span style={{ color: GOLD }}>Maksud: </span>{CLOSE.maksud}<div style={{ fontWeight: 500, fontSize: 26, color: "#8fe3d0", marginTop: 8 }}>{CLOSE.ref}</div></div>
      <div style={{ position: "absolute", top: 1010, left: 0, right: 0 }}><Divider k={appear(u, 1.1)} /></div>
      <div style={{ position: "absolute", top: 1070, left: 80, right: 80, ...rise(appear(u, 1.3)), fontFamily: "Jakarta", fontWeight: 800, fontSize: 50, lineHeight: 1.22, color: CREAM }}>
        Tuhan yang sama yang memperkenankan doa mereka, mendengar doamu saat ini.</div>
      <div style={{ position: "absolute", top: 1300, left: 80, right: 80, ...rise(appear(u, 2.0)), fontFamily: "Jakarta", fontWeight: 800, fontSize: 46, color: GOLD }}>Doa mana yang kau perlukan hari ini?</div>
    </AbsoluteFill>
  );
};

// ---------- role-play overlay: the situation, then the du'a itself ON the scene, then Allah's answer ----------
export const AR_AT = 4.1, MK_AT = 4.7, ANS_AT = 8.9;
const SceneText: React.FC<{ d: Dua; i: number; u: number }> = ({ d, i, u }) => {
  const words = (d.tag.charAt(0) + d.tag.slice(1).toLowerCase() + "…").split(" "), swap = lin(u, DUA_AT - 0.1, DUA_AT + 0.35, 0, 1);
  const long = d.ar.length > 45, ar = appear(u, AR_AT, 0.6), mk = appear(u, MK_AT) * (1 - lin(u, ANS_AT - 0.3, ANS_AT, 0, 1)), an = appear(u, ANS_AT, 0.5);
  return <>
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(6,10,24,${0.75 + 0.1 * swap}) 0%, rgba(6,10,24,${0.45 + 0.25 * swap}) ${22 + 10 * swap}%, rgba(6,10,24,0) ${36 + 12 * swap}%)` }} />
    <div style={{ position: "absolute", top: 170, left: 0, right: 0, textAlign: "center", ...rise(appear(u, 0.05)), fontFamily: "Jakarta", fontWeight: 700, fontSize: 26, letterSpacing: "0.3em", color: "rgba(251,243,223,0.7)" }}>DOA PARA NABI · {i + 1}/8</div>
    <div style={{ position: "absolute", top: 240, left: 70, right: 70, textAlign: "center", opacity: cl(1 - swap), transform: `translateY(${-swap * 30}px)` }}>
      {words.map((w, j) => { const k = appear(u, 0.2 + j * 0.14, 0.35); return <span key={j} style={{ display: "inline-block", margin: "0 10px", fontFamily: "Jakarta", fontWeight: 800, fontSize: 76, lineHeight: 1.15,
        color: j >= 2 ? GOLD : CREAM, opacity: cl(k), transform: `translateY(${(1 - k) * 30}px) scale(${0.85 + 0.15 * k})`, textShadow: "0 6px 30px rgba(0,0,0,0.6)" }}>{w}</span>; })}
    </div>
    <div style={{ position: "absolute", top: 225, left: 50, right: 50, textAlign: "center", opacity: cl(swap), transform: `translateY(${(1 - swap) * 30}px)`, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ fontFamily: "Jakarta", fontWeight: 800, fontSize: 30, letterSpacing: "0.12em", color: GOLD, opacity: 0.85 }}>{d.tag}</div>
      <div style={{ fontFamily: "Jakarta", fontWeight: 800, fontSize: 52, lineHeight: 1.1, color: CREAM, textShadow: "0 0 30px rgba(232,192,106,0.35)" }}><span style={{ color: GOLD }}>{d.name}</span> berdoa:</div>
      <div dir="rtl" style={{ opacity: cl(ar), filter: `blur(${(1 - ar) * 8}px)`, fontFamily: "AmiriQuran, Amiri", fontSize: long ? 50 : 58, lineHeight: 1.65, color: "#fff6dc", marginTop: 4,
        textShadow: "0 0 24px rgba(255,220,150,0.4), 0 4px 20px rgba(0,0,0,0.7)", maxWidth: 960 }}>{d.ar}</div>
      <div style={{ display: "grid", width: "100%", marginTop: 6 }}>
        <div style={{ gridArea: "1/1", ...rise(mk), fontFamily: "Jakarta", fontWeight: 700, fontSize: 33, lineHeight: 1.34, color: CREAM, textShadow: "0 4px 20px rgba(0,0,0,0.8)", padding: "0 20px" }}>
          <span style={{ color: GOLD, fontWeight: 800 }}>Maksud: </span>{d.maksud}
          <div style={{ fontWeight: 500, fontSize: 25, color: "#8fe3d0", marginTop: 6 }}>{d.ref}</div>
        </div>
        <div style={{ gridArea: "1/1", ...rise(an, 30), alignSelf: "start", borderRadius: 26, padding: "18px 30px 16px", background: "rgba(20,24,40,0.72)", border: `2px solid rgba(232,192,106,0.7)`, boxShadow: "0 0 40px rgba(232,192,106,0.25)" }}>
          <div style={{ fontFamily: "Jakarta", fontWeight: 800, fontSize: 26, letterSpacing: "0.16em", color: GOLD }}>JAWAPAN ALLAH{d.ringkas ? <span style={{ letterSpacing: "0.04em", fontWeight: 500, color: "rgba(251,243,223,0.6)" }}> · maksud ringkas</span> : null}</div>
          <div style={{ fontFamily: "Jakarta", fontWeight: 600, fontSize: 32, lineHeight: 1.34, color: CREAM, marginTop: 8 }}>{d.ans}</div>
          <div style={{ fontFamily: "Jakarta", fontWeight: 500, fontSize: 24, color: "#8fe3d0", marginTop: 6 }}>{d.ansRef}</div>
        </div>
      </div>
    </div>
  </>;
};
// ---------- timeline ----------
const HUES = ["#3a5a4a", "#2a4a6a", "#3a4a3a", "#2a3e5a", "#2a4a5a", "#5a3a2a", "#4a3a5a", "#4a3a2e"];
export const Video: React.FC = () => {
  useFonts();
  const t = useFrameT();
  const inBlocks = t >= T.card0 - 0.6 && t < T.close + 0.6;
  // background tint glides between blocks (no hard switch)
  const HS = ["#2a3a6a", ...HUES, "#4a3a2a"], starts = [T.card0 + 0.0001, ...HUES.map((_, i) => T.card0 + (i + 1) * T.block)];
  let hue = HS[0];
  starts.forEach((a, i) => { const k = lin(t, a - 0.8, a + 0.2, 0, 1); if (k > 0) hue = mix(HS[i], HS[i + 1], k); });
  const X = 0.55; // swipe duration
  const swipe = (a: number, b: number, node: React.ReactNode, key: string) => {
    if (t < a - X || t > b + X) return null;
    const kin = lin(t, a - X, a, 0, 1, inout), kout = lin(t, b - X, b, 0, 1, inout), x = (1 - kin) * 1100 - kout * 1100, ry = (1 - kin) * -28 + kout * 28 + 0.02;
    return <AbsoluteFill key={key} style={{ transform: `perspective(1800px) translateX(${x}px) rotateY(${ry}deg) scale(${1 - 0.06 * Math.max(1 - kin, kout)})`, opacity: cl(1 - 0.5 * Math.max(1 - kin, kout)), isolation: "isolate" }}>{node}</AbsoluteFill>;
  };
  return (
    <AbsoluteFill style={{ background: INK }}>
      <BG t={t} hue={hue} />
      {t < T.card0 + X && <AbsoluteFill style={{ opacity: cl(1 - lin(t, T.card0 - 0.4, T.card0 + 0.1, 0, 1)), transform: `translateX(${-lin(t, T.card0 - 0.4, T.card0 + 0.2, 0, 160, inout)}px)` }}><Hook t={t} /></AbsoluteFill>}
      {inBlocks && DUAS.map((d, i) => {
        const s0 = T.card0 + i * T.block, e0 = s0 + T.block, S = SCENES[i];
        return <React.Fragment key={i}>
          {swipe(s0, e0, <><S t={t} u={t - s0 + X * 0.3} /><SceneText d={d} i={i} u={t - s0 + X * 0.3} /></>, `s${i}`)}
        </React.Fragment>;
      })}
      <Dots t={t} />
      {t >= T.close - X && t < T.outro + 0.5 && <AbsoluteFill style={{ opacity: cl(lin(t, T.close - 0.2, T.close + 0.4, 0, 1) * (1 - lin(t, T.outro - 0.3, T.outro + 0.3, 0, 1))) }}><Close t={t} /></AbsoluteFill>}
      {t >= T.outro - 0.3 && <AbsoluteFill style={{ opacity: cl(lin(t, T.outro - 0.3, T.outro + 0.3, 0, 1)), isolation: "isolate" }}><Outro t={t} /></AbsoluteFill>}
      <Audio src={staticFile("mix.wav")} />
    </AbsoluteFill>
  );
};
const useFrameT = () => useCurrentFrame() / FPS;
export const _mix = mix;
