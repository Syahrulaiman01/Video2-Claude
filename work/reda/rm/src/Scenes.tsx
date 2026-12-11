import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Background, C, FONT_BODY, LogoGlow, Sparkle, lin, rand, sp } from "./brand";
import { Back, Beams, Cam, Cine, Dust, Fog, K, Lattice, Mosque, Mushaf, Person, PrayerMat, Ridge, Sky, Small, Sun, Walker, ease, inout, mix } from "./kit";
import TJ from "./timing.json";
import CAPS from "./captions.json";
export const T = TJ as unknown as Record<string, number>;
type P = { t: number };
const COLD = "120,170,230";

// ============ subtitles ============
const CAP = CAPS as [number, number, string, number][][];
export const Subs: React.FC<P> = ({ t }) => {
  let i = -1;
  for (let k = 0; k < CAP.length; k++) {
    const st = CAP[k][0][0] - 0.08, en = Math.min(k + 1 < CAP.length ? CAP[k + 1][0][0] - 0.08 : 1e9, CAP[k][CAP[k].length - 1][1] + 0.9);
    if (t >= st && t < en) { i = k; break; }
  }
  if (i < 0) return null;
  const en0 = i + 1 < CAP.length ? CAP[i + 1][0][0] - 0.08 : 1e9, out = 1 - lin(t, en0 - 0.14, en0, 0, 1);
  const ph = CAP[i], outro = t >= T.outro, gold = outro ? C.gold : K.gold2, k0 = lin(t, ph[0][0] - 0.08, ph[0][0] + 0.16, 0, 1, ease);
  const endO = 1 - lin(t, ph[ph.length - 1][1] + 0.6, ph[ph.length - 1][1] + 0.9, 0, 1);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: outro ? 1530 : 1450, textAlign: "center", opacity: k0 * endO * out, transform: `translateY(${(1 - k0) * 14}px)` }}>
      {ph.map(([a, , w, key], j) => {
        const on = lin(t, a - 0.05, a + 0.12, 0, 1);
        return <span key={j} style={{ display: "inline-block", margin: "0 9px", fontFamily: FONT_BODY, fontWeight: 800, fontSize: 52, lineHeight: 1.3, color: key ? gold : K.white,
          opacity: 0.35 + 0.65 * on, transform: `translateY(${(1 - on) * 6}px)`, textShadow: "0 2px 4px rgba(0,0,0,0.9), 0 0 18px rgba(0,0,0,0.75)" }}>{w}</span>;
      })}
    </div>
  );
};

