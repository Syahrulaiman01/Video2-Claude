// "Hati Yang Kembali Bersinar" — vector role play + istighfar. A heart gathers black spots with each sin,
// then every "Astaghfirullah" drips light from the words onto it, until it shines like a mirror.
// Faceless modern figures only. Hadith: at-Tirmizi 3334 / Ibnu Majah 4244 (Arabic to be checked by an ustaz).
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FPS, lin, rand, sp, useFonts } from "./brand";
import { Dust, ease, inout, mix } from "./kit";
import { Figure, P, Pose, lerpPose, walk } from "./fig";
import { Glow, Grad, Ground, Rain, Spot, Stars, City, Crescent } from "./env";
import { Outro } from "./Outro";
import TJ from "./timing.json";
const T = TJ as unknown as Record<string, number> & { U: number[]; DR: number[][]; SIN: number[] };
export const DURATION = T.END;
const GOLD = "#f2c14e", GOLD2 = "#ffe08a", CREAM = "#fff6e0", RED = "#ff6b6b", TEAL = "#8fe3d0", INK = "#070b18";
const cl = (o: number) => Math.min(0.999, Math.max(0, o));
const ap = (t: number, at: number, d = 0.45) => lin(t, at, at + d, 0, 1, ease);
const rise = (k: number, px = 26): React.CSSProperties => ({ opacity: cl(k), transform: `translateY(${(1 - k) * px}px)` });
const JK: React.CSSProperties = { fontFamily: "Jakarta", fontWeight: 800 };
const GROUND = 1390;
const poseAt = (u: number, keys: [number, Pose][], d = 0.45): Pose => {
  let p = keys[0][1];
  for (let i = 1; i < keys.length; i++) if (u >= keys[i][0]) p = lerpPose(keys[i - 1][1], keys[i][1], lin(u, keys[i][0], keys[i][0] + d, 0, 1, inout)); else break;
  return p;
};
const br = (p: Pose, t: number, a = 1): Pose => ({ ...p, tor: p.tor + Math.sin(t * 1.6) * 1.2 * a, head: (p.head ?? 0) + Math.sin(t * 1.1) * 1.5 * a });
const ARGUE: Pose = { tor: -4, hip: 91, a1: -10, a2: -6, b1: 70, b2: 40, l1: -12, l2: -12, r1: 10, r2: 8, head: -6 };
const PHONE: Pose = { ...P.sit, a1: 34, a2: 120, b1: 40, b2: 126, head: 26, tor: 12 };
const WHISPER: Pose = { ...P.stand, tor: 14, head: 18, b1: 40, b2: 150, a1: -6, a2: -4 };

