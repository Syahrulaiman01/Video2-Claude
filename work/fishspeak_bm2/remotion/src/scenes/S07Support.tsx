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

const DIV = 800; // divider between the human (top) and technology (bottom) halves
const TECH = [
  { img: "cam.png", label: "Water Quality Camera", box: { x: 70, y: 1000, w: 450, h: 190 } },
  { img: "feeder.png", label: "Auto Feeder", box: { x: 545, y: 1000, w: 385, h: 190 } },
  { img: "laptop.png", label: "Dashboard", box: { x: 70, y: 1210, w: 450, h: 190 } },
  { img: "phone.png", label: "WhatsApp Bot", box: { x: 545, y: 1210, w: 385, h: 190 } },
].map((d, i) => ({ ...d, at: VO.bantu - 0.35 + i * 0.15 }));
const FARMER = { x: 330, y: 700 };
const HAND = { x: FARMER.x + 10, y: FARMER.y - 330 };
const JOIN = VO.teknologi - 0.05;

/** Scene 7 — farmer's experience (top) + smart technology (bottom), joined by data links. */
export const S07Support: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [30.8, 31.2], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [35.9, 36.25], [0, 1], EASE_IN_OUT);
  const split = tween(t, [VO.tapi3 - 0.2, VO.tapi3 + 0.4], [0, 1], EASE_IN_OUT);
  const join = tween(t, [JOIN, JOIN + 0.6], [0, 1], EASE_IN_OUT);
  const cast = (Math.sin((t - 30.8) * 2.6) + 1) / 2;
  const topH = 1920 - split * (1920 - DIV);
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), background: C.navy }}>
      {/* human side */}
      <AbsoluteFill style={{ clipPath: `inset(0 0 ${1920 - topH}px 0)` }}>
        <AbsoluteFill style={{ transform: `translateY(${(1 - split) * 300}px) scale(${1.25 - split * 0.25})`, transformOrigin: "30% 40%" }}>
          <PondScene palette={PALETTES.dawn} sun={{ x: 760, y: 330, r: 46, kind: "sun" }} seed="s7" horizon={470} zoom={tween(t, [30.8, 36.3], [1.04, 1.12], (x) => x)} />
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <path d="M -20 700 Q 300 670 640 700 Q 700 760 700 1940 L -20 1940 Z" fill="#14281F" />
            <Farmer x={FARMER.x} y={FARMER.y} s={1.0} color="#0B1A14" arm={cast} />
            {new Array(12).fill(0).map((_, i) => {
              const life = (t * 0.9 + i / 12) % 1;
              const x = 410 + life * 380;
              const y = 470 - Math.sin(life * Math.PI) * 120 + life * 220;
              return <circle key={i} cx={x} cy={y} r={6} fill="#C98A4B" opacity={1 - life * 0.4} />;
            })}
          </svg>
        </AbsoluteFill>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,28,53,0.55) 0%, transparent 30%)" }} />
      </AbsoluteFill>
      {/* technology side */}
      <AbsoluteFill style={{ clipPath: `inset(${topH}px 0 0 0)`, background: `radial-gradient(ellipse at 50% 75%, #0E4A8F 0%, ${C.navy2} 45%, ${C.navy} 100%)` }}>
        <AbsoluteFill style={{ opacity: 0.12, backgroundImage: "linear-gradient(rgba(0,212,239,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,239,0.6) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <Particles count={30} seed="s7" color={C.cyan} opacity={0.4} speed={20} />
        {TECH.map((d) => (
          <GlassCard key={d.img} box={d.box} start={d.at} from="up" radius={28} glow={join * 0.6}>
            <Img src={staticFile(d.img)} style={{ position: "absolute", left: 20, top: 58, width: d.box.w - 40, height: d.box.h - 70, objectFit: "contain" }} />
            <div style={{ position: "absolute", left: 16, top: 14, fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 23, color: C.white, padding: "5px 14px", borderRadius: 99, background: "linear-gradient(90deg, rgba(0,123,255,0.9), rgba(0,212,239,0.75))", whiteSpace: "nowrap" }}>{d.label}</div>
          </GlassCard>
        ))}
      </AbsoluteFill>
      {/* divider + links */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {split > 0 && <line x1={0} y1={topH} x2={1080} y2={topH} stroke={C.cyan} strokeWidth={4 + join * 6} opacity={0.9} />}
        {TECH.map((d, i) => {
          const p = tween(t, [d.at + 0.2, d.at + 0.7], [0, 1]);
          const x2 = d.box.x + d.box.w / 2;
          const y2 = d.box.y;
          const path = `M ${HAND.x} ${HAND.y} C ${HAND.x + 120 + i * 60} ${HAND.y + 200}, ${x2} ${y2 - 260}, ${x2} ${y2}`;
          return (
            <g key={i} opacity={p * split}>
              <path d={path} stroke={C.cyan} strokeWidth={2.5} fill="none" strokeDasharray="8 10" strokeDashoffset={-t * 60} />
              <circle cx={x2} cy={y2} r={7} fill={C.white} stroke={C.cyan} strokeWidth={3} />
            </g>
          );
        })}
        <circle cx={HAND.x} cy={HAND.y} r={10 + join * 6} fill={C.white} stroke={C.cyan} strokeWidth={4} opacity={split} />
        {join > 0 && join < 1 && <circle cx={540} cy={DIV} r={join * 1000} fill="none" stroke={C.cyan} strokeWidth={4} opacity={1 - join} />}
      </svg>
      {/* messages */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 716 + (1 - split) * 480 }}>
        <KineticText text="PENGALAMAN FARMER" start={VO.pengalaman - 0.15} stagger={0.12} size={70} letterSpacing={-2} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 850, opacity: split }}>
        <KineticText text="TEKNOLOGI PINTAR" start={VO.bantu - 0.1} stagger={0.12} size={84} letterSpacing={-3} accent={["TEKNOLOGI", "PINTAR"]} />
      </div>
      {join > 0 && (
        <div style={{ position: "absolute", left: 540 - 46, top: DIV - 46, width: 92, height: 92, borderRadius: 99, background: `linear-gradient(140deg, ${C.blue}, ${C.cyan})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 70, color: C.white, transform: `scale(${springAt(frame, JOIN, { damping: 9, stiffness: 220 })})`, boxShadow: "0 0 40px rgba(0,212,239,0.7)" }}>
          +
        </div>
      )}
    </AbsoluteFill>
  );
};