// ============ reusable pieces ============
const Reaction: React.FC<{ kind: number; s: number; warm?: number }> = ({ kind, s, warm = 0 }) => {
  const bg = mix("#1f3b63", "#5a4520", warm), fg = mix("#cfe3ff", "#ffe2a0", warm);
  const icons = [
    <path key={0} d="M50 76 C20 56 18 34 32 28 C42 24 48 32 50 36 C52 32 58 24 68 28 C82 34 80 56 50 76Z" fill={fg} />, // heart
    <path key={1} d="M30 48 H40 V76 H30Z M44 76 V46 L54 26 C58 22 64 26 62 32 L58 44 H74 C80 44 82 50 80 54 L74 72 C72 76 68 76 66 76Z" fill={fg} />, // like
    <path key={2} d="M30 52 H40 V24 H30Z M44 24 V54 L54 74 C58 78 64 74 62 68 L58 56 H74 C80 56 82 50 80 46 L74 28 C72 24 68 24 66 24Z" fill={fg} />, // dislike
    <g key={3}><circle cx={50} cy={50} r={26} fill="none" stroke={fg} strokeWidth={5} /><circle cx={41} cy={44} r={4} fill={fg} /><circle cx={59} cy={44} r={4} fill={fg} /><line x1={40} y1={60} x2={60} y2={60} stroke={fg} strokeWidth={5} strokeLinecap="round" /></g>, // neutral
    <path key={4} d="M50 22 L58 42 L80 43 L63 57 L69 78 L50 66 L31 78 L37 57 L20 43 L42 42Z" fill={fg} />, // star
    <g key={5}><path d="M50 22 C38 22 32 32 32 44 V58 L26 66 H74 L68 58 V44 C68 32 62 22 50 22Z" fill={fg} /><circle cx={50} cy={72} r={6} fill={fg} /></g>, // bell
    <g key={6}><path d="M24 30 H76 V62 H46 L32 74 V62 H24Z" fill={fg} /><circle cx={38} cy={46} r={4} fill={bg} /><circle cx={50} cy={46} r={4} fill={bg} /><circle cx={62} cy={46} r={4} fill={bg} /></g>, // comment
    <text key={7} x={50} y={70} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={52} fill={fg}>?</text>,
  ];
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" style={{ overflow: "visible", filter: `drop-shadow(0 0 ${12 + warm * 6}px rgba(${warm > 0.5 ? "255,214,140" : COLD},0.6))` }}>
      <circle cx={50} cy={50} r={46} fill={bg} stroke={fg} strokeOpacity={0.5} strokeWidth={2} />
      {icons[kind % icons.length]}
    </svg>
  );
};
const Pill: React.FC<{ t: number; at: number; exit?: number; x: number; y: number; children: string; warm?: boolean }> = ({ t, at, exit, x, y, children, warm }) => {
  if (t < at) return null;
  const k = sp(t, at, { damping: 15, stiffness: 120 }), o = Math.min(1, k * 1.5) * (exit !== undefined ? 1 - lin(t, exit, exit + 0.35, 0, 1) : 1);
  return (
    <div style={{ position: "absolute", left: x, top: y + Math.sin(t * 1.6 + x) * 6, transform: `translate(-50%, ${(1 - k) * 24}px) scale(${0.8 + 0.2 * k})`, opacity: o, whiteSpace: "nowrap",
      padding: "14px 30px", borderRadius: 999, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 34, letterSpacing: "0.02em",
      color: warm ? "#2a1d05" : "#e6f0ff", background: warm ? "linear-gradient(90deg,#f2d78a,#d4af37)" : "rgba(30,60,100,0.72)", border: warm ? "none" : "2px solid rgba(150,190,240,0.55)",
      boxShadow: warm ? "0 0 30px rgba(212,175,55,0.5)" : "0 0 26px rgba(80,140,220,0.45)" }}>{children}</div>
  );
};
// seated person (side view): rises from lying (rise 0) to sitting (rise 1); optional phone glow
const Sitter: React.FC<{ h: number; rise: number; phone?: number; color?: string; flip?: boolean; rim?: string }> = ({ h, rise, phone = 0, color = K.sil, flip, rim = "150,180,230" }) => (
  <svg width={h * 0.7} height={h} viewBox="0 0 140 200" style={{ overflow: "visible", transform: flip ? "scaleX(-1)" : undefined, filter: `drop-shadow(0 0 3px rgba(${rim},0.9)) drop-shadow(0 0 14px rgba(${rim},0.45))` }}>
    <g transform={`rotate(${(1 - rise) * -78} 52 104)`}>
      <circle cx={52} cy={22} r={14} fill={color} />
      <path d="M40 38 C30 42 28 62 32 104 L72 104 C74 62 70 42 62 38Z" fill={color} />
      <path d="M44 46 L62 92 L74 88 L58 44Z" fill={color} />
      {phone > 0 && <><rect x={70} y={74} width={12} height={20} rx={2} fill={`rgba(170,210,255,${phone})`} /><circle cx={76} cy={84} r={34} fill={`rgba(120,170,230,${0.25 * phone})`} /></>}
    </g>
    <path d="M30 96 H104 C110 96 112 112 104 112 H34Z" fill={color} />
    <path d="M92 104 L104 104 L104 190 L92 190Z" fill={color} /><path d="M90 186 H116 L118 196 H90Z" fill={color} />
  </svg>
);
// bedroom (back wall, window, bed) in a w x h box; tone 0 neutral, -1 cold, +1 warm
const Room: React.FC<{ w: number; h: number; tone: number; t: number; children?: React.ReactNode }> = ({ w, h, tone, t, children }) => {
  const warm = Math.max(0, tone), cold = Math.max(0, -tone);
  const wall = mix(mix("#26344c", "#1a2c4a", cold), "#3a2a1c", warm), win = mix(mix("#5a7090", "#3a6aa8", cold), "#ffd99a", warm);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "hidden", background: `linear-gradient(180deg, ${wall}, #07090d)` }}>
      <div style={{ position: "absolute", left: w * 0.5 - 110, top: h * 0.3, width: 220, height: 300, borderRadius: "110px 110px 6px 6px", background: win, boxShadow: `0 0 ${60 + 100 * warm}px ${mix("#2a4a7a", "#ffcf80", warm)}`, opacity: 0.9 }} />
      <svg width={220} height={300} style={{ position: "absolute", left: w * 0.5 - 110, top: h * 0.3 }}><line x1={110} y1={0} x2={110} y2={300} stroke={wall} strokeWidth={8} /><line x1={0} y1={150} x2={220} y2={150} stroke={wall} strokeWidth={8} /></svg>
      {warm > 0 && <Beams t={t} x={w * 0.5} y={h * 0.38} o={warm * 0.9} a0={60} a1={115} n={6} len={1300} />}
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.66, bottom: 0, background: mix("#0c121c", "#2a1e14", warm) }} />
      {children}
    </div>
  );
};
const Divider: React.FC<{ t: number; at: number; o?: number }> = ({ t, at, o = 1 }) => {
  const k = lin(t, at, at + 0.8, 0, 1, inout);
  return <div style={{ position: "absolute", left: 538, top: 0, width: 4, height: 1920 * k, opacity: o, background: `linear-gradient(180deg, ${K.gold2}, ${K.gold})`, boxShadow: `0 0 24px ${K.gold}` }} />;
};
const City: React.FC<{ t: number; x0: number; w: number; base: number; o?: number }> = ({ t, x0, w, base, o = 1 }) => {
  const b: React.ReactElement[] = [];
  let x = x0;
  for (let i = 0; x < x0 + w; i++) {
    const bw = 50 + rand(i + 3) * 70, bh = 140 + rand(i + 9) * 330;
    b.push(<div key={i} style={{ position: "absolute", left: x, top: base - bh, width: bw, height: bh, background: "#0a1220", borderTop: "2px solid rgba(120,170,230,0.25)" }}>
      {Array.from({ length: Math.floor(bh / 30) * 2 }).map((_, j) => (rand(i * 31 + j) > 0.55 ? <div key={j} style={{ position: "absolute", left: 8 + (j % 2) * (bw / 2 - 4), top: 10 + Math.floor(j / 2) * 30, width: bw / 2 - 16, height: 10, background: `rgba(140,190,255,${0.25 + 0.4 * (0.5 + 0.5 * Math.sin(t * 2 + i + j))})` }} /> : null))}
    </div>);
    x += bw + 6;
  }
  return <div style={{ position: "absolute", inset: 0, opacity: o }}>{b}</div>;
};
const Plant: React.FC<{ g: number }> = ({ g }) => (
  <svg width={260} height={340} viewBox="0 0 260 340" style={{ overflow: "visible", filter: `drop-shadow(0 0 ${20 * g}px rgba(255,214,140,0.7))` }}>
    <path d={`M130 330 C130 ${330 - 120 * g} 126 ${330 - 200 * g} 130 ${330 - 260 * g}`} stroke="#3e6b3a" strokeWidth={10} fill="none" strokeLinecap="round" />
    {[0.35, 0.55, 0.75, 0.92].map((p, i) => {
      const s = Math.max(0, Math.min(1, (g - p * 0.7) * 2.5)), y = 330 - 260 * g * p, d = i % 2 ? 1 : -1;
      return <path key={i} d={`M130 ${y} C${130 + d * 40 * s} ${y - 30 * s} ${130 + d * 90 * s} ${y - 20 * s} ${130 + d * 100 * s} ${y - 50 * s} C${130 + d * 60 * s} ${y - 60 * s} ${130 + d * 20 * s} ${y - 40 * s} 130 ${y}Z`} fill={mix("#3e6b3a", "#7fbf6a", g)} />;
    })}
    <ellipse cx={130} cy={334} rx={90} ry={14} fill="#2a1e14" />
  </svg>
);
const Elder: React.FC<{ h: number }> = ({ h }) => (
  <div style={{ position: "relative", width: h * 0.5, height: h }}>
    <div style={{ transform: "rotate(7deg)", transformOrigin: "50% 100%" }}><Person h={h} /></div>
    <div style={{ position: "absolute", left: h * 0.38, top: h * 0.5, width: 6, height: h * 0.5, background: K.sil, transform: "rotate(-6deg)" }} />
  </div>
);

