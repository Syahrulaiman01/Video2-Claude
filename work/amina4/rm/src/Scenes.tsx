// "FROM SCREEN TIME TO MEANINGFUL TIME": scenes 1-8. Absolute time t (seconds on the VO). Timing in timing.json.
import React from "react";
import { AbsoluteFill, Img, staticFile, Easing } from "remotion";
import { C, FONT_HEAD, Phone, Sparkle, lin, rand, sp } from "./brand";
import { Book, Calendar, CineBG, Character, Clock, Dust, Geo, Glyph, GoldStream, Pencil, Star, Sweep, Title, Line, mix } from "./cine";
import T from "./timing.json";

const ease = (x: number) => 1 - Math.pow(1 - x, 3);
const back = Easing.out(Easing.back(1.7));
const PW = 400;

// elastic word: overshoot scale + slight rotation settle (gaming energy)
const Pop: React.FC<{ t: number; at: number; exit?: number; size: number; color?: string; children: string; rot?: number; glow?: boolean; stroke?: boolean }> = ({ t, at, exit, size, color = C.white, children, rot = 0, glow, stroke }) => {
  const k = sp(t, at, { damping: 9, stiffness: 220, mass: 0.7 });
  const o = Math.min(1, lin(t, at, at + 0.08, 0, 1)) * (exit !== undefined ? 1 - lin(t, exit, exit + 0.15, 0, 1) : 1);
  return <div style={{ display: "inline-block", fontFamily: FONT_HEAD, fontWeight: 700, fontSize: size, lineHeight: 1.02, color, whiteSpace: "pre", opacity: o,
    transform: `scale(${0.2 + 0.8 * k}) rotate(${(1 - k) * rot}deg)`, WebkitTextStroke: stroke ? `6px ${C.deep}` : undefined, paintOrder: "stroke fill",
    textShadow: glow ? "0 0 40px rgba(255,211,78,0.6)" : "0 12px 36px rgba(10,2,30,0.55)" }}>{children}</div>;
};
const Controller: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <svg width={260 * s} height={170 * s} viewBox="0 0 260 170">
    <defs><linearGradient id="gc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a66bff" /><stop offset="1" stopColor="#4b1d93" /></linearGradient></defs>
    <path d="M60 20 H200 Q250 20 255 80 Q262 150 220 160 Q190 165 170 125 H90 Q70 165 40 160 Q-2 150 5 80 Q10 20 60 20Z" fill="url(#gc)" stroke="#e7d6ff" strokeWidth={4} />
    <rect x={52} y={62} width={16} height={50} rx={4} fill="#fff" /><rect x={35} y={79} width={50} height={16} rx={4} fill="#fff" />
    <circle cx={190} cy={70} r={11} fill={C.gold} /><circle cx={214} cy={92} r={11} fill="#ff6b8a" /><circle cx={166} cy={92} r={11} fill="#5ad1ff" /><circle cx={190} cy={114} r={11} fill="#6ee7a1" />
  </svg>
);
const Check: React.FC<{ s?: number; k?: number }> = ({ s = 1, k = 1 }) => (
  <svg width={70 * s} height={70 * s} viewBox="0 0 70 70"><circle cx={35} cy={35} r={32} fill="#2fbf71" /><path d="M18 36 L30 48 L52 24" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - k)} /></svg>
);
const Mic: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <div style={{ width: 130 * s, height: 130 * s, borderRadius: "50%", background: `linear-gradient(140deg, ${C.lav}, ${C.royal})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 16px 40px rgba(0,0,0,0.4)" }}>
    <svg width={60 * s} height={76 * s} viewBox="0 0 80 100"><rect x={22} y={4} width={36} height={60} rx={18} fill="#fff" /><path d="M10 46 Q10 78 40 78 Q70 78 70 46" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M40 78 V96" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></svg>
  </div>
);
const Wave: React.FC<{ t: number; n?: number; h?: number }> = ({ t, n = 14, h = 120 }) => (
  <div style={{ display: "flex", gap: 8, alignItems: "center", height: h + 20 }}>
    {Array.from({ length: n }).map((_, i) => <div key={i} style={{ width: 12, borderRadius: 6, background: i % 3 ? C.lav : C.gold, height: 14 + h * Math.abs(Math.sin(t * 6 + i * 0.7)) * (0.35 + 0.65 * rand(i)) }} />)}
  </div>
);
// rich animated gradient-mesh background for the "magical universe"
const Mesh: React.FC<{ t: number; k?: number }> = ({ t, k = 1 }) => (
  <AbsoluteFill style={{ opacity: k }}>
    <AbsoluteFill style={{ background: `linear-gradient(170deg, #3b1784 0%, ${C.royal} 45%, #5c2aa8 70%, #2a0f5a 100%)` }} />
    {[[0.3, 0.25, C.lav], [0.75, 0.45, "#f2a1d6"], [0.4, 0.75, C.gold], [0.8, 0.85, "#7ad3ff"]].map(([x, y, c], i) => (
      <div key={i} style={{ position: "absolute", left: (x as number) * 1080 + Math.sin(t * 0.6 + i) * 120 - 450, top: (y as number) * 1920 + Math.cos(t * 0.5 + i * 2) * 140 - 450,
        width: 900, height: 900, borderRadius: "50%", background: `radial-gradient(${c} 0%, rgba(0,0,0,0) 65%)`, opacity: 0.35 }} />
    ))}
  </AbsoluteFill>
);

// ============ S1 HOOK: split screen 1 JAM vs 5 MINIT ============
export const S1: React.FC<{ t: number }> = ({ t }) => {
  const freeze = T.bosan;
  const tf = Math.min(t, freeze);
  const zoom = lin(t, 0, 0.35, 1.25, 1, ease) * (1 + lin(t, freeze, freeze + 0.3, 0, 0.06, ease));
  const split = lin(t, 0, 0.3, 0, 1, ease);
  const timer = Math.min(60, tf * 26); // digital timer races to 60:00
  const flash = lin(t, freeze, freeze + 0.04, 0, 0.5) * lin(t, freeze + 0.04, freeze + 0.3, 1, 0);
  const gray = lin(t, freeze, freeze + 0.2, 0, 1);
  const qm = sp(t, T.qmark, { damping: 7, stiffness: 160 });
  const out = lin(t, T.s2, T.s2 + 0.5, 0, 1);
  return (
    <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
      <AbsoluteFill style={{ filter: `saturate(${1 - gray * 0.55}) brightness(${1 - gray * 0.25})`, opacity: 1 - out }}>
        {/* LEFT: gaming energy */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, overflow: "hidden", transform: `translateX(${(1 - split) * -540}px)`,
          background: "radial-gradient(90% 50% at 50% 45%, #8a3cff 0%, #3b0f8a 55%, #14052e 100%)" }}>
          {Array.from({ length: 14 }).map((_, i) => <div key={i} style={{ position: "absolute", left: -100, top: ((i * 160 + tf * 900) % 2200) - 200, width: 800, height: 4,
            background: "linear-gradient(90deg, rgba(255,211,78,0), rgba(255,211,78,0.5), rgba(255,211,78,0))", transform: "rotate(-12deg)" }} />)}
          <div style={{ position: "absolute", left: 270 - 160, top: 760, transform: `rotate(${Math.sin(tf * 5) * 10}deg) translateY(${Math.sin(tf * 6) * 18}px)` }}><Controller s={1.25} /></div>
          {[[90, 560, 0.9], [420, 640, 0.7], [120, 1100, 0.6], [440, 1180, 1]].map(([x, y, s], i) => {
            const k = sp(t, 0.2 + i * 0.25, { damping: 7 });
            return <div key={i} style={{ position: "absolute", left: x - 45, top: y - 45 + Math.sin(tf * 4 + i) * 12, transform: `scale(${k * (s as number)}) rotate(${tf * 90 + i * 30}deg)` }}><Star c={C.gold} /></div>;
          })}
          <div style={{ position: "absolute", left: 0, width: 540, top: 1290, textAlign: "center", fontFamily: "monospace", fontWeight: 700, fontSize: 64, color: "#7dffb0", textShadow: "0 0 20px #3dff8a" }}>
            {String(Math.floor(timer)).padStart(2, "0")}:{String(Math.floor((timer % 1) * 60)).padStart(2, "0")}
          </div>
          <div style={{ position: "absolute", left: 0, width: 540, top: 420, textAlign: "center" }}><Pop t={t} at={T.jam - 0.15} size={150} color={C.gold} rot={-12} stroke>1 JAM</Pop></div>
        </div>
        {/* RIGHT: quiet book + slow clock */}
        <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, overflow: "hidden", transform: `translateX(${(1 - split) * 540}px)`,
          background: "radial-gradient(90% 50% at 50% 45%, #4a3a6e 0%, #2a2140 55%, #120d1e 100%)" }}>
          <div style={{ position: "absolute", left: 270 - 120, top: 640, transform: `rotate(${-6 + Math.sin(tf * 0.8) * 2}deg)` }}><Book c="#e9e3ff" s={1.6} /></div>
          <div style={{ position: "absolute", left: 270 - 150, top: 950, opacity: 0.9 }}><Clock t={tf} r={110} hands={tf * 0.02} ring={0} /></div>
          <div style={{ position: "absolute", left: 0, width: 540, top: 420, textAlign: "center" }}><Pop t={t} at={T.minit - 0.15} size={130} color={C.lav} rot={8}>5 MINIT</Pop></div>
          <div style={{ position: "absolute", left: 0, width: 540, top: 1340, textAlign: "center", fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 56, color: "rgba(255,255,255,0.6)",
            opacity: lin(t, T.bosan - 0.1, T.bosan + 0.3, 0, 1) }}>zzz…</div>
        </div>
        {/* centre divider with VS */}
        <div style={{ position: "absolute", left: 536, top: 0, width: 8, height: 1920 * split, background: `linear-gradient(${C.gold}, #fff, ${C.gold})`, boxShadow: `0 0 30px ${C.gold}` }} />
        <div style={{ position: "absolute", left: 540 - 85, top: 960 - 85, width: 170, height: 170, borderRadius: "50%", background: C.gold, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 80, color: C.deep, transform: `scale(${sp(t, 0.15, { damping: 8 })}) rotate(${Math.sin(tf * 3) * 6}deg)`, boxShadow: "0 0 50px rgba(255,211,78,0.7)" }}>VS</div>
        {/* headline across the top */}
        <div style={{ position: "absolute", left: 60, right: 60, top: 170, textAlign: "center" }}>
          <Pop t={t} at={0.05} size={74} stroke>MAIN GAME</Pop><Pop t={t} at={0.3} size={74} color={C.gold} stroke> VS </Pop>
          <div><Pop t={t} at={0.55} size={74} color={C.lav} stroke>BELAJAR AGAMA</Pop></div>
        </div>
      </AbsoluteFill>
      {/* big question mark after the freeze */}
      <div style={{ position: "absolute", left: 540 - 220, top: 1380, width: 440, textAlign: "center", fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 380, lineHeight: 1, color: C.gold,
        opacity: Math.min(1, qm * 2) * (1 - out), transform: `scale(${qm}) rotate(${(1 - qm) * 40 + Math.sin(t * 3) * 5}deg)`, textShadow: "0 0 60px rgba(255,211,78,0.6)", WebkitTextStroke: `10px ${C.deep}`, paintOrder: "stroke fill" }}>?</div>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};

