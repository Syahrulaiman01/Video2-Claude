import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Background, C, FONT_BODY, LogoGlow, Sparkle, lin, rand, sp } from "./brand";
import { Back, Beams, Cam, Cine, Dust, DuaHands, Fog, Footprint, K, Lattice, Mosque, Mushaf, Person, PrayerMat, Ridge, Sky, Small, Sun, Tasbih, Walker, ease, inout, mix } from "./kit";
import TJ from "./timing.json";
import CAPS from "./captions.json";
export const T = TJ as Record<string, number>;
type P = { t: number };

// ============ animated subtitles: word-by-word, white with gold keywords ============
const CAP = CAPS as [number, number, string, number][][];
export const Subs: React.FC<P> = ({ t }) => {
  let i = -1;
  for (let k = 0; k < CAP.length; k++) {
    const st = CAP[k][0][0] - 0.08, en = Math.min(k + 1 < CAP.length ? CAP[k + 1][0][0] - 0.08 : 1e9, CAP[k][CAP[k].length - 1][1] + 0.9);
    if (t >= st && t < en) { i = k; break; }
  }
  if (i < 0) return null;
  const ph = CAP[i], outro = t >= T.outro, gold = outro ? C.gold : K.gold2, k0 = lin(t, ph[0][0] - 0.08, ph[0][0] + 0.25, 0, 1, ease);
  const endO = 1 - lin(t, ph[ph.length - 1][1] + 0.6, ph[ph.length - 1][1] + 0.9, 0, 1);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: outro ? 1530 : 1440, textAlign: "center", opacity: k0 * endO, transform: `translateY(${(1 - k0) * 14}px)` }}>
      {ph.map(([a, , w, key], j) => {
        const on = lin(t, a - 0.05, a + 0.12, 0, 1);
        return <span key={j} style={{ display: "inline-block", margin: "0 9px", fontFamily: FONT_BODY, fontWeight: 800, fontSize: 52, lineHeight: 1.3,
          color: key ? gold : K.white, opacity: 0.35 + 0.65 * on, transform: `translateY(${(1 - on) * 6}px)`,
          textShadow: "0 2px 4px rgba(0,0,0,0.9), 0 0 18px rgba(0,0,0,0.75)", WebkitTextStroke: "1px rgba(0,0,0,0.35)" }}>{w}</span>;
      })}
    </div>
  );
};

// ============ S1 HOOK: elevated vs ground silhouettes, platform dissolves ============
export const S1: React.FC<P> = ({ t }) => {
  const imp = lin(t, 0, 0.5, 1.07, 1, ease), push = lin(t, 0, T.s2, 1, 1.1, inout);
  const plat = lin(t, 2.6, 3.9, 1, 0, inout), equal = 1 - plat;
  const aY = 1250 - 330 - 300 * plat; // feet of the left figure: on the platform top -> ground
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <Cam s={imp * push} y={-30 * push}>
        <AbsoluteFill style={{ background: `radial-gradient(60% 40% at 50% 62%, ${mix("#0e1726", "#1a2740", equal)} 0%, ${K.black} 75%)` }} />
        <Lattice t={t} o={0.6} />
        {/* spotlight on the elevated figure, then even light on both */}
        <div style={{ position: "absolute", left: 120 - 140 * equal, top: 0, width: 400 + 560 * equal, height: 1300, opacity: 0.85,
          background: `linear-gradient(180deg, rgba(255,226,160,${0.18 - 0.06 * equal}) 0%, rgba(255,226,160,0.02) 100%)`, clipPath: `polygon(${40 - 10 * equal}% 0, ${60 + 10 * equal}% 0, 100% 100%, 0 100%)`, filter: "blur(20px)" }} />
        {/* ground */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 1250, height: 670, background: "linear-gradient(180deg, #121c2b 0%, #080c12 60%)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1248, height: 3, background: `linear-gradient(90deg, transparent, rgba(212,175,55,${0.35 + 0.4 * equal}), transparent)` }} />
        {/* platform (dissolving into dust) */}
        <div style={{ position: "absolute", left: 150, top: 1250 - 300 * plat, width: 320, height: 300 * plat, background: "linear-gradient(180deg, #24324a, #101826)", borderTop: `3px solid ${K.gold}`, opacity: 0.4 + 0.6 * plat }} />
        {Array.from({ length: 40 }).map((_, i) => {
          const p = lin(t, 2.6 + rand(i) * 0.6, 3.9 + rand(i) * 0.8, 0, 1);
          return p > 0 && p < 1 ? <div key={i} style={{ position: "absolute", left: 160 + rand(i + 1) * 300, top: 1250 - rand(i + 2) * 300 - p * 260, width: 5, height: 5, borderRadius: 3, background: K.gold2, opacity: (1 - p) * 0.9, boxShadow: `0 0 10px ${K.gold}` }} /> : null;
        })}
        <div style={{ position: "absolute", left: 310 - 63, top: aY }}><Person h={330} glow={0.5 * plat} /></div>
        <div style={{ position: "absolute", left: 770 - 63, top: 1250 - 330 }}><Person h={330} glow={0.4 * equal} /></div>
      </Cam>
      <Cine t={t} at={0.0} exit={2.75} top={230} size={74} parts={[["JANGAN TERLALU\n"], ["BANGGA", true]]} />
      <Cine t={t} at={1.1} exit={2.75} top={430} size={56} parts={[["DENGAN "], ["AMAL", true], [" KITA"]]} />
      <Cine t={t} at={3.1} top={230} size={70} parts={[["JANGAN PANDANG\n"], ["RENDAH", true], [" ORANG LAIN"]]} />
      <Dust t={t} amount={0.6} />
    </AbsoluteFill>
  );
};