// ============ S1 HOOK: junction between two paths ============
export const S1: React.FC<P> = ({ t }) => {
  const push = lin(t, 0, T.s2, 1.0, 1.14, inout) * lin(t, 0, 0.45, 1.06, 1, ease);
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <Cam s={push} y={-50 * lin(t, 0, T.s2, 0, 1)}>
        {/* cold left sky, warm right sky */}
        <AbsoluteFill style={{ background: "linear-gradient(90deg, #0a1426 0%, #12223c 40%, #3a3a52 60%, #c98a4a 100%)" }} />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,12,18,0.85) 0%, rgba(8,12,18,0) 55%)" }} />
        <Sun x={860} y={1090} r={60} o={1} />
        <Beams t={t} x={860} y={1090} o={0.6} a0={-170} a1={-80} n={6} len={1100} />
        <City t={t} x0={-20} w={500} base={1100} />
        {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ position: "absolute", left: 40 + rand(i) * 380, top: 760 + rand(i + 4) * 240 - ((t * 30 + i * 60) % 120), opacity: 0.75 }}><Reaction kind={i} s={58} /></div>)}
        <Ridge y={1100} amp={50} color="#4a3e48" seed={2} o={0.6} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <polygon points="-50,1920 -50,1098 1130,1098 1130,1920" fill="#0a0d13" />
          <path d="M540 1500 Q420 1300 230 1100" fill="none" stroke="rgba(120,170,230,0.35)" strokeWidth={60} strokeLinecap="round" />
          <path d="M540 1500 Q660 1300 850 1100" fill="none" stroke="rgba(255,214,150,0.4)" strokeWidth={60} strokeLinecap="round" />
        </svg>
        <Fog t={t} y={1110} o={0.5} />
        <div style={{ position: "absolute", left: 540 - 63, top: 1500 - 300 }}><Back h={300} phase={0} /></div>
      </Cam>
      <Dust t={t} amount={0.5} />
      <Cine t={t} at={0.0} exit={T.berubah - 0.55} top={220} size={84} parts={[["BILA KITA"]]} />
      <Cine t={t} at={T.utamakan - 0.1} exit={T.berubah - 0.55} top={330} size={72} parts={[["UTAMAKAN "], ["ALLAH", true]]} />
      <Cine t={t} at={T.berubah - 0.35} top={250} size={66} parts={[["APA YANG AKAN\nBERUBAH?"]]} />
    </AbsoluteFill>
  );
};

