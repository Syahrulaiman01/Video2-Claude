import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PALETTES, PondScene } from "../components/PondScene";
import { KineticText } from "../components/KineticText";
import { Bubbles, School, SurfaceLine, Underwater, makeSchool } from "../components/Underwater";
import { OxygenField, ConceptTag } from "../components/Science";

const DIVE = VO.jangan - 0.05;
const SLAM = VO.ikan1 - 0.12;
const FISH = makeSchool("h", 9, 700, 1350, 0.7, 1.4);

/** Scene 1 — calm, clear pond… then the camera drops under the surface: belum tentu ikan sihat! */
export const S01Hook: React.FC = () => {
  const { frame, t } = useTime();
  const dive = tween(t, [DIVE, DIVE + 0.7], [0, 1], EASE_IN_OUT);
  const waterTop = 1920 * (1 - dive) - 60 * Math.sin(dive * Math.PI);
  const slamP = springAt(frame, SLAM, { damping: 10, stiffness: 200 });
  const shake = t > SLAM && t < SLAM + 0.16 ? Math.sin(t * 260) * 9 : 0;
  const flash = t > SLAM && t < SLAM + 0.14 ? 0.55 * (1 - (t - SLAM) / 0.14) : 0;
  const reveal = tween(t, [DIVE + 0.5, SLAM], [0, 1]);
  return (
    <AbsoluteFill style={{ background: C.navy, transform: `translateX(${shake}px)` }}>
      {/* calm surface */}
      <AbsoluteFill style={{ transform: `translateY(${-dive * 900}px)` }}>
        <PondScene palette={PALETTES.bright} sun={{ x: 800, y: 640, r: 44, kind: "sun" }} zoom={tween(t, [0, DIVE], [1.12, 1.2], (x) => x)} seed="h1" horizon={860} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, transform: `translateY(${-dive * 700}px)`, opacity: 1 - dive }}>
        <KineticText text={"AIR NAMPAK\nBERSIH?"} start={0.0} stagger={0.12} size={150} letterSpacing={-6} mode="slam" color={C.navy} accent={["BERSIH?"]} />
      </div>
      {/* under the surface */}
      <AbsoluteFill style={{ clipPath: `inset(${Math.max(0, waterTop)}px 0 0 0)` }}>
        <Underwater seed="h1u" />
        <School fish={FISH} />
        <Bubbles count={34} seed="h1b" />
        <AbsoluteFill style={{ opacity: reveal }}>
          <OxygenField density={0.6} seed="h1o" area={{ x: 0, y: 500, w: 1080, h: 900 }} scale={0.8} />
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            {[0, 0.5].map((o, k) => {
              const q = ((t - DIVE) * 0.7 + o) % 1;
              return <circle key={k} cx={540} cy={1000} r={60 + q * 560} fill="none" stroke={C.cyan} strokeWidth={3} opacity={(1 - q) * 0.6} />;
            })}
          </svg>
          {["?", "?", "?"].map((q, i) => (
            <div key={i} style={{ position: "absolute", left: [180, 820, 520][i], top: [760, 900, 1220][i] + Math.sin(t * 2 + i) * 14, fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 90, color: "rgba(229,245,255,0.55)" }}>{q}</div>
          ))}
        </AbsoluteFill>
        <AbsoluteFill style={{ background: `rgba(7,28,53,${tween(t, [SLAM - 0.1, SLAM + 0.2], [0, 0.45])})` }} />
        <ConceptTag opacity={reveal * (1 - tween(t, [SLAM - 0.1, SLAM + 0.1], [0, 1]))} />
      </AbsoluteFill>
      {dive > 0 && dive < 1 && <SurfaceLine y={waterTop} amp={14} />}
      {t >= SLAM && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 560, transform: `scale(${1.35 - slamP * 0.35})`, opacity: Math.min(1, slamP * 2) }}>
          <div style={{ textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, lineHeight: 0.98, letterSpacing: -6, filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.5))" }}>
            <div style={{ fontSize: 124, color: C.white }}>BELUM TENTU</div>
            <div style={{ fontSize: 190, backgroundImage: `linear-gradient(100deg, ${C.cyan}, ${C.blue})`, WebkitBackgroundClip: "text", color: "transparent" }}>IKAN</div>
            <div style={{ fontSize: 190, color: C.white }}>SIHAT!</div>
          </div>
        </div>
      )}
      <AbsoluteFill style={{ background: C.white, opacity: flash }} />
    </AbsoluteFill>
  );
};
