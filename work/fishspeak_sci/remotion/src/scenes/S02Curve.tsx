import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { Particles } from "../components/Particles";
import { RippleReveal } from "../components/WaterRipple";
import { ConceptTag } from "../components/Science";
import { GlowLine, HudGrid, HudPanel } from "../components/Sci";
import { KineticText, Kicker } from "../components/KineticText";

const P = { x: 70, y: 700, w: 940, h: 640 };
const CW = 720, CH = 380;
const f = (u: number) => (u < 0.55 ? Math.sin((u / 0.55) * Math.PI / 2) * 0.85 : 0.85 - Math.pow((u - 0.55) / 0.45, 1.6) * 0.38);

/** Scene 2 — more feed isn't automatically better: a concept response curve on a HUD panel. */
export const S02Curve: React.FC = () => {
  const { frame, t } = useTime();
  const exit = tween(t, [8.4, 8.7], [0, 1], EASE_IN_OUT);
  const panel = springAt(frame, 4.7, { damping: 16, stiffness: 110 });
  const draw = tween(t, [VO.lebih1, VO.baik + 0.3], [0, 1], (x) => x);
  const zone = tween(t, [VO.lebih2 - 0.1, VO.lebih2 + 0.3], [0, 1]);
  const neq = springAt(frame, VO.tak1 - 0.05, { damping: 9, stiffness: 230 });
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <RippleReveal start={4.3} duration={0.6} cx={540} cy={900}>
        <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 55%, #0E4A8F 0%, ${C.navy2} 45%, ${C.navy} 100%)` }} />
        <HudGrid w={1080} h={1920} opacity={0.1} />
        <Particles count={50} seed="s2" color={C.cyan} opacity={0.45} speed={25} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 240 }}>
          <Kicker text="DALAM AKUAKULTUR" start={VO.dalam1} size={32} />
          <div style={{ height: 18 }} />
          <KineticText text="LEBIH BANYAK MAKANAN" start={VO.lebih1 - 0.08} stagger={0.12} size={84} letterSpacing={-3} />
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 24, marginTop: 10 }}>
            {t >= VO.tak1 - 0.05 && <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 110, lineHeight: 1, color: C.cyan, transform: `scale(${neq})`, textShadow: "0 0 30px rgba(0,212,239,0.8)" }}>≠</div>}
            <KineticText text="LEBIH BAIK" start={VO.lebih2 - 0.08} stagger={0.12} size={96} letterSpacing={-3} accent={["BAIK"]} />
          </div>
        </div>
        <HudPanel x={P.x} y={P.y} w={P.w} h={P.h} p={panel}>
          <div style={{ position: "absolute", left: 130, top: 90, width: CW, height: CH }}>
            <HudGrid w={CW} h={CH} step={60} opacity={0.22} />
            <div style={{ position: "absolute", left: CW * 0.62, top: 0, width: CW * 0.38 * zone, height: CH, background: "linear-gradient(90deg, rgba(255,107,91,0.05), rgba(255,107,91,0.28))", borderLeft: zone > 0 ? "2px dashed rgba(255,138,122,0.9)" : "none" }} />
            <div style={{ position: "absolute", left: CW * 0.66, top: 10, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: "#FF8A7A", opacity: zone }}>BERLEBIHAN</div>
            <GlowLine w={CW} h={CH} f={f} p={draw} color={draw > 0.62 ? "#FF8A7A" : C.cyan} />
            <svg width={CW + 40} height={CH + 40} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <path d={`M 0 -10 L 0 ${CH} L ${CW + 20} ${CH}`} stroke={C.ice} strokeWidth={4} fill="none" />
            </svg>
          </div>
          <div style={{ position: "absolute", left: 130, top: 90 + CH + 24, width: CW, textAlign: "center", fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: C.ice }}>Jumlah makanan →</div>
          <div style={{ position: "absolute", left: 40, top: 90 + CH / 2, transform: "translate(-30%, -50%) rotate(-90deg)", fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: C.ice, whiteSpace: "nowrap" }}>Manfaat kepada ikan</div>
        </HudPanel>
        <ConceptTag x={100} y={P.y + 24} />
      </RippleReveal>
    </AbsoluteFill>
  );
};
