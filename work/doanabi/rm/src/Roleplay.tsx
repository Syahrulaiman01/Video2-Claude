// Role-play scenes: a modern, faceless glowing figure lives each situation, then turns to du'a.
// Never a depiction of any prophet: the prophets appear only by name on the cards that follow.
import React from "react";
import { AbsoluteFill } from "remotion";
import { lin, rand } from "./brand";
import { Dust, ease, inout, mix } from "./kit";
import { Figure, P, Pose, lerpPose, walk } from "./fig";
import { Bench, City, Flower, Glow, Grad, Ground, Rain, Spot, Stars, Tree } from "./env";

export const GROUND = 1390;
const poseAt = (u: number, keys: [number, Pose][], d = 0.45): Pose => {
  let p = keys[0][1];
  for (let i = 1; i < keys.length; i++) if (u >= keys[i][0]) p = lerpPose(keys[i - 1][1], keys[i][1], lin(u, keys[i][0], keys[i][0] + d, 0, 1, inout)); else break;
  return p;
};
const br = (p: Pose, t: number, a = 1): Pose => ({ ...p, tor: p.tor + Math.sin(t * 1.6) * 1.2 * a, head: (p.head ?? 0) + Math.sin(t * 1.1) * 1.5 * a });
const cl = (o: number) => Math.min(0.999, Math.max(0, o));
export const DUA_AT = 3.6;   // every scene: the figure turns to du'a here
const DUA: Pose = P.kneelDua;
const SITDUA: Pose = { ...P.sit, a1: 40, a2: 150, b1: 46, b2: 156, head: -8 };
const ARGUE: Pose = { tor: -4, hip: 91, a1: -10, a2: -6, b1: 70, b2: 40, l1: -12, l2: -12, r1: 10, r2: 8, head: -6 };
const PUSH: Pose = { ...P.push };
const HOLD: Pose = { ...P.sit, b1: 50, b2: 96, a1: 44, a2: 100, head: 22 };

// light from above + dust that every scene ends with
const Answer: React.FC<{ u: number; t: number; x?: number }> = ({ u, t, x = 540 }) => {
  const k = lin(u, DUA_AT, DUA_AT + 1.0, 0, 1, ease);
  return <>{k > 0 && <><Spot x={x} y0={-100} y1={GROUND + 10} w0={140} w1={560} o={0.85 * k} /><Glow x={x} y={GROUND - 160} r={260} o={0.6 * k} color="255,214,140" /></>}
    <Dust t={t} amount={0.15 + 0.7 * k} n={40} rise={22} /></>;
};
const Stage: React.FC<{ u: number; bg: string; children: React.ReactNode }> = ({ u, bg, children }) => (
  <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>
    <AbsoluteFill style={{ transform: `scale(${1.0 + 0.09 * lin(u, 0, 13.5, 0, 1, (x) => x)})`, transformOrigin: "50% 70%" }}>{children}</AbsoluteFill>
  </AbsoluteFill>
);
const Paper: React.FC<{ x: number; y: number; r: number; k: number; label: string; c?: string }> = ({ x, y, r, k, label, c = "#ff6b6b" }) => k <= 0 ? null : (
  <div style={{ position: "absolute", left: x - 70, top: y - 90, width: 140, height: 180, borderRadius: 10, background: "#f6f1e6", transform: `rotate(${r}deg) scale(${0.6 + 0.4 * Math.min(1, k)})`, opacity: cl(k * 1.5),
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)", padding: 16 }}>
    {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ height: 8, width: `${90 - i * 9}%`, background: "#c9c2b0", borderRadius: 4, marginBottom: 12 }} />)}
    <div style={{ position: "absolute", left: 10, right: 10, top: 96, textAlign: "center", border: `4px solid ${c}`, color: c, borderRadius: 8, fontFamily: "Jakarta", fontWeight: 800, fontSize: 24, transform: "rotate(-12deg)", padding: "4px 0" }}>{label}</div>
  </div>
);
const HeartShape: React.FC<{ x: number; y: number; s: number; split: number; heal: number }> = ({ x, y, s, split, heal }) => (
  <svg width={200 * s} height={180 * s} viewBox="-100 -90 200 180" style={{ position: "absolute", left: x - 100 * s, top: y - 90 * s, overflow: "visible", filter: `drop-shadow(0 0 ${20 + 30 * heal}px rgba(255,${120 + 90 * heal},${120 - 40 * heal},0.7))` }}>
    <g transform={`translate(${-split * 22} ${split * 6}) rotate(${-split * 10})`}><path d="M0 -40 C-20 -80 -90 -70 -90 -18 C-90 30 -30 60 0 84 L-14 40 L10 10 L-12 -18Z" fill={mix("#e0465a", "#ffcf5a", heal)} /></g>
    <g transform={`translate(${split * 22} ${split * 6}) rotate(${split * 10})`}><path d="M0 -40 C20 -80 90 -70 90 -18 C90 30 30 60 0 84 L-14 40 L10 10 L-12 -18Z" fill={mix("#c83a50", "#ffd76a", heal)} /></g>
    {heal > 0 && <path d="M0 -40 L-12 -18 L10 10 L-14 40 L0 84" stroke="#fff3c4" strokeWidth={6} fill="none" opacity={heal} />}
  </svg>
);

