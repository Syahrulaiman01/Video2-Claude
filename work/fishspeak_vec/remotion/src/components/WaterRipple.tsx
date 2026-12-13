import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, EASE_OUT, H, W, tween } from "../theme";
import { useTime } from "./Scene";

const DIAG = Math.hypot(W, H);

/** Concentric expanding rings, like a drop landing on still water. */
export const RippleRings: React.FC<{
  start: number;
  cx?: number;
  cy?: number;
  rings?: number;
  color?: string;
  maxR?: number;
  duration?: number;
  width?: number;
  gap?: number;
}> = ({ start, cx = W / 2, cy = H / 2, rings = 4, color = C.cyan, maxR = DIAG * 0.6, duration = 1.6, width = 4, gap = 0.16 }) => {
  const { t } = useTime();
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {new Array(rings).fill(0).map((_, i) => {
        const s = start + i * gap;
        if (t < s || t > s + duration) return null;
        const p = tween(t, [s, s + duration], [0, 1], EASE_OUT);
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx={p * maxR}
            ry={p * maxR}
            fill="none"
            stroke={color}
            strokeWidth={width * (1 - p) + 0.5}
            opacity={(1 - p) * 0.9}
          />
        );
      })}
    </svg>
  );
};

/** Circular water-ripple wipe: reveals children from the centre with a glowing wave front. */
export const RippleReveal: React.FC<{
  start: number;
  duration?: number;
  cx?: number;
  cy?: number;
  children: React.ReactNode;
  edge?: string;
}> = ({ start, duration = 0.9, cx = W / 2, cy = H / 2, children, edge = C.cyan }) => {
  const { t } = useTime();
  const p = tween(t, [start, start + duration], [0, 1], EASE_IN_OUT);
  const r = p * DIAG * 0.62;
  // wobble the wave front slightly so it reads as water, not a hard circle
  const wobble = new Array(48)
    .fill(0)
    .map((_, i) => {
      const a = (i / 48) * Math.PI * 2;
      const rr = r * (1 + 0.025 * Math.sin(a * 6 + t * 9) * (1 - p));
      return `${cx + Math.cos(a) * rr}px ${cy + Math.sin(a) * rr}px`;
    })
    .join(",");
  if (t < start) return null;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: p >= 1 ? undefined : `polygon(${wobble})` }}>{children}</AbsoluteFill>
      {p < 1 && (
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <filter id="rr-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="10" />
            </filter>
          </defs>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={edge} strokeWidth={26} opacity={0.55 * (1 - p)} filter="url(#rr-glow)" />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.white} strokeWidth={3} opacity={0.8 * (1 - p)} />
          <circle cx={cx} cy={cy} r={r * 0.82} fill="none" stroke={edge} strokeWidth={2} opacity={0.5 * (1 - p)} />
        </svg>
      )}
    </AbsoluteFill>
  );
};
