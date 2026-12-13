// Illustrated level backgrounds (flat vector, original). Each fills the top ~60% behind the quiz card and drifts slowly.
import React from "react";
import { AbsoluteFill } from "remotion";
import { rand } from "./brand";
import { Dust, Ridge, mix } from "./kit";
import { Figure, walk } from "./fig";
import { Cloud, Crescent, Glow, Grad, Ground, Pine, Stars, Tree } from "./env";

type TP = { t: number };
const Drift: React.FC<{ t: number; children: React.ReactNode; s0?: number }> = ({ t, children, s0 = 1.04 }) => (
  <AbsoluteFill style={{ transform: `scale(${s0 + Math.sin(t * 0.15) * 0.015}) translateY(${Math.sin(t * 0.2) * 6}px)`, transformOrigin: "50% 35%" }}>{children}</AbsoluteFill>
);
const Rays: React.FC<{ t: number; x: number; y: number; o: number; color?: string; n?: number }> = ({ t, x, y, o, color = "255,240,200", n = 18 }) => (
  <div style={{ position: "absolute", left: x - 1400, top: y - 1400, width: 2800, height: 2800, opacity: o, transform: `rotate(${t * 4}deg)`,
    background: `repeating-conic-gradient(from 0deg, rgba(${color},0.16) 0deg ${180 / n}deg, rgba(${color},0) ${180 / n}deg ${360 / n}deg)`,
    WebkitMaskImage: "radial-gradient(circle, #000 0%, rgba(0,0,0,0.6) 25%, transparent 55%)", maskImage: "radial-gradient(circle, #000 0%, rgba(0,0,0,0.6) 25%, transparent 55%)" }} />
);
const Bottom: React.FC<{ c: string }> = ({ c }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 820, bottom: 0, background: `linear-gradient(180deg, ${c}00 0%, ${c} 22%, ${c} 100%)` }} />
);

