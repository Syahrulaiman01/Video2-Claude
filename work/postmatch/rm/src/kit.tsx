// Reusable broadcast graphics: background, 3D type, logo badges, panels, wipes, counters.
import React from "react";
import { AbsoluteFill, Img, staticFile, useVideoConfig } from "remotion";
import { C, DISPLAY, BODY, lin, sp, rand, EO, EIO, EI } from "./brand";

// ---------- layered background: black base, drifting purple glow, diagonal bands, court plane, dust ----------
export const Background: React.FC<{ t: number; glowX?: number; glowY?: number; pinkAmt?: number; court?: number }> = ({
  t, glowX = 50, glowY = 45, pinkAmt = 0.35, court = 1,
}) => {
  const { width: W, height: H } = useVideoConfig();
  const gx = glowX + Math.sin(t * 0.21) * 6;
  const gy = glowY + Math.cos(t * 0.17) * 5;
  return (
    <AbsoluteFill style={{ background: C.black, overflow: "hidden" }}>
      <AbsoluteFill style={{ background: `radial-gradient(70% 80% at ${gx}% ${gy}%, ${C.purple} 0%, ${C.deep} 38%, rgba(16,16,20,0) 75%)` }} />
      <AbsoluteFill style={{ background: `radial-gradient(45% 55% at ${100 - gx * 0.6}% ${85 - gy * 0.3}%, rgba(244,59,155,${0.22 * pinkAmt}) 0%, rgba(244,59,155,0) 70%)` }} />
      {/* big diagonal bands, slow drift */}
      {[0, 1, 2, 3].map((i) => {
        const x = -400 + i * 620 + ((t * (14 + i * 5)) % 2600) - 300;
        const col = i % 2 ? "rgba(115,40,188,0.10)" : "rgba(58,18,102,0.22)";
        return (
          <div key={i} style={{ position: "absolute", left: x, top: -300, width: 180 + i * 70, height: H + 600,
            background: `linear-gradient(180deg, ${col}, rgba(0,0,0,0))`, transform: "skewX(-24deg)" }} />
        );
      })}
      {/* fine diagonal texture */}
      <AbsoluteFill style={{ opacity: 0.06, backgroundImage: "repeating-linear-gradient(-66deg, #fff 0 1px, transparent 1px 22px)" }} />
      {court > 0 && <CourtPlane t={t} opacity={court} />}
      <Dust t={t} />
      {/* vignette */}
      <AbsoluteFill style={{ background: "radial-gradient(120% 95% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.75) 100%)" }} />
    </AbsoluteFill>
  );
};

// badminton doubles court in perspective (13.4 x 6.1 m), thin violet lines
export const CourtPlane: React.FC<{ t: number; opacity?: number }> = ({ t, opacity = 1 }) => {
  const { width: W, height: H } = useVideoConfig();
  const L = 1340, Wd = 610;
  const ln = { stroke: C.violet, strokeWidth: 3, fill: "none" } as const;
  return (
    <div style={{ position: "absolute", left: W / 2 - 1100, top: H * 0.52, width: 2200, height: 1100, opacity: 0.2 * opacity,
      transform: `perspective(900px) rotateX(70deg) translateY(${-80 + Math.sin(t * 0.12) * 30}px)`, transformOrigin: "50% 0%" }}>
      <svg viewBox={`-20 -20 ${L + 40} ${Wd + 40}`} width="2200" height="1100" preserveAspectRatio="none">
        <rect x={0} y={0} width={L} height={Wd} {...ln} />
        <line x1={0} y1={46} x2={L} y2={46} {...ln} />
        <line x1={0} y1={Wd - 46} x2={L} y2={Wd - 46} {...ln} />
        <line x1={L / 2} y1={-20} x2={L / 2} y2={Wd + 20} stroke={C.violet} strokeWidth={3} />
        <line x1={L / 2 - 198} y1={0} x2={L / 2 - 198} y2={Wd} {...ln} />
        <line x1={L / 2 + 198} y1={0} x2={L / 2 + 198} y2={Wd} {...ln} />
        <line x1={76} y1={0} x2={76} y2={Wd} {...ln} />
        <line x1={L - 76} y1={0} x2={L - 76} y2={Wd} {...ln} />
        <line x1={0} y1={Wd / 2} x2={L / 2 - 198} y2={Wd / 2} {...ln} />
        <line x1={L / 2 + 198} y1={Wd / 2} x2={L} y2={Wd / 2} {...ln} />
      </svg>
    </div>
  );
};