// ---------- the heart: dark = 0 (clean, shining) … 1 (covered in black) ----------
const HP = "M0 78 C-64 34 -104 0 -104 -42 C-104 -84 -62 -104 -32 -98 C-14 -94 -4 -82 0 -70 C4 -82 14 -94 32 -98 C62 -104 104 -84 104 -42 C104 0 64 34 0 78Z";
const SPOTS = Array.from({ length: 16 }).map((_, i) => ({ x: -78 + rand(i * 3 + 1) * 156, y: -80 + rand(i * 3 + 2) * 130, r: 10 + rand(i * 3 + 3) * 22, th: (i + 1) / 17 }));
const blob = (r: number, s: number) => {   // smooth ink blot: a closed curve through jittered points
  const pts = Array.from({ length: 10 }).map((_, k) => { const a = (k / 10) * Math.PI * 2, rr = r * (0.7 + 0.55 * rand(s * 11 + k)); return [Math.cos(a) * rr, Math.sin(a) * rr]; });
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M${mid(pts[9], pts[0]).map((v) => v.toFixed(1)).join(" ")}`;
  pts.forEach((p, k) => { const m = mid(p, pts[(k + 1) % 10]); d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`; });
  return d + "Z";
};
let HID = 0;
const Heart: React.FC<{ x: number; y: number; s: number; dark: number; t: number; shine?: number; id: string }> = ({ x, y, s, dark, t, shine = 0, id }) => {
  const clean = 1 - dark, beat = 1 + 0.025 * Math.max(0, Math.sin(t * 5.2)) * (0.3 + 0.7 * clean);
  return (
    <svg width={240 * s} height={220 * s} viewBox="-120 -112 240 220" style={{ position: "absolute", left: x - 120 * s, top: y - 112 * s, overflow: "visible", transform: `scale(${beat})`,
      filter: `drop-shadow(0 0 ${8 + 40 * clean * clean}px rgba(255,226,160,${0.15 + 0.75 * clean * clean}))` }}>
      <defs>
        <clipPath id={`hc${id}`}><path d={HP} /></clipPath>
        <radialGradient id={`hg${id}`} cx="40%" cy="30%" r="80%"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#fff3d0" /><stop offset="1" stopColor="#f0c860" /></radialGradient>
        <radialGradient id={`hr${id}`} cx="45%" cy="35%" r="80%"><stop offset="0" stopColor="#3a3a44" /><stop offset="1" stopColor="#0a0a10" /></radialGradient>
        <linearGradient id={`hs${id}`} x1="0" x2="1"><stop offset="0" stopColor="rgba(255,255,255,0)" /><stop offset="0.5" stopColor="rgba(255,255,255,0.9)" /><stop offset="1" stopColor="rgba(255,255,255,0)" /></linearGradient>
      </defs>
      <path d={HP} fill={`url(#hg${id})`} />
      <g clipPath={`url(#hc${id})`}>
        <rect x={-120} y={-112} width={240} height={220} fill={`url(#hr${id})`} opacity={Math.min(1, Math.max(0, (dark - 0.35) / 0.55)) * 0.95} />
        {SPOTS.map((p, i) => { const k = Math.min(1, Math.max(0, (dark - p.th + 0.04) * 10)); return k > 0 ? <path key={i} d={blob(p.r, i)} transform={`translate(${p.x} ${p.y}) scale(${k})`} fill="#14141c" opacity={0.94} /> : null; })}
        {shine > 0 && shine < 1 && <rect x={-200 + shine * 400} y={-120} width={70} height={240} fill={`url(#hs${id})`} transform="rotate(18)" />}
        <ellipse cx={-48} cy={-62} rx={22} ry={12} fill="#fff" opacity={0.25 + 0.6 * clean} transform="rotate(-30 -48 -62)" />
      </g>
      <path d={HP} fill="none" stroke={mix("#3a3a46", GOLD2, clean)} strokeWidth={4} />
    </svg>
  );
};
const darkAt = (t: number) => {
  let d = 0.03;
  T.SIN.forEach((a, i) => { d += 0.15 * lin(t, a, a + 0.4, 0, 1, ease); });
  d += 0.52 * lin(t, T.rp4 + 0.5, T.rp4 + 3.6, 0, 1, inout);   // the spots spread until the heart is covered
  T.DR.forEach((ds) => { d -= (1 / 8) * lin(t, T.SA + ds[0] - 0.05, T.SA + ds[0] + 0.5, 0, 1, ease); });
  return Math.max(0, Math.min(1, d));
};
// a black drop falls onto the small heart (sin)
const InkDrop: React.FC<{ t: number; at: number; x: number; y0: number; y1: number }> = ({ t, at, x, y0, y1 }) => {
  const k = lin(t, at - 0.55, at, 0, 1, (v) => v * v); if (t < at - 0.55 || t > at + 0.5) return null;
  const sp1 = lin(t, at, at + 0.4, 0, 1, ease);
  return <>{t < at && <div style={{ position: "absolute", left: x - 12, top: y0 + (y1 - y0) * k, width: 24, height: 34, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#111118", boxShadow: "0 0 10px rgba(0,0,0,0.6)" }} />}
    {t >= at && <div style={{ position: "absolute", left: x - 40 * sp1, top: y1 - 10 * sp1, width: 80 * sp1, height: 20 * sp1, borderRadius: "50%", border: "3px solid rgba(20,20,28,0.8)", opacity: 1 - sp1 }} />}</>;
};
const Chip: React.FC<{ k: number; children: React.ReactNode; top?: number; red?: boolean }> = ({ k, children, top = 178, red }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...rise(k) }}>
    <span style={{ display: "inline-block", padding: "10px 30px", borderRadius: 999, ...JK, fontSize: 34, letterSpacing: "0.14em", color: red ? "#fff" : GOLD2, background: red ? "rgba(200,60,70,0.85)" : "rgba(10,20,48,0.75)", border: `2px solid ${red ? "#ff8a8a" : GOLD}` }}>{children}</span>
  </div>
);
const Line: React.FC<{ t: number; at: number; children: React.ReactNode; top: number; size?: number; exit?: number; color?: string }> = ({ t, at, children, top, size = 50, exit, color = CREAM }) => (
  <div style={{ position: "absolute", top, left: 60, right: 60, textAlign: "center", ...JK, fontSize: size, lineHeight: 1.2, color, textShadow: "0 6px 26px rgba(0,0,0,0.7)", ...rise(ap(t, at, 0.6) * (exit ? 1 - lin(t, exit - 0.4, exit, 0, 1) : 1)) }}>{children}</div>
);
const Stage: React.FC<{ u: number; children: React.ReactNode }> = ({ u, children }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}><AbsoluteFill style={{ transform: `scale(${1.02 + 0.05 * lin(u, 0, 4.5, 0, 1, (x) => x)})`, transformOrigin: "50% 70%" }}>{children}</AbsoluteFill></AbsoluteFill>
);
const Room: React.FC<{ t: number; moon?: number }> = ({ t, moon = 1 }) => <>
  <Grad stops={[["#0a1024", 0], ["#141c3a", 60], ["#1a2246", 80]]} />
  <div style={{ position: "absolute", left: 620, top: 520, width: 300, height: 400, borderRadius: "150px 150px 8px 8px", overflow: "hidden", border: "8px solid #3a4470" }}>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #0b1438, #26305e)" }} />
    <Stars t={t} n={18} h={400} o={0.8} />
    <Crescent x={200} y={110} r={42} sky="#101a44" o={moon} />
    <svg width={300} height={160} style={{ position: "absolute", left: 0, bottom: 0 }} viewBox="0 0 300 160"><path d="M60 160 V100 Q60 60 110 50 Q160 60 160 100 V160Z M190 160 V70 h12 V160Z M40 160 V80 h10 V160Z" fill="#070d24" /></svg>
  </div>
  <Ground y={GROUND} color="#0c1128" top="#1c2448" />
