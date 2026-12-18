import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { useTime } from "./Scene";
import { RippleRings } from "./WaterRipple";
import { Particles } from "./Particles";
import { LogoPlate } from "./LogoPlate";

/**
 * FishSpeak Signature Outro (9:16, deep navy) — reuse unchanged at the end of FishSpeak videos.
 * Drop → ripple → original logo on its brand plate → tagline → credit → hold → fade.
 */
export const SignatureOutro: React.FC<{ impact: number; tagline: string; taglineAt: number; credit?: string; end: number; accentWords?: number[]; creditDy?: number }> = ({
  impact,
  tagline,
  taglineAt,
  credit = "Powered by Pacton Technologies",
  end,
  accentWords = [1],
  creditDy = 0,
}) => {
  const { frame, t } = useTime();
  const bg = tween(t, [impact - 0.35, impact - 0.05], [0, 1], EASE_IN_OUT);
  const logoP = springAt(frame, impact + 0.02, { damping: 16, stiffness: 80, mass: 1 });
  const creditP = tween(t, [taglineAt + 1.0, taglineAt + 1.5], [0, 1]);
  const line = tween(t, [taglineAt + 0.7, taglineAt + 1.3], [0, 1], EASE_IN_OUT);
  const fade = tween(t, [end - 0.8, end], [0, 1], EASE_IN_OUT);
  const words = tagline.split(" ");
  const cy = 700;
  return (
    <AbsoluteFill style={{ opacity: bg }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, #0E4A8F 0%, ${C.navy2} 40%, ${C.navy} 100%)` }} />
      {/* aqua light trails */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="trail"><feGaussianBlur stdDeviation="6" /></filter>
        </defs>
        {new Array(5).fill(0).map((_, i) => {
          const ph = (t * 0.12 + i * 0.2) % 1;
          const y0 = 1230 + i * 70;
          const d = `M -100 ${y0} C 300 ${y0 - 160 - i * 20}, 760 ${y0 + 120}, 1180 ${y0 - 60}`;
          return (
            <g key={i}>
              <path d={d} stroke={i % 2 ? C.blue : C.cyan} strokeWidth={2} fill="none" opacity={0.25} />
              <path d={d} stroke={C.cyan} strokeWidth={5} fill="none" strokeDasharray="180 2400" strokeDashoffset={-ph * 2600} filter="url(#trail)" opacity={0.8} />
            </g>
          );
        })}
      </svg>
      <Particles count={60} seed="outro" color={C.cyan} opacity={0.5} speed={14} />
      <RippleRings start={impact} cx={540} cy={cy} rings={5} maxR={1300} duration={2.4} color={C.cyan} width={3} gap={0.22} />
      {new Array(3).fill(0).map((_, i) => {
        const ph = ((t - impact) * 0.35 + i / 3) % 1;
        return t > impact ? (
          <div key={i} style={{ position: "absolute", left: 540 - 420 * ph - 80, top: cy - 180 * ph - 36, width: 840 * ph + 160, height: 360 * ph + 72, borderRadius: "50%", border: `2px solid rgba(0,212,239,${0.35 * (1 - ph)})` }} />
        ) : null;
      })}
      <div style={{ position: "absolute", left: 540 - 296, top: cy - 286, transform: `translateY(${(1 - logoP) * 30}px)` }}>
        <LogoPlate width={520} p={logoP} shineAt={impact + 0.7} />
      </div>
      <div style={{ position: "absolute", top: cy + 340, left: 90, right: 90, display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 14, fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 56, letterSpacing: -1, color: C.white }}>
        {words.map((w, i) => {
          const p = tween(t, [taglineAt + i * 0.12, taglineAt + i * 0.12 + 0.5], [0, 1]);
          return (
            <span key={i} style={{ display: "inline-block", opacity: p, transform: `translateY(${(1 - p) * 26}px)`, filter: `blur(${(1 - p) * 8}px)`, color: accentWords.includes(i) ? C.cyan : C.white }}>
              {w}
            </span>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: cy + 440 + creditDy, left: 540 - 130 * line, width: 260 * line, height: 3, borderRadius: 2, background: `linear-gradient(90deg, ${C.blue}, ${C.cyan})` }} />
      <div style={{ position: "absolute", top: cy + 468 + creditDy, left: 0, right: 0, textAlign: "center", fontFamily: FONT_BODY, fontWeight: 600, fontSize: 30, letterSpacing: 5, color: "rgba(229,245,255,0.75)", opacity: creditP }}>
        {credit}
      </div>
      <AbsoluteFill style={{ background: C.navy, opacity: fade }} />
    </AbsoluteFill>
  );
};
