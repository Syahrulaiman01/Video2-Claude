import React from "react";
import { AbsoluteFill, random } from "remotion";
import { EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { CircleWipe, FlatPond, Pellet, Stamp, V, VFish } from "../components/Vec";

const SURF = 760;
const FISH = new Array(6).fill(0).map((_, i) => ({ x: 200 + i * 135 + random(`hx${i}`) * 40, y: 1080 + random(`hy${i}`) * 260, flip: random(`hf${i}`) > 0.5, c: [V.fish, "#FFC46B", "#FFAA3B"][i % 3] }));

/** Scene 6 — understand feeding behaviour: eager at first, slowing down as they fill up (concept). */
export const S06Habit: React.FC = () => {
  const { frame, t } = useTime();
  const open = tween(t, [25.6, 26.1], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [30.25, 30.55], [0, 1], EASE_IN_OUT);
  // feeding response: rises to the surface, then eases off
  const rush = tween(t, [26.2, 27.0], [0, 1], EASE_IN_OUT) * (1 - tween(t, [28.4, 29.6], [0, 0.85], EASE_IN_OUT));
  const meter = rush;
  const head = springAt(frame, VO.memahami - 0.1, { damping: 12, stiffness: 190 });
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <CircleWipe at={25.6} colors={[V.cyan, V.water]} cx={540} cy={SURF} dur={0.5} />
      <AbsoluteFill style={{ clipPath: `circle(${open * 130}% at 50% 40%)` }}>
        <FlatPond surface={SURF} bed={1620}>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            {new Array(14).fill(0).map((_, i) => {
              const s0 = 26.0 + i * 0.12;
              if (t < s0 || t > 28.6 + i * 0.05) return null;
              const x = 260 + random(`hp${i}`) * 560;
              const y = SURF - 90 + Math.min(110, (t - s0) * 400);
              return <Pellet key={i} x={x} y={y} r={10} />;
            })}
            {FISH.map((f, i) => {
              const y = f.y + (SURF + 90 - f.y) * rush * (0.7 + 0.3 * random(`hr${i}`));
              const x = f.x + Math.sin(t * (1.5 + rush * 3) + i) * (20 + rush * 20);
              return <VFish key={i} x={x} y={y + Math.sin(t * 3 + i) * 8} s={0.62} flip={f.flip} tilt={-rush * 30 * (f.flip ? -1 : 1)} mouth={rush > 0.5 ? Math.max(0, Math.sin(t * 14 + i)) : 0} mood={rush > 0.4 ? "eager" : "calm"} color={f.c} />;
            })}
            {rush > 0.3 && new Array(10).fill(0).map((_, i) => {
              const ph = (t * 1.5 + i * 0.1) % 1;
              return <ellipse key={`s${i}`} cx={250 + i * 64} cy={SURF + 4} rx={16 + ph * 30} ry={5} fill="none" stroke={V.white} strokeWidth={4} opacity={(1 - ph) * rush} />;
            })}
          </svg>
        </FlatPond>
        {/* feeding-response meter (concept) */}
        <div style={{ position: "absolute", left: 90, top: 1240, width: 820, padding: "18px 26px", background: V.white, border: `${V.OUT}px solid ${V.ink}`, borderRadius: 26, boxShadow: `10px 10px 0 ${V.ink}`, opacity: tween(t, [26.4, 26.8], [0, 1]) }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontWeight: 800, fontSize: 26, color: V.ink, marginBottom: 10 }}>
            <span>Respons makan</span>
            <span style={{ color: rush > 0.5 ? V.blue : V.coral }}>{rush > 0.5 ? "AKTIF" : "MULA PERLAHAN"}</span>
          </div>
          <div style={{ height: 30, borderRadius: 15, border: `4px solid ${V.ink}`, background: V.ice, overflow: "hidden" }}>
            <div style={{ width: `${8 + meter * 92}%`, height: "100%", background: `linear-gradient(90deg, ${V.cyan}, ${V.blue})` }} />
          </div>
          <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 20, letterSpacing: 2, color: V.ink, opacity: 0.6, marginTop: 8 }}>ILUSTRASI KONSEP</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 235, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, lineHeight: 1.04, transform: `scale(${0.6 + head * 0.4})`, opacity: Math.min(1, head * 2) }}>
          <div style={{ fontSize: 84, letterSpacing: -3, color: V.ink }}>FAHAMI</div>
          <div style={{ display: "inline-block", fontSize: 80, letterSpacing: -3, color: V.ink, background: V.gold, border: `${V.OUT}px solid ${V.ink}`, borderRadius: 20, padding: "0 22px", boxShadow: `8px 8px 0 ${V.ink}`, marginTop: 6 }}>TABIAT PEMAKANAN</div>
          <div style={{ fontSize: 84, letterSpacing: -3, color: V.ink, marginTop: 6 }}>IKAN</div>
        </div>
        <Stamp text="SANGAT PENTING" at={VO.penting - 0.05} x={680} y={690} size={56} color={V.blue} rot={6} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
