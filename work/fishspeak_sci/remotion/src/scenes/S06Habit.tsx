import React from "react";
import { AbsoluteFill, random } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { Bubbles, FishShape, SurfaceLine, Underwater } from "../components/Underwater";
import { ConceptTag } from "../components/Science";
import { GlowLine, HudPanel, SinkingFeed } from "../components/Sci";
import { RippleReveal } from "../components/WaterRipple";
import { KineticText } from "../components/KineticText";

const SURF = 640;
const FISH = new Array(7).fill(0).map((_, i) => ({ x: 160 + i * 125 + random(`f${i}`) * 40, y: 1020 + random(`fy${i}`) * 220, flip: random(`ff${i}`) > 0.5 }));
const resp = (u: number) => (u < 0.3 ? Math.sin((u / 0.3) * Math.PI / 2) * 0.9 : 0.9 - Math.pow((u - 0.3) / 0.7, 0.8) * 0.75);

/** Scene 6 — feeding behaviour: an eager rush to the surface that eases off as the fish fill up (concept). */
export const S06Habit: React.FC = () => {
  const { frame, t } = useTime();
  const exit = tween(t, [30.25, 30.55], [0, 1], EASE_IN_OUT);
  const u = tween(t, [26.0, 29.8], [0, 1], (x) => x);
  const rush = resp(u) / 0.9;
  const panel = springAt(frame, 26.4, { damping: 16, stiffness: 120 });
  const chip = springAt(frame, VO.penting - 0.05, { damping: 10, stiffness: 220 });
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <RippleReveal start={25.6} duration={0.6} cx={540} cy={SURF}>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #BFE6FA, #5DB8F5)" }} />
        <Underwater top={SURF} seed="s6" />
        <SurfaceLine y={SURF} amp={8 + rush * 10} />
        <SinkingFeed start={25.9} count={30} x0={200} x1={880} surface={SURF} floor={SURF + 70} rate={9} speed={140} seed="s6" stop={28.4} />
        <Bubbles count={14 + Math.round(rush * 20)} seed="s6b" area={{ x: 0, y: SURF, w: 1080, h: 900 }} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {FISH.map((f, i) => {
            const y = f.y + (SURF + 90 - f.y) * rush * (0.75 + 0.25 * random(`r${i}`));
            const x = f.x + Math.sin(t * (1.4 + rush * 3) + i) * (18 + rush * 22);
            return (
              <g key={i} transform={`rotate(${-rush * 28 * (f.flip ? -1 : 1)} ${x} ${y})`}>
                <FishShape x={x} y={y} s={0.6} color="#C7EAF4" flip={f.flip} wag={Math.sin(t * (8 + rush * 10) + i)} />
              </g>
            );
          })}
          {rush > 0.3 && new Array(12).fill(0).map((_, i) => {
            const ph = (t * 1.6 + i * 0.09) % 1;
            return <ellipse key={i} cx={180 + i * 64} cy={SURF + 2} rx={14 + ph * 30} ry={5} fill="none" stroke={C.white} strokeWidth={3} opacity={(1 - ph) * rush} />;
          })}
        </svg>
        <HudPanel x={90} y={1130} w={900} h={230} p={panel}>
          <div style={{ position: "absolute", left: 28, top: 16, right: 28, display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: C.ice }}>
            <span>RESPONS MAKAN</span>
            <span style={{ color: rush > 0.6 ? C.cyan : "#FF8A7A" }}>{rush > 0.6 ? "AKTIF" : "MENURUN · KENYANG"}</span>
          </div>
          <div style={{ position: "absolute", left: 30, top: 66, width: 840, height: 130 }}>
            <GlowLine w={840} h={130} f={resp} p={u} color={rush > 0.6 ? C.cyan : "#FF8A7A"} width={5} />
          </div>
        </HudPanel>
        <ConceptTag x={110} y={1100} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 240 }}>
          <KineticText text={"FAHAMI TABIAT\nPEMAKANAN IKAN"} start={VO.memahami - 0.1} stagger={0.12} size={96} letterSpacing={-3} color={C.navy} accent={["PEMAKANAN"]} />
        </div>
        {t > VO.penting - 0.05 && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "flex", justifyContent: "center" }}>
            <div style={{ transform: `scale(${chip})`, fontFamily: FONT_BODY, fontWeight: 900, fontSize: 32, letterSpacing: 6, color: C.white, background: C.blue, padding: "8px 26px", borderRadius: 999, boxShadow: "0 0 30px rgba(0,123,255,0.6)" }}>SANGAT PENTING</div>
          </div>
        )}
      </RippleReveal>
    </AbsoluteFill>
  );
};
