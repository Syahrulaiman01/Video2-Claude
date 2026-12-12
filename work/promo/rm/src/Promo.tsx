import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";
import { Background, C, FONT_BODY, FONT_HEAD, FPS, GeoPattern, LogoGlow, Particles, Sparkle, lin, rand, sp, useFonts } from "./brand";
import { Easing } from "remotion";

// ---------------- timeline (s) — 120 BPM, cuts on the beat ----------------
export const T = { mode: 4.0, quran: 7.5, studio: 11.0, cikgu: 14.5, solat: 18.0, kuiz: 21.0, fam: 24.0, outro: 26.0, nak: 26.15, jom: 26.9, amina: 27.4, chime: 28.0, END: 30.0 };
export const DURATION = T.END;
const ease = Easing.out(Easing.cubic), inout = Easing.inOut(Easing.cubic);
const Y = "#FFD34E";

// ---------------- poster camera: posters fill the frame (1086x1448 -> 1440x1920, centred) ----------------
const PS = 1920 / 1448, PX = (x: number) => x * PS - 180, PY = (y: number) => y * PS;
type Key = { t: number; x: number; y: number; s: number }; // focus point in poster px
const camAt = (t: number, keys: Key[]) => {
  let a = keys[0], b = keys[keys.length - 1];
  for (let i = 0; i < keys.length - 1; i++) if (t >= keys[i].t && t <= keys[i + 1].t) { a = keys[i]; b = keys[i + 1]; break; }
  if (t < keys[0].t) b = a;
  const k = a === b ? 0 : inout(Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t))));
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, s: a.s + (b.s - a.s) * k };
};
const Poster: React.FC<{ src: string; t: number; keys: Key[]; children?: React.ReactNode }> = ({ src, t, keys, children }) => {
  const c = camAt(t, keys), s = c.s, fx = PX(c.x), fy = PY(c.y);
  const tx = Math.min(180 * s, Math.max(1080 - 1260 * s, 540 - fx * s)), ty = Math.min(0, Math.max(1920 * (1 - s), 900 - fy * s));
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#e9d8ff" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${s})` }}>
        <Img src={staticFile(`posters/${src}.jpg`)} style={{ position: "absolute", left: -180, top: 0, width: 1440, height: 1920 }} />
        {children}
      </div>
    </AbsoluteFill>
  );
};
// glowing highlight ring around an existing UI element (poster px box)
const Ring: React.FC<{ t: number; at: number; end: number; box: number[]; r?: number }> = ({ t, at, end, box, r = 26 }) => {
  const k = lin(t, at, at + 0.35, 0, 1, ease) * (1 - lin(t, end - 0.25, end, 0, 1)); if (k <= 0) return null;
  const [x0, y0, x1, y1] = box, pad = 10 + (1 - k) * 30, pulse = 0.5 + 0.5 * Math.sin((t - at) * 7);
  return <div style={{ position: "absolute", left: PX(x0) - pad, top: PY(y0) - pad, width: (x1 - x0) * PS + pad * 2, height: (y1 - y0) * PS + pad * 2, borderRadius: r, opacity: k,
    border: `5px solid ${Y}`, boxShadow: `0 0 ${18 + 22 * pulse}px rgba(255,211,78,0.85), inset 0 0 ${14 + 10 * pulse}px rgba(255,211,78,0.45)` }} />;
};
// golden light sweep across the frame
const Sweep: React.FC<{ t: number; at: number; d?: number }> = ({ t, at, d = 0.8 }) => {
  const k = lin(t, at, at + d, 0, 1, inout); if (k <= 0 || k >= 1) return null;
  return <div style={{ position: "absolute", left: -500 + k * 2100, top: -200, width: 260, height: 2400, transform: "rotate(18deg)", background: "linear-gradient(90deg, rgba(255,240,190,0), rgba(255,240,190,0.55), rgba(255,240,190,0))", mixBlendMode: "screen" }} />;
};

// ---------------- wording: a two-step headline pill in the lower safe zone ----------------
type Line = { at: number; parts: [string, boolean?][] };
const Words: React.FC<{ t: number; lines: Line[]; end: number; top?: number }> = ({ t, lines, end, top = 1660 }) => {
  let cur = -1; lines.forEach((l, i) => { if (t >= l.at - 0.05) cur = i; });
  if (cur < 0) return null;
  const l = lines[cur], k = sp(t, l.at, { damping: 14, stiffness: 160 }), nxt = cur + 1 < lines.length ? lines[cur + 1].at : end;
  const o = Math.min(1, k * 1.6) * (1 - lin(t, nxt - 0.12, nxt, 0, 1));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", opacity: o, transform: `translateY(${(1 - Math.min(1, k)) * 40}px) scale(${0.85 + 0.15 * Math.min(1.05, k)})` }}>
      <span style={{ display: "inline-block", padding: "22px 46px", borderRadius: 999, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 56, lineHeight: 1.12, color: "#fff", letterSpacing: "0.01em",
        background: "linear-gradient(135deg, rgba(64,22,120,0.94), rgba(36,15,70,0.94))", border: "3px solid rgba(196,154,245,0.75)", boxShadow: "0 16px 50px rgba(36,15,70,0.55), 0 0 40px rgba(196,154,245,0.35)" }}>
        {l.parts.map(([s, g], i) => <span key={i} style={{ color: g ? Y : "#fff", textShadow: g ? "0 0 18px rgba(255,211,78,0.55)" : "none" }}>{s}</span>)}
      </span>
    </div>
  );
};

