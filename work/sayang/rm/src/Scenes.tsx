// "Allah Masih Sayang" — flat-vector kinetic scenes with one glowing faceless protagonist.
// Metaphor: the figure carries dark stones (sins). Asking Allah's forgiveness turns them into light;
// the golden heart (iman) never goes out. Light from above is a metaphor for care, never a depiction.
import React from "react";
import { AbsoluteFill } from "remotion";
import { lin, rand } from "./brand";
import { Dust, ease, inout, mix, Ridge } from "./kit";
import { Figure, P, Pose, lerpPose, walk } from "./fig";
import { Crescent, FlowerBed, Glow, Grad, Ground, Spot, Stars } from "./env";
import TJ from "./timing.json";
export const T = TJ as unknown as Record<string, number>;
type SP = { t: number };

const Cam: React.FC<{ s: number; cx: number; cy: number; sx?: number; sy?: number; children: React.ReactNode }> = ({ s, cx, cy, sx = 540, sy, children }) => (
  <AbsoluteFill style={{ transform: `translate(${sx - cx * s}px, ${(sy ?? cy + 90) - cy * s}px) scale(${s})`, transformOrigin: "0 0" }}>{children}</AbsoluteFill>
);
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
const D = Math.PI / 180;

// ============ shared props ============
// heavy pose: bent under a load on the back
const BENT: Pose = { tor: 24, hip: 88, a1: 30, a2: 60, b1: 36, b2: 66, l1: -6, l2: -8, r1: 10, r2: 4, head: 8 };
const LOOKUP: Pose = { ...BENT, tor: 14, head: -34 };
const FALL: Pose = { tor: 54, hip: 22, hx: -6, a1: 22, a2: 2, b1: 28, b2: 8, l1: 92, l2: -84, r1: 96, r2: -80, head: 16 };
// point on the figure's back (between hip and shoulder, pushed backwards), in world px
const backPt = (p: Pose, x: number, y: number, h: number, flip = false) => {
  const s = h / 200, dir = flip ? -1 : 1, tr = p.tor * D, hx = (p.hx ?? 0) * dir;
  const mx = hx + Math.sin(tr) * 40 * dir, my = -p.hip - Math.cos(tr) * 40;
  return [x + (mx - Math.cos(tr) * 26 * dir) * s, y + (my - Math.sin(tr) * 26) * s] as const;
};
// a pile of dark stones; k = dissolve (0 → solid, 1 → risen as light)
const Stones: React.FC<{ x: number; y: number; s?: number; k?: number; n?: number; t: number; seed?: number }> = ({ x, y, s = 1, k = 0, n = 7, t, seed = 1 }) => (
  <>{Array.from({ length: n }).map((_, i) => {
    const r = (16 + rand(i * 3 + seed) * 12) * s, ox = (-38 + (i % 4) * 25 + rand(i + seed) * 8) * s, oy = (-Math.floor(i / 4) * 26 - rand(i * 7 + seed) * 6) * s;
    const ki = lin(k, i / (n + 3), i / (n + 3) + 0.45, 0, 1, ease), rise = ki * (220 + rand(i * 5 + seed) * 160) * s, sway = Math.sin(t * 2 + i) * 18 * ki * s;
    return <div key={i} style={{ position: "absolute", left: x + ox + sway - r, top: y + oy - rise - r, width: r * 2, height: r * 1.7, borderRadius: "48% 52% 45% 55%",
      background: mix("#2a2333", "#ffe6a0", ki), border: `${3 * s}px solid ${mix("#6a3540", "#fff3c4", ki)}`, opacity: Math.min(0.999, 1 - lin(ki, 0.7, 1, 0, 1)),
      boxShadow: ki > 0.05 ? `0 0 ${24 * ki}px rgba(255,214,120,${0.8 * ki})` : "0 4px 8px rgba(0,0,0,0.4)", transform: `scale(${1 - 0.6 * ki})` }} />;
  })}</>
);
// faint warm light from above (a metaphor for Allah's care — never a figure)
const Above: React.FC<{ x: number; o: number; w?: number; y1?: number }> = ({ x, o, w = 520, y1 = 1330 }) => <Spot x={x} y0={-200} y1={y1} w0={120} w1={w} o={o} />;
const Night: React.FC<{ t: number; warm?: number }> = ({ t, warm = 0 }) => (
  <>
    <Grad stops={[[mix("#070a1c", "#1c1640", warm), 0], [mix("#121a3e", "#3a2c5e", warm), 48], [mix("#24305e", "#7a5070", warm), 68]]} />
    <Stars t={t} n={70} h={1000} o={0.8 - 0.4 * warm} />
  </>
);