// ============ S2 HIDAYAH: landscape, many paths, distant sunrise ============
export const S2: React.FC<P> = ({ t }) => {
  const a = T.s2, l = lin(t, a, T.s3, 0.15, 0.6, inout), cam = lin(t, a, T.s3 + 0.3, 1.12, 1.0, inout), sunY = lin(t, a, T.s3, 1180, 1120, inout);
  return (
    <AbsoluteFill>
      <Cam s={cam} y={lin(t, a, T.s3, 40, 0)}>
        <Sky light={l} horizon={62} />
        <Sun x={540} y={sunY} r={70} o={0.5 + l * 0.6} />
        <Ridge y={1190} amp={120} color={mix("#1a2436", "#5a5068", l)} seed={1} dx={t * 4} o={0.9} />
        <Ridge y={1250} amp={90} color={mix("#121a28", "#3a3446", l)} seed={4} dx={t * 8} />
        <Fog t={t} y={1230} o={0.7} />
        {/* ground + converging paths */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <polygon points="-100,1920 -100,1260 1180,1260 1180,1920" fill={mix("#0b111b", "#1c1a1e", l)} />
          {[-520, -260, 0, 260, 520].map((dx, i) => (
            <path key={i} d={`M${540 + dx * 1.8} 1920 Q ${540 + dx * 0.8} 1520 540 1262`} fill="none" stroke={`rgba(255,220,160,${0.08 + 0.3 * l * (i === 2 ? 1.4 : 0.6)})`} strokeWidth={i === 2 ? 26 : 14} strokeLinecap="round" />
          ))}
        </svg>
        <Beams t={t} x={540} y={sunY} o={l * 0.8} a0={-150} a1={-30} n={9} len={1400} />
      </Cam>
      <Dust t={t} amount={0.8} />
      <Cine t={t} at={T.kita2 - 0.05} top={230} size={60} parts={[["KITA TAK TAHU…"]]} />
      <Small t={t} at={T.siapa} top={340} size={32}>SIAPA YANG AKAN MENERIMA</Small>
      <Cine t={t} at={T.hidayah - 0.25} top={410} size={140} ls={0.08} parts={[["HIDAYAH", true]]} />
    </AbsoluteFill>
  );
};

// ============ S3 EVERYONE CAN CHANGE: walker on a dark path into sunrise (tracking) ============
export const S3: React.FC<P> = ({ t }) => {
  const a = T.s3, l = lin(t, a, T.s4, 0.0, 1, inout), track = (t - a) * 60;
  return (
    <AbsoluteFill>
      <Sky light={l} horizon={60} />
      <Sun x={760} y={lin(t, a, T.s4, 1260, 1080, inout)} r={64} o={l} />
      <Ridge y={1150} amp={110} color={mix("#151d2c", "#6a5a6c", l)} seed={7} dx={track * 0.15} />
      <Ridge y={1230} amp={80} color={mix("#0e1520", "#40384a", l)} seed={2} dx={track * 0.35} />
      <Fog t={t} y={1210} o={0.6} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1260, bottom: 0, background: mix("#080c12", "#171519", l) }} />
      {/* foreground grass/posts for parallax */}
      {Array.from({ length: 8 }).map((_, i) => {
        const x = ((i * 190 - track * 1.4) % 1520 + 1520) % 1520 - 220;
        return <div key={i} style={{ position: "absolute", left: x, top: 1210 - rand(i) * 40, width: 10, height: 120 + rand(i) * 60, background: K.sil, borderRadius: 4, opacity: 0.85 }} />;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1255, height: 10, background: `linear-gradient(90deg, rgba(255,214,140,0), rgba(255,214,140,${0.15 + 0.5 * l}), rgba(255,214,140,0))` }} />
      <div style={{ position: "absolute", left: 420, top: 1262 - 290 }}><Walker h={290} phase={(t - a) * 5.2} /></div>
      <Beams t={t} x={760} y={1080} o={l * 0.6} a0={-170} a1={-100} n={6} len={1200} />
      <Dust t={t} amount={0.3 + 0.6 * l} />
      <Cine t={t} at={a + 0.25} exit={T.mungkin - 0.45} top={240} size={58} parts={[["JANGAN MUDAH\nMENGHAKIMI"]]} />
      <Cine t={t} at={T.mungkin} exit={T.lebih - 0.4} top={260} size={70} parts={[["MUNGKIN ESOK…"]]} />
      <Cine t={t} at={T.lebih - 0.2} top={240} size={64} parts={[["DIA "], ["LEBIH BAIK", true], ["\nDARIPADA KITA"]]} />
    </AbsoluteFill>
  );
};

