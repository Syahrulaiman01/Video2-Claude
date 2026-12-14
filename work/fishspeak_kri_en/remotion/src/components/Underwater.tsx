import React from "react";
import { AbsoluteFill, random } from "remotion";
import { C, H, W } from "../theme";
import { useTime } from "./Scene";

/** Side-view fish silhouette (tilapia-like). Origin = centre, faces right. */
export const FishShape: React.FC<{ x: number; y: number; s?: number; color?: string; flip?: boolean; wag?: number; opacity?: number; stroke?: string }> = ({
  x, y, s = 1, color = "#9FD6E8", flip = false, wag = 0, opacity = 1, stroke,
}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={opacity}>
    <path d={`M -70 0 L ${-104} ${-28 + wag * 10} L ${-98} 0 L ${-104} ${28 - wag * 10} Z`} fill={color} stroke={stroke} strokeWidth={stroke ? 2 : 0} />
    <path d="M -76 0 C -50 -44 30 -52 74 -10 Q 82 0 74 10 C 30 50 -50 44 -76 0 Z" fill={color} stroke={stroke} strokeWidth={stroke ? 2 : 0} />
    <path d="M -30 -38 Q 0 -66 34 -40 Z" fill={color} opacity={0.85} />
    <path d="M -20 34 Q 0 52 20 36 Z" fill={color} opacity={0.85} />
    <path d="M 40 -24 Q 30 0 40 24" stroke="rgba(7,28,53,0.35)" strokeWidth={3} fill="none" />
    <circle cx={56} cy={-8} r={5} fill="#071C35" />
    <circle cx={57.5} cy={-9.5} r={1.6} fill="#FFFFFF" />
  </g>
);

export type Swimmer = { y: number; s: number; speed: number; phase: number; color?: string; dir?: 1 | -1 };

/** A school of fish swimming across, wrapping around the frame. */
export const School: React.FC<{ fish: Swimmer[]; width?: number; opacity?: number; stroke?: string }> = ({ fish, width = W, opacity = 1, stroke }) => {
  const { t } = useTime();
  return (
    <svg width={width} height={H} style={{ position: "absolute", inset: 0, overflow: "visible", opacity, pointerEvents: "none" }}>
      {fish.map((f, i) => {
        const span = width + 400;
        const dir = f.dir ?? 1;
        const p = ((t * f.speed + f.phase * span) % span + span) % span;
        const x = dir === 1 ? p - 200 : width + 200 - p;
        const y = f.y + Math.sin(t * 1.3 + i * 1.7) * 18;
        return <FishShape key={i} x={x} y={y} s={f.s} color={f.color} flip={dir === -1} wag={Math.sin(t * 9 + i)} stroke={stroke} />;
      })}
    </svg>
  );
};

export const makeSchool = (seed: string, n: number, y0: number, y1: number, s0 = 0.5, s1 = 1): Swimmer[] =>
  new Array(n).fill(0).map((_, i) => ({
    y: y0 + random(`${seed}y${i}`) * (y1 - y0),
    s: s0 + random(`${seed}s${i}`) * (s1 - s0),
    speed: 50 + random(`${seed}v${i}`) * 70,
    phase: random(`${seed}p${i}`),
    dir: random(`${seed}d${i}`) > 0.35 ? 1 : -1,
    color: ["#9FD6E8", "#B9E4F0", "#7FBFD6", "#C7EAF4"][i % 4],
  }));

/** Rising bubbles. */
export const Bubbles: React.FC<{ count?: number; seed?: string; area?: { x: number; y: number; w: number; h: number }; opacity?: number; speed?: number }> = ({
  count = 30, seed = "b", area = { x: 0, y: 0, w: W, h: H }, opacity = 0.7, speed = 90,
}) => {
  const { t } = useTime();
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity }}>
      {new Array(count).fill(0).map((_, i) => {
        const r = 3 + random(`${seed}r${i}`) * 9;
        const sp = speed * (0.6 + random(`${seed}v${i}`) * 0.8);
        const yy = area.y + area.h - (((t * sp + random(`${seed}y${i}`) * area.h) % area.h));
        const x = area.x + random(`${seed}x${i}`) * area.w + Math.sin(t * 2 + i) * 10;
        return (
          <g key={i}>
            <circle cx={x} cy={yy} r={r} fill="rgba(229,245,255,0.12)" stroke="rgba(229,245,255,0.7)" strokeWidth={1.5} />
            <circle cx={x - r * 0.35} cy={yy - r * 0.35} r={r * 0.25} fill="rgba(255,255,255,0.8)" />
          </g>
        );
      })}
    </svg>
  );
};

