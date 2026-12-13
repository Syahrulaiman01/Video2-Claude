// Quiz UI: level pill + progress dots, question card (word-timed), A–D options, 3-2-1 ring timer, answer reveal,
// kinetic captions for the hook / mid hook / CTA. All driven by quiz.json (built by scripts/build_quiz.py).
import React from "react";
import { AbsoluteFill } from "remotion";
import { lin, sp } from "./brand";
import { ease, inout } from "./kit";
import QJ from "./quiz.json";
import { Path, THEMES } from "./Themes";

type W = [number, string, number];
type Level = { n: number; theme: string; start: number; qStart: number; q: W[]; opts: string[]; optAt: number[]; count: number; countW: number[]; reveal: number; correct: number; ans: W[]; ar: string; ref: string; end: number };
type Seg = { start: number; end: number; lines: W[][]; after?: number };
export const Q = QJ as unknown as { hook: Seg; levels: Level[]; mid?: Seg; cta: Seg; total: number; outroHead: [string, string]; outroSub: string };
const OR = "#ff9a3c", GREEN = "#2fbf71", F = "Jakarta, Amiri";
const cl = (o: number) => Math.min(0.999, Math.max(0, o));

// spoken words: current word underlined, *key* words orange
const Words: React.FC<{ t: number; w: W[]; size: number; dim?: number; color?: string }> = ({ t, w, size, dim = 0.55, color = "#ffffff" }) => (
  <>{w.map(([a, s, key], j) => {
    const on = lin(t, a - 0.05, a + 0.12, 0, 1), nx = j + 1 < w.length ? w[j + 1][0] : a + 0.5, cur = t >= a - 0.05 && t < nx - 0.05 ? 1 : 0;
    return <span key={j} style={{ display: "inline-block", margin: `0 ${size * 0.14}px`, position: "relative", color: key ? OR : color, opacity: dim + (1 - dim) * on }}>{s}
      <span style={{ position: "absolute", left: 0, right: 0, bottom: -size * 0.06, height: size * 0.07, borderRadius: 4, background: OR, transformOrigin: "0 50%", transform: `scaleX(${cur * lin(t, a - 0.05, a + 0.1, 0, 1)})` }} />
    </span>;
  })}</>
);

