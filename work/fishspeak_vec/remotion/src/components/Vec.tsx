import React from "react";
import { AbsoluteFill, random } from "remotion";
import { C, FONT_BODY, FONT_DISPLAY, H, W, springAt, tween } from "../theme";
import { useTime } from "./Scene";

/** Flat vector palette: FishSpeak brand colours + a few warm accents for food, money and warnings. */
export const V = {
  ink: C.navy,
  blue: C.blue,
  cyan: C.cyan,
  ice: C.ice,
  white: C.white,
  sky: "#BFE6FA",
  water: "#3FB6E0",
  waterDeep: "#1C86C2",
  sand: "#F6E2B3",
  sandDark: "#E3C487",
  pellet: "#C97B2E",
  pelletHi: "#E9A55A",
  gold: "#F7C443",
  coral: "#FF6B5B",
  green: "#3DBE8B",
  murky: "#7E9B5A",
  weed: "#2FA37A",
  fish: "#FFB547",
  fishBelly: "#FFE3A3",
  OUT: 6, // outline width
};

export type Mood = "happy" | "eager" | "full" | "stressed" | "calm";

/**
 * Cute flat vector fish (tilapia-ish). Origin = body centre, faces right.
 * `belly` 0..1 inflates the body; `mouth` 0..1 opens it; `mood` sets eyes/brows/extras.
 */
