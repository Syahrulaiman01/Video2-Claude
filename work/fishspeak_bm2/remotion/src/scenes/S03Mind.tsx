import React from "react";
import { AbsoluteFill, Img, random, staticFile } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PortraitDinner } from "../components/Illustrations";
import { Icon } from "../components/Icons";
import { PALETTES, PondScene } from "../components/PondScene";
import { KineticText } from "../components/KineticText";

const HEAD = { x: 780, y: 1090 }; // the farmer's head at the table
type Box = { x: number; y: number; w: number; h: number };
const FULL: Box = { x: 0, y: 0, w: 1080, h: 1920 };
const lerpBox = (a: Box, b: Box, p: number): Box => ({ x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, w: a.w + (b.w - a.w) * p, h: a.h + (b.h - a.h) * p });

/** Full-frame (1080×1920) content of each worry card. Key visuals sit around y 700–1250 so they read when the card is small. */
const FeedFull: React.FC<{ s: number }> = ({ s }) => {
  const { t } = useTime();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B2A4D 0%, #0A4E7E 52%, #0A86B8 53%, #064A73 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {new Array(40).fill(0).map((_, i) => {
          const life = ((t - s) * 0.7 + random(`qf${i}`)) % 1;
          const x0 = 540 + (random(`qx${i}`) - 0.5) * 120;
          const x = x0 + life * (random(`qd${i}`) - 0.5) * 520;
          const y = 940 + life * life * 120;
          return y < 1018 ? <circle key={i} cx={x} cy={y} r={9} fill="#C98A4B" stroke="#7A4E25" strokeWidth={2} /> : null;
        })}
        {new Array(14).fill(0).map((_, i) => {
          const ph = ((t - s) * 0.9 + random(`qr${i}`)) % 1;
          const x = 240 + random(`qrx${i}`) * 600;
          return <ellipse key={`r${i}`} cx={x} cy={1030} rx={10 + ph * 70} ry={3 + ph * 12} fill="none" stroke="#FFFFFF" strokeWidth={2} opacity={(1 - ph) * 0.7} />;
        })}
        {new Array(7).fill(0).map((_, k) => {
          const x = 140 + k * 130 + Math.sin(t * 2.4 + k) * 30;
          const y = 1120 + (k % 3) * 70 + Math.cos(t * 1.8 + k) * 14;
          return <path key={`f${k}`} d={`M ${x} ${y} q 30 -26 60 0 q -30 26 -60 0 m 60 0 l 22 -16 l 0 32 z`} fill="#7FD8E6" opacity={0.75} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: 540 - 190, top: 560, width: 380, height: 400, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.5))", transform: `translateY(${Math.sin(t * 1.5) * 6}px)` }}>
        <Img src={staticFile("feeder.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
    </AbsoluteFill>
  );
};

const WaterFull: React.FC<{ s: number }> = ({ s }) => {
  const { t } = useTime();
  const ph = ((t - s) * 0.6) % 1;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, #0E7DB0 0%, #0A4E7E 45%, #071C35 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[0, 0.25, 0.5, 0.75].map((o, k) => {
          const q = (ph + o) % 1;
          return <ellipse key={k} cx={540} cy={1180} rx={40 + q * 520} ry={12 + q * 140} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={(1 - q) * 0.7} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: 540 - 250, top: 600, width: 500, height: 360, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.5))", transform: `translateY(${Math.sin(t * 1.3) * 6}px)` }}>
        <Img src={staticFile("cam.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
      {(["thermo", "ph", "oxygen"] as const).map((n, i) => (
        <div key={n} style={{ position: "absolute", left: 170 + i * 280, top: 1000 + Math.sin(t * 2 + i) * 8, width: 180, height: 180, borderRadius: 40, background: "rgba(255,255,255,0.1)", border: "1.5px solid rgba(160,230,255,0.45)", display: "flex", alignItems: "center", justifyContent: "center", opacity: tween(t, [s + 0.3 + i * 0.12, s + 0.6 + i * 0.12], [0, 1]) }}>
          <Icon name={n} size={110} color={C.white} accent={C.cyan} />
        </div>
      ))}
    </AbsoluteFill>
  );
};

