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

/** Scene 9 — technology & data help farmers understand their stock and decide better. Original assets, unmodified. */
export const S09Tech: React.FC = () => {
  const { frame, t } = useTime();
  const [a, b] = SC.s9;
  const cam = springAt(frame, VO.teknologi - 0.1, { damping: 16, stiffness: 120 });
  const dash = springAt(frame, VO.data - 0.1, { damping: 16, stiffness: 110 });
  const flow = tween(t, [VO.data, VO.data + 0.8], [0, 1], EASE_IN_OUT);
  const ch1 = springAt(frame, VO.memahami - 0.1, { damping: 14, stiffness: 150 });
  const ch2 = springAt(frame, VO.keputusan - 0.1, { damping: 14, stiffness: 150 });
  const dashY = 800, dashW = 900, dashH = Math.round((dashW * 1060) / 1808);
  return (
    <Fade a={a} b={b}>
      <ReportBg />
      <Particles count={40} seed="s9" color={C.cyan} opacity={0.35} speed={24} />
      <SectionTag n="08" label="TEKNOLOGI & DATA" at={a + 0.3} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 310 }}>
        <KineticText text={"TEKNOLOGI\n& DATA"} start={VO.teknologi - 0.15} stagger={0.15} size={100} letterSpacing={-4} accent={["DATA"]} />
      </div>
      {/* camera on a white plate (original photo) */}
      <div style={{ position: "absolute", left: 90, top: 540 + (1 - cam) * 40, width: 360, height: 234, opacity: Math.min(1, cam), background: C.white, borderRadius: 18, overflow: "hidden", boxShadow: "0 20px 40px rgba(0,0,0,0.35)" }}>
        <Img src={staticFile("cam.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
      {/* data flow */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M 270 780 L 270 ${780 + 20 * flow}`} stroke={C.cyan} strokeWidth={4} strokeDasharray="8 8" strokeDashoffset={-t * 40} opacity={flow} />
      </svg>
      {/* dashboard (original screen) */}
      <div style={{ position: "absolute", left: 90, top: dashY + (1 - dash) * 60, width: dashW, height: dashH, opacity: Math.min(1, dash), borderRadius: 16, overflow: "hidden", border: "2px solid rgba(0,212,239,0.6)", boxShadow: "0 30px 60px rgba(0,0,0,0.45), 0 0 40px rgba(0,212,239,0.3)" }}>
        <Img src={staticFile("dash_screen.png")} style={{ width: "100%", height: "100%" }} />
      </div>
      {/* outcomes */}
      <div style={{ position: "absolute", left: 480, top: 545, right: 90, display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: C.ice, opacity: Math.min(1, ch1) }}>MEMBANTU FARMER</div>
        <DataChip text="① Fahami keadaan ternakan" p={ch1} style={{ fontSize: 32, fontFamily: FONT_BODY, letterSpacing: 0, padding: "10px 18px", borderRadius: 10 }} />
        <DataChip text="② Keputusan lebih baik" p={ch2} style={{ fontSize: 32, fontFamily: FONT_BODY, letterSpacing: 0, padding: "10px 18px", borderRadius: 10 }} />
      </div>
    </Fade>
  );
};
