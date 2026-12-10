import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { RippleReveal, RippleRings } from "../components/WaterRipple";
import { Particles } from "../components/Particles";
import { KineticText } from "../components/KineticText";
import { LogoPlate } from "../components/LogoPlate";

const FLOAT = [
  { img: "feeder.png", x: 1620, y: 650, w: 200, d: 0.6, at: 0.25 },
  { img: "cam.png", x: 1280, y: 120, w: 330, d: 0.4, at: 0.35 },
  { img: "phone.png", x: 1790, y: 160, w: 150, d: 0.5, at: 0.45 },
];

/** Scene 6 — Meet FishSpeak: ripple into deep navy, original logo, a few original products floating in depth. */
export const S06Reveal: React.FC = () => {
  const { frame, t } = useTime();
  const R = VO.thatsWhy - 0.1;
  const logoP = springAt(frame, R + 0.35, { damping: 14, stiffness: 90, mass: 1 });
  const exit = tween(t, [27.4, 27.75], [0, 1], EASE_IN_OUT);
  const cam = tween(t, [R, 27.8], [0, 1], (x) => x);
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <RippleReveal start={R} duration={0.8} cx={600} cy={540}>
        <AbsoluteFill style={{ background: `radial-gradient(ellipse at 32% 50%, #0F5FB8 0%, ${C.navy2} 42%, ${C.navy} 100%)` }} />
        <Particles count={70} seed="s6" color={C.cyan} opacity={0.55} speed={40} />
        <RippleRings start={VO.fishspeak1 - 0.05} cx={600} cy={540} rings={4} maxR={1200} duration={1.6} width={3} />
        {FLOAT.map((f, i) => {
          const p = springAt(frame, R + f.at, { damping: 16, stiffness: 80 });
          return (
            <div key={f.img} style={{ position: "absolute", left: f.x - f.w / 2 - cam * 40 * f.d, top: f.y + Math.sin(t * 1.3 + i) * 10, width: f.w, opacity: p * 0.55, filter: `blur(${2 + (1 - f.d) * 3}px) drop-shadow(0 20px 30px rgba(0,0,0,0.5))`, transform: `scale(${0.85 + p * 0.15})` }}>
              <Img src={staticFile(f.img)} style={{ width: "100%" }} />
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 600 - 270 + cam * 10, top: 540 - 280 }}>
          <LogoPlate width={540} p={logoP} shineAt={VO.fishspeak1} />
        </div>
        <div style={{ position: "absolute", left: 990, top: 360, width: 860 }}>
          <KineticText text="MEET" start={R + 0.45} size={70} align="left" color={C.cyan} letterSpacing={2} />
          <KineticText text="FISHSPEAK" start={VO.fishspeak1 - 0.12} size={124} align="left" letterSpacing={-4} mode="slam" />
          <div style={{ marginTop: 18, fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 46, color: C.ice, opacity: tween(t, [VO.fishspeak1 + 0.2, VO.fishspeak1 + 0.6], [0, 1]), transform: `translateY(${interpolate(tween(t, [VO.fishspeak1 + 0.2, VO.fishspeak1 + 0.6], [0, 1]), [0, 1], [20, 0])}px)` }}>
            Your Digital Farming Companion
          </div>
        </div>
      </RippleReveal>
    </AbsoluteFill>
  );
};
