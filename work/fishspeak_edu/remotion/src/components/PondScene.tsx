import React from "react";
import { random } from "remotion";
import { H, W } from "../theme";
import { useTime } from "./Scene";

export type PondPalette = {
  skyTop: string; skyBottom: string; far: string; near: string;
  waterTop: string; waterBottom: string; shimmer: string; light: string; lightOpacity: number;
};

export const PALETTES: Record<string, PondPalette> = {
  bright: { skyTop: "#5DB8F5", skyBottom: "#E5F5FF", far: "#2F7C8C", near: "#3E8E6E", waterTop: "#7FD8E6", waterBottom: "#0A86B8", shimmer: "#FFFFFF", light: "#FFF6D8", lightOpacity: 0.9 },
  deep: { skyTop: "#04111F", skyBottom: "#0E3A63", far: "#051628", near: "#061B30", waterTop: "#0F4C7A", waterBottom: "#041426", shimmer: "#7FE9FF", light: "#9ED8FF", lightOpacity: 0.45 },
  dawn: { skyTop: "#2C6FB8", skyBottom: "#FFD9B0", far: "#1E4E5E", near: "#24594B", waterTop: "#F6C9A0", waterBottom: "#0B5E8E", shimmer: "#FFF3E0", light: "#FFD08A", lightOpacity: 1 },
  holiday: { skyTop: "#0A8DFF", skyBottom: "#CFEFFF", far: "#2A7187", near: "#2F8064", waterTop: "#8EE3F0", waterBottom: "#0377B0", shimmer: "#FFFFFF", light: "#FFFBE8", lightOpacity: 1 },
  rain: { skyTop: "#3A4A5C", skyBottom: "#8A9AAB", far: "#26343F", near: "#2C3D3A", waterTop: "#6E8696", waterBottom: "#1D3242", shimmer: "#C9D6E0", light: "#C9D6E0", lightOpacity: 0.2 },
  dusk: { skyTop: "#0E2A52", skyBottom: "#F49A6A", far: "#12233A", near: "#152B33", waterTop: "#C9826A", waterBottom: "#0A2440", shimmer: "#FFD7B8", light: "#FFB37A", lightOpacity: 0.9 },
  night: { skyTop: "#020A15", skyBottom: "#0A2846", far: "#030C18", near: "#04111F", waterTop: "#0C3354", waterBottom: "#020A14", shimmer: "#9CD8FF", light: "#DDEBFF", lightOpacity: 0.55 },
};

