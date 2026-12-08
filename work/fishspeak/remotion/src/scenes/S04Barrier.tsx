import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, random } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { KineticText, Kicker } from "../components/KineticText";
import { Icon, IconName } from "../components/Icons";
import { Particles } from "../components/Particles";

const ITEMS: { icon: IconName; label: string; cx: number; cy: number; rot: number }[] = [
  { icon: "notebook", label: "Buku nota", cx: 250, cy: 820, rot: -18 },
  { icon: "sheet", label: "Spreadsheet", cx: 800, cy: 760, rot: 14 },
  { icon: "calc", label: "Kalkulator", cx: 560, cy: 1060, rot: -8 },
  { icon: "clipboard", label: "Rekod farm", cx: 190, cy: 1300, rot: 12 },
  { icon: "sensor", label: "Peranti", cx: 860, cy: 1240, rot: -20 },
  { icon: "phone", label: "Telefon", cx: 520, cy: 1460, rot: 22 },
];
const SNAP = VO.mula1 - 0.1; // magnetic alignment on "mula"

/** Scene 04 — the technology barrier: chaos snaps into order. */
export const S04Barrier: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [18.4, 18.8], [0, 1], EASE_IN_OUT);
  const order = tween(t, [SNAP, SNAP + 0.7], [0, 1], EASE_IN_OUT);
  const scan = tween(t, [SNAP + 0.35, SNAP + 1.0], [0, 1], (x) => x);
  const bgTop = interpolateColors(order, [0, 1], ["#0B1624", C.navy2]);
  const bgBot = interpolateColors(order, [0, 1], ["#04080F", "#0B4C8C"]);
  return (
    <AbsoluteFill style={{ opacity: enter, background: `linear-gradient(180deg, ${bgTop}, ${bgBot})` }}>
      {/* faint grid that sharpens as things get organised */}
      <AbsoluteFill
        style={{
          opacity: 0.08 + order * 0.14,
          backgroundImage:
            "linear-gradient(rgba(0,212,239,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,239,0.6) 1px, transparent 1px)",
          backgroundSize: "90px 90px",
          transform: `rotate(${(1 - order) * 4}deg) scale(1.1)`,
        }}
      />
      <Particles count={30} seed="s4" color={order > 0.5 ? C.cyan : "#7A8CA3"} opacity={0.35 + order * 0.3} speed={18} />

      {/* uncertainty question marks */}
      {[0, 1, 2, 3, 4].map((i) => {
        const o = (1 - order) * tween(t, [18.8 + i * 0.3, 19.2 + i * 0.3], [0, 0.5]);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 80 + random(`q${i}`) * 900,
              top: 680 + random(`qy${i}`) * 800 + Math.sin(t * 1.3 + i) * 20,
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              fontSize: 90 + random(`qs${i}`) * 80,
              color: "#8FA3BC",
              opacity: o,
              transform: `rotate(${(random(`qr${i}`) - 0.5) * 40}deg)`,
            }}
          >
            ?
          </div>
        );
      })}

      <div style={{ position: "absolute", top: 300, left: 0, right: 0 }}>
        <Kicker text="TEKNOLOGI?" start={VO.teknologi1} size={40} color="#9FB4CC" exit={VO.cuma + 0.3} />
      </div>
      <div style={{ position: "absolute", top: 330, left: 0, right: 0 }}>
        <KineticText
          text={"NAK MULA\nDARI MANA?"}
          start={VO.cuma + 0.55}
          stagger={0.13}
          size={140}
          color={C.white}
          accent={["MANA?", "MANA"]}
          letterSpacing={-5}
          exit={23.55}
        />
      </div>

      {ITEMS.map((it, i) => {
        const p = springAt(frame, 18.6 + i * 0.16, { damping: 13, stiffness: 110 });
        const col = i % 3;
        const row = Math.floor(i / 3);
        const gx = 220 + col * 320;
        const gy = 900 + row * 330;
        const jx = Math.sin(t * 1.7 + i * 2) * 22 * (1 - order);
        const jy = Math.cos(t * 1.3 + i) * 18 * (1 - order);
        const cx = interpolate(order, [0, 1], [it.cx, gx]) + jx;
        const cy = interpolate(order, [0, 1], [it.cy, gy]) + jy;
        const rot = interpolate(order, [0, 1], [it.rot + Math.sin(t + i) * 6, 0]);
        // slight overshoot "magnet" snap
        const snap = springAt(frame, SNAP + 0.45 + i * 0.04, { damping: 9, stiffness: 260 });
        const sc = order >= 1 ? 1 + (1 - snap) * 0.12 : 1;
        const lit = tween(t, [SNAP + 0.35 + (gy - 900) / 1200, SNAP + 0.6 + (gy - 900) / 1200], [0, 1]);
        return (
          <div
            key={it.label}
            style={{
              position: "absolute",
              left: cx - 120,
              top: cy - 120,
              width: 240,
              height: 240,
              transform: `scale(${p * sc}) rotate(${rot}deg)`,
              opacity: p,
              borderRadius: 48,
              background: lit > 0
                ? `linear-gradient(150deg, rgba(0,123,255,${0.18 + lit * 0.5}), rgba(0,212,239,${lit * 0.25}))`
                : "linear-gradient(150deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))",
              border: `2px solid ${lit > 0.5 ? "rgba(0,212,239,0.8)" : "rgba(200,215,235,0.3)"}`,
              boxShadow: lit > 0 ? `0 0 ${40 * lit}px rgba(0,212,239,0.45)` : "0 20px 40px rgba(0,0,0,0.35)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
            }}
          >
            <Icon name={it.icon} size={110} color={lit > 0.5 ? C.white : "#B8C6D8"} accent={lit > 0.5 ? C.cyan : "#8FA3BC"} />
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 800,
                fontSize: 26,
                color: C.white,
                opacity: order,
                whiteSpace: "nowrap",
              }}
            >
              {it.label}
            </div>
          </div>
        );
      })}

      {/* digital scan line converting the grid */}
      {scan > 0 && scan < 1 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 720 + scan * 720,
            height: 6,
            background: `linear-gradient(90deg, transparent, ${C.cyan}, ${C.white}, ${C.cyan}, transparent)`,
            boxShadow: `0 0 40px 10px rgba(0,212,239,0.5)`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