// ============ S2 ANSWER: narrow crowded view pulls back to a vast landscape ============
export const S2: React.FC<P> = ({ t }) => {
  const a = T.s2, p = lin(t, a + 0.1, T.kehidupan + 0.2, 0, 1, inout), hole = 36 * (1 - p);
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <Cam s={1.9 - 0.9 * p}>
        <Sky light={0.9} horizon={64} />
        <Sun x={540} y={1210} r={78} o={1} />
        <Ridge y={1200} amp={240} color="#6f5f78" seed={3} o={0.85} />
        <Ridge y={1280} amp={170} color="#4a4258" seed={6} />
        <Fog t={t} y={1300} o={0.9} h={300} />
        <Ridge y={1420} amp={110} color="#22202c" seed={9} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1460, bottom: 0, background: "#121219" }} />
        <Beams t={t} x={540} y={1210} o={0.6} a0={-165} a1={-15} n={10} len={1500} />
        {/* crowded grey tiles that clear away */}
        {Array.from({ length: 24 }).map((_, i) => <div key={i} style={{ position: "absolute", left: (i % 4) * 270 + 10, top: Math.floor(i / 4) * 320 + 10, width: 250, height: 300, borderRadius: 18, background: "#1b2230", opacity: 0.92 * (1 - lin(t, a + 0.2 + rand(i) * 0.6, a + 0.9 + rand(i) * 0.6, 0, 1)) }} />)}
      </Cam>
      <AbsoluteFill style={{ background: K.black, clipPath: `polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${hole}% ${hole * 0.6}%, ${hole}% ${100 - hole * 0.6}%, ${100 - hole}% ${100 - hole * 0.6}%, ${100 - hole}% ${hole * 0.6}%, ${hole}% ${hole * 0.6}%)` }} />
      <Dust t={t} amount={p} />
      <Cine t={t} at={a + 0.1} top={240} size={56} parts={[["CARA KITA MELIHAT"]]} />
      <Cine t={t} at={T.kehidupan - 0.2} top={340} size={110} parts={[["KEHIDUPAN", true]]} />
    </AbsoluteFill>
  );
};

// ============ S3 TWO PEOPLE: split screen, both wake up ============
export const S3: React.FC<P> = ({ t }) => {
  const a = T.s3, rise = lin(t, a + 0.6, a + 1.6, 0, 1, inout);
  const half = (side: number) => (
    <div style={{ position: "absolute", left: side * 540, top: 0, width: 540, height: 1920, overflow: "hidden" }}>
      <Room w={540} h={1920} tone={0} t={t}>
        <div style={{ position: "absolute", left: 60, top: 1180, width: 420, height: 90, borderRadius: 12, background: "#1c2638" }} />
        <div style={{ position: "absolute", left: 60, top: 1150, width: 110, height: 50, borderRadius: 20, background: "#2a3650" }} />
        <div style={{ position: "absolute", left: side ? 200 : 110, top: 1290 - 290 }}><Sitter h={290} rise={rise} flip={side === 1} /></div>
      </Room>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <Cam s={lin(t, a, T.s4, 1.04, 1, inout)}>{half(0)}{half(1)}</Cam>
      <Divider t={t} at={a + 0.1} />
      <Cine t={t} at={T.dua - 0.2} top={240} size={74} parts={[["DUA MANUSIA"]]} />
      <Cine t={t} at={T.jenis + 0.2} top={350} size={50} parts={[["DUA TUJUAN "], ["BERBEZA", true]]} />
    </AbsoluteFill>
  );
};

// ============ S4 SEEKING HUMAN APPROVAL: cold room, phone, reactions ============
export const S4: React.FC<P> = ({ t }) => {
  const a = T.s4, ph = lin(t, a + 0.5, a + 1.1, 0, 1);
  const n = Math.floor(lin(t, a + 0.8, T.s5, 0, 16));
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <Cam s={lin(t, a, T.s5, 1.0, 1.12, inout)} x={lin(t, a, T.s5, 0, -30)}>
        <Room w={1080} h={1920} tone={-1} t={t}>
          <div style={{ position: "absolute", left: 160, top: 1180, width: 760, height: 100, borderRadius: 14, background: "#16243a" }} />
          <div style={{ position: "absolute", left: 160, top: 1150, width: 150, height: 56, borderRadius: 22, background: "#22334f" }} />
          <div style={{ position: "absolute", left: 360, top: 1290 - 320 }}><Sitter h={320} rise={1} phone={ph} /></div>
        </Room>
        <AbsoluteFill style={{ background: "radial-gradient(60% 40% at 45% 55%, rgba(60,110,190,0.25), rgba(0,0,0,0) 70%)" }} />
        {Array.from({ length: n }).map((_, i) => {
          const born = a + 0.8 + (i * (T.s5 - a - 0.8)) / 16, p = Math.min(1, (t - born) / 2.6);
          const x = 470 + (rand(i) - 0.5) * 760 * p, y = 1010 - p * (380 + rand(i + 2) * 260);
          return <div key={i} style={{ position: "absolute", left: x - 32, top: y - 32, opacity: Math.min(1, p * 4) * (1 - Math.max(0, p - 0.8) * 3), transform: `scale(${0.6 + 0.4 * Math.min(1, p * 3)})` }}><Reaction kind={i} s={64} /></div>;
        })}
      </Cam>
      <Pill t={t} at={10.5} exit={T.s5 - 0.4} x={300} y={560} >APA ORANG FIKIR?</Pill>
      <Pill t={t} at={T.apa1} exit={T.s5 - 0.4} x={540} y={680} >MACAM MANA NAK BUAT ORANG SUKA?</Pill>
      <Pill t={t} at={13.3} exit={T.s5 - 0.4} x={760} y={1320} >NAK DITERIMA</Pill>
      <Cine t={t} at={T.suka1 - 0.3} top={210} size={60} color="#dfeaff" parts={[["MENGEJAR PENERIMAAN\nMANUSIA"]]} />
    </AbsoluteFill>
  );
};

