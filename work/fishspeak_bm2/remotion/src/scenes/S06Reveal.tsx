import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { RippleReveal, RippleRings } from "../components/WaterRipple";
import { Particles } from "../components/Particles";
import { KineticText } from "../components/KineticText";
import { LogoPlate } from "../components/LogoPlate";

const LOGO_W = 430;
const CY = 560; // logo centre
const FLOAT = [
  { img: "feeder.png", x: 220, y: 1260, w: 180, d: 0.6, at: 0.5 },
  { img: "cam.png", x: 540, y: 1290, w: 240, d: 1, at: 0.6 },
  { img: "phone.png", x: 850, y: 1250, w: 120, d: 0.5, at: 0.7 },
];

/** Scene 6 — Kenali FishSpeak: ripple into deep navy, the original logo upper-middle, original products floating below. */
export const S06Reveal: React.FC = () => {
  const { frame, t } = useTime();
  const R = VO.sebab1 - 0.1;
  const logoP = springAt(frame, VO.kami1, { damping: 14, stiffness: 90, mass: 1 });
  const exit = tween(t, [30.85, 31.2], [0, 1], EASE_IN_OUT);
  const cam = tween(t, [R, 31.2], [0, 1], (x) => x);
  const sub = tween(t, [VO.fishspeak1 + 0.15, VO.fishspeak1 + 0.5], [0, 1]);
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <RippleReveal start={R} duration={0.8} cx={540} cy={CY}>
        <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 32%, #0F5FB8 0%, ${C.navy2} 42%, ${C.navy} 100%)` }} />
        <Particles count={70} seed="s6" color={C.cyan} opacity={0.55} speed={40} />
        <RippleRings start={VO.fishspeak1 - 0.05} cx={540} cy={CY} rings={4} maxR={1100} duration={1.6} width={3} />
        {FLOAT.map((f, i) => {
          const p = springAt(frame, R + f.at, { damping: 16, stiffness: 80 });
          return (
            <div key={f.img} style={{ position: "absolute", left: f.x - f.w / 2, top: f.y - f.w / 2 + Math.sin(t * 1.3 + i) * 12 - cam * 50 * f.d, width: f.w, opacity: p * (0.5 + f.d * 0.4), filter: `blur(${(1 - f.d) * 4}px) drop-shadow(0 20px 30px rgba(0,0,0,0.5))`, transform: `scale(${0.85 + p * 0.15})` }}>
              <Img src={staticFile(f.img)} style={{ width: "100%" }} />
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 540 - LOGO_W * 0.57, top: CY - (LOGO_W * (1262 / 1316)) / 2 - LOGO_W * 0.07 - cam * 10 }}>
          <LogoPlate width={LOGO_W} p={logoP} shineAt={VO.fishspeak1} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 860 }}>
          <KineticText text="KENALI" start={VO.bangunkan} size={64} color={C.cyan} letterSpacing={6} />
          <KineticText text="FISHSPEAK" start={VO.fishspeak1 - 0.12} size={136} letterSpacing={-5} mode="slam" />
          <div style={{ marginTop: 14, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 48, color: C.ice, opacity: sub, transform: `translateY(${interpolate(sub, [0, 1], [20, 0])}px)` }}>
            Teknologi Untuk Akuakultur
          </div>
        </div>
      </RippleReveal>
    </AbsoluteFill>
  );
};