// ---------------- small supporting icons (drawn, generic) ----------------
const Bubble: React.FC<{ x: number; y: number; s: number; k: number; t: number; children: React.ReactNode; bg?: string }> = ({ x, y, s, k, t, children, bg = "#fff" }) => (
  <div style={{ position: "absolute", left: x - s / 2, top: y - s / 2 + Math.sin(t * 2.4 + x) * 10, width: s, height: s, borderRadius: "50%", background: bg, opacity: Math.min(1, k * 1.5),
    transform: `scale(${k})`, boxShadow: "0 12px 30px rgba(64,22,120,0.35), 0 0 0 5px rgba(196,154,245,0.55)", display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>
);
const I = {
  book: (c = C.royal) => <svg width="62%" height="62%" viewBox="0 0 100 100"><path d="M50 26 C38 18 22 18 10 22 V80 C22 76 38 76 50 84 C62 76 78 76 90 80 V22 C78 18 62 18 50 26Z" fill="none" stroke={c} strokeWidth={7} strokeLinejoin="round" /><path d="M50 26 V84" stroke={c} strokeWidth={6} /></svg>,
  mark: (c = C.royal) => <svg width="55%" height="55%" viewBox="0 0 100 100"><path d="M25 10 H75 V90 L50 72 L25 90Z" fill={c} /></svg>,
  mic: (c = C.royal) => <svg width="58%" height="58%" viewBox="0 0 100 100"><rect x={36} y={10} width={28} height={50} rx={14} fill={c} /><path d="M22 48 C22 66 34 76 50 76 C66 76 78 66 78 48" stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M50 76 V92 M36 92 H64" stroke={c} strokeWidth={7} strokeLinecap="round" /></svg>,
  ear: (c = C.royal) => <svg width="58%" height="58%" viewBox="0 0 100 100"><path d="M20 58 V50 C20 30 34 16 50 16 C66 16 80 30 80 50 V58" stroke={c} strokeWidth={8} fill="none" /><rect x={14} y={54} width={18} height={30} rx={7} fill={c} /><rect x={68} y={54} width={18} height={30} rx={7} fill={c} /></svg>,
  q: (c = C.royal) => <span style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 70, color: c, lineHeight: 1 }}>?</span>,
  bell: (c = C.royal) => <svg width="58%" height="58%" viewBox="0 0 100 100"><path d="M50 12 C32 12 24 28 24 44 V62 L14 76 H86 L76 62 V44 C76 28 68 12 50 12Z" fill={c} /><circle cx={50} cy={86} r={8} fill={c} /></svg>,
  moon: (c = Y) => <svg width="60%" height="60%" viewBox="0 0 100 100"><path d="M64 10 C40 14 24 34 24 56 C24 78 42 92 64 92 C74 92 82 88 88 82 C66 84 46 68 46 46 C46 32 54 18 64 10Z" fill={c} /></svg>,
  clock: (c = C.royal, a = 0) => <svg width="62%" height="62%" viewBox="0 0 100 100"><circle cx={50} cy={50} r={40} fill="none" stroke={c} strokeWidth={7} /><path d={`M50 50 L${50 + 24 * Math.sin(a)} ${50 - 24 * Math.cos(a)}`} stroke={c} strokeWidth={7} strokeLinecap="round" /><path d={`M50 50 L${50 + 30 * Math.sin(a * 12)} ${50 - 30 * Math.cos(a * 12)}`} stroke={c} strokeWidth={4} strokeLinecap="round" /></svg>,
  star: (c = Y) => <svg width="64%" height="64%" viewBox="0 0 100 100"><path d="M50 8 L62 36 L92 38 L68 58 L76 88 L50 72 L24 88 L32 58 L8 38 L38 36Z" fill={c} /></svg>,
  target: () => <svg width="64%" height="64%" viewBox="0 0 100 100"><circle cx={50} cy={50} r={42} fill="#ef4b5f" /><circle cx={50} cy={50} r={29} fill="#fff" /><circle cx={50} cy={50} r={16} fill="#ef4b5f" /><circle cx={50} cy={50} r={6} fill="#fff" /></svg>,
  cup: (c = Y) => <svg width="62%" height="62%" viewBox="0 0 100 100"><path d="M28 14 H72 V40 C72 54 62 62 50 62 C38 62 28 54 28 40Z" fill={c} /><path d="M28 22 H14 C14 38 22 44 30 44 M72 22 H86 C86 38 78 44 70 44" stroke={c} strokeWidth={6} fill="none" /><rect x={44} y={60} width={12} height={16} fill={c} /><rect x={32} y={76} width={36} height={10} rx={3} fill={c} /></svg>,
  family: (c = C.royal) => <svg width="64%" height="64%" viewBox="0 0 100 100"><circle cx={32} cy={28} r={11} fill={c} /><circle cx={68} cy={28} r={11} fill={c} /><circle cx={50} cy={52} r={8} fill={c} /><path d="M16 80 C16 56 48 56 48 80Z M52 80 C52 56 84 56 84 80Z M38 90 C38 70 62 70 62 90Z" fill={c} /></svg>,
};
const Wave: React.FC<{ t: number; x: number; y: number; w: number; k: number }> = ({ t, x, y, w, k }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: 110, display: "flex", alignItems: "center", gap: 7, opacity: k, padding: "0 18px", borderRadius: 999, background: "rgba(255,255,255,0.92)", boxShadow: "0 12px 30px rgba(64,22,120,0.3)" }}>
    {Array.from({ length: 16 }).map((_, i) => <div key={i} style={{ flex: 1, borderRadius: 6, background: i % 3 ? C.royal : Y, height: 16 + 64 * Math.abs(Math.sin(t * 7 + i * 0.9)) * (0.4 + 0.6 * rand(i)) }} />)}
  </div>
);
// soft clouds band + optional lavender mosque, for the non-poster scenes
const Clouds: React.FC<{ t: number; y: number; o?: number }> = ({ t, y, o = 1 }) => (
  <>
    {Array.from({ length: 9 }).map((_, i) => {
      const w = 380 + rand(i) * 260, x = ((rand(i + 3) * 1500 + t * (10 + rand(i + 1) * 14)) % 1500) - 300;
      return <div key={i} style={{ position: "absolute", left: x, top: y + rand(i + 7) * 140, width: w, height: w * 0.42, borderRadius: "50%", opacity: o * (0.55 + 0.35 * rand(i + 9)),
        background: "radial-gradient(50% 50% at 50% 55%, rgba(255,255,255,0.95), rgba(244,196,243,0.5) 60%, rgba(244,196,243,0) 72%)", filter: "blur(6px)" }} />;
    })}
  </>
);
const MosqueSil: React.FC<{ w: number; color?: string }> = ({ w, color = "rgba(196,154,245,0.55)" }) => (
  <svg width={w} height={w * 0.66} viewBox="0 0 300 198" style={{ overflow: "visible" }}>
    <path d="M150 16 Q150 4 156 0 Q148 2 147 10 Q146 16 150 16Z" fill={Y} />
    <path d="M92 198 V112 Q92 52 150 34 Q208 52 208 112 V198Z" fill={color} />
    <path d="M60 198 V132 Q60 104 80 98 Q100 104 100 132 V198Z M200 198 V132 Q200 104 220 98 Q240 104 240 132 V198Z" fill={color} />
    <rect x={24} y={62} width={16} height={136} fill={color} /><path d="M22 62 L32 30 L42 62Z" fill={color} /><rect x={260} y={62} width={16} height={136} fill={color} /><path d="M258 62 L268 30 L278 62Z" fill={color} />
    <rect x={36} y={160} width={228} height={38} fill={color} />
  </svg>
);
const Leaf: React.FC<{ x: number; y: number; s: number; rot: number; flip?: boolean }> = ({ x, y, s, rot, flip }) => (
  <svg width={s} height={s} viewBox="0 0 100 100" style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg) scaleX(${flip ? -1 : 1})`, filter: "drop-shadow(0 8px 14px rgba(40,90,20,0.35))" }}>
    <defs><linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9f55a" /><stop offset="1" stopColor="#4fb52a" /></linearGradient></defs>
    <path d="M8 92 C10 40 40 8 94 6 C92 58 62 90 8 92Z" fill="url(#lf)" /><path d="M10 90 C40 60 60 38 88 12" stroke="rgba(255,255,255,0.55)" strokeWidth={3} fill="none" />
  </svg>
);
const Magic: React.FC<{ t: number; warm?: number }> = ({ t, warm = 0 }) => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #2a0f52 0%, ${C.royal} 45%, #b88ae8 72%, #f0d6fb 100%)` }} />
    <AbsoluteFill style={{ background: `radial-gradient(55% 35% at 50% 38%, rgba(255,211,78,${0.18 + 0.2 * warm}), rgba(255,211,78,0) 70%)` }} />
    <GeoPattern opacity={0.7} t={t} />
    <div style={{ position: "absolute", left: 700, top: 1300 }}><MosqueSil w={360} /></div>
    <div style={{ position: "absolute", left: 40, top: 1390 }}><MosqueSil w={220} color="rgba(196,154,245,0.4)" /></div>
    <Clouds t={t} y={1480} />
    <Particles t={t} n={40} />
  </AbsoluteFill>
);

