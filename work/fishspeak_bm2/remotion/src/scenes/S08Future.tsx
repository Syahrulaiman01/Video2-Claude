import React from "react";
import { AbsoluteFill, random } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PALETTES, PondScene } from "../components/PondScene";
import { KineticText, Kicker } from "../components/KineticText";
import { Particles } from "../components/Particles";
import { Icon } from "../components/Icons";

const NODES = new Array(14).fill(0).map((_, i) => ({
  x: 90 + random(`n${i}`) * 860,
  y: 900 + random(`ny${i}`) * 480,
}));
const GRID = new Array(30).fill(0).map((_, i) => ({ c: i % 5, r: Math.floor(i / 5), o: random(`g${i}`) }));
const DARK = VO.tapi4 - 0.05;
const SLAM: { w: string; at: number; size: number; accent?: boolean }[] = [
  { w: "URUS", at: VO.mengurusnya - 0.06, size: 220 },
  { w: "DENGAN", at: VO.dengan - 0.06, size: 150 },
  { w: "LEBIH", at: VO.lebih - 0.06, size: 200 },
  { w: "BIJAK.", at: VO.bijak - 0.06, size: 250, accent: true },
];

/** Scene 8 — the farm wakes up with a data network, then URUS DENGAN LEBIH BIJAK. fills the frame. */
export const S08Future: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [35.8, 36.25], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [45.7, 46.05], [0, 1], EASE_IN_OUT);
  const net = tween(t, [VO.sebab2, VO.akuakultur + 0.5], [0, 1]);
  const head1 = 1 - tween(t, [VO.bukan2 - 0.2, VO.bukan2 + 0.1], [0, 1]);
  const head2 = 1 - tween(t, [DARK - 0.1, DARK + 0.3], [0, 1]);
  const grid = tween(t, [VO.berapa - 0.1, DARK], [0, 1], (x) => x);
  const gridOut = tween(t, [DARK, DARK + 0.5], [0, 1], EASE_IN_OUT);
  const dark = tween(t, [DARK, DARK + 1.2], [0, 1], EASE_IN_OUT);
  const energy = tween(t, [DARK, SLAM[0].at], [0, 1], (x) => x * x);
  const zoom = 1.04 + tween(t, [35.8, SLAM[0].at], [0, 0.12], (x) => x) + energy * 0.05;
  const flash = t > VO.bijak - 0.06 && t < VO.bijak + 0.2 ? 1 - (t - VO.bijak + 0.06) / 0.26 : 0;
  const shake = t > VO.bijak - 0.06 && t < VO.bijak + 0.12 ? Math.sin(t * 240) * 8 : 0;
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), background: C.navy, transform: `translateX(${shake}px)` }}>
      <AbsoluteFill style={{ filter: `brightness(${1 - dark * 0.7}) blur(${dark * 6}px)` }}>
        <PondScene palette={PALETTES.dawn} sun={{ x: 760, y: 640, r: 56, kind: "sun" }} zoom={zoom} panY={tween(t, [35.8, 46], [-120, 80], (x) => x)} seed="s8" horizon={820} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: "50% 55%" }}>
          <defs>
            <filter id="s8g"><feGaussianBlur stdDeviation="4" /></filter>
          </defs>
          <g opacity={net * 0.35} stroke={C.cyan} strokeWidth={1.4}>
            {new Array(14).fill(0).map((_, i) => {
              const y = 840 + Math.pow(i / 13, 1.8) * 1080;
              return <line key={`h${i}`} x1={0} y1={y} x2={1080 * net} y2={y} />;
            })}
            {new Array(13).fill(0).map((_, i) => {
              const xb = -700 + i * 205;
              return <line key={`v${i}`} x1={540 + (xb - 540) * 0.12} y1={840} x2={xb} y2={1920} opacity={net} />;
            })}
          </g>
          {NODES.map((n, i) => {
            const m = NODES[(i * 5 + 3) % NODES.length];
            const p = tween(t, [VO.sebab2 + i * 0.1, VO.sebab2 + i * 0.1 + 0.6], [0, 1]);
            const L = Math.hypot(m.x - n.x, m.y - n.y);
            return (
              <g key={i}>
                <line x1={n.x} y1={n.y} x2={m.x} y2={m.y} stroke={C.cyan} strokeWidth={2} strokeDasharray={L} strokeDashoffset={L * (1 - p)} opacity={0.7} />
                {p >= 1 && <line x1={n.x} y1={n.y} x2={m.x} y2={m.y} stroke={C.white} strokeWidth={4} strokeDasharray={`12 ${L}`} strokeDashoffset={-((t * (220 + energy * 600) + i * 50) % L)} />}
                <circle cx={n.x} cy={n.y} r={8 * p} fill={C.white} stroke={C.cyan} strokeWidth={3} />
                <circle cx={n.x} cy={n.y} r={(10 + ((t * 0.8 + i * 0.13) % 1) * 30) * p} fill="none" stroke={C.cyan} strokeWidth={2} opacity={(1 - ((t * 0.8 + i * 0.13) % 1)) * p} filter="url(#s8g)" />
              </g>
            );
          })}
        </svg>
        <Particles count={50 + Math.round(energy * 40)} seed="s8" color={C.cyan} opacity={0.5} speed={30 + energy * 120} />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,28,53,0.7) 0%, rgba(7,28,53,0) 40%)" }} />
      </AbsoluteFill>

      {/* "how much you produce": fish multiplying (illustrative, no numbers) */}
      {grid > 0 && (
        <AbsoluteFill style={{ opacity: 1 - gridOut, filter: `blur(${gridOut * 10}px)`, transform: `scale(${1 + gridOut * 0.15})` }}>
          {GRID.map((g, i) => {
            const show = grid * GRID.length * 1.1 - i;
            if (show <= 0) return null;
            const p = Math.min(1, show);
            return (
              <div key={i} style={{ position: "absolute", left: 110 + g.c * 170, top: 700 + g.r * 115 + Math.sin(t * 2 + g.o * 6) * 5, width: 150, height: 100, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${p})`, opacity: 0.85 }}>
                <Icon name="fish" size={100} color={C.white} accent={C.cyan} />
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      <div style={{ position: "absolute", left: 0, right: 0, top: 290, opacity: head1 }}>
        <Kicker text="MASA DEPAN" start={VO.masa - 0.15} size={50} color={C.ice} />
        <div style={{ height: 14 }} />
        <KineticText text="AKUAKULTUR" start={VO.akuakultur - 0.05} size={150} letterSpacing={-5} accent={["AKUAKULTUR"]} accentFill={`linear-gradient(100deg, ${C.white} 30%, ${C.cyan})`} />
      </div>
      {t >= VO.bukan2 - 0.1 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 290, opacity: head2 }}>
          <KineticText text={"BUKAN SEKADAR\nHASIL."} start={VO.bukan2 - 0.05} stagger={0.14} size={118} letterSpacing={-4} accent={["HASIL."]} />
        </div>
      )}

      {/* the climax, word by word */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 430, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, lineHeight: 0.98 }}>
        {SLAM.map((s) => {
          if (t < s.at) return <div key={s.w} style={{ height: s.size * 0.98 }} />;
          const p = springAt(frame, s.at, { damping: 11, stiffness: 220 });
          return (
            <div
              key={s.w}
              style={{
                fontSize: s.size,
                letterSpacing: -s.size * 0.04,
                color: C.white,
                transform: `scale(${1.5 - p * 0.5})`,
                opacity: Math.min(1, p * 2),
                filter: `blur(${(1 - Math.min(1, p)) * 10}px)`,
                ...(s.accent ? { backgroundImage: `linear-gradient(100deg, ${C.cyan}, ${C.blue})`, WebkitBackgroundClip: "text", color: "transparent", filter: `drop-shadow(0 0 36px rgba(0,212,239,0.6))` } : {}),
              }}
            >
              {s.w}
            </div>
          );
        })}
        <div style={{ marginTop: 26, width: tween(t, [VO.bijak + 0.1, VO.bijak + 0.6], [0, 760]), height: 6, borderRadius: 3, background: `linear-gradient(90deg, transparent, ${C.cyan}, transparent)`, boxShadow: `0 0 30px ${C.cyan}` }} />
      </div>
      <AbsoluteFill style={{ background: C.white, opacity: flash * 0.55 }} />
    </AbsoluteFill>
  );
};
