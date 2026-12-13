import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Background, C, FONT_BODY, LogoGlow, Sparkle, lin, sp } from "./brand";
import { ease } from "./kit";
import TJ from "./timing.json";
const T = TJ as unknown as Record<string, number>;
type P = { t: number };
export const Outro: React.FC<P & { head?: [string, string]; sub?: string }> = ({ t, head = ["KUKUHKAN ", "ASAS"], sub = "ILMU AGAMA" }) => {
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
        <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 66, lineHeight: 1.1, color: C.white, textShadow: "0 6px 24px rgba(20,5,40,0.6)" }}>{head[0]}<span style={{ color: C.gold }}>{head[1]}</span></div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 66, lineHeight: 1.1, color: C.gold, textShadow: "0 0 30px rgba(255,211,78,0.45)" }}>{sub}</div>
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