// 1 — Terbuat silap: harsh words, a friend walks away
const S_Adam: React.FC<{ t: number; u: number }> = ({ t, u }) => {
  const away = lin(u, 1.3, 3.4, 0, 1, (v) => v), shout = lin(u, 0.3, 0.6, 0, 1, ease) * (1 - lin(u, 1.4, 1.7, 0, 1));
  const me = poseAt(u, [[0, P.stand], [0.3, ARGUE], [1.6, P.sad], [DUA_AT, DUA]], 0.6);
  return <Stage u={u} bg="#2a2244">
    <Grad stops={[["#1e1a3a", 0], ["#4a3466", 52], ["#a8606a", 72]]} />
    <City base={1200} color="#2a2448" win="#ffd27a" seed={3} lit={0.35} />
    <Ground y={GROUND} color="#1a1530" top="#2e2550" />
    <Answer u={u} t={t} x={430} />
    <Figure x={430} y={GROUND} h={330} pose={br(me, t)} heart={lin(u, DUA_AT + 0.8, DUA_AT + 1.6, 0.3, 1)} />
    {shout > 0 && <div style={{ position: "absolute", left: 490, top: 960, padding: "14px 30px", background: "#ff6b6b", color: "#fff", fontFamily: "Jakarta", fontWeight: 800, fontSize: 56, borderRadius: 18,
      transform: `scale(${0.6 + 0.4 * shout}) rotate(-4deg)`, opacity: cl(shout), clipPath: "polygon(0 0,100% 0,100% 80%,30% 80%,16% 100%,18% 80%,0 80%)", paddingBottom: 40 }}>!#@%!</div>}
    <div style={{ position: "absolute", left: 720 + away * 420, top: GROUND, width: 0, height: 0, transform: `scaleX(${Math.cos(Math.PI * lin(u, 1.15, 1.45, 0, 1, inout))})` }}>
      <Figure x={0} y={0} h={315} pose={br(lerpPose({ ...P.sad, head: -4 }, walk(u * 6, 0.8), lin(u, 1.3, 1.6, 0, 1)), t)} color="#ffe6b0" glow={0.35} flip />
    </div>
  </Stage>;
};
// 2 — Rasa terperangkap: the walls close in, then a crack of light
const S_Yunus: React.FC<{ t: number; u: number }> = ({ t, u }) => {
  const close = lin(u, 0, 3.2, 0, 1, inout), open = lin(u, DUA_AT, DUA_AT + 1.4, 0, 1, ease), w = 320 * close * (1 - 0.35 * open);
  const me = poseAt(u, [[0, P.stand], [1.0, P.sad], [2.4, { ...DUA, a1: 60, a2: 170, b1: 64, b2: 172, head: 28 }], [DUA_AT, DUA]], 0.7);
  return <Stage u={u} bg="#070b18">
    <Grad stops={[["#05070f", 0], ["#0d1430", 60], ["#141c3e", 80]]} />
    <Ground y={GROUND} color="#080b18" top="#151b38" />
    <Answer u={u} t={t} />
    <Figure x={540} y={GROUND} h={320} pose={br(me, t, 0.5)} heart={lin(u, DUA_AT + 0.8, DUA_AT + 1.6, 0.25, 1)} />
    {[0, 1].map((side) => <div key={side} style={{ position: "absolute", top: 0, bottom: 0, [side ? "right" : "left"]: 0, width: 60 + w, background: "linear-gradient(90deg, #0a0e1e, #1a2244)",
      boxShadow: "0 0 60px rgba(0,0,0,0.8)", borderLeft: side ? "4px solid #2a3460" : undefined, borderRight: side ? undefined : "4px solid #2a3460" }} />)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 380 + 260 * close * (1 - open), background: "linear-gradient(180deg, #05070f, #121a38)", borderBottom: "4px solid #2a3460" }}>
      {open > 0 && <div style={{ position: "absolute", left: 540 - 8 - 60 * open, width: 16 + 120 * open, bottom: -4, height: 40 + 300 * open, background: "#fff1c4", boxShadow: "0 0 60px #ffd27a", clipPath: "polygon(40% 0,60% 0,100% 100%,0 100%)" }} />}
    </div>
  </Stage>;
};
// 3 — Perlukan rezeki: rejections in the rain, a bench under a tree
const S_Musa: React.FC<{ t: number; u: number }> = ({ t, u }) => {
  const walkK = lin(u, 0, 2.4, 0, 1, (v) => v), x = 160 + 460 * walkK, sitK = lin(u, 2.4, 2.9, 0, 1, inout);
  const W0 = { ...walk(Math.min(u, 2.4) * 5, 0.7 * (1 - lin(u, 2.1, 2.4, 0, 1))), head: 14, tor: 10 };
  const me = u < DUA_AT ? lerpPose(W0, P.sitSad, sitK) : lerpPose(P.sitSad, SITDUA, lin(u, DUA_AT, DUA_AT + 0.6, 0, 1, inout));
  const rain = 1 - lin(u, DUA_AT + 0.4, DUA_AT + 1.8, 0, 1), warm = lin(u, DUA_AT + 0.5, DUA_AT + 1.8, 0, 1);
  return <Stage u={u} bg="#101a30">
    <Grad stops={[[mix("#0e1628", "#3a2c4a", warm), 0], [mix("#1e2a48", "#a8706a", warm), 60], [mix("#2a3658", "#f0b07a", warm), 76]]} />
    <City base={1230} color="#18213a" win="#ffd27a" seed={8} lit={0.25 + 0.5 * warm} />
    <Ground y={GROUND} color="#121a2e" top="#232e4e" />
    <Tree x={700} y={GROUND} s={1.6} c1="#2f5a46" c2="#3e6e56" sway={Math.sin(t) * 2} />
    <Bench x={640} y={GROUND} s={1.2} />
    <Answer u={u} t={t} x={620} />
    <Figure x={x} y={GROUND} h={320} pose={br(me, t, 0.5)} heart={lin(u, DUA_AT + 0.8, DUA_AT + 1.6, 0.25, 1)} />
    {[0.4, 1.1, 1.8].map((a, i) => <Paper key={i} x={260 + i * 280} y={820 - i * 30} r={[-10, 6, -4][i]} k={lin(u, a, a + 0.3, 0, 1, ease) * (1 - lin(u, 2.6, 3.0, 0, 1))} label="DITOLAK" />)}
    <Rain t={t} n={110} o={0.8 * rain} />
  </Stage>;
};
// 4 — Rasa kalah: the boulder rolls back, again and again
const S_Nuh: React.FC<{ t: number; u: number }> = ({ t, u }) => {
  const cyc = (v: number) => { const c = Math.max(0, v) % 1.6; return c < 1.1 ? c / 1.1 : 1 - (c - 1.1) / 0.5; }, p = u < 3.2 ? cyc(u) * 0.55 : lin(u, 3.2, 3.5, cyc(3.2) * 0.55, 0, ease);
  const slope = (q: number) => [180 + q * 640, GROUND - q * 360] as const, [bx, by] = slope(p + 0.12), [fx, fy] = slope(p);
  const me = lerpPose(br({ ...PUSH, tor: 40 }, t), poseAt(u, [[3.3, P.sad], [DUA_AT, DUA]], 0.5), lin(u, 3.05, 3.4, 0, 1));
  const away = lin(u, 1.0, 2.6, 0, 1);
  return <Stage u={u} bg="#2a2240">
    <Grad stops={[["#1c1838", 0], ["#3e2e5a", 50], ["#8a5a6a", 72]]} />
    <Stars t={t} n={30} h={700} o={0.5} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><path d={`M-20 ${GROUND} L860 ${GROUND - 420} L1100 ${GROUND - 420} L1100 1920 L-20 1920Z`} fill="#241d40" /></svg>
    <Ground y={GROUND} color="#1a1530" top="#2e2550" />
    {[880, 960, 1030].map((x, i) => <Figure key={i} x={x} y={GROUND - 420} h={220} pose={P.stand} color="#4a5a8a" glow={0} flip={away < 0.5 + i * 0.1} o={0.9} />)}
    <Answer u={u} t={t} x={fx - 50} />
    <div style={{ position: "absolute", left: bx - 90, top: by - 175, width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #8a8da0, #565a6c)", transform: `rotate(${p * 600}deg)` }} />
    <Figure x={fx - 50} y={fy} h={300} pose={me} heart={lin(u, DUA_AT + 0.8, DUA_AT + 1.6, 0.25, 1)} />
  </Stage>;
};
// 5 — Sakit: a hospital bed, a heartbeat line, then flowers by the window
const S_Ayyub: React.FC<{ t: number; u: number }> = ({ t, u }) => {
  const up = lin(u, DUA_AT - 0.4, DUA_AT + 0.4, 0, 1, inout), bloom = lin(u, DUA_AT + 0.6, DUA_AT + 2.0, 0, 1);
  return <Stage u={u} bg="#16203a">
    <Grad stops={[["#141c34", 0], ["#1e2a4a", 60], ["#243154", 100]]} />
    <div style={{ position: "absolute", left: 640, top: 520, width: 300, height: 360, borderRadius: 16, border: "10px solid #2e3a60", background: mix("#0e1830", "#f4c28a", bloom * 0.8), boxShadow: `0 0 ${80 * bloom}px rgba(255,200,120,0.5)` }} />
    <Ground y={GROUND} color="#121a30" top="#1e2848" />
    {/* monitor with heartbeat */}
    <div style={{ position: "absolute", left: 120, top: 720, width: 240, height: 160, borderRadius: 14, background: "#0a1222", border: "6px solid #3a4670" }}>
      <svg width={228} height={148} viewBox="0 0 228 148"><path d={Array.from({ length: 58 }).map((_, i) => { const x = i * 4, ph = (i * 4 / 228 + t * 0.6) % 1; const y = 74 - (ph > 0.42 && ph < 0.46 ? 50 : ph > 0.46 && ph < 0.5 ? -30 : 0); return `${i ? "L" : "M"}${x} ${y}`; }).join(" ")} stroke="#7fe0a0" strokeWidth={4} fill="none" /></svg>
    </div>
    <div style={{ position: "absolute", left: 236, top: 880, width: 8, height: 510, background: "#3a4670" }} />
    {/* drip stand */}
    <div style={{ position: "absolute", left: 880, top: 900, width: 6, height: 490, background: "#5a6690" }} /><div style={{ position: "absolute", left: 856, top: 900, width: 54, height: 80, borderRadius: 12, background: "rgba(180,220,255,0.6)" }} />
    {/* bed */}
    <div style={{ position: "absolute", left: 280, top: 1210, width: 560, height: 60, borderRadius: 14, background: "#5a6a9a" }} />
    <div style={{ position: "absolute", left: 300, top: 1270, width: 12, height: 120, background: "#8a96b8" }} /><div style={{ position: "absolute", left: 810, top: 1270, width: 12, height: 120, background: "#8a96b8" }} />
    <Answer u={u} t={t} x={560} />
    {/* lying → sitting up with hands raised */}
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${560 - 40 * (1 - up)}px, ${1220 - 10 * up}px) rotate(${-90 * (1 - up)}deg)`, transformOrigin: "0 0" }}>
      <Figure x={0} y={0} h={300} pose={br(lerpPose({ ...P.stand, head: 8 }, SITDUA, up), t, 0.4)} heart={lin(u, DUA_AT + 0.8, DUA_AT + 1.6, 0.25, 1)} />
    </div>
    <div style={{ position: "absolute", left: 220, top: 1140, width: 200, height: 70, borderRadius: 30, background: "#8fa0cc" }} />
    {[0, 1, 2, 3].map((i) => <Flower key={i} x={700 + i * 40} y={1060 - (i % 2) * 20} s={1} c={["#ff9ab3", "#ffd166", "#c7a2ff", "#ffffff"][i]} k={lin(bloom, i * 0.15, i * 0.15 + 0.5, 0, 1)} />)}
    <div style={{ position: "absolute", left: 690, top: 1060, width: 180, height: 70, borderRadius: "0 0 30px 30px", background: "#c9a24a" }} />
  </Stage>;
};
// 6 — Takut: towering shadows of worry shrink into flowers
const S_Ibrahim: React.FC<{ t: number; u: number }> = ({ t, u }) => {
  const grow = lin(u, 0.2, 2.8, 0, 1, inout), shrink = lin(u, DUA_AT + 0.3, DUA_AT + 1.6, 0, 1, inout);
  const fears = [[150, "?"], [360, "RM"], [720, "!"], [930, "⏰"]] as const;
  const me = poseAt(u, [[0, P.stand], [1.0, { ...P.stop, head: 10 }], [2.4, { ...P.sad, a1: 60, a2: 160, b1: 64, b2: 166, head: 30 }], [DUA_AT, DUA]], 0.6);
  return <Stage u={u} bg="#1a1230">
    <Grad stops={[["#120c24", 0], [mix("#3a1e3a", "#4a3a6a", shrink), 50], [mix("#7a2e3a", "#e0907a", shrink), 74]]} />
    <Ground y={GROUND} color="#160f28" top="#2a1e44" />
    {fears.map(([x, s], i) => {
      const h = (360 + i * 60) * (0.3 + 0.7 * grow) * (1 - shrink), wob = Math.sin(t * 2 + i) * 8;
      return <React.Fragment key={i}>
        {h > 4 && <div style={{ position: "absolute", left: x - 110 - wob, top: GROUND - h, width: 220, height: h, borderRadius: "110px 110px 20px 20px", background: "linear-gradient(180deg, #2a0f20, #12081a)", boxShadow: "0 0 50px rgba(255,60,60,0.25)",
          display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 40, fontFamily: "Jakarta", fontWeight: 800, fontSize: 70 * (0.4 + 0.6 * grow), color: "rgba(255,107,107,0.85)" }}>{s}</div>}
        <Flower x={x} y={GROUND} s={1.4} c={["#ff9ab3", "#ffd166", "#c7a2ff", "#ffffff"][i]} k={lin(shrink, 0.5 + i * 0.1, 0.9 + i * 0.1, 0, 1)} />
      </React.Fragment>;
    })}
    <Answer u={u} t={t} />
    <Figure x={540} y={GROUND} h={300} pose={br(me, t + (u < DUA_AT ? Math.sin(t * 30) * 0.05 : 0), 0.6)} heart={lin(u, DUA_AT + 0.8, DUA_AT + 1.6, 0.25, 1)} />
  </Stage>;
};
// 7 — Menanti yang mustahil: watering a bare pot, day after day — then it blooms
const S_Zakaria: React.FC<{ t: number; u: number }> = ({ t, u }) => {
  const day = Math.max(1, Math.round(lin(u, 0.2, 3.2, 1, 365, (v) => v * v))), sprout = lin(u, DUA_AT + 0.6, DUA_AT + 2.0, 0, 1, ease);
  const me = poseAt(u, [[0, { ...P.reach, tor: 30, head: 20, b1: 80, b2: 110 }], [2.6, P.sad], [DUA_AT, DUA]], 0.6);
  return <Stage u={u} bg="#2a2040">
    <Grad stops={[["#1e1838", 0], [mix("#4a3466", "#6a4a7a", sprout), 50], [mix("#9a6070", "#f2b47a", sprout), 72]]} />
    <Ground y={GROUND} color="#1c1636" top="#30285a" />
    {/* calendar */}
    <div style={{ position: "absolute", left: 700, top: 760, width: 230, height: 230, borderRadius: 20, background: "#f6f1e6", boxShadow: "0 12px 30px rgba(0,0,0,0.4)", overflow: "hidden", opacity: cl(1 - lin(u, DUA_AT + 0.3, DUA_AT + 0.9, 0, 1)) }}>
      <div style={{ height: 60, background: "#e0465a", color: "#fff", fontFamily: "Jakarta", fontWeight: 800, fontSize: 30, textAlign: "center", lineHeight: "60px" }}>HARI KE</div>
      <div style={{ fontFamily: "Jakarta", fontWeight: 800, fontSize: 96, color: "#2a2040", textAlign: "center", lineHeight: "160px" }}>{day}</div>
    </div>
    <Answer u={u} t={t} x={480} />
    {/* pot + sprout */}
    <svg width={260} height={420} viewBox="-130 -340 260 420" style={{ position: "absolute", left: 620 - 130, top: GROUND - 340, overflow: "visible" }}>
      <path d={`M0 -40 C0 ${-40 - 140 * sprout} ${-10} ${-60 - 160 * sprout} 0 ${-40 - 220 * sprout}`} stroke="#6aa86f" strokeWidth={8} fill="none" />
      {sprout > 0.3 && <><ellipse cx={-34} cy={-40 - 120 * sprout} rx={34 * sprout} ry={14 * sprout} fill="#7ec48a" transform={`rotate(-30 -34 ${-40 - 120 * sprout})`} /><ellipse cx={34} cy={-40 - 160 * sprout} rx={34 * sprout} ry={14 * sprout} fill="#7ec48a" transform={`rotate(30 34 ${-40 - 160 * sprout})`} /></>}
      {sprout > 0.6 && <g transform={`translate(0 ${-40 - 220 * sprout}) scale(${lin(sprout, 0.6, 1, 0, 1.6)})`}>{[0, 1, 2, 3, 4].map((p) => <circle key={p} cx={Math.cos(p * 1.256) * 14} cy={Math.sin(p * 1.256) * 14} r={12} fill="#ff9ab3" />)}<circle r={9} fill="#ffd166" /></g>}
      <path d="M-70 -40 L70 -40 L52 40 L-52 40Z" fill="#b8673a" /><rect x={-78} y={-52} width={156} height={20} rx={6} fill="#c9784a" />
    </svg>
    {u < 2.6 && [0, 1, 2, 3, 4].map((i) => { const p = ((u * 2 + i / 5) % 1); return <div key={i} style={{ position: "absolute", left: 590 + i * 6, top: GROUND - 330 + p * 120, width: 8, height: 14, borderRadius: 6, background: "#8fd0ef", opacity: 1 - p }} />; })}
    <Figure x={480} y={GROUND} h={310} pose={br(me, t, 0.5)} heart={lin(u, DUA_AT + 0.8, DUA_AT + 1.6, 0.25, 1)} />
  </Stage>;
};
// 8 — Hati hancur: alone with a photo frame, a broken heart mended in gold
const S_Yaakub: React.FC<{ t: number; u: number }> = ({ t, u }) => {
  const split = lin(u, 0.6, 1.6, 0, 1, ease) * (1 - lin(u, DUA_AT + 0.5, DUA_AT + 1.4, 0, 1, inout)), heal = lin(u, DUA_AT + 0.6, DUA_AT + 1.6, 0, 1);
  const me = poseAt(u, [[0, HOLD], [2.2, P.cry], [DUA_AT, SITDUA]], 0.6);
  return <Stage u={u} bg="#121a32">
    <Grad stops={[["#0c1226", 0], [mix("#1c2648", "#3a3466", heal), 56], [mix("#2a3460", "#c98a7a", heal), 76]]} />
    <Stars t={t} n={50} h={900} o={0.6} />
    <Ground y={GROUND} color="#0e1428" top="#1c2648" />
    <Bench x={520} y={GROUND} s={1.2} />
    <Answer u={u} t={t} x={500} />
    <Figure x={500} y={GROUND} h={320} pose={br(me, t, 0.5)} heart={0} />
    {u < 2.4 && <div style={{ position: "absolute", left: 540, top: 1120, width: 80, height: 96, borderRadius: 6, background: "#c9a24a", padding: 8, opacity: cl(1 - lin(u, 2.0, 2.4, 0, 1)), transform: "rotate(-8deg)" }}>
      <div style={{ width: "100%", height: "100%", background: "#8fb3d9", borderRadius: 3, display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 6, paddingBottom: 6 }}>
        <div style={{ width: 16, height: 40, borderRadius: 8, background: "#fff" }} /><div style={{ width: 12, height: 28, borderRadius: 6, background: "#fff" }} /></div></div>}
    <HeartShape x={760} y={880} s={1.1} split={split} heal={heal} />
  </Stage>;
};
export const SCENES = [S_Adam, S_Yunus, S_Musa, S_Nuh, S_Ayyub, S_Ibrahim, S_Zakaria, S_Yaakub];
export const _r = rand;
