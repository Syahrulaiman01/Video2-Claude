import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { C, EASE_IN_OUT, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { RippleReveal, RippleRings } from "../components/WaterRipple";
import { Particles } from "../components/Particles";

const NODES = [
  { img: "cam.png", a: -150 },
  { img: "feeder.png", a: -90 },
  { img: "tray.png", a: -30 },
  { img: "phone.png", a: 210 },
  { img: "laptop.png", a: 150 },
];
const RIPPLE = VO.sebab1 + 0.02;
const LOGO_IN = VO.adanya - 0.05;
const ECO = VO.kami - 0.05;

/** Scene 05 — the turning point: water-ripple wipe, original logo reveal, ecosystem preview. */
export const S05Reveal: React.FC = () => {
  const { frame, t } = useTime();
  const logoP = springAt(frame, LOGO_IN, { damping: 14, stiffness: 90, mass: 1 });
  const move = tween(t, [ECO, ECO + 0.6], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [26.05, 26.55], [0, 1], EASE_IN_OUT);
  const shine = tween(t, [VO.fishspeak1 - 0.05, VO.fishspeak1 + 0.6], [-0.3, 1.3]);
  const logoW = interpolate(move, [0, 1], [640, 300]);
  const logoY = interpolate(move, [0, 1], [960, 760]);
  const hubY = logoY;
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <RippleReveal start={RIPPLE} duration={0.95}>
        <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, #0F5FB8 0%, ${C.navy2} 45%, ${C.navy} 100%)` }} />
        <AbsoluteFill
          style={{
            background: `conic-gradient(from ${t * 20}deg at 50% 50%, transparent 0deg, rgba(0,212,239,0.12) 40deg, transparent 80deg, rgba(0,123,255,0.12) 200deg, transparent 260deg)`,
          }}
        />
        <Particles count={50} seed="s5" color={C.cyan} opacity={0.6} speed={36} />
        <RippleRings start={VO.fishspeak1 - 0.05} cy={hubY} rings={4} maxR={900} duration={1.8} width={3} />
        {/* glow behind the logo */}
        <div
          style={{
            position: "absolute",
            left: 540 - 520,
            top: hubY - 520,
            width: 1040,
            height: 1040,
            borderRadius: 999,
            background: "radial-gradient(circle, rgba(0,212,239,0.45) 0%, rgba(0,123,255,0.15) 40%, transparent 70%)",
            opacity: logoP * (0.8 + 0.2 * Math.sin(t * 4)),
            transform: `scale(${0.6 + logoP * 0.4})`,
          }}
        />
        {/* ecosystem preview: product nodes orbiting the brand */}
        {NODES.map((n, i) => {
          const p = springAt(frame, ECO + 0.15 + i * 0.07, { damping: 12, stiffness: 150 });
          if (t < ECO + 0.15 + i * 0.07) return null;
          const ang = ((n.a + (t - ECO) * 8) * Math.PI) / 180;
          const R = 380;
          const x = 540 + Math.cos(ang) * R;
          const y = hubY + 40 + Math.sin(ang) * R * 1.05;
          return (
            <React.Fragment key={n.img}>
              <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
                <line x1={540} y1={hubY + 40} x2={x} y2={y} stroke={C.cyan} strokeWidth={2.5} opacity={0.6 * p} strokeDasharray="6 8" strokeDashoffset={-t * 40} />
              </svg>
              <div
                style={{
                  position: "absolute",
                  left: x - 95,
                  top: y - 95,
                  width: 190,
                  height: 190,
                  borderRadius: 999,
                  background: "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.28), rgba(255,255,255,0.06))",
                  border: "2px solid rgba(160,230,255,0.55)",
                  boxShadow: "0 0 30px rgba(0,212,239,0.35)",
                  transform: `scale(${p})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backdropFilter: "blur(10px)",
                }}
              >
                <Img src={staticFile(n.img)} style={{ width: 150, height: 150, objectFit: "contain" }} />
              </div>
            </React.Fragment>
          );
        })}
        {/* original FishSpeak logo, never recoloured or reshaped */}
        <div
          style={{
            position: "absolute",
            left: 540 - logoW / 2,
            top: logoY - (logoW * 1262) / 1316 / 2,
            width: logoW,
            opacity: interpolate(logoP, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
            transform: `scale(${interpolate(logoP, [0, 1], [0.7, 1])})`,
            filter: `blur(${interpolate(logoP, [0, 0.5], [16, 0], { extrapolateRight: "clamp" })}px) drop-shadow(0 0 40px rgba(0,212,239,0.45))`,
          }}
        >
          {/* white brand plate: the logo artwork is made for a light background */}
          <div
            style={{
              position: "absolute",
              inset: "-9% -9%",
              borderRadius: logoW * 0.12,
              background: "linear-gradient(155deg, #FFFFFF 0%, #F4FAFF 60%, #E5F5FF 100%)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.35), 0 0 0 2px rgba(255,255,255,0.6), 0 0 70px rgba(0,212,239,0.45)",
            }}
          />
          <Img src={staticFile("logo.png")} style={{ width: "100%", display: "block", position: "relative" }} />
          <div
            style={{
              position: "absolute",
              inset: 0,
              WebkitMaskImage: `url(${staticFile("logo.png")})`,
              WebkitMaskSize: "100% 100%",
              background: `linear-gradient(110deg, transparent ${shine * 100 - 12}%, rgba(255,255,255,0.75) ${shine * 100}%, transparent ${shine * 100 + 12}%)`,
            }}
          />
        </div>
      </RippleReveal>
    </AbsoluteFill>
  );
};
