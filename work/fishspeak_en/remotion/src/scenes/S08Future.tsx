import React from "react";
import { AbsoluteFill, random } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PALETTES, PondScene } from "../components/PondScene";
import { KineticText, Kicker } from "../components/KineticText";
import { Particles } from "../components/Particles";

const NODES = new Array(14).fill(0).map((_, i) => ({
  x: 120 + random(`n${i}`) * 1680,
  y: 640 + random(`ny${i}`) * 380,
}));
const SMART = VO.its - 0.05;

/** Scene 8 — the farm landscape wakes up with a data network, then FARM SMARTER. fills the frame. */
export const S08Future: React.FC = () => {
  const { t } = useTime();
  const enter = tween(t, [31.4, 31.85], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [37.4, 37.75], [0, 1], EASE_IN_OUT);
  const net = tween(t, [VO.because, VO.aquaculture + 0.5], [0, 1]);
  const energy = tween(t, [VO.growing, SMART], [0, 1], (x) => x * x);
  const slam = tween(t, [SMART, SMART + 0.35], [0, 1], EASE_IN_OUT);
  const zoom = 1.04 + tween(t, [31.4, SMART], [0, 0.1], (x) => x) + energy * 0.06;
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), background: C.navy }}>
      <AbsoluteFill style={{ filter: `brightness(${1 - slam * 0.65}) blur(${slam * 6}px)` }}>
        <PondScene palette={PALETTES.dawn} sun={{ x: 1100, y: 330, r: 56, kind: "sun" }} zoom={zoom} panX={tween(t, [31.4, 37.7], [60, -80], (x) => x)} seed="s8" horizon={500} />
        {/* digital network over the ponds */}
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: "50% 55%" }}>
          <defs>
            <filter id="s8g"><feGaussianBlur stdDeviation="4" /></filter>
          </defs>
          {/* perspective grid on the water */}
          <g opacity={net * 0.35} stroke={C.cyan} strokeWidth={1.4}>
            {new Array(14).fill(0).map((_, i) => {
              const y = 520 + Math.pow(i / 13, 1.8) * 560;
              return <line key={`h${i}`} x1={0} y1={y} x2={1920 * net} y2={y} />;
            })}
            {new Array(17).fill(0).map((_, i) => {
              const xb = -400 + i * 170;
              return <line key={`v${i}`} x1={960 + (xb - 960) * 0.12} y1={520} x2={xb} y2={1080} opacity={net} />;
            })}
          </g>
          {NODES.map((n, i) => {
            const m = NODES[(i * 5 + 3) % NODES.length];
            const p = tween(t, [VO.because + i * 0.1, VO.because + i * 0.1 + 0.6], [0, 1]);
            const L = Math.hypot(m.x - n.x, m.y - n.y);
            return (
              <g key={i}>
                <line x1={n.x} y1={n.y} x2={m.x} y2={m.y} stroke={C.cyan} strokeWidth={2} strokeDasharray={L} strokeDashoffset={L * (1 - p)} opacity={0.7} />
                {p >= 1 && <line x1={n.x} y1={n.y} x2={m.x} y2={m.y} stroke={C.white} strokeWidth={4} strokeDasharray={`12 ${L}`} strokeDashoffset={-(((t * (220 + energy * 600)) + i * 50) % L)} />}
                <circle cx={n.x} cy={n.y} r={8 * p} fill={C.white} stroke={C.cyan} strokeWidth={3} />
                <circle cx={n.x} cy={n.y} r={(10 + ((t * 0.8 + i * 0.13) % 1) * 30) * p} fill="none" stroke={C.cyan} strokeWidth={2} opacity={(1 - ((t * 0.8 + i * 0.13) % 1)) * p} filter="url(#s8g)" />
              </g>
            );
          })}
        </svg>
        <Particles count={50 + Math.round(energy * 40)} seed="s8" color={C.cyan} opacity={0.5} speed={30 + energy * 120} />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,28,53,0.6) 0%, rgba(7,28,53,0) 45%)" }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, opacity: 1 - slam }}>
        <Kicker text="THE FUTURE OF" start={VO.future - 0.15} size={40} color={C.ice} />
        <div style={{ height: 12 }} />
        <KineticText text="AQUACULTURE" start={VO.aquaculture - 0.05} size={150} letterSpacing={-5} accent={["AQUACULTURE"]} accentFill={`linear-gradient(100deg, ${C.white} 30%, ${C.cyan})`} />
      </div>
      {/* the climax */}
      {t >= SMART && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 40, fontFamily: FONT_DISPLAY, fontWeight: 900, letterSpacing: -10, lineHeight: 1 }}>
            <KineticText text="FARM" start={SMART} size={196} letterSpacing={-7} mode="slam" />
            <KineticText text="SMARTER." start={VO.smarter - 0.08} size={196} letterSpacing={-7} mode="slam" accent={["SMARTER."]} accentFill={`linear-gradient(100deg, ${C.cyan}, ${C.blue})`} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 540 + 160, height: 6, display: "flex", justifyContent: "center" }}>
            <div style={{ width: tween(t, [VO.smarter + 0.1, VO.smarter + 0.6], [0, 1300]), height: 6, borderRadius: 3, background: `linear-gradient(90deg, transparent, ${C.cyan}, transparent)`, boxShadow: `0 0 30px ${C.cyan}` }} />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
