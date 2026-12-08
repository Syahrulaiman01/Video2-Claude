import React from "react";
import { AbsoluteFill, random } from "remotion";
import { C, EASE_IN_OUT, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { Box, ProductCard } from "../components/GlassCard";
import { KineticText, Kicker } from "../components/KineticText";
import { Connectors, Node } from "../components/Connectors";
import { RegionHighlight } from "../components/Highlight";
import { Icon } from "../components/Icons";
import { Particles } from "../components/Particles";

// Bento layout (inside the 9:16 safe area)
const A: Box = { x: 60, y: 440, w: 540, h: 330 }; // Water Quality Camera
const B: Box = { x: 640, y: 440, w: 380, h: 560 }; // Auto Feeder
const Cc: Box = { x: 60, y: 810, w: 540, h: 300 }; // Feeding Tray
const D: Box = { x: 640, y: 1040, w: 380, h: 520 }; // WhatsApp Bot
const E: Box = { x: 60, y: 1150, w: 540, h: 410 }; // Dashboard

const T_A = VO.pantau - 0.25;
const T_B = VO.urus - 0.2;
const T_C = VO.pemberian + 0.15;
const T_E = VO.rekod - 0.2;
const T_D = VO.farm3 + 0.05;
const T_HL = VO.farm3 + 0.55; // highlight original screens
const T_OUT = 32.45;

const AREAS = [
  { text: "PANTAU KEADAAN AIR", at: VO.pantau - 0.1, out: VO.urus - 0.3 },
  { text: "URUS PEMBERIAN MAKANAN", at: VO.urus - 0.05, out: VO.rekod - 0.3 },
  { text: "REKOD OPERASI FARM", at: VO.rekod - 0.05, out: T_OUT - 0.05 },
];

/** Camera card overlay: scan cone from the lens + water-parameter icons (no readings). */
const CamFx: React.FC = () => {
  const { t } = useTime();
  const p = tween(t, [T_A + 0.4, T_A + 0.9], [0, 1]);
  const sweep = Math.sin((t - T_A) * 2.2) * 30;
  return (
    <>
      <svg width={A.w} height={A.h} style={{ position: "absolute", inset: 0, opacity: p }}>
        <defs>
          <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={C.cyan} stopOpacity={0.55} />
            <stop offset="100%" stopColor={C.cyan} stopOpacity={0} />
          </linearGradient>
        </defs>
        <path d={`M 475 135 L ${400 + sweep} 330 L ${560 + sweep} 330 Z`} fill="url(#cone)" />
        {[0, 1, 2].map((k) => {
          const ph = ((t - T_A) * 0.7 + k / 3) % 1;
          return <ellipse key={k} cx={480 + sweep} cy={318} rx={20 + ph * 70} ry={5 + ph * 12} fill="none" stroke={C.cyan} strokeWidth={2} opacity={1 - ph} />;
        })}
      </svg>
      {(["thermo", "ph", "oxygen"] as const).map((ic, i) => {
        const q = tween(t, [T_A + 0.6 + i * 0.15, T_A + 0.9 + i * 0.15], [0, 1]);
        return (
          <div
            key={ic}
            style={{
              position: "absolute",
              left: 24,
              top: 96 + i * 76,
              width: 66,
              height: 66,
              borderRadius: 20,
              background: "rgba(0,123,255,0.35)",
              border: "1.5px solid rgba(0,212,239,0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: q,
              transform: `translateX(${(1 - q) * -30}px)`,
            }}
          >
            <Icon name={ic} size={44} color={C.white} accent={C.cyan} />
          </div>
        );
      })}
    </>
  );
};

/** Feeder overlay: pellets spreading from the outlet + schedule icon. */
const FeederFx: React.FC = () => {
  const { t } = useTime();
  const p = tween(t, [T_B + 0.4, T_B + 0.8], [0, 1]);
  return (
    <>
      <svg width={B.w} height={B.h} style={{ position: "absolute", inset: 0, opacity: p }}>
        {new Array(22).fill(0).map((_, i) => {
          const life = ((t - T_B) * 0.9 + random(`fp${i}`)) % 1;
          const dir = (random(`fd${i}`) - 0.5) * 2;
          const x = 190 + dir * life * 170;
          const y = 470 + life * 60 - Math.sin(life * Math.PI) * 50;
          return <circle key={i} cx={x} cy={y} r={5} fill="#C98A4B" stroke="#7A4E25" strokeWidth={1} opacity={1 - life * 0.6} />;
        })}
      </svg>
      <div
        style={{
          position: "absolute",
          right: 20,
          top: 86,
          width: 70,
          height: 70,
          borderRadius: 20,
          background: "rgba(0,123,255,0.35)",
          border: "1.5px solid rgba(0,212,239,0.6)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: p,
        }}
      >
        <Icon name="schedule" size={46} color={C.white} accent={C.cyan} />
      </div>
    </>
  );
};

/** Feeding tray overlay: activity waveform (feeding behaviour), no diagnosis claims. */
const TrayFx: React.FC = () => {
  const { t } = useTime();
  const p = tween(t, [T_C + 0.4, T_C + 0.8], [0, 1]);
  const pts = new Array(40)
    .fill(0)
    .map((_, i) => {
      const x = i * 6;
      const y = 22 + Math.sin(i * 0.7 + t * 6) * 9 * Math.sin(i * 0.17 + t) + Math.sin(i * 1.9 - t * 4) * 4;
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");
  return (
    <div
      style={{
        position: "absolute",
        left: 22,
        bottom: 18,
        padding: "8px 14px",
        borderRadius: 16,
        background: "rgba(7,28,53,0.55)",
        border: "1.5px solid rgba(0,212,239,0.5)",
        display: "flex",
        alignItems: "center",
        gap: 10,
        opacity: p,
      }}
    >
      <Icon name="pulse" size={36} color={C.white} accent={C.cyan} />
      <svg width={240} height={44}>
        <path d={pts} stroke={C.cyan} strokeWidth={3} fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
};

/** Scene 06 — the ecosystem: progressive bento grid of the five original products. */
export const S06Ecosystem: React.FC = () => {
  const { t } = useTime();
  const enter = tween(t, [25.95, 26.45], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [T_OUT, T_OUT + 0.4], [0, 1], EASE_IN_OUT);
  const push = tween(t, [T_HL - 0.2, T_OUT], [1, 1.035], EASE_IN_OUT);
  const easyGlow = tween(t, [VO.mudah - 0.1, VO.mudah + 0.25], [0, 1]) * (1 - tween(t, [VO.mudah + 0.35, VO.mudah + 0.8], [0, 1]));
  const active = t < AREAS[1].at ? 0 : t < AREAS[2].at ? 1 : 2;
  const g = (k: number) => (k === active ? 0.6 : 0) + easyGlow * 0.8;
  return (
    <AbsoluteFill
      style={{
        opacity: enter * (1 - exit),
        background: `radial-gradient(ellipse at 50% 15%, #0E4A8F 0%, ${C.navy2} 40%, ${C.navy} 100%)`,
      }}
    >
      <AbsoluteFill
        style={{
          opacity: 0.12,
          backgroundImage:
            "linear-gradient(rgba(0,212,239,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,239,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          transform: `translateY(${(t * 12) % 60}px)`,
        }}
      />
      <Particles count={30} seed="s6" color={C.cyan} opacity={0.35} speed={20} />

      <div style={{ position: "absolute", top: 222, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
        <Kicker text="EKOSISTEM FISHSPEAK" start={26.0} size={28} />
      </div>
      <div style={{ position: "absolute", top: 280, left: 0, right: 0, height: 90 }}>
        {AREAS.map((a, i) =>
          t >= a.at - 0.01 && t < a.out + 0.4 ? (
            <div key={a.text} style={{ position: "absolute", inset: 0 }}>
              <KineticText text={a.text} start={a.at} stagger={0.07} size={66} letterSpacing={-1.5} accent={[a.text.split(" ")[0]]} exit={a.out} />
            </div>
          ) : null,
        )}
      </div>
      {/* three focus areas progress */}
      <div style={{ position: "absolute", top: 384, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 14 }}>
        {AREAS.map((a, i) => {
          const on = t >= a.at;
          return (
            <div
              key={i}
              style={{
                width: i === active ? 90 : 34,
                height: 10,
                borderRadius: 5,
                background: on ? `linear-gradient(90deg, ${C.blue}, ${C.cyan})` : "rgba(255,255,255,0.25)",
                opacity: tween(t, [26.4, 26.8], [0, 1]),
              }}
            />
          );
        })}
      </div>

      <AbsoluteFill style={{ transform: `scale(${0.88 * push})`, transformOrigin: "50% 440px" }}>
        <Connectors
          links={[
            { d: "M 620 450 V 1550", start: T_B + 0.2, len: 1100 },
            { d: "M 60 790 H 600", start: T_C - 0.05, len: 540 },
            { d: "M 640 1020 H 1020", start: T_D - 0.05, len: 380 },
            { d: "M 60 1130 H 600", start: T_E - 0.05, len: 540 },
          ]}
        />
        <Node x={620} y={605} start={T_B + 0.35} />
        <Node x={330} y={790} start={T_C + 0.2} />
        <Node x={620} y={1020} start={T_D + 0.1} />
        <Node x={330} y={1130} start={T_E + 0.2} />
        <Node x={620} y={1355} start={T_D + 0.3} />

        <ProductCard box={A} start={T_A} img="cam.png" title="Water Quality Camera" imgBox={{ x: 130, y: 66, w: 386, h: 250 }} overlay={<CamFx />} glow={g(0)} />
        <ProductCard box={B} start={T_B} img="feeder.png" title="Auto Feeder" imgBox={{ x: 43, y: 74, w: 294, h: 468 }} overlay={<FeederFx />} glow={g(1)} from="right" />
        <ProductCard box={Cc} start={T_C} img="tray.png" title="Feeding Tray" imgBox={{ x: 150, y: 52, w: 372, h: 221 }} overlay={<TrayFx />} glow={g(1)} from="left" />
        <ProductCard
          box={E}
          start={T_E}
          img="laptop.png"
          title="Dashboard"
          imgBox={{ x: 20, y: 92, w: 500, h: 280 }}
          glow={g(2)}
          from="left"
          imgOverlay={<RegionHighlight rect={{ x: 0.548, y: 0.371, w: 0.311, h: 0.281 }} start={T_HL} />}
        />
        <ProductCard
          box={D}
          start={T_D}
          img="phone.png"
          title="WhatsApp Bot"
          imgBox={{ x: 51, y: 70, w: 278, h: 441 }}
          glow={g(2)}
          from="right"
          imgOverlay={<RegionHighlight rect={{ x: 0.099, y: 0.34, w: 0.815, h: 0.193 }} start={T_HL + 0.25} />}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
