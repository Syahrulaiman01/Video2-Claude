// "Dah Berkali-kali Bertaubat" — bold kinetic motion graphics on the Zain VO, no music (SFX only).
// Mood by colour: ink + alert red for the struggle → calm teal → warm gold for mercy and effort.
// Faceless glowing figures only. No Arabic is shown; Az-Zumar 39:53 is given as a reference ("Rujuk").
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FPS, lin, rand, sp, useFonts } from "./brand";
import { Dust, ease, inout, mix } from "./kit";
import { Figure, P, lerpPose, walk } from "./fig";
import { Outro } from "./Outro";
import TJ from "./timing.json";
import LINES from "./lines.json";
const T = TJ as unknown as Record<string, number>;
export const DURATION = T.END;
const RED = "#ff4d5e", RED2 = "#ff8a7a", GOLD = "#f7c24a", GOLD2 = "#ffe08a", CREAM = "#fff6e6", TEAL = "#5fe0c8", INK = "#0b0d18";
const cl = (o: number) => Math.min(0.999, Math.max(0, o));
const ap = (t: number, at: number, d = 0.4) => lin(t, at, at + d, 0, 1, ease);
const JK: React.CSSProperties = { fontFamily: "Jakarta", fontWeight: 800 };
const rise = (k: number, px = 30): React.CSSProperties => ({ opacity: cl(k), transform: `translateY(${(1 - k) * px}px)` });