// ============ S5 SEEKING ALLAH'S PLEASURE: warm morning, prayer mat, Mushaf ============
export const S5: React.FC<P> = ({ t }) => {
  const a = T.s5;
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <Cam s={lin(t, a, T.s6, 1.08, 1.0, inout)} y={lin(t, a, T.s6, 30, 0)}>
        <Room w={1080} h={1920} tone={1} t={t}>
          <div style={{ position: "absolute", left: 300, top: 1150, transform: "perspective(900px) rotateX(60deg)", transformOrigin: "50% 100%" }}><PrayerMat w={220} /></div>
          <div style={{ position: "absolute", left: 640, top: 1100 }}><Mushaf w={260} /></div>
          <div style={{ position: "absolute", left: 470, top: 1250 - 330 }}><Person h={330} glow={0.6} /></div>
        </Room>
        <Dust t={t} amount={0.9} n={70} rise={8} />
      </Cam>
      <Small t={t} at={T.apa2 - 0.1} top={240} size={34}>APA YANG BOLEH AKU BUAT HARI INI?</Small>
      <Cine t={t} at={T.untuk2 - 0.1} top={320} size={44} parts={[["UNTUK MENDAPATKAN"]]} />
      <Cine t={t} at={T.reda2 - 0.25} top={390} size={110} parts={[["REDA ALLAH", true]]} />
    </AbsoluteFill>
  );
};

// ============ S6 THE DIFFERENCE: split screen, two walkers, two aims ============
export const S6: React.FC<P> = ({ t }) => {
  const a = T.s6, ph = (t - a) * 5;
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, overflow: "hidden" }}>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #08101e, #12223c 60%, #0a0d13 61%)" }} />
        <City t={t} x0={-((t - a) * 40) % 200 - 100} w={800} base={1170} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1170, height: 8, background: "rgba(120,170,230,0.4)" }} />
        <div style={{ position: "absolute", left: 200, top: 1172 - 260 }}><Walker h={260} phase={ph * 1.3} color="#060a12" /></div>
        <AbsoluteFill style={{ background: "rgba(40,80,150,0.15)" }} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: -540, top: 0, width: 1080, height: 1920 }}>
          <Sky light={0.95} horizon={61} />
          <Sun x={820} y={1150} r={60} o={1} />
          <Ridge y={1150} amp={90} color="#5a4a5c" seed={4} dx={(t - a) * 10} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 1170, bottom: 0, background: "#151319" }} />
          <div style={{ position: "absolute", left: 540, right: 0, top: 1170, height: 8, background: "rgba(255,214,150,0.5)" }} />
        </div>
        <div style={{ position: "absolute", left: 190, top: 1172 - 260 }}><Walker h={260} phase={ph * 0.9} /></div>
      </div>
      <Divider t={t} at={a - 0.5} />
      <div style={{ position: "absolute", left: 0, width: 540 }}><Cine t={t} at={a + 0.1} top={240} size={36} color="#dfeaff" parts={[["MENGEJAR\nPENERIMAAN\nMANUSIA"]]} /></div>
      <div style={{ position: "absolute", left: 540, width: 540 }}><Cine t={t} at={a + 0.3} top={240} size={40} parts={[["MENCARI\n"], ["REDA ALLAH", true]]} /></div>
      <Cine t={t} at={T.beza + 0.3} top={560} size={52} parts={[["TUJUAN YANG "], ["BERBEZA", true]]} />
    </AbsoluteFill>
  );
};

// ============ S7 PEOPLE-PLEASING EXHAUSTION: crowd, multiplying expectations ============
export const S7: React.FC<P> = ({ t }) => {
  const a = T.s7, end = T.s8, slow = lin(t, T.penat - 1.2, T.penat + 0.3, 1, 0.15), clear = lin(t, T.penat - 0.6, end, 0, 1);
  const ph = (t - a) * 5 * slow, n = Math.floor(lin(t, a + 0.3, T.penat - 0.5, 0, 22));
  return (
    <AbsoluteFill style={{ background: "#070b13" }}>
      <Cam s={lin(t, a, end, 1.0, 1.1, inout)}>
        <AbsoluteFill style={{ background: "radial-gradient(70% 50% at 50% 55%, #16253d 0%, #070b13 80%)" }} />
        {Array.from({ length: 16 }).map((_, i) => {
          const x = ((i * 120 - (t - a) * 50 * (0.5 + rand(i))) % 1500 + 1500) % 1500 - 200, h = 240 + rand(i + 1) * 90;
          return <div key={i} style={{ position: "absolute", left: x, top: 1240 - h - rand(i + 2) * 30, opacity: (0.45 + 0.3 * rand(i + 5)) * (1 - 0.6 * clear) }}><Person h={h} color="#2a3d5a" /></div>;
        })}
        <div style={{ position: "absolute", left: 0, right: 0, top: 1240, bottom: 0, background: "#080c12" }} />
        <div style={{ position: "absolute", left: 300, top: 760, width: 480, height: 520, borderRadius: "50%", background: "radial-gradient(circle, rgba(90,140,210,0.35), rgba(0,0,0,0) 70%)" }} />
        <div style={{ position: "absolute", left: 470, top: 1240 - 320 }}><Walker h={320} phase={ph} /></div>
        {Array.from({ length: n }).map((_, i) => {
          const ang = rand(i) * Math.PI * 2, r = 170 + rand(i + 3) * 270, x = 540 + Math.cos(ang) * r, y = 880 + Math.sin(ang) * r * 0.8 + Math.sin(t * 2 + i) * 10;
          const born = a + 0.3 + (i * (T.penat - 0.8 - a)) / 22, k = sp(t, born, { damping: 12 });
          return <div key={i} style={{ position: "absolute", left: x - 30, top: y - 30, opacity: Math.min(1, k) * (1 - clear), transform: `scale(${k})` }}><Reaction kind={i + 2} s={60} /></div>;
        })}
      </Cam>
      <Cine t={t} at={T.memuaskan - 0.4} exit={T.penat - 0.55} top={220} size={58} color="#dfeaff" parts={[["NAK PUASKAN HATI\nSEMUA ORANG?"]]} />
      <Cine t={t} at={T.penat - 0.3} top={240} size={62} parts={[["AKHIRNYA KITA\n"], ["PENAT", true]]} />
    </AbsoluteFill>
  );
};