// open book (no text on pages: never fake Arabic)
export const Book: React.FC<TP> = ({ t }) => (
  <Drift t={t}><Grad stops={[["#1a1430", 0], ["#3a2a5a", 35], ["#6a4a6a", 50]]} />
    <Rays t={t} x={540} y={560} o={0.9} />
    <Glow x={540} y={600} r={420} o={0.8} color="255,225,160" />
    <svg width={640} height={360} viewBox="-320 -180 640 360" style={{ position: "absolute", left: 220, top: 450, overflow: "visible", transform: `translateY(${Math.sin(t * 1.2) * 8}px)` }}>
      <path d="M-300 120 L0 160 L300 120 L300 140 L0 182 L-300 140Z" fill="#7a4a2e" />
      <path d="M0 -110 C-90 -150 -220 -140 -300 -110 L-300 120 C-220 92 -90 96 0 140Z" fill="#fbf3df" />
      <path d="M0 -110 C90 -150 220 -140 300 -110 L300 120 C220 92 90 96 0 140Z" fill="#f3e8cf" />
      {[-1, 1].map((s) => Array.from({ length: 6 }).map((_, i) => <path key={`${s}${i}`} d={`M${s * 40} ${-70 + i * 30} C${s * 120} ${-90 + i * 30} ${s * 200} ${-86 + i * 30} ${s * 260} ${-72 + i * 30}`} stroke="#d9c7a0" strokeWidth={5} fill="none" strokeLinecap="round" />))}
      <path d="M0 -110 L0 140" stroke="#c9a46a" strokeWidth={4} />
    </svg>
    <Dust t={t} amount={0.8} n={40} rise={20} /><Bottom c="#120d22" />
  </Drift>
);
export const Night: React.FC<TP> = ({ t }) => (
  <Drift t={t}><Grad stops={[["#070b1e", 0], ["#152049", 40], ["#2a2f63", 52]]} />
    <Stars t={t} n={110} h={900} />
    <Crescent x={840} y={600} r={62} sky="#141e46" />
    {[[-300, 470, 520, 14], [300, 400, 440, 9], [-700, 540, 600, 18]].map(([x, y, w, v], i) => <Cloud key={i} x={((x + t * v) % 1700) - 300} y={y} w={w} color="#2a3570" o={0.55} />)}
    <Ridge y={760} amp={110} color="#1a1f45" seed={3} dx={t * 6} /><Ridge y={830} amp={70} color="#12163a" seed={7} dx={t * 12} />
    <Dust t={t} amount={0.45} n={30} rise={14} />
    <Bottom c="#0b0e24" />
  </Drift>
);
export const Sea: React.FC<TP> = ({ t }) => (
  <Drift t={t}><Grad stops={[["#0a1430", 0], ["#1d3a6a", 38], ["#2b5a8a", 46]]} />
    <Stars t={t} n={50} h={500} o={0.6} />
    <Crescent x={190} y={590} r={50} sky="#1a3260" />
    {Array.from({ length: 7 }).map((_, i) => {
      const y = 660 + i * 34, a = 14 + i * 3, ph = t * (0.8 + i * 0.1) + i;
      const d = Array.from({ length: 28 }).map((_, k) => `${k === 0 ? "M" : "L"}${-40 + k * 42} ${(y + Math.sin(k * 0.6 + ph) * a).toFixed(1)}`).join(" ") + ` L1140 1920 L-40 1920Z`;
      return <svg key={i} width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><path d={d} fill={mix("#2c6a9a", "#0b1a3a", i / 6)} /></svg>;
    })}
    <svg width={420} height={160} viewBox="0 0 420 160" style={{ position: "absolute", left: 330 + Math.sin(t * 0.5) * 30, top: 640 + Math.sin(t * 0.8) * 10, opacity: 0.9 }}>
      <path d="M10 90 C60 30 250 20 330 70 L400 30 L390 100 L410 150 L330 110 C250 150 60 140 10 90Z" fill="#0e2240" /><circle cx={70} cy={80} r={6} fill="#5a8ac0" />
    </svg>
    <Bottom c="#0a1530" />
  </Drift>
);
export const Desert: React.FC<TP> = ({ t }) => (
  <Drift t={t}><Grad stops={[["#f6b27a", 0], ["#f8d08a", 30], ["#fde6b0", 45]]} />
    <div style={{ position: "absolute", left: 540 - 120, top: 380, width: 240, height: 240, borderRadius: "50%", background: "#fff1c8", boxShadow: "0 0 140px #ffd98a" }} />
    <Ridge y={700} amp={60} color="#e9a866" seed={2} /><Ridge y={760} amp={50} color="#d98c50" seed={6} /><Ridge y={830} amp={40} color="#c47640" seed={9} />
    {[[180, 760, 1.2], [880, 790, 1.0]].map(([x, y, s], i) => (
      <svg key={i} width={160 * s} height={260 * s} viewBox="-80 -260 160 260" style={{ position: "absolute", left: x - 80 * s, top: y - 260 * s, overflow: "visible" }}>
        <path d="M-4 0 C-8 -80 4 -160 0 -220 L8 -220 C12 -160 6 -80 6 0Z" fill="#6a4a2e" />
        {[-60, -20, 20, 60, 100, 140].map((a) => <path key={a} d="M4 -220 C30 -250 70 -240 90 -210 C60 -228 30 -226 4 -216Z" fill="#3f7a3a" transform={`rotate(${a + Math.sin(t + a) * 3} 4 -220)`} />)}
      </svg>
    ))}
    <Bottom c="#3a2418" />
  </Drift>
);
export const Clouds: React.FC<TP> = ({ t }) => (
  <Drift t={t}><Grad stops={[["#4a4a8a", 0], ["#8a7ab0", 25], ["#f2c79a", 42], ["#ffe8c0", 48]]} />
    <Rays t={t} x={540} y={420} o={0.8} />
    <Glow x={540} y={420} r={380} o={0.9} color="255,240,200" />
    {[[-120, 560, 620], [480, 540, 700], [120, 640, 760], [-200, 700, 700], [560, 690, 680]].map(([x, y, w], i) => <Cloud key={i} x={x + Math.sin(t * 0.3 + i) * 24} y={y} w={w} color={i < 2 ? "#ffeed6" : "#f6dcb8"} />)}
    <Dust t={t} amount={0.8} n={40} rise={18} /><Bottom c="#2a2034" />
  </Drift>
);
export const Garden: React.FC<TP> = ({ t }) => (
  <Drift t={t}><Grad stops={[["#7cc4f2", 0], ["#b8e2ff", 30], ["#e8f6ff", 42]]} />
    <Cloud x={80} y={220} w={260} color="#ffffff" /><Cloud x={700} y={300} w={220} color="#ffffff" o={0.9} />
    <Ridge y={760} amp={60} color="#7cc46a" seed={4} />
    {[[160, 800, 1.5], [900, 810, 1.4], [540, 760, 1.0]].map(([x, y, s], i) => <Tree key={i} x={x} y={y} s={s} c1="#3f8a55" c2="#5aa860" sway={Math.sin(t + i) * 2} />)}
    <Ground y={800} color="#4f9a55" top="#7cc46a" />
    <Bottom c="#1e3a24" />
  </Drift>
);
export const Forest: React.FC<TP> = ({ t }) => (
  <Drift t={t}><Grad stops={[["#2b2e4a", 0], ["#4a4870", 30], ["#c07a6a", 46]]} />
    <Ridge y={700} amp={150} color="#3e4166" seed={2} />
    {Array.from({ length: 10 }).map((_, i) => <Pine key={i} x={20 + i * 115 + rand(i) * 40} y={840 + rand(i + 3) * 30} s={1 + rand(i + 1) * 0.7} c="#24384a" />)}
    <Bottom c="#151a2a" />
  </Drift>
);
export const THEMES: Record<string, React.FC<TP>> = { book: Book, night: Night, sea: Sea, desert: Desert, clouds: Clouds, garden: Garden, forest: Forest };