</>;

// ---------- role play ----------
const Rp1: React.FC<{ t: number }> = ({ t }) => {   // LALAI: the azan calls, the phone keeps scrolling
  const u = t - T.rp1, wave = (u * 0.8) % 1;
  return <Stage u={u}><Room t={t} />
    {[0, 1, 2].map((i) => { const r = ((u * 0.7 + i / 3) % 1); return <div key={i} style={{ position: "absolute", left: 770 - 120 * r, top: 760 - 120 * r, width: 240 * r, height: 240 * r, borderRadius: "50%", border: `3px solid ${GOLD2}`, opacity: (1 - r) * 0.7 }} />; })}
    <div style={{ position: "absolute", left: 600, top: 940, width: 340, textAlign: "center", ...JK, fontSize: 30, color: GOLD2, opacity: cl(ap(t, T.rp1 + 0.3)) }}>Azan Subuh…</div>
    <div style={{ position: "absolute", left: 180, top: GROUND - 120, width: 330, height: 120, borderRadius: 18, background: "#3a4a7a" }} /><div style={{ position: "absolute", left: 170, top: GROUND - 150, width: 110, height: 50, borderRadius: 20, background: "#6a7aaa" }} />
    <Figure x={360} y={GROUND - 118} h={300} pose={br(PHONE, t)} />
    <div style={{ position: "absolute", left: 420, top: GROUND - 300, width: 46, height: 76, borderRadius: 9, background: "linear-gradient(180deg, #bfe4ff, #6aa8ff)", boxShadow: "0 0 50px 18px rgba(120,180,255,0.45)", transform: "rotate(-20deg)" }} />
    <div style={{ position: "absolute", left: 470, top: GROUND - 380 - (u * 60) % 60, ...JK, fontSize: 34, color: "rgba(191,228,255,0.7)" }}>⇡</div>
    <Dust t={t} amount={0.2} n={20} />
  </Stage>;
};
const Rp2: React.FC<{ t: number }> = ({ t }) => {   // KATA KASAR: harsh words, a friend walks away
  const u = t - T.rp2, away = lin(u, 1.6, 4.0, 0, 1, (v) => v), shout = lin(u, 0.6, 0.9, 0, 1, ease) * (1 - lin(u, 1.7, 2.0, 0, 1));
  const me = poseAt(u, [[0, P.stand], [0.6, ARGUE], [2.2, P.sad]], 0.6);
  return <Stage u={u}>
    <Grad stops={[["#1e1a3a", 0], ["#4a3466", 52], ["#a8606a", 72]]} />
    <City base={1200} color="#2a2448" win="#ffd27a" seed={5} lit={0.35} />
    <Ground y={GROUND} color="#1a1530" top="#2e2550" />
    <Figure x={430} y={GROUND} h={330} pose={br(me, t)} />
    {shout > 0 && <div style={{ position: "absolute", left: 490, top: 960, padding: "14px 30px 40px", background: RED, color: "#fff", ...JK, fontSize: 56, borderRadius: 18,
      transform: `scale(${0.6 + 0.4 * shout}) rotate(-4deg)`, opacity: cl(shout), clipPath: "polygon(0 0,100% 0,100% 80%,30% 80%,16% 100%,18% 80%,0 80%)" }}>!#@%!</div>}
    <div style={{ position: "absolute", left: 720 + away * 420, top: GROUND, width: 0, height: 0, transform: `scaleX(${Math.cos(Math.PI * lin(u, 1.45, 1.75, 0, 1, inout))})` }}>
      <Figure x={0} y={0} h={315} pose={br(lerpPose({ ...P.sad, head: -4 }, walk(u * 6, 0.8), lin(u, 1.6, 1.9, 0, 1)), t)} color="#ffe6b0" glow={0.35} flip />
    </div>
  </Stage>;
};
const Rp3: React.FC<{ t: number }> = ({ t }) => {   // MENGUMPAT: whispering about someone who passes by
  const u = t - T.rp3, px = -120 + u * 260, look = lin(u, 2.4, 2.8, 0, 1, inout), bub = ap(t, T.rp3 + 0.5, 0.4) * (1 - lin(u, 3.4, 3.8, 0, 1));
  return <Stage u={u}>
    <Grad stops={[["#16203e", 0], ["#2c3a66", 55], ["#5a5a86", 75]]} />
    <City base={1210} color="#222a50" win="#ffd27a" seed={9} lit={0.3} />
    <Ground y={GROUND} color="#121a34" top="#26305a" />
    <div style={{ position: "absolute", left: px, top: GROUND - 40, width: 0, height: 0, transform: `scaleX(${look > 0.5 ? -1 : 1})` }}>
      <Figure x={0} y={40} h={250} pose={lerpPose(walk(u * 6, 0.7), { ...P.sad, head: 20 }, look)} color="#7a8ac0" glow={0} o={0.9} />
    </div>
    <Figure x={470} y={GROUND} h={330} pose={br(WHISPER, t)} />
    <Figure x={640} y={GROUND} h={320} pose={br({ ...P.stand, head: -14, tor: -6 }, t)} color="#ffe6b0" glow={0.35} flip />
    {bub > 0 && <div style={{ position: "absolute", left: 300, top: 860, padding: "16px 28px 36px", background: "#f6f1e6", color: "#2a2a3a", ...JK, fontSize: 40, borderRadius: 22, opacity: cl(bub), transform: `scale(${0.7 + 0.3 * bub})`,
      clipPath: "polygon(0 0,100% 0,100% 80%,70% 80%,80% 100%,58% 80%,0 80%)" }}>psst… dia tu…</div>}
  </Stage>;
};
const Rp4: React.FC<{ t: number }> = ({ t }) => {   // alone in the rain, the heart heavy
  const u = t - T.rp4, x = 200 + u * 110;
  return <Stage u={u}>
    <Grad stops={[["#070b18", 0], ["#101a36", 60], ["#1a2448", 80]]} />
    <City base={1230} color="#121a36" win="#8a7a5a" seed={2} lit={0.15} />
    <Ground y={GROUND} color="#0a0f22" top="#18203e" />
    <Rain t={t} n={140} o={0.6} />
    <Figure x={x} y={GROUND} h={320} pose={br(lerpPose(walk(u * 4.6, 0.6), P.sad, 0.45), t)} />
  </Stage>;
};
// the small heart above the role play (spots land on it)
const HudHeart: React.FC<{ t: number }> = ({ t }) => {
  const k = ap(t, T.rp1 - 0.2, 0.6) * (1 - lin(t, T.hadis - 0.4, T.hadis, 0, 1));
  return <div style={{ opacity: cl(k) }}>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,20,0.8) 0%, rgba(4,8,20,0.5) 24%, rgba(4,8,20,0) 36%)" }} />
    <Heart x={540} y={390} s={1.05} dark={darkAt(t)} t={t} id="hud" />
    {T.SIN.map((a, i) => <InkDrop key={i} t={t} at={a} x={540 + (i - 1) * 40} y0={250} y1={360} />)}
  </div>;
};
const RP_LABEL = ["LALAI", "KATA KASAR", "MENGUMPAT"];
// ---------- hook ----------
const Hook: React.FC<{ t: number }> = ({ t }) => <>
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #1a2246 0%, #070b18 70%)" }} />
  <Dust t={t} amount={0.4} n={30} />
  <Heart x={540} y={860} s={2.2} dark={lin(t, 0.8, 3.4, 0.1, 0.75, inout)} t={t} id="hook" />
  <Line t={t} at={0.3} top={300} size={74}>Hati kita…</Line>
  <Line t={t} at={1.6} top={400} size={74} color={GOLD}>pernah berkarat?</Line>
  <Line t={t} at={2.6} top={1230} size={36} color="rgba(255,246,224,0.8)">Setiap dosa meninggalkan kesan…</Line>
