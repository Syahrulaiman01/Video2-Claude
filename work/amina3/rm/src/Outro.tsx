// AMINA Signature Outro: reusable ending for every AMINA video.
// Logo in the centre, Cikgu Amina (model art) left, Noori right, line + CTA + store badges, soft golden light.
import React from "react";
import { AbsoluteFill, Img, staticFile, Easing } from "remotion";
import { Background, C, Center, FONT_HEAD, LogoGlow, Sparkle, lin, pop, sp, rand } from "./brand";

export type OutroProps = {
  t: number; // seconds since the outro started
  line1?: string;
  line2?: string;
  cta?: string;
  times?: { amina: number; logo: number; noori: number; line: number; cta: number; badges: number; shine: number };
};

export const AminaSignatureOutro: React.FC<OutroProps> = ({
  t,
  line1 = "Satu Aplikasi Islam",
  line2 = "Untuk Seisi Keluarga",
  cta = "Jom Muat Turun AMINA!",
  times = { amina: 0.15, logo: 0.4, noori: 0.6, line: 1.3, cta: 3.3, badges: 3.7, shine: 5.0 },
}) => {
  const T = times;
  const am = sp(t, T.amina, { damping: 16, stiffness: 120 });
  const lg = sp(t, T.logo, { damping: 13, stiffness: 120 });
  const no = sp(t, T.noori, { damping: 7, stiffness: 160, mass: 0.9 }); // bouncy
  const bob = Math.sin(t * 2.6) * 10, bob2 = Math.sin(t * 2.1 + 1) * 8;
  const shine = sp(t, T.shine, { damping: 10, stiffness: 140 });
  const l1 = pop(t, T.line, undefined, 0.6), l2 = pop(t, T.line + 0.35, undefined, 0.6);
  const ct = pop(t, T.cta, undefined, 0.5), b1 = pop(t, T.badges, undefined, 0.5), b2 = pop(t, T.badges + 0.15, undefined, 0.5);
  const breathe = 1 + Math.sin(t * 3) * 0.02 * Math.min(1, Math.max(0, t - T.cta - 0.4));
  return (
    <AbsoluteFill>
      <Background t={t + 45} warm={0.6} />
      {/* golden light behind the logo */}
      <div style={{ position: "absolute", left: 540 - 520, top: 560 - 520, width: 1040, height: 1040, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,211,78,0.32) 0%, rgba(255,211,78,0) 62%)", opacity: lg, transform: `scale(${0.9 + lg * 0.1 + shine * 0.05})` }} />
      <Center top={150}>
        <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 70, lineHeight: 1.05, color: C.white, opacity: l1.opacity, transform: `scale(${l1.scale})` }}>{line1}</div>
        <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 70, lineHeight: 1.05, color: C.gold, opacity: l2.opacity, transform: `scale(${l2.scale})` }}>{line2}</div>
      </Center>
      <LogoGlow width={430} sweep={lin(t, T.logo + 0.4, T.logo + 1.3, 0, 1, Easing.inOut(Easing.quad))}
        style={{ left: 540 - 269, top: 330, opacity: Math.min(1, lg * 1.5), transform: `scale(${0.4 + 0.6 * lg + shine * 0.04 - (shine > 0.99 ? 0 : 0)})` }} />
      {/* Cikgu Amina enters from the left */}
      <Img src={staticFile("img/amina_model.png")}
        style={{ maskImage: "linear-gradient(to bottom, #000 72%, transparent 98%)", WebkitMaskImage: "linear-gradient(to bottom, #000 72%, transparent 98%)", position: "absolute", left: 0, top: 760, height: 660, transform: `translateX(${(1 - am) * -520}px) translateY(${bob2}px)`, opacity: Math.min(1, am * 2),
          filter: "drop-shadow(0 24px 40px rgba(10,2,30,0.55))" }} />
      {/* Noori bounces in from the right */}
      <Img src={staticFile("img/noori_model.png")}
        style={{ position: "absolute", left: 760, top: 840, height: 400, transform: `translateX(${(1 - Math.min(1, no)) * 460}px) translateY(${bob - Math.abs(Math.sin(no * Math.PI)) * 60}px) scale(${0.85 + 0.15 * no})`,
          opacity: Math.min(1, no * 2), filter: "drop-shadow(0 24px 40px rgba(10,2,30,0.5))" }} />
      {/* store badges, centre column between the characters */}
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1010, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
        <Img src={staticFile("img/badge_gplay.png")} style={{ height: 96, opacity: b1.opacity, transform: `scale(${b1.scale})` }} />
        <Img src={staticFile("img/badge_appstore.svg")} style={{ height: 96, opacity: b2.opacity, transform: `scale(${b2.scale})` }} />
      </div>
      <Center top={1395}>
        <span style={{ display: "inline-block", padding: "22px 56px", borderRadius: 999, fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 58, color: C.deep,
          background: `linear-gradient(90deg, ${C.gold}, #ffe48f)`, boxShadow: "0 18px 50px rgba(255,211,78,0.35)", opacity: ct.opacity, transform: `scale(${ct.scale * breathe})` }}>
          {cta}
        </span>
      </Center>
      {[[300, 380, 54], [800, 360, 70], [830, 720, 40], [250, 700, 36], [540, 300, 30]].map(([x, y, s], i) => (
        <Sparkle key={i} x={x} y={y} size={s} rot={t * 40 + i * 30} opacity={Math.min(1, lg) * (0.6 + 0.4 * Math.sin(t * 3 + i))}
          scale={1 + shine * 0.4 * Math.max(0, 1 - (t - T.shine) * 1.2) + 0.0 * rand(i)} />
      ))}
    </AbsoluteFill>
  );
};
