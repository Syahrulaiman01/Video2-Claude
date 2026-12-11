import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { Particles } from "../components/Particles";
import { KineticText, Kicker } from "../components/KineticText";
import { Farmer } from "../components/Illustrations";

type N = { x: number; y: number; label: string; at: number };
const POND: N = { x: 270, y: 640, label: "Kolam", at: VO.di };
const CAM: N = { x: 770, y: 700, label: "Pemantauan", at: VO.di + 0.25 };
const DASH: N = { x: 320, y: 985, label: "Dashboard", at: VO.teknologi };
const FARM: N = { x: 770, y: 1215, label: "Farmer", at: VO.teknologi + 0.3 };
const MSG = [
  { text: "PANTAU.", at: VO.memainkan - 0.1, nodes: [0, 1] },
  { text: "FAHAMI.", at: VO.membantu - 0.15, nodes: [2] },
  { text: "BUAT\nKEPUTUSAN.", at: VO.membuat - 0.1, nodes: [3] },
];
const curve = (a: N, b: N) => `M ${a.x} ${a.y} C ${a.x} ${(a.y + b.y) / 2 + 60}, ${b.x} ${(a.y + b.y) / 2 - 60}, ${b.x} ${b.y}`;

/** Scene 7 — pond → monitoring → dashboard → farmer: PANTAU. FAHAMI. BUAT KEPUTUSAN. */
export const S07Tech: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [31.05, 31.45], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [37.0, 37.35], [0, 1], EASE_IN_OUT);
  const active = MSG.reduce((acc, m, i) => (t >= m.at ? i : acc), -1);
  const lit = (i: number) => (active >= 0 && MSG[active].nodes.includes(i) ? 1 : 0);
  const nodes = [POND, CAM, DASH, FARM];
  const node = (i: number) => springAt(frame, nodes[i].at, { damping: 13, stiffness: 140 });
  const glow = (i: number) => (lit(i) ? `0 0 50px rgba(0,212,239,0.85)` : "0 0 24px rgba(0,212,239,0.3)");
  const ring = (i: number) => (lit(i) ? C.cyan : "rgba(160,230,255,0.45)");
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), transform: `scale(${1.08 - enter * 0.08})` }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 55%, #0E4A8F 0%, ${C.navy2} 45%, ${C.navy} 100%)` }} />
      <AbsoluteFill style={{ opacity: 0.1, backgroundImage: "linear-gradient(rgba(0,212,239,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,239,0.6) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      <Particles count={60} seed="s7" color={C.cyan} opacity={0.45} speed={50} />
      {/* network */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[[POND, CAM, 1], [CAM, DASH, 2], [DASH, FARM, 3]].map(([a, b, k], i) => {
          const d = curve(a as N, b as N);
          const p = tween(t, [(b as N).at, (b as N).at + 0.5], [0, 1]);
          const on = lit(k as number) || lit((k as number) - 1);
          return (
            <g key={i} opacity={p}>
              <path d={d} stroke={C.cyan} strokeWidth={on ? 5 : 3} fill="none" opacity={0.5} />
              <path d={d} stroke={C.white} strokeWidth={on ? 6 : 4} fill="none" strokeLinecap="round" strokeDasharray="4 34" strokeDashoffset={-t * (on ? 160 : 70)} />
            </g>
          );
        })}
      </svg>
      {/* pond */}
      <div style={{ position: "absolute", left: POND.x - 110, top: POND.y - 110, width: 220, height: 220, borderRadius: 999, overflow: "hidden", border: `4px solid ${ring(0)}`, boxShadow: glow(0), transform: `scale(${node(0)})`, background: "linear-gradient(180deg, #8FD4F5 0%, #E5F5FF 36%, #1E8FB8 38%, #062642 100%)" }}>
        <svg width={220} height={220}>
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M ${50 + k * 40 + Math.sin(t * 2 + k) * 12} ${130 + k * 20} q 16 -14 32 0 q -16 14 -32 0 m 32 0 l 12 -9 l 0 18 z`} fill="#C7EAF4" />
          ))}
        </svg>
      </div>
      {/* camera (original image) */}
      <div style={{ position: "absolute", left: CAM.x - 190, top: CAM.y - 125, width: 380, height: 246, borderRadius: 30, border: `3px solid ${ring(1)}`, boxShadow: glow(1), background: "rgba(255,255,255,0.08)", transform: `scale(${node(1)})`, padding: 14, boxSizing: "border-box" }}>
        <Img src={staticFile("cam.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
      {/* dashboard (original laptop image) */}
      <div style={{ position: "absolute", left: DASH.x - 240, top: DASH.y - 150, width: 480, height: 290, borderRadius: 30, border: `3px solid ${ring(2)}`, boxShadow: glow(2), background: "rgba(255,255,255,0.08)", transform: `scale(${node(2)})`, padding: 14, boxSizing: "border-box" }}>
        <Img src={staticFile("laptop.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
      {/* farmer reviewing information */}
      <div style={{ position: "absolute", left: FARM.x - 110, top: FARM.y - 110, width: 220, height: 220, borderRadius: 999, overflow: "hidden", border: `4px solid ${ring(3)}`, boxShadow: glow(3), transform: `scale(${node(3)})`, background: "linear-gradient(180deg, #FFD9B0, #2C6FB8)" }}>
        <svg width={220} height={220}>
          <Farmer x={95} y={250} s={0.6} color="#0B1622" arm={0.6} />
        </svg>
        <div style={{ position: "absolute", left: 122, top: 64, width: 52, transform: "rotate(-8deg)" }}>
          <Img src={staticFile("phone.png")} style={{ width: "100%" }} />
        </div>
      </div>
      {nodes.map((n, i) => (
        <div key={n.label} style={{ position: "absolute", left: n.x - 150, top: n.y + (i === 1 ? 135 : i === 2 ? 152 : 120), width: 300, textAlign: "center", fontFamily: FONT_BODY, fontWeight: 800, fontSize: 28, color: lit(i) ? C.cyan : C.ice, opacity: node(i) }}>
          {n.label}
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 250 }}>
        <Kicker text="PERANAN TEKNOLOGI" start={VO.di + 0.1} size={36} exit={MSG[0].at - 0.35} />
      </div>
      {MSG.map((m, i) => {
        if (t < m.at - 0.05) return null;
        const out = i < MSG.length - 1 ? tween(t, [MSG[i + 1].at - 0.2, MSG[i + 1].at], [0, 1]) : 0;
        return (
          <div key={m.text} style={{ position: "absolute", left: 0, right: 0, top: i === 2 ? 220 : 270, opacity: 1 - out, transform: `translateY(${-out * 60}px)` }}>
            <KineticText text={m.text} start={m.at} stagger={0.12} size={i === 2 ? 100 : 130} letterSpacing={-4} mode="slam" accent={[m.text.split(/\s/).slice(-1)[0]]} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