export const Dust: React.FC<{ t: number; n?: number }> = ({ t, n = 34 }) => {
  const { width: W, height: H } = useVideoConfig();
  return (
  <AbsoluteFill>
    {Array.from({ length: n }).map((_, i) => {
      const x = ((rand(i) * (W + 200) + t * (8 + rand(i + 4) * 20)) % (W + 200)) - 100;
      const y = ((rand(i + 50) * (H + 100) - t * (6 + rand(i + 9) * 14)) % (H + 100) + H + 100) % (H + 100) - 50;
      const s = 2 + rand(i + 2) * 4;
      const pink = rand(i + 17) > 0.6;
      const tw = 0.3 + 0.7 * Math.abs(Math.sin(t * (0.5 + rand(i + 13)) + i));
      return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: "50%",
        background: pink ? C.pinkHot : "#B79CFF", opacity: 0.35 * tw, boxShadow: `0 0 ${s * 3}px ${pink ? C.pink : C.violet}` }} />;
    })}
  </AbsoluteFill>
);
};

// ---------- 3D extruded display type ----------
const extrude = (depth: number, from = [92, 30, 170], to = [20, 6, 40]) => {
  const s: string[] = [];
  for (let i = 1; i <= depth; i++) {
    const k = i / depth;
    const c = from.map((v, j) => Math.round(v + (to[j] - v) * k));
    s.push(`${(i * 0.55).toFixed(2)}px ${i}px 0 rgb(${c.join(",")})`);
  }
  s.push(`0 ${depth + 12}px 36px rgba(0,0,0,0.65)`);
  return s.join(",");
};
export const Text3D: React.FC<{
  children: React.ReactNode; size: number; depth?: number; color?: string; italic?: boolean; weight?: number;
  spacing?: number; style?: React.CSSProperties; pinkExtrude?: boolean; upper?: boolean;
}> = ({ children, size, upper = true, depth = Math.round(size / 18), color = C.white, italic = true, weight = 900, spacing = 0.01, style, pinkExtrude }) => (
  <div style={{ fontFamily: DISPLAY, fontWeight: weight, fontStyle: italic ? "italic" : "normal", fontSize: size, lineHeight: 0.92,
    letterSpacing: `${spacing}em`, color, whiteSpace: "nowrap", textTransform: upper ? "uppercase" : "none",
    textShadow: pinkExtrude ? extrude(depth, [176, 20, 96], [44, 4, 34]) : extrude(depth), ...style }}>
    {children}
  </div>
);

// mask reveal: content rises out of a clip with slight skew settle
export const Reveal: React.FC<{ t: number; at: number; dur?: number; out?: number; outDur?: number; dir?: "up" | "left" | "right"; children: React.ReactNode; style?: React.CSSProperties; pad?: number }> = ({
  t, at, dur = 0.6, out, outDur = 0.3, dir = "up", children, style, pad = 40,
}) => {
  const k = lin(t, at, at + dur, 0, 1);
  const ko = out !== undefined ? lin(t, out, out + outDur, 0, 1, EI) : 0;
  const off = (1 - k) * 110 - ko * 110;
  const tr = dir === "up" ? `translateY(${off}%)` : dir === "left" ? `translateX(${-off}%)` : `translateX(${off}%)`;
  return (
    <div style={{ overflow: "hidden", padding: pad, margin: -pad, ...style }}>
      <div style={{ transform: tr, opacity: k > 0 && ko < 1 ? 1 : 0 }}>{children}</div>
    </div>
  );
};

