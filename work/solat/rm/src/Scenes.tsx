// "Perbaiki Solat" — flat-vector kinetic scenes with one glowing faceless protagonist.
import React from "react";
import { AbsoluteFill } from "remotion";
import { lin, rand } from "./brand";
import { Dust, ease, inout, mix, Mosque, Ridge } from "./kit";
import { Figure, P, Pose, lerpPose, walk } from "./fig";
import { City, Crescent, FlowerBed, Glow, Grad, Ground, Stars, Stone } from "./env";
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


// ============ shared props ============
const Lantern: React.FC<{ x: number; y: number; s?: number; on: number; t: number }> = ({ x, y, s = 1, on, t }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0 }}>
    <Glow x={0} y={46 * s} r={(120 + 40 * on) * s} o={0.5 + 0.5 * on} color="255,214,140" />
    <svg width={60 * s} height={90 * s} viewBox="-30 0 60 90" style={{ position: "absolute", left: -30 * s, top: 0, overflow: "visible", transform: `rotate(${Math.sin(t * 2.2) * 5}deg)`, transformOrigin: "50% 0%" }}>
      <path d="M0 0 L0 12" stroke="#2b2b36" strokeWidth={3} />
      <path d="M-14 12 L14 12 L20 22 L-20 22Z" fill="#c9a24a" />
      <rect x={-18} y={22} width={36} height={46} rx={6} fill={mix("#6a5a3a", "#fff1c0", 0.4 + 0.6 * on)} stroke="#c9a24a" strokeWidth={4} style={{ filter: `drop-shadow(0 0 ${10 + 14 * on}px #ffd98a)` }} />
      <path d="M-22 68 L22 68 L16 78 L-16 78Z" fill="#c9a24a" />
    </svg>
  </div>
);
const Mat: React.FC<{ x: number; y: number; w: number; k?: number; c?: string }> = ({ x, y, w, k = 1, c = "#1f6a5a" }) => (
  <div style={{ position: "absolute", left: x, top: y - 14, width: w * k, height: 22, borderRadius: 6, background: c, border: "4px solid #d4af37", boxShadow: "0 0 18px rgba(212,175,55,0.35)", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 10, right: 10, top: 5, height: 4, background: "repeating-linear-gradient(90deg, #d4af37 0 10px, transparent 10px 18px)", opacity: 0.8 }} />
  </div>
);
const Bubble: React.FC<{ x: number; y: number; k: number; children: React.ReactNode }> = ({ x, y, k, children }) => k <= 0 ? null : (
  <div style={{ position: "absolute", left: x, top: y, padding: "16px 34px", borderRadius: 30, background: "#fff8e8", fontFamily: "Jakarta", fontWeight: 800, fontSize: 52, color: "#2a1a10",
    opacity: Math.min(0.999, k * 1.5), transform: `scale(${0.6 + 0.4 * Math.min(1, k)})`, transformOrigin: "20% 100%", boxShadow: "0 14px 40px rgba(0,0,0,0.45)" }}>{children}
    <div style={{ position: "absolute", left: 40, bottom: -24, width: 0, height: 0, borderLeft: "18px solid transparent", borderRight: "18px solid transparent", borderTop: "28px solid #fff8e8" }} />
  </div>
);

