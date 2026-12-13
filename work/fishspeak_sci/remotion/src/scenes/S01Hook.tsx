import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { Bubbles, FishShape, School, SurfaceLine, Underwater, makeSchool } from "../components/Underwater";
import { HudFrame, SinkingFeed } from "../components/Sci";
import { KineticText } from "../components/KineticText";

const SLAM = VO.silap - 0.06;
const SURF = 540;

/** Scene 1 — under the surface, feed rains down and the fish "grows" on a measuring HUD… SILAP TU! */
export const S01Hook: React.FC = () => {
  const { frame, t } = useTime();
  const grow = tween(t, [0.3, SLAM], [0, 1], (x) => x);
  const back = tween(t, [SLAM, SLAM + 0.5], [0, 1], EASE_IN_OUT);
  const s = 1.35 + grow * 0.6 - back * 0.45;
  const L = 205 * s; // approx fish length
  const shake = t > SLAM && t < SLAM + 0.18 ? Math.sin(t * 240) * 12 : 0;
  const flash = t > SLAM && t < SLAM + 0.14 ? 0.6 * (1 - (t - SLAM) / 0.14) : 0;
  const slam = springAt(frame, SLAM, { damping: 10, stiffness: 210 });
  const exit = tween(t, [4.25, 4.55], [0, 1], EASE_IN_OUT);
  const fy = 1050 + Math.sin(t * 2.4) * 12;
  const red = t > SLAM ? 1 : 0;
  return (
    <AbsoluteFill style={{ background: C.navy, transform: `translateX(${shake}px) scale(${1 + exit * 0.12})`, opacity: 1 - exit }}>
      <AbsoluteFill style={{ top: SURF - 540, background: "linear-gradient(180deg, #BFE6FA, #5DB8F5)" }} />
      <Underwater top={SURF} seed="h" />
      <SurfaceLine y={SURF} amp={10} />
      <School fish={makeSchool("h1", 6, 1250, 1600, 0.45, 0.7)} opacity={0.55} />
      <SinkingFeed start={0.1} count={40} x0={380} x1={760} surface={SURF} floor={fy - 40} rate={12} speed={520} seed="h" stop={SLAM - 0.4} />
      <Bubbles count={22} seed="hb" area={{ x: 0, y: SURF, w: 1080, h: 1920 - SURF }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <FishShape x={540} y={fy} s={s} color="#C7EAF4" wag={Math.sin(t * 10)} />
      </svg>
      {/* growth measurement HUD */}
      <HudFrame x={540 - L / 2 - 30} y={fy - 70 * s} w={L + 60} h={140 * s} p={tween(t, [0.4, 0.8], [0, 1])} label={red ? "TIDAK SEMESTINYA" : "SAIZ IKAN"} color={red ? "#FF6B5B" : C.cyan} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: tween(t, [0.6, 1], [0, 1]) }}>
        <line x1={540 - L / 2} x2={540 + L / 2} y1={fy + 90 * s} y2={fy + 90 * s} stroke={red ? "#FF6B5B" : C.cyan} strokeWidth={4} />
        <line x1={540 - L / 2} x2={540 - L / 2} y1={fy + 76 * s} y2={fy + 104 * s} stroke={red ? "#FF6B5B" : C.cyan} strokeWidth={4} />
        <line x1={540 + L / 2} x2={540 + L / 2} y1={fy + 76 * s} y2={fy + 104 * s} stroke={red ? "#FF6B5B" : C.cyan} strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: fy + 100 * s + 10, textAlign: "center", fontFamily: FONT_BODY, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: red ? "#FF8A7A" : C.cyan, opacity: tween(t, [0.6, 1], [0, 1]) * (1 - back) }}>
        {grow < 1 ? "▲ PANJANG BERTAMBAH?" : ""}
      </div>
      <AbsoluteFill style={{ background: `rgba(7,28,53,${tween(t, [SLAM - 0.05, SLAM + 0.2], [0, 0.5])})` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, opacity: 1 - tween(t, [SLAM - 0.1, SLAM + 0.05], [0, 1]) }}>
        <KineticText text={"BANYAK MAKAN\n= CEPAT BESAR?"} start={VO.banyak1 - 0.1} stagger={0.14} size={110} letterSpacing={-4} color={C.navy} accent={["BESAR?"]} />
      </div>
      {t >= SLAM && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", transform: `scale(${1.5 - slam * 0.5})`, opacity: Math.min(1, slam * 2), fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 210, letterSpacing: -9, lineHeight: 0.95, color: C.white, filter: "drop-shadow(0 10px 40px rgba(0,0,0,0.5))" }}>
          SILAP
          <div style={{ backgroundImage: `linear-gradient(100deg, ${C.cyan}, ${C.blue})`, WebkitBackgroundClip: "text", color: "transparent" }}>TU!</div>
        </div>
      )}
      <AbsoluteFill style={{ background: C.white, opacity: flash }} />
    </AbsoluteFill>
  );
};