// ---------- logo badge: the original logo, untouched, on its own native plate with a brand ring ----------
export const LOGOS = {
  santuy: { src: "logos/santuy_src.png", plate: "#FFFFFF", pad: 0.02 },
  mcminton: { src: "logos/mcminton_src.jpg", plate: "#000000", pad: 0.0 },
};
export const LogoBadge: React.FC<{ which: keyof typeof LOGOS; size: number; t: number; at: number; from?: "left" | "right" | "center"; sweepAt?: number[]; glow?: number }> = ({
  which, size, t, at, from = "center", sweepAt = [], glow = 1,
}) => {
  const L = LOGOS[which];
  const k = sp(t, at, { damping: 17, stiffness: 120 });
  const o = lin(t, at, at + 0.2, 0, 1);
  const ry = from === "left" ? (1 - k) * -70 : from === "right" ? (1 - k) * 70 : 0;
  const sc = 0.6 + 0.4 * k;
  const r = size * 0.14;
  const ring = Math.max(4, size * 0.014);
  return (
    <div style={{ width: size, height: size, opacity: o, transform: `perspective(1400px) rotateY(${ry}deg) scale(${sc})` }}>
      <div style={{ position: "absolute", inset: -size * 0.12, borderRadius: "50%", opacity: 0.55 * glow,
        background: `radial-gradient(closest-side, ${which === "santuy" ? "rgba(244,59,155,0.55)" : "rgba(115,40,188,0.6)"}, rgba(0,0,0,0))` }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: r, padding: ring,
        background: `linear-gradient(135deg, ${C.pinkHot}, ${C.violet} 55%, ${C.purple})`,
        boxShadow: `0 ${size * 0.06}px ${size * 0.16}px rgba(0,0,0,0.7), 0 0 ${size * 0.12}px rgba(244,59,155,${0.25 * glow})` }}>
        <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: r - ring, background: L.plate, overflow: "hidden" }}>
          <Img src={staticFile(L.src)} style={{ position: "absolute", inset: `${L.pad * 100}%`, width: `${100 - L.pad * 200}%`, height: `${100 - L.pad * 200}%`, objectFit: "contain" }} />
          {[at + 0.35, ...sweepAt].map((s, i) => <Sweep key={i} t={t} at={s} />)}
        </div>
      </div>
    </div>
  );
};

// diagonal light sweep across a surface
export const Sweep: React.FC<{ t: number; at: number; dur?: number; strength?: number }> = ({ t, at, dur = 0.8, strength = 0.45 }) => {
  if (t < at || t > at + dur) return null;
  const x = lin(t, at, at + dur, -120, 120, EIO);
  return <div style={{ position: "absolute", inset: 0, pointerEvents: "none", mixBlendMode: "screen",
    background: `linear-gradient(105deg, rgba(255,255,255,0) ${35 + x}%, rgba(255,255,255,${strength}) ${50 + x}%, rgba(255,255,255,0) ${65 + x}%)` }} />;
};

// ---------- skewed broadcast panel ----------
export const Panel: React.FC<{ x: number; y: number; w: number; h: number; t: number; at: number; from?: "left" | "right" | "top" | "bottom";
  out?: number; skew?: number; bg?: string; edge?: string; children?: React.ReactNode; sweepAt?: number[]; style?: React.CSSProperties }> = ({
  x, y, w, h, t, at, from = "left", out, skew = -12, bg, edge = C.pink, children, sweepAt = [], style,
}) => {
  const { width: W, height: H } = useVideoConfig();
  const k = lin(t, at, at + 0.7, 0, 1);
  const ko = out !== undefined ? lin(t, out, out + 0.4, 0, 1, EI) : 0;
  const d = 1 - k + ko;
  const dx = from === "left" ? -d * (x + w + 200) : from === "right" ? d * (W - x + 200) : 0;
  const dy = from === "top" ? -d * (y + h + 200) : from === "bottom" ? d * (H - y + 200) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `translate(${dx}px, ${dy}px)`, ...style }}>
      <div style={{ position: "absolute", inset: 0, transform: `skewX(${skew}deg)`, overflow: "hidden",
        background: bg ?? `linear-gradient(120deg, rgba(58,18,102,0.92), rgba(28,10,51,0.92) 60%, rgba(16,16,20,0.95))`,
        boxShadow: "0 30px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.12)", borderRadius: 6 }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 8, background: edge }} />
        <div style={{ position: "absolute", inset: 0, opacity: 0.07, backgroundImage: "repeating-linear-gradient(-66deg, #fff 0 1px, transparent 1px 16px)" }} />
        {[at + 0.45, ...sweepAt].map((s, i) => <Sweep key={i} t={t} at={s} strength={0.22} />)}
      </div>
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
    </div>
  );
};

