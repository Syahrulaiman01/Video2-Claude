import React from "react";
import { AbsoluteFill } from "remotion";
import { EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { DotBg, PelletRain, Stamp, V, VFish } from "../components/Vec";

const SLAM = VO.silap - 0.06;

/** Scene 1 — "more food = faster growth?" The fish gobbles and puffs up… SILAP TU! */
export const S01Hook: React.FC = () => {
  const { frame, t } = useTime();
  const eat = tween(t, [0.3, SLAM], [0, 1], (x) => x);
  const belly = Math.min(1, eat * 1.15) * (1 - tween(t, [SLAM, SLAM + 0.5], [0, 0.6], EASE_IN_OUT));
  const grow = 1 + eat * 0.35 - tween(t, [SLAM, SLAM + 0.5], [0, 0.2], EASE_IN_OUT);
  const chomp = t < SLAM ? Math.max(0, Math.sin(t * 16)) : 0;
  const shake = t > SLAM && t < SLAM + 0.18 ? Math.sin(t * 240) * 12 : 0;
  const exit = tween(t, [4.25, 4.55], [0, 1], EASE_IN_OUT);
  const eq = springAt(frame, VO.ikan1 - 0.1, { damping: 10, stiffness: 220 });
  const line = (txt: string, at: number, size: number, hl?: boolean) => {
    const p = springAt(frame, at, { damping: 12, stiffness: 200 });
    if (t < at) return <div style={{ height: size * 1.05 }} />;
    return (
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: size, letterSpacing: -size * 0.04, lineHeight: 1.05, color: V.ink, transform: `translateY(${(1 - p) * 60}px) scale(${0.8 + p * 0.2})`, opacity: Math.min(1, p * 2) }}>
        {hl ? <span style={{ background: V.cyan, padding: "0 18px", borderRadius: 16, border: `${V.OUT}px solid ${V.ink}` }}>{txt}</span> : txt}
      </div>
    );
  };
  return (
    <AbsoluteFill style={{ transform: `translateX(${shake}px) scale(${1 + exit * 0.15})`, opacity: 1 - exit }}>
      <DotBg />
      {/* growth arrows */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[-1, 1].map((d) => (
          <g key={d} opacity={eat * (t < SLAM ? 1 : 0)} transform={`translate(${540 + d * (250 + eat * 70)} 1020)`}>
            <path d={`M ${-d * 40} 0 L ${d * 30} 0 M ${d * 10} -24 L ${d * 34} 0 L ${d * 10} 24`} stroke={V.ink} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        <ellipse cx={540} cy={1240} rx={220 * grow} ry={26} fill="rgba(7,28,53,0.12)" />
        <VFish x={540} y={1020 + Math.sin(t * 3) * 10} s={1.45 * grow} belly={belly} mouth={chomp} mood={t > SLAM ? "stressed" : "eager"} tilt={-6} />
      </svg>
      <PelletRain start={0.2} count={26} x0={660} x1={760} y0={560} floor={1010} rate={8} speed={1500} seed="h" vanish stop={VO.silap - 0.3} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 240, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        {line("BANYAK MAKAN", VO.banyak1 - 0.1, 112, true)}
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 100, lineHeight: 1, color: V.blue, transform: `scale(${eq})`, height: 100 }}>=</div>
        {line("CEPAT BESAR?", VO.cepat - 0.08, 112)}
      </div>
      <AbsoluteFill style={{ background: `rgba(255,107,91,${t > SLAM && t < SLAM + 0.12 ? 0.35 : 0})` }} />
      <Stamp text="SILAP TU!" at={SLAM} x={540} y={760} size={150} />
    </AbsoluteFill>
  );
};