const LevelPill: React.FC<{ t: number; n: number; total: number; o: number }> = ({ t, n, total, o }) => (
  <div style={{ position: "absolute", left: 60, top: 150, display: "flex", alignItems: "center", gap: 18, opacity: cl(o) }}>
    <div style={{ padding: "10px 26px", borderRadius: 999, border: "3px solid #d4a640", background: "rgba(12,12,20,0.75)", fontFamily: F, fontWeight: 800, fontSize: 30, letterSpacing: "0.14em", color: "#f3e3b8" }}>LEVEL {n}</div>
    <div style={{ display: "flex", gap: 10 }}>{Array.from({ length: total }).map((_, i) => (
      <div key={i} style={{ width: 16, height: 16, borderRadius: "50%", background: i < n - 1 ? "#d4a640" : i === n - 1 ? OR : "rgba(255,255,255,0.18)", border: "2px solid rgba(255,255,255,0.35)",
        boxShadow: i === n - 1 ? `0 0 ${10 + 6 * Math.sin(t * 6)}px ${OR}` : undefined }} />
    ))}</div>
  </div>
);
// big "LEVEL N" sweep at the start of each level
const LevelTitle: React.FC<{ t: number; L: Level }> = ({ t, L }) => {
  const k = lin(t, L.start, L.start + 0.35, 0, 1, ease), out = 1 - lin(t, L.qStart - 0.1, L.qStart + 0.25, 0, 1);
  if (out <= 0 || t < L.start) return null;
  return <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", opacity: cl(k * out), transform: `scale(${1.25 - 0.25 * k}) translateY(${(1 - out) * -30}px)`, filter: `blur(${(1 - k) * 8}px)`,
    fontFamily: F, fontWeight: 800, fontSize: 150, letterSpacing: "0.08em", color: "#f3e3b8", textShadow: "0 0 40px rgba(212,166,64,0.6), 0 8px 30px rgba(0,0,0,0.7)" }}>LEVEL {L.n}</div>;
};
const Timer: React.FC<{ t: number; L: Level }> = ({ t, L }) => {
  if (t < L.count - 0.15 || t > L.reveal + 0.3) return null;
  const cw = L.countW.length >= 3 ? L.countW : [L.count, L.count + 1, L.count + 2];
  const idx = t < cw[1] ? 0 : t < cw[2] ? 1 : 2, a = cw[idx], b = idx < 2 ? cw[idx + 1] : L.reveal, fr = lin(t, a, b, 0, 1, (v) => v);
  const o = lin(t, L.count - 0.15, L.count + 0.1, 0, 1) * (1 - lin(t, L.reveal, L.reveal + 0.3, 0, 1)), pulse = 1 + 0.12 * Math.max(0, 1 - (t - a) / 0.2);
  const R = 52, C = 2 * Math.PI * R;
  return (
    <div style={{ position: "absolute", left: 540 - 70, top: 760, width: 140, height: 140, opacity: cl(o), transform: `scale(${pulse})` }}>
      <svg width={140} height={140} viewBox="-70 -70 140 140" style={{ position: "absolute" }}>
        <circle r={R + 10} fill="rgba(12,12,20,0.85)" stroke="#d4a640" strokeWidth={4} />
        <circle r={R} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={8} />
        <circle r={R} fill="none" stroke={idx === 2 ? "#ff5a4a" : OR} strokeWidth={8} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * fr} transform="rotate(-90)" />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 64, color: "#fff" }}>{3 - idx}</div>
    </div>
  );
};
const Card: React.FC<{ t: number; L: Level }> = ({ t, L }) => {
  const k = lin(t, L.qStart, L.qStart + 0.45, 0, 1, ease), rv = lin(t, L.reveal, L.reveal + 0.35, 0, 1, ease), long = L.q.length > 12;
  return (
    <>
      <div style={{ position: "absolute", left: 60, right: 60, top: 920, minHeight: 230, padding: "30px 40px", borderRadius: 28, background: "rgba(14,14,22,0.88)", border: "2px solid rgba(255,255,255,0.12)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", opacity: cl(k), transform: `translateY(${(1 - k) * 60}px)`,
        fontFamily: F, fontWeight: 800, fontSize: long ? 46 : 52, lineHeight: 1.3 }}>
        <div><Words t={t} w={L.q} size={long ? 46 : 52} /></div>
      </div>
      {L.opts.map((o, i) => {
        const a = L.optAt[i], ok = lin(t, a, a + 0.3, 0, 1, ease), good = i === L.correct;
        const bg = good ? `rgba(47,191,113,${0.92 * rv})` : "rgba(14,14,22,0.85)";
        return (
          <div key={i} style={{ position: "absolute", left: 60, right: 60, top: 1180 + i * 92, height: 76, borderRadius: 999, display: "flex", alignItems: "center", gap: 22, padding: "0 16px",
            background: good && rv > 0 ? bg : "rgba(14,14,22,0.85)", border: `2px solid ${good && rv > 0 ? GREEN : "rgba(255,255,255,0.14)"}`, boxShadow: good && rv > 0 ? `0 0 ${30 * rv}px rgba(47,191,113,0.6)` : undefined,
            opacity: cl(ok * (good ? 1 : 1 - 0.62 * rv)), transform: `translateX(${(1 - ok) * -80}px) scale(${good ? 1 + 0.04 * Math.sin(Math.PI * rv) : 1})` }}>
            <div style={{ width: 52, height: 52, borderRadius: "50%", background: "#d4a640", color: "#1a1200", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 30 }}>{"ABCD"[i]}</div>
            <div style={{ flex: 1, fontFamily: F, fontWeight: 700, fontSize: 38, color: "#fff" }}>{o}</div>
            {good && rv > 0 && <svg width={52} height={52} viewBox="-26 -26 52 52" style={{ opacity: cl(rv), transform: `scale(${0.4 + 0.6 * sp(t, L.reveal, { damping: 10 })})` }}>
              <circle r={24} fill="#fff" /><path d="M-11 0 L-3 8 L12 -9" stroke={GREEN} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>}
          </div>
        );
      })}
    </>
  );
};
// answer caption at the top: big words + optional Arabic badge + source
const Answer: React.FC<{ t: number; L: Level }> = ({ t, L }) => {
  if (t < L.reveal) return null;
  const k = lin(t, L.reveal, L.reveal + 0.4, 0, 1, ease), out = 1 - lin(t, L.end - 0.35, L.end - 0.05, 0, 1);
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", opacity: cl(k * out), transform: `translateY(${(1 - k) * 24}px)` }}>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 76, lineHeight: 1.15, color: "#fff", textShadow: "0 6px 30px rgba(0,0,0,0.75)" }}><Words t={t} w={L.ans} size={76} dim={0.35} /></div>
      {L.ar && <div style={{ display: "inline-block", marginTop: 26, padding: "10px 34px", borderRadius: 999, background: "rgba(255,248,230,0.95)", boxShadow: "0 0 40px rgba(255,220,150,0.6)",
        transform: `scale(${0.6 + 0.4 * sp(t, L.reveal + 0.3, { damping: 12 })})` }}><span dir="rtl" style={{ fontFamily: "Amiri", fontWeight: 700, fontSize: 52, color: "#3a2a10" }}>{L.ar}</span></div>}
      {L.ref && <div style={{ marginTop: 16, fontFamily: F, fontWeight: 700, fontSize: 30, letterSpacing: "0.04em", color: "#8fe3d0", textShadow: "0 2px 10px rgba(0,0,0,0.8)", opacity: cl(lin(t, L.reveal + 0.4, L.reveal + 0.8, 0, 1)) }}>{L.ref}</div>}
    </div>
  );
};
export const LevelScene: React.FC<{ t: number; i: number }> = ({ t, i }) => {
  const L = Q.levels[i], Th = THEMES[L.theme] ?? THEMES.night, flash = Math.max(0, 1 - Math.abs(t - L.reveal - 0.05) / 0.25);
  return (
    <AbsoluteFill style={{ background: "#0b0b14" }}>
      <AbsoluteFill style={{ transform: `scale(${lin(t, L.start, L.end, 1.0, 1.07, (v) => v)})`, transformOrigin: "50% 30%" }}><Th t={t} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.45) 60%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(50% 30% at 50% 25%, rgba(255,240,200,0.5), rgba(255,240,200,0))", opacity: cl(flash * 0.8) }} />
      <LevelPill t={t} n={L.n} total={Q.total} o={lin(t, L.start, L.start + 0.4, 0, 1)} />
      <LevelTitle t={t} L={L} />
      <Timer t={t} L={L} />
      <Card t={t} L={L} />
      <Answer t={t} L={L} />
    </AbsoluteFill>
  );
};
// path scenes: kinetic caption lines (one at a time), lower third
const Caption: React.FC<{ t: number; S: Seg }> = ({ t, S }) => {
  let i = -1;
  for (let k = 0; k < S.lines.length; k++) { const st = S.lines[k][0][0] - 0.15, en = k + 1 < S.lines.length ? S.lines[k + 1][0][0] - 0.15 : S.end; if (t >= st && t < en) i = k; }
  if (i < 0) return null;
  const ln = S.lines[i], st = ln[0][0] - 0.15, en = i + 1 < S.lines.length ? S.lines[i + 1][0][0] - 0.15 : S.end, k = lin(t, st, st + 0.3, 0, 1, ease), o = k * (1 - lin(t, en - 0.15, en, 0, 1));
  return <div style={{ position: "absolute", left: 70, right: 70, top: 1080, textAlign: "center", opacity: cl(o), transform: `translateY(${(1 - k) * 20}px)`, fontFamily: F, fontWeight: 800, fontSize: 74, lineHeight: 1.15, color: "#fff",
    textShadow: "0 6px 30px rgba(0,0,0,0.8)" }}><Words t={t} w={ln} size={74} dim={0.3} /></div>;
};
export const PathScene: React.FC<{ t: number; S: Seg; lit: number; cta?: boolean }> = ({ t, S, lit, cta }) => {
  const s = lin(t, S.start, S.end, 1.0, 1.1, inout), b = sp(t, S.start + 0.6, { damping: 11 });
  return (
    <AbsoluteFill style={{ background: "#1c2436" }}>
      <Path t={t} total={Q.total} lit={lit} walkPh={cta ? undefined : t * 4} s={s} />
      {cta && <div style={{ position: "absolute", left: 160, top: 640, padding: "18px 40px", borderRadius: 30, background: "#fff8e8", fontFamily: F, fontWeight: 800, fontSize: 80, color: "#2a1a00",
        opacity: cl(b), transform: `scale(${0.4 + 0.6 * b}) rotate(-4deg)`, boxShadow: "0 16px 40px rgba(0,0,0,0.45)" }}>?/{Q.total}
        <div style={{ position: "absolute", left: 60, bottom: -26, width: 0, height: 0, borderLeft: "20px solid transparent", borderRight: "20px solid transparent", borderTop: "30px solid #fff8e8" }} /></div>}
      <Caption t={t} S={S} />
    </AbsoluteFill>
  );
};