/** Illustrated cinematic aquaculture pond (paddlewheel aerators, bunds, tree line) with parallax. */
export const PondScene: React.FC<{
  palette: PondPalette;
  zoom?: number;
  panX?: number;
  panY?: number;
  sun?: { x: number; y: number; r: number; kind: "sun" | "moon" } | null;
  aerators?: boolean;
  stars?: number;
  horizon?: number;
  seed?: string;
  width?: number;
}> = ({ palette: P, zoom = 1, panX = 0, panY = 0, sun = null, aerators = true, stars = 0, horizon = 520, seed = "pond", width = W }) => {
  const { t } = useTime();
  const HZ = horizon;
  const layer = (depth: number): React.CSSProperties => ({
    position: "absolute",
    inset: 0,
    transform: `translate(${panX * depth}px, ${panY * depth}px) scale(${1 + (zoom - 1) * depth})`,
    transformOrigin: "50% 55%",
  });
  const n = Math.ceil(width / 90) + 2;
  const palms = new Array(n).fill(0).map((_, i) => ({
    x: -60 + i * 90 + random(`${seed}px${i}`) * 50,
    h: 90 + random(`${seed}ph${i}`) * 120,
    lean: (random(`${seed}pl${i}`) - 0.5) * 40,
  }));
  return (
    <div style={{ position: "absolute", inset: 0, width, overflow: "hidden" }}>
      <div style={{ ...layer(0.15), background: `linear-gradient(180deg, ${P.skyTop} 0%, ${P.skyBottom} ${(HZ / H) * 100}%, ${P.skyBottom} 100%)` }} />
      {stars > 0 && (
        <svg width={width} height={H} style={{ ...layer(0.1), opacity: stars }}>
          {new Array(90).fill(0).map((_, i) => (
            <circle key={i} cx={random(`${seed}sx${i}`) * width} cy={random(`${seed}sy${i}`) * HZ * 0.85} r={0.8 + random(`${seed}sr${i}`) * 2} fill="#fff" opacity={0.35 + 0.65 * Math.abs(Math.sin(t * 1.3 + i))} />
          ))}
        </svg>
      )}
      {sun && (
        <svg width={width} height={H} style={layer(0.2)}>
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
      <svg width={width} height={H} style={layer(0.35)}>
        <path d={`M-200 ${HZ} C ${width * 0.1} ${HZ - 60}, ${width * 0.3} ${HZ - 25}, ${width * 0.5} ${HZ - 50} S ${width * 0.9} ${HZ - 35}, ${width + 200} ${HZ - 60} L ${width + 200} ${HZ + 40} L -200 ${HZ + 40} Z`} fill={P.far} />
        {palms.map((p, i) => (
          <g key={i} transform={`translate(${p.x} ${HZ - 25})`} fill={P.far}>
            <path d={`M0 0 Q ${p.lean / 2} ${-p.h / 2} ${p.lean} ${-p.h}`} stroke={P.far} strokeWidth={5} fill="none" />
            {[0, 1, 2, 3, 4].map((k) => (
              <ellipse key={k} cx={p.lean} cy={-p.h} rx={40} ry={8} transform={`rotate(${-150 + k * 60 + Math.sin(t * 0.8 + i + k) * 4} ${p.lean} ${-p.h}) translate(30 0)`} />
            ))}
          </g>
        ))}
      </svg>
      <svg width={width} height={H} style={layer(0.6)}>
        <defs>
          <linearGradient id={`${seed}-water`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={P.waterTop} />
            <stop offset="100%" stopColor={P.waterBottom} />
          </linearGradient>
        </defs>
        <rect x={-200} y={HZ} width={width + 400} height={H - HZ + 200} fill={`url(#${seed}-water)`} />
        <path d={`M-200 ${HZ} L ${width + 200} ${HZ} L ${width + 200} ${HZ + 22} L -200 ${HZ + 28} Z`} fill={P.near} />
        {/* pond bunds (dividers between ponds) receding in perspective */}
        <path d={`M ${width * 0.3} ${HZ + 24} L ${width * 0.08} ${H + 50} L ${width * 0.02} ${H + 50} L ${width * 0.29} ${HZ + 24} Z`} fill={P.near} opacity={0.9} />
        {sun && (
          <g opacity={0.55}>
            {new Array(12).fill(0).map((_, i) => {
              const y = HZ + 30 + i * i * 3.2;
              const w = 40 + i * 12 + Math.sin(t * 3 + i) * 12;
              return <rect key={i} x={sun.x - w / 2 + Math.sin(t * 2 + i) * 6} y={y} width={w} height={2.5 + i * 0.4} rx={2} fill={P.shimmer} />;
            })}
          </g>
        )}
        {new Array(30).fill(0).map((_, i) => {
          const y = HZ + 30 + Math.pow(i / 30, 1.7) * (H - HZ);
          const x = ((random(`${seed}rx${i}`) * width + t * (14 + i * 2)) % (width + 300)) - 150;
          return <rect key={i} x={x} y={y} width={50 + i * 10} height={1.5 + i * 0.1} rx={2} fill={P.shimmer} opacity={0.15 + 0.25 * Math.abs(Math.sin(t * 1.6 + i))} />;
        })}
        {aerators &&
          [
            { x: width * 0.46, y: HZ + 90, s: 0.6 },
            { x: width * 0.78, y: HZ + 170, s: 0.9 },
          ].map((a, i) => (
            <g key={i} transform={`translate(${a.x} ${a.y}) scale(${a.s})`}>
              {new Array(9).fill(0).map((_, k) => {
                const ph = (t * 1.6 + k / 9) % 1;
                return <ellipse key={k} cx={(k - 4) * 26 + Math.sin(t * 7 + k) * 5} cy={18 + ph * 26} rx={30 + ph * 50} ry={6 + ph * 12} fill="#FFFFFF" opacity={(1 - ph) * 0.55} />;
              })}
              <rect x={-120} y={-10} width={240} height={14} rx={4} fill={P.near} />
              {new Array(6).fill(0).map((_, k) => (
                <rect key={k} x={-110 + k * 42} y={-24} width={14} height={42} rx={3} fill={P.far} transform={`rotate(${Math.sin(((t * 420 + k * 60) * Math.PI) / 180) * 22} ${-103 + k * 42} 0)`} />
              ))}
              <rect x={-14} y={-34} width={28} height={22} rx={4} fill={P.far} />
            </g>
          ))}
      </svg>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, transparent ${(HZ / H) * 100 - 10}%, ${P.skyBottom}44 ${(HZ / H) * 100}%, transparent ${(HZ / H) * 100 + 10}%)` }} />
    </div>
  );
};