// ============ S8 ACCEPTING REALITY: mixed reactions dissolve, cold -> warm ============
export const S8: React.FC<P> = ({ t }) => {
  const a = T.s8, warm = lin(t, T.tak8, T.s9, 0, 1, inout), d = lin(t, T.diss8, T.diss8 + 0.8, 0, 1);
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <Cam s={lin(t, a, T.s9, 1.15, 1.0, inout)}>
        <AbsoluteFill style={{ background: `radial-gradient(70% 50% at 50% 55%, ${mix("#16253d", "#5a3e1e", warm)} 0%, ${K.black} 80%)` }} />
        <Lattice t={t} o={0.6 + warm * 0.4} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1230, bottom: 0, background: mix("#0a1018", "#17120c", warm) }} />
        <div style={{ position: "absolute", left: 540 - 76, top: 1230 - 360 }}><Person h={360} glow={warm * 0.8} /></div>
        {Array.from({ length: 10 }).map((_, i) => {
          const ang = (i / 10) * Math.PI * 2 + (t - a) * 0.25, x = 540 + Math.cos(ang) * 330, y = 1010 + Math.sin(ang) * 260, k = sp(t, a + 0.2 + i * 0.12, { damping: 12 });
          return <div key={i} style={{ position: "absolute", left: x - 36, top: y - 36, opacity: Math.min(1, k) * (1 - d), transform: `scale(${k * (1 - 0.4 * d)})`, filter: d > 0 ? `blur(${d * 6}px)` : undefined }}><Reaction kind={[0, 1, 2, 3, 4, 2, 3, 0, 1, 3][i]} s={72} warm={warm * 0.6} /></div>;
        })}
        {Array.from({ length: 80 }).map((_, i) => {
          const p = lin(t, T.diss8 + rand(i) * 0.3, T.diss8 + 1.4 + rand(i) * 0.5, 0, 1, ease);
          if (p <= 0 || p >= 1) return null;
          const ang = ((i % 10) / 10) * Math.PI * 2 + (T.diss8 - a) * 0.25, x0 = 540 + Math.cos(ang) * 330, y0 = 1010 + Math.sin(ang) * 260;
          return <div key={i} style={{ position: "absolute", left: x0 + (rand(i + 1) - 0.5) * 120 * p, top: y0 - p * 260, width: 5, height: 5, borderRadius: 3, background: K.gold2, opacity: 1 - p, boxShadow: `0 0 10px ${K.gold}` }} />;
        })}
      </Cam>
      <Dust t={t} amount={warm} />
      <Cine t={t} at={T.sebaik - 0.3} top={220} size={52} parts={[["SEBAIK MANA PUN KITA…"]]} />
      <Cine t={t} at={T.tak8 - 0.2} top={310} size={60} parts={[["TAK SEMUA ORANG\n"], ["AKAN SUKA", true]]} />
    </AbsoluteFill>
  );
};