</>;
// ---------- hadith ----------
const Hadis: React.FC<{ t: number }> = ({ t }) => {
  const u = t - T.hadis;
  return <>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #1a2246 0%, #070b18 75%)" }} />
    <Dust t={t} amount={0.35} n={30} />
    <Heart x={540} y={340} s={0.95} dark={darkAt(t)} t={t} shine={lin(u, 8.2, 9.4, 0, 1)} id="had" />
    <div style={{ position: "absolute", left: 50, right: 50, top: 520, borderRadius: 40, padding: "34px 40px", background: "linear-gradient(180deg, rgba(20,28,60,0.9), rgba(10,14,32,0.92))", border: `2px solid rgba(242,193,78,0.6)`, textAlign: "center", boxShadow: "0 30px 80px rgba(0,0,0,0.5)", ...rise(ap(t, T.hadis + 0.1, 0.6)) }}>
      <div style={{ ...JK, fontSize: 30, letterSpacing: "0.2em", color: GOLD }}>RASULULLAH <span style={{ fontFamily: "Amiri", fontWeight: 400, letterSpacing: 0 }}>ﷺ</span> BERSABDA</div>
      <div dir="rtl" style={{ fontFamily: "AmiriQuran, Amiri", fontSize: 46, lineHeight: 1.85, color: "#fff6dc", marginTop: 14, opacity: cl(ap(t, T.hadis + 0.6, 0.8)) }}>
        إِنَّ الْعَبْدَ إِذَا أَخْطَأَ خَطِيئَةً نُكِتَتْ فِي قَلْبِهِ نُكْتَةٌ سَوْدَاءُ، فَإِذَا هُوَ نَزَعَ وَاسْتَغْفَرَ وَتَابَ سُقِلَ قَلْبُهُ</div>
      <div style={{ height: 2, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`, margin: "18px 30px" }} />
      <div style={{ fontFamily: "Jakarta", fontWeight: 600, fontSize: 36, lineHeight: 1.4, color: CREAM, ...rise(ap(t, T.hadis + 2.0, 0.6)) }}>
        <span style={{ color: GOLD, fontWeight: 800 }}>Maksudnya: </span>“Sesungguhnya seorang hamba, apabila melakukan satu kesalahan, akan dititikkan pada hatinya <span style={{ color: "#c9c9d6", fontWeight: 800 }}>satu titik hitam</span>.
        Jika dia meninggalkannya, <span style={{ color: GOLD2, fontWeight: 800 }}>beristighfar dan bertaubat</span>, hatinya akan <span style={{ color: GOLD2, fontWeight: 800 }}>digilap kembali</span>.”</div>
      <div style={{ fontFamily: "Jakarta", fontWeight: 600, fontSize: 26, color: TEAL, marginTop: 14, ...rise(ap(t, T.hadis + 2.6)) }}>HR at-Tirmizi (3334) – hasan sahih · Ibnu Majah (4244)</div>
    </div>
  </>;
};
// ---------- turning back ----------
const Turn: React.FC<{ t: number }> = ({ t }) => {
  const u = t - T.turn, me = poseAt(u, [[0, lerpPose(walk(0, 0.6), P.sad, 0.45)], [0.6, P.sad], [1.6, P.kneelDua]], 0.8);
  return <Stage u={u}><Room t={t} />
    <div style={{ position: "absolute", left: 270, top: GROUND - 18, width: 380, height: 40, borderRadius: 8, background: "linear-gradient(90deg, #0f5a46, #137a5e)", border: `3px solid ${GOLD}`, transform: "perspective(500px) rotateX(55deg)" }} />
    <Spot x={460} y0={-100} y1={GROUND + 10} w0={120} w1={480} o={0.6 * lin(u, 1.4, 3, 0, 1)} />
    <Figure x={460} y={GROUND} h={330} pose={br(me, t)} heart={lin(u, 2, 3.4, 0, 0.5)} />
    <Line t={t} at={T.turn + 0.3} top={230} size={52}>Jangan tunggu rasa layak</Line>
    <Line t={t} at={T.turn + 1.3} top={300} size={52} color={GOLD}>untuk kembali kepada Allah.</Line>
    <Dust t={t} amount={0.4} n={30} />
  </Stage>;
};
// ---------- istighfar: each phrase drips light onto the heart ----------
const AZ = [false, false, false, false, true, true, true, false];
const Istighfar: React.FC<{ t: number }> = ({ t }) => {
  const U = T.U, cur = U.reduce((a, s, i) => (t >= s - 0.1 ? i : a), -1), d = darkAt(t), clean = 1 - d;
  const done = lin(t, T.SA + 19.3, T.SA + 20.6, 0, 1, ease);
  return <>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 48%, ${mix("#1a2246", "#5a4a2a", clean * clean)} 0%, ${INK} 72%)` }} />
    <Spot x={540} y0={-100} y1={1500} w0={200} w1={760} o={0.25 + 0.45 * clean} />
    <Dust t={t} amount={0.3 + 0.7 * clean} n={50} rise={18} />
    {U.map((s, i) => { const e = U[i + 1] ?? T.SA + 21, k = ap(t, s - 0.1, 0.35) * (1 - lin(t, e - 0.35, e - 0.05, 0, 1)); if (k <= 0) return null;
      return <div key={i} style={{ position: "absolute", top: 185, left: 0, right: 0, textAlign: "center", opacity: cl(k), transform: `translateY(${(1 - k) * 24}px) scale(${0.94 + 0.06 * k})` }}>
        <div style={{ ...JK, fontSize: AZ[i] ? 66 : 78, color: GOLD, textShadow: "0 0 34px rgba(242,193,78,0.6)" }}>{AZ[i] ? "Astaghfirullahal ‘azim" : "Astaghfirullah"}</div>
        <div dir="rtl" style={{ fontFamily: "AmiriQuran, Amiri", fontSize: 62, lineHeight: 1.6, color: "#fff6dc", textShadow: "0 0 26px rgba(255,220,150,0.5)" }}>{AZ[i] ? "أَسْتَغْفِرُ اللّٰهَ الْعَظِيْمَ" : "أَسْتَغْفِرُ اللّٰهَ"}</div>
      </div>; })}
    {/* drops of light fall from the words to the heart, landing on the drips heard in the audio */}
    {T.DR.flat().map((dt, j) => { const at = T.SA + dt, k = lin(t, at - 0.6, at, 0, 1, (v) => v * v); if (t < at - 0.6 || t > at + 0.6) return null;
      const x = 540 + (rand(j + 4) - 0.5) * 90, y1 = 560 + Math.abs(x - 540) * 0.3, sp1 = lin(t, at, at + 0.5, 0, 1, ease);
      return <React.Fragment key={j}>{t < at && <div style={{ position: "absolute", left: x - 11, top: 400 + (y1 - 400) * k, width: 22, height: 32, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "radial-gradient(circle at 40% 35%, #fff, #ffe08a)", boxShadow: "0 0 24px 6px rgba(255,226,160,0.8)" }} />}
        {t >= at && <div style={{ position: "absolute", left: x - 70 * sp1, top: y1 - 18 * sp1, width: 140 * sp1, height: 36 * sp1, borderRadius: "50%", border: `3px solid ${GOLD2}`, opacity: 1 - sp1, boxShadow: "0 0 20px rgba(255,226,160,0.7)" }} />}</React.Fragment>; })}
    <Heart x={540} y={800} s={2.45} dark={d} t={t} shine={lin(t, T.SA + 19.5, T.SA + 20.7, 0, 1)} id="big" />
    {done > 0 && Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * Math.PI * 2 + t * 0.15; return <div key={i} style={{ position: "absolute", left: 540, top: 800, width: 520 * done, height: 6, background: "linear-gradient(90deg, rgba(255,226,160,0.6), rgba(255,226,160,0))", transformOrigin: "0 50%", transform: `rotate(${a}rad)`, filter: "blur(3px)" }} />; })}
    <Figure x={540} y={1470} h={190} pose={br(P.kneelDua, t)} heart={clean} />
    <div style={{ position: "absolute", top: 1515, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 14 }}>
      {U.map((s, i) => { const on = lin(t, s - 0.1, s + 0.2, 0, 1); return <div key={i} style={{ width: 22, height: 22, borderRadius: "50%", background: mix("#2a3050", GOLD2, on), boxShadow: `0 0 ${14 * on}px rgba(255,226,160,${on})` }} />; })}
    </div>
  </>;
};
// ---------- closing ----------
const Close: React.FC<{ t: number }> = ({ t }) => <>
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 48%, #5a4a2a 0%, ${INK} 72%)` }} />
  <Spot x={540} y0={-100} y1={1500} w0={200} w1={760} o={0.7} />
  <Dust t={t} amount={1} n={60} rise={24} />
  <Heart x={540} y={820} s={2.0} dark={0} t={t} shine={lin(t, T.close + 3.2, T.close + 4.4, 0, 1)} id="cls" />
  {Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * Math.PI * 2 + t * 0.15; return <div key={i} style={{ position: "absolute", left: 540, top: 820, width: 480, height: 6, background: "linear-gradient(90deg, rgba(255,226,160,0.55), rgba(255,226,160,0))", transformOrigin: "0 50%", transform: `rotate(${a}rad)`, filter: "blur(3px)" }} />; })}
  <Line t={t} at={T.close + 0.3} top={200} size={52}>Biar setiap istighfar</Line>
  <Line t={t} at={T.close + 1.2} top={268} size={52} color={GOLD}>menggilap hatimu,</Line>
  <Line t={t} at={T.close + 2.4} top={1150} size={46}>setitik demi setitik…</Line>
  <Line t={t} at={T.close + 3.6} top={1225} size={52} color={GOLD}>sehingga ia bersinar semula.</Line>
