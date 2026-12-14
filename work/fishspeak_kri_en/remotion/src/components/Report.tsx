import React from "react";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, H, W, springAt, tween } from "../theme";
import { useTime } from "./Scene";

export const MONO = "'DejaVu Sans Mono', 'Menlo', monospace";
export const PAPER = "#F3F7FA";
export const INK = C.navy;
export const CORAL = "#FF6B5B";

/** Corporate research backdrop: deep navy, fine grid, vignette. `light` gives a report-paper page. */
export const ReportBg: React.FC<{ light?: boolean; grid?: number }> = ({ light = false, grid = 0.07 }) => (
  <>
    <div style={{ position: "absolute", inset: 0, background: light ? `linear-gradient(180deg, #FFFFFF, ${PAPER} 60%, #E4EEF5)` : `radial-gradient(ellipse at 50% 40%, #0E3A6E 0%, ${C.navy2} 45%, ${C.navy} 100%)` }} />
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: light ? grid * 0.9 : grid }}>
      {new Array(Math.ceil(W / 60) + 1).fill(0).map((_, i) => <line key={`v${i}`} x1={i * 60} x2={i * 60} y1={0} y2={H} stroke={light ? INK : C.cyan} strokeWidth={1} />)}
      {new Array(Math.ceil(H / 60) + 1).fill(0).map((_, i) => <line key={`h${i}`} y1={i * 60} y2={i * 60} x1={0} x2={W} stroke={light ? INK : C.cyan} strokeWidth={1} />)}
    </svg>
  </>
);

/** Report section marker: "02 — DATA PENGELUARAN" with a rule that draws in. */
export const SectionTag: React.FC<{ n: string; label: string; at: number; y?: number; light?: boolean; exit?: number }> = ({ n, label, at, y = 64, light = false, exit }) => {
  const { t } = useTime();
  const p = tween(t, [at, at + 0.6], [0, 1]);
  const o = exit !== undefined ? 1 - tween(t, [exit, exit + 0.3], [0, 1]) : 1;
  const col = light ? INK : C.ice;
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: y, opacity: p * o, display: "flex", alignItems: "center", gap: 18, fontFamily: MONO, fontSize: 26, letterSpacing: 3, color: col }}>
      <span style={{ color: light ? C.blue : C.cyan, fontWeight: 700 }}>{n}</span>
      <span style={{ fontWeight: 700 }}>{label}</span>
      <div style={{ flex: 1, height: 2, background: light ? "rgba(7,28,53,0.25)" : "rgba(229,245,255,0.3)", transform: `scaleX(${p})`, transformOrigin: "0 50%" }} />
    </div>
  );
};

/** Source citation line (bottom, below the subtitles). */
export const SourceNote: React.FC<{ from: number; to: number; light?: boolean; text?: string }> = ({ from, to, light = false, text = "Source: Khazanah Research Institute (KRI) — Malaysia’s Aquaculture Sector: Growth, Policy and Resilience (11 Dec 2026)" }) => {
  const { t } = useTime();
  const o = tween(t, [from, from + 0.5], [0, 1]) * (1 - tween(t, [to - 0.3, to], [0, 1]));
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: 1032, opacity: o * 0.85, fontFamily: MONO, fontSize: 17, lineHeight: 1.4, color: light ? "rgba(7,28,53,0.7)" : "rgba(229,245,255,0.75)", borderTop: `1px solid ${light ? "rgba(7,28,53,0.2)" : "rgba(229,245,255,0.25)"}`, paddingTop: 6, whiteSpace: "nowrap" }}>
      {text}
    </div>
  );
};

/** Number that counts up between two seconds. */
export const useCount = (from: number, to: number, a: number, b: number) => {
  const { t } = useTime();
  return from + (to - from) * tween(t, [a, b], [0, 1], EASE_IN_OUT);
};

/** Small data label chip. */
export const DataChip: React.FC<{ text: string; p: number; color?: string; light?: boolean; style?: React.CSSProperties }> = ({ text, p, color = C.cyan, light = false, style }) => (
  <div style={{ display: "inline-block", opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 16}px)`, fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: light ? C.white : C.navy, background: color, padding: "6px 14px", borderRadius: 6, ...style }}>{text}</div>
);

/** Card on a light report page. */
export const PaperCard: React.FC<{ x: number; y: number; w: number; h: number; p: number; children?: React.ReactNode; accent?: string }> = ({ x, y, w, h, p, children, accent = C.blue }) => (
  <div style={{ position: "absolute", left: x, top: y + (1 - p) * 50, width: w, height: h, opacity: Math.min(1, p * 1.5), background: C.white, borderRadius: 18, boxShadow: "0 24px 50px rgba(7,28,53,0.14), 0 2px 6px rgba(7,28,53,0.08)", borderTop: `6px solid ${accent}`, overflow: "hidden" }}>
    {children}
  </div>
);

/** Big serif-free figure with unit, report style. */
export const Figure: React.FC<{ value: string; unit?: string; size?: number; color?: string; unitColor?: string }> = ({ value, unit, size = 170, color = C.white, unitColor = C.ice }) => (
  <div style={{ display: "flex", alignItems: "baseline", gap: 18, justifyContent: "center" }}>
    <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: size, letterSpacing: -size * 0.04, color, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{value}</span>
    {unit && <span style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: size * 0.22, color: unitColor, letterSpacing: 2 }}>{unit}</span>}
  </div>
);

export const pop = (frame: number, at: number) => springAt(frame, at, { damping: 14, stiffness: 150 });
export { FONT_BODY, FONT_DISPLAY };
