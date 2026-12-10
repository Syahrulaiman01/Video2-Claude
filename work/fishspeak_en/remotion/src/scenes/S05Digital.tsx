import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { Icon, IconName } from "../components/Icons";
import { KineticText, Kicker } from "../components/KineticText";
import { Particles } from "../components/Particles";

const LIFE: { icon: IconName; label: string; x: number; y: number }[] = [
  { icon: "phone", label: "Messaging", x: 360, y: 300 },
  { icon: "card", label: "Banking", x: 720, y: 190 },
  { icon: "cart", label: "Shopping", x: 1200, y: 190 },
  { icon: "map", label: "Navigation", x: 1560, y: 300 },
  { icon: "video", label: "Entertainment", x: 1580, y: 760 },
  { icon: "home", label: "Smart home", x: 340, y: 760 },
];
const HUB = { x: 960, y: 820 };
const SCAN = VO.butw;

/** Scene 5 — a scan turns the pond digital; everyday life is already connected… why not the farm? */
export const S05Digital: React.FC = () => {
  const { frame, t } = useTime();
  const scan = tween(t, [SCAN, SCAN + 0.9], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [25.35, 25.75], [0, 1], EASE_IN_OUT);
  const why = VO.why - 0.05;
  const shrink = tween(t, [why - 0.2, why + 0.4], [0, 1], EASE_IN_OUT);
  const hubP = springAt(frame, VO.managing - 0.1, { damping: 11, stiffness: 150 });
  const pulse = tween(t, [VO.easier - 0.1, VO.easier + 0.8], [0, 1]);
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      {/* scene 4 (the pond) stays visible to the right of the scan line */}
      <AbsoluteFill style={{ clipPath: `inset(0 ${(1 - scan) * 100}% 0 0)`, background: `radial-gradient(ellipse at 50% 60%, #0E4A8F 0%, ${C.navy2} 45%, ${C.navy} 100%)` }}>
        <AbsoluteFill
          style={{
            opacity: 0.16,
            backgroundImage: "linear-gradient(rgba(0,212,239,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,239,0.6) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            transform: `perspective(900px) rotateX(${50 - scan * 20}deg) translateY(${200 + (t * 30) % 80}px) scale(2)`,
          }}
        />
        <Particles count={60} seed="s5" color={C.cyan} opacity={0.5} speed={40} />
      </AbsoluteFill>
      {scan > 0 && scan < 1 && (
        <div style={{ position: "absolute", top: 0, bottom: 0, left: `${scan * 100}%`, width: 6, marginLeft: -3, background: C.white, boxShadow: `0 0 40px 14px rgba(0,212,239,0.7)` }} />
      )}

      {/* everyday digital life network */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {LIFE.map((n, i) => {
          const s = VO.world + i * 0.2;
          const p = tween(t, [s + 0.1, s + 0.6], [0, 1]);
          const nx = LIFE[(i + 1) % LIFE.length];
          const L = Math.hypot(nx.x - n.x, nx.y - n.y);
          return (
            <g key={i} opacity={1 - shrink * 0.5}>
              <line x1={n.x} y1={n.y} x2={nx.x} y2={nx.y} stroke={C.cyan} strokeWidth={2} opacity={0.5} strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
              {t > s + 0.6 && <line x1={n.x} y1={n.y} x2={nx.x} y2={nx.y} stroke={C.white} strokeWidth={4} strokeDasharray={`10 ${L}`} strokeDashoffset={-((t * 300 + i * 80) % L)} />}
            </g>
          );
        })}
        {LIFE.map((n, i) => {
          const p = tween(t, [VO.managing, VO.managing + 0.5], [0, 1]);
          const L = Math.hypot(HUB.x - n.x, HUB.y - n.y);
          return <line key={`h${i}`} x1={n.x} y1={n.y} x2={HUB.x} y2={HUB.y} stroke={C.blue} strokeWidth={3} strokeDasharray={L} strokeDashoffset={L * (1 - p)} opacity={0.9} />;
        })}
      </svg>
      {LIFE.map((n, i) => {
        const s = VO.world + i * 0.2;
        const p = springAt(frame, s, { damping: 12, stiffness: 160 });
        if (t < s) return null;
        return (
          <div key={n.label} style={{ position: "absolute", left: n.x - 80, top: n.y - 80 + Math.sin(t * 1.8 + i) * 6, width: 160, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, transform: `scale(${p * (1 - shrink * 0.15)})`, opacity: 1 - shrink * 0.35 }}>
            <div style={{ width: 130, height: 130, borderRadius: 36, background: "linear-gradient(150deg, rgba(255,255,255,0.18), rgba(255,255,255,0.05))", border: "1.5px solid rgba(160,230,255,0.45)", boxShadow: "0 0 30px rgba(0,212,239,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name={n.icon} size={76} color={C.white} accent={C.cyan} />
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 24, color: C.ice, whiteSpace: "nowrap" }}>{n.label}</div>
          </div>
        );
      })}

      {/* the farm joins in */}
      {t > VO.managing - 0.1 && (
        <div style={{ position: "absolute", left: HUB.x - 110, top: HUB.y - 110, width: 220, height: 220, borderRadius: 999, transform: `scale(${hubP})`, background: `radial-gradient(circle at 35% 30%, ${C.cyan}, ${C.blue})`, boxShadow: `0 0 ${60 + pulse * 80}px rgba(0,212,239,${0.7 - pulse * 0.3})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="fish" size={130} color={C.white} accent={C.navy} stroke={3.4} />
          {pulse > 0 && pulse < 1 && <div style={{ position: "absolute", inset: -pulse * 120, borderRadius: 999, border: `3px solid ${C.cyan}`, opacity: 1 - pulse }} />}
        </div>
      )}

      <div style={{ position: "absolute", left: 0, right: 0, top: 455 }}>
        <Kicker text="EVERYTHING'S GONE DIGITAL" start={VO.everything2} size={34} exit={why - 0.3} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 420 }}>
        <KineticText text="WHY NOT AQUACULTURE?" start={why} stagger={0.12} size={124} accent={["AQUACULTURE?"]} letterSpacing={-4} />
      </div>
    </AbsoluteFill>
  );
};
