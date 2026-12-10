import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PALETTES, PondScene } from "../components/PondScene";
import { Farmer } from "../components/Illustrations";
import { GlassCard } from "../components/GlassCard";
import { KineticText } from "../components/KineticText";
import { Particles } from "../components/Particles";

const TECH = [
  { img: "cam.png", label: "Water Quality Camera", box: { x: 1060, y: 120, w: 400, h: 300 }, at: VO.support - 0.35 },
  { img: "feeder.png", label: "Auto Feeder", box: { x: 1490, y: 120, w: 300, h: 300 }, at: VO.support - 0.2 },
  { img: "laptop.png", label: "Dashboard", box: { x: 1060, y: 450, w: 400, h: 270 }, at: VO.support - 0.05 },
  { img: "phone.png", label: "WhatsApp Bot", box: { x: 1490, y: 450, w: 300, h: 270 }, at: VO.support + 0.1 },
];
const FARMER = { x: 470, y: 800 };
const JOIN = VO.technology - 0.05;

/** Scene 7 — human experience on the left, smart technology on the right, joined by data links. */
export const S07Support: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [27.3, 27.75], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [31.45, 31.85], [0, 1], EASE_IN_OUT);
  const split = tween(t, [VO.butt - 0.2, VO.butt + 0.4], [0, 1], EASE_IN_OUT);
  const join = tween(t, [JOIN, JOIN + 0.6], [0, 1], EASE_IN_OUT);
  const cast = (Math.sin((t - 27.3) * 2.6) + 1) / 2;
  const leftW = 1920 - split * 960;
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), background: C.navy }}>
      {/* human side */}
      <AbsoluteFill style={{ clipPath: `inset(0 ${1920 - leftW}px 0 0)` }}>
        <PondScene palette={PALETTES.dawn} sun={{ x: 760, y: 360, r: 46, kind: "sun" }} seed="s7" horizon={520} zoom={tween(t, [27.3, 31.9], [1.05, 1.12], (x) => x)} />
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <path d="M -20 820 Q 300 780 760 810 L 760 1100 L -20 1100 Z" fill="#14281F" />
          <Farmer x={FARMER.x} y={FARMER.y} s={1.1} color="#0B1A14" arm={cast} />
          {/* feed arc */}
          {new Array(12).fill(0).map((_, i) => {
            const life = ((t * 0.9 + i / 12) % 1);
            const x = 560 + life * 300;
            const y = 560 - Math.sin(life * Math.PI) * 120 + life * 260;
            return <circle key={i} cx={x} cy={y} r={6} fill="#C98A4B" opacity={1 - life * 0.4} />;
          })}
        </svg>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 55%, rgba(7,28,53,0.85) 100%)" }} />
      </AbsoluteFill>
      {/* technology side */}
      <AbsoluteFill style={{ clipPath: `inset(0 0 0 ${leftW}px)`, background: `radial-gradient(ellipse at 75% 40%, #0E4A8F 0%, ${C.navy2} 45%, ${C.navy} 100%)` }}>
        <AbsoluteFill style={{ opacity: 0.12, backgroundImage: "linear-gradient(rgba(0,212,239,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,239,0.6) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <Particles count={30} seed="s7" color={C.cyan} opacity={0.4} speed={20} />
        {TECH.map((d) => (
          <GlassCard key={d.img} box={d.box} start={d.at} from="right" radius={28} glow={join * 0.6}>
            <Img src={staticFile(d.img)} style={{ position: "absolute", left: 20, right: 20, top: 56, bottom: 14, width: d.box.w - 40, height: d.box.h - 70, objectFit: "contain" }} />
            <div style={{ position: "absolute", left: 18, top: 14, fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 22, color: C.white, padding: "5px 14px", borderRadius: 99, background: "linear-gradient(90deg, rgba(0,123,255,0.9), rgba(0,212,239,0.75))" }}>{d.label}</div>
          </GlassCard>
        ))}
      </AbsoluteFill>
      {/* divider + links */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {split > 0 && <line x1={leftW} y1={0} x2={leftW} y2={1080} stroke={C.cyan} strokeWidth={4 + join * 6} opacity={0.9} />}
        {TECH.map((d, i) => {
          const p = tween(t, [d.at + 0.2, d.at + 0.7], [0, 1]);
          const x2 = d.box.x;
          const y2 = d.box.y + d.box.h / 2;
          const x1 = FARMER.x + 60;
          const y1 = FARMER.y - 320;
          const path = `M ${x1} ${y1} C ${x1 + 300} ${y1 - 120 + i * 40}, ${x2 - 300} ${y2}, ${x2} ${y2}`;
          return (
            <g key={i} opacity={p}>
              <path d={path} stroke={C.cyan} strokeWidth={2.5} fill="none" strokeDasharray="8 10" strokeDashoffset={-t * 60} />
              <circle cx={x2} cy={y2} r={7} fill={C.white} stroke={C.cyan} strokeWidth={3} />
            </g>
          );
        })}
        <circle cx={FARMER.x + 60} cy={FARMER.y - 320} r={10 + join * 6} fill={C.white} stroke={C.cyan} strokeWidth={4} opacity={split} />
        {join > 0 && join < 1 && <circle cx={960} cy={540} r={join * 900} fill="none" stroke={C.cyan} strokeWidth={4} opacity={1 - join} />}
      </svg>
      {/* messages */}
      <div style={{ position: "absolute", left: 120, top: 860 }}>
        <KineticText text="HUMAN EXPERIENCE." start={VO.experience - 0.2} stagger={0.1} size={72} align="left" letterSpacing={-2} />
      </div>
      <div style={{ position: "absolute", left: 1060, top: 860 }}>
        <KineticText text="SMART TECHNOLOGY." start={VO.support} stagger={0.1} size={72} align="left" letterSpacing={-2} accent={["SMART", "TECHNOLOGY."]} />
      </div>
      {join > 0 && (
        <div style={{ position: "absolute", left: 960 - 42, top: 870, width: 84, height: 84, borderRadius: 99, background: `linear-gradient(140deg, ${C.blue}, ${C.cyan})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 64, color: C.white, transform: `scale(${springAt(frame, JOIN, { damping: 9, stiffness: 220 })})`, boxShadow: "0 0 40px rgba(0,212,239,0.7)" }}>
          +
        </div>
      )}
    </AbsoluteFill>
  );
};
