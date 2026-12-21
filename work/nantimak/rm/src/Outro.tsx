import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Background, C, FONT_BODY, Sparkle, lin, sp } from "./brand";
import { ease } from "./kit";
import TJ from "./timing.json";
const T = TJ as unknown as Record<string, number>;
type P = { t: number };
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
        <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 58, lineHeight: 1.1, color: C.white, textShadow: "0 6px 24px rgba(20,5,40,0.6)" }}>MULAKAN <span style={{ color: C.gold }}>LANGKAH KECIL</span></div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 58, lineHeight: 1.1, color: C.gold, textShadow: "0 0 30px rgba(255,211,78,0.45)" }}>BERSAMA AMINA</div>
      </div>
      {/* new official AMINA logo (supplied square artwork, shown whole and unmodified) */}
      <div style={{ position: "absolute", left: 540 - 175, top: 280, width: 350, height: 350, borderRadius: 40, overflow: "hidden", opacity: Math.min(1, lg * 1.5), transform: `scale(${0.3 + 0.7 * lg})`,
        boxShadow: "0 0 70px rgba(255,211,78,0.35), 0 24px 60px rgba(20,5,40,0.55)", border: "4px solid rgba(255,255,255,0.7)" }}>
        <Img src={staticFile("img/logo_new.png")} style={{ width: 350, height: 350, display: "block" }} />
        {shine > 0 && shine < 1 && <div style={{ position: "absolute", top: 0, left: -200 + shine * 600, width: 120, height: "100%",
          background: "linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(255,250,225,0.7) 50%, rgba(255,255,255,0) 100%)", mixBlendMode: "screen" }} />}
      </div>
      {/* the real app icon as it appears on the phone */}
      <div style={{ position: "absolute", left: 540 - 85, top: 660, width: 170, height: 170, borderRadius: 38, overflow: "hidden", opacity: Math.min(1, b(0) * 2), transform: `scale(${0.5 + 0.5 * b(0)})`,
        boxShadow: "0 0 40px rgba(255,211,78,0.35), 0 16px 36px rgba(20,5,40,0.55)" }}>
        <Img src={staticFile("img/app_icon.png")} style={{ width: 170, height: 170, display: "block" }} />
      </div>
      <Img src={staticFile("img/amina_model.png")} style={{ position: "absolute", left: -10, top: 760, height: 600, maskImage: "linear-gradient(to bottom, #000 74%, transparent 98%)", WebkitMaskImage: "linear-gradient(to bottom, #000 74%, transparent 98%)",
        transform: `translateX(${(1 - am) * -480}px) translateY(${bob2}px)`, opacity: Math.min(1, am * 2), filter: "drop-shadow(0 20px 36px rgba(10,2,30,0.55))" }} />
      <Img src={staticFile("img/noori_model.png")} style={{ position: "absolute", left: 790, top: 880, height: 330, transform: `translateX(${(1 - Math.min(1, no)) * 420}px) translateY(${bob - Math.abs(Math.sin(no * Math.PI)) * 50}px) scale(${0.85 + 0.15 * no})`,
        opacity: Math.min(1, no * 2), filter: "drop-shadow(0 20px 36px rgba(10,2,30,0.5))" }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 870, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <Img src={staticFile("img/badge_gplay.png")} style={{ height: 92, opacity: Math.min(1, b(0) * 2), transform: `scale(${0.5 + 0.5 * b(0)})` }} />
        <Img src={staticFile("img/badge_appstore.svg")} style={{ height: 92, opacity: Math.min(1, b(1) * 2), transform: `scale(${0.5 + 0.5 * b(1)})` }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1230, textAlign: "center" }}>
        <span style={{ display: "inline-block", padding: "20px 52px", borderRadius: 999, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 50, color: C.deep, background: `linear-gradient(90deg, ${C.gold}, #ffe48f)`,
          boxShadow: "0 16px 46px rgba(255,211,78,0.35)", opacity: Math.min(1, cta * 2), transform: `scale(${0.5 + 0.5 * cta})` }}>MUAT TURUN AMINA SEKARANG</span>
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