// ============ S2 SHATTER -> MAGICAL UNIVERSE, UBAH CARA BELAJAR ============
export const S2: React.FC<{ t: number }> = ({ t }) => {
  const burst = lin(t, T.s2, T.s2 + 1.0, 0, 1, ease);
  const world = lin(t, T.s2 + 0.4, T.s2 + 1.3, 0, 1, ease);
  const fly = lin(t, T.s3 - 0.7, T.s3 + 0.1, 0, 1, Easing.in(Easing.cubic)); // fly-through into the next world
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "#14052e" }} />
      <AbsoluteFill style={{ transform: `scale(${1 + fly * 2.2})`, opacity: 1 - fly * 0.6 }}>
        <Mesh t={t} k={world} />
        <Geo opacity={world * 0.8} t={t} />
        {/* the old split shatters into golden particles */}
        {Array.from({ length: 140 }).map((_, i) => {
          const x0 = rand(i) * 1080, y0 = rand(i + 99) * 1920, a = rand(i + 7) * Math.PI * 2, d = 200 + rand(i + 3) * 700;
          return <div key={i} style={{ position: "absolute", left: x0 + Math.cos(a) * d * burst, top: y0 + Math.sin(a) * d * burst - burst * 200, width: 10, height: 10, borderRadius: "50%",
            background: i % 5 ? C.gold : C.lav, boxShadow: `0 0 14px ${C.gold}`, opacity: (1 - burst * 0.85) }} />;
        })}
        {/* floating magical objects */}
        {[[150, 620, "book"], [920, 560, "star"], [120, 1350, "pencil"], [930, 1300, "book"], [540, 1580, "star"]].map(([x, y, k], i) => {
          const p = sp(t, T.s2 + 0.5 + i * 0.12, { damping: 10 });
          return <div key={i} style={{ position: "absolute", left: (x as number) - 70, top: (y as number) - 55 + Math.sin(t * 2 + i) * 18, transform: `scale(${p}) rotate(${Math.sin(t + i) * 14}deg)`, opacity: p }}>
            {k === "book" ? <Book c={i % 2 ? "#ffd1ec" : "#fff"} /> : k === "star" ? <Star /> : <Pencil />}
          </div>;
        })}
        <Dust t={t} amount={world} n={40} />
        {/* UBAH / CARA / BELAJAR: three different movements */}
        <div style={{ position: "absolute", left: 60, right: 60, top: 700, textAlign: "center" }}>
          {(() => {
            const k1 = sp(t, T.ubah, { damping: 8, stiffness: 200 }); // drops from above
            const k2 = lin(t, T.cara, T.cara + 0.35, 0, 1, ease); // slides from right
            const k3 = sp(t, T.belajar, { damping: 10, stiffness: 180 }); // scale-up with glow
            const st: React.CSSProperties = { fontFamily: FONT_HEAD, fontWeight: 700, lineHeight: 1.02, WebkitTextStroke: `7px ${C.deep}`, paintOrder: "stroke fill" };
            return <>
              <div style={{ ...st, fontSize: 190, color: C.white, opacity: Math.min(1, k1 * 3), transform: `translateY(${(1 - k1) * -500}px)` }}>UBAH</div>
              <div style={{ ...st, fontSize: 170, color: C.lav, opacity: k2, transform: `translateX(${(1 - k2) * 700}px) skewX(${(1 - k2) * -20}deg)` }}>CARA</div>
              <div style={{ ...st, fontSize: 170, color: C.gold, opacity: Math.min(1, k3 * 2), transform: `scale(${0.3 + 0.7 * k3})`, textShadow: "0 0 50px rgba(255,211,78,0.7)" }}>BELAJAR</div>
            </>;
          })()}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#fff", opacity: lin(t, T.s3 - 0.15, T.s3, 0, 0.7) }} />
    </AbsoluteFill>
  );
};

