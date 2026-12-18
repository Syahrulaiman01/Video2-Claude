import React from "react";
import { random } from "remotion";
import { C, H, W } from "../theme";
import { useTime } from "./Scene";

/** Deterministic rising data/water particles. */
export const Particles: React.FC<{
  count?: number;
  seed?: string;
  color?: string;
  opacity?: number;
  speed?: number;
  size?: [number, number];
  area?: { x: number; y: number; w: number; h: number };
}> = ({ count = 40, seed = "p", color = C.cyan, opacity = 0.6, speed = 40, size = [2, 7], area }) => {
  const { t } = useTime();
  const A = area ?? { x: 0, y: 0, w: W, h: H };
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <defs>
        <radialGradient id={`pg-${seed}`}>
          <stop offset="0%" stopColor={color} stopOpacity={1} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      {new Array(count).fill(0).map((_, i) => {
        const r = size[0] + random(`${seed}r${i}`) * (size[1] - size[0]);
        const x0 = A.x + random(`${seed}x${i}`) * A.w;
        const sp = speed * (0.4 + random(`${seed}s${i}`));
        const y = A.y + A.h - (((random(`${seed}y${i}`) * A.h + t * sp) % A.h) + A.h) % A.h;
        const x = x0 + Math.sin(t * 0.8 + i) * 14;
        const tw = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.7);
        return <circle key={i} cx={x} cy={y} r={r * 2.2} fill={`url(#pg-${seed})`} opacity={opacity * (0.35 + 0.65 * tw)} />;
      })}
    </svg>
  );
};
