// Glowing faceless protagonist: a parametric flat-vector figure posed by joint angles.
// Units: figure is ~200 units tall when standing; it is drawn relative to the ground point (x, y) in screen px.
import React from "react";

export type Pose = {
  tor: number;            // torso lean (deg, + = forward / right)
  hip: number;            // hip height above ground (units)
  hx?: number;            // hip x offset (units)
  a1: number; a2: number; // back arm: upper, lower (deg from straight down, + = forward)
  b1: number; b2: number; // front arm
  l1: number; l2: number; // back leg: thigh, shin
  r1: number; r2: number; // front leg
  head?: number;          // head tilt (deg)
};
const D = Math.PI / 180;
const at = (x: number, y: number, len: number, ang: number) => [x + Math.sin(ang * D) * len, y + Math.cos(ang * D) * len] as const;

export const lerpPose = (a: Pose, b: Pose, k: number): Pose => {
  const kk = Math.max(0, Math.min(1, k));
  const o: Record<string, number> = {};
  (Object.keys(a) as (keyof Pose)[]).forEach((key) => { o[key] = (a[key] ?? 0) + ((b[key] ?? 0) - (a[key] ?? 0)) * kk; });
  return o as unknown as Pose;
};

export const P = {
  stand: { tor: 0, hip: 92, a1: -6, a2: -4, b1: 6, b2: 4, l1: -3, l2: -3, r1: 3, r2: 3 } as Pose,
  sad: { tor: 10, hip: 91, a1: 2, a2: 0, b1: 8, b2: 6, l1: -3, l2: -3, r1: 3, r2: 3, head: 22 } as Pose,
  sit: { tor: 4, hip: 50, a1: 20, a2: 70, b1: 26, b2: 76, l1: 86, l2: 6, r1: 92, r2: 8 } as Pose,
  sitSad: { tor: 22, hip: 50, a1: 30, a2: 95, b1: 36, b2: 100, l1: 86, l2: 6, r1: 92, r2: 8, head: 26 } as Pose,
  kneelDua: { tor: 2, hip: 20, hx: -6, a1: 40, a2: 150, b1: 46, b2: 156, l1: 92, l2: -84, r1: 96, r2: -80, head: -6 } as Pose,
  push: { tor: 30, hip: 86, a1: 70, a2: 86, b1: 76, b2: 92, l1: -26, l2: -34, r1: 18, r2: 6 } as Pose,
  carry: { tor: 6, hip: 88, a1: 160, a2: 175, b1: 168, b2: 182, l1: -8, l2: -10, r1: 8, r2: 2, head: 6 } as Pose,
  reach: { tor: 14, hip: 90, a1: -10, a2: -6, b1: 74, b2: 84, l1: -10, l2: -12, r1: 12, r2: 8 } as Pose,
  stop: { tor: -10, hip: 90, a1: -14, a2: -8, b1: 64, b2: 150, l1: -16, l2: -14, r1: 6, r2: 4, head: -6 } as Pose,
  firm: { tor: 8, hip: 84, a1: -24, a2: -8, b1: 24, b2: 8, l1: -20, l2: -16, r1: 20, r2: 16 } as Pose,
  cry: { tor: 20, hip: 50, a1: 60, a2: 170, b1: 64, b2: 172, l1: 86, l2: 6, r1: 92, r2: 8, head: 28 } as Pose,
  joy: { tor: -4, hip: 92, a1: 150, a2: 160, b1: 148, b2: 158, l1: -3, l2: -3, r1: 3, r2: 3, head: -10 } as Pose,
};
// walking cycle at phase ph (radians)
export const walk = (ph: number, stride = 1): Pose => {
  const s = Math.sin(ph), c = Math.cos(ph);
  return {
    tor: 6, hip: 90 + Math.abs(c) * 3, a1: -20 * s * stride, a2: -20 * s * stride + 14, b1: 20 * s * stride, b2: 20 * s * stride + 14,
    l1: 24 * s * stride, l2: 24 * s * stride - 26 * Math.max(0, -c) * stride, r1: -24 * s * stride, r2: -24 * s * stride - 26 * Math.max(0, c) * stride, head: 2,
  };
};

export const Figure: React.FC<{
  x: number; y: number; h?: number; pose: Pose; flip?: boolean; color?: string; glow?: number; o?: number; heart?: number; children?: React.ReactNode;
}> = ({ x, y, h = 300, pose, flip, color = "#ffffff", glow = 1, o = 1, heart = 0, children }) => {
  const s = h / 200, p = pose, hx = p.hx ?? 0;
  const hip = [hx, -p.hip] as const;
  const shoulder = [hip[0] + Math.sin(p.tor * D) * 64, hip[1] - Math.cos(p.tor * D) * 64] as const;
  const neck = [shoulder[0] + Math.sin(p.tor * D) * 12, shoulder[1] - Math.cos(p.tor * D) * 12] as const;
  const hd = (p.head ?? 0) + p.tor, headC = [neck[0] + Math.sin(hd * D) * 16, neck[1] - Math.cos(hd * D) * 16] as const;
  const limb = (ox: number, oy: number, u: number, l: number, A: number, B: number) => {
    const m = at(ox, oy, u, A), e = at(m[0], m[1], l, B);
    return `M${ox.toFixed(1)} ${oy.toFixed(1)} L${m[0].toFixed(1)} ${m[1].toFixed(1)} L${e[0].toFixed(1)} ${e[1].toFixed(1)}`;
  };
  const sw = { stroke: color, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, opacity: Math.min(0.999, o) }}>
      <svg width={260 * s} height={300 * s} viewBox="-130 -260 260 300" style={{ position: "absolute", left: -130 * s, top: -260 * s, overflow: "visible", transform: flip ? "scaleX(-1)" : undefined,
        filter: glow > 0 ? `drop-shadow(0 0 ${10 * glow * Math.max(1, s)}px rgba(255,255,255,${0.75 * glow})) drop-shadow(0 0 ${28 * glow * Math.max(1, s)}px rgba(190,225,255,${0.45 * glow}))` : undefined }}>
        <path d={limb(shoulder[0], shoulder[1], 34, 32, p.a1, p.a2)} {...sw} strokeWidth={13} opacity={0.82} />
        <path d={limb(hip[0], hip[1], 46, 46, p.l1, p.l2)} {...sw} strokeWidth={16} opacity={0.82} />
        <path d={`M${hip[0]} ${hip[1]} L${shoulder[0]} ${shoulder[1]}`} {...sw} strokeWidth={30} />
        <path d={limb(hip[0], hip[1], 46, 46, p.r1, p.r2)} {...sw} strokeWidth={16} />
        <path d={`M${shoulder[0]} ${shoulder[1]} L${neck[0]} ${neck[1]}`} {...sw} strokeWidth={10} />
        <circle cx={headC[0]} cy={headC[1]} r={17} fill={color} />
        <path d={limb(shoulder[0], shoulder[1], 34, 32, p.b1, p.b2)} {...sw} strokeWidth={13} />
        {heart > 0 && (
          <g transform={`translate(${(hip[0] + shoulder[0]) / 2 + 3} ${(hip[1] + shoulder[1]) / 2 - 10}) scale(${0.6 + 0.4 * heart})`} opacity={Math.min(1, heart)}>
            <path d="M0 6 C-14 -4 -10 -16 0 -9 C10 -16 14 -4 0 6Z" fill="#ffcf5a" style={{ filter: "drop-shadow(0 0 6px #ffcf5a)" }} />
          </g>
        )}
      </svg>
      {children}
    </div>
  );
};