// ---------- small label in a pink parallelogram ----------
export const Tag: React.FC<{ children: React.ReactNode; size?: number; bg?: string; color?: string; outline?: boolean; upper?: boolean; style?: React.CSSProperties }> = ({
  children, size = 30, bg = C.pink, color = C.white, outline, upper = true, style,
}) => (
  <div style={{ display: "inline-block", position: "relative", padding: `${size * 0.18}px ${size * 0.7}px`, ...style }}>
    <div style={{ position: "absolute", inset: 0, transform: "skewX(-14deg)", background: outline ? "rgba(0,0,0,0.35)" : bg,
      border: outline ? `3px solid ${bg}` : undefined, boxShadow: outline ? undefined : `0 8px 24px rgba(244,59,155,0.35)` }} />
    <div style={{ position: "relative", fontFamily: DISPLAY, fontWeight: 800, fontStyle: "italic", fontSize: size, letterSpacing: "0.12em",
      color, textTransform: upper ? "uppercase" : "none", lineHeight: 1.1, whiteSpace: "nowrap" }}>{children}</div>
  </div>
);

export const Kicker: React.FC<{ children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }> = ({ children, size = 26, color = C.mist, style }) => (
  <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: size, letterSpacing: "0.32em", color, textTransform: "uppercase", whiteSpace: "nowrap", ...style }}>{children}</div>
);

// ---------- full-screen diagonal wipe; fully covered at `at` ----------
export const Wipe: React.FC<{ t: number; at: number; dur?: number }> = ({ t, at, dur = 0.9 }) => {
  const { width: W, height: H } = useVideoConfig();
  if (t < at - dur / 2 - 0.2 || t > at + dur / 2 + 0.2) return null;
  const slab = (delay: number, width: number, bg: string, z: number) => {
    const p = lin(t, at - dur / 2 + delay, at + dur / 2 + delay, 0, 1, EIO);
    const x = -width - 500 + p * (W + width + 1000);
    return <div key={z} style={{ position: "absolute", left: x, top: -200, width, height: H + 400, background: bg, transform: "skewX(-20deg)", zIndex: z }} />;
  };
  // centre of each slab crosses screen centre at at+delay; the black slab (delay 0) covers everything at `at`
  return (
    <AbsoluteFill style={{ zIndex: 50, pointerEvents: "none" }}>
      {slab(-0.09, 260, C.pink, 1)}
      {slab(-0.045, 420, C.violet, 2)}
      {slab(0, 3600, `linear-gradient(90deg, ${C.black} 0%, ${C.deep} 50%, ${C.black} 100%)`, 3)}
      {slab(0.06, 90, C.pinkHot, 4)}
    </AbsoluteFill>
  );
};

// ---------- counter ----------
export const count = (t: number, at: number, dur: number, to: number) => Math.round(lin(t, at, at + dur, 0, to, EO));

// fit long player names: Barlow Condensed 800 uppercase ~0.5 em per glyph
export const fitSize = (names: string[], maxW: number, base: number) => {
  const est = (s: string) => [...s.toUpperCase()].reduce((a, ch) => a + (ch === " " ? 0.22 : "MW".includes(ch) ? 0.66 : "IJ1".includes(ch) ? 0.26 : 0.5), 0);
  const widest = Math.max(...names.map(est));
  return Math.min(base, Math.floor(maxW / widest));
};

export const Fade: React.FC<{ o: number; children: React.ReactNode }> = ({ o, children }) =>
  o <= 0 ? null : <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;

export { EO, EIO, EI };
