import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { useTime } from "./Scene";
import { RippleRings } from "./WaterRipple";
import { Particles } from "./Particles";

const LOGO_AR = 1262 / 1316; // logo.png height / width

/**
 * FishSpeak Signature Outro — reuse unchanged at the end of every FishSpeak video.
 * Drop → ripple → original logo (untouched asset) → tagline → credit → hold → fade.
 * `impact` is the second the drop lands (sync to the spoken brand name).
 */
export const SignatureOutro: React.FC<{
  impact: number;
  tagline: string;
  taglineAt: number;
  credit?: string;
  end: number;
}> = ({ impact, tagline, taglineAt, credit = "Powered by Pacton Technologies", end }) => {
  const { frame, t } = useTime();
  const bg = tween(t, [impact - 0.3, impact], [0, 1], EASE_IN_OUT);
  const drop = tween(t, [impact - 0.32, impact], [0, 1], (x) => x * x);
  const logoP = springAt(frame, impact + 0.02, { damping: 16, stiffness: 80, mass: 1 });
  const shine = tween(t, [impact + 0.6, impact + 1.4], [-0.3, 1.3]);
  const creditP = tween(t, [taglineAt + 0.85, taglineAt + 1.35], [0, 1]);
  const line = tween(t, [taglineAt + 0.6, taglineAt + 1.2], [0, 1], EASE_IN_OUT);
  const fade = tween(t, [end - 0.7, end], [0, 1], EASE_IN_OUT);
  const logoW = 700;
  const logoTop = 470;
  const words = tagline.split(" ");
  return (
    <AbsoluteFill style={{ opacity: bg }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 42%, ${C.white} 0%, ${C.ice} 70%, #CFEBFF 100%)` }} />
      <Particles count={24} seed="outro" color={C.cyan} opacity={0.4} speed={12} size={[2, 5]} />
      {/* drop */}
      {t < impact && (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <path d={`M 540 ${200 + drop * 600} q -18 34 0 44 q 18 -10 0 -44 z`} fill={C.cyan} />
        </svg>
      )}
      <RippleRings start={impact} cy={logoTop + (logoW * LOGO_AR) / 2} rings={5} maxR={1100} duration={2.2} color={C.cyan} width={4} gap={0.2} />
      <div
        style={{
          position: "absolute",
          left: 540 - 450,
          top: logoTop + (logoW * LOGO_AR) / 2 - 450,
          width: 900,
          height: 900,
          borderRadius: 999,
          background: "radial-gradient(circle, rgba(0,212,239,0.30) 0%, rgba(0,123,255,0.10) 45%, transparent 70%)",
          opacity: logoP * (0.85 + 0.15 * Math.sin(t * 2.5)),
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 540 - logoW / 2,
          top: logoTop,
          width: logoW,
          transform: `scale(${interpolate(logoP, [0, 1], [0.82, 1])})`,
          opacity: interpolate(logoP, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }),
          filter: `blur(${interpolate(logoP, [0, 0.6], [12, 0], { extrapolateRight: "clamp" })}px) drop-shadow(0 14px 30px rgba(7,28,53,0.22)) drop-shadow(0 0 2px rgba(7,28,53,0.35))`,
        }}
      >
        <Img src={staticFile("logo.png")} style={{ width: "100%", display: "block" }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            WebkitMaskImage: `url(${staticFile("logo.png")})`,
            WebkitMaskSize: "100% 100%",
            background: `linear-gradient(110deg, transparent ${shine * 100 - 10}%, rgba(255,255,255,0.7) ${shine * 100}%, transparent ${shine * 100 + 10}%)`,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: logoTop + logoW * LOGO_AR + 50,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 16,
          fontFamily: FONT_DISPLAY,
          fontWeight: 800,
          fontSize: 58,
          letterSpacing: -1,
          color: C.navy,
        }}
      >
        {words.map((w, i) => {
          const p = tween(t, [taglineAt + i * 0.12, taglineAt + i * 0.12 + 0.5], [0, 1]);
          return (
            <span key={i} style={{ display: "inline-block", opacity: p, transform: `translateY(${(1 - p) * 26}px)`, filter: `blur(${(1 - p) * 8}px)`, color: i < 2 ? C.blue : C.navy }}>
              {w}
            </span>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          top: logoTop + logoW * LOGO_AR + 150,
          left: 540 - 120 * line,
          width: 240 * line,
          height: 3,
          borderRadius: 2,
          background: `linear-gradient(90deg, ${C.blue}, ${C.cyan})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: logoTop + logoW * LOGO_AR + 180,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: FONT_BODY,
          fontWeight: 600,
          fontSize: 30,
          letterSpacing: 4,
          color: "#4A6585",
          opacity: creditP,
        }}
      >
        {credit}
      </div>
      <AbsoluteFill style={{ background: C.white, opacity: fade }} />
    </AbsoluteFill>
  );
};