// ============ S3 PRODUCT REVEAL ============
export const S3: React.FC<{ t: number }> = ({ t }) => {
  const plat = lin(t, T.s3, T.s3 + 0.5, 0, 1, ease);
  const rise = sp(t, T.s3 + 0.25, { damping: 15, stiffness: 90 });
  const logo = sp(t, T.amina - 0.1, { damping: 12, stiffness: 120 });
  const am = sp(t, T.amina + 0.5, { damping: 15, stiffness: 100 });
  const no = sp(t, T.amina + 0.8, { damping: 7, stiffness: 150 });
  const rotY = lin(t, T.s3 + 0.2, T.s4, -35, 20, (x) => x);
  const flashIn = lin(t, T.s3, T.s3 + 0.3, 0.7, 0);
  return (
    <AbsoluteFill>
      <Mesh t={t} />
      <Dust t={t} n={40} />
      {/* logo behind the device */}
      <Img src={staticFile("img/logo.png")} style={{ position: "absolute", left: 540 - 260, top: 270, width: 520, opacity: Math.min(1, logo * 1.5) * 0.95,
        transform: `scale(${0.5 + 0.5 * logo})`, filter: "drop-shadow(0 0 40px rgba(255,255,255,0.6))" }} />
      {/* glowing circular platform */}
      <div style={{ position: "absolute", left: 540 - 330, top: 1440, width: 660, height: 160, borderRadius: "50%", opacity: plat,
        background: "radial-gradient(rgba(255,230,150,0.95) 0%, rgba(255,211,78,0.5) 40%, rgba(255,211,78,0) 70%)", transform: `scale(${0.4 + 0.6 * plat})` }} />
      <div style={{ position: "absolute", left: 540 - 260, top: 1475, width: 520, height: 90, borderRadius: "50%", border: `5px solid ${C.gold}`, opacity: plat, boxShadow: `0 0 40px ${C.gold}` }} />
      {/* light beam */}
      <div style={{ position: "absolute", left: 540 - 220, top: 700, width: 440, height: 860, background: "linear-gradient(0deg, rgba(255,211,78,0.35), rgba(255,211,78,0))", opacity: plat * (1 - rise * 0.5),
        clipPath: "polygon(20% 0, 80% 0, 100% 100%, 0 100%)" }} />
      <div style={{ position: "absolute", inset: 0, perspective: 1600 }}>
        <div style={{ position: "absolute", left: 540 - PW / 2 - 12, top: 730 + (1 - rise) * 760, transform: `rotateY(${rotY}deg) rotateX(${(1 - rise) * 20}deg)`, opacity: Math.min(1, rise * 2) }}>
          <div style={{ position: "relative" }}>
            <Phone screen="screen_home.jpg" width={PW} style={{ position: "relative" }} />
            <Sweep k={lin(t, T.amina, T.amina + 0.9, 0, 1)} w={PW * 1.06} h={PW * 2} radius={PW * 0.14} />
          </div>
        </div>
      </div>
      <Character src="amina_model.png" h={600} fade style={{ left: -70, top: 1000, opacity: Math.min(1, am * 2), transform: `translateX(${(1 - am) * -420}px)` }} />
      <Character src="noori_model.png" h={300} style={{ left: 800, top: 1050, opacity: Math.min(1, no * 2), transform: `translateX(${(1 - Math.min(1, no)) * 320}px) translateY(${-Math.abs(Math.sin(no * Math.PI)) * 60 + Math.sin(t * 3) * 8}px)` }} />
      {[[140, 560, 50], [940, 620, 60], [900, 980, 36], [160, 900, 40]].map(([x, y, s], i) => <Sparkle key={i} x={x} y={y} size={s} rot={t * 60 + i * 20} opacity={logo * (0.6 + 0.4 * Math.sin(t * 4 + i))} />)}
      {/* headlines in the order they are spoken */}
      <Line top={150}><Pop t={t} at={T.pembelajaran} exit={T.interaktif - 0.12} size={84} color={C.lav} stroke>PEMBELAJARAN ISLAM</Pop></Line>
      <Line top={150}><Pop t={t} at={T.interaktif} exit={T.menyeronokkan - 0.12} size={120} color={C.gold} rot={-8} stroke>INTERAKTIF</Pop></Line>
      <Line top={150}><Pop t={t} at={T.menyeronokkan} exit={T.s4 - 0.2} size={100} color={C.white} rot={8} stroke>MENYERONOKKAN</Pop></Line>
      <AbsoluteFill style={{ background: "#fff", opacity: flashIn }} />
    </AbsoluteFill>
  );
};

