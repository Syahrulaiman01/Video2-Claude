import React from "react";
import { random } from "remotion";
import { C, FONT_BODY, FONT_DISPLAY, H, W, tween } from "../theme";
import { useTime } from "./Scene";

/** Small label marking a visual as a concept illustration, not measured data. */
export const ConceptTag: React.FC<{ x?: number; y?: number; opacity?: number; text?: string }> = ({ x = 70, y = 236, opacity = 1, text = "ILUSTRASI KONSEP" }) => (
  <div style={{ position: "absolute", left: x, top: y, opacity, display: "flex", alignItems: "center", gap: 10, padding: "6px 16px", borderRadius: 999, border: "1.5px solid rgba(229,245,255,0.45)", background: "rgba(7,28,53,0.45)", fontFamily: FONT_BODY, fontWeight: 700, fontSize: 20, letterSpacing: 3, color: "rgba(229,245,255,0.85)" }}>
    <div style={{ width: 8, height: 8, borderRadius: 4, background: C.cyan }} />
    {text}
  </div>
);

/** One O₂ molecule (two bonded atoms). */
export const O2: React.FC<{ x: number; y: number; s?: number; rot?: number; opacity?: number }> = ({ x, y, s = 1, rot = 0, opacity = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
    <line x1={-16} y1={0} x2={16} y2={0} stroke="#E5F5FF" strokeWidth={6} />
    <circle cx={-18} cy={0} r={16} fill="url(#o2g)" stroke="#FFFFFF" strokeWidth={2} />
    <circle cx={18} cy={0} r={16} fill="url(#o2g)" stroke="#FFFFFF" strokeWidth={2} />
    <text x={-18} y={6} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={16} fill="#071C35">O</text>
    <text x={18} y={6} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={16} fill="#071C35">O</text>
  </g>
);

/** A field of drifting O₂ molecules. `density` 0..1 controls how many are visible. */
export const OxygenField: React.FC<{ density: number; seed?: string; area?: { x: number; y: number; w: number; h: number }; scale?: number }> = ({
  density, seed = "o2", area = { x: 0, y: 0, w: W, h: H }, scale = 1,
}) => {
  const { t } = useTime();
  const n = 40;
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <defs>
        <radialGradient id="o2g" cx="0.35" cy="0.35" r="0.7">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor={C.cyan} />
          <stop offset="100%" stopColor={C.blue} />
        </radialGradient>
      </defs>
      {new Array(n).fill(0).map((_, i) => {
        const vis = Math.max(0, Math.min(1, density * n - i));
        if (vis <= 0) return null;
        const x = area.x + ((random(`${seed}x${i}`) * area.w + Math.sin(t * 0.7 + i) * 30) % area.w);
        const y = area.y + ((random(`${seed}y${i}`) * area.h - t * (12 + random(`${seed}v${i}`) * 20)) % area.h + area.h) % area.h;
        return <O2 key={i} x={x} y={y} s={(0.6 + random(`${seed}s${i}`) * 0.7) * scale * vis} rot={t * 30 * (random(`${seed}r${i}`) - 0.5) + i * 40} opacity={0.9} />;
      })}
    </svg>
  );
};

/** The standard 0–14 pH scale with a moving pointer (illustrative position, not a reading). */
export const PhScale: React.FC<{ x: number; y: number; w: number; p: number; pointer: number }> = ({ x, y, w, p, pointer }) => {
  const cols = ["#E5352B", "#EE5A2A", "#F5822A", "#F9A82B", "#F5CB2C", "#D6D72E", "#A3D13A", "#5DBE4A", "#2FA65E", "#1E9C8C", "#1F86B8", "#2A62C0", "#3D46B4", "#4E2E9E", "#5A1E86"];
  const seg = w / 15;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w }}>
      <div style={{ display: "flex", height: 70, borderRadius: 20, overflow: "hidden", boxShadow: "0 20px 40px rgba(0,0,0,0.35)", clipPath: `inset(0 ${(1 - p) * 100}% 0 0 round 20px)` }}>
        {cols.map((c, i) => (
          <div key={i} style={{ flex: 1, background: c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 24, color: "rgba(255,255,255,0.92)" }}>{i}</div>
        ))}
      </div>
      <div style={{ position: "absolute", top: -54, left: seg * pointer + seg / 2 - 22, opacity: p, width: 44, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: 0, height: 0, borderLeft: "22px solid transparent", borderRight: "22px solid transparent", borderTop: `34px solid ${C.white}`, filter: "drop-shadow(0 0 12px rgba(0,212,239,0.9))" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: C.ice, opacity: p, letterSpacing: 2 }}>
        <span>ASID</span>
        <span>NEUTRAL</span>
        <span>ALKALI</span>
      </div>
    </div>
  );
};