// ============ S1: the lantern of solat lights up calm, blessing and the way to Allah ============
const HOLD: Pose = { ...P.stand, b1: 50, b2: 32 };
export const S1: React.FC<SP> = ({ t }) => {
  const r1 = lin(t, 1.3, 2.2, 0, 1, ease), r2 = lin(t, 4.6, 5.5, 0, 1, ease), r3 = lin(t, 8.0, 9.0, 0, 1, ease);
  const R = 170 + 300 * r1 + 330 * r2 + 900 * r3, calm = r1;
  const cx = kf(t, [[0, 540], [1.6, 430], [3.0, 430], [4.8, 660], [6.3, 660], [8.0, 540]]), s = kf(t, [[0, 1.12], [8.0, 1.02], [9.8, 1.08]]);
  const lx = 603, ly = 1171;
  return (
    <AbsoluteFill style={{ background: "#070a18" }}>
      <Cam s={s} cx={cx} cy={1150} sy={1220}>
        <Grad stops={[["#070a18", 0], ["#141a3a", 45], ["#2a2a55", 62]]} />
        <Stars t={t} n={70} h={1000} o={0.7} />
        <Glow x={540} y={930} r={260 + 260 * r3} o={0.25 + 0.75 * r3} color="255,236,190" />
        <Ridge y={1000} amp={120} color="#1a1f40" seed={3} /><Ridge y={1080} amp={70} color="#151a36" seed={8} />
        {/* the way: a glowing trail to the light on the horizon */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.25 + 0.75 * r3 }}><path d="M520 960 L560 960 L700 1340 L380 1340Z" fill="rgba(255,226,160,0.55)" /></svg>
        <Ground y={1300} color="#10142c" top="#1e2448" />
        {/* lake: storm calms when lit */}
        <div style={{ position: "absolute", left: -160, top: 1180, width: 620, height: 110, borderRadius: "50%", background: mix("#1c2a52", "#3a6a9a", calm), overflow: "hidden" }}>
          {Array.from({ length: 6 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 60 + i * 80 + Math.sin(t * 3 + i) * 20 * (1 - calm), top: 30 + (i % 3) * 22, width: 70, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.5)",
            transform: `rotate(${Math.sin(t * 6 + i) * 18 * (1 - calm)}deg)` }} />)}
          <div style={{ position: "absolute", left: 230, top: 20, width: 90, height: 60, borderRadius: "50%", background: "rgba(255,240,200,0.35)", opacity: calm }} />
        </div>
        {/* wheat: golden when blessed */}
        {Array.from({ length: 26 }).map((_, i) => {
          const x = 690 + (i % 13) * 30 + (i > 12 ? 15 : 0), y = 1300 - (i > 12 ? 30 : 0), sw = Math.sin(t * 1.8 + i * 0.5) * 6, g = mix("#3a4a3a", "#f2c45a", r2);
          return <svg key={i} width={30} height={140} viewBox="-15 -140 30 140" style={{ position: "absolute", left: x - 15, top: y - 140, overflow: "visible" }}>
            <g transform={`rotate(${sw} 0 0)`}><path d="M0 0 L0 -110" stroke={g} strokeWidth={3} />{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={k % 2 ? 5 : -5} cy={-112 + k * 9} rx={4} ry={8} fill={g} />)}</g></svg>;
        })}
        <Figure x={540} y={1310} h={300} pose={breathe(HOLD, t)} heart={r3} />
        <Lantern x={lx} y={ly} s={1.2} on={Math.max(r1 * 0.5, r2 * 0.75, r3)} t={t} />
        {/* darkness with a hole of lantern light */}
        <div style={{ position: "absolute", left: -1000, top: -1000, width: 3080, height: 3920, pointerEvents: "none",
          background: `radial-gradient(circle ${R}px at ${lx + 1000}px ${ly + 1050}px, rgba(4,6,14,0) 0%, rgba(4,6,14,0) 55%, rgba(4,6,14,0.9) 100%)` }} />
        <Dust t={t} amount={0.3 + 0.7 * r3} n={40} rise={20} />
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S2: busy fixing life (juggling), while the cord of light to Allah frays ============
const Juggle: React.FC<{ kind: number; x: number; y: number; r: number }> = ({ kind, x, y, r }) => (
  <svg width={90} height={90} viewBox="-45 -45 90 90" style={{ position: "absolute", left: x - 45, top: y - 45, transform: `rotate(${r}deg)` }}>
    {kind === 0 && <g><rect x={-34} y={-20} width={68} height={46} rx={6} fill="#8a5a3a" /><path d="M-12 -20 L-12 -30 L12 -30 L12 -20" stroke="#5a3a22" strokeWidth={6} fill="none" /><rect x={-34} y={-2} width={68} height={5} fill="#5a3a22" /></g>}
    {kind === 1 && <g>{[0, 1, 2].map((k) => <ellipse key={k} cx={0} cy={18 - k * 13} rx={30} ry={10} fill="#f2c45a" stroke="#b8862a" strokeWidth={3} />)}</g>}
    {kind === 2 && <g><path d="M-34 0 L0 -30 L34 0Z" fill="#e05a4a" /><rect x={-26} y={0} width={52} height={34} fill="#f3e6cf" /><rect x={-7} y={12} width={14} height={22} fill="#8a5a3a" /></g>}
    {kind === 3 && <g><rect x={-22} y={-38} width={44} height={76} rx={9} fill="#2a2f45" stroke="#9ab" strokeWidth={3} /><rect x={-17} y={-30} width={34} height={56} rx={3} fill="#7fd0ff" /></g>}
  </svg>
);
export const S2: React.FC<SP> = ({ t }) => {
  const up = lin(t, 12.2, 13.4, 0, 1, inout), fray = lin(t, 12.6, 14.4, 0, 1), fl = 0.55 + 0.45 * Math.abs(Math.sin(t * 9)) ** 3;
  const s = kf(t, [[9.3, 1.06], [12.2, 1.0], [15.6, 0.94]]);
  const ph = t * 5.2;
  const jp: Pose = { tor: 0, hip: 92, a1: 60 + Math.sin(ph) * 25, a2: 140 + Math.sin(ph) * 20, b1: 60 - Math.sin(ph) * 25, b2: 140 - Math.sin(ph) * 20, l1: -6, l2: -6, r1: 6, r2: 6, head: -14 };
  return (
    <AbsoluteFill style={{ background: "#2a2448" }}>
      <Cam s={s} cx={540} cy={kf(t, [[9.3, 1150], [12.2, 1150], [13.4, 1050]])} sy={1180}>
        <Grad stops={[["#1b1d3e", 0], ["#4a3f72", 40], ["#c27a72", 60], ["#f0a874", 68]]} />
        <Glow x={540} y={520} r={180} o={0.8 - 0.4 * fray * fl} color="255,236,190" />
        <City base={1250} color="#2a2550" win="#ffd98a" seed={51} scale={0.85} lit={0.45} />
        <Ground y={1300} color="#1c1a36" top="#3a3466" />
        {/* the cord of light from the heart up to the light */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: (0.35 + 0.65 * up) * (1 - 0.5 * fray * (1 - fl)) }}>
          <path d="M540 1100 C520 900 580 750 540 540" stroke="#ffe7a8" strokeWidth={8 - 5 * fray} fill="none" strokeLinecap="round" strokeDasharray={fray > 0 ? `${60 - 40 * fray} ${8 + 46 * fray}` : undefined} style={{ filter: "drop-shadow(0 0 10px #ffd98a)" }} />
        </svg>
        <Figure x={540} y={1310} h={300} pose={t < 12.3 ? jp : poseAt(t, [[12.3, jp], [12.4, { ...P.sad, head: -24 }]], 0.6)} heart={0.4 + 0.4 * (1 - fray)} />
        {[0, 1, 2, 3].map((i) => {
          const a = ph + i * (Math.PI / 2), k = 1 - up, x = 540 + Math.cos(a) * 150, y = 990 - Math.abs(Math.sin(a)) * 220;
          return k > 0.02 ? <div key={i} style={{ opacity: Math.min(0.999, k) }}><Juggle kind={i} x={x} y={y + up * 400} r={a * 40} /></div> : null;
        })}
        {up > 0 && [0, 1, 2, 3].map((i) => <div key={`g${i}`} style={{ opacity: Math.min(0.999, up) }}><Juggle kind={i} x={380 + i * 110} y={1300 - 30} r={i * 20 - 30} /></div>)}
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S3: the azan calls; "Nantilah…" ============
export const S3: React.FC<SP> = ({ t }) => {
  const az = 16.9, s = kf(t, [[15.0, 1.0], [21.4, 1.1]]);
  const wave = (i: number) => { const p = (t - az - i * 0.7); return p < 0 ? -1 : (p % 2.8) / 2.8; };
  const dismiss = lin(t, 19.3, 19.7, 0, 1, inout) * (1 - lin(t, 20.6, 21.0, 0, 1));
  const sitP: Pose = { ...P.sit, tor: 10, head: 18, a1: 30, a2: 120, b1: 34, b2: 126 };
  const pose = lerpPose(sitP, { ...sitP, head: 0, b1: 70, b2: 150 + Math.sin(t * 10) * 12 }, dismiss);
  return (
    <AbsoluteFill style={{ background: "#2a2448" }}>
      <Cam s={s} cx={600} cy={1150} sy={1200}>
        <Grad stops={[["#1a1838", 0], ["#3e3466", 40], ["#b0606a", 60], ["#e0905e", 67]]} />
        <div style={{ position: "absolute", left: 120, top: 850 }}><Mosque w={360} color="#1a1530" glow={0.3} /></div>
        {[0, 1, 2].map((i) => { const k = wave(i); if (k < 0) return null; const r = 40 + k * 900; return <div key={i} style={{ position: "absolute", left: 300 - r, top: 920 - r, width: r * 2, height: r * 2, borderRadius: "50%",
          border: `${6 - 4 * k}px solid rgba(255,226,160,${0.7 * (1 - k)})` }} />; })}
        <Ground y={1300} color="#1a1630" top="#3a2f5a" />
        {/* the sofa */}
        <div style={{ position: "absolute", left: 640, top: 1220, width: 320, height: 90, borderRadius: 20, background: "#5a4a8a" }} />
        <div style={{ position: "absolute", left: 640, top: 1150, width: 50, height: 160, borderRadius: 20, background: "#4a3c78" }} />
        <div style={{ position: "absolute", left: 910, top: 1150, width: 50, height: 160, borderRadius: 20, background: "#4a3c78" }} />
        <Figure x={790} y={1300} h={280} pose={breathe(pose, t)} flip />
        <div style={{ position: "absolute", left: 708, top: 1095, width: 26, height: 44, borderRadius: 5, background: "#7fd0ff", boxShadow: "0 0 30px #7fd0ff", transform: "rotate(-12deg)", opacity: 1 - dismiss * 0.3 }} />
        <Glow x={720} y={1110} r={150} o={0.5} color="127,208,255" />
        <Bubble x={560} y={850} k={lin(t, 19.95, 20.35, 0, 1, ease)}>Nantilah…</Bubble>
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S4: hours on the phone; five minutes feel heavy ============
export const S4: React.FC<SP> = ({ t }) => {
  const sw = lin(t, 23.2, 23.7, 0, 1, inout), spin = (t - 21) * 360 * 1.6;
  const lift = Math.max(0, Math.sin((t - 24.0) * 3.2)) * 30 * lin(t, 24.0, 24.4, 0, 1) - Math.max(0, t - 25.6) * 0;
  return (
    <AbsoluteFill style={{ background: "#0c1024" }}>
      <AbsoluteFill style={{ opacity: Math.min(0.999, 1 - sw) }}>
        <Cam s={kf(t, [[20.8, 1.0], [23.6, 1.12]])} cx={540} cy={1150} sy={1200}>
          <Grad stops={[["#0a0e22", 0], ["#141a3a", 60]]} />
          <Ground y={1300} color="#10142c" top="#1c2248" />
          {/* clock spinning */}
          <div style={{ position: "absolute", left: 540 - 130, top: 600, width: 260, height: 260, borderRadius: "50%", background: "#f3ead6", border: "12px solid #c9a24a", boxShadow: "0 0 40px rgba(201,162,74,0.4)" }}>
            {Array.from({ length: 12 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 125, top: 6, width: 6, height: 18, background: "#3a3a4a", transformOrigin: "3px 117px", transform: `rotate(${i * 30}deg)` }} />)}
            <div style={{ position: "absolute", left: 126, top: 50, width: 8, height: 80, borderRadius: 4, background: "#2a2a36", transformOrigin: "4px 80px", transform: `rotate(${spin / 12}deg)` }} />
            <div style={{ position: "absolute", left: 127, top: 24, width: 6, height: 106, borderRadius: 3, background: "#e05a4a", transformOrigin: "3px 106px", transform: `rotate(${spin}deg)` }} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 890, textAlign: "center", fontFamily: "Jakarta", fontWeight: 800, fontSize: 44, color: "#ff6b6b", opacity: lin(t, 21.6, 22.0, 0, 1) }}>
            +{Math.min(5, 1 + Math.floor(Math.max(0, t - 21.6) * 1.6))} JAM
          </div>
          {/* the phone and its cold light */}
          <div style={{ position: "absolute", left: 650, top: 1090, width: 120, height: 210, borderRadius: 18, background: "#1a1f35", border: "6px solid #3a4060" }}>
            <div style={{ position: "absolute", inset: 8, borderRadius: 10, background: `linear-gradient(${t * 80}deg, #6ad0ff, #9a7aff, #ff7ab0)` }} />
          </div>
          <Glow x={700} y={1180} r={300} o={0.7} color="127,190,255" />
          <Figure x={480} y={1300} h={280} pose={breathe({ ...P.sitSad, head: 10, tor: 26 }, t)} glow={0.6} />
          <div style={{ position: "absolute", left: 400, top: 1225, width: 140, height: 76, borderRadius: 10, background: "#2a2f55" }} />
        </Cam>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: Math.min(0.999, sw) }}>
        <Cam s={kf(t, [[23.2, 1.06], [26.8, 1.0]])} cx={540} cy={1150} sy={1200}>
          <Grad stops={[["#121630", 0], ["#2a2a55", 55], ["#4a3a6a", 68]]} />
          <Ground y={1300} color="#141832" top="#2c3060" />
          <div style={{ position: "absolute", left: 540 - 70 + 40, top: 1210 - lift + Math.sin(t * 30) * 2, width: 140, height: 90, borderRadius: 10, background: "#c9a24a", border: "5px solid #8a6a2a",
            display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Jakarta", fontWeight: 800, fontSize: 30, color: "#2a1a00" }}>5 MINIT</div>
          <Figure x={480} y={1310} h={280} pose={breathe(lerpPose(P.push, { ...P.push, tor: 40, hip: 78, b1: 100, b2: 120, a1: 96, a2: 116 }, 0.5 + 0.5 * Math.sin(t * 4)), t)} />
          {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 560 + i * 24, top: 1050 - ((t * 60 + i * 30) % 80), width: 10, height: 14, borderRadius: "50%", background: "#bfe4ff", opacity: 0.7 }} />)}
        </Cam>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============ S5: Taha 20:132 — the ayah and its meaning over a family at prayer ============