// ============ S4 ISTIQAMAH: mosque interior, window light, prayer mat, path ============
export const S4: React.FC<P> = ({ t }) => {
  const a = T.s4, push = lin(t, a, T.s5, 1.0, 1.12, inout), sweep = lin(t, T.istiqamah + 0.1, T.istiqamah + 1.4, -0.3, 1.3);
  return (
    <AbsoluteFill style={{ background: "#0b1420" }}>
      <Cam s={push} y={-40}>
        {/* back wall with tall arched window */}
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #0d1826 0%, #142235 55%, #0a1019 100%)" }} />
        <Lattice t={0} o={0.8} />
        <div style={{ position: "absolute", left: 400, top: 520, width: 280, height: 480, borderRadius: "140px 140px 0 0", background: "radial-gradient(80% 60% at 50% 40%, #fff3d0 0%, #ffd690 45%, #c98a4a 100%)", boxShadow: "0 0 160px rgba(255,210,140,0.6)" }} />
        <svg width={280} height={480} style={{ position: "absolute", left: 400, top: 520 }}>
          <line x1={140} y1={0} x2={140} y2={480} stroke="#0d1826" strokeWidth={10} /><line x1={0} y1={250} x2={280} y2={250} stroke="#0d1826" strokeWidth={10} />
        </svg>
        <Beams t={t} x={540} y={760} o={0.95} a0={70} a1={110} n={6} len={1400} />
        {/* arches framing the hall */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <path d="M0 0 H1080 V1920 H960 V520 Q960 260 760 200 Q540 140 540 140 Q540 140 320 200 Q120 260 120 520 V1920 H0Z" fill="#070b12" />
          <path d="M120 1920 V520 Q120 260 320 200 Q540 140 540 140 Q540 140 760 200 Q960 260 960 520 V1920" fill="none" stroke="rgba(212,175,55,0.35)" strokeWidth={4} />
        </svg>
        {/* floor + carpet runner path into the distance */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <polygon points="120,1920 120,1060 960,1060 960,1920" fill="#0e1622" />
          <polygon points="300,1920 470,1060 610,1060 780,1920" fill={K.em} opacity={0.85} />
          <polygon points="320,1920 478,1060 602,1060 760,1920" fill="none" stroke={K.gold} strokeWidth={3} opacity={0.7} />
        </svg>
        <div style={{ position: "absolute", left: 540 - 130, top: 880, transform: "perspective(900px) rotateX(58deg)", transformOrigin: "50% 100%" }}><PrayerMat w={260} /></div>
        <Dust t={t} amount={0.9} n={70} rise={8} />
      </Cam>
      <Small t={t} at={T.rajin} exit={T.istiqamah - 0.5} top={250} size={36}>RAJIN BERIBADAH…</Small>
      <Small t={t} at={T.belum} exit={T.istiqamah - 0.5} top={310} size={30} color={K.gold2}>BELUM TENTU MAMPU TERUS</Small>
      <Cine t={t} at={T.istiqamah - 0.2} top={200} size={112} ls={0.06} parts={[["ISTIQAMAH", true]]} />
      <Cine t={t} at={T.pertolongan - 0.3} top={360} size={44} parts={[["DENGAN PERTOLONGAN "], ["ALLAH", true]]} />
      {sweep > -0.3 && sweep < 1.3 && <div style={{ position: "absolute", left: 0, right: 0, top: 180, height: 170, background: `linear-gradient(100deg, transparent ${sweep * 100 - 10}%, rgba(255,240,200,0.35) ${sweep * 100}%, transparent ${sweep * 100 + 10}%)`, mixBlendMode: "screen" }} />}
    </AbsoluteFill>
  );
};

// ============ S5 CLIMAX: darkness, JANGAN SOMBONG dissolves into gold, light fills ============
export const S5: React.FC<P> = ({ t }) => {
  const a = T.s5, light = lin(t, T.berputus + 0.3, T.s6, 0, 1, inout), push = lin(t, a, T.s6, 1, 1.08, inout);
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <Cam s={push}>
        <AbsoluteFill style={{ background: `radial-gradient(70% 50% at 50% 48%, rgba(212,175,55,${0.55 * light}) 0%, rgba(120,80,20,${0.25 * light}) 40%, rgba(8,12,18,0) 75%)` }} />
        <Beams t={t} x={540} y={-100} o={light * 0.7} a0={65} a1={115} n={8} len={2100} />
        <Lattice t={t} o={light} />
      </Cam>
      {/* the dissolve: particles burst from the words */}
      {Array.from({ length: 90 }).map((_, i) => {
        const p = lin(t, T.dissolve + rand(i) * 0.4, T.dissolve + 1.6 + rand(i) * 0.6, 0, 1, ease);
        if (p <= 0 || p >= 1) return null;
        const x0 = 200 + rand(i + 1) * 680, y0 = 760 + rand(i + 2) * 250, ang = rand(i + 3) * Math.PI * 2;
        return <div key={i} style={{ position: "absolute", left: x0 + Math.cos(ang) * p * 260, top: y0 - p * 420 + Math.sin(ang) * p * 80, width: 4 + rand(i) * 5, height: 4 + rand(i) * 5, borderRadius: "50%", background: K.gold2, opacity: (1 - p) * 0.95, boxShadow: `0 0 12px ${K.gold}` }} />;
      })}
      <Cine t={t} at={T.sombong - 0.55} dissolve={T.dissolve} top={740} size={122} color={K.white} ls={0.04} parts={[["JANGAN\nSOMBONG"]]} />
      <Cine t={t} at={T.berputus - 0.25} top={640} size={76} color={K.white} parts={[["JANGAN\nBERPUTUS ASA"]]} />
      <Cine t={t} at={T.rahmat - 0.4} top={900} size={66} parts={[["DENGAN "], ["RAHMAT ALLAH", true]]} />
      <Dust t={t} amount={0.2 + 0.8 * light} />
    </AbsoluteFill>
  );
};

// ============ S6 VASTNESS: mountains, wide sky, clouds, slow pullback ============
export const S6: React.FC<P> = ({ t }) => {
  const a = T.s6, pull = lin(t, a, T.s7 + 0.3, 1.28, 1.0, inout);
  return (
    <AbsoluteFill>
      <Cam s={pull} y={lin(t, a, T.s7, -60, 0, inout)}>
        <Sky light={0.95} horizon={66} />
        <Sun x={540} y={1260} r={80} o={1} />
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} style={{ position: "absolute", left: ((i * 260 + (t - a) * (10 + i * 4)) % 1500) - 300, top: 380 + i * 110, width: 520 + rand(i) * 300, height: 70 + rand(i + 1) * 40, borderRadius: 60,
            background: "linear-gradient(180deg, rgba(255,236,210,0.55), rgba(255,200,160,0.12))", filter: "blur(16px)", opacity: 0.7 }} />
        ))}
        <Ridge y={1230} amp={260} color="#6f5f78" seed={3} o={0.85} />
        <Ridge y={1300} amp={190} color="#4a4258" seed={6} />
        <Ridge y={1400} amp={140} color="#2b2838" seed={9} />
        <Fog t={t} y={1320} o={0.9} h={300} />
        <Ridge y={1560} amp={90} color="#14141c" seed={12} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1600, bottom: 0, background: "#0f0f15" }} />
        <Beams t={t} x={540} y={1260} o={0.6} a0={-160} a1={-20} n={10} len={1500} />
      </Cam>
      <Dust t={t} amount={0.8} />
      <Cine t={t} at={T.betapa} top={250} size={68} parts={[["BETAPA LUASNYA"]]} />
      <Cine t={t} at={T.kasih - 0.15} top={360} size={104} parts={[["RAHMAT ALLAH", true]]} />
    </AbsoluteFill>
  );
};

