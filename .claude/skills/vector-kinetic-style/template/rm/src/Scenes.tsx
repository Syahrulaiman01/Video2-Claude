// "Ujian Tanda Kasih Allah" — flat-vector kinetic scenes with one glowing faceless protagonist.
import React from "react";
import { AbsoluteFill } from "remotion";
import { lin, rand } from "./brand";
import { Dust, ease, inout, mix, Ridge } from "./kit";
import { Figure, P, Pose, lerpPose, walk } from "./fig";
import { Bench, Boulder, Car, City, Cloud, Crescent, Cutaway, FlowerBed, Glow, Grad, Ground, I, Island, Lamp, Mansion, Orb, Pine, Rain, River, Shack, Spot, Stars, Stone, Tree } from "./env";
import TJ from "./timing.json";
export const T = TJ as unknown as Record<string, number>;
type SP = { t: number };

// camera with origin at a world point: the world point (cx, cy) lands at screen (sx, sy), scaled by s
const Cam: React.FC<{ s: number; cx: number; cy: number; sx?: number; sy?: number; children: React.ReactNode }> = ({ s, cx, cy, sx = 540, sy, children }) => (
  <AbsoluteFill style={{ transform: `translate(${sx - cx * s}px, ${(sy ?? cy + 90) - cy * s}px) scale(${s})`, transformOrigin: "0 0" }}>{children}</AbsoluteFill>
);
// keyframed value
const kf = (t: number, keys: [number, number][], e = inout) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) if (t <= keys[i + 1][0]) return lin(t, keys[i][0], keys[i + 1][0], keys[i][1], keys[i + 1][1], e);
  return keys[keys.length - 1][1];
};
const poseAt = (t: number, keys: [number, Pose][], d = 0.45): Pose => {
  let p = keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t >= keys[i][0]) p = lerpPose(keys[i - 1][1], keys[i][1], lin(t, keys[i][0], keys[i][0] + d, 0, 1, inout)); else break;
  return p;
};
const breathe = (p: Pose, t: number, a = 1): Pose => ({ ...p, tor: p.tor + Math.sin(t * 1.6) * 1.2 * a, head: (p.head ?? 0) + Math.sin(t * 1.1) * 1.5 * a });
const flash = (t: number, at: number) => Math.max(0, 1 - Math.abs(t - at) / 0.09) * 0.85 + Math.max(0, 1 - Math.abs(t - at - 0.18) / 0.07) * 0.5;
const Bolt: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => o > 0.02 ? (
  <svg width={200} height={520} viewBox="0 0 200 520" style={{ position: "absolute", left: x, top: y, opacity: o, filter: "drop-shadow(0 0 16px #cfe3ff)" }}>
    <path d="M110 0 L70 180 L120 190 L60 360 L105 365 L40 520 L150 300 L100 295 L160 140 L110 132Z" fill="#f2f7ff" />
  </svg>
) : null;
const Person: React.FC<{ x: number; y: number; h: number; pose: Pose; flip?: boolean; c?: string }> = ({ x, y, h, pose, flip, c = "#3b4876" }) => (
  <Figure x={x} y={y} h={h} pose={pose} flip={flip} color={c} glow={0} />
);

// ============ S1: others walk easy, our figure walks under its own rain cloud ============
export const S1: React.FC<SP> = ({ t }) => {
  const sky = "#1d2547", wx = -t * 70, heavy = lin(t, 4.3, 5.2, 0, 1), s = kf(t, [[0, 1.0], [6.6, 1.12]]);
  const fl = flash(t, 5.3) + flash(t, 5.95) * 0.7;
  return (
    <AbsoluteFill style={{ background: sky }}>
      <Cam s={s} cx={540} cy={1180} sy={1180}>
        <Grad stops={[[sky, 0], ["#3a3f7a", 40], ["#c8789a", 62], ["#f6b27a", 72]]} />
        <Stars t={t} n={40} h={700} o={0.6} />
        <AbsoluteFill style={{ transform: `translateX(${(wx * 0.15) % 400}px)` }}><City base={1330} color="#2a2f5c" win="#ffd98a" seed={3} scale={0.8} lit={0.3} /></AbsoluteFill>
        <AbsoluteFill style={{ transform: `translateX(${(wx * 0.35) % 600}px)`, width: 2400 }}><City base={1350} color="#1c2046" win="#ffcf7a" seed={8} scale={1.1} lit={0.35} /></AbsoluteFill>
        <Ground y={1340} color="#141833" top="#2c3160" />
        {Array.from({ length: 8 }).map((_, i) => { const x = ((i * 330 + wx * 1.0) % 2640 + 2640) % 2640 - 300; return <Lamp key={i} x={x} y={1350} h={380} t={t + i} />; })}
        {/* people with an easy stride: dim, passing by */}
        {[0, 1, 2].map((i) => { const x = ((i * 430 + t * (150 + i * 30) - 200) % 1500) - 200; return <Person key={i} x={x} y={1352} h={230 + i * 12} pose={walk(t * 6 + i * 2)} />; })}
        {/* our figure: slower, heavier as the rain grows */}
        <Figure x={540} y={1352} h={260} pose={lerpPose(walk(t * 5.2), lerpPose(walk(t * 3.4, 0.6), P.sad, 0.35), heavy)} />
        <Rain t={t} n={40 + Math.round(heavy * 50)} x={420 - heavy * 90} y={900} w={250 + heavy * 180} h={460} o={0.85} slant={6} />
        <Cloud x={400 - heavy * 110} y={820 - heavy * 30} w={280 + heavy * 220} color={mix("#5d6690", "#3a405f", heavy)} />
        <Bolt x={500} y={900} o={fl} />
      </Cam>
      <AbsoluteFill style={{ background: "#dfe8ff", opacity: Math.min(0.999, fl * 0.35), mixBlendMode: "screen" }} />
    </AbsoluteFill>
  );
};