export const VFish: React.FC<{ x: number; y: number; s?: number; flip?: boolean; belly?: number; mouth?: number; mood?: Mood; color?: string; tilt?: number; blink?: boolean }> = ({
  x, y, s = 1, flip = false, belly = 0, mouth = 0, mood = "happy", color = V.fish, tilt = 0, blink = false,
}) => {
  const { t } = useTime();
  const wag = Math.sin(t * (mood === "stressed" ? 16 : 8) + x) * 10;
  const bh = 62 + belly * 34; // half height
  const bw = 100 + belly * 14;
  const shake = mood === "stressed" ? Math.sin(t * 40) * 2 : 0;
  const o = V.OUT;
  return (
    <g transform={`translate(${x + shake} ${y}) rotate(${tilt}) scale(${flip ? -s : s} ${s})`}>
      {/* tail */}
      <path d={`M ${-bw + 18} 0 L ${-bw - 54} ${-46 + wag} Q ${-bw - 40} 0 ${-bw - 54} ${46 - wag} Z`} fill={color} stroke={V.ink} strokeWidth={o} strokeLinejoin="round" />
      {/* dorsal + pelvic fins */}
      <path d={`M -40 ${-bh + 10} Q -10 ${-bh - 46} 40 ${-bh + 8} Z`} fill={color} stroke={V.ink} strokeWidth={o} strokeLinejoin="round" />
      <path d={`M -10 ${bh - 10} Q 4 ${bh + 30} 26 ${bh - 8} Z`} fill={color} stroke={V.ink} strokeWidth={o} strokeLinejoin="round" />
      {/* body */}
      <ellipse cx={0} cy={0} rx={bw} ry={bh} fill={color} stroke={V.ink} strokeWidth={o} />
      <path d={`M ${-bw * 0.55} ${bh * 0.35} Q 0 ${bh * 1.05} ${bw * 0.62} ${bh * 0.3}`} fill={V.fishBelly} stroke="none" opacity={0.9} />
      {/* stripes */}
      {[-30, 0, 30].map((sx) => (
        <path key={sx} d={`M ${sx} ${-bh * 0.82} Q ${sx - 8} 0 ${sx} ${bh * 0.5}`} stroke="rgba(7,28,53,0.18)" strokeWidth={7} fill="none" strokeLinecap="round" />
      ))}
      {/* gill + pectoral fin */}
      <path d={`M ${bw * 0.45} ${-bh * 0.55} Q ${bw * 0.3} 0 ${bw * 0.45} ${bh * 0.5}`} stroke={V.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={`M ${bw * 0.2} ${bh * 0.1} q -30 ${10 + Math.sin(t * 6) * 8} -40 36 q 26 -4 40 -16 z`} fill={V.fishBelly} stroke={V.ink} strokeWidth={4} strokeLinejoin="round" />
      {/* eye */}
      {blink || mood === "full" ? (
        <path d={`M ${bw * 0.58} -22 q 14 12 28 0`} stroke={V.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <circle cx={bw * 0.65} cy={-18} r={mood === "eager" ? 22 : 19} fill={V.white} stroke={V.ink} strokeWidth={5} />
          <circle cx={bw * 0.65 + (mood === "stressed" ? Math.sin(t * 12) * 4 : 5)} cy={-16} r={mood === "eager" ? 11 : 9} fill={V.ink} />
          <circle cx={bw * 0.65 + 8} cy={-22} r={3.5} fill={V.white} />
        </g>
      )}
      {mood === "stressed" && (
        <>
          <path d={`M ${bw * 0.48} -48 L ${bw * 0.8} -38`} stroke={V.ink} strokeWidth={6} strokeLinecap="round" />
          <path d={`M ${bw * 0.25} ${-bh - 10 - ((t * 60) % 30)} q -10 16 0 22 q 10 -6 0 -22 z`} fill={V.cyan} stroke={V.ink} strokeWidth={3} opacity={1 - ((t * 2) % 1)} />
        </>
      )}
      {mood === "happy" && <ellipse cx={bw * 0.6} cy={8} rx={10} ry={6} fill="#FF8F7A" opacity={0.6} />}
      {/* mouth */}
      {mouth > 0.05 ? (
        <ellipse cx={bw - 4} cy={10} rx={10 + mouth * 6} ry={4 + mouth * 14} fill={V.ink} />
      ) : mood === "stressed" ? (
        <path d={`M ${bw - 22} 18 q 10 -8 20 0`} stroke={V.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
      ) : (
        <path d={`M ${bw - 24} 10 q 12 10 22 0`} stroke={V.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};

/** One flat feed pellet. */
export const Pellet: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 11, o = 1 }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill={V.pellet} stroke={V.ink} strokeWidth={3.5} />
    <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.3} fill={V.pelletHi} />
  </g>
);

/** Pellets dropping from y0 and stopping at a floor (or sinking out). Deterministic. */
export const PelletRain: React.FC<{ start: number; count: number; x0: number; x1: number; y0: number; floor: number; rate?: number; seed?: string; speed?: number; vanish?: boolean; stop?: number }> = ({
  start, count, x0, x1, y0, floor, rate = 6, seed = "pr", speed = 900, vanish = false, stop = Infinity,
}) => {
  const { t } = useTime();
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "visible" }}>
      {new Array(count).fill(0).map((_, i) => {
        const s0 = start + i / rate;
        if (t < s0 || s0 > stop) return null;
        const dt = t - s0;
        const x = x0 + random(`${seed}x${i}`) * (x1 - x0) + Math.sin(dt * 3 + i) * 8;
        const yy = y0 + dt * speed * (0.75 + random(`${seed}v${i}`) * 0.5);
        if (vanish && yy >= floor) return null;
        const y = Math.min(floor - random(`${seed}f${i}`) * 26, yy);
        return <Pellet key={i} x={x} y={y} r={9 + random(`${seed}r${i}`) * 4} />;
      })}
    </svg>
  );
};

/** Flat pond cross-section: sky band, two-tone water with wavy top, sand bed, weeds. */
export const FlatPond: React.FC<{ surface: number; murk?: number; children?: React.ReactNode; bed?: number }> = ({ surface, murk = 0, children, bed = 1640 }) => {
  const { t } = useTime();
  const wave = (y: number, a: number, ph: number) =>
    `M 0 ${y} ` + new Array(13).fill(0).map((_, i) => `Q ${i * 90 + 45} ${y + (i % 2 ? a : -a) * Math.sin(t * 2 + ph)} ${(i + 1) * 90} ${y}`).join(" ") + ` L ${W} ${H} L 0 ${H} Z`;
  const mix = (a: string, b: string) => (murk > 0 ? b : a);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: V.sky }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <path d={wave(surface, 12, 0)} fill={V.water} stroke={V.ink} strokeWidth={V.OUT} />
        <path d={wave(surface + 260, 10, 1.4)} fill={V.waterDeep} opacity={0.55} />
        <rect x={0} y={surface + 6} width={W} height={H} fill={mix(V.water, V.murky)} opacity={murk * 0.75} />
        {new Array(8).fill(0).map((_, i) => (
          <circle key={i} cx={(i * 150 + t * 20) % (W + 80) - 40} cy={surface + 120 + (i % 3) * 180} r={6 + (i % 3) * 3} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={3} />
        ))}
        <path d={`M 0 ${bed} Q 270 ${bed - 30} 540 ${bed} T 1080 ${bed} L 1080 ${H} L 0 ${H} Z`} fill={V.sand} stroke={V.ink} strokeWidth={V.OUT} />
        {[90, 210, 860, 980].map((x, i) => (
          <path key={i} d={`M ${x} ${bed + 4} q ${-30 + Math.sin(t * 1.5 + i) * 12} -90 ${Math.sin(t * 1.5 + i) * 20} -180 q 30 80 10 180 z`} fill={V.weed} stroke={V.ink} strokeWidth={5} strokeLinejoin="round" />
        ))}
      </svg>
      <AbsoluteFill>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Rubber-stamp style label that slams in. */
export const Stamp: React.FC<{ text: string; at: number; x: number; y: number; color?: string; size?: number; rot?: number }> = ({ text, at, x, y, color = V.coral, size = 120, rot = -10 }) => {
  const { frame, t } = useTime();
  if (t < at) return null;
  const p = springAt(frame, at, { damping: 9, stiffness: 260 });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${2.2 - p * 1.2})`, opacity: Math.min(1, p * 3) }}>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: size, letterSpacing: -3, color: V.white, background: color, padding: `${size * 0.08}px ${size * 0.28}px`, border: `${V.OUT + 2}px solid ${V.ink}`, borderRadius: size * 0.16, boxShadow: `12px 12px 0 ${V.ink}`, whiteSpace: "nowrap", lineHeight: 1.05 }}>
        {text}
      </div>
    </div>
  );
};

/** Flat card with a hard offset shadow (neo-flat look). */
export const FlatCard: React.FC<{ x: number; y: number; w: number; h: number; at: number; bg?: string; children?: React.ReactNode; from?: "left" | "right" | "up" }> = ({ x, y, w, h, at, bg = V.white, children, from = "up" }) => {
  const { frame, t } = useTime();
  if (t < at - 0.01) return null;
  const p = springAt(frame, at, { damping: 12, stiffness: 170 });
  const off = (1 - p) * 220;
  const tr = from === "left" ? `translateX(${-off}px)` : from === "right" ? `translateX(${off}px)` : `translateY(${off}px)`;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: bg, border: `${V.OUT}px solid ${V.ink}`, borderRadius: 34, boxShadow: `12px 12px 0 ${V.ink}`, transform: `${tr} rotate(${(1 - p) * 4}deg)`, opacity: Math.min(1, p * 2), overflow: "hidden", boxSizing: "border-box" }}>
      {children}
    </div>
  );
};

/** Headline word block with a flat marker highlight behind it. */
export const Marker: React.FC<{ text: string; at: number; size?: number; color?: string; bg?: string; ink?: string }> = ({ text, at, size = 110, bg = V.cyan, ink = V.ink }) => {
  const { t } = useTime();
  const p = tween(t, [at, at + 0.35], [0, 1]);
  const q = tween(t, [at + 0.05, at + 0.35], [0, 1]);
  return (
    <span style={{ position: "relative", display: "inline-block", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: size, letterSpacing: -size * 0.035, color: ink, lineHeight: 1.05, padding: `0 ${size * 0.12}px`, opacity: q, transform: `translateY(${(1 - q) * 30}px)` }}>
      <span style={{ position: "absolute", left: 0, top: "18%", height: "72%", width: `${p * 100}%`, background: bg, borderRadius: 12, zIndex: 0 }} />
      <span style={{ position: "relative" }}>{text}</span>
    </span>
  );
};

/** Multi-colour circle wipe — the classic flat-vector scene transition. */
export const CircleWipe: React.FC<{ at: number; cx?: number; cy?: number; colors?: string[]; dur?: number }> = ({ at, cx = 540, cy = 960, colors = [V.cyan, V.blue, V.ink], dur = 0.7 }) => {
  const { t } = useTime();
  if (t < at || t > at + dur + 0.6) return null;
  const R = Math.hypot(W, H);
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {colors.map((c, i) => {
        const p = tween(t, [at + i * 0.08, at + i * 0.08 + dur], [0, 1]);
        const out = tween(t, [at + dur + 0.05 + i * 0.05, at + dur + 0.5 + i * 0.05], [0, 1]);
        return <circle key={i} cx={cx} cy={cy} r={p * R} fill={c} opacity={1 - out} />;
      })}
    </svg>
  );
};

/** Dotted flat background. */
export const DotBg: React.FC<{ bg?: string; dot?: string }> = ({ bg = V.ice, dot = "rgba(0,123,255,0.12)" }) => {
  const { t } = useTime();
  return <AbsoluteFill style={{ background: bg, backgroundImage: `radial-gradient(${dot} 4px, transparent 5px)`, backgroundSize: "56px 56px", backgroundPosition: `0 ${(t * 14) % 56}px` }} />;
};

/** Small flat label chip. */
export const Chip: React.FC<{ text: string; x: number; y: number; at: number; bg?: string; color?: string; size?: number }> = ({ text, x, y, at, bg = V.ink, color = V.white, size = 30 }) => {
  const { frame, t } = useTime();
  if (t < at) return null;
  const p = springAt(frame, at, { damping: 11, stiffness: 220 });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${p})`, fontFamily: FONT_BODY, fontWeight: 800, fontSize: size, color, background: bg, padding: `${size * 0.3}px ${size * 0.7}px`, borderRadius: 999, border: `4px solid ${V.ink}`, whiteSpace: "nowrap" }}>
      {text}
    </div>
  );
};