// ============ S4 RAPID-FIRE FEATURES (5 unique transitions) ============
const KAFA = [["Akidah", "#7ad3ff"], ["Ibadah", "#6ee7a1"], ["Sirah", C.gold], ["Akhlak", "#ff9ec7"], ["Jawi", C.lav]];
export const S4: React.FC<{ t: number }> = ({ t }) => {
  const F = T.features;
  const win = (i: number) => [F[i] - 0.25, i < 4 ? F[i + 1] - 0.2 : T.s5 - 0.1] as [number, number];
  const vis = (i: number) => { const [a, b] = win(i); return t >= a && t < b + 0.25; };
  const kin = (i: number, d = 0.4) => lin(t, win(i)[0], win(i)[0] + d, 0, 1, ease);
  const kout = (i: number) => lin(t, win(i)[1], win(i)[1] + 0.25, 0, 1, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill>
      <Mesh t={t} />
      <Geo opacity={0.5} t={t} />
      {/* 1 ASAS FARDHU AIN: phone swings in from the left with floating topic cards (real Kuiz/modul screen) */}
      {vis(0) && (() => {
        const k = sp(t, win(0)[0], { damping: 14, stiffness: 120 }), o = kout(0);
        return <AbsoluteFill style={{ opacity: 1 - o, transform: `translateX(${o * -700}px)` }}>
          <div style={{ position: "absolute", inset: 0, perspective: 1400 }}>
            <div style={{ position: "absolute", left: 540 - PW / 2 - 12 - (1 - k) * 700, top: 540, transform: `rotateY(${(1 - k) * 60 + 10}deg)` }}>
              <Phone screen="screen_kuiz.jpg" width={PW} style={{ position: "relative" }} scrollY={lin(t, F[0], F[1], 0, 220)} />
            </div>
          </div>
          {["Rukun Iman", "Rukun Islam", "Mengenal Allah"].map((s, i) => {
            const p = sp(t, F[0] + 0.1 + i * 0.15, { damping: 9 });
            const pos = [[60, 760], [710, 900], [70, 1250]][i];
            return <div key={s} style={{ position: "absolute", left: pos[0], top: pos[1] + Math.sin(t * 3 + i) * 10, padding: "20px 28px", borderRadius: 24, background: "rgba(255,255,255,0.95)",
              fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 42, color: C.deep, boxShadow: "0 16px 40px rgba(0,0,0,0.35)", transform: `scale(${p}) rotate(${(i - 1) * 5}deg)`, borderLeft: `10px solid ${C.gold}` }}>{s}</div>;
          })}
          <Line top={240}><Pop t={t} at={F[0]} size={104} stroke>ASAS FARDHU AIN</Pop></Line>
        </AbsoluteFill>;
      })()}
      {/* 2 ULANG KAJI KAFA: no KAFA screen supplied -> 3D stack of colourful subject cards (decorative, not app UI) */}
      {vis(1) && (() => {
        const k = kin(1, 0.35), o = kout(1);
        return <AbsoluteFill style={{ opacity: 1 - o, transform: `scale(${1 + o * 0.4})` }}>
          <div style={{ position: "absolute", inset: 0, perspective: 1200 }}>
            {KAFA.map(([name, col], i) => {
              const fan = lin(t, F[1] + 0.1, F[1] + 0.7, 0, 1, back);
              return <div key={name} style={{ position: "absolute", left: 540 - 210, top: 720, width: 420, height: 560, borderRadius: 40, background: `linear-gradient(160deg, ${col}, ${mix(col, "#240F46", 0.35)})`,
                boxShadow: "0 30px 60px rgba(0,0,0,0.4)", transform: `translateY(${(1 - k) * 900 + i * -14}px) rotateX(${20 - fan * 10}deg) rotateZ(${(i - 2) * 10 * fan}deg) translateX(${(i - 2) * 70 * fan}px) translateZ(${i * 20}px)`,
                display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 50, fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 64, color: C.deep }}>
                <div style={{ position: "absolute", top: 70, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Book c="#fff" s={1.3} /></div>{name}
              </div>;
            })}
          </div>
          <Line top={240}><Pop t={t} at={F[1]} size={110} color={C.gold} stroke>ULANG KAJI KAFA</Pop></Line>
        </AbsoluteFill>;
      })()}
      {/* 3 JAWAB KUIZ: real question screen, external pointer + golden focus ring, celebration */}
      {vis(2) && (() => {
        const k = kin(2, 0.3), o = kout(2), ring = lin(t, F[2] + 0.35, F[2] + 0.7, 0, 1, ease), cel = lin(t, F[2] + 0.75, F[2] + 1.4, 0, 1, ease);
        // answer area in screen_soalan: options start ~y 0.5 of screen height (fractions of width: y 1.06-1.86)
        return <AbsoluteFill style={{ opacity: 1 - o, clipPath: `circle(${k * 120}% at 50% 50%)` }}>
          <div style={{ position: "absolute", left: 540 - PW / 2 - 12, top: 500, transform: `rotate(${(1 - k) * -10}deg)` }}>
            <Phone screen="screen_soalan.jpg" width={PW} style={{ position: "relative" }} />
            <div style={{ position: "absolute", left: PW * 0.03 + PW * 0.02, top: PW * 0.03 + PW * 1.04, width: PW * 0.96, height: PW * 0.82, borderRadius: 26, border: `6px solid ${C.gold}`,
              opacity: ring, transform: `scale(${1.2 - 0.2 * ring})`, boxShadow: `0 0 ${40 * ring}px ${C.gold}` }} />
          </div>
          {/* pointer hand-free: a glowing arrow cursor */}
          <svg width={140} height={140} viewBox="0 0 100 100" style={{ position: "absolute", left: 760 - (1 - ring) * -200, top: 1060 + Math.sin(t * 6) * 10, opacity: ring, filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.4))" }}>
            <path d="M10 10 L80 45 L48 52 L62 86 L50 92 L36 58 L14 78Z" fill="#fff" stroke={C.deep} strokeWidth={4} strokeLinejoin="round" />
          </svg>
          {Array.from({ length: 22 }).map((_, i) => {
            const a = (i / 22) * Math.PI * 2, d = cel * (200 + rand(i) * 260);
            return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * d - 20, top: 1150 + Math.sin(a) * d - 20 + cel * cel * 120, opacity: cel > 0 ? 1 - cel * 0.8 : 0, transform: `rotate(${cel * 360}deg) scale(${0.4 + rand(i + 3) * 0.5})` }}>
              {i % 3 ? <Star s={0.5} c={[C.gold, "#ff9ec7", "#7ad3ff"][i % 3]} /> : <div style={{ width: 22, height: 22, borderRadius: 4, background: "#6ee7a1" }} />}
            </div>;
          })}
          <Line top={240}><Pop t={t} at={F[2]} size={120} color={C.white} stroke>JAWAB KUIZ</Pop></Line>
        </AbsoluteFill>;
      })()}
      {/* 4 BELAJAR MENGAJI: vertical transition Quran list -> recitation screen, mic + waveform outside */}
      {vis(3) && (() => {
        const k = kin(3, 0.35), o = kout(3), v = lin(t, F[3] + 0.6, F[3] + 1.0, 0, 1, Easing.inOut(Easing.cubic));
        const PH = Math.round(PW * (2447 / 1159)) * 0.9 + PW * 0.06 + 6;
        return <AbsoluteFill style={{ opacity: 1 - o, transform: `translateY(${(1 - k) * 1200 + o * -400}px)` }}>
          <div style={{ position: "absolute", left: 540 - PW / 2 - 12, top: 500, width: PW + 30, height: PH, overflow: "hidden", borderRadius: PW * 0.14 }}>
            <div style={{ position: "absolute", top: -v * (PH + 30) }}><Phone screen="screen_quran.jpg" width={PW} style={{ position: "relative" }} glow={false} /></div>
            <div style={{ position: "absolute", top: (1 - v) * (PH + 30) }}><Phone screen="screen_ayat.jpg" width={PW} style={{ position: "relative" }} glow={false} /></div>
          </div>
          <div style={{ position: "absolute", left: 60, top: 1120, transform: `scale(${sp(t, F[3] + 0.9, { damping: 8 })})` }}><Mic /></div>
          <div style={{ position: "absolute", left: 790, top: 1080, opacity: v }}><Wave t={t} n={10} /></div>
          <Line top={240}><Pop t={t} at={F[3]} size={110} color={C.gold} stroke>BELAJAR MENGAJI</Pop></Line>
        </AbsoluteFill>;
      })()}
      {/* 5 TANYA CIKGU AMINA: character slides in, real chat screen, decorative bubbles */}
      {vis(4) && (() => {
        const k = kin(4, 0.5), am = sp(t, F[4] - 0.1, { damping: 15, stiffness: 110 }), o = kout(4);
        return <AbsoluteFill style={{ opacity: 1 - o }}>
          <div style={{ position: "absolute", left: 600 - (1 - k) * -500, top: 520 }}><Phone screen="screen_chat.jpg" width={PW} style={{ position: "relative" }} /></div>
          <Character src="amina_model.png" h={760} fade style={{ left: -40, top: 760, opacity: Math.min(1, am * 2), transform: `translateX(${(1 - am) * -500}px)` }} />
          {[["?", 430, 640, 0.3], ["💬", 520, 1280, 0.6], ["✨", 380, 980, 0.9]].map(([ch, x, y, d], i) => {
            const p = sp(t, F[4] + (d as number), { damping: 8 });
            return <div key={i} style={{ position: "absolute", left: x as number, top: (y as number) + Math.sin(t * 3 + i) * 10, width: 130, height: 100, borderRadius: 40, background: "#fff", transform: `scale(${p})`,
              display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 60, color: C.royal, boxShadow: "0 14px 30px rgba(0,0,0,0.3)" }}>{ch}</div>;
          })}
          <Line top={240}><Pop t={t} at={F[4] + 0.1} size={96} color={C.white} stroke>TANYA CIKGU AMINA</Pop></Line>
        </AbsoluteFill>;
      })()}
    </AbsoluteFill>
  );
};

