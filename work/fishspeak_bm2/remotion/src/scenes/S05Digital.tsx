import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { Icon, IconName } from "../components/Icons";
import { KineticText } from "../components/KineticText";
import { Particles } from "../components/Particles";

const LIFE: { icon: IconName; label: string; x: number; y: number }[] = [
  { icon: "phone", label: "Mesej", x: 260, y: 650 },
  { icon: "card", label: "Perbankan", x: 760, y: 730 },
  { icon: "cart", label: "Membeli-belah", x: 280, y: 950 },
  { icon: "map", label: "Navigasi", x: 780, y: 1050 },
  { icon: "video", label: "Hiburan", x: 270, y: 1260 },
  { icon: "home", label: "Rumah Pintar", x: 760, y: 1350 },
];
const HUB = { x: 520, y: 1080 };
const SCAN = VO.tapi2;
const WHY = VO.kenapa - 0.05;

/** Scene 5 — a scan turns the pond digital; everyday life is already connected… why not aquaculture? */
export const S05Digital: React.FC = () => {
  const { frame, t } = useTime();
  const scan = tween(t, [SCAN, SCAN + 0.9], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [28.6, 28.95], [0, 1], EASE_IN_OUT);
  const why = tween(t, [WHY - 0.15, WHY + 0.25], [0, 1], EASE_IN_OUT);
  const settle = tween(t, [VO.pengurusan - 0.1, VO.pengurusan + 0.4], [0, 1], EASE_IN_OUT);
  const hubP = springAt(frame, VO.pengurusan, { damping: 11, stiffness: 150 });
  const pulse = tween(t, [VO.mudah - 0.1, VO.mudah + 0.8], [0, 1]);
  const drift = tween(t, [VO.dalam, WHY], [0, -80], (x) => x);
  const iconsDim = why * (1 - settle * 0.3);
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      {/* scene 4 stays visible below the scan line */}
      <AbsoluteFill style={{ clipPath: `inset(0 0 ${(1 - scan) * 100}% 0)`, background: `radial-gradient(ellipse at 50% 55%, #0E4A8F 0%, ${C.navy2} 45%, ${C.navy} 100%)` }}>
        <AbsoluteFill
          style={{
            opacity: 0.16,
            backgroundImage: "linear-gradient(rgba(0,212,239,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,239,0.6) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            transform: `perspective(900px) rotateX(${50 - scan * 20}deg) translateY(${300 + (t * 30) % 80}px) scale(2.4)`,
          }}
        />
        <Particles count={60} seed="s5" color={C.cyan} opacity={0.5} speed={40} />
      </AbsoluteFill>
      {scan > 0 && scan < 1 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: `${scan * 100}%`, height: 6, marginTop: -3, background: C.white, boxShadow: `0 0 40px 14px rgba(0,212,239,0.7)` }} />
      )}

      {/* everyday digital life, stacked down the screen */}
      <AbsoluteFill style={{ transform: `translateY(${drift}px)`, opacity: 1 - iconsDim * 0.75, filter: `blur(${iconsDim * 4}px)` }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {LIFE.map((n, i) => {
            if (i === LIFE.length - 1) return null;
            const s = VO.dalam + i * 0.24;
            const p = tween(t, [s + 0.1, s + 0.6], [0, 1]);
            const nx = LIFE[i + 1];
            const L = Math.hypot(nx.x - n.x, nx.y - n.y);
            return (
              <g key={i}>
                <line x1={n.x} y1={n.y} x2={nx.x} y2={nx.y} stroke={C.cyan} strokeWidth={2.5} opacity={0.55} strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
                {t > s + 0.6 && <line x1={n.x} y1={n.y} x2={nx.x} y2={nx.y} stroke={C.white} strokeWidth={4} strokeDasharray={`12 ${L}`} strokeDashoffset={-((t * 320 + i * 80) % L)} />}
              </g>
            );
          })}
          {LIFE.map((n, i) => {
            const p = tween(t, [VO.pengurusan, VO.pengurusan + 0.5], [0, 1]);
            const L = Math.hypot(HUB.x - n.x, HUB.y - 80 - n.y);
            return <line key={`h${i}`} x1={n.x} y1={n.y} x2={HUB.x} y2={HUB.y - 80} stroke={C.blue} strokeWidth={3} strokeDasharray={L} strokeDashoffset={L * (1 - p)} opacity={0.9} />;
          })}
        </svg>
        {LIFE.map((n, i) => {
          const s = VO.dalam + i * 0.24;
          const p = springAt(frame, s, { damping: 12, stiffness: 160 });
          if (t < s) return null;
          return (
            <div key={n.label} style={{ position: "absolute", left: n.x - 110, top: n.y - 90 + Math.sin(t * 1.8 + i) * 6, width: 220, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, transform: `scale(${p})` }}>
              <div style={{ width: 150, height: 150, borderRadius: 40, background: "linear-gradient(150deg, rgba(255,255,255,0.18), rgba(255,255,255,0.05))", border: "1.5px solid rgba(160,230,255,0.45)", boxShadow: "0 0 30px rgba(0,212,239,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={n.icon} size={90} color={C.white} accent={C.cyan} />
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 30, color: C.ice, whiteSpace: "nowrap" }}>{n.label}</div>
            </div>
          );
        })}
      </AbsoluteFill>

      <div style={{ position: "absolute", left: 0, right: 0, top: 280, opacity: 1 - why }}>
        <KineticText text={"DUNIA DAH\nDIGITAL."} start={VO.semuanya + 0.6} stagger={0.14} size={116} letterSpacing={-4} accent={["DIGITAL."]} />
      </div>

      {/* full-screen question */}
      <AbsoluteFill style={{ background: `rgba(7,28,53,${why * 0.55 * (1 - settle * 0.5)})` }} />
      {t >= WHY && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 560 - settle * 300, transform: `scale(${1 - settle * 0.42})`, transformOrigin: "50% 0%" }}>
          <KineticText text={"KENAPA\nTIDAK\nAKUAKULTUR?"} start={WHY} stagger={0.16} size={140} letterSpacing={-5} mode="slam" accent={["AKUAKULTUR?"]} lineHeight={1.0} />
        </div>
      )}

      {/* the farm joins the network */}
      {t > VO.pengurusan - 0.05 && (
        <div style={{ position: "absolute", left: HUB.x - 130, top: HUB.y - 210, width: 260, height: 260, borderRadius: 999, transform: `scale(${hubP})`, background: `radial-gradient(circle at 35% 30%, ${C.cyan}, ${C.blue})`, boxShadow: `0 0 ${60 + pulse * 80}px rgba(0,212,239,${0.7 - pulse * 0.3})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="fish" size={160} color={C.white} accent={C.navy} stroke={3.4} />
          {pulse > 0 && pulse < 1 && <div style={{ position: "absolute", inset: -pulse * 160, borderRadius: 999, border: `3px solid ${C.cyan}`, opacity: 1 - pulse }} />}
        </div>
      )}
      {t > VO.pengurusan + 0.3 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1180, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 44, color: C.ice, letterSpacing: 6, opacity: tween(t, [VO.pengurusan + 0.3, VO.pengurusan + 0.7], [0, 1]) }}>
          PENGURUSAN FARM
        </div>
      )}
    </AbsoluteFill>
  );
};
