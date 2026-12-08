import React from "react";
import { random } from "remotion";
import { C, H, W } from "../theme";
import { useTime } from "./Scene";

export type PondPalette = {
  skyTop: string;
  skyBottom: string;
  far: string; // distant tree line
  near: string; // embankment
  waterTop: string;
  waterBottom: string;
  shimmer: string;
  light: string; // sun / moon glow colour
  lightOpacity: number;
};

export const PALETTES: Record<string, PondPalette> = {
  bright: {
    skyTop: "#7CCBFF", skyBottom: "#E5F5FF", far: "#2F7C8C", near: "#3E8E6E",
    waterTop: "#7FD8E6", waterBottom: "#0A86B8", shimmer: "#FFFFFF", light: "#FFF6D8", lightOpacity: 0.9,
  },
  deep: {
    skyTop: "#04111F", skyBottom: "#0E3A63", far: "#051628", near: "#061B30",
    waterTop: "#0F4C7A", waterBottom: "#041426", shimmer: "#7FE9FF", light: "#9ED8FF", lightOpacity: 0.45,
  },
  dawn: {
    skyTop: "#2C6FB8", skyBottom: "#FFD9B0", far: "#1E4E5E", near: "#24594B",
    waterTop: "#F6C9A0", waterBottom: "#0B5E8E", shimmer: "#FFF3E0", light: "#FFD08A", lightOpacity: 1,
  },
  noon: {
    skyTop: "#0A8DFF", skyBottom: "#CFEFFF", far: "#2A7187", near: "#2F8064",
    waterTop: "#8EE3F0", waterBottom: "#0377B0", shimmer: "#FFFFFF", light: "#FFFBE8", lightOpacity: 1,
  },
  night: {
    skyTop: "#020A15", skyBottom: "#0A2846", far: "#030C18", near: "#04111F",
    waterTop: "#0C3354", waterBottom: "#020A14", shimmer: "#9CD8FF", light: "#DDEBFF", lightOpacity: 0.55,
  },
};

const HORIZON = 900;