// ============ S5 NOORI ============
export const S5: React.FC<{ t: number }> = ({ t }) => {
  const plat = lin(t, T.s5, T.s5 + 0.5, 0, 1, ease);
  const nb = sp(t, T.noori, { damping: 6, stiffness: 150, mass: 0.9 });
  const squash = 1 + Math.sin(Math.min(1, Math.max(0, t - T.noori) * 2.4) * Math.PI) * 0.14;
  const jr = lin(t, T.membesar - 0.4, T.membesar + 0.2, 0, 1, ease);
  const lit = lin(t, T.membesar - 0.1, T.s6 - 0.3, 0, 6, (x) => x);
  const STX = [124, 287, 452, 616, 779, 943].map((x) => x * (960 / 1069) + 60);
  const SY = 1400 + 60 * (960 / 1069);
  return (
    <AbsoluteFill>
      <Mesh t={t} />
      <Dust t={t} n={50} />
      {/* magical platform with rotating golden rings */}
      {[340, 260, 180].map((r, i) => (
        <div key={r} style={{ position: "absolute", left: 540 - r, top: 1120 - r, width: r * 2, height: r * 2, borderRadius: "50%", border: `${(5 - i) * 2}px ${i === 1 ? "dashed" : "solid"} ${C.gold}`,
          opacity: plat * (0.9 - i * 0.2), transform: `scaleY(0.28) rotate(${t * (i % 2 ? -20 : 20)}deg)`, boxShadow: i === 0 ? `0 0 40px ${C.gold}` : undefined }} />
      ))}
      <div style={{ position: "absolute", left: 540 - 300, top: 560, width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(rgba(255,211,78,0.5), rgba(255,211,78,0) 65%)", opacity: nb }} />
      {(() => {
        const pulse = 1 + 0.08 * Math.sin(t * 9), o = lin(t, T.s5, T.s5 + 0.4, 0, 1) * (1 - lin(t, T.noori - 0.1, T.noori + 0.15, 0, 1)), pop = lin(t, T.noori - 0.1, T.noori + 0.3, 0, 1);
        return <>
          <div style={{ position: "absolute", left: 540 - 130, top: 880, width: 260, height: 260, borderRadius: "50%", opacity: o, transform: `scale(${pulse * (1 + pop)})`,
            background: "radial-gradient(#fffbe6 0%, rgba(255,211,78,0.9) 30%, rgba(255,211,78,0) 70%)" }} />
          {Array.from({ length: 18 }).map((_, i) => {
            const a = (i / 18) * Math.PI * 2, d = 80 + pop * 520;
            return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * d - 6, top: 1010 + Math.sin(a) * d - 6, width: 12, height: 12, borderRadius: "50%", background: C.gold,
              boxShadow: `0 0 14px ${C.gold}`, opacity: pop > 0 ? 1 - pop : 0 }} />;
          })}
        </>;
      })()}
      <Line top={190}><Title t={t} at={T.s5 + 0.05} exit={T.comel - 0.25} size={96} mode="track" color={C.lav}>PALING MENARIK…</Title></Line>
      <Img src={staticFile("img/noori_model.png")} style={{ position: "absolute", left: 540 - 220, top: 590, width: 440, transformOrigin: "50% 100%",
        opacity: Math.min(1, nb * 3), transform: `translateY(${(1 - nb) * 300 + Math.sin(t * 3) * 10}px) scale(${(0.3 + 0.7 * Math.min(1, nb)) * squash}, ${(0.3 + 0.7 * Math.min(1, nb)) / squash})`, filter: "drop-shadow(0 30px 50px rgba(255,211,78,0.4))" }} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 + t * 0.6;
        return <Sparkle key={i} x={540 + Math.cos(a) * 300} y={860 + Math.sin(a) * 300} size={30 + (i % 3) * 12} rot={t * 80} opacity={nb * (0.5 + 0.5 * Math.sin(t * 5 + i))} />;
      })}
      <Line top={150}><Pop t={t} at={T.comel} size={130} color={C.gold} rot={-10} stroke glow>KENALI NOORI!</Pop></Line>
      <Line top={300}><Title t={t} at={T.membesar - 0.3} size={66} mode="rise">MEMBESAR SAMBIL BELAJAR</Title></Line>
      {/* real growth journey strip, connected by a golden path, lit stage by stage */}
      <div style={{ position: "absolute", left: 60, top: 1400, width: 960, opacity: jr, transform: `translateY(${(1 - jr) * 80}px)` }}>
        <div style={{ position: "relative", borderRadius: 26, overflow: "hidden", boxShadow: "0 24px 60px rgba(0,0,0,0.45), 0 0 0 4px rgba(255,211,78,0.7)" }}>
          <Img src={staticFile("img/journey.jpg")} style={{ width: 960, display: "block" }} />
          <Sweep k={lin(t, T.membesar + 0.3, T.membesar + 1.2, 0, 1)} w={960} h={180} />
        </div>
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: jr }}>
        <path d={`M${STX[0]} ${SY} L${STX[0] + (STX[5] - STX[0]) * Math.min(1, lit / 5)} ${SY}`} stroke={C.gold} strokeWidth={8} strokeLinecap="round" opacity={0.8} style={{ filter: `drop-shadow(0 0 10px ${C.gold})` }} />
      </svg>
      {STX.map((x, i) => {
        const on = lit >= i, cur = Math.floor(lit) === i;
        return <div key={i} style={{ position: "absolute", left: x - 58, top: SY - 58, width: 116, height: 116, borderRadius: "50%", border: `5px solid ${C.gold}`,
          opacity: jr * (on ? 1 : 0), transform: `scale(${cur ? 1.12 + 0.05 * Math.sin(t * 10) : 1})`, boxShadow: cur ? `0 0 40px ${C.gold}` : undefined }} />;
      })}
    </AbsoluteFill>
  );
};