// ---------- type ----------
const Kin: React.FC<{ t: number; at: number; text: string; size: number; top: number; color?: string; glow?: string; glitch?: number }> = ({ t, at, text, size, top, color = CREAM, glow, glitch = 0 }) => {
  const g = glitch * Math.max(0, 1 - Math.abs(t - at - 0.35) * 3) * (rand(Math.floor(t * 30)) > 0.4 ? 1 : 0.3);
  const body = (c: string, dx: number, o = 1) => <div style={{ position: "absolute", top, left: 30 + dx, right: 30 - dx, textAlign: "center", ...JK, fontSize: size, lineHeight: 1.05, color: c, opacity: o, letterSpacing: "-0.01em",
    textShadow: glow ? `0 0 40px ${glow}, 0 6px 24px rgba(0,0,0,0.5)` : "0 6px 24px rgba(0,0,0,0.6)", mixBlendMode: dx ? "screen" : undefined }}>
    {text.split("").map((ch, i) => { const k = ap(t, at + i * 0.022, 0.32); return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", opacity: cl(k), transform: `translateY(${(1 - k) * size * 0.55}px) scale(${0.5 + 0.5 * k}) rotate(${(1 - k) * (i % 2 ? 8 : -8)}deg)` }}>{ch}</span>; })}
  </div>;
  return <>{g > 0.02 && body("#00e5ff", -10 * g, 0.7)}{g > 0.02 && body(RED, 10 * g, 0.7)}{body(color, 0)}</>;
};
const Chip: React.FC<{ k: number; top: number; children: React.ReactNode; color?: string; bg?: string; size?: number }> = ({ k, top, children, color = INK, bg = GOLD, size = 32 }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", opacity: cl(k), transform: `scale(${0.7 + 0.3 * k})` }}>
    <span style={{ display: "inline-block", padding: "12px 30px", borderRadius: 999, ...JK, fontSize: size, letterSpacing: "0.08em", color, background: bg, boxShadow: "0 10px 34px rgba(0,0,0,0.45)" }}>{children}</span>
  </div>
);
const Heart: React.FC<{ s: number; dark?: number; glow?: number }> = ({ s, dark = 0, glow = 0 }) => (
  <svg width={s} height={s} viewBox="-50 -50 100 100" style={{ overflow: "visible", filter: glow ? `drop-shadow(0 0 ${18 * glow}px rgba(255,214,120,0.9))` : undefined }}>
    <defs><linearGradient id="hg" x1="0" x2="1"><stop offset="0" stopColor={GOLD2} /><stop offset={0.5} stopColor={mix(GOLD, "#26202a", dark)} /><stop offset="1" stopColor={mix(RED, "#1a1218", dark)} /></linearGradient></defs>
    <path d="M0 38 C-60 0 -46 -46 0 -18 C46 -46 60 0 0 38Z" fill="url(#hg)" stroke="#fff" strokeWidth={3} strokeOpacity={0.6} />
  </svg>
);

// ---------- background: ink with a mood glow ----------
const Base: React.FC<{ t: number }> = ({ t }) => {
  const alert = lin(t, 0, 1, 0.5, 0.5) + 0.5 * lin(t, 21.2, 21.6, 0, 1) * (1 - lin(t, 33.3, 34, 0, 1)) - 0.5 * lin(t, 39.4, 40.2, 0, 1);
  const warm = lin(t, 45.5, 46.5, 0, 0.5) + lin(t, 50.5, 51.5, 0, 0.5);
  const c1 = mix(mix(mix("#1c2340", "#4a1424", alert), "#123a3a", lin(t, 39.4, 40.4, 0, 1) * (1 - warm)), "#6a4a12", warm);
  const c2 = mix(INK, "#2a1a08", warm);
  return <AbsoluteFill style={{ background: `radial-gradient(110% 70% at 50% 42%, ${c1} 0%, ${c2} 72%)` }}>
    <svg width={1080} height={1920} style={{ position: "absolute", opacity: 0.08 }}>
      {Array.from({ length: 13 }).map((_, i) => <line key={i} x1={i * 90 + ((t * 12) % 90)} y1={0} x2={i * 90 + ((t * 12) % 90) - 400} y2={1920} stroke="#fff" strokeWidth={2} />)}
    </svg>
    <Dust t={t} n={40} amount={0.4 + warm} />
  </AbsoluteFill>;
};

// ---------- scenes ----------
const Loop: React.FC<{ t: number }> = ({ t }) => {
  const R = 270, cx = 540, cy = 930, ph = (t * 0.6 + t * t * 0.03) % 1, nodes: [string, number, number, string][] = [["TAUBAT", -90, 0.9, GOLD], ["JANJI", 30, 4.2, TEAL], ["JATUH", 150, 6.5, RED]];
  const n = Math.max(1, Math.floor(lin(t, 0.4, 7.6, 1, 12, (x) => x * x))), ring = ap(t, 0.3, 0.8), shake = 10 * Math.max(0, 1 - Math.abs(t - 6.75) * 3) * Math.sin(t * 90);
  return <div style={{ position: "absolute", inset: 0, transform: `translateX(${shake}px)` }}>
    <Kin t={t} at={0.15} text="BERKALI-KALI" size={92} top={190} />
    <Kin t={t} at={0.9} text="BERTAUBAT…" size={92} top={290} color={GOLD} glow="rgba(247,194,74,0.5)" />
    <Kin t={t} at={6.3} text="JATUH LAGI?" size={70} top={420} color={RED} glitch={1} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={26} opacity={ring} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="url(#lg)" strokeWidth={10} strokeDasharray={`${2 * Math.PI * R * ring} 9999`} transform={`rotate(-90 ${cx} ${cy})`} strokeLinecap="round" />
      <defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stopColor={GOLD} /><stop offset="0.5" stopColor={TEAL} /><stop offset="1" stopColor={RED} /></linearGradient></defs>
      {[0, 1, 2].map((i) => { const a = (-90 + i * 120 + 60) * Math.PI / 180, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), r = (a * 180) / Math.PI + 90;
        return <path key={i} d="M-16 -14 L14 0 L-16 14Z" fill="#fff" opacity={0.7 * ring} transform={`translate(${x} ${y}) rotate(${r})`} />; })}
      {ring > 0.9 && <circle cx={cx + R * Math.cos(2 * Math.PI * ph - Math.PI / 2)} cy={cy + R * Math.sin(2 * Math.PI * ph - Math.PI / 2)} r={16} fill="#fff" style={{ filter: "drop-shadow(0 0 12px #fff)" }} />}
    </svg>
    {nodes.map(([lab, ang, at, c], i) => { const a = ang * Math.PI / 180, k = sp(t, at, { damping: 12 }), hot = Math.max(0, 1 - Math.abs(t - at - 0.3) * 1.2);
      return <div key={i} style={{ position: "absolute", left: cx + R * Math.cos(a) - 120, top: cy + R * Math.sin(a) - 42, width: 240, height: 84, borderRadius: 42, display: "flex", alignItems: "center", justifyContent: "center",
        background: c, color: INK, ...JK, fontSize: 38, letterSpacing: "0.06em", opacity: cl(k * 2), transform: `scale(${(0.4 + 0.6 * Math.min(1.1, k)) * (1 + 0.12 * hot)})`, boxShadow: `0 0 ${20 + 40 * hot}px ${c}` }}>{lab}</div>; })}
    <div style={{ position: "absolute", left: 0, right: 0, top: cy - 90, textAlign: "center", opacity: cl(ap(t, 0.6)) }}>
      <div style={{ ...JK, fontSize: 150, lineHeight: 1, color: CREAM }}>×{n}</div>
      <div style={{ ...JK, fontSize: 28, letterSpacing: "0.3em", color: "rgba(255,255,255,0.6)", marginTop: 6 }}>DOSA YANG SAMA</div>
    </div>
  </div>;
};
const Struggle: React.FC<{ t: number }> = ({ t }) => {
  const xs = [150, 345, 540, 735, 930], yr = 2019 + Math.floor(lin(t, 10.7, 12.7, 0, 7, (x) => x));
  return <>
    <Kin t={t} at={8.15} text="SEMUA ADA" size={84} top={190} />
    <Kin t={t} at={8.9} text="STRUGGLE" size={130} top={280} color={GOLD} glow="rgba(247,194,74,0.5)" />
    <Kin t={t} at={9.4} text="MASING-MASING" size={60} top={430} />
    {xs.map((x, i) => { const k = sp(t, 8.3 + i * 0.12, { damping: 14 }), bob = Math.sin(t * 2 + i) * 4, load = 46 + i % 3 * 14;
      return <div key={i} style={{ opacity: cl(k * 2) }}>
        <Figure x={x} y={1250 + bob} h={250} pose={{ ...P.carry, tor: 10 + 4 * Math.sin(t * 1.5 + i), head: 18 }} glow={i === 2 ? 1 : 0.35} color={i === 2 ? "#fff" : "#b9c3e6"} />
        <div style={{ position: "absolute", left: x - load / 2 + 14, top: 1250 - (88 + 130) * 1.25 - load + 10 + bob, width: load, height: load, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #4a4458, #15121e)", boxShadow: "0 0 18px rgba(255,77,94,0.35)" }} />
      </div>; })}
    <div style={{ position: "absolute", left: 0, right: 0, top: 590, textAlign: "center", ...rise(ap(t, 10.5)) }}>
      <span style={{ ...JK, fontSize: 120, color: RED, textShadow: "0 0 30px rgba(255,77,94,0.5)", fontVariantNumeric: "tabular-nums" }}>{yr}</span>
      <div style={{ ...JK, fontSize: 30, letterSpacing: "0.3em", color: RED2 }}>BERTAHUN-TAHUN</div>
    </div>
  </>;
};
const Medan: React.FC<{ t: number }> = ({ t }) => {
  const pull = Math.sin((t - 14) * 1.7) * 70 + Math.sin((t - 14) * 5.3) * 12, beat = 1 + 0.08 * Math.max(0, Math.sin(t * 7.5)) ** 8;
  const L = ap(t, 17.6, 0.5), Rk = ap(t, 19.1, 0.5), y = 1020;
  return <>
    <Kin t={t} at={14.05} text="MEDAN" size={130} top={190} />
    <Kin t={t} at={14.6} text="PERJUANGAN" size={104} top={330} color={GOLD} glow="rgba(247,194,74,0.5)" />
    <Chip k={ap(t, 16.5)} top={490} bg={CREAM}>YANG SEBENAR</Chip>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <path d={`M 90 ${y} Q 540 ${y + 18 - Math.abs(pull) * 0.2} 990 ${y}`} stroke="#c8a46a" strokeWidth={14} fill="none" strokeDasharray="22 10" strokeDashoffset={-pull} opacity={ap(t, 14.3)} />
      <line x1={540} y1={y - 70} x2={540} y2={y + 70} stroke="rgba(255,255,255,0.4)" strokeWidth={4} strokeDasharray="10 10" />
    </svg>
    <div style={{ position: "absolute", left: 540 + pull - 80, top: y - 80, transform: `scale(${1.6 * beat})`, opacity: cl(ap(t, 14.4)) }}><Heart s={160} dark={0.4 + 0.3 * Math.sin(t)} glow={0.5} /></div>
    <div style={{ position: "absolute", left: 40, top: y + 120, width: 460, padding: "26px 10px", borderRadius: 30, textAlign: "center", background: "linear-gradient(160deg, #ffe7a6, #f2b93a)", color: INK, ...JK, fontSize: 44, lineHeight: 1.05, opacity: cl(L), transform: `translateX(${(1 - L) * -200}px) rotate(-2deg)`, boxShadow: "0 0 50px rgba(247,194,74,0.55)" }}>PERINTAH<br />ALLAH</div>
    <div style={{ position: "absolute", right: 40, top: y + 120, width: 460, padding: "26px 10px", borderRadius: 30, textAlign: "center", background: "linear-gradient(160deg, #ff7a6a, #b8203a)", color: CREAM, ...JK, fontSize: 44, lineHeight: 1.05, opacity: cl(Rk), transform: `translateX(${(1 - Rk) * 200}px) rotate(2deg)`, boxShadow: "0 0 50px rgba(255,77,94,0.5)" }}>KEHENDAK<br />NAFSU</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: y - 210, textAlign: "center", ...JK, fontSize: 64, color: "#fff", opacity: cl(ap(t, 19.0) * 0.9) }}>VS</div>
  </>;
};
const Bahaya: React.FC<{ t: number }> = ({ t }) => {
  const pulse = 0.5 + 0.5 * Math.sin(t * 8), k = sp(t, 21.45, { damping: 9 });
  return <>
    <div style={{ position: "absolute", left: -100, right: -100, top: 1170, height: 70, transform: "rotate(-4deg)", background: `repeating-linear-gradient(45deg, ${GOLD} 0 40px, ${INK} 40px 80px)`, backgroundPosition: `${t * 120}px 0`, opacity: cl(ap(t, 21.4) * 0.85) }} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform={`translate(540 760) scale(${Math.min(1.1, k)})`} opacity={cl(k * 2)}>
        <path d="M0 -230 L230 170 L-230 170Z" fill="none" stroke={RED} strokeWidth={30} strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 ${20 + 30 * pulse}px ${RED})` }} />
        <rect x={-14} y={-110} width={28} height={170} rx={14} fill={CREAM} /><circle cx={0} cy={110} r={18} fill={CREAM} />
      </g>
    </svg>
    <Kin t={t} at={21.4} text="BAHAYA!" size={150} top={200} color={RED} glow="rgba(255,77,94,0.6)" glitch={1} />
    <Kin t={t} at={22.5} text="MENCARI ALASAN" size={76} top={1000} />
    <Chip k={ap(t, 24.6)} top={1268} bg={RED} color={CREAM}>UNTUK MEMBENARKAN DOSA</Chip>
  </>;
};
const EX = [["Ala, semua orang pun buat.", 26.62], ["Zaman sekarang memang macam ni.", 28.68], ["Tak apalah, nanti aku berubahlah.", 31.0]] as const;
const Alasan: React.FC<{ t: number }> = ({ t }) => <>
  <Chip k={ap(t, 26.55)} top={190} bg="rgba(255,255,255,0.12)" color={CREAM}>AYAT YANG SELALU KITA DENGAR…</Chip>
  {EX.map(([s, at], i) => { const k = sp(t, at, { damping: 11 }), st = sp(t, at + 1.05, { damping: 9, stiffness: 220 }), left = i % 2 === 0;
    return <div key={i} style={{ position: "absolute", top: 330 + i * 300, left: left ? 60 : 160, width: 860, opacity: cl(k * 2), transform: `scale(${0.4 + 0.6 * Math.min(1.08, k)})`, transformOrigin: left ? "0% 100%" : "100% 100%" }}>
      <div style={{ position: "relative", padding: "36px 40px", borderRadius: 40, background: "#f4f1ea", color: "#1a1420", ...JK, fontSize: 48, lineHeight: 1.15, boxShadow: "0 18px 50px rgba(0,0,0,0.45)" }}>
        “{s}”
        <div style={{ position: "absolute", bottom: -26, [left ? "left" : "right"]: 70, width: 0, height: 0, borderLeft: "26px solid transparent", borderRight: "26px solid transparent", borderTop: "30px solid #f4f1ea" }} />
        <div style={{ position: "absolute", right: left ? 26 : undefined, left: left ? undefined : 26, top: -62, padding: "8px 24px", border: `6px solid ${RED}`, borderRadius: 14, color: RED, ...JK, fontSize: 44, letterSpacing: "0.12em", background: "rgba(255,255,255,0.85)",
          opacity: cl(st * 3), transform: `rotate(${left ? 10 : -10}deg) scale(${2.4 - 1.4 * Math.min(1, st)})` }}>ALASAN</div>
      </div>
    </div>; })}
</>;
const Kompas: React.FC<{ t: number }> = ({ t }) => {
  const cx = 540, cy = 900, R = 300, ang = lin(t, 35.6, 36.6, 0, 118, (x) => 1 - Math.pow(1 - x, 3) * Math.cos(x * 6)) + Math.sin(t * 9) * (t > 36.6 ? 3 : 1.5), k = ap(t, 33.7, 0.7);
  return <>
    <Kin t={t} at={33.6} text="TANPA SEDAR…" size={88} top={200} />
    <div style={{ position: "absolute", left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, borderRadius: "50%", opacity: cl(k), transform: `scale(${0.7 + 0.3 * k})`,
      background: "radial-gradient(circle, #1d2236 0%, #11131f 70%)", border: "10px solid rgba(255,255,255,0.18)", boxShadow: "0 0 60px rgba(0,0,0,0.6), inset 0 0 40px rgba(0,0,0,0.6)" }}>
      {Array.from({ length: 36 }).map((_, i) => <div key={i} style={{ position: "absolute", left: R - 2, top: 10, width: 4, height: i % 9 ? 16 : 32, background: "rgba(255,255,255,0.4)", transformOrigin: `2px ${R - 10}px`, transform: `rotate(${i * 10}deg)` }} />)}
    </div>
    <div style={{ position: "absolute", left: cx - 3, top: cy - R + 20, opacity: cl(k) }} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: k }}>
      <g transform={`translate(${cx} ${cy}) rotate(${ang})`}>
        <path d="M0 -250 L26 0 L-26 0Z" fill={ang > 60 ? RED : GOLD} style={{ filter: `drop-shadow(0 0 14px ${ang > 60 ? RED : GOLD})` }} />
        <path d="M0 210 L22 0 L-22 0Z" fill="#cfd5e6" />
        <circle r={22} fill={CREAM} />
      </g>
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: cy - R - 110, textAlign: "center", ...JK, fontSize: 36, color: GOLD2, letterSpacing: "0.04em", opacity: cl(ap(t, 36.7)) }}>PETUNJUK ALLAH & RASUL-NYA</div>
    <div style={{ position: "absolute", left: cx + 140, top: cy + 210, width: 300, textAlign: "center", padding: "14px 0", borderRadius: 20, background: RED, color: CREAM, ...JK, fontSize: 34, lineHeight: 1.05, opacity: cl(ap(t, 35.9)), transform: `scale(${0.6 + 0.4 * ap(t, 35.9)})` }}>KEHENDAK<br />SENDIRI</div>
    <Chip k={ap(t, 38.4)} top={1270} bg="rgba(255,77,94,0.18)" color={RED2}>ARAH YANG SILAP</Chip>
  </>;
};
const Ingat: React.FC<{ t: number }> = ({ t }) => {
  const up = lin(t, 40.3, 40.8, 0, 1, inout), a = sp(t, 40.6, { damping: 14 }), b = sp(t, 43.15, { damping: 14 }), neq = sp(t, 42.9, { damping: 10 }), strike = lin(t, 44.9, 45.4, 0, 1, inout);
  const card = (k: number, top: number, line1: string, red: string, bg: string): React.ReactNode => <div style={{ position: "absolute", left: 80, right: 80, top, padding: "34px 30px", borderRadius: 34, background: bg, textAlign: "center", opacity: cl(k * 2), transform: `translateY(${(1 - Math.min(1, k)) * 60}px) scale(${0.85 + 0.15 * Math.min(1.05, k)})`, boxShadow: "0 20px 50px rgba(0,0,0,0.45)" }}>
    <div style={{ ...JK, fontSize: 40, color: "rgba(255,255,255,0.75)", letterSpacing: "0.1em" }}>{line1}</div>
    <div style={{ ...JK, fontSize: 70, color: CREAM, lineHeight: 1.05, marginTop: 8 }}>{red}</div>
  </div>;
  return <>
    <div style={{ position: "absolute", left: 0, right: 0, top: 560 - 380 * up, textAlign: "center", ...JK, fontSize: 170 - 80 * up, color: TEAL, textShadow: "0 0 40px rgba(95,224,200,0.5)", opacity: cl(ap(t, 39.7, 0.3)), transform: `scale(${0.6 + 0.4 * ap(t, 39.7, 0.5)})` }}>INGAT…</div>
    {card(a, 380, "DOSA YANG", "BIASA DILAKUKAN", "rgba(255,255,255,0.1)")}
    <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", ...JK, fontSize: 130, color: RED, opacity: cl(neq * 2), transform: `scale(${Math.min(1.1, neq)})` }}>≠</div>
    {card(b, 820, "JANGAN JADI DOSA YANG", "DIANGGAP BIASA", "linear-gradient(160deg, #a01e34, #5a0e1e)")}
    <div style={{ position: "absolute", left: 140, top: 1010, width: 800 * strike, height: 12, borderRadius: 6, background: CREAM, transform: "rotate(-4deg)", boxShadow: "0 0 18px #fff" }} />
  </>;
};
const Bangkit: React.FC<{ t: number }> = ({ t }) => {
  const r = lin(t, 46.6, 47.6, 0, 1, inout), pose = t < 46.6 ? lerpPose(P.stand, P.cry, lin(t, 45.8, 46.2, 0, 1, inout)) : lerpPose(P.cry, P.joy, r);
  const path = lin(t, 48.15, 49.3, 0, 1, inout), back = lin(t, 49.3, 50.3, 0, 1, inout), L1 = 1300, d1 = `M 160 1290 C 420 1290 520 1290 700 1180 C 880 1070 980 1120 960 1230 C 940 1330 760 1320 560 1300`;
  return <>
    <div style={{ position: "absolute", left: 60, right: 60, top: 190, display: "flex", justifyContent: "space-around", ...JK }}>
      <div style={{ textAlign: "center" }}><div style={{ fontSize: 46, color: RED2, opacity: cl(ap(t, 45.85)), textDecoration: r > 0.5 ? "line-through" : undefined }}>JATUH</div><div style={{ fontSize: 76, color: GOLD, ...rise(ap(t, 46.9)) }}>BANGKIT</div></div>
      <div style={{ textAlign: "center" }}><div style={{ fontSize: 46, color: RED2, opacity: cl(ap(t, 48.2)), textDecoration: back > 0.5 ? "line-through" : undefined }}>TERSASAR</div><div style={{ fontSize: 76, color: TEAL, ...rise(ap(t, 49.3)) }}>KEMBALI</div></div>
    </div>
    <Figure x={300} y={880} h={320} pose={pose} heart={r} glow={0.4 + 0.6 * r} />
    <div style={{ position: "absolute", left: 120, top: 880, width: 360, height: 8, borderRadius: 4, background: "rgba(255,255,255,0.3)" }} />
    {r > 0 && <div style={{ position: "absolute", left: 300 - 200, top: 880 - 420, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,224,138,0.35), rgba(255,224,138,0) 70%)", opacity: r }} />}
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: cl(ap(t, 48.1)) }}>
      <path d={d1} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={16} strokeLinecap="round" />
      <path d={d1} fill="none" stroke={back > 0 ? TEAL : RED} strokeWidth={10} strokeLinecap="round" strokeDasharray={`${L1 * (0.55 * path + 0.45 * back)} 9999`} />
      <circle cx={160} cy={1290} r={14} fill={CREAM} />
      <g transform="translate(560 1300)" opacity={cl(back * 3)}><circle r={30} fill="none" stroke={TEAL} strokeWidth={6} /><circle r={12} fill={TEAL} /></g>
    </svg>
    <div style={{ position: "absolute", left: 470, top: 1340, ...JK, fontSize: 28, color: TEAL, letterSpacing: "0.2em", opacity: cl(back) }}>JALAN PULANG</div>
  </>;
};
const Rahmat: React.FC<{ t: number }> = ({ t }) => {
  const k = ap(t, 52.4, 0.7);
  return <>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.2 + 0.5 * k }}>
      {Array.from({ length: 18 }).map((_, i) => { const a = i * 20 + t * 6; return <path key={i} d={`M540 760 L${540 + 1600 * Math.cos((a - 4) * Math.PI / 180)} ${760 + 1600 * Math.sin((a - 4) * Math.PI / 180)} L${540 + 1600 * Math.cos((a + 4) * Math.PI / 180)} ${760 + 1600 * Math.sin((a + 4) * Math.PI / 180)}Z`} fill="rgba(255,224,150,0.18)" />; })}
    </svg>
    <Kin t={t} at={50.8} text="JANGAN PERNAH" size={76} top={210} />
    <Kin t={t} at={51.4} text="BERPUTUS ASA" size={96} top={305} />
    <Kin t={t} at={52.45} text="RAHMAT" size={170} top={600} color={GOLD} glow="rgba(247,194,74,0.7)" />
    <Kin t={t} at={53.0} text="ALLAH" size={120} top={770} color={GOLD2} glow="rgba(247,194,74,0.6)" />
    <Figure x={540} y={1290} h={260} pose={P.kneelDua} heart={ap(t, 52.5, 0.8)} glow={1} o={cl(ap(t, 50.9, 0.6))} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 1310, textAlign: "center", ...JK, fontSize: 30, color: GOLD2, letterSpacing: "0.04em", opacity: cl(ap(t, 53.2)) }}>Rujuk: Surah az-Zumar, 39:53</div>
  </>;
};
const Usaha: React.FC<{ t: number }> = ({ t }) => {
  const fill = lin(t, 54.7, 55.6, 0, 0.42, inout) + lin(t, 56.3, 57.4, 0, 0.3, inout), ph = (t - 54.5) * 7;
  const steps = 6, sx = 160, sy = 1290, sw = 130, sh = 60, pos = lin(t, 55.0, 57.5, 0.4, 3.6, (x) => x);
  return <>
    <Kin t={t} at={54.55} text="BELUM MAMPU" size={80} top={200} />
    <Kin t={t} at={55.2} text="BERUBAH SEPENUHNYA?" size={62} top={300} color={RED2} />
    <div style={{ position: "absolute", left: 110, right: 110, top: 470, height: 54, borderRadius: 27, background: "rgba(255,255,255,0.12)", overflow: "hidden", opacity: cl(ap(t, 54.6)) }}>
      <div style={{ width: `${fill * 100}%`, height: "100%", borderRadius: 27, background: `linear-gradient(90deg, ${TEAL}, ${GOLD})`, boxShadow: `0 0 24px ${GOLD}` }} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 540, textAlign: "center", ...JK, fontSize: 34, color: CREAM, opacity: cl(ap(t, 54.8)) }}>{Math.round(fill * 100)}%</div>
    <Kin t={t} at={56.25} text="TERUSKAN BERUSAHA" size={78} top={640} color={GOLD} glow="rgba(247,194,74,0.6)" />
    {Array.from({ length: steps }).map((_, i) => <div key={i} style={{ position: "absolute", left: sx + i * sw, top: sy - (i + 1) * sh, width: sw, height: (i + 1) * sh, background: `linear-gradient(180deg, ${mix("#3a3a52", "#8a6a22", i / steps)}, #15151f)`, borderTop: `6px solid ${mix(TEAL, GOLD, i / steps)}`, opacity: cl(ap(t, 54.6 + i * 0.08)) }} />)}
    <Figure x={sx + pos * sw + sw / 2} y={sy - (Math.floor(pos) + 1) * sh - Math.max(0, (pos % 1) - 0.7) * sh / 0.3} h={210} pose={walk(ph, 1)} heart={0.8} glow={1} />
  </>;
};

// ---------- subtitles: word-lit chunks ----------
type W = [number, string, number];
const Subs: React.FC<{ t: number }> = ({ t }) => {
  const L = LINES as W[][];
  return <>{L.map((r, idx) => {
    const st = r[0][0] - 0.12, nx = L[idx + 1] ? Math.min(L[idx + 1][0][0] - 0.12, r[r.length - 1][0] + 1.6) : r[r.length - 1][0] + 1.6;
    if (t < st - 0.05 || t > nx + 0.25) return null;
    const k = ap(t, st, 0.25), ko = 1 - lin(t, nx - 0.02, nx + 0.2, 0, 1);
    return <div key={idx} style={{ position: "absolute", left: 40, right: 40, top: 1420, textAlign: "center", opacity: cl(k * ko), transform: `translateY(${(1 - k) * 16 - (1 - ko) * 14}px)` }}>
      <div style={{ display: "inline-flex", flexWrap: "wrap", justifyContent: "center", columnGap: 14, padding: "12px 22px", borderRadius: 24, background: "rgba(4,6,14,0.6)" }}>
        {r.map(([at, w, key], j) => { const nxt = r[j + 1] ? r[j + 1][0] : 1e9, on = lin(t, at - 0.08, at + 0.04, 0, 1) * (1 - lin(t, nxt - 0.08, nxt + 0.04, 0, 1)), seen = lin(t, at - 0.08, at + 0.04, 0, 1);
          const c = key === 2 ? GOLD : key === 1 ? RED2 : CREAM;
          return <React.Fragment key={j}><span style={{ display: "inline-block", ...JK, fontSize: 50, lineHeight: 1.25, color: c, opacity: 0.42 + 0.58 * seen, transform: `translateY(${-5 * on}px)`,
            textShadow: `0 0 ${22 * on}px ${key === 1 ? "rgba(255,138,122,0.6)" : "rgba(247,194,74,0.6)"}, 0 4px 14px rgba(0,0,0,0.6)` }}>{w}</span></React.Fragment>; })}
      </div>
    </div>;
  })}</>;
};

// ---------- timeline ----------
const SEG: [number, number, React.FC<{ t: number }>][] = [
  [0, T.s2, Loop], [T.s2, T.s3, Struggle], [T.s3, T.s4, Medan], [T.s4, T.s5, Bahaya], [T.s5, T.s6, Alasan], [T.s6, T.s7, Kompas], [T.s7, T.s8, Ingat], [T.s8, T.s9, Bangkit], [T.s9, T.s10, Rahmat], [T.s10, T.outro, Usaha],
];
export const Video: React.FC = () => {
  useFonts();
  const t = useCurrentFrame() / FPS, X = 0.35;
  return (
    <AbsoluteFill style={{ background: INK }}>
      <Base t={t} />
      {SEG.map(([a, b, S], i) => {
        if (t < a - X || t > b + X) return null;
        const kin = a === 0 ? 1 : lin(t, a - X, a + 0.05, 0, 1, inout), kout = lin(t, b - 0.05, b + X, 0, 1, inout), push = lin(t, a, b, 0, 1, (x) => x);
        return <AbsoluteFill key={i} style={{ opacity: cl(kin * (1 - kout)), transform: `scale(${1 + 0.06 * (1 - kin) - 0.05 * kout + 0.035 * push})`, filter: kout > 0 || kin < 1 ? `blur(${6 * (kout + (1 - kin))}px)` : undefined, isolation: "isolate" }}><S t={t} /></AbsoluteFill>;
      })}
      {t < T.outro + 0.2 && <AbsoluteFill style={{ opacity: cl(1 - lin(t, T.outro - 0.3, T.outro, 0, 1)) }}><Subs t={t} /></AbsoluteFill>}
      {t >= T.outro - 0.45 && <AbsoluteFill style={{ isolation: "isolate", opacity: cl(lin(t, T.outro - 0.45, T.outro + 0.05, 0, 1)) }}><Outro t={t} /></AbsoluteFill>}
      <Audio src={staticFile("mix.wav")} />
    </AbsoluteFill>
  );
};