const FarmFull: React.FC<{ s: number }> = ({ s }) => {
  const { t } = useTime();
  const sweep = ((t - s) * 0.5) % 1;
  return (
    <AbsoluteFill>
      <PondScene palette={PALETTES.night} sun={{ x: 880, y: 760, r: 40, kind: "moon" }} stars={1} seed="q3" horizon={860} zoom={1.06} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="q3sweep" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor={C.cyan} stopOpacity={0.35} />
            <stop offset="100%" stopColor={C.cyan} stopOpacity={0} />
          </radialGradient>
        </defs>
        {[0, 0.33, 0.66].map((o, k) => {
          const q = (sweep + o) % 1;
          return <ellipse key={k} cx={540} cy={1120} rx={30 + q * 560} ry={10 + q * 200} fill="none" stroke={C.cyan} strokeWidth={3} opacity={(1 - q) * 0.8} />;
        })}
        {[[260, 1000], [760, 990], [400, 1240], [860, 1280], [560, 1120]].map(([x, y], i) => (
          <g key={i} opacity={tween(t, [s + 0.2 + i * 0.1, s + 0.5 + i * 0.1], [0, 1])}>
            <line x1={540} y1={1120} x2={x} y2={y} stroke={C.cyan} strokeWidth={2} opacity={0.6} />
            <circle cx={x} cy={y} r={10} fill={C.white} stroke={C.cyan} strokeWidth={4} />
            <circle cx={x} cy={y} r={14 + ((t * 0.9 + i * 0.2) % 1) * 30} fill="none" stroke={C.cyan} strokeWidth={2} opacity={1 - ((t * 0.9 + i * 0.2) % 1)} />
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

const QS = [
  { label: "IKAN DAH\nMAKAN?", chip: "IKAN DAH MAKAN?", at: VO.ikan2 - 0.1, Comp: FeedFull },
  { label: "AIR KOLAM\nOKEY?", chip: "AIR KOLAM OKEY?", at: VO.air - 0.1, Comp: WaterFull },
  { label: "FARM ADA\nMASALAH?", chip: "FARM ADA MASALAH?", at: VO.ada - 0.1, Comp: FarmFull },
];
const CARDS_IN = VO.tiba + 0.1;

/** Scene 3 — family dinner; the mind goes back to the farm. Three stacked cards, each expanding to full screen on its question. */
export const S03Mind: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [9.9, 10.3], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [18.6, 18.95], [0, 1], EASE_IN_OUT);
  const push = tween(t, [9.9, 13], [1, 1.16], EASE_IN_OUT);
  const dim = tween(t, [CARDS_IN - 0.2, CARDS_IN + 0.3], [0, 1], EASE_IN_OUT);
  const exps = QS.map((q) => tween(t, [q.at - 0.05, q.at + 0.4], [0, 1], EASE_IN_OUT));
  // stacked slots, then once a card is open the rest tuck into a small row near the bottom
  const slot = (i: number): Box => {
    const stacked: Box = { x: 110, y: 400 + i * 330, w: 860, h: 290 };
    if (i === 0) return stacked;
    const mini: Box = { x: i === 1 ? 110 : 530, y: 1160, w: 400, h: 210 };
    return lerpBox(stacked, mini, exps[0]);
  };
  return (
    <AbsoluteFill style={{ opacity: enter, background: "#1C0F08", transform: `translateY(${-exit * 200}px)` }}>
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: `${HEAD.x}px ${HEAD.y}px`, filter: `brightness(${1 - dim * 0.55}) blur(${dim * 4}px)` }}>
        <PortraitDinner />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(10,5,2,0.6) 100%)" }} />
      {/* drifting thoughts */}
      {new Array(6).fill(0).map((_, i) => {
        const s0 = VO.tiba + i * 0.12;
        if (t < s0) return null;
        const life = (t - s0) / 1.6;
        return (
          <div key={i} style={{ position: "absolute", left: HEAD.x - 60 + (i - 2.5) * 46 + Math.sin(t * 1.4 + i) * 20, top: HEAD.y - 260 - life * 360, opacity: Math.max(0, 1 - life), fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 80 + (i % 3) * 24, color: "rgba(255,225,190,0.9)", transform: `rotate(${(i - 2.5) * 8}deg)` }}>
            ?
          </div>
        );
      })}
      {/* worry cards */}
      {QS.map((q, i) => {
        const at = CARDS_IN + i * 0.12;
        if (t < at) return null;
        const p = springAt(frame, at, { damping: 15, stiffness: 150 });
        const e = exps[i];
        const b = lerpBox(slot(i), FULL, e);
        const scale = Math.max(b.w / 1080, b.h / 1920);
        const radius = 36 * (1 - e);
        return (
          <div key={q.chip} style={{ position: "absolute", left: b.x, top: b.y + (1 - p) * 140, width: b.w, height: b.h, borderRadius: radius, overflow: "hidden", opacity: Math.min(1, p * 1.5), border: e < 1 ? `2px solid rgba(0,212,239,${0.4 + 0.4 * (1 - e)})` : "none", boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
            <div style={{ position: "absolute", left: (b.w - 1080 * scale) / 2, top: (b.h - 1920 * scale) / 2, width: 1080, height: 1920, transform: `scale(${scale})`, transformOrigin: "0 0" }}>
              <q.Comp s={q.at} />
              <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,28,53,0.8) 0%, rgba(7,28,53,0.2) 28%, transparent 40%)", opacity: e }} />
              {e > 0.6 && (
                <div style={{ position: "absolute", left: 0, right: 0, top: 290 }}>
                  <KineticText text={q.label} start={q.at + 0.2} stagger={0.1} size={136} letterSpacing={-5} accent={[q.label.split("\n")[1]]} />
                </div>
              )}
            </div>
            <div style={{ position: "absolute", left: 26, top: 22, opacity: 1 - e * 2, fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: b.w > 600 ? 44 : 28, color: C.white, padding: "8px 20px", borderRadius: 999, background: "rgba(7,28,53,0.72)", border: "1.5px solid rgba(0,212,239,0.6)", whiteSpace: "nowrap" }}>
              {q.chip}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
