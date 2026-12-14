import React from "react";
import { C, H, W, tween } from "../theme";
import { useTime } from "./Scene";

export type Link = { d: string; start: number; len: number };

/** Animated network lines: stroke draws on, then data pulses travel along it. */
export const Connectors: React.FC<{ links: Link[]; color?: string }> = ({ links, color = C.cyan }) => {
  const { t } = useTime();
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "visible" }}>
      <defs>
        <filter id="cn-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      {links.map((l, i) => {
        const p = tween(t, [l.start, l.start + 0.5], [0, 1]);
        if (p <= 0) return null;
        const pulse = ((t - l.start) * 0.9) % 1;
        return (
          <g key={i}>
            <path d={l.d} stroke={color} strokeWidth={8} fill="none" opacity={0.35} filter="url(#cn-glow)" strokeDasharray={l.len} strokeDashoffset={l.len * (1 - p)} />
            <path d={l.d} stroke={color} strokeWidth={3} fill="none" strokeLinecap="round" strokeDasharray={l.len} strokeDashoffset={l.len * (1 - p)} />
            {p >= 1 && (
              <path
                d={l.d}
                stroke={C.white}
                strokeWidth={5}
                fill="none"
                strokeLinecap="round"
                strokeDasharray={`14 ${l.len * 3}`}
                strokeDashoffset={-pulse * l.len * 1.2 + 14}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};

/** Small glowing node dot. */
export const Node: React.FC<{ x: number; y: number; start: number; r?: number }> = ({ x, y, start, r = 9 }) => {
  const { t } = useTime();
  const p = tween(t, [start, start + 0.35], [0, 1]);
  if (p <= 0) return null;
  const ring = ((t - start) * 0.8) % 1;
  return (
    <div style={{ position: "absolute", left: x - 40, top: y - 40, width: 80, height: 80, pointerEvents: "none" }}>
      <svg width={80} height={80}>
        <circle cx={40} cy={40} r={r + ring * 22} fill="none" stroke={C.cyan} strokeWidth={2} opacity={(1 - ring) * 0.8 * p} />
        <circle cx={40} cy={40} r={r * p} fill={C.white} stroke={C.cyan} strokeWidth={4} />
      </svg>
    </div>
  );
};