// ============ S2: prays, problems keep coming, then the lonely window in a dark tower ============
const Problem: React.FC<{ t: number; at: number; x: number; y: number; kind: number }> = ({ t, at, x, y, kind }) => {
  if (t < at) return null;
  const k = lin(t, at, at + 0.5, 0, 1, (v) => 1 - Math.pow(1 - v, 3)), bounce = Math.abs(Math.sin(lin(t, at + 0.5, at + 1.1, 0, Math.PI))) * 18 * (1 - lin(t, at + 0.5, at + 1.1, 0, 1));
  const yy = y - (1 - k) * 900 - bounce, rot = (1 - k) * 40 * (kind % 2 ? 1 : -1) + Math.sin(t * 2 + kind) * 3;
  const c = ["#ff6b6b", "#ffb347", "#7fb7ff", "#ff8fb1"][kind % 4];
  return (
    <div style={{ position: "absolute", left: x - 60, top: yy - 60, width: 120, height: 120, transform: `rotate(${rot}deg)`, borderRadius: 26, background: "#1e2540", border: `4px solid ${c}`, boxShadow: `0 0 26px ${c}66`, color: c, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={74} height={74} viewBox="-50 -50 100 100">{[I.wallet, I.health, I.family, <g key="x" fill="none" stroke="currentColor" strokeWidth={10} strokeLinecap="round"><path d="M0 -30 L0 10" /><circle cx={0} cy={30} r={5} fill="currentColor" /></g>][kind % 4]}</svg>
    </div>
  );
};
export const S2: React.FC<SP> = ({ t }) => {
  const a = T.s2, pull = lin(t, 11.6, 13.6, 0, 1, inout), s = 1 - 0.56 * pull, dark = lin(t, 9.8, 11.4, 0, 1);
  const pose = poseAt(t, [[0, P.kneelDua], [11.5, { ...P.kneelDua, a1: 10, a2: 20, b1: 14, b2: 26, tor: 16, head: 26 }]], 0.9);
  const tw = Array.from({ length: 70 });
  return (
    <AbsoluteFill style={{ background: "#0d1124" }}>
      <Cam s={s} cx={540} cy={1100} sy={1100 - pull * 60}>
        {/* tower around the room */}
        <div style={{ position: "absolute", left: -1400, top: -900, width: 3880, height: 4200, background: "#161b33" }} />
        {tw.map((_, i) => {
          const c = i % 10, r = Math.floor(i / 10), x = -1300 + c * 380, y = -700 + r * 560;
          if (x > 40 && x < 1040 && y > 520 && y < 1640) return null;
          return <div key={i} style={{ position: "absolute", left: x, top: y, width: 230, height: 300, background: rand(i) > 0.75 ? "#3a3550" : "#0f1328", border: "10px solid #20264a" }} />;
        })}
        <Rain t={t} n={160} x={-1400} y={-900} w={3880} h={4200} o={pull} />
        {/* the room */}
        <div style={{ position: "absolute", left: 90, top: 620, width: 900, height: 960, overflow: "hidden", background: mix("#3a4272", "#262b4d", dark), border: "18px solid #20264a" }}>
          <div style={{ position: "absolute", left: 70, top: 110, width: 300, height: 380, background: "#0e1430", border: "12px solid #59608a" }}>
            <Rain t={t} n={30} x={0} y={0} w={300} h={380} o={0.9} />
            <Crescent x={210} y={90} r={34} sky="#0e1430" />
          </div>
          <div style={{ position: "absolute", left: 600, top: 160, width: 200, height: 260, background: "#2d3358", borderRadius: 8 }}><div style={{ margin: 22, height: 216, background: "#4a5288", borderRadius: 4 }} /></div>
          <Glow x={700} y={600} r={380} o={1 - dark * 0.7} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 820, height: 140, background: mix("#2a2f55", "#1b1f3b", dark) }} />
          {/* prayer mat */}
          <div style={{ position: "absolute", left: 330, top: 800, width: 330, height: 40, borderRadius: 6, background: "#1f7a5a", border: "4px solid #d4af37", transform: "perspective(400px) rotateX(55deg)" }} />
          <Figure x={460} y={826} h={300} pose={breathe(pose, t, 0.6)} glow={1 - dark * 0.35} />
          {/* problems arrive */}
          <Problem t={t} at={9.85} x={190} y={760} kind={0} />
          <Problem t={t} at={10.35} x={780} y={770} kind={1} />
          <Problem t={t} at={10.75} x={300} y={620} kind={3} />
          <Problem t={t} at={11.15} x={660} y={640} kind={2} />
          <AbsoluteFill style={{ background: "radial-gradient(60% 50% at 50% 70%, rgba(0,0,0,0) 30%, rgba(5,8,20,0.7) 100%)", opacity: dark }} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S3: hadith — a warm spotlight finds the figure on a rainy bench; flowers bloom ============
export const S3: React.FC<SP> = ({ t }) => {
  const lit = lin(t, 16.6, 18.0, 0, 1, ease), rain = 1 - lin(t, 17.2, 19.2, 0, 1), s = kf(t, [[13.0, 1.18], [16.6, 1.06], [21.8, 1.0]]);
  const pose = poseAt(t, [[0, P.sitSad], [17.4, P.sit], [19.6, { ...P.sit, head: -12, tor: 0 }]], 1.0);
  return (
    <AbsoluteFill style={{ background: "#0e1530" }}>
      <Cam s={s} cx={540} cy={1250}>
        <Grad stops={[["#0b1230", 0], ["#1c2a55", 45], [mix("#2a3a66", "#6a5a7a", lit), 70]]} />
        <Stars t={t} n={50} h={900} o={0.4 + 0.5 * lit} />
        <City base={1250} color="#18204a" win="#ffd98a" seed={12} scale={0.75} lit={0.35} />
        <Ground y={1240} color="#16301f" top="#2f6b3d" />
        <div style={{ position: "absolute", left: -100, width: 1280, top: 1440, height: 40, background: "#3a4060" }} />
        <Tree x={130} y={1270} s={1.6} c1="#1f5a3a" c2="#2b7a4a" sway={Math.sin(t) * 2} />
        <Tree x={960} y={1270} s={1.4} c1="#1f5a3a" c2="#2b7a4a" sway={Math.sin(t + 1) * 2} />
        <Lamp x={830} y={1290} h={420} on={0.6} t={t} />
        <Spot x={540} y0={-200} y1={1330} w0={140} w1={560} o={lit} />
        <FlowerBed t={t} at={19.4} x0={250} x1={830} y={1290} n={46} seed={3} dur={1.5} />
        <Bench x={540} y={1340} s={1.2} />
        <Figure x={540} y={1300} h={280} pose={breathe(pose, t)} glow={0.7 + 0.5 * lit} />
        <Rain t={t} n={150} o={rain} />
        <Dust t={t} amount={lit * 0.8} n={40} rise={22} />
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S4: a tower cross-section — every room holds a different test; then the facade hides them ============
const ROOM_BG = ["#2f3a66", "#35325e", "#2b4660"];
const Room: React.FC<{ t: number; i: number; w: number; h: number }> = ({ t, i, w, h }) => {
  const gy = h - 26, fh = 140;
  const base = <><div style={{ position: "absolute", inset: 0, background: ROOM_BG[i % 3] }} /><div style={{ position: "absolute", left: 0, right: 0, top: gy, bottom: 0, background: "#1d2240" }} /></>;
  if (i === 3) { // money: table, bills, empty wallet, head in hands
    return <>{base}<Glow x={w * 0.5} y={gy - 120} r={160} o={0.6} />
      <div style={{ position: "absolute", left: w * 0.5, top: gy - 70, width: 130, height: 10, background: "#7a4a2e" }} /><div style={{ position: "absolute", left: w * 0.5 + 58, top: gy - 62, width: 10, height: 62, background: "#5a3a22" }} />
      {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: w * 0.5 + 10 + k * 30, top: gy - 84 - k * 3, width: 34, height: 24, background: "#f1f1f1", transform: `rotate(${(k - 1) * 12}deg)`, border: "2px solid #ff6b6b" }} />)}
      <div style={{ position: "absolute", left: w * 0.36 - 30, top: gy - 34, width: 60, height: 10, background: "#5d4a7a" }} /><div style={{ position: "absolute", left: w * 0.36 - 4, top: gy - 26, width: 8, height: 26, background: "#5d4a7a" }} />
      <Figure x={w * 0.36} y={gy} h={fh} pose={breathe(P.cry, t)} /></>;
  }
  if (i === 4) { // health: bed and drip
    return <>{base}<Glow x={w * 0.5} y={gy - 90} r={150} o={0.5} color="180,220,255" />
      <div style={{ position: "absolute", left: w * 0.2, top: gy - 46, width: w * 0.62, height: 22, background: "#e8eef8", borderRadius: 6 }} /><div style={{ position: "absolute", left: w * 0.2, top: gy - 70, width: 14, height: 70, background: "#9aa6c4" }} />
      <div style={{ position: "absolute", left: w * 0.86, top: gy - 130, width: 4, height: 130, background: "#9aa6c4" }} /><div style={{ position: "absolute", left: w * 0.86 - 12, top: gy - 136, width: 28, height: 38, borderRadius: 8, background: "rgba(180,220,255,0.7)" }} />
      <div style={{ position: "absolute", left: w * 0.24, top: gy - 64 }}><svg width={160} height={40} viewBox="0 0 160 40" style={{ overflow: "visible", filter: "drop-shadow(0 0 8px #fff)" }}>
        <circle cx={12} cy={14} r={12} fill="#fff" /><path d="M24 18 L150 22" stroke="#fff" strokeWidth={18} strokeLinecap="round" /></svg></div>
      <div style={{ position: "absolute", left: w * 0.5, top: gy - 110, color: "#ff6b6b" }}><svg width={70} height={30} viewBox="0 0 70 30"><path d={`M0 15 L18 15 L24 ${5 + 4 * Math.sin(t * 8)} L32 26 L38 15 L70 15`} stroke="#7fffd4" strokeWidth={3} fill="none" /></svg></div></>;
  }
  if (i === 5) { // family: empty chair, cracked frame
    return <>{base}<Glow x={w * 0.4} y={gy - 100} r={150} o={0.45} color="255,170,190" />
      <div style={{ position: "absolute", left: w * 0.58, top: gy - 150, width: 70, height: 56, border: "6px solid #c9a46a", background: "#5a6a9a" }}>
        <svg width={58} height={44} style={{ position: "absolute" }}><path d="M10 0 L26 20 L18 30 L34 44" stroke="#fff" strokeWidth={2} fill="none" /></svg></div>
      <div style={{ position: "absolute", left: w * 0.74, top: gy - 60, width: 44, height: 10, background: "#7a4a2e" }} /><div style={{ position: "absolute", left: w * 0.74 + 36, top: gy - 110, width: 8, height: 110, background: "#7a4a2e" }} />
      <div style={{ position: "absolute", left: w * 0.74, top: gy - 50, width: 6, height: 50, background: "#7a4a2e" }} />
      <Figure x={w * 0.3} y={gy} h={fh} pose={breathe(P.sitSad, t)} /><div style={{ position: "absolute", left: w * 0.18, top: gy - 56, width: 80, height: 10, background: "#5d4a7a" }} /></>;
  }
  const poses = [P.carry, P.sad, P.cry, P.sitSad, P.sad, P.push];
  return <>{base}<Glow x={w * 0.5} y={gy - 100} r={130} o={0.35} /><Figure x={w * (0.35 + rand(i) * 0.3)} y={gy} h={fh} pose={breathe(poses[i % 6], t + i)} o={0.95} flip={i % 2 === 1} />
    {i % 3 === 0 && <div style={{ position: "absolute", left: w * 0.62, top: gy - 70, width: 60, height: 48, background: "#a0784a", border: "3px solid #6a4a2a" }} />}</>;
};
export const S4: React.FC<SP> = ({ t }) => {
  const X = 78, Y = 640, cw = 308, ch = 280;
  const rc = (i: number) => [X + 12 + (i % 3) * cw + cw / 2, Y + 12 + Math.floor(i / 3) * ch + ch / 2] as const;
  const A = rc(3), B = rc(4), Cc = rc(5), whole = [540, Y + 12 + 1.5 * ch + 40] as const;
  const cx = kf(t, [[21.3, A[0]], [23.3, A[0]], [23.9, B[0]], [25.35, B[0]], [25.95, Cc[0]], [27.3, Cc[0]], [28.5, whole[0]]]);
  const cy = kf(t, [[21.3, A[1]], [27.3, Cc[1]], [28.5, whole[1]]]);
  const s = kf(t, [[21.3, 2.05], [23.3, 1.95], [23.9, 2.05], [25.35, 1.95], [25.95, 2.05], [27.3, 1.95], [28.5, 0.92], [31.5, 0.86]]);
  const facade = lin(t, 29.7, 30.9, 0, 1, inout);
  return (
    <AbsoluteFill style={{ background: "#0b1026" }}>
      <Cam s={s} cx={cx} cy={cy} sy={1080}>
        <div style={{ position: "absolute", left: -2000, top: -1500, width: 5000, height: 5000, background: "linear-gradient(180deg, #0b1026 0%, #18204a 40%, #2a2f5c 55%, #0d1124 56%)" }} />
        <City base={1610} color="#121736" win="#ffd98a" seed={21} scale={1.2} lit={0.25} />
        <div style={{ position: "absolute", left: -2000, top: 1600, width: 5000, height: 1200, background: "#0d1124" }} />
        <div style={{ position: "absolute", left: X - 30, top: Y - 70, width: cw * 3 + 84, height: 80, background: "#2a3156", borderRadius: "10px 10px 0 0" }} />
        <Cutaway x={X} y={Y} cols={3} rows={3} cw={cw} ch={ch} wall="#20264a" facade={facade} facadeColor="#2a3156" room={(i, w, h) => <Room t={t} i={i} w={w} h={h} />} />
        <Rain t={t} n={120} x={-400} y={0} w={1900} h={1700} o={lin(t, 27.6, 28.6, 0, 1) * 0.8} />
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S5: hardship is not hatred; ease is not a guarantee (split screen) ============
const Hard: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>
    <Grad stops={[["#0f1733", 0], ["#24305e", 55], ["#3a4572", 70]]} />
    <Cloud x={120} y={640} w={560} color="#3a4266" /><Cloud x={520} y={600} w={480} color="#323a5c" />
    <Ground y={1320} color="#1a2140" top="#39426e" />
    <Shack x={200} y={1330} s={1.4} lit={0.9} />
    <Glow x={600} y={1060} r={260} o={0.6} color="255,220,160" />
    <Figure x={640} y={1330} h={270} pose={breathe(P.firm, t)} heart={lin(t, 33.4, 34.2, 0, 1)} />
    <Rain t={t} n={130} o={0.85} />
  </AbsoluteFill>
);
const Easy: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>
    <Grad stops={[["#6fb8f2", 0], ["#a9d8ff", 45], ["#ffe2b0", 70]]} />
    <div style={{ position: "absolute", left: 640, top: 690, width: 150, height: 150, borderRadius: "50%", background: "#fff3c4", boxShadow: "0 0 90px #ffe28a" }} />
    <Cloud x={120} y={760} w={260} color="#ffffff" o={0.9} />
    <Ground y={1320} color="#4f9a55" top="#7cc46a" />
    <Mansion x={250} y={1330} s={1.1} />
    <Car x={300} y={1390} s={1.0} color="#e0383e" />
    <Figure x={760} y={1330} h={260} pose={breathe(P.joy, t)} glow={0.6} />
  </AbsoluteFill>
);
const Neq: React.FC<{ t: number; at: number; a: string; b: string; x: number; c: string }> = ({ t, at, a, b, x, c }) => {
  if (t < at) return null;
  const k = lin(t, at, at + 0.5, 0, 1, ease);
  return (
    <div style={{ position: "absolute", left: x - 250, width: 500, top: 1480, textAlign: "center", opacity: Math.min(0.999, k), transform: `scale(${0.7 + 0.3 * k})` }}>
      <span style={{ display: "inline-block", padding: "14px 30px", borderRadius: 999, background: "rgba(10,14,30,0.82)", border: `3px solid ${c}`, fontFamily: "Jakarta", fontWeight: 800, fontSize: 40, color: "#fff", boxShadow: `0 0 26px ${c}66` }}>
        {a} <span style={{ color: c }}>≠</span> {b}
      </span>
    </div>
  );
};
export const S5: React.FC<SP> = ({ t }) => {
  const k = lin(t, 35.75, 36.65, 0, 1, inout);
  return (
    <AbsoluteFill style={{ background: "#0b1026" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080 - 540 * k, height: 1920, overflow: "hidden" }}>
        <AbsoluteFill style={{ transform: `translateX(${-270 * k}px) scale(${kf(t, [[31, 1.08], [36, 1.0]])})`, transformOrigin: "50% 60%" }}><Hard t={t} /></AbsoluteFill>
      </div>
      <div style={{ position: "absolute", left: 1080 - 540 * k, top: 0, width: 540, height: 1920, overflow: "hidden" }}>
        <AbsoluteFill style={{ transform: "translateX(-270px)" }}><Easy t={t} /></AbsoluteFill>
      </div>
      {k > 0 && <div style={{ position: "absolute", left: 1080 - 540 * k - 3, top: 600, width: 6, height: 1320, background: "linear-gradient(180deg, rgba(255,255,255,0), #fff 20%, #fff 80%, rgba(255,255,255,0))", opacity: Math.min(0.999, k) }} />}
      <Neq t={t} at={33.45} a="SUSAH" b="DIBENCI" x={540 - 270 * k} c="#ff6b6b" />
      <Neq t={t} at={37.3} a="SENANG" b="DIREDAI" x={810} c="#ffc94a" />
    </AbsoluteFill>
  );
};

// ============ S6: don't ask for the heavy boulder; ask for health, well-being, a firm heart ============
export const S6: React.FC<SP> = ({ t }) => {
  const gone = lin(t, 41.3, 42.1, 0, 1, inout), wind = lin(t, 44.4, 45.3, 0, 1);
  const pose = poseAt(t, [[0, walk(0)], [39.75, P.stop], [41.6, P.stand], [44.5, P.firm]], 0.5);
  const wp = t < 39.75 ? walk(t * 5) : pose;
  const s = kf(t, [[39.3, 1.1], [41.6, 1.0], [47.2, 0.96]]);
  return (
    <AbsoluteFill style={{ background: "#2b2e4a" }}>
      <Cam s={s} cx={540} cy={1200}>
        <Grad stops={[["#232842", 0], ["#4a4870", 40], ["#c07a6a", 62], ["#e7a873", 70]]} />
        <Ridge y={1100} amp={180} color="#3e4166" seed={2} />
        <Ridge y={1200} amp={120} color="#33365a" seed={5} />
        {Array.from({ length: 9 }).map((_, i) => <Pine key={i} x={40 + i * 130 + rand(i) * 40} y={1300 + rand(i + 3) * 30} s={0.9 + rand(i + 1) * 0.6} c="#24384a" />)}
        <Ground y={1330} color="#2a2a3a" top="#4a4a5e" />
        {/* the cliff and the heavy boulder */}
        <div style={{ position: "absolute", left: 700, top: 1000, width: 500, height: 340, background: "#3c3a50", clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0 100%)" }} />
        <div style={{ opacity: 1 - gone, transform: `translate(${Math.sin(t * 30) * 3 * lin(t, 39.7, 40.6, 0, 1)}px, ${-gone * 40}px) scale(${1 - gone * 0.3})`, transformOrigin: "860px 1000px", position: "absolute", inset: 0 }}>
          <Boulder x={860} y={1010} s={1.25} crack={lin(t, 40.3, 41.2, 0, 1)} />
        </div>
        <Figure x={kf(t, [[39.0, 320], [39.75, 400]])} y={1340} h={280} pose={breathe(wp, t)} heart={lin(t, 44.6, 45.4, 0, 1) * (1 + 0.08 * Math.sin(t * 6))} glow={1 + wind * 0.4} />
        {wind > 0 && Array.from({ length: 16 }).map((_, i) => (
          <div key={i} style={{ position: "absolute", left: ((rand(i) * 1200 + t * 900) % 1300) - 200, top: 1000 + rand(i + 5) * 360, width: 120 + rand(i) * 120, height: 3, borderRadius: 2, background: "rgba(255,255,255,0.4)", opacity: wind }} />
        ))}
        <Orb x={270} y={830} r={78} k={lin(t, 42.2, 42.8, 0, 1, ease)} color="#7fe3c8" label="KESIHATAN">{<g color="#7fe3c8">{I.health}</g>}</Orb>
        <Orb x={540} y={800} r={78} k={lin(t, 43.35, 43.95, 0, 1, ease)} color="#8fc8ff" label="KESEJAHTERAAN">{<g color="#8fc8ff">{I.peace}</g>}</Orb>
        <Orb x={810} y={830} r={78} k={lin(t, 44.55, 45.15, 0, 1, ease)} color="#ffc94a" label="HATI TEGUH">{<g color="#ffc94a">{I.heart}</g>}</Orb>
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S7: du'a — the heart is steadied ============
export const S7: React.FC<SP> = ({ t }) => {
  const k = lin(t, 47.2, 49.0, 0, 1, ease), s = kf(t, [[46.6, 1.0], [51.2, 1.14]]);
  return (
    <AbsoluteFill style={{ background: "#0a0f24" }}>
      <Cam s={s} cx={540} cy={1250}>
        <Grad stops={[["#070b1e", 0], ["#141c40", 50], ["#2a2a5a", 72]]} />
        <Stars t={t} n={90} h={1200} o={0.9} />
        <Crescent x={850} y={930} r={64} sky="#141c40" />
        <Ridge y={1260} amp={90} color="#121a38" seed={9} />
        <Ground y={1330} color="#0e1430" top="#1c2450" />
        <div style={{ position: "absolute", left: 360, top: 1322, width: 360, height: 30, borderRadius: 6, background: "#1f7a5a", border: "4px solid #d4af37" }} />
        <Glow x={540} y={1180} r={420 + 40 * Math.sin(t * 2)} o={0.35 + 0.45 * k} />
        <Figure x={530} y={1330} h={330} pose={breathe(P.kneelDua, t, 0.5)} heart={k * (1 + 0.1 * Math.sin(t * 5) * (1 - k))} glow={1 + 0.4 * k} />
        <Dust t={t} amount={0.5 + 0.5 * k} n={60} rise={30} />
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S8: rest · confide in Allah · ask for help — one long pan ============
export const S8: React.FC<SP> = ({ t }) => {
  const cam = kf(t, [[50.8, 0], [52.55, 0], [53.25, 1080], [55.15, 1080], [55.85, 2160]]);
  const help = lin(t, 57.4, 58.4, 0, 1, inout);
  return (
    <AbsoluteFill style={{ background: "#2a2448" }}>
      <AbsoluteFill style={{ transform: `translateX(${-cam}px)` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 3300, height: 1920, background: "linear-gradient(180deg, #24264e 0%, #5a4a7e 40%, #e0907a 62%, #f7c07e 70%)" }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: 3300, height: 1920 }}>
          {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: i * 1080, top: 0, width: 1080, height: 1920 }}><Ridge y={1200} amp={140} color="#5a4a78" seed={i * 3 + 1} /><Ridge y={1260} amp={90} color="#43395f" seed={i * 3 + 2} /></div>)}
        </div>
        <div style={{ position: "absolute", left: 0, top: 1330, width: 3300, height: 600, background: "linear-gradient(180deg, #4f8a52 0px, #2f5a3a 40px, #24452e 100%)" }} />
        {/* zone 1: rest under a tree */}
        <Tree x={330} y={1345} s={2.0} c1="#2f6b45" c2="#3f8a55" sway={Math.sin(t) * 2} />
        <Bench x={560} y={1370} s={1.1} />
        <Figure x={560} y={1330} h={260} pose={breathe({ ...P.sit, tor: -10, head: -14, a1: 40, a2: 20, b1: 46, b2: 24 }, t)} />
        <FlowerBed t={t} at={50.6} x0={380} x1={800} y={1360} n={22} seed={9} dur={0.6} />
        {/* zone 2: confide, by the lake */}
        <div style={{ position: "absolute", left: 1080 + 600, top: 1328, width: 520, height: 90, borderRadius: "50%", background: "#3a6a9a", opacity: 0.85 }} />
        <Crescent x={1080 + 780} y={820} r={56} sky="#4c4374" />
        <div style={{ position: "absolute", left: 1080 + 330, top: 1340, width: 320, height: 26, borderRadius: 6, background: "#1f7a5a", border: "4px solid #d4af37" }} />
        <Glow x={1080 + 490} y={1180} r={300} o={0.6} />
        <Figure x={1080 + 480} y={1350} h={300} pose={breathe(P.kneelDua, t, 0.5)} />
        {/* zone 3: help across the river */}
        <div style={{ position: "absolute", left: 2160, top: 0, width: 1140, height: 1920 }}><River t={t} y={1360} h={620} /></div>
        {[[2160 + 230, 1440, 150], [2160 + 470, 1450, 140], [2160 + 820, 1440, 150]].map(([x, y, w], i) => <Stone key={i} x={x} y={y} w={w} lit={i === 1 ? help : 0} />)}
        <div style={{ position: "absolute", left: 2160 + 880, top: 1330, width: 420, height: 600, background: "linear-gradient(180deg, #4f8a52 0px, #2f5a3a 30px, #24452e 100%)", borderRadius: "60px 0 0 0" }} />
        <div style={{ position: "absolute", left: 2060, top: 1330, width: 140, height: 600, background: "linear-gradient(180deg, #4f8a52 0px, #2f5a3a 30px, #24452e 100%)", borderRadius: "0 60px 0 0" }} />
        <Figure x={2160 + 470} y={1430} h={250} pose={lerpPose(P.sad, P.reach, lin(t, 57.5, 58.1, 0, 1))} />
        <Figure x={2160 + kf(t, [[56.6, 980], [57.5, 820]]) - 60 * help} y={1430} h={250} pose={lerpPose(walk(t * 5), { ...P.reach, b1: 70 }, lin(t, 57.3, 57.7, 0, 1))} flip color="#ffe6b0" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============ S9: patience may cry; patience doesn't carry everything alone ============
export const S9: React.FC<SP> = ({ t }) => {
  const sw = lin(t, 61.9, 62.5, 0, 1, inout), help = lin(t, 65.0, 66.2, 0, 1, inout);
  const box = 1 - help * 0.55;
  return (
    <AbsoluteFill style={{ background: "#0d1430" }}>
      <AbsoluteFill style={{ opacity: Math.min(0.999, 1 - sw) }}>
        <Cam s={kf(t, [[58.6, 1.0], [62.5, 1.12]])} cx={540} cy={1250}>
          <Grad stops={[["#0b1230", 0], ["#1a2550", 60], ["#27305e", 72]]} />
          <City base={1260} color="#151c42" win="#ffd98a" seed={33} scale={0.8} lit={0.3} />
          <Ground y={1330} color="#151a38" top="#2c335e" />
          <Lamp x={720} y={1340} h={460} t={t} />
          <div style={{ position: "absolute", left: 380, top: 1258, width: 260, height: 76, borderRadius: 8, background: "#2a3160", boxShadow: "0 -6px 0 #3a4272 inset" }} />
          <Figure x={500} y={1330} h={300} pose={breathe(P.cry, t, 1.5)} />
          {[0, 1, 2, 3, 4].map((i) => { const ph = ((t - 59.2 + i * 0.55) % 2.7); if (t < 59.2 || ph < 0) return null; return <div key={i} style={{ position: "absolute", left: 575 + (i % 2 ? 10 : -4), top: 1150 + ph * 80, width: 16, height: 22, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#bfe4ff", boxShadow: "0 0 12px #bfe4ff", opacity: Math.max(0, 1 - ph / 2.2) }} />; })}
          <Rain t={t} n={130} o={0.75} />
        </Cam>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: Math.min(0.999, sw) }}>
        <Cam s={kf(t, [[62, 1.08], [67.4, 0.98]])} cx={540} cy={1250}>
          <Grad stops={[["#121a3c", 0], ["#3a3f72", 50], ["#9a6a86", 70]]} />
          <Ridge y={1250} amp={80} color="#2a2f58" seed={4} />
          <Ground y={1330} color="#1c2242" top="#3a4272" />
          {/* the heavy load */}
          <div style={{ position: "absolute", left: 540 - 150, top: kf(t, [[62, 930], [64.8, 948], [66.2, 900]]) + Math.sin(t * 9) * 4 * (1 - help), width: 300, height: 190, borderRadius: 10, background: "#a0784a", border: "6px solid #6a4a2a", transform: `rotate(${Math.sin(t * 3) * 4 * box}deg)` }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 80, height: 18, background: "#c99a5a" }} />
          </div>
          <Figure x={540} y={1340} h={280} pose={breathe(lerpPose(P.carry, { ...P.carry, tor: 12, hip: 80, l1: -16, r1: 16, head: 16 }, (1 - help) * lin(t, 63.6, 64.9, 0, 1)), t)} />
          <Figure x={kf(t, [[64.8, -120], [66.1, 360]])} y={1340} h={260} pose={t < 66.0 ? walk(t * 6) : P.carry} color="#ffe6b0" />
          <Figure x={kf(t, [[65.0, 1200], [66.3, 720]])} y={1340} h={260} pose={t < 66.2 ? walk(t * 6) : P.carry} flip color="#ffe6b0" />
          <Glow x={540} y={1000} r={360} o={help * 0.6} />
        </Cam>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============ S10: keep doing good — gives the umbrella away, flowers follow the steps ============
const Umbrella: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <svg width={220 * s} height={200 * s} viewBox="-110 -100 220 200" style={{ position: "absolute", left: x - 110 * s, top: y - 100 * s, overflow: "visible" }}>
    <path d="M-100 0 C-100 -70 100 -70 100 0 C80 -12 60 -12 50 0 C34 -12 16 -12 0 0 C-16 -12 -34 -12 -50 0 C-60 -12 -80 -12 -100 0Z" fill="#e94b5b" />
    <path d="M0 -50 L0 90 C0 104 -18 104 -18 92" stroke="#2b2b36" strokeWidth={6} fill="none" strokeLinecap="round" />
  </svg>
);
const HOLD: Pose = { ...P.stand, b1: 150, b2: 172 };
export const S10: React.FC<SP> = ({ t }) => {
  const give = lin(t, 67.5, 68.3, 0, 1, inout), go = lin(t, 68.4, 70.9, 0, 1);
  const fx = 400 + go * 380;
  return (
    <AbsoluteFill style={{ background: "#141c3c" }}>
      <Cam s={kf(t, [[66.4, 1.06], [71.0, 1.0]])} cx={540} cy={1250}>
        <Grad stops={[["#121a3c", 0], ["#2c3566", 55], ["#4a4a7e", 72]]} />
        <City base={1270} color="#1a2148" win="#ffd98a" seed={44} scale={0.85} lit={0.35} />
        <Ground y={1330} color="#171d3c" top="#333b6a" />
        <Lamp x={140} y={1340} h={420} t={t} />
        {/* the child waiting in the rain */}
        <Figure x={660} y={1330} h={170} pose={breathe(give > 0.5 ? P.stand : P.sad, t)} color="#cfd9ff" glow={0.4} />
        <Umbrella x={kf(t, [[67.5, 424], [68.3, 662]])} y={kf(t, [[67.5, 935], [68.3, 1080]])} s={kf(t, [[67.5, 1.0], [68.3, 0.8]])} />
        <Figure x={t < 68.4 ? 400 : fx} y={1330} h={280} pose={t < 67.5 ? breathe(HOLD, t) : t < 68.4 ? lerpPose(HOLD, P.reach, give) : walk(t * 5)} heart={go} />
        {Array.from({ length: 8 }).map((_, i) => { const x = 420 + i * 48, at = 68.6 + i * 0.28; return <FlowerBed key={i} t={t} at={at} x0={x - 14} x1={x + 14} y={1340} n={2} seed={i + 2} dur={0.2} />; })}
        <Rain t={t} n={140} o={0.8} />
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S11: patience becomes provision — steps up to a floating island of light ============
export const S11: React.FC<SP> = ({ t }) => {
  const climb = lin(t, 71.0, 74.9, 0, 1, (v) => v), s = kf(t, [[70.4, 1.0], [75.6, 1.18]]), bloom = lin(t, 74.4, 75.6, 0, 1, ease);
  const steps = 7, stepAt = (i: number) => [180 + i * 70, 1500 - i * 70] as const;
  const fi = Math.min(steps - 1, climb * (steps - 1)), i0 = Math.floor(fi), fr = fi - i0;
  const p0 = stepAt(i0), p1 = stepAt(Math.min(steps - 1, i0 + 1));
  return (
    <AbsoluteFill style={{ background: "#f4c58a" }}>
      <Cam s={s} cx={620} cy={1100} sy={1100}>
        <Grad stops={[["#5a6ab0", 0], ["#c69ac0", 38], ["#f6c690", 60], ["#ffe6b8", 75]]} />
        <Glow x={760} y={880} r={700} o={0.7 + 0.3 * bloom} color="255,236,190" />
        {[[-40, 1500, 520], [520, 1560, 640], [150, 1700, 700]].map(([x, y, w], i) => <Cloud key={i} x={x + Math.sin(t * 0.3 + i) * 20} y={y} w={w} color="#fff4e6" o={0.95} />)}
        <Island t={t} x={790} y={980} w={520} />
        {/* gate of light on the island */}
        <div style={{ position: "absolute", left: 790 - 80, top: 820, width: 160, height: 180, borderRadius: "80px 80px 0 0", background: "radial-gradient(60% 70% at 50% 70%, #ffffff 0%, #fff2c8 50%, rgba(255,230,170,0.2) 100%)", boxShadow: `0 0 ${80 + 80 * bloom}px #ffe7a8` }} />
        <Tree x={640} y={1000} s={0.8} c1="#5aa860" c2="#7cc46a" />
        {Array.from({ length: steps }).map((_, i) => { const [x, y] = stepAt(i); return <div key={i} style={{ position: "absolute", left: x - 50, top: y - 8, width: 100, height: 26, borderRadius: 8, background: "#f8efe0", boxShadow: "0 8px 0 #d8c8b0, 0 0 20px rgba(255,236,190,0.6)" }} />; })}
        <Figure x={p0[0] + (p1[0] - p0[0]) * fr} y={p0[1] + (p1[1] - p0[1]) * fr - Math.sin(fr * Math.PI) * 26} h={200} pose={walk(t * 5)} heart={1} />
        <Dust t={t} amount={1} n={50} rise={26} />
      </Cam>
      <AbsoluteFill style={{ background: "#fff6e0", opacity: Math.min(0.999, bloom * 0.6) }} />
    </AbsoluteFill>
  );
};
