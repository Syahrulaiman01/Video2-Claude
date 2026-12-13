import React from "react";
import { AbsoluteFill } from "remotion";
import { C, DURATION_S, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { SignatureOutro } from "../components/SignatureOutro";
import { CircleWipe, V } from "../components/Vec";

/** Scene 8 — flat circle wipe into navy, KENALI AKUAKULTUR BERSAMA, then the signature outro. */
export const S08Outro: React.FC = () => {
  const { frame, t } = useTime();
  const open = tween(t, [36.75, 37.2], [0, 1], EASE_IN_OUT);
  const out = tween(t, [VO.fishspeak - 0.3, VO.fishspeak], [0, 1], EASE_IN_OUT);
  const w = (txt: string, at: number, size: number, color: string, box?: string) => {
    if (t < at) return null;
    const p = springAt(frame, at, { damping: 11, stiffness: 210 });
    return (
      <div style={{ display: "inline-block", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: size, letterSpacing: -size * 0.035, lineHeight: 1.05, color, transform: `scale(${1.4 - p * 0.4}) rotate(${(1 - p) * -6}deg)`, opacity: Math.min(1, p * 2), ...(box ? { background: box, border: `${V.OUT}px solid ${V.ink}`, borderRadius: 22, padding: "0 24px", boxShadow: `10px 10px 0 ${V.blue}` } : {}) }}>
        {txt}
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <CircleWipe at={36.6} colors={[V.gold, V.cyan, V.blue]} cx={540} cy={960} dur={0.5} />
      <AbsoluteFill style={{ opacity: open, background: `radial-gradient(ellipse at 50% 40%, #0E4A8F 0%, ${C.navy2} 40%, ${C.navy} 100%)` }} />
      <SignatureOutro impact={VO.fishspeak} tagline="Teman Digital Untuk Farm Anda." taglineAt={VO.teman - 0.05} end={DURATION_S} accentWords={[1]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 620, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: 1 - out, transform: `translateY(${-out * 120}px)` }}>
        {w("KENALI", VO.kenali - 0.05, 110, V.white)}
        {w("AKUAKULTUR", VO.akuakultur3 - 0.05, 120, V.ink, V.cyan)}
        <div style={{ height: 10 }} />
        {w("BERSAMA FISHSPEAK", VO.bersama - 0.05, 84, V.gold)}
      </div>
    </AbsoluteFill>
  );
};
