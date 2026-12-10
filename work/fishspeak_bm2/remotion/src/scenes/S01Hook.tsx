import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PALETTES, PondScene } from "../components/PondScene";
import { KineticText } from "../components/KineticText";
import { CalendarPage } from "../components/Illustrations";
import { Icon } from "../components/Icons";
import { Particles } from "../components/Particles";

const DAYS = ["SABTU", "AHAD", "CUTI", "SABTU", "AHAD", "CUTI", "SABTU", "AHAD", "CUTI", "SABTU", "AHAD", "CUTI", "SABTU", "AHAD"];
const SLAM = VO.tak1 - 0.12; // "tak pernah cuti"

/** Scene 1 — top: days off flipping by; bottom: the pond keeps running. Then FARM TAK PERNAH CUTI! fills the screen. */
export const S01Hook: React.FC = () => {
  const { frame, t } = useTime();
  const open = tween(t, [0, 0.5], [0, 1], EASE_IN_OUT);
  const full = tween(t, [SLAM - 0.15, SLAM + 0.15], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [3.85, 4.2], [0, 1], EASE_IN_OUT);
  const stepLen = 2.8 / DAYS.length;
  const idx = Math.min(DAYS.length - 1, Math.floor(Math.pow(Math.max(0, t - 0.15) / 2.8, 0.85) * DAYS.length));
  const since = (t - 0.15) % stepLen;
  const divY = 860 + (1 - open) * 300 + full * 1100;
  const shake = t > SLAM && t < SLAM + 0.16 ? Math.sin(t * 260) * 9 : 0;
  const p1 = springAt(frame, SLAM, { damping: 10, stiffness: 200 });
  return (
    <AbsoluteFill style={{ background: C.navy, transform: `translate(${shake}px, ${-exit * 300}px)`, opacity: 1 - exit }}>
      {/* bottom: the farm, always running */}
      <AbsoluteFill style={{ clipPath: `polygon(0 ${divY - 50}px, 1080px ${divY + 50}px, 1080px 1920px, 0 1920px)` }}>
        <PondScene palette={PALETTES.bright} zoom={tween(t, [0, 4], [1.18, 1.05], (x) => x)} sun={{ x: 820, y: 760, r: 40, kind: "sun" }} seed="h1" horizon={980} />
        <div style={{ position: "absolute", left: 70, top: divY + 90, opacity: open * (1 - full), display: "flex", alignItems: "center", gap: 12, padding: "10px 22px", borderRadius: 999, background: "rgba(7,28,53,0.72)", fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 28, color: C.white, letterSpacing: 3 }}>
          <div style={{ width: 14, height: 14, borderRadius: 9, background: "#FF4D5A", opacity: 0.5 + 0.5 * Math.round((Math.sin(t * 8) + 1) / 2) }} />
          FARM · 24 JAM
        </div>
      </AbsoluteFill>
      {/* top: the weekend */}
      <AbsoluteFill style={{ opacity: 1 - full * 0.85, clipPath: `polygon(0 0, 1080px 0, 1080px ${divY + 50}px, 0 ${divY - 50}px)` }}>
        <AbsoluteFill style={{ background: "linear-gradient(170deg, #FFE8C7 0%, #FFC59A 55%, #F49A6A 100%)" }} />
        <div style={{ position: "absolute", left: 600, top: 300, transform: `rotate(5deg) scale(${0.9 + open * 0.1})` }}>
          <CalendarPage top={DAYS[idx]} date={String((idx % 28) + 1)} sub="HARI CUTI" accent={DAYS[idx] === "CUTI" ? "#F0544F" : C.blue} since={since} size={300} />
        </div>
        <div style={{ position: "absolute", left: 120, top: 560, transform: `rotate(${Math.sin(t * 2) * 5}deg)` }}>
          <Icon name="coffee" size={170} color="#6B3A1E" accent="#FFFFFF" stroke={3} />
        </div>
        <div style={{ position: "absolute", left: 80, top: 260, width: 520 }}>
          <KineticText text={"KITA BOLEH\nCUTI."} start={0.05} stagger={0.14} size={104} align="left" color={C.navy} mode="slam" letterSpacing={-3} />
        </div>
      </AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 1 - full }}>
        <line x1={0} y1={divY - 50} x2={1080} y2={divY + 50} stroke={C.cyan} strokeWidth={6} />
        <line x1={0} y1={divY - 50} x2={1080} y2={divY + 50} stroke={C.cyan} strokeWidth={26} opacity={0.25} />
      </svg>
      <Particles count={26} seed="h1" color={C.white} opacity={0.5} speed={50} />
      {/* full-screen pattern interrupt */}
      <AbsoluteFill style={{ background: `rgba(7,28,53,${full * 0.9})` }} />
      {t >= SLAM && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 520, transform: `scale(${1.35 - p1 * 0.35})`, opacity: Math.min(1, p1 * 2) }}>
          <div style={{ textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, lineHeight: 0.98, letterSpacing: -6 }}>
            <div style={{ fontSize: 210, color: C.white }}>FARM</div>
            <div style={{ fontSize: 150, backgroundImage: `linear-gradient(100deg, ${C.cyan}, ${C.blue})`, WebkitBackgroundClip: "text", color: "transparent", filter: "drop-shadow(0 0 30px rgba(0,212,239,0.5))" }}>TAK PERNAH</div>
            <div style={{ fontSize: 230, color: C.white }}>CUTI!</div>
          </div>
        </div>
      )}
      <AbsoluteFill style={{ background: C.white, opacity: t > SLAM && t < SLAM + 0.12 ? 0.5 * (1 - (t - SLAM) / 0.12) : 0 }} />
    </AbsoluteFill>
  );
};