const AYAH = "وَأۡمُرۡ أَهۡلَكَ بِٱلصَّلَوٰةِ وَٱصۡطَبِرۡ عَلَيۡهَاۖ لَا نَسۡـَٔلُكَ رِزۡقٗاۖ نَّحۡنُ نَرۡزُقُكَۗ وَٱلۡعَٰقِبَةُ لِلتَّقۡوَىٰ";
const MAKSUD = "“Dan perintahkanlah keluargamu serta umatmu mengerjakan sembahyang, dan hendaklah engkau tekun bersabar menunaikannya. Kami tidak meminta rezeki kepadamu, (bahkan) Kamilah yang memberi rezeki kepadamu. Dan (ingatlah) kesudahan yang baik adalah bagi orang-orang yang bertaqwa.”";
export const S5: React.FC<SP> = ({ t }) => {
  const card = lin(t, 27.0, 27.8, 0, 1, ease) * (1 - lin(t, 34.4, 34.9, 0, 1)), m = lin(t, 27.9, 28.7, 0, 1, ease);
  const walkK = lin(t, 26.6, 30.6, 0, 1, (v) => v), kneel = lin(t, 32.8, 33.5, 0, 1, inout);
  const fam = [[0, 300, "#ffffff"], [1, 220, "#ffe6b0"], [2, 170, "#ffe6b0"]] as const;
  return (
    <AbsoluteFill style={{ background: "#0a1026" }}>
      <Cam s={kf(t, [[26.3, 1.0], [35.0, 1.06]])} cx={540} cy={1250} sy={1350}>
        <Grad stops={[["#080c22", 0], ["#141c42", 50], ["#26305e", 66]]} />
        <Stars t={t} n={90} h={1100} o={0.8} />
        <Crescent x={860} y={760} r={46} sky="#131a3e" />
        <div style={{ position: "absolute", left: 60, top: 1040 }}><Mosque w={300} color="#0e1430" glow={0.35} /></div>
        <Ground y={1300} color="#0e1430" top="#1e2650" />
        {[0, 1, 2].map((i) => <Mat key={i} x={300 + i * 180} y={1300} w={150} />)}
        {fam.map(([i, h, c]) => {
          const tx = 375 + i * 180, x = tx - (1 - walkK) * (700 - i * 40), moving = walkK < 1;
          const p = moving ? walk(t * 5 + i) : lerpPose(P.stand, P.kneelDua, kneel);
          return <Figure key={i} x={x} y={1296} h={h} pose={breathe(p, t + i, 0.5)} color={c} glow={i === 0 ? 1 : 0.6} heart={i === 0 ? kneel : 0} />;
        })}
        <Glow x={560} y={1200} r={360} o={0.25 + 0.4 * kneel} />
        <Dust t={t} amount={0.6} n={40} rise={18} />
      </Cam>
      {/* ayah overlay */}
      <div style={{ position: "absolute", left: 50, right: 50, top: 430, padding: "30px 34px 28px", borderRadius: 26, background: "rgba(8,12,30,0.78)", border: "2px solid rgba(212,175,55,0.55)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(212,175,55,0.15)", textAlign: "center", opacity: Math.min(0.999, card), transform: `translateY(${(1 - card) * 24}px)` }}>
        <div dir="rtl" style={{ fontFamily: "AmiriQuran, Amiri", fontSize: 46, lineHeight: 2.0, color: "#fff3d6", textShadow: "0 0 18px rgba(255,220,150,0.3)" }}>{AYAH}</div>
        <div style={{ fontFamily: "Jakarta", fontWeight: 700, fontSize: 26, letterSpacing: "0.06em", color: "#d4af37", margin: "6px 0 14px" }}>[Surah Ṭā-Hā: 132]</div>
        <div style={{ fontFamily: "Jakarta", fontWeight: 500, fontSize: 29, lineHeight: 1.45, color: "#e8ecff", opacity: m }}>{MAKSUD}</div>
      </div>
    </AbsoluteFill>
  );
};

