import React from "react";
import { Img, staticFile } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { useTime } from "./Scene";

export const WA = "#25D366";
export const GOLD = "#FFC145";
export const RED = "#FF5A6E";

/** Fractional rectangle on a screenshot: [x0, y0, x1, y1] in 0..1. */
export type Box = [number, number, number, number];

/**
 * An original screenshot on a glass card (never redrawn): enters with a 3D tilt, optional push-in on a region,
 * and cyan "focus" highlights that draw around regions while the rest dims.
 */
export const Shot: React.FC<{
  src: string; w: number; ar: number; x: number; y: number; a: number; b: number;
  focus?: { box: Box; from: number; to: number; color?: string }[];
  zoom?: { box: Box; from: number; to: number; s: number };
  tilt?: number; radius?: number; from?: "up" | "left" | "right" | "zoom"; dim?: boolean; shadow?: boolean;
}> = ({ src, w, ar, x, y, a, b, focus = [], zoom, tilt = 10, radius = 26, from = "up", dim = true, shadow = true }) => {
  const { t, frame } = useTime();
  const p = springAt(frame, a, { damping: 18, stiffness: 110, mass: 0.9 });
  const out = tween(t, [b - 0.35, b], [0, 1], EASE_IN_OUT);
  if (t < a - 0.05 || t > b) return null;
  const h = w / ar;
  let tx = 0, ty = 0, sc = 1;
  if (from === "up") ty = (1 - p) * 140;
  if (from === "left") tx = (1 - p) * -500;
  if (from === "right") tx = (1 - p) * 500;
  if (from === "zoom") sc = 0.8 + 0.2 * p;
  // push-in on a region
  let zs = 1, zx = 0, zy = 0;
  if (zoom) {
    const zp = tween(t, [zoom.from, zoom.from + 0.8], [0, 1], EASE_IN_OUT) * (1 - tween(t, [zoom.to - 0.6, zoom.to], [0, 1], EASE_IN_OUT));
    zs = 1 + (zoom.s - 1) * zp;
    const cx = (zoom.box[0] + zoom.box[2]) / 2, cy = (zoom.box[1] + zoom.box[3]) / 2;
    zx = (0.5 - cx) * w * (zs - 1) / 1;
    zy = (0.5 - cy) * h * (zs - 1) / 1;
  }
  const act = focus.map((f) => tween(t, [f.from, f.from + 0.35], [0, 1]) * (1 - tween(t, [f.to - 0.25, f.to], [0, 1])));
  const anyF = dim ? Math.max(0, ...act) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: Math.min(1, p * 1.4) * (1 - out), transform: `perspective(1800px) translate(${tx}px, ${ty - out * 60}px) rotateX(${(1 - p) * tilt}deg) scale(${sc})`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: radius, overflow: "hidden", boxShadow: shadow ? "0 40px 80px rgba(0,0,0,0.45), 0 0 0 2px rgba(0,212,239,0.35)" : undefined, background: "#fff" }}>
        <div style={{ position: "absolute", inset: 0, transform: `translate(${zx}px, ${zy}px) scale(${zs})`, transformOrigin: "50% 50%" }}>
          <Img src={staticFile(src)} style={{ width: w, height: h, display: "block" }} />
          {/* dim everything except focused regions */}
          {anyF > 0 && (
            <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
              <defs>
                <mask id={`m${src}`}>
                  <rect width={w} height={h} fill="white" />
                  {focus.map((f, i) => act[i] > 0 && <rect key={i} x={f.box[0] * w} y={f.box[1] * h} width={(f.box[2] - f.box[0]) * w} height={(f.box[3] - f.box[1]) * h} rx={14} fill="black" />)}
                </mask>
              </defs>
              <rect width={w} height={h} fill="#071C35" opacity={0.55 * anyF} mask={`url(#m${src})`} />
            </svg>
          )}
          {focus.map((f, i) => {
            if (act[i] <= 0) return null;
            const bw = (f.box[2] - f.box[0]) * w, bh = (f.box[3] - f.box[1]) * h;
            const per = 2 * (bw + bh);
            const col = f.color ?? C.cyan;
            return (
              <svg key={i} width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
                <rect x={f.box[0] * w} y={f.box[1] * h} width={bw} height={bh} rx={14} fill="none" stroke={col} strokeWidth={5 / zs}
                  strokeDasharray={per} strokeDashoffset={per * (1 - act[i])} style={{ filter: `drop-shadow(0 0 10px ${col})` }} />
              </svg>
            );
          })}
        </div>
        {/* glass sheen sweep */}
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(105deg, transparent ${-30 + tween(t, [a + 0.2, a + 1.4], [0, 160])}%, rgba(255,255,255,0.35) ${-20 + tween(t, [a + 0.2, a + 1.4], [0, 160])}%, transparent ${-10 + tween(t, [a + 0.2, a + 1.4], [0, 160])}%)` }} />
      </div>
    </div>
  );
};

/** Top headline: kicker chip + big two-tone headline with a cyan underline that draws in. */
export const Head: React.FC<{ a: number; b: number; kicker?: string; lines: [string, boolean?][]; size?: number; y?: number; accent?: string }> = ({ a, b, kicker, lines, size = 84, y = 210, accent = C.cyan }) => {
  const { t } = useTime();
  if (t < a - 0.05 || t > b) return null;
  const out = tween(t, [b - 0.3, b], [0, 1], EASE_IN_OUT);
  const k = tween(t, [a, a + 0.4], [0, 1]);
  const u = tween(t, [a + 0.3, a + 0.9], [0, 1], EASE_IN_OUT);
  return (
    <div style={{ position: "absolute", top: y, left: 70, right: 70, textAlign: "center", opacity: 1 - out, transform: `translateY(${-out * 40}px)` }}>
      {kicker && (
        <div style={{ display: "inline-block", opacity: k, transform: `translateY(${(1 - k) * 16}px)`, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, letterSpacing: 6, color: accent, border: `1.5px solid ${accent}`, padding: "6px 18px", borderRadius: 999, marginBottom: 18, background: "rgba(0,212,239,0.08)" }}>{kicker}</div>
      )}
      {lines.map(([s, hi], i) => {
        const p = tween(t, [a + 0.08 + i * 0.12, a + 0.55 + i * 0.12], [0, 1]);
        return (
          <div key={i} style={{ overflow: "hidden", paddingBottom: 4 }}>
            <div style={{ transform: `translateY(${(1 - p) * 110}%)`, fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: size, lineHeight: 1.02, letterSpacing: -2.5, color: hi ? undefined : C.white, backgroundImage: hi ? `linear-gradient(100deg, ${accent}, ${C.blue})` : undefined, WebkitBackgroundClip: hi ? "text" : undefined, WebkitTextFillColor: hi ? "transparent" : undefined }}>{s}</div>
          </div>
        );
      })}
      <div style={{ margin: "14px auto 0", width: 220 * u, height: 5, borderRadius: 3, background: `linear-gradient(90deg, ${C.blue}, ${accent})` }} />
    </div>
  );
};

/** Glass pill chip with a dot, springs in at `a`. */
export const Pill: React.FC<{ a: number; b: number; x: number; y: number; text: string; color?: string; size?: number; solid?: boolean }> = ({ a, b, x, y, text, color = C.cyan, size = 36, solid = false }) => {
  const { t, frame } = useTime();
  if (t < a - 0.02 || t > b) return null;
  const p = springAt(frame, a, { damping: 12, stiffness: 160, mass: 0.7 });
  const out = tween(t, [b - 0.2, b], [0, 1]);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${p * (1 - out)})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, whiteSpace: "nowrap", fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: size, color: solid ? C.navy : C.white, background: solid ? color : "rgba(11,42,77,0.82)", border: `2px solid ${color}`, padding: "10px 26px 12px 20px", borderRadius: 999, boxShadow: `0 10px 30px rgba(0,0,0,0.35), 0 0 24px ${color}55` }}>
        <span style={{ width: 14, height: 14, borderRadius: 7, background: solid ? C.navy : color, boxShadow: `0 0 12px ${color}` }} />
        {text}
      </div>
    </div>
  );
};

/** Soft cyan glow blob for depth behind a hero element. */
export const Glow: React.FC<{ x: number; y: number; r: number; color?: string; o?: number }> = ({ x, y, r, color = C.cyan, o = 0.35 }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: `radial-gradient(circle, ${color} 0%, transparent 65%)`, opacity: o }} />
);
