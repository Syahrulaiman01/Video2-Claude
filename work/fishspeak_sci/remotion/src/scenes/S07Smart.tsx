import React from "react";
import { AbsoluteFill, random } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { Underwater } from "../components/Underwater";
import { HudFrame, HudGrid, PelletDefs, SciPellet, Silt } from "../components/Sci";
import { RippleReveal } from "../components/WaterRipple";
import { Particles } from "../components/Particles";
import { Icon, IconName } from "../components/Icons";
import { KineticText } from "../components/KineticText";

const FLIP = VO.tapi2 - 0.1;
const LOOP: { icon: IconName; label: string }[] = [
  { icon: "sensor", label: "Pantau respons" },
  { icon: "feed", label: "Sukat jumlah" },
  { icon: "schedule", label: "Ikut jadual" },
  { icon: "chart", label: "Nilai semula" },
];
const CX = 540, CY = 1010, R = 250;

/** Scene 7 — not more feed: smarter management (a simple observe–measure–schedule–review loop). */
export const S07Smart: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [30.2, 30.6], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [36.7, 37.0], [0, 1], EASE_IN_OUT);
  const pile = springAt(frame, VO.bukan2 - 0.2, { damping: 14, stiffness: 120 });
  const strike = tween(t, [VO.makanan7 - 0.1, VO.makanan7 + 0.3], [0, 1], EASE_IN_OUT);
  const loopP = tween(t, [FLIP + 0.5, VO.cara], [0, 1], EASE_IN_OUT);
  const spin = t * 18;
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit) }}>
      {/* A — the pile of extra feed */}
      <Underwater seed="s7" tint={["#2E7FA0", "#18465E", "#0A2030"]} />
      <Silt cx={540} cy={1500} spread={600} amount={0.6} seed="s7s" />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <PelletDefs />
        <g transform={`translate(540 1290) scale(${pile}) translate(-540 -1290)`}>
          {new Array(10).fill(0).map((_, b) =>
            new Array(16 - b).fill(0).map((__, k) => <SciPellet key={`${b}-${k}`} x={540 + (k - (15 - b) / 2) * 26 + (random(`m${b}${k}`) - 0.5) * 6} y={1290 - b * 22} r={13} />),
          )}
        </g>
      </svg>
      <HudFrame x={300} y={1050} w={480} h={260} p={pile} label="LEBIH BANYAK MAKANAN" color={strike > 0 ? "#FF8A7A" : C.cyan} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={290} y1={1320} x2={290 + 500 * strike} y2={1320 - 280 * strike} stroke="#FF6B5B" strokeWidth={14} strokeLinecap="round" />
        <line x1={790} y1={1320} x2={790 - 500 * strike} y2={1320 - 280 * strike} stroke="#FF6B5B" strokeWidth={14} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 250 }}>
        <KineticText text={"BUKAN IKAN\nYANG PERLUKAN…"} start={VO.kadang} stagger={0.12} size={92} letterSpacing={-3} />
      </div>

      {/* B — smarter management */}
      <RippleReveal start={FLIP} duration={0.6} cx={540} cy={1000}>
        <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 55%, #0E4A8F 0%, ${C.navy2} 45%, ${C.navy} 100%)` }} />
        <HudGrid w={1080} h={1920} opacity={0.08} />
        <Particles count={50} seed="s7p" color={C.cyan} opacity={0.4} speed={30} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 240 }}>
          <KineticText text="TAPI KITA YANG PERLUKAN" start={VO.kita - 0.1} stagger={0.08} size={56} letterSpacing={-1} color={C.ice} />
          <div style={{ height: 10 }} />
          <KineticText text={"PENGURUSAN\nLEBIH BIJAK"} start={VO.pengurusan - 0.08} stagger={0.2} size={108} letterSpacing={-4} mode="slam" accent={["BIJAK"]} />
        </div>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <circle cx={CX} cy={CY} r={R} fill="none" stroke={C.cyan} strokeWidth={3} strokeDasharray={`${2 * Math.PI * R * loopP} 4000`} transform={`rotate(-90 ${CX} ${CY})`} opacity={0.7} />
          {loopP > 0.98 && <circle cx={CX + Math.cos((spin * Math.PI) / 180) * R} cy={CY + Math.sin((spin * Math.PI) / 180) * R} r={10} fill={C.white} style={{ filter: "drop-shadow(0 0 10px #00D4EF)" }} />}
        </svg>
        {LOOP.map((n, i) => {
          const a = -Math.PI / 2 + (i * Math.PI) / 2;
          const x = CX + Math.cos(a) * R;
          const y = CY + Math.sin(a) * R;
          const at = FLIP + 0.5 + i * ((VO.cara - FLIP - 0.5) / 4);
          const p = springAt(frame, at, { damping: 12, stiffness: 170 });
          if (t < at) return null;
          return (
            <div key={n.label} style={{ position: "absolute", left: x - 90, top: y - 70, width: 180, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, transform: `scale(${p})` }}>
              <div style={{ width: 110, height: 110, borderRadius: 999, background: "rgba(7,28,53,0.85)", border: `3px solid ${C.cyan}`, boxShadow: "0 0 30px rgba(0,212,239,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={n.icon} size={64} color={C.white} accent={C.cyan} />
              </div>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 26, color: C.white, whiteSpace: "nowrap", textShadow: "0 2px 10px rgba(0,0,0,0.6)" }}>{n.label}</div>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: CX - 110, top: CY - 30, width: 220, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 40, color: C.cyan, opacity: tween(t, [VO.bijak, VO.bijak + 0.3], [0, 1]) }}>KITARAN<br />PENGURUSAN</div>
      </RippleReveal>
    </AbsoluteFill>
  );
};