// ============ S9 IKHLAS: montage of quiet kindness, then IKHLAS ============
export const S9: React.FC<P> = ({ t }) => {
  const a = T.s9 + 0.2, step = (T.ikhlas - a) / 4, cur = Math.min(3, Math.max(0, Math.floor((t - a) / step)));
  const ik = lin(t, T.ikhlas - 0.1, T.ikhlas + 0.8, 0, 1, ease);
  const vig = (i: number) => {
    const o = lin(t, a + i * step - 0.2, a + i * step + 0.15, 0, 1) * (i === 3 ? 1 : 1 - lin(t, a + (i + 1) * step - 0.2, a + (i + 1) * step + 0.15, 0, 1));
    if (o <= 0) return null;
    const lt = t - a - i * step;
    return (
      <div key={i} style={{ position: "absolute", inset: 0, opacity: o, transform: `scale(${1.04 - 0.04 * Math.min(1, lt)})` }}>
        {i === 0 && <><div style={{ position: "absolute", left: 300, top: 1230 - 320 }}><Person h={320} /></div><div style={{ position: "absolute", left: 640, top: 1230 - 320 }}><Person h={320} /></div>
          <div style={{ position: "absolute", left: 400, top: 1020 - Math.sin(lt * 3) * 4, width: 280, height: 120, background: "#7a5228", border: "4px solid #4a2f14", borderRadius: 8 }} /></>}
        {i === 1 && <><div style={{ position: "absolute", left: 280, top: 1230 - 320 }}><Person h={320} /></div><div style={{ position: "absolute", left: 660, top: 1230 - 300 }}><Person h={300} /></div>
          <div style={{ position: "absolute", left: 450 + lt * 30, top: 1040, width: 150, height: 34, borderRadius: "50%", background: "#e8dcc4", boxShadow: "0 0 30px rgba(255,214,140,0.6)" }} />
          {[0, 1, 2].map((s) => <div key={s} style={{ position: "absolute", left: 490 + s * 28 + lt * 30, top: 990 - ((lt * 40 + s * 15) % 50), width: 6, height: 26, borderRadius: 3, background: "rgba(255,255,255,0.35)", filter: "blur(2px)" }} />)}</>}
        {i === 2 && <><div style={{ position: "absolute", left: 330, top: 1230 - 330 }}><Person h={330} /></div>
          <div style={{ position: "absolute", left: 560, top: 1010, width: 170, height: 150, borderRadius: 14, background: "#0e3a2e", border: `4px solid ${K.gold}` }}><div style={{ position: "absolute", left: 50, top: 14, width: 70, height: 10, borderRadius: 5, background: K.black }} /></div>
          <div style={{ position: "absolute", left: 620, top: 1160, width: 50, height: 70, background: "#0a2a22" }} />
          <div style={{ position: "absolute", left: 622, top: 940 + Math.min(1, lt * 1.5) * 76, width: 42, height: 42, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #fff1b8, #d4af37 60%, #8a6a20)", opacity: lt * 1.5 < 1 ? 1 : 0, boxShadow: "0 0 18px rgba(255,214,140,0.8)" }} /></>}
        {i === 3 && <><div style={{ position: "absolute", left: 360, top: 1230 - 300 }}><Elder h={300} /></div><div style={{ position: "absolute", left: 560, top: 1230 - 330 }}><Person h={330} /></div></>}
      </div>
    );
  };
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <Cam s={lin(t, T.s9, T.s10, 1.0, 1.06)}>
        <Sky light={0.8} horizon={64} />
        <Sun x={760} y={1230} r={70} o={1} />
        <Beams t={t} x={760} y={1230} o={0.5 + 0.4 * ik} a0={-170} a1={-10} n={10} len={1500} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1230, bottom: 0, background: "#141217" }} />
        {[0, 1, 2, 3].map((i) => vig(i))}
        <AbsoluteFill style={{ background: `rgba(8,12,18,${0.45 * ik})` }} />
      </Cam>
      <Dust t={t} amount={0.6 + 0.4 * ik} />
      <Cine t={t} at={T.kebaikan - 0.3} exit={T.ikhlas - 0.4} top={220} size={54} parts={[["BUAT KEBAIKAN\nKERANA "], ["ALLAH", true]]} />
      <Small t={t} at={T.bukan9 - 0.1} exit={T.ikhlas - 0.4} top={380} size={34}>BUKAN KERANA NAK DIPUJI</Small>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", opacity: ik, filter: `blur(${(1 - ik) * 12}px)`, transform: `scale(${1.1 - 0.1 * ik + 0.05 * lin(t, T.ikhlas + 0.8, T.s10 + 0.6, 0, 1)})` }}>
        <span style={{ fontFamily: "Cinzel", fontWeight: 800, fontSize: 210, letterSpacing: "0.06em", color: K.gold2, textShadow: "0 0 50px rgba(212,175,55,0.7), 0 0 120px rgba(212,175,55,0.35)" }}>IKHLAS</span>
      </div>
    </AbsoluteFill>
  );
};