// ============ S6: the first deed to be reckoned is solat ============
export const S6: React.FC<SP> = ({ t }) => {
  const rise = lin(t, 36.4, 37.4, 0, 1, inout), flip = lin(t, 38.9, 39.5, 0, 1, inout), s = kf(t, [[34.6, 1.0], [40.3, 1.08]]);
  return (
    <AbsoluteFill style={{ background: "#120e24" }}>
      <Cam s={s} cx={540} cy={1150} sy={1220}>
        <Grad stops={[["#0e0a1e", 0], ["#2a1f45", 50], ["#4a3560", 68]]} />
        <Stars t={t} n={50} h={900} o={0.5} />
        <Glow x={540} y={900} r={420} o={0.35 + 0.5 * rise} color="255,220,150" />
        <Ground y={1300} color="#140f26" top="#2c2248" />
        {/* stack of deeds (face down) */}
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} style={{ position: "absolute", left: 540 - 150 + (i - 3) * 6, top: 1000 + i * 10, width: 300, height: 190, borderRadius: 16, background: mix("#3a2f5e", "#2a2248", i / 6), border: "3px solid #6a5a9a",
            transform: `rotate(${(i - 3) * 2}deg)` }}><div style={{ position: "absolute", inset: 18, borderRadius: 10, border: "2px dashed rgba(212,175,55,0.35)" }} /></div>
        ))}
        {/* the first card rises and turns */}
        <div style={{ position: "absolute", left: 540 - 170, top: 990 - rise * 330, width: 340, height: 220, borderRadius: 18, background: flip > 0.5 ? "#fff6e0" : "#3a2f5e", border: `4px solid ${flip > 0.5 ? "#d4af37" : "#6a5a9a"}`,
          transform: `perspective(900px) rotateY(${180 * flip + (flip > 0.5 ? 180 : 0)}deg) scale(${1 + 0.1 * rise})`, boxShadow: `0 0 ${60 * rise}px rgba(255,220,150,${0.6 * rise})`,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
          {flip > 0.5 && <><div style={{ width: 70, height: 70, borderRadius: "50%", background: "#d4af37", color: "#2a1a00", fontFamily: "Jakarta", fontWeight: 800, fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center" }}>1</div>
            <div style={{ fontFamily: "Jakarta", fontWeight: 800, fontSize: 64, letterSpacing: "0.06em", color: "#2a1a10" }}>SOLAT</div></>}
        </div>
        <Figure x={250} y={1310} h={240} pose={breathe(lerpPose(P.sad, { ...P.stand, head: -20 }, rise), t)} />
        <Dust t={t} amount={rise} n={40} rise={20} />
      </Cam>
    </AbsoluteFill>
  );
};

// ============ S7: dawn — roll out the mat and begin; no need to wait to be perfect ============
export const S7: React.FC<SP> = ({ t }) => {
  const roll = lin(t, 40.4, 41.5, 0, 1, inout), dawn = lin(t, 40.0, 46.5, 0, 1, (v) => v), pull = lin(t, 44.2, 45.6, 0, 1, inout);
  const pose = poseAt(t, [[0, walk(t * 5)], [40.6, P.stand], [42.6, P.kneelDua], [44.6, P.stand], [45.2, walk(t * 5)]], 0.5);
  const fx = t < 40.6 ? kf(t, [[40.0, 300], [40.6, 380]]) : t < 45.2 ? 380 : 380 + (t - 45.2) * 120;
  return (
    <AbsoluteFill style={{ background: "#3a3060" }}>
      <Cam s={1.12 - 0.22 * pull} cx={kf(t, [[40, 420], [44.2, 460], [46.6, 620]])} cy={1150} sy={1240}>
        <Grad stops={[[mix("#2a2a5a", "#7a8ad0", dawn), 0], [mix("#5a4a7e", "#f0b48a", dawn), 45], [mix("#e0907a", "#ffe0a8", dawn), 62]]} />
        <div style={{ position: "absolute", left: 900 - 110, top: 1060 - 260 * dawn, width: 220, height: 220, borderRadius: "50%", background: "#fff1c8", boxShadow: "0 0 160px #ffd98a", opacity: 0.4 + 0.6 * dawn }} />
        <Ridge y={1150} amp={90} color={mix("#4a3f6e", "#b98a8a", dawn)} seed={6} /><Ridge y={1220} amp={60} color={mix("#3a3058", "#8a6a7a", dawn)} seed={2} />
        <Ground y={1300} color={mix("#2a2448", "#4f8a52", dawn)} top={mix("#3a3466", "#7cc46a", dawn)} />
        {/* uneven steps ahead, toward the sun */}
        {Array.from({ length: 6 }).map((_, i) => <Stone key={i} x={560 + i * 95} y={1312 - (i % 2) * 8} w={70 + rand(i) * 30} lit={lin(t, 45.2 + i * 0.25, 45.6 + i * 0.25, 0, 1) * 0.6} />)}
        <Mat x={300} y={1306} w={170} k={roll} />
        <Figure x={fx} y={1300} h={280} pose={breathe(pose, t, 0.6)} heart={lin(t, 41.9, 42.7, 0, 1)} />
        <FlowerBed t={t} at={44.5} x0={260} x1={620} y={1300} n={24} seed={12} dur={1.2} />
        <Dust t={t} amount={0.4 + 0.6 * dawn} n={40} rise={22} />
      </Cam>
    </AbsoluteFill>
  );
};