// ============ S7 NEVER STOP RETURNING: walker towards a distant mosque at dawn ============
export const S7: React.FC<P> = ({ t }) => {
  const a = T.s7, p = lin(t, a, T.s8 + 0.3, 0, 1, (x) => x), l = lin(t, a, T.s8, 0.55, 0.85);
  const wy = 1560 - p * 330, ws = 1 - p * 0.5;
  return (
    <AbsoluteFill>
      <Cam s={lin(t, a, T.s8, 1, 1.06)}>
        <Sky light={l} horizon={55} />
        <Sun x={540} y={1010} r={60} o={1} />
        <Ridge y={1040} amp={70} color="#4a4258" seed={5} o={0.8} />
        <div style={{ position: "absolute", left: 540 - 170, top: 1056 - 224 }}><Mosque w={340} color="#0c0f16" glow={0.8} /></div>
        <Fog t={t} y={1060} o={0.8} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <polygon points="-50,1920 -50,1056 1130,1056 1130,1920" fill="#0d0f15" />
          <polygon points="250,1920 520,1058 560,1058 830,1920" fill="rgba(255,214,150,0.16)" />
          <polygon points="250,1920 520,1058 560,1058 830,1920" fill="none" stroke="rgba(255,214,150,0.4)" strokeWidth={3} />
        </svg>
        <Fog t={t + 7} y={1500} o={0.35} h={320} />
        <div style={{ position: "absolute", left: 540 - 50 * ws, top: wy - 240 * ws, transform: `scale(${ws})`, transformOrigin: "0 0" }}><Back h={240} phase={(t - a) * 5} /></div>
      </Cam>
      <Dust t={t} amount={0.7} />
      <Cine t={t} at={a + 0.15} exit={T.kembali - 0.6} top={230} size={52} parts={[["WALAU SEBANYAK MANA\n"], ["KESILAPAN", true], [" KITA…"]]} />
      <Cine t={t} at={T.kembali - 0.3} top={230} size={74} parts={[["TERUSLAH\n"], ["KEMBALI", true], [" KEPADA-NYA"]]} />
    </AbsoluteFill>
  );
};