/** Thermometer with an animated fill level (0..1, illustrative). */
export const Thermometer: React.FC<{ x: number; y: number; h?: number; level: number; opacity?: number }> = ({ x, y, h = 520, level, opacity = 1 }) => {
  const tubeH = h - 120;
  const fillH = tubeH * level;
  return (
    <svg width={200} height={h + 20} style={{ position: "absolute", left: x - 100, top: y, overflow: "visible", opacity }}>
      <defs>
        <linearGradient id="thermoFill" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={C.blue} />
          <stop offset="55%" stopColor={C.cyan} />
          <stop offset="100%" stopColor="#FF8A5B" />
        </linearGradient>
      </defs>
      <rect x={70} y={10} width={60} height={tubeH + 40} rx={30} fill="rgba(229,245,255,0.18)" stroke="#E5F5FF" strokeWidth={4} />
      <circle cx={100} cy={tubeH + 70} r={56} fill="rgba(229,245,255,0.18)" stroke="#E5F5FF" strokeWidth={4} />
      <rect x={84} y={tubeH + 40 - fillH} width={32} height={fillH + 20} rx={16} fill="url(#thermoFill)" />
      <circle cx={100} cy={tubeH + 70} r={42} fill={C.blue} />
      {new Array(8).fill(0).map((_, i) => (
        <line key={i} x1={140} x2={i % 2 ? 158 : 170} y1={30 + (i * tubeH) / 8} y2={30 + (i * tubeH) / 8} stroke="#E5F5FF" strokeWidth={3} opacity={0.8} />
      ))}
    </svg>
  );
};

/** Soft warm/cool horizontal bands in the water (temperature stratification concept). */
export const TempGradient: React.FC<{ opacity: number; top?: number }> = ({ opacity, top = 0 }) => {
  const { t } = useTime();
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, bottom: 0, opacity, mixBlendMode: "screen", pointerEvents: "none" }}>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(255,138,91,0.42) 0%, rgba(255,190,120,0.18) ${28 + Math.sin(t) * 3}%, rgba(0,212,239,0.12) 55%, rgba(0,123,255,0.3) 100%)` }} />
    </div>
  );
};

/** Magnifying lens with a ring and handle; children render inside the lens (clipped). */
export const Lens: React.FC<{ x: number; y: number; r: number; p: number; children?: React.ReactNode }> = ({ x, y, r, p, children }) => {
  if (p <= 0) return null;
  const rr = r * p;
  return (
    <>
      <div style={{ position: "absolute", left: x - rr, top: y - rr, width: rr * 2, height: rr * 2, borderRadius: "50%", overflow: "hidden", boxShadow: `0 0 0 8px rgba(229,245,255,0.9), 0 0 40px 10px rgba(0,212,239,0.5)`, background: "rgba(7,28,53,0.35)" }}>
        <div style={{ position: "absolute", left: -(x - rr), top: -(y - rr), width: W, height: H }}>{children}</div>
      </div>
      <div style={{ position: "absolute", left: x + rr * 0.68, top: y + rr * 0.68, width: 30, height: 140 * p, borderRadius: 15, background: "linear-gradient(180deg, #E5F5FF, #9CC7E0)", transform: "rotate(-45deg)", transformOrigin: "50% 0" }} />
    </>
  );
};

export const tw = tween;