// ============ S10 KEEP DOING GOOD: (a) food at a closed door, (b) a sapling that grows ============
export const S10: React.FC<P> = ({ t }) => {
  const a = T.s10, b = T.s10b, bo = lin(t, b - 0.35, b + 0.35, 0, 1, inout);
  const wx = lin(t, a + 0.3, b, 600, 140, (x) => x);
  return (
    <AbsoluteFill style={{ background: K.black }}>
      {/* (a) dusk street door */}
      <AbsoluteFill style={{ opacity: Math.min(0.999, 1 - bo), isolation: "isolate" }}>
        <Cam s={lin(t, a, b, 1.0, 1.05)}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #1a2338 0%, #3a3346 55%, #120f14 56%)" }} />
          <div style={{ position: "absolute", left: 640, top: 760, width: 300, height: 320, background: "#241c22" }} />
          <div style={{ position: "absolute", left: 700, top: 820, width: 180, height: 260, borderRadius: "90px 90px 0 0", background: "#3a2a1c", border: "5px solid #5a4430" }} />
          <div style={{ position: "absolute", left: 860, top: 950, width: 12, height: 12, borderRadius: 6, background: K.gold }} />
          <div style={{ position: "absolute", left: 745, top: 1040, width: 90, height: 44, borderRadius: 10, background: "#e8dcc4", boxShadow: "0 0 26px rgba(255,214,140,0.6)", opacity: lin(t, a + 0.4, a + 0.7, 0, 1) }} />
          <div style={{ position: "absolute", left: wx, top: 1080 - 300 }}><Walker h={300} phase={(t - a) * 5} flip /></div>
        </Cam>
      </AbsoluteFill>
      {/* (b) sapling grows in dawn light */}
      <AbsoluteFill style={{ opacity: Math.min(0.999, bo), isolation: "isolate" }}>
        <Cam s={lin(t, b, T.s11, 1.08, 1.0, inout)}>
          <Sky light={lin(t, b, T.s11, 0.6, 1)} horizon={60} />
          <Sun x={540} y={1150} r={70} o={1} />
          <Beams t={t} x={540} y={1150} o={0.7} a0={-170} a1={-10} n={10} len={1500} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 1150, bottom: 0, background: "#16131a" }} />
          <div style={{ position: "absolute", left: 470, top: 1150 - 330 }}><Plant g={lin(t, b + 0.2, T.s11, 0.15, 1, ease)} /></div>
          <div style={{ position: "absolute", left: 300, top: 1160 - 320 }}><Person h={320} /></div>
        </Cam>
        <Dust t={t} amount={1} />
      </AbsoluteFill>
      <Cine t={t} at={T.dihargai - 0.35} exit={b - 0.35} top={230} size={58} parts={[["WALAU TAK DIHARGAI"]]} />
      <Cine t={t} at={T.teruskanA - 0.2} exit={b - 0.35} top={330} size={52} parts={[["TERUSKAN BERBUAT "], ["BAIK", true]]} />
      <Cine t={t} at={T.dipuji - 0.35} top={220} size={60} parts={[["WALAU TAK DIPUJI"]]} />
      <Cine t={t} at={T.teruskanB - 0.2} top={320} size={78} parts={[["TERUSKAN\n"], ["BERBUAT BAIK", true]]} />
    </AbsoluteFill>
  );
};

// ============ S11 CLIMAX: vast landscape, mosque, person; text dissolves; REDA ALLAH ============
export const S11: React.FC<P> = ({ t }) => {
  const a = T.s11, pull = lin(t, a, T.outro, 1.22, 1.0, inout), l = lin(t, a, T.reda11, 0.7, 1);
  return (
    <AbsoluteFill>
      <Cam s={pull} y={lin(t, a, T.outro, -50, 0, inout)}>
        <Sky light={l} horizon={60} />
        <Sun x={540} y={lin(t, a, T.outro, 1160, 1080, inout)} r={84} o={1} />
        <Beams t={t} x={540} y={1100} o={0.5 + 0.4 * l} a0={-175} a1={-5} n={12} len={1600} />
        <Ridge y={1150} amp={260} color="#6f5f78" seed={3} o={0.75} />
        <Ridge y={1200} amp={150} color="#4a4258" seed={7} />
        <div style={{ position: "absolute", left: 540 - 140, top: 1215 - 185 }}><Mosque w={280} color="#0e1018" /></div>
        <Fog t={t} y={1220} o={0.8} h={300} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1215, bottom: 0, background: "linear-gradient(180deg, #17151c, #08090d)" }} />
        <div style={{ position: "absolute", left: 540 - 55, top: 1400 - 260 }}><Back h={260} phase={0} /></div>
        {Array.from({ length: 90 }).map((_, i) => {
          const p = lin(t, T.diss11 + rand(i) * 0.4, T.diss11 + 1.6 + rand(i) * 0.6, 0, 1, ease);
          if (p <= 0 || p >= 1) return null;
          return <div key={i} style={{ position: "absolute", left: 150 + rand(i + 1) * 780 + (rand(i + 4) - 0.5) * 160 * p, top: 230 + rand(i + 2) * 220 - p * 200, width: 5, height: 5, borderRadius: 3, background: K.gold2, opacity: 1 - p, boxShadow: `0 0 10px ${K.gold}` }} />;
        })}
      </Cam>
      <Dust t={t} amount={0.9} />
      <Cine t={t} at={T.bukan11 - 0.4} dissolve={T.diss11} top={220} size={50} parts={[["HIDUP INI BUKAN TENTANG"]]} />
      <Cine t={t} at={T.siapa - 0.2} dissolve={T.diss11} top={300} size={56} parts={[["SIAPA PALING RAMAI\nMENYUKAI KITA"]]} />
      <Cine t={t} at={T.tetapi - 0.1} top={220} size={52} parts={[["TETAPI BAGAIMANA KITA"]]} />
      <Cine t={t} at={T.mencari - 0.15} top={310} size={44} parts={[["MENCARI"]]} />
      <div style={{ position: "absolute", inset: 0, transform: `scale(${1 + 0.05 * lin(t, T.reda11 + 0.9, T.outro + 0.7, 0, 1)})`, transformOrigin: "50% 450px" }}><Cine t={t} at={T.reda11 - 0.25} top={380} size={132} parts={[["REDA ALLAH", true]]} /></div>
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
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #fff3d6, #d4af37 60%, #6a4a10)", opacity: 1 - lin(t, o, o + 0.7, 0, 1, ease), pointerEvents: "none" }} />
      <AbsoluteFill style={{ background: "#000", opacity: lin(t, T.END - 0.6, T.END, 0, 1) }} />
    </AbsoluteFill>
  );
};
