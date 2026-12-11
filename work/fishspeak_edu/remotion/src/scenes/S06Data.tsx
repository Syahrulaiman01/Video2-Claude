import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { RegionHighlight } from "../components/Highlight";
import { Particles } from "../components/Particles";
import { KineticText } from "../components/KineticText";
import { RippleReveal } from "../components/WaterRipple";
import { Icon } from "../components/Icons";

const DASH = { x: 70, y: 660, w: 940, h: Math.round((940 * 1060) / 1808) };
const WATER = { x: 0.565, y: 0.405, w: 0.415, h: 0.41 }; // "Water Analysis" panel of the original screenshot
const CAM = { x: 560, y: 300, w: 420 };
const POND = { x: 230, y: 430 };

/** Scene 6 — into the digital space: pond → camera → the original FishSpeak dashboard, zooming to its Water Analysis panel. */
export const S06Data: React.FC = () => {
  const { frame, t } = useTime();
  const exit = tween(t, [31.05, 31.4], [0, 1], EASE_IN_OUT);
  const dashP = springAt(frame, VO.data - 0.1, { damping: 16, stiffness: 100 });
  const camP = springAt(frame, VO.perlukan - 0.2, { damping: 15, stiffness: 120 });
  const pondP = springAt(frame, VO.kita, { damping: 13, stiffness: 140 });
  const zoom = tween(t, [VO.memahami - 0.1, VO.memahami + 0.8], [0, 1], EASE_IN_OUT);
  const sc = 1 + zoom * 1.1;
  const cx = 0.5 + (WATER.x + WATER.w / 2 - 0.5) * zoom;
  const cy = 0.5 + (WATER.y + WATER.h / 2 - 0.5) * zoom;
  const link1 = tween(t, [VO.perlukan, VO.perlukan + 0.5], [0, 1]);
  const link2 = tween(t, [VO.data + 0.2, VO.data + 0.7], [0, 1]);
  const camH = Math.round((CAM.w * 1050) / 1620);
  const p1 = `M ${POND.x + 90} ${POND.y} C ${POND.x + 200} ${POND.y - 60}, ${CAM.x - 120} ${CAM.y + camH / 2}, ${CAM.x} ${CAM.y + camH / 2}`;
  const p2 = `M ${CAM.x + CAM.w / 2} ${CAM.y + camH} C ${CAM.x + CAM.w / 2} ${CAM.y + camH + 60}, ${DASH.x + DASH.w * 0.75} ${DASH.y - 80}, ${DASH.x + DASH.w * 0.75} ${DASH.y}`;
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <RippleReveal start={25.8} duration={0.7} cx={540} cy={900}>
        <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 55%, #0E4A8F 0%, ${C.navy2} 45%, ${C.navy} 100%)` }} />
        <AbsoluteFill style={{ opacity: 0.12, backgroundImage: "linear-gradient(rgba(0,212,239,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,239,0.6) 1px, transparent 1px)", backgroundSize: "60px 60px", transform: `translateY(${(t * 20) % 60}px)` }} />
        <Particles count={50} seed="s6" color={C.cyan} opacity={0.45} speed={30} />
        {/* data links */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {[{ d: p1, p: link1 }, { d: p2, p: link2 }].map((l, i) => (
            <g key={i} opacity={l.p}>
              <path d={l.d} stroke={C.cyan} strokeWidth={3} fill="none" strokeDasharray="8 10" strokeDashoffset={-t * 70} />
              <path d={l.d} stroke={C.cyan} strokeWidth={10} fill="none" opacity={0.15} />
            </g>
          ))}
        </svg>
        {/* pond node */}
        <div style={{ position: "absolute", left: POND.x - 90, top: POND.y - 90, width: 180, height: 180, borderRadius: 999, overflow: "hidden", border: `3px solid ${C.cyan}`, boxShadow: "0 0 34px rgba(0,212,239,0.5)", transform: `scale(${pondP})`, background: "linear-gradient(180deg, #8FD4F5 0%, #E5F5FF 38%, #1E8FB8 40%, #062642 100%)" }}>
          <svg width={180} height={180}>
            {[0, 1, 2].map((k) => (
              <path key={k} d={`M ${40 + k * 35 + Math.sin(t * 2 + k) * 10} ${110 + k * 16} q 14 -12 28 0 q -14 12 -28 0 m 28 0 l 10 -8 l 0 16 z`} fill="#C7EAF4" />
            ))}
          </svg>
        </div>
        <div style={{ position: "absolute", left: POND.x - 100, top: POND.y + 104, width: 200, textAlign: "center", fontFamily: FONT_BODY, fontWeight: 800, fontSize: 26, color: C.ice, opacity: pondP }}>Kolam</div>
        {/* original camera */}
        <div style={{ position: "absolute", left: CAM.x, top: CAM.y + (1 - camP) * 80, width: CAM.w, height: camH, opacity: Math.min(1, camP * 1.5), filter: "drop-shadow(0 24px 30px rgba(0,0,0,0.5))" }}>
          <Img src={staticFile("cam.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        </div>
        <div style={{ position: "absolute", left: CAM.x, top: CAM.y - 30, width: CAM.w, textAlign: "center", fontFamily: FONT_BODY, fontWeight: 800, fontSize: 26, color: C.ice, opacity: camP }}>Water Quality Camera</div>
        {/* original dashboard */}
        <div style={{ position: "absolute", left: DASH.x, top: DASH.y - 50, display: "flex", alignItems: "center", gap: 10, opacity: dashP, fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 26, color: C.white }}>
          <Icon name="chart" size={34} color={C.white} accent={C.cyan} />
          Dashboard FishSpeak
        </div>
        <div style={{ position: "absolute", left: DASH.x, top: DASH.y, width: DASH.w, height: DASH.h, borderRadius: 24, overflow: "hidden", border: "2px solid rgba(160,230,255,0.5)", boxShadow: `0 40px 80px rgba(0,0,0,0.5), 0 0 ${40 + zoom * 40}px rgba(0,212,239,${0.25 + zoom * 0.3})`, transform: `translateY(${(1 - dashP) * 160}px) scale(${0.9 + dashP * 0.1})`, opacity: Math.min(1, dashP * 1.5) }}>
          <div style={{ position: "absolute", inset: 0, transform: `scale(${sc}) translate(${(0.5 / sc - cx) * 100}%, ${(0.5 / sc - cy) * 100}%)`, transformOrigin: "0 0" }}>
            <Img src={staticFile("dash_screen.png")} style={{ width: "100%", height: "100%", display: "block" }} />
            <RegionHighlight rect={WATER} start={VO.memahami + 0.5} radius={14} />
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1235 }}>
          <KineticText text={"FAHAMI KOLAM\nMELALUI DATA."} start={VO.sebenarnya - 0.1} stagger={0.12} size={82} letterSpacing={-3} accent={["DATA."]} />
        </div>
      </RippleReveal>
    </AbsoluteFill>
  );
};