// ============ S6 NOT JUST FOR CHILDREN: 3-phone carousel ============
const SolatCard: React.FC = () => (
  <div style={{ width: PW + 24, height: PW * 1.96, borderRadius: PW * 0.14, background: "linear-gradient(170deg, #3b1d6e, #1d0b3a)", border: `3px solid ${C.gold}`,
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 34 }}>
    <svg width={220} height={220} viewBox="0 0 220 220">
      <path d="M40 200 V120 Q40 70 110 50 Q180 70 180 120 V200Z" fill="none" stroke={C.gold} strokeWidth={8} />
      <path d="M110 50 V20" stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
      <path d="M124 14 A14 14 0 1 1 104 30 A11 11 0 1 0 124 14Z" fill={C.gold} />
      <circle cx={110} cy={135} r={38} fill="none" stroke={C.lav} strokeWidth={6} />
      <path d="M110 135 V112 M110 135 L128 146" stroke={C.lav} strokeWidth={6} strokeLinecap="round" />
    </svg>
    {["Subuh", "Zohor", "Asar", "Maghrib", "Isyak"].map((n) => <div key={n} style={{ width: PW * 0.75, height: 10, borderRadius: 5, background: "rgba(196,154,245,0.35)" }} />)}
  </div>
);
const FAM = [{ key: "quran", label: "BACA AL-QURAN" }, { key: "solat", label: "WAKTU SOLAT" }, { key: "ilmu", label: "DALAMI ILMU AGAMA" }];
export const S6: React.FC<{ t: number }> = ({ t }) => {
  const at = [T.quran, T.solat, T.ilmu];
  const enter = lin(t, T.s6, T.s6 + 0.6, 0, 1, ease);
  let idx = 0; at.forEach((a, i) => { if (t >= a - 0.25) idx = i; });
  const k = lin(t, at[idx] - 0.25, at[idx] + 0.25, 0, 1, Easing.inOut(Easing.cubic));
  const pos = (i: number) => { const prev = i - Math.max(0, idx - 1), cur = i - idx; return idx === 0 ? cur : prev + (cur - prev) * k; };
  const fam = lin(t, T.keluarga - 0.2, T.keluarga + 0.4, 0, 1, ease);
  const phonesIn = lin(t, T.s6 + 0.45, T.s6 + 1.1, 0, 1, ease);
  return (
    <AbsoluteFill>
      <CineBG t={t} light={0.95} warm={0.5} pattern={enter} spot={[50, 45]} />
      <AbsoluteFill style={{ background: "radial-gradient(80% 45% at 50% 100%, rgba(196,154,245,0.4) 0%, rgba(196,154,245,0) 70%)" }} />
      <Line top={170}>
        <div style={{ opacity: 1 - lin(t, T.quran - 0.4, T.quran - 0.1, 0, 1) }}>
          <Pop t={t} at={T.s6 + 0.05} size={118} stroke>BUKAN UNTUK</Pop>
          <div><Pop t={t} at={T.s6 + 0.3} size={150} color={C.gold} rot={-6} stroke glow>ANAK JE!</Pop></div>
        </div>
      </Line>
      <div style={{ position: "absolute", inset: 0, perspective: 1800, opacity: phonesIn * (1 - fam * 0.7) }}>
        {FAM.map((f, i) => {
          const r = pos(i), a = Math.abs(r);
          return <div key={f.key} style={{ position: "absolute", left: 540 - PW / 2 - 12 + r * 330, top: 560 + a * 70, opacity: a > 1.3 ? 0 : 1 - a * 0.35,
            transform: `rotateY(${-r * 34}deg) scale(${1 - a * 0.22})`, zIndex: 10 - Math.round(a * 3), filter: `drop-shadow(0 30px 40px rgba(20,5,40,0.5))` }}>
            {f.key === "solat" ? <SolatCard /> : <Phone screen={f.key === "quran" ? "screen_quran.jpg" : "screen_chat.jpg"} width={PW} glow={false} style={{ position: "relative", border: `3px solid ${C.gold}` }} />}
          </div>;
        })}
      </div>
      {FAM.map((f, i) => (
        <Line key={f.key} top={300}><Pop t={t} at={at[i]} exit={i < 2 ? at[i + 1] - 0.3 : T.keluarga - 0.3} size={i === 2 ? 92 : 112} color={i === 1 ? C.gold : C.white} stroke>{f.label}</Pop></Line>
      ))}
      <div style={{ position: "absolute", left: 60, right: 60, top: 760, textAlign: "center", opacity: fam, transform: `scale(${0.7 + 0.3 * fam})` }}>
        <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 100, color: C.white, WebkitTextStroke: `6px ${C.deep}`, paintOrder: "stroke fill" }}>UNTUK SEISI</div>
        <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 150, color: C.gold, textShadow: "0 0 50px rgba(255,211,78,0.6)", WebkitTextStroke: `6px ${C.deep}`, paintOrder: "stroke fill" }}>KELUARGA</div>
      </div>
    </AbsoluteFill>
  );
};