/** Illustrated cinematic aquaculture pond (paddlewheel aerators, jetty, tree line) with parallax. */
export const PondScene: React.FC<{
  palette: PondPalette;
  zoom?: number;
  panX?: number;
  panY?: number;
  sun?: { x: number; y: number; r: number; kind: "sun" | "moon" } | null;
  aerators?: boolean;
  stars?: number; // 0..1
  saturate?: number;
  seed?: string;
  jetty?: boolean;
}> = ({ palette: P, zoom = 1, panX = 0, panY = 0, sun = null, aerators = true, stars = 0, saturate = 1, seed = "pond", jetty = true }) => {
  const { t } = useTime();
  const layer = (depth: number): React.CSSProperties => ({
    position: "absolute",
    inset: 0,
    transform: `translate(${panX * depth}px, ${panY * depth}px) scale(${1 + (zoom - 1) * depth})`,
    transformOrigin: "50% 55%",
  });
  // tree line: palm silhouettes
  const palms = new Array(14).fill(0).map((_, i) => {
    const x = -40 + i * 86 + random(`${seed}px${i}`) * 40;
    const h = 120 + random(`${seed}ph${i}`) * 140;
    const lean = (random(`${seed}pl${i}`) - 0.5) * 40;
    return { x, h, lean };
  });
  return (
    <div style={{ position: "absolute", inset: 0, filter: saturate !== 1 ? `saturate(${saturate})` : undefined }}>
      {/* sky */}
      <div style={{ ...layer(0.15), background: `linear-gradient(180deg, ${P.skyTop} 0%, ${P.skyBottom} 46%, ${P.skyBottom} 100%)` }} />
      {stars > 0 && (
        <svg width={W} height={H} style={{ ...layer(0.1), opacity: stars }}>
          {new Array(70).fill(0).map((_, i) => (
            <circle
              key={i}
              cx={random(`${seed}sx${i}`) * W}
              cy={random(`${seed}sy${i}`) * HORIZON * 0.85}
              r={0.8 + random(`${seed}sr${i}`) * 2}
              fill="#fff"
              opacity={0.35 + 0.65 * Math.abs(Math.sin(t * 1.3 + i))}
            />
          ))}
        </svg>
      )}
      {sun && (
        <svg width={W} height={H} style={layer(0.2)}>
          <defs>
            <radialGradient id={`${seed}-glow`}>
              <stop offset="0%" stopColor={P.light} stopOpacity={P.lightOpacity} />
              <stop offset="100%" stopColor={P.light} stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={sun.x} cy={sun.y} r={sun.r * 5} fill={`url(#${seed}-glow)`} />
          <circle cx={sun.x} cy={sun.y} r={sun.r} fill={sun.kind === "sun" ? "#FFF7E2" : "#F2F7FF"} />
          {sun.kind === "moon" && <circle cx={sun.x + sun.r * 0.42} cy={sun.y - sun.r * 0.2} r={sun.r * 0.92} fill={P.skyTop} opacity={0.96} />}
        </svg>
      )}
      {/* far tree line */}
      <svg width={W} height={H} style={layer(0.35)}>
        <path
          d={`M-200 ${HORIZON} C 100 ${HORIZON - 70}, 300 ${HORIZON - 30}, 540 ${HORIZON - 60} S 980 ${HORIZON - 40}, 1300 ${HORIZON - 70} L 1300 ${HORIZON + 40} L -200 ${HORIZON + 40} Z`}
          fill={P.far}
        />
        {palms.map((p, i) => (
          <g key={i} transform={`translate(${p.x} ${HORIZON - 30})`} fill={P.far}>
            <path d={`M0 0 Q ${p.lean / 2} ${-p.h / 2} ${p.lean} ${-p.h}`} stroke={P.far} strokeWidth={6} fill="none" />
            {[0, 1, 2, 3, 4].map((k) => {
              const a = -150 + k * 60 + Math.sin(t * 0.8 + i + k) * 4;
              return (
                <ellipse
                  key={k}
                  cx={p.lean}
                  cy={-p.h}
                  rx={46}
                  ry={9}
                  transform={`rotate(${a} ${p.lean} ${-p.h}) translate(36 0)`}
                />
              );
            })}
          </g>
        ))}
      </svg>
      {/* water body */}
      <svg width={W} height={H} style={layer(0.6)}>
        <defs>
          <linearGradient id={`${seed}-water`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={P.waterTop} />
            <stop offset="100%" stopColor={P.waterBottom} />
          </linearGradient>
        </defs>
        <rect x={-200} y={HORIZON} width={W + 400} height={H - HORIZON + 200} fill={`url(#${seed}-water)`} />
        {/* embankment strip */}
        <path d={`M-200 ${HORIZON} L 1300 ${HORIZON} L 1300 ${HORIZON + 26} L -200 ${HORIZON + 34} Z`} fill={P.near} />
        {/* reflection of the light */}
        {sun && (
          <g opacity={0.55}>
            {new Array(14).fill(0).map((_, i) => {
              const y = HORIZON + 50 + i * i * 4.2;
              const w = 30 + i * 9 + Math.sin(t * 3 + i) * 10;
              return <rect key={i} x={sun.x - w / 2 + Math.sin(t * 2 + i) * 6} y={y} width={w} height={3 + i * 0.4} rx={2} fill={P.shimmer} />;
            })}
          </g>
        )}
        {/* shimmering ripple lines in perspective */}
        {new Array(26).fill(0).map((_, i) => {
          const y = HORIZON + 40 + Math.pow(i / 26, 1.7) * (H - HORIZON);
          const x = (random(`${seed}rx${i}`) * W + t * (12 + i * 2)) % (W + 300) - 150;
          const len = 40 + i * 9;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={len}
              height={1.5 + i * 0.12}
              rx={2}
              fill={P.shimmer}
              opacity={0.15 + 0.25 * Math.abs(Math.sin(t * 1.6 + i))}
            />
          );
        })}
        {/* paddlewheel aerators with foam */}
        {aerators &&
          [
            { x: 270, y: HORIZON + 140, s: 0.7 },
            { x: 800, y: HORIZON + 230, s: 1 },
          ].map((a, i) => (
            <g key={i} transform={`translate(${a.x} ${a.y}) scale(${a.s})`}>
              {new Array(9).fill(0).map((_, k) => {
                const ph = (t * 1.6 + k / 9) % 1;
                return (
                  <ellipse
                    key={k}
                    cx={(k - 4) * 26 + Math.sin(t * 7 + k) * 5}
                    cy={18 + ph * 26}
                    rx={30 + ph * 50}
                    ry={6 + ph * 12}
                    fill="#FFFFFF"
                    opacity={(1 - ph) * 0.55}
                  />
                );
              })}
              <rect x={-120} y={-10} width={240} height={14} rx={4} fill={P.near} />
              {new Array(6).fill(0).map((_, k) => {
                const a2 = t * 420 + k * 60;
                return (
                  <rect
                    key={k}
                    x={-110 + k * 42}
                    y={-24}
                    width={14}
                    height={42}
                    rx={3}
                    fill={P.far}
                    transform={`rotate(${Math.sin((a2 * Math.PI) / 180) * 22} ${-103 + k * 42} 0)`}
                  />
                );
              })}
              <rect x={-14} y={-34} width={28} height={22} rx={4} fill={P.far} />
            </g>
          ))}
      </svg>
      {/* foreground jetty (wooden walkway) */}
      {jetty && (
        <svg width={W} height={H} style={layer(1)}>
          {/* wooden walkway entering from the bottom-left corner */}
          <path d={`M -80 ${H + 40} L 330 ${HORIZON + 420} L 430 ${HORIZON + 420} L 260 ${H + 40} Z`} fill={P.near} />
          {new Array(12).fill(0).map((_, i) => {
            const f = i / 12;
            const y = HORIZON + 420 + Math.pow(f, 1.3) * (H - HORIZON - 380);
            const xl = 330 - f * 420;
            const xr = 430 - f * 180;
            return <line key={i} x1={xl} y1={y} x2={xr} y2={y} stroke={P.far} strokeWidth={2 + f * 5} opacity={0.7} />;
          })}
          {[0.15, 0.45, 0.8].map((f, i) => (
            <rect key={i} x={330 - f * 420 - 8} y={HORIZON + 420 + Math.pow(f, 1.3) * (H - HORIZON - 380) - 40 - f * 80} width={10 + f * 10} height={60 + f * 100} fill={P.far} />
          ))}
        </svg>
      )}
      {/* atmospheric haze at horizon */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, transparent 38%, ${P.skyBottom}55 47%, transparent 56%)`,
        }}
      />
    </div>
  );
};