</>;

// ---------- timeline ----------
const SEG: [number, number, React.FC<{ t: number }>][] = [
  [0, T.rp1, Hook], [T.rp1, T.rp2, Rp1], [T.rp2, T.rp3, Rp2], [T.rp3, T.rp4, Rp3], [T.rp4, T.hadis, Rp4], [T.hadis, T.turn, Hadis], [T.turn, T.SA, Turn], [T.SA, T.close, Istighfar], [T.close, T.outro, Close],
];
export const Video: React.FC = () => {
  useFonts();
  const t = useCurrentFrame() / FPS, X = 0.5;
  return (
    <AbsoluteFill style={{ background: INK }}>
      {SEG.map(([a, b, S], i) => {
        if (t < a - X || t > b + X) return null;
        const kin = a === 0 ? 1 : lin(t, a - X, a + 0.05, 0, 1, inout), kout = lin(t, b - 0.05, b + X, 0, 1, inout);
        return <AbsoluteFill key={i} style={{ opacity: cl(kin * (1 - kout)), isolation: "isolate", transform: `scale(${1.0 + 0.045 * lin(t, a - X, b + X, 0, 1, (x) => x)})` }}><S t={t} /></AbsoluteFill>;
      })}
      {t > T.rp1 - 0.4 && t < T.hadis + 0.1 && <HudHeart t={t} />}
      {[T.rp1, T.rp2, T.rp3].map((a, i) => t > a - 0.2 && t < a + 4.1 ? <Chip key={i} k={ap(t, a + 0.2) * (1 - lin(t, a + 3.6, a + 3.95, 0, 1))} top={548} red>{RP_LABEL[i]}</Chip> : null)}
      {t > T.rp4 && t < T.hadis + 0.2 && <Line t={t} at={T.rp4 + 0.6} top={560} size={44} exit={T.hadis}>Setiap dosa… <span style={{ color: "#c9c9d6" }}>satu titik hitam.</span></Line>}
      {t >= T.outro - 0.45 && <AbsoluteFill style={{ isolation: "isolate", opacity: cl(lin(t, T.outro - 0.45, T.outro + 0.05, 0, 1)) }}><Outro t={t} /></AbsoluteFill>}
      <Audio src={staticFile("mix.wav")} />
    </AbsoluteFill>
  );
};
export const _u = [sp, HID, Glow];