// hook / mid / cta scene: a path of numbered arches into the mist, the glowing figure at the start
export const Path: React.FC<{ t: number; total: number; lit: number; walkPh?: number; s?: number }> = ({ t, total, lit, walkPh, s = 1 }) => {
  const arches = Array.from({ length: total }).map((_, i) => total - 1 - i); // far to near
  return (
    <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "50% 45%" }}>
      <Grad stops={[["#1c2436", 0], ["#3a4a5a", 30], ["#566676", 45], ["#2a3240", 60]]} />
      <Ridge y={640} amp={140} color="#3a4656" seed={5} /><Ridge y={700} amp={80} color="#2e3846" seed={8} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><path d="M515 330 L565 330 L900 1920 L180 1920Z" fill="#4a5466" /><path d="M530 330 L550 330 L720 1920 L360 1920Z" fill="#56606f" /></svg>
      {arches.map((i) => {
        const k = Math.pow(0.72, i), w = 560 * k, h = 700 * k, cy = 300 + 950 * k, on = i < lit; // the path climbs: far arches sit higher
        return (
          <div key={i} style={{ position: "absolute", left: 540 - w / 2, top: cy - h, width: w, height: h }}>
            <svg width={w} height={h} viewBox="0 0 560 700" style={{ position: "absolute", overflow: "visible" }}>
              <path d="M0 700 L0 260 C0 110 120 20 280 20 C440 20 560 110 560 260 L560 700 L500 700 L500 260 C500 150 410 80 280 80 C150 80 60 150 60 260 L60 700Z" fill={on ? "#d8c9a6" : "#8a8f98"} stroke={on ? "#fff0c8" : "#5a606a"} strokeWidth={6} />
            </svg>
            <div style={{ position: "absolute", left: w / 2 - 34 * k - 6, top: 10 * k + 40 * k, width: 68 * k + 12, height: 68 * k + 12, borderRadius: "50%", background: on ? "#d4a640" : "#5a606a", border: `${4 * k + 2}px solid ${on ? "#fff0c8" : "#9aa0a8"}`,
              display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Jakarta", fontWeight: 800, fontSize: 40 * k + 8, color: on ? "#2a1a00" : "#dfe3ea", boxShadow: on ? `0 0 ${30 * k}px #ffd98a` : undefined }}>{i + 1}</div>
          </div>
        );
      })}
      {[[-260, 300, 560], [700, 260, 560], [-300, 470, 420], [820, 440, 420]].map(([x, y, w], i) => <Cloud key={i} x={x + Math.sin(t * 0.25 + i) * 30} y={y} w={w} color="#7a8696" o={0.7} />)}
      <Figure x={540} y={1560} h={300} pose={walkPh !== undefined ? walk(walkPh, 0.7) : { tor: 0, hip: 92, a1: -6, a2: -4, b1: 6, b2: 4, l1: -3, l2: -3, r1: 3, r2: 3 }} />
      <AbsoluteFill style={{ background: "radial-gradient(70% 50% at 50% 55%, rgba(0,0,0,0) 40%, rgba(5,8,14,0.6) 100%)" }} />
    </AbsoluteFill>
  );
};
