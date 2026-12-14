import React from "react";
import { Img, staticFile } from "remotion";
import { C, EASE_IN_OUT, springAt, tween } from "../theme";
import { VO } from "../timing";
import { SC } from "../sceneTimes";
import { useTime } from "../components/Scene";
import { Fade } from "../components/Fade";
import { Particles } from "../components/Particles";
import { KineticText } from "../components/KineticText";
import { DataChip, FONT_BODY, MONO, ReportBg, SectionTag } from "../components/Report";

/** Scene 9 — technology & data help farmers understand conditions and decide better. Original assets, unmodified. */
export const S09Tech: React.FC = () => {
  const { frame, t } = useTime();
  const [a, b] = SC.s9;
  const cam = springAt(frame, VO.technology - 0.1, { damping: 16, stiffness: 120 });
  const dash = springAt(frame, VO.data - 0.1, { damping: 16, stiffness: 110 });
  const flow = tween(t, [VO.data, VO.data + 0.8], [0, 1], EASE_IN_OUT);
  const ch1 = springAt(frame, VO.understand - 0.1, { damping: 14, stiffness: 150 });
  const ch2 = springAt(frame, VO.informed - 0.1, { damping: 14, stiffness: 150 });
  const dashX = 900, dashY = 330, dashW = 910, dashH = Math.round((dashW * 1060) / 1808);
  const chip = { fontSize: 34, fontFamily: FONT_BODY, letterSpacing: 0, padding: "12px 20px", borderRadius: 10 } as const;
  return (
    <Fade a={a} b={b}>
      <ReportBg />
      <Particles count={50} seed="s9" color={C.cyan} opacity={0.35} speed={24} />
      <SectionTag n="08" label="TECHNOLOGY & DATA" at={a + 0.3} />
      <div style={{ position: "absolute", left: 110, width: 760, top: 160 }}>
        <KineticText text={"TECHNOLOGY\n& DATA"} start={VO.technology - 0.15} stagger={0.15} size={100} letterSpacing={-5} align="left" accent={["DATA"]} />
      </div>
      <div style={{ position: "absolute", left: 110, top: 500, width: 720, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 22 }}>
        <div style={{ fontFamily: MONO, fontSize: 24, letterSpacing: 3, color: C.ice, opacity: Math.min(1, ch1) }}>HELPING FARMERS</div>
        <DataChip text="① Better understand farm conditions" p={ch1} style={chip} />
        <DataChip text="② Make more informed decisions" p={ch2} style={chip} />
      </div>
      <div style={{ position: "absolute", left: dashX, top: 120 + (1 - cam) * 40, width: 300, height: 195, opacity: Math.min(1, cam), background: C.white, borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 40px rgba(0,0,0,0.35)" }}>
        <Img src={staticFile("cam.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <path d={`M 1220 215 L ${1220 + 120 * flow} 215`} stroke={C.cyan} strokeWidth={4} strokeDasharray="8 8" strokeDashoffset={-t * 40} opacity={flow} />
      </svg>
      <div style={{ position: "absolute", left: 1360, top: 190, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: C.cyan, opacity: flow }}>DATA → DASHBOARD</div>
      <div style={{ position: "absolute", left: dashX, top: dashY + (1 - dash) * 60, width: dashW, height: dashH, opacity: Math.min(1, dash), borderRadius: 16, overflow: "hidden", border: "2px solid rgba(0,212,239,0.6)", boxShadow: "0 30px 60px rgba(0,0,0,0.45), 0 0 40px rgba(0,212,239,0.3)" }}>
        <Img src={staticFile("dash_screen.png")} style={{ width: "100%", height: "100%" }} />
      </div>
    </Fade>
  );
};