// ============ S8 SMALL STEPS: footprints light up, good daily practices appear ============
const STEPS: [number, number][] = [[520, 1370], [580, 1290], [510, 1210], [570, 1130], [500, 1050], [560, 975], [500, 905], [555, 840], [505, 780], [550, 725]];
export const S8: React.FC<P> = ({ t }) => {
  const a = T.s8, stepAt = (i: number) => a + 0.6 + i * 0.68;
  const items: { at: number; x: number; y: number; el: React.ReactNode }[] = [
    { at: stepAt(1), x: 70, y: 1110, el: <Mushaf w={300} /> },
    { at: stepAt(3), x: 790, y: 1000, el: <div style={{ transform: "perspective(700px) rotateX(35deg)" }}><PrayerMat w={170} /></div> },
    { at: stepAt(5), x: 120, y: 800, el: <Tasbih r={80} t={t} /> },
    { at: stepAt(7), x: 760, y: 700, el: <DuaHands w={230} color="#1b2536" rim={1} /> },
  ];
  return (
    <AbsoluteFill>
      <Cam s={lin(t, a, T.s9, 1.05, 1.0, inout)} y={lin(t, a, T.s9, -40, 40, inout)}>
        <Sky light={0.75} horizon={34} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 650, bottom: 0, background: "linear-gradient(180deg, #1a1f2b 0%, #0b1018 100%)" }} />
        <div style={{ position: "absolute", left: 540 - 130, top: 470 }}><Mosque w={260} color="#0c111a" glow={sp(t, stepAt(9), { damping: 20 })} /></div>
        <Fog t={t} y={660} o={0.6} />
        {/* softly lit path */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <path d="M540 1920 C 420 1500, 660 1200, 530 960 S 560 720, 540 650" fill="none" stroke="rgba(255,214,150,0.12)" strokeWidth={170} strokeLinecap="round" />
        </svg>
        {STEPS.map(([x, y], i) => {
          const lit = lin(t, stepAt(i), stepAt(i) + 0.35, 0, 1), s = 1.25 - i * 0.06;
          return <div key={i} style={{ position: "absolute", left: x - 20 * s, top: y - 40 * s, transform: `rotate(${i % 2 ? 8 : -8}deg)` }}><Footprint s={80 * s} lit={lit} left={i % 2 === 0} /></div>;
        })}
        {items.map((it, i) => {
          const k = sp(t, it.at, { damping: 18, stiffness: 90 });
          return <div key={i} style={{ position: "absolute", left: it.x, top: it.y + (1 - k) * 60, opacity: Math.min(1, k * 1.6), filter: `drop-shadow(0 0 ${24 * k}px rgba(255,214,140,0.45))` }}>{it.el}</div>;
        })}
      </Cam>
      <Dust t={t} amount={0.8} />
      <Cine t={t} at={a + 0.2} exit={T.langkah - 0.9} top={200} size={58} parts={[["TAK PERLU TUNGGU\n"], ["SEMPURNA", true]]} />
      <Cine t={t} at={T.langkah - 0.5} top={190} size={54} parts={[["MULAKAN DENGAN\n"], ["LANGKAH KECIL", true]]} />
      <Cine t={t} at={T.menuju + 0.2} top={340} size={44} parts={[["MENUJU "], ["KEBAIKAN", true]]} />
    </AbsoluteFill>
  );
};