// ---------------- scene transitions (each scene has its own entrance) ----------------
const Enter: React.FC<{ t: number; at: number; kind: string; children: React.ReactNode }> = ({ t, at, kind, children }) => {
  const k = lin(t, at - 0.25, at + 0.35, 0, 1, inout); let st: React.CSSProperties = {};
  if (k >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  if (kind === "iris") st = { clipPath: `circle(${k * 120}% at 50% 50%)` };
  if (kind === "page") st = { transform: `perspective(1800px) rotateY(${(1 - k) * 80}deg)`, transformOrigin: "0% 50%", opacity: Math.min(1, k * 2) };
  if (kind === "wipe") st = { clipPath: `inset(0 ${(1 - k) * 100}% 0 0)` };
  if (kind === "zoom") st = { transform: `scale(${1.35 - 0.35 * k})`, opacity: k, filter: `blur(${(1 - k) * 14}px)` };
  if (kind === "moon") st = { clipPath: `circle(${k * 150}% at 100% 0%)` };
  if (kind === "pop") { const s = sp(t, at - 0.25, { damping: 10, stiffness: 140 }); st = { transform: `scale(${0.6 + 0.4 * s})`, opacity: Math.min(1, s * 2), borderRadius: 60 * (1 - Math.min(1, s)), overflow: "hidden" }; }
  if (kind === "fade") st = { opacity: k };
  return <AbsoluteFill style={st}>{children}</AbsoluteFill>;
};
const Flash: React.FC<{ t: number; at: number; color?: string; peak?: number }> = ({ t, at, color = "255,240,200", peak = 0.75 }) => {
  const k = Math.max(0, 1 - Math.abs(t - at) / 0.22); if (k <= 0) return null;
  return <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, rgba(${color},${peak * k}), rgba(${color},${peak * k * 0.4}))`, pointerEvents: "none" }} />;
};
const Trail: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const k = lin(t, at - 0.3, at + 0.35, 0, 1, inout); if (k <= 0 || k >= 1) return null;
  return <div style={{ position: "absolute", left: -300 + k * 1700, top: 0, width: 140, height: 1920, transform: "skewX(-16deg)", background: `linear-gradient(90deg, rgba(255,211,78,0), rgba(255,233,150,0.95), rgba(255,211,78,0))`, boxShadow: "0 0 80px rgba(255,211,78,0.9)" }} />;
};

// ================= SCENES =================
const S1Intro: React.FC<{ t: number }> = ({ t }) => {
  const pre = 1 - lin(t, 0.95, 1.25, 0, 1), lg = sp(t, 1.2, { damping: 11, stiffness: 120 }), ph = sp(t, 2.0, { damping: 15, stiffness: 90 });
  const toTop = lin(t, 2.0, 2.7, 0, 1, inout), rays = lin(t, 1.15, 1.6, 0, 1) * (1 - lin(t, 2.2, 2.8, 0, 1));
  return (
    <AbsoluteFill>
      <Background t={t} pattern={0.9} warm={0.6} />
      {/* poster 1: phone with the splash screen rises in with a 3-D tilt */}
      <AbsoluteFill style={{ opacity: Math.min(1, ph * 1.4), transform: `perspective(2000px) translateY(${(1 - ph) * 1200}px) rotateX(${(1 - ph) * 28}deg) scale(${0.9 + 0.1 * ph})`, transformOrigin: "50% 100%" }}>
        <Poster src="p1_intro" t={t} keys={[{ t: 2.0, x: 543, y: 760, s: 1.0 }, { t: 4.0, x: 520, y: 640, s: 1.1 }]}>
          <Ring t={t} at={3.0} end={4.2} box={[430, 440, 640, 740]} r={140} />
        </Poster>
        <Sweep t={t} at={2.6} d={0.9} />
      </AbsoluteFill>
      {/* rays behind the logo */}
      <div style={{ position: "absolute", left: 540 - 700, top: 760 - 700, width: 1400, height: 1400, opacity: rays * 0.8, transform: `rotate(${t * 20}deg)`,
        background: "repeating-conic-gradient(from 0deg, rgba(255,211,78,0.35) 0deg 6deg, rgba(255,211,78,0) 6deg 20deg)", WebkitMaskImage: "radial-gradient(circle, #000 0%, transparent 65%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", opacity: Math.min(1, lin(t, 0.05, 0.35, 0, 1)) * pre, transform: `scale(${1.25 - 0.25 * lin(t, 0, 0.6, 0, 1, ease) + 0.1 * (1 - pre)})`, filter: `blur(${(1 - pre) * 8}px)` }}>
        <span style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 88, letterSpacing: "0.08em", color: "#fff", textShadow: "0 0 40px rgba(196,154,245,0.9), 0 8px 30px rgba(36,15,70,0.6)" }}>MEMPERSEMBAHKAN</span>
      </div>
      <LogoGlow width={420 - 160 * toTop} sweep={lin(t, 1.5, 2.3, 0, 1)} style={{ left: 540 - (420 - 160 * toTop) * 0.625, top: 760 - (420 - 160 * toTop) * 0.625 - toTop * 620, opacity: Math.min(1, lg * 1.5), transform: `scale(${0.2 + 0.8 * lg})` }} />
      {[[250, 520, 56], [840, 560, 70], [880, 1000, 40], [190, 980, 46]].map(([x, y, s], i) => <Sparkle key={i} x={x} y={y - toTop * 300} size={s} rot={t * 50 + i * 40} opacity={lg * (1 - toTop * 0.5)} scale={1 + 0.3 * Math.sin(t * 4 + i)} />)}
      <Words t={t} end={T.mode} lines={[{ at: 2.6, parts: [["APLIKASI ISLAM "], ["AMINA", true]] }]} />
      <Flash t={t} at={1.2} />
    </AbsoluteFill>
  );
};
const S2Mode: React.FC<{ t: number }> = ({ t }) => {
  const a = T.mode;
  return (
    <AbsoluteFill>
      <Poster src="p6_mode" t={t} keys={[{ t: a, x: 543, y: 640, s: 1.18 }, { t: a + 1.4, x: 543, y: 700, s: 1.0 }, { t: a + 3.6, x: 543, y: 760, s: 1.05 }]}>
        <Ring t={t} at={a + 1.5} end={a + 2.5} box={[135, 1195, 520, 1292]} r={60} />
        <Ring t={t} at={a + 2.4} end={a + 3.6} box={[585, 1195, 925, 1292]} r={60} />
      </Poster>
      <Words t={t} end={T.quran} top={1775} lines={[{ at: a + 0.35, parts: [["SATU APLIKASI ISLAM"]] }, { at: a + 1.6, parts: [["UNTUK "], ["SEISI KELUARGA", true]] }]} />
    </AbsoluteFill>
  );
};
const S3Quran: React.FC<{ t: number }> = ({ t }) => {
  const a = T.quran, b = (i: number) => sp(t, a + 0.5 + i * 0.25, { damping: 12 });
  return (
    <AbsoluteFill>
      <Poster src="p2_quran" t={t} keys={[{ t: a, x: 543, y: 720, s: 1.0 }, { t: a + 1.2, x: 543, y: 760, s: 1.0 }, { t: a + 2.4, x: 510, y: 820, s: 1.32 }, { t: a + 3.5, x: 510, y: 830, s: 1.36 }]}>
        <Ring t={t} at={a + 1.9} end={a + 3.6} box={[272, 702, 730, 765]} r={40} />
      </Poster>
      <Bubble x={120} y={720} s={150} k={b(0)} t={t}>{I.book()}</Bubble>
      <Bubble x={960} y={600} s={120} k={b(1)} t={t}>{I.mark()}</Bubble>
      <Words t={t} end={T.studio} lines={[{ at: a + 0.3, parts: [["BACA, FAHAMI & "], ["HAYATI", true]] }, { at: a + 1.8, parts: [["AL-QURAN", true], [" DI MANA SAHAJA"]] }]} />
    </AbsoluteFill>
  );
};
const S4Studio: React.FC<{ t: number }> = ({ t }) => {
  const a = T.studio, b = (i: number) => sp(t, a + 0.6 + i * 0.3, { damping: 12 });
  return (
    <AbsoluteFill>
      <Poster src="p3_studio" t={t} keys={[{ t: a, x: 543, y: 700, s: 1.0 }, { t: a + 1.4, x: 500, y: 900, s: 1.25 }, { t: a + 2.6, x: 470, y: 1150, s: 1.3 }, { t: a + 3.6, x: 470, y: 1160, s: 1.32 }]}>
        <Ring t={t} at={a + 1.0} end={a + 2.3} box={[268, 830, 700, 1000]} r={30} />
        <Ring t={t} at={a + 2.4} end={a + 3.7} box={[198, 1188, 682, 1262]} r={44} />
      </Poster>
      <Bubble x={130} y={640} s={140} k={b(0)} t={t}>{I.ear()}</Bubble>
      <Bubble x={950} y={760} s={140} k={b(1)} t={t} bg={Y}>{I.mic(C.deep)}</Bubble>
      <Wave t={t} x={240} y={330} w={600} k={Math.min(1, b(2)) * (1 - lin(t, a + 2.0, a + 2.4, 0, 1))} />
      <Words t={t} end={T.cikgu} lines={[{ at: a + 0.3, parts: [["NAK PERBAIKI "], ["BACAAN?", true]] }, { at: a + 1.5, parts: [["STUDIO SURAH", true]] }, { at: a + 2.5, parts: [["BELAJAR "], ["AYAT DEMI AYAT", true]] }]} />
    </AbsoluteFill>
  );
};
const S5Cikgu: React.FC<{ t: number }> = ({ t }) => {
  const a = T.cikgu, b = (i: number) => sp(t, a + 0.4 + i * 0.22, { damping: 11 });
  return (
    <AbsoluteFill>
      <Poster src="p4_cikgu" t={t} keys={[{ t: a, x: 540, y: 560, s: 1.25 }, { t: a + 1.3, x: 540, y: 620, s: 1.2 }, { t: a + 2.4, x: 490, y: 960, s: 1.3 }, { t: a + 3.6, x: 480, y: 1000, s: 1.32 }]}>
        <Ring t={t} at={a + 0.6} end={a + 1.8} box={[440, 432, 625, 612]} r={200} />
        <Ring t={t} at={a + 2.1} end={a + 3.6} box={[240, 840, 728, 1084]} r={30} />
      </Poster>
      {[[120, 520, 120], [960, 470, 100], [110, 1180, 96], [970, 1120, 120]].map(([x, y, s], i) => (
        <Bubble key={i} x={x} y={y} s={s} k={b(i)} t={t} bg={i % 2 ? "#fff" : Y}>{I.q(i % 2 ? C.royal : C.deep)}</Bubble>
      ))}
      <Words t={t} end={T.solat} lines={[{ at: a + 0.3, parts: [["ADA PERSOALAN "], ["AGAMA?", true]] }, { at: a + 1.4, parts: [["TANYA "], ["CIKGU AMINA!", true]] }, { at: a + 2.5, parts: [["BELAJAR SECARA "], ["INTERAKTIF", true]] }]} />
    </AbsoluteFill>
  );
};
const S6Solat: React.FC<{ t: number }> = ({ t }) => {
  const a = T.solat, b = (i: number) => sp(t, a + 0.5 + i * 0.25, { damping: 12 }), ring = Math.sin((t - a) * 18) * 14 * Math.max(0, 1 - Math.abs(t - a - 1.3) * 1.5);
  return (
    <AbsoluteFill>
      <Poster src="p5_solat" t={t} keys={[{ t: a, x: 543, y: 720, s: 1.0 }, { t: a + 1.2, x: 520, y: 900, s: 1.22 }, { t: a + 3.0, x: 510, y: 950, s: 1.3 }]}>
        <Ring t={t} at={a + 1.2} end={a + 3.1} box={[228, 745, 745, 1150]} r={34} />
      </Poster>
      <Bubble x={130} y={640} s={140} k={b(0)} t={t} bg={Y}><div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(${ring}deg)` }}>{I.bell(C.deep)}</div></Bubble>
      <Bubble x={955} y={560} s={130} k={b(1)} t={t} bg={C.deep}>{I.moon()}</Bubble>
      <Bubble x={950} y={1220} s={120} k={b(2)} t={t}>{I.clock(C.royal, (t - a) * 2)}</Bubble>
      <Words t={t} end={T.kuiz} lines={[{ at: a + 0.3, parts: [["PERINGATAN "], ["WAKTU SOLAT", true]] }, { at: a + 1.6, parts: [["JAGA "], ["IBADAH HARIAN", true], [" ANDA"]] }]} />
    </AbsoluteFill>
  );
};
const S7Kuiz: React.FC<{ t: number }> = ({ t }) => {
  const a = T.kuiz, b = (i: number) => sp(t, a + 0.35 + i * 0.18, { damping: 9, stiffness: 150 });
  return (
    <AbsoluteFill>
      <Poster src="p7_kuiz" t={t} keys={[{ t: a, x: 543, y: 700, s: 1.0 }, { t: a + 1.0, x: 530, y: 600, s: 1.2 }, { t: a + 2.0, x: 490, y: 1000, s: 1.28 }, { t: a + 3.0, x: 490, y: 1010, s: 1.3 }]}>
        <Ring t={t} at={a + 0.8} end={a + 1.8} box={[296, 524, 768, 638]} r={34} />
        <Ring t={t} at={a + 1.9} end={a + 3.1} box={[232, 815, 742, 1205]} r={34} />
      </Poster>
      <Bubble x={120} y={560} s={130} k={b(0)} t={t} bg={C.deep}>{I.star()}</Bubble>
      <Bubble x={960} y={500} s={130} k={b(1)} t={t}>{I.target()}</Bubble>
      <Bubble x={950} y={1200} s={140} k={b(2)} t={t} bg={C.deep}>{I.cup()}</Bubble>
      <Bubble x={120} y={1220} s={110} k={b(3)} t={t} bg={C.deep}>{I.star()}</Bubble>
      {Array.from({ length: 36 }).map((_, i) => { const p = lin(t, a + 1.9 + rand(i) * 0.2, a + 3.2, 0, 1, ease); if (p <= 0 || p >= 1) return null; const ang = rand(i + 3) * Math.PI * 2, r = 200 + p * 520 * (0.5 + rand(i + 5));
        return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(ang) * r, top: 1000 + Math.sin(ang) * r + p * p * 200, width: 14, height: 22, borderRadius: 3, background: [Y, "#f472b6", C.lav, "#6ee7b7"][i % 4], opacity: 1 - p, transform: `rotate(${p * 720 + i * 40}deg)` }} />; })}
      <Words t={t} end={T.fam} lines={[{ at: a + 0.3, parts: [["UJI PENGETAHUAN "], ["ISLAM", true], [" ANDA!"]] }, { at: a + 1.9, parts: [["BELAJAR • UJI • "], ["KUASAI", true]] }]} />
    </AbsoluteFill>
  );
};
const S8Family: React.FC<{ t: number }> = ({ t }) => {
  const a = T.fam, feats: [() => React.ReactElement, string][] = [[() => I.book(), "Al-Quran"], [() => I.mic(), "Studio Surah"], [() => I.q(), "Cikgu Amina"], [() => I.bell(), "Waktu Solat"], [() => I.star(C.royal), "Kuiz Islam"]];
  const ph = sp(t, a + 0.1, { damping: 14 });
  return (
    <AbsoluteFill>
      <Magic t={t} warm={0.5} />
      {/* the two mode phones from the poster, as a framed card */}
      <div style={{ position: "absolute", left: 540 - 360, top: 500, width: 720, height: 700, borderRadius: 40, overflow: "hidden", opacity: Math.min(1, ph * 1.5), transform: `translateY(${(1 - ph) * 200}px) scale(${0.85 + 0.15 * ph})`,
        boxShadow: "0 30px 80px rgba(36,15,70,0.55), 0 0 0 6px rgba(255,255,255,0.7)" }}>
        <Img src={staticFile("posters/p6_mode.jpg")} style={{ position: "absolute", width: 879, left: -81, top: -205 }} />
      </div>
      {feats.map(([ic, label], i) => {
        const k = sp(t, a + 0.35 + i * 0.16, { damping: 12 }), ang = -Math.PI / 2 + ((i - 2) * Math.PI) / 5.2, x = 540 + Math.cos(ang) * 470 * 0 + (i - 2) * 205, y = 1290 - Math.abs(i - 2) * 24;
        return (
          <div key={i} style={{ position: "absolute", left: x - 95, top: y + Math.sin(t * 2.5 + i) * 8, width: 190, textAlign: "center", opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - Math.min(1, k)) * 60}px) scale(${0.6 + 0.4 * Math.min(1.05, k)})` }}>
            <div style={{ width: 120, height: 120, margin: "0 auto", borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 5px rgba(255,211,78,0.8), 0 12px 30px rgba(36,15,70,0.4)" }}>{ic()}</div>
            <div style={{ marginTop: 10, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 28, color: "#fff", textShadow: "0 3px 10px rgba(36,15,70,0.7)" }}>{label}</div>
          </div>
        );
        void ang;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center" }}>
        {[["BUKAN UNTUK", a + 0.1], ["ANAK-ANAK SAHAJA!", a + 0.3]].map(([s, at], i) => { const k = sp(t, at as number, { damping: 13 }); return (
          <div key={i} style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 76, lineHeight: 1.08, color: i ? Y : "#fff", opacity: Math.min(1, k * 1.5) * (1 - lin(t, a + 1.15, a + 1.3, 0, 1)), transform: `translateY(${(1 - Math.min(1, k)) * 40}px)`, textShadow: "0 6px 26px rgba(36,15,70,0.6)" }}>{s as string}</div>); })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center" }}>
        {[["IBU AYAH PUN", a + 1.3], ["BOLEH BELAJAR!", a + 1.45]].map(([s, at], i) => { const k = sp(t, at as number, { damping: 13 }); return (
          <div key={i} style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 76, lineHeight: 1.08, color: i ? Y : "#fff", opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - Math.min(1, k)) * 40}px)`, textShadow: "0 6px 26px rgba(36,15,70,0.6)" }}>{s as string}</div>); })}
      </div>
      <Words t={t} end={T.outro} lines={[{ at: a + 0.9, parts: [["UNTUK "], ["SEISI KELUARGA", true]] }]} />
      <Leaf x={-40} y={-30} s={240} rot={20} /><Leaf x={880} y={1640} s={260} rot={190} />
    </AbsoluteFill>
  );
};
const Outro: React.FC<{ t: number }> = ({ t }) => {
  const am = sp(t, T.nak + 0.15, { damping: 16, stiffness: 120 }), no = sp(t, T.nak + 0.45, { damping: 8, stiffness: 150, mass: 0.9 });
  const lg = sp(t, T.jom - 0.4, { damping: 13, stiffness: 120 }), shine = lin(t, T.chime - 0.1, T.chime + 0.9, 0, 1);
  const h1 = sp(t, T.nak, { damping: 18 }), cta = sp(t, T.jom + 0.1, { damping: 12 }), tag = lin(t, T.jom + 0.4, T.jom + 0.9, 0, 1), b = (i: number) => sp(t, T.amina + i * 0.15, { damping: 12 });
  const bob = Math.sin(t * 2.4) * 8, bob2 = Math.sin(t * 2 + 1) * 6;
  return (
    <AbsoluteFill>
      <Magic t={t} warm={0.8} />
      <div style={{ position: "absolute", left: 540 - 480, top: 520 - 480, width: 960, height: 960, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,211,78,0.3) 0%, rgba(255,211,78,0) 62%)", opacity: lg }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", opacity: Math.min(1, h1 * 1.5), transform: `translateY(${(1 - h1) * 30}px)` }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 66, lineHeight: 1.1, color: "#fff", textShadow: "0 6px 24px rgba(20,5,40,0.6)" }}>KUKUHKAN <span style={{ color: Y }}>ASAS</span></div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 66, lineHeight: 1.1, color: Y, textShadow: "0 0 30px rgba(255,211,78,0.45)" }}>ILMU AGAMA</div>
      </div>
      <LogoGlow width={400} sweep={shine > 0 && shine < 1 ? shine : -1} style={{ left: 540 - 250, top: 300, opacity: Math.min(1, lg * 1.5), transform: `scale(${0.3 + 0.7 * lg})` }} />
      <Img src={staticFile("img/amina_model.png")} style={{ position: "absolute", left: -10, top: 760, height: 600, maskImage: "linear-gradient(to bottom, #000 74%, transparent 98%)", WebkitMaskImage: "linear-gradient(to bottom, #000 74%, transparent 98%)",
        transform: `translateX(${(1 - am) * -480}px) translateY(${bob2}px)`, opacity: Math.min(1, am * 2), filter: "drop-shadow(0 20px 36px rgba(10,2,30,0.55))" }} />
      <Img src={staticFile("img/noori_model.png")} style={{ position: "absolute", left: 790, top: 880, height: 330, transform: `translateX(${(1 - Math.min(1, no)) * 420}px) translateY(${bob - Math.abs(Math.sin(no * Math.PI)) * 50}px) scale(${0.85 + 0.15 * no})`,
        opacity: Math.min(1, no * 2), filter: "drop-shadow(0 20px 36px rgba(10,2,30,0.5))" }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 860, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        <Img src={staticFile("img/badge_gplay.png")} style={{ height: 92, opacity: Math.min(1, b(0) * 2), transform: `scale(${0.5 + 0.5 * b(0)})` }} />
        <Img src={staticFile("img/badge_appstore.svg")} style={{ height: 92, opacity: Math.min(1, b(1) * 2), transform: `scale(${0.5 + 0.5 * b(1)})` }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center" }}>
        <span style={{ display: "inline-block", padding: "22px 56px", borderRadius: 999, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 54, color: C.deep, background: `linear-gradient(90deg, ${Y}, #ffe48f)`,
          boxShadow: "0 16px 46px rgba(255,211,78,0.45)", opacity: Math.min(1, cta * 2), transform: `scale(${0.5 + 0.5 * cta + 0.03 * Math.sin(t * 6) * Math.min(1, cta)})` }}>JOM MUAT TURUN AMINA</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1450, textAlign: "center", opacity: tag, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 40, color: "#fff", textShadow: "0 4px 16px rgba(36,15,70,0.8)" }}>
        Satu Aplikasi Islam Untuk Seisi Keluarga
      </div>
      {[[250, 380, 46], [830, 360, 60], [860, 760, 34], [210, 720, 30]].map(([x, y, s], i) => (
        <Sparkle key={i} x={x} y={y} size={s} rot={t * 40 + i * 30} opacity={Math.min(1, lg) * (0.6 + 0.4 * Math.sin(t * 3 + i))} scale={1 + 0.4 * Math.max(0, 1 - Math.abs(t - T.chime) * 1.5)} />
      ))}
      {Array.from({ length: 40 }).map((_, i) => { const p = lin(t, T.chime + rand(i) * 0.3, T.chime + 1.6, 0, 1, ease); if (p <= 0 || p >= 1) return null; const ang = rand(i + 2) * Math.PI * 2, r = 120 + p * 520;
        return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(ang) * r, top: 550 + Math.sin(ang) * r * 0.8, width: 10, height: 10, borderRadius: 5, background: i % 2 ? Y : "#fff", opacity: 1 - p, boxShadow: `0 0 12px ${Y}` }} />; })}
      <Leaf x={-50} y={-40} s={250} rot={15} /><Leaf x={880} y={1660} s={260} rot={190} />
      <AbsoluteFill style={{ background: "#12062a", opacity: lin(t, T.END - 0.6, T.END, 0, 1) }} />
    </AbsoluteFill>
  );
};

