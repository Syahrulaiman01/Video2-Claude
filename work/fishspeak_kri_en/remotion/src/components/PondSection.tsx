import React from "react";
import { AbsoluteFill, random } from "remotion";
import { H, W } from "../theme";
import { useTime } from "./Scene";
import { SurfaceLine, Underwater } from "./Underwater";

/**
 * Animated pond cross-section: sky and tree line above, sloped earth banks, water body below `surface`.
 * `children` render inside the water body (clipped to it) — fish, concept layers, scan reveals.
 */
export const PondSection: React.FC<{ surface: number; sky?: [string, string]; children?: React.ReactNode; leftBank?: number; rightBank?: number; tint?: [string, string, string] }> = ({
  surface,
  sky = ["#5DB8F5", "#E5F5FF"],
  children,
  leftBank = 120,
  rightBank = 120,
  tint,
}) => {
  const { t } = useTime();
  const bottom = H - 90;
  const clip = `polygon(0 ${surface}px, ${W}px ${surface}px, ${W}px ${surface}px, ${W - rightBank}px ${bottom}px, ${leftBank}px ${bottom}px, 0 ${surface}px)`;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${sky[0]} 0%, ${sky[1]} ${(surface / H) * 100}%, #3A2A1C ${(surface / H) * 100}%, #24180F 100%)` }} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        {/* tree line on the far bank */}
        {new Array(16).fill(0).map((_, i) => {
          const x = -20 + i * 72 + random(`ps${i}`) * 30;
          const h = 60 + random(`psh${i}`) * 90;
          const sway = Math.sin(t * 1.1 + i) * 4;
          return (
            <g key={i} fill="#2E6B55">
              <rect x={x - 3} y={surface - 40 - h} width={6} height={h} fill="#3B4A3A" />
              {[0, 1, 2, 3, 4].map((k) => (
                <path key={k} d={`M ${x} ${surface - 40 - h} q ${-40 + k * 20 + sway} ${-10 + Math.abs(k - 2) * 6} ${-64 + k * 32 + sway} ${18 + Math.abs(k - 2) * 8}`} stroke="#2E6B55" strokeWidth={7} fill="none" strokeLinecap="round" />
              ))}
            </g>
          );
        })}
        <path d={`M 0 ${surface - 44} Q ${W / 2} ${surface - 64} ${W} ${surface - 44} L ${W} ${surface} L 0 ${surface} Z`} fill="#3E8E6E" />
      </svg>
      <AbsoluteFill style={{ clipPath: clip }}>
        <Underwater top={surface} seed="psw" seabed={false} tint={tint} />
        <AbsoluteFill>{children}</AbsoluteFill>
      </AbsoluteFill>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <path d={`M ${leftBank} ${bottom} L ${W - rightBank} ${bottom}`} stroke="#5A4128" strokeWidth={10} />
        <path d={`M 0 ${surface} L ${leftBank} ${bottom}`} stroke="#5A4128" strokeWidth={8} />
        <path d={`M ${W} ${surface} L ${W - rightBank} ${bottom}`} stroke="#5A4128" strokeWidth={8} />
      </svg>
      <SurfaceLine y={surface} amp={7} />
    </AbsoluteFill>
  );
};