// ============ S9 CLOSING DUA: sunrise mosque, raised hands ============
export const S9: React.FC<P> = ({ t }) => {
  const a = T.s9, l = lin(t, a, T.amin + 1.5, 0.6, 1, inout), sunY = lin(t, a, T.outro, 900, 760, inout);
  return (
    <AbsoluteFill>
      <Cam s={lin(t, a, T.outro, 1.0, 1.07, inout)}>
        <Sky light={l} horizon={50} />
        <Sun x={540} y={sunY} r={90} o={1} />
        <Beams t={t} x={540} y={sunY} o={0.7} a0={-175} a1={-5} n={12} len={1500} />
        <Ridge y={960} amp={60} color="#5a4a5c" seed={8} o={0.8} />
        <div style={{ position: "absolute", left: 540 - 230, top: 970 - 304 }}><Mosque w={460} color="#0d0f16" /></div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 968, bottom: 0, background: "linear-gradient(180deg, #14131a, #08090d)" }} />
        <Fog t={t} y={990} o={0.6} />
        <div style={{ position: "absolute", left: 540 - 230, top: 930 + lin(t, a, a + 2.5, 260, 0, ease) }}><DuaHands w={460} color="#06080c" rim={0.9} /></div>
      </Cam>
      <Dust t={t} amount={0.9} rise={12} />
      <Cine t={t} at={T.ampun - 0.3} exit={T.hati - 0.45} top={240} size={62} parts={[["AMPUNKAN\n"], ["DOSA", true], [" KITA"]]} />
      <Cine t={t} at={T.hati - 0.2} exit={T.tetap - 0.45} top={240} size={62} parts={[["JAGALAH\n"], ["HATI", true], [" KITA"]]} />
      <Cine t={t} at={T.tetap - 0.2} exit={T.amin - 0.45} top={230} size={52} parts={[["TETAPKAN KITA\nDI ATAS "], ["JALAN-NYA", true]]} />
      <Cine t={t} at={T.amin - 0.1} top={220} size={66} parts={[["AMIN,\n", true], ["YA RABBAL ALAMIN", true]]} />
    </AbsoluteFill>
  );
};

