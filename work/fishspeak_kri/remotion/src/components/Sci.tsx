import React from "react";
import { random } from "remotion";
import { C, FONT_BODY, H, W, tween } from "../theme";
import { useTime } from "./Scene";

/** Feed pellets with soft shading (shared gradient: render <PelletDefs/> once per svg). */
export const PelletDefs: React.FC = () => (
  <defs>
    <radialGradient id="pelG" cx="0.35" cy="0.3" r="0.75">
      <stop offset="0%" stopColor="#E7B071" />
      <stop offset="55%" stopColor="#B06A2C" />
      <stop offset="100%" stopColor="#5E3414" />
    </radialGradient>
  </defs>
);
export const SciPellet: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 9, o = 1 }) => <circle cx={x} cy={y} r={r} fill="url(#pelG)" opacity={o} />;

/** Pellets entering at the surface and sinking with drift; settle on `floor` (or vanish at `eatY` if given). */
export const SinkingFeed: React.FC<{ start: number; count: number; x0: number; x1: number; surface: number; floor: number; rate?: number; seed?: string; speed?: number; stop?: number; pileRise?: number }> = ({
  start, count, x0, x1, surface, floor, rate = 8, seed = "sf", speed = 260, stop = Infinity, pileRise = 0,
}) => {
  const { t } = useTime();
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "visible" }}>
      <PelletDefs />
      {new Array(count).fill(0).map((_, i) => {
        const s0 = start + i / rate;
        if (t < s0 || s0 > stop) return null;
        const dt = t - s0;
        const x = x0 + random(`${seed}x${i}`) * (x1 - x0) + Math.sin(dt * 2 + i) * 14;
        const rest = floor - random(`${seed}k${i}`) * (20 + pileRise) - (1 - Math.min(1, Math.abs(x - (x0 + x1) / 2) / ((x1 - x0) / 2))) * pileRise;
        const y = Math.min(rest, surface - 30 + dt * speed * (0.7 + random(`${seed}v${i}`) * 0.6));
        return <SciPellet key={i} x={x} y={y} r={7 + random(`${seed}r${i}`) * 4} />;
      })}
    </svg>
  );
};

/** HUD target brackets around a box, with a label tag. */
export const HudFrame: React.FC<{ x: number; y: number; w: number; h: number; label?: string; p: number; color?: string }> = ({ x, y, w, h, label, p, color = C.cyan }) => {
  if (p <= 0) return null;
  const L = 34;
  const g = (1 - p) * 30;
  const c = (dx: number, dy: number, sx: number, sy: number) => (
    <path d={`M ${dx + sx * L} ${dy} L ${dx} ${dy} L ${dx} ${dy + sy * L}`} stroke={color} strokeWidth={5} fill="none" strokeLinecap="round" />
  );
  return (
    <>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: p }}>
        {c(x - g, y - g, 1, 1)}
        {c(x + w + g, y - g, -1, 1)}
        {c(x - g, y + h + g, 1, -1)}
        {c(x + w + g, y + h + g, -1, -1)}
      </svg>
      {label && (
        <div style={{ position: "absolute", left: x - g, top: y - g - 52, opacity: p, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: C.navy, background: color, padding: "4px 14px", borderRadius: 8 }}>{label}</div>
      )}
    </>
  );
};

/** Glass HUD panel. */
export const HudPanel: React.FC<{ x: number; y: number; w: number; h: number; p: number; children?: React.ReactNode }> = ({ x, y, w, h, p, children }) => (
  <div style={{ position: "absolute", left: x, top: y + (1 - p) * 60, width: w, height: h, opacity: Math.min(1, p * 1.5), borderRadius: 28, background: "linear-gradient(150deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04) 55%, rgba(0,212,239,0.08))", border: "1.5px solid rgba(160,230,255,0.4)", boxShadow: "0 30px 60px rgba(0,0,0,0.35), 0 0 40px rgba(0,212,239,0.18)", backdropFilter: "blur(14px)", overflow: "hidden" }}>
    {children}
  </div>
);

/** A glowing line that draws itself along a function u → y (u 0..1), inside a w×h box. */
export const GlowLine: React.FC<{ w: number; h: number; f: (u: number) => number; p: number; color?: string; dot?: boolean; width?: number }> = ({ w, h, f, p, color = C.cyan, dot = true, width = 6 }) => {
  const n = 80;
  const pts = new Array(n + 1).fill(0).map((_, i) => `${(i / n) * w},${h - f(i / n) * h}`);
  const k = Math.max(1, Math.round(p * n));
  const d = "M " + pts.slice(0, k + 1).join(" L ");
  const [lx, ly] = pts[k].split(",").map(Number);
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={d} stroke={color} strokeWidth={width * 3} fill="none" opacity={0.2} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={color} strokeWidth={width} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {dot && p > 0.01 && (
        <>
          <circle cx={lx} cy={ly} r={16} fill={C.white} opacity={0.25} />
          <circle cx={lx} cy={ly} r={9} fill={C.white} stroke={color} strokeWidth={4} />
        </>
      )}
    </svg>
  );
};

/** Faint HUD grid. */
export const HudGrid: React.FC<{ w: number; h: number; step?: number; opacity?: number }> = ({ w, h, step = 60, opacity = 0.18 }) => (
  <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, opacity }}>
    {new Array(Math.floor(w / step) + 1).fill(0).map((_, i) => <line key={`v${i}`} x1={i * step} x2={i * step} y1={0} y2={h} stroke={C.cyan} strokeWidth={1} />)}
    {new Array(Math.floor(h / step) + 1).fill(0).map((_, i) => <line key={`h${i}`} y1={i * step} y2={i * step} x1={0} x2={w} stroke={C.cyan} strokeWidth={1} />)}
  </svg>
);

/** Murky haze/silt particles rising from a point. */
export const Silt: React.FC<{ cx: number; cy: number; spread: number; amount: number; seed?: string; color?: string }> = ({ cx, cy, spread, amount, seed = "silt", color = "#9DB07A" }) => {
  const { t } = useTime();
  if (amount <= 0) return null;
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <defs><filter id={`${seed}b`}><feGaussianBlur stdDeviation="6" /></filter></defs>
      {new Array(40).fill(0).map((_, i) => {
        const ph = (t * (0.18 + random(`${seed}v${i}`) * 0.2) + random(`${seed}p${i}`)) % 1;
        const x = cx + (random(`${seed}x${i}`) - 0.5) * spread * (0.6 + ph);
        const y = cy - ph * 700;
        return <circle key={i} cx={x} cy={y} r={6 + random(`${seed}r${i}`) * 14} fill={color} opacity={amount * 0.35 * (1 - ph)} filter={`url(#${seed}b)`} />;
      })}
    </svg>
  );
};

export const tw2 = tween;