/** Underwater environment: depth gradient, god rays, caustic shimmer, seabed and floating specks. `top` is where the water starts. */
export const Underwater: React.FC<{ top?: number; tint?: [string, string, string]; rays?: number; seabed?: boolean; seed?: string }> = ({
  top = 0, tint = ["#1E8FB8", "#0A4E7E", "#062642"], rays = 1, seabed = true, seed = "uw",
}) => {
  const { t } = useTime();
  const h = H - top;
  return (
    <AbsoluteFill style={{ top, height: h }}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${tint[0]} 0%, ${tint[1]} 45%, ${tint[2]} 100%)` }} />
      <svg width={W} height={h} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id={`${seed}ray`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E5F5FF" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#E5F5FF" stopOpacity={0} />
          </linearGradient>
          <filter id={`${seed}blur`}><feGaussianBlur stdDeviation="14" /></filter>
        </defs>
        <g opacity={rays} filter={`url(#${seed}blur)`}>
          {new Array(7).fill(0).map((_, i) => {
            const x = 80 + i * 150 + Math.sin(t * 0.5 + i) * 40;
            const w = 50 + random(`${seed}rw${i}`) * 70;
            return <path key={i} d={`M ${x} 0 L ${x + w} 0 L ${x + w * 2.6 + 160} ${h * 0.85} L ${x + 120} ${h * 0.85} Z`} fill={`url(#${seed}ray)`} opacity={0.5 + 0.5 * Math.sin(t * 0.9 + i * 2)} />;
          })}
        </g>
        {/* caustic shimmer near the surface */}
        <g opacity={0.25 * rays}>
          {new Array(16).fill(0).map((_, i) => {
            const x = (i * 77 + t * 30) % (W + 100) - 50;
            return <ellipse key={i} cx={x} cy={30 + (i % 4) * 26} rx={40 + (i % 3) * 18} ry={6} fill="none" stroke="#FFFFFF" strokeWidth={2} transform={`rotate(${Math.sin(t + i) * 10} ${x} ${40})`} />;
          })}
        </g>
        {/* floating specks */}
        {new Array(50).fill(0).map((_, i) => {
          const x = (random(`${seed}sx${i}`) * W + t * (8 + random(`${seed}sv${i}`) * 14)) % W;
          const y = random(`${seed}sy${i}`) * h + Math.sin(t + i) * 8;
          return <circle key={`s${i}`} cx={x} cy={y} r={1 + random(`${seed}sr${i}`) * 2.2} fill="#E5F5FF" opacity={0.25} />;
        })}
        {seabed && (
          <g>
            <path transform={`scale(${W / 1080} 1)`} d={`M 0 ${h - 120} Q 200 ${h - 170} 420 ${h - 130} T 820 ${h - 140} T 1080 ${h - 120} L 1080 ${h} L 0 ${h} Z`} fill="#0A2A36" />
            {new Array(Math.round(W / 120)).fill(0).map((_, i) => {
              const x = 60 + i * 120 + random(`${seed}wx${i}`) * 40;
              const hh = 80 + random(`${seed}wh${i}`) * 120;
              const sway = Math.sin(t * 1.2 + i) * 16;
              return <path key={`w${i}`} d={`M ${x} ${h - 120} Q ${x + sway} ${h - 120 - hh / 2} ${x + sway * 1.6} ${h - 120 - hh}`} stroke="#1F5A4A" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />;
            })}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

/** Animated wavy water surface line (seen side-on), with the sky/air above. */
export const SurfaceLine: React.FC<{ y: number; amp?: number; color?: string; glow?: boolean }> = ({ y, amp = 10, color = "#E5F5FF", glow = true }) => {
  const { t } = useTime();
  const pts = new Array(28).fill(0).map((_, i) => {
    const x = (i / 27) * W;
    return `${x},${y + Math.sin(i * 0.7 + t * 2.4) * amp + Math.sin(i * 1.9 - t * 1.6) * amp * 0.4}`;
  });
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {glow && <polyline points={pts.join(" ")} stroke={C.cyan} strokeWidth={14} fill="none" opacity={0.25} />}
      <polyline points={pts.join(" ")} stroke={color} strokeWidth={4} fill="none" opacity={0.9} />
    </svg>
  );
};

/** Horizontal scan beam with a glowing trail, moving down over [y0, y1]. */
export const ScanBeam: React.FC<{ p: number; y0?: number; y1?: number; label?: string }> = ({ p, y0 = 0, y1 = H, label }) => {
  if (p <= 0 || p >= 1) return null;
  const y = y0 + (y1 - y0) * p;
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: y - 160, height: 160, background: "linear-gradient(180deg, transparent, rgba(0,212,239,0.18))" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: y - 3, height: 6, background: C.white, boxShadow: `0 0 40px 14px rgba(0,212,239,0.7)` }} />
      {label && <div style={{ position: "absolute", left: 70, top: y + 14, fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 24, letterSpacing: 4, color: C.cyan }}>{label}</div>}
    </>
  );
};