const SC: [number, number, React.FC<{ t: number }>, string][] = [
  [0, T.mode, S1Intro, ""], [T.mode, T.quran, S2Mode, "iris"], [T.quran, T.studio, S3Quran, "page"], [T.studio, T.cikgu, S4Studio, "wipe"], [T.cikgu, T.solat, S5Cikgu, "zoom"],
  [T.solat, T.kuiz, S6Solat, "moon"], [T.kuiz, T.fam, S7Kuiz, "pop"], [T.fam, T.outro, S8Family, "fade"], [T.outro, T.END + 1, Outro, "fade"],
];
export const Promo: React.FC = () => {
  useFonts();
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: C.deep }}>
      {SC.map(([a, b, S, kind], i) => {
        if (t < a - 0.3 || t > b + 0.4) return null;
        return <AbsoluteFill key={i} style={{ isolation: "isolate" }}>{kind ? <Enter t={t} at={a} kind={kind}><S t={t} /></Enter> : <S t={t} />}</AbsoluteFill>;
      })}
      <Trail t={t} at={T.studio} />
      <Flash t={t} at={T.fam} color="255,255,255" peak={0.55} />
      <Flash t={t} at={T.outro} color="255,230,160" peak={0.6} />
      <Audio src={staticFile("music.wav")} />
    </AbsoluteFill>
  );
};