// ============ S7 10 MINIT ============
export const S7: React.FC<{ t: number }> = ({ t }) => {
  const c = sp(t, T.s7, { damping: 16, stiffness: 90 });
  const ten = sp(t, T.sepuluh, { damping: 9, stiffness: 160 });
  const hands = lin(t, T.s7, T.sepuluh, 0, 1.5, Easing.inOut(Easing.cubic));
  const cal = lin(t, T.sehari, T.sehari + 0.4, 0, 1, ease);
  const kons = lin(t, T.konsisten, T.konsisten + 0.5, 0, 1, ease);
  return (
    <AbsoluteFill>
      <Mesh t={t} />
      <div style={{ position: "absolute", left: 540 - 300, top: 470, opacity: c * (1 - kons * 0.25), transform: `scale(${(0.5 + 0.5 * c) * (1 - cal * 0.15)}) perspective(1200px) rotateX(${(1 - c) * 50}deg)`, transformOrigin: "50% 0%" }}>
        <Clock t={t} r={260} hands={hands} ring={ten * 0.6} />
        <div style={{ position: "absolute", left: 0, width: 600, top: 170, textAlign: "center", fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 230, lineHeight: 1, color: C.gold,
          opacity: Math.min(1, ten * 2), transform: `scale(${0.3 + 0.7 * ten})`, WebkitTextStroke: `8px ${C.deep}`, paintOrder: "stroke fill", textShadow: "0 0 50px rgba(255,211,78,0.6)" }}>10</div>
      </div>
      <Line top={160}><Title t={t} at={T.s7} exit={T.sepuluh - 0.2} size={80} mode="rise" color={C.lav}>TAK PERLU SEJAM</Title></Line>
      <Line top={150}><Pop t={t} at={T.sepuluh + 0.15} size={130} stroke>10 MINIT</Pop></Line>
      <Line top={290}><Pop t={t} at={T.sehari} size={96} color={C.gold} stroke>SETIAP HARI</Pop></Line>
      {/* calendar cards with checkmarks (decorative routine, not an app feature) */}
      {[0, 1, 2, 3, 4].map((i) => {
        const p = sp(t, T.sehari + 0.15 + i * 0.16, { damping: 10 }), ck = lin(t, T.sehari + 0.35 + i * 0.16, T.sehari + 0.6 + i * 0.16, 0, 1);
        return <div key={i} style={{ position: "absolute", left: 90 + i * 186, top: 1200 + (i % 2) * 30, transform: `scale(${p * 0.9}) rotate(${(i - 2) * 4}deg)`, opacity: p }}>
          <Calendar day={i + 1} s={0.9} />
          <div style={{ position: "absolute", right: -12, bottom: -12 }}><Check s={0.9} k={ck} /></div>
        </div>;
      })}
      <div style={{ position: "absolute", left: 60, right: 60, top: 1470, textAlign: "center" }}>
        <div style={{ position: "relative", display: "inline-block", fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 120, color: C.gold, opacity: kons, letterSpacing: `${(1 - kons) * 0.3}em`,
          WebkitTextStroke: `6px ${C.deep}`, paintOrder: "stroke fill", textShadow: "0 0 40px rgba(255,211,78,0.6)" }}>
          KONSISTEN
          <Sweep k={lin(t, T.konsisten + 0.4, T.konsisten + 1.1, 0, 1)} w={700} h={140} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============ S8 MEANINGFUL SCREEN TIME ============
const FEED = ["❤ 2.1k", "▶ 0:15", "#fyp", "🔥 trending", "💬 348", "↗ share", "😂😂", "▶ 0:42"];
export const S8: React.FC<{ t: number }> = ({ t }) => {
  const morph = lin(t, T.bermakna - 0.9, T.bermakna + 0.2, 0, 1, Easing.inOut(Easing.cubic));
  const push = lin(t, T.s8, T.outro, 1, 1.15, (x) => x);
  const scr = (t - T.s8) * (900 - morph * 650);
  const app = lin(t, T.bermakna - 0.3, T.bermakna + 0.4, 0, 1, ease);
  return (
    <AbsoluteFill style={{ transform: `scale(${push})` }}>
      <AbsoluteFill style={{ background: mix("#14141c", C.deep, morph) }} />
      <Mesh t={t} k={morph} />
      {/* feed tiles scroll past; each one morphs into a book / star / learning symbol */}
      {Array.from({ length: 16 }).map((_, i) => {
        const col = i % 2, y = ((i * 260 - scr) % 2080 + 2080) % 2080 - 160, x = col ? 760 : 60;
        const own = lin(t, T.bermakna - 1.0 + rand(i) * 0.6, T.bermakna - 0.2 + rand(i) * 0.6, 0, 1, Easing.inOut(Easing.cubic));
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 260, height: 220 }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 26, background: ["#2b2b3a", "#3a2b3a", "#2b3a3a"][i % 3], opacity: 1 - own, filter: `blur(${own * 8}px)`,
            display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 44, color: "rgba(255,255,255,0.75)" }}>{FEED[i % FEED.length]}</div>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: own, transform: `scale(${0.4 + 0.6 * own}) rotate(${(1 - own) * 90}deg)` }}>
            {i % 3 === 0 ? <Book c={i % 2 ? "#ffd1ec" : "#fff"} s={1.2} /> : i % 3 === 1 ? <Star s={1.4} /> : <Glyph ch="☾" s={140} c={C.gold} />}
          </div>
        </div>;
      })}
      {/* golden particle swirl during the transformation */}
      {Array.from({ length: 60 }).map((_, i) => {
        const a = rand(i) * Math.PI * 2 + t * 2, d = 520 * (1 - morph) + 140 + rand(i + 4) * 80;
        return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * d, top: 960 + Math.sin(a) * d * 1.3, width: 9, height: 9, borderRadius: "50%", background: C.gold, boxShadow: `0 0 12px ${C.gold}`,
          opacity: Math.sin(morph * Math.PI) }} />;
      })}
      {/* centre phone: grey feed -> real AMINA home */}
      <div style={{ position: "absolute", left: 540 - PW / 2 - 12, top: 560, transform: `scale(${0.95 + 0.1 * app})` }}>
        <div style={{ position: "relative" }}>
          <Phone screen="screen_home.jpg" width={PW} style={{ position: "relative" }} glow={app > 0.5} />
          <div style={{ position: "absolute", left: PW * 0.03, top: PW * 0.03, width: PW, height: PW * 2.11 * 0.9, borderRadius: PW * 0.11, background: "#1d1d26", opacity: 1 - app, overflow: "hidden" }}>
            {Array.from({ length: 6 }).map((_, j) => <div key={j} style={{ position: "absolute", left: 20, right: 20, top: ((j * 160 - scr * 0.6) % 960 + 960) % 960 - 120, height: 140, borderRadius: 18, background: "#2e2e3c" }} />)}
          </div>
          <Sweep k={lin(t, T.bermakna + 0.2, T.bermakna + 1.0, 0, 1)} w={PW * 1.06} h={PW * 2} radius={PW * 0.14} />
        </div>
      </div>
      {/* SEKADAR SCROLL -> MASA SKRIN BERMAKNA */}
      <Line top={190}>
        <div style={{ opacity: 1 - lin(t, T.bermakna - 0.5, T.bermakna - 0.2, 0, 1), filter: `blur(${lin(t, T.bermakna - 0.5, T.bermakna - 0.2, 0, 12)}px)` }}>
          <Pop t={t} at={T.scroll - 0.3} size={110} color="#c9c9d6" stroke>SEKADAR SCROLL</Pop>
        </div>
      </Line>
      <Line top={150}>
        {["MASA SKRIN", "BERMAKNA"].map((w, i) => {
          const k = sp(t, T.bermakna - 0.25 + i * 0.25, { damping: 10, stiffness: 170 });
          return <div key={w} style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: i ? 150 : 104, lineHeight: 1.05, color: i ? C.gold : C.white, opacity: Math.min(1, k * 2),
            transform: `scale(${0.3 + 0.7 * k})`, WebkitTextStroke: `6px ${C.deep}`, paintOrder: "stroke fill", textShadow: i ? "0 0 50px rgba(255,211,78,0.6)" : undefined }}>{w}</div>;
        })}
      </Line>
    </AbsoluteFill>
  );
};
export { Dust, GoldStream, Pencil };