// ============ AMINA SIGNATURE OUTRO ============
export const Outro: React.FC<P> = ({ t }) => {
  const o = T.outro;
  const am = sp(t, T.nak + 0.1, { damping: 16, stiffness: 110 }), no = sp(t, T.nak + 0.45, { damping: 8, stiffness: 150, mass: 0.9 });
  const lg = sp(t, T.jom - 0.05, { damping: 13, stiffness: 120 }), shine = lin(t, T.chime - 0.1, T.chime + 0.9, 0, 1);
  const h1 = sp(t, T.nak, { damping: 18 }), cta = sp(t, T.jom + 0.15, { damping: 12 }), tag = lin(t, T.jom + 0.5, T.jom + 1.1, 0, 1), b = (i: number) => sp(t, T.amina - 0.2 + i * 0.15, { damping: 12 });
  const bob = Math.sin(t * 2.4) * 8, bob2 = Math.sin(t * 2 + 1) * 6;
  return (
    <AbsoluteFill>
      <Background t={t} warm={0.5} pattern={0.8} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(196,154,245,0) 55%, rgba(196,154,245,0.35) 100%)" }} />
      <div style={{ position: "absolute", left: 540 - 480, top: 520 - 480, width: 960, height: 960, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,211,78,0.3) 0%, rgba(255,211,78,0) 62%)", opacity: lg }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", opacity: Math.min(1, h1 * 1.5), transform: `translateY(${(1 - h1) * 30}px)` }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 66, lineHeight: 1.1, color: C.white, textShadow: "0 6px 24px rgba(20,5,40,0.6)" }}>KUKUHKAN <span style={{ color: C.gold }}>ASAS</span></div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 66, lineHeight: 1.1, color: C.gold, textShadow: "0 0 30px rgba(255,211,78,0.45)" }}>ILMU AGAMA</div>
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
      <div style={{ position: "absolute", left: 0, right: 0, top: 1230, textAlign: "center" }}>
        <span style={{ display: "inline-block", padding: "20px 52px", borderRadius: 999, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 50, color: C.deep, background: `linear-gradient(90deg, ${C.gold}, #ffe48f)`,
          boxShadow: "0 16px 46px rgba(255,211,78,0.35)", opacity: Math.min(1, cta * 2), transform: `scale(${0.5 + 0.5 * cta})` }}>JOM MUAT TURUN AMINA</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1372, textAlign: "center", opacity: tag, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 36, color: "#f3eaff", textShadow: "0 4px 16px rgba(20,5,40,0.7)" }}>
        Satu Aplikasi Islam Untuk Seisi Keluarga
      </div>
      {[[250, 380, 46], [830, 360, 60], [860, 760, 34], [210, 720, 30]].map(([x, y, s], i) => (
        <Sparkle key={i} x={x} y={y} size={s} rot={t * 40 + i * 30} opacity={Math.min(1, lg) * (0.6 + 0.4 * Math.sin(t * 3 + i))} scale={1 + 0.4 * Math.max(0, 1 - Math.abs(t - T.chime) * 1.5)} />
      ))}
      {/* fade-in from the cinematic world (gold bloom) and final fade-out */}
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #fff3d6, #d4af37 60%, #6a4a10)", opacity: 1 - lin(t, o, o + 0.7, 0, 1, ease), pointerEvents: "none" }} />
      <AbsoluteFill style={{ background: "#000", opacity: lin(t, T.END - 0.6, T.END, 0, 1) }} />
    </AbsoluteFill>
  );
};