// ============ S1: carrying the stones at night — is there still love? ============
export const S1: React.FC<SP> = ({ t }) => {
  const s = kf(t, [[0, 1.02], [4.4, 1.14]]), x = 300 + kf(t, [[0, 0], [2.4, 240]], (v) => v);
  const ph = t * 4.2, moving = 1 - lin(t, 2.2, 2.6, 0, 1);
  const pose = t < 2.6 ? lerpPose(BENT, { ...walk(ph, 0.6), tor: 22, head: 8, a1: 30, a2: 60, b1: 36, b2: 66 }, moving) : poseAt(t, [[2.6, BENT], [2.8, LOOKUP]], 0.7);
  const bp = backPt(pose, x, 1310, 300), light = lin(t, 2.6, 3.8, 0.12, 0.55, ease);
  return (
    <AbsoluteFill style={{ background: "#070a1c" }}>
      <Cam s={s} cx={kf(t, [[0, 460], [3, 560]])} cy={1120} sy={1210}>
        <Night t={t} />
        <Crescent x={880} y={660} r={56} sky="#0d1230" o={0.85} />
        <Ridge y={1040} amp={110} color="#141a3c" seed={4} /><Ridge y={1120} amp={60} color="#10152f" seed={9} />
        <Ground y={1300} color="#0c1028" top="#1a2048" />
        <Above x={540} o={light} />
        <Figure x={x} y={1310} h={300} pose={breathe(pose, t, 0.6)} heart={0.25 + 0.2 * Math.sin(t * 2) ** 2} />
        <Stones x={bp[0]} y={bp[1] + 20} s={1.15} t={t} n={8} />
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S2: everyone with iman has a heart that glows — the sinner too ============
export const S2: React.FC<SP> = ({ t }) => {
  const s = kf(t, [[4.3, 1.2], [6.8, 0.9], [9.2, 0.9], [11.6, 1.08]]), cx = kf(t, [[4.3, 540], [6.8, 540], [9.2, 540], [11.6, 540]]);
  const hearts = lin(t, 6.6, 8.6, 0, 1), me = lin(t, 9.6, 10.6, 0, 1, ease);
  const crowd = [[150, 1270, 0], [300, 1300, 1], [760, 1300, 2], [910, 1270, 3], [70, 1230, 4], [1000, 1230, 5]];
  return (
    <AbsoluteFill style={{ background: "#0b0f26" }}>
      <Cam s={s} cx={cx} cy={1120} sy={1230}>
        <Night t={t} warm={0.2} />
        <Ridge y={1060} amp={90} color="#18204a" seed={2} />
        <Ground y={1300} color="#0f1430" top="#222a58" />
        <Above x={540} o={0.25 + 0.35 * hearts} w={1300} />
        {crowd.map(([x, y, i]) => {
          const hk = lin(hearts, i / 8, i / 8 + 0.4, 0, 1);
          return <React.Fragment key={i}>
            <Glow x={x} y={y - 170} r={90} o={0.6 * hk} color="255,207,90" />
            <Figure x={x} y={y} h={250} pose={breathe(i % 2 ? P.stand : { ...P.stand, head: -8 }, t + i)} color="#3a4a80" glow={0} heart={hk} flip={x > 540} />
          </React.Fragment>;
        })}
        <Glow x={540} y={1150} r={140} o={0.7 * me} color="255,207,90" />
        <Figure x={540} y={1320} h={300} pose={breathe(lerpPose(BENT, { ...BENT, tor: 12, head: -20 }, me), t)} heart={0.25 + 0.75 * me} />
        <Stones x={backPt(lerpPose(BENT, { ...BENT, tor: 12 }, me), 540, 1320, 300)[0]} y={backPt(lerpPose(BENT, { ...BENT, tor: 12 }, me), 540, 1320, 300)[1] + 20} s={1.15} t={t} n={8} />
        <Dust t={t} amount={0.2 + 0.5 * hearts} n={36} rise={14} />
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S3: the one who asks forgiveness — stones rise as light ============
export const S3: React.FC<SP> = ({ t }) => {
  const pose = poseAt(t, [[11.45, BENT], [12.9, P.kneelDua]], 0.9);
  const lift = lin(t, 15.2, 18.0, 0, 1), beam = lin(t, 13.0, 14.4, 0.15, 0.8, ease), love = lin(t, 16.9, 17.8, 0, 1, ease);
  const bp = backPt(BENT, 540, 1310, 300), bk = backPt(P.kneelDua, 540, 1310, 300), kneel = lin(t, 12.9, 13.8, 0, 1, inout);
  const s = kf(t, [[11.45, 1.0], [14.0, 1.12], [18.6, 1.04]]);
  return (
    <AbsoluteFill style={{ background: "#0d1030" }}>
      <Cam s={s} cx={540} cy={1120} sy={1240}>
        <Night t={t} warm={0.35 * lift} />
        <Ridge y={1080} amp={80} color="#1b2050" seed={5} />
        <Ground y={1300} color="#10142e" top="#262c5c" />
        <Above x={540} o={beam} w={620} />
        <Glow x={540} y={1180} r={220 + 80 * love} o={0.35 + 0.5 * love} color="255,214,140" />
        <Figure x={540} y={1310} h={300} pose={breathe(pose, t, 0.5)} heart={0.3 + 0.7 * love} />
        {/* stones slide off the back to the ground as the figure kneels, then rise as light */}
        <Stones x={mix0(bp[0], 380, kneel)} y={mix0(bp[1] + 20, 1300, kneel)} s={1.15} k={lift} t={t} n={8} />
        <Dust t={t} amount={0.15 + 0.8 * lift} n={44} rise={26} />
      </Cam>
    </AbsoluteFill>
  );
};
const mix0 = (a: number, b: number, k: number) => a + (b - a) * k;

// ============ S4: good and bad in each of us — but one bond of iman: MUKMIN ============
export const S4: React.FC<SP> = ({ t }) => {
  const row = [140, 340, 540, 740, 940], link = lin(t, 21.0, 23.6, 0, 1, inout), badge = lin(t, 24.2, 25.0, 0, 1, ease);
  const s = kf(t, [[18.55, 1.1], [21.0, 0.98], [25.8, 1.03]]);
  return (
    <AbsoluteFill style={{ background: "#1a1638" }}>
      <Cam s={s} cx={540} cy={1120} sy={1240}>
        <Grad stops={[["#120f2c", 0], ["#2c2350", 50], ["#5a3e66", 70]]} />
        <Stars t={t} n={40} h={900} o={0.5} />
        <Ridge y={1070} amp={80} color="#2a2250" seed={7} />
        <Ground y={1300} color="#151230" top="#2e2858" />
        {row.map((x, i) => {
          const good = [0.9, 0.45, 0.7, 0.35, 0.8][i], st = lin(t, 18.7 + i * 0.25, 19.3 + i * 0.25, 0, 1, ease);
          return <React.Fragment key={i}>
            {/* each has light and shade */}
            <div style={{ position: "absolute", left: x - 70, top: 1000, width: 140, height: 320, borderRadius: 70, opacity: 0.5 * st,
              background: `linear-gradient(90deg, rgba(255,226,160,${0.35 * good}) 0%, rgba(255,226,160,${0.35 * good}) 50%, rgba(10,8,30,0.55) 50%, rgba(10,8,30,0.55) 100%)` }} />
            <Figure x={x} y={1310} h={240} pose={breathe(P.stand, t + i * 0.7)} glow={0.35 + 0.65 * good} color={mix("#6a6a9a", "#ffffff", good)} o={st} heart={st * (0.4 + 0.6 * link)} />
          </React.Fragment>;
        })}
        {/* the golden thread joining every heart */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <path d={`M${row[0]} 1150 ${row.slice(1).map((x, i) => `Q${(x + row[i]) / 2} ${1110} ${x} 1150`).join(" ")}`} fill="none" stroke="#ffcf5a" strokeWidth={6} strokeLinecap="round"
            pathLength={1} strokeDasharray={`${link} 1`} style={{ filter: "drop-shadow(0 0 10px #ffcf5a)" }} />
        </svg>
        <div style={{ position: "absolute", left: 340, width: 400, top: 790, textAlign: "center", opacity: Math.min(0.999, badge), transform: `scale(${0.8 + 0.2 * badge})` }}>
          <span style={{ display: "inline-block", padding: "14px 44px", borderRadius: 999, border: "4px solid #ffcf5a", background: "rgba(20,16,44,0.8)", fontFamily: "Jakarta", fontWeight: 800, fontSize: 52,
            letterSpacing: "0.12em", color: "#ffcf5a", boxShadow: "0 0 40px rgba(255,207,90,0.45)" }}>MUKMIN</span>
        </div>
        <Dust t={t} amount={0.25 + 0.5 * link} n={30} />
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S5: a book of the scholars; even the fasik who believes is still loved ============
const Book: React.FC<{ x: number; y: number; w: number; t: number; o: number }> = ({ x, y, w, t, o }) => {
  const flip = (t * 0.9) % 1;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, height: w * 0.62, opacity: o }}>
      <Glow x={w / 2} y={w * 0.2} r={w * 0.9} o={0.7} color="255,224,150" />
      <svg width={w} height={w * 0.62} viewBox="0 0 200 124" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d="M100 30 L190 14 L190 104 L100 120 L10 104 L10 14Z" fill="#6a3f2a" />
        <path d="M100 26 L184 10 L184 98 L100 114Z" fill="#fbf1da" /><path d="M100 26 L16 10 L16 98 L100 114Z" fill="#f3e6c6" />
        {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><path d={`M28 ${26 + i * 12} L88 ${36 + i * 12}`} stroke="#c9b48a" strokeWidth={3} /><path d={`M112 ${36 + i * 12} L172 ${26 + i * 12}`} stroke="#c9b48a" strokeWidth={3} /></g>)}
        <path d={`M100 26 Q${100 + 84 * Math.cos(flip * Math.PI)} ${4 - 14 * Math.sin(flip * Math.PI)} ${100 + 84 * Math.cos(flip * Math.PI)} ${10}  L${100 + 84 * Math.cos(flip * Math.PI)} 98 L100 114Z`} fill="#fffaf0" opacity={0.9} />
      </svg>
    </div>
  );
};
export const S5: React.FC<SP> = ({ t }) => {
  const bk = lin(t, 25.8, 26.8, 0, 1, ease), love = lin(t, 28.9, 29.9, 0, 1, ease), ray = lin(t, 27.6, 29.0, 0, 1);
  const s = kf(t, [[25.75, 1.08], [31.4, 0.98]]);
  return (
    <AbsoluteFill style={{ background: "#1c1838" }}>
      <Cam s={s} cx={540} cy={1120} sy={1240}>
        <Grad stops={[["#151230", 0], ["#33285a", 50], ["#6e4a6e", 72]]} />
        <Stars t={t} n={40} h={900} o={0.5} />
        <Ground y={1300} color="#161232" top="#30295c" />
        {/* stand */}
        <div style={{ position: "absolute", left: 230, top: 1060, width: 140, height: 240, opacity: bk }}>
          <svg width={140} height={240} viewBox="0 0 140 240"><path d="M20 0 L120 0 L70 120Z M70 120 L30 240 M70 120 L110 240" stroke="#8a5a3a" strokeWidth={10} fill="#8a5a3a" /></svg>
        </div>
        <Book x={300} y={940} w={300} t={t} o={bk} />
        {/* light flows from the book's words to the figure's heart */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: 0.9 }}>
          <path d="M360 960 Q520 820 730 1120" fill="none" stroke="#ffe3a0" strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${ray} 1`} style={{ filter: "drop-shadow(0 0 10px #ffcf5a)" }} />
        </svg>
        <Glow x={740} y={1150} r={160} o={0.7 * love} color="255,207,90" />
        <Figure x={740} y={1310} h={300} pose={breathe(lerpPose({ ...BENT, tor: 14, head: 10 }, { ...P.stand, head: -14 }, love), t)} heart={0.3 + 0.7 * love} flip />
        <Stones x={backPt({ ...BENT, tor: 14 }, 740, 1310, 300, true)[0]} y={1300} s={0.9} n={4} t={t} k={0} seed={4} />
        <Dust t={t} amount={0.3 + 0.4 * love} n={30} />
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S6: He dislikes the wrong — loves the one who keeps returning ============
const Pebble: React.FC<{ x: number; y: number }> = ({ x, y }) => <div style={{ position: "absolute", left: x - 26, top: y - 30, width: 52, height: 34, borderRadius: "50% 50% 40% 40%", background: "#3a2a3a", border: "4px solid #6a3540" }} />;
export const S6: React.FC<SP> = ({ t }) => {
  const x = kf(t, [[31.3, 300], [32.75, 520]], (v) => v), walking = t < 32.75;
  const pose = walking ? walk(t * 5, 0.9) : poseAt(t, [[32.75, walk(32.75 * 5, 0.9)], [32.8, FALL], [35.4, P.kneelDua]], 0.6);
  const beam = lin(t, 35.4, 36.4, 0.1, 0.75, ease), heart = lin(t, 35.8, 36.6, 0.3, 1);
  const s = kf(t, [[31.3, 1.0], [33.0, 1.16], [37.0, 1.1]]), shake = t > 32.8 && t < 33.1 ? Math.sin(t * 90) * 6 : 0;
  return (
    <AbsoluteFill style={{ background: "#1a1a3a" }}>
      <Cam s={s} cx={kf(t, [[31.3, 450], [33.0, 540]])} cy={1120 + shake} sy={1240}>
        <Grad stops={[["#121434", 0], ["#2e2c5c", 50], ["#7a5878", 72]]} />
        <Stars t={t} n={40} h={900} o={0.5} />
        <Ridge y={1080} amp={70} color="#262650" seed={11} />
        <Ground y={1300} color="#14142e" top="#2c2c5a" />
        {/* the path */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}><path d="M-200 1300 L1300 1300 L1300 1340 L-200 1340Z" fill="#3a3466" /></svg>
        <Pebble x={590} y={1306} />
        <Above x={540} o={beam} w={560} />
        <Glow x={540} y={1180} r={180} o={0.6 * heart} color="255,207,90" />
        <Figure x={x} y={1310} h={300} pose={breathe(pose, t, 0.4)} heart={heart} />
        <Dust t={t} amount={0.2 + 0.6 * beam} n={30} rise={20} />
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S7: a thousand falls, a thousand returns ============
const Counter: React.FC<{ x: number; y: number; n: number; label: string; c: string; k: number }> = ({ x, y, n, label, c, k }) => (
  <div style={{ position: "absolute", left: x - 200, top: y, width: 400, textAlign: "center", opacity: Math.min(0.999, k), transform: `translateY(${(1 - k) * 20}px)` }}>
    <div style={{ fontFamily: "Jakarta", fontWeight: 800, fontSize: 116, color: c, lineHeight: 1, textShadow: `0 0 34px ${c}66`, fontVariantNumeric: "tabular-nums" }}>{n}<span style={{ fontSize: 66 }}>×</span></div>
    <div style={{ fontFamily: "Jakarta", fontWeight: 800, fontSize: 36, letterSpacing: "0.1em", color: "#fff", marginTop: 8 }}>{label}</div>
  </div>
);
export const S7: React.FC<SP> = ({ t }) => {
  const n1 = Math.round(1000 * lin(t, 37.2, 38.5, 0, 1, (v) => v * v)), n2 = Math.round(1000 * lin(t, 38.6, 40.0, 0, 1, (v) => v * v));
  const k1 = lin(t, 37.05, 37.5, 0, 1, ease), k2 = lin(t, 38.5, 38.95, 0, 1, ease), love = lin(t, 40.5, 41.3, 0, 1, ease);
  // fall-and-return loop, quicker as the counts climb
  const cyc = 0.5 + 0.5 * Math.cos(Math.min(t - 37.0, 3.4) * 2 * Math.PI * (0.9 + 0.5 * lin(t, 37, 40, 0, 1)));
  const pose = t < 40.4 ? lerpPose(P.kneelDua, FALL, 1 - cyc) : poseAt(t, [[40.4, lerpPose(P.kneelDua, FALL, 1 - cyc)], [40.5, { ...P.stand, head: -12 }]], 0.7);
  return (
    <AbsoluteFill style={{ background: "#1e1a40" }}>
      <Cam s={kf(t, [[37.0, 1.04], [42.1, 0.98]])} cx={540} cy={1120} sy={1240}>
        <Grad stops={[[mix("#141236", "#3a2a5a", love), 0], [mix("#2e2a5e", "#8a5a72", love), 50], [mix("#6a4a72", "#e0907a", love), 72]]} />
        <Stars t={t} n={36} h={800} o={0.5 - 0.3 * love} />
        <Ground y={1300} color="#16143a" top="#302a60" />
        <Counter x={260} y={770} n={n1} label="BUAT DOSA" c="#ff6b6b" k={k1} />
        <Counter x={820} y={770} n={n2} label="MINTA MAAF" c="#ffc94a" k={k2} />
        <Above x={540} o={0.2 + 0.6 * love} w={640} />
        <Glow x={540} y={1160} r={200 + 60 * love} o={0.3 + 0.6 * love} color="255,207,90" />
        <Figure x={540} y={1310} h={300} pose={breathe(pose, t, 0.4)} heart={0.5 + 0.5 * Math.max(love, cyc * 0.6)} />
        <Dust t={t} amount={0.25 + 0.7 * love} n={40} rise={22} />
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S8: not the sin He loves — the heart that knows He forgives. Dawn. ============
export const S8: React.FC<SP> = ({ t }) => {
  const dawn = lin(t, 42.1, 45.0, 0, 1, inout), crumble = lin(t, 42.3, 43.6, 0, 1), joy = lin(t, 45.8, 46.6, 0, 1, ease);
  const pose = poseAt(t, [[42.0, { ...P.stand, head: 6 }], [43.5, { ...P.stand, head: -18 }], [45.8, { ...P.joy, a1: 120, a2: 130, b1: 118, b2: 128 }]], 0.8);
  const s = kf(t, [[42.0, 1.12], [47.6, 0.96]]);
  return (
    <AbsoluteFill style={{ background: "#3a2a5a" }}>
      <Cam s={s} cx={540} cy={1120} sy={1240}>
        <Grad stops={[[mix("#2a2250", "#f4c89a", dawn), 0], [mix("#5a3e6e", "#ffe0b0", dawn), 50], [mix("#a86a7a", "#fff1d0", dawn), 70]]} />
        <div style={{ position: "absolute", left: 540 - 260, top: 1040 - 260 * dawn + 260 - 260, width: 520, height: 520, borderRadius: "50%", opacity: 0.4 + 0.6 * dawn,
          background: "radial-gradient(circle, #fff6d8 0%, #ffd88a 30%, rgba(255,200,120,0) 70%)", transform: `translateY(${(1 - dawn) * 200}px)` }} />
        <Ridge y={1100} amp={90} color={mix("#3a2a5a", "#c9907a", dawn)} seed={6} /><Ridge y={1170} amp={50} color={mix("#2a2048", "#a87a6a", dawn)} seed={12} />
        <Ground y={1300} color={mix("#1c1638", "#7a5a50", dawn)} top={mix("#34295a", "#d6a77a", dawn)} />
        <FlowerBed t={t} at={44.2} x0={60} x1={1020} y={1310} n={34} seed={5} />
        {/* the old stones left behind crumble to dust */}
        <Stones x={300} y={1300} s={0.95} k={crumble} n={6} t={t} seed={9} />
        <Glow x={560} y={1150} r={220} o={0.5 + 0.4 * joy} color="255,214,140" />
        <Figure x={560} y={1310} h={310} pose={breathe(pose, t, 0.6)} heart={1} />
        <Dust t={t} amount={0.5 + 0.5 * dawn} n={50} rise={18} />
      </Cam>
    </AbsoluteFill>
  );
};
