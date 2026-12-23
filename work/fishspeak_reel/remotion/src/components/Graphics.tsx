import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { BEAT_F, BEATS, SECS, SHOTS } from "../timeline";
import { C, EASE_BACK, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, FS_GRAD, gradText, tween } from "../theme";

const useB = () => useCurrentFrame() / BEAT_F;   // time in beats

/** Grade, a top/bottom shade so captions read on any shot, and a white flash on the two drops. */
export const Look: React.FC = () => {
  const b = useB();
  const flash = [SECS.bts, SECS.stat].map((d) => (b >= d && b < d + 0.6 ? 1 - tween(b, [d, d + 0.6], [0, 1]) : 0));
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,60,80,0.14), rgba(0,0,0,0) 50%, rgba(255,140,80,0.08))", mixBlendMode: "soft-light" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(2,10,20,0.0) 18%, rgba(2,10,20,0.42) 30%, rgba(2,10,20,0.42) 44%, rgba(2,10,20,0) 56%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 90% 70% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,6,12,0.45) 100%)" }} />
      <AbsoluteFill style={{ background: "#fff", opacity: Math.max(...flash) * 0.9 }} />
    </AbsoluteFill>
  );
};

/** Camera-shutter flash and white frame for the photo burst. */
export const Shutter: React.FC = () => {
  const b = useB(); if (b < SECS.photos || b >= SECS.stat) return null;
  const k = b - Math.floor(b); const fl = 1 - tween(k, [0, 0.35], [0, 1]);
  const tilt = (Math.floor(b) % 2 ? 1 : -1) * 2.5;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ border: "26px solid #fff", borderBottomWidth: 150, transform: `rotate(${tilt * tween(k, [0, 0.4], [1, 0.4])}deg) scale(${0.97})`, boxShadow: "inset 0 0 0 2px rgba(0,0,0,0.1)" }} />
      <AbsoluteFill style={{ background: "#fff", opacity: fl * 0.85 }} />
    </AbsoluteFill>
  );
};

type Cap = { b0: number; b1: number; en: string; kw: string; bm: string; size?: number; top?: number };
const CAPS: Cap[] = [
  { b0: 0.5, b1: 7.8, en: "What if your fish could talk?", kw: "talk?", bm: "Kalau ikan korang boleh bercakap?", size: 104 },
  { b0: 10, b1: 15.9, en: "Shoot day at the farm.", kw: "Shoot day", bm: "Hari shooting kat farm." },
  { b0: 16, b1: 23.9, en: "Lights. Camera. Aquaculture.", kw: "Aquaculture.", bm: "Lampu. Kamera. Aquaculture." },
  { b0: 24, b1: 29.9, en: "Meet the smart farm.", kw: "smart farm.", bm: "Jom kenal smart farm." , top: 300 },
  { b0: 30, b1: 35.9, en: "Real-time water monitoring.", kw: "Real-time", bm: "Pantau kualiti air secara masa nyata." , top: 300 },
  { b0: 36, b1: 41.9, en: "Feeding time!", kw: "Feeding", bm: "Masa makan!" , size: 120 , top: 1120 },
  { b0: 42, b1: 47.9, en: "Happy fish. Healthy farm.", kw: "Healthy", bm: "Ikan happy. Farm sihat." , top: 1120 },
  { b0: 48, b1: 53.9, en: "Your farm, on WhatsApp.", kw: "WhatsApp.", bm: "Farm korang, terus dalam WhatsApp." },
  { b0: 54, b1: 59.9, en: "The whole farm, in one tablet.", kw: "one tablet.", bm: "Seluruh farm dalam satu tablet." , top: 1120 },
  { b0: 60, b1: 67.9, en: "The team behind the tech.", kw: "team", bm: "Team di sebalik teknologi." },
];

/** Big pop-in captions: English on top (large, keyword in the FishSpeak gradient), Bahasa Melayu below (smaller, softer). */
export const Captions: React.FC = () => {
  const b = useB();
  const c = CAPS.find((x) => b >= x.b0 && b < x.b1); if (!c) return null;
  const words = c.en.split(" "); const kw = c.kw.split(" ");
  const out = tween(b, [c.b1 - 0.35, c.b1], [0, 1], EASE_IN_OUT);
  const size = c.size ?? 92;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 70, right: 70, top: c.top ?? 600, textAlign: "center", opacity: 1 - out, transform: `scale(${1 - 0.12 * out})` }}>
        <div style={{ position: "absolute", left: -40, right: -40, top: -50, bottom: -50, borderRadius: 200, background: "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(2,10,20,0.55), rgba(2,10,20,0) 100%)", filter: "blur(10px)" }} />
        <div style={{ position: "relative", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: size, lineHeight: 1.02, letterSpacing: -2.5, color: C.white, textShadow: "0 6px 28px rgba(0,0,0,0.55)" }}>
          {words.map((w, i) => {
            const at = c.b0 + i * 0.25; const p = tween(b, [at, at + 0.4], [0, 1], EASE_BACK);
            const hot = kw.includes(w);
            return (
              <span key={i} style={{ display: "inline-block", margin: "0 0.13em", opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 50}px) scale(${0.6 + 0.4 * p}) rotate(${(1 - p) * (i % 2 ? 6 : -6)}deg)`,
                ...(hot ? { background: FS_GRAD, padding: "0 0.18em 0.06em", borderRadius: 18, textShadow: "none", boxShadow: "0 8px 30px rgba(0,0,0,0.35)" } : {}) }}>{w}</span>
            );
          })}
        </div>
        <div style={{ position: "relative", marginTop: 22, opacity: tween(b, [c.b0 + 0.6, c.b0 + 1.1], [0, 1]), fontFamily: FONT_BODY, fontWeight: 600, fontSize: 46, color: "rgba(226,240,250,0.88)", textShadow: "0 4px 18px rgba(0,0,0,0.6)" }}>{c.bm}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Original FishSpeak logo slammed in on the first drop. */
export const LogoStamp: React.FC = () => {
  const b = useB(); const a = SECS.bts; if (b < a || b >= a + 2) return null;
  const p = tween(b, [a, a + 0.5], [0, 1], EASE_BACK); const o = 1 - tween(b, [a + 1.6, a + 2], [0, 1]);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: `rgba(2,8,16,${0.55 * o})` }}>
      <Img src={staticFile("logo_fishspeak_a.png")} style={{ width: 760, opacity: o, transform: `scale(${1.6 - 0.6 * p})` }} />
    </AbsoluteFill>
  );
};

/** Mortality figure, as stated in the interview. */
export const Stat: React.FC = () => {
  const b = useB(); const a = SECS.stat, e = SECS.end; if (b < a || b >= e) return null;
  const p17 = tween(b, [a + 0.3, a + 0.8], [0, 1], EASE_BACK); const p1 = tween(b, [a + 3.5, a + 4.1], [0, 1], EASE_BACK);
  const o = 1 - tween(b, [e - 0.4, e], [0, 1]);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: o, background: "rgba(2,10,20,0.35)" }}>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 40, letterSpacing: 8, color: C.cyan, opacity: p17 }}>FISH MORTALITY</div>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 500, fontSize: 32, letterSpacing: 4, color: "rgba(226,240,250,0.85)", marginTop: 6, opacity: p17 }}>Kadar kematian ikan</div>
      <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 220, lineHeight: 0.9, letterSpacing: -8, color: `rgba(255,255,255,${1 - 0.45 * p1})`, transform: `scale(${(0.6 + 0.4 * p17) * (1 - 0.35 * p1)})`,
        textDecoration: p1 > 0.4 ? "line-through" : "none", textDecorationColor: C.red, textDecorationThickness: 14, textShadow: "0 10px 40px rgba(0,0,0,0.5)" }}>17%</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 380, lineHeight: 0.95, letterSpacing: -14, opacity: Math.min(1, p1 * 1.5), transform: `scale(${0.5 + 0.5 * p1})`, ...gradText, filter: "drop-shadow(0 12px 40px rgba(0,0,0,0.55))" }}>1%</div>
    </AbsoluteFill>
  );
};

/** End card: original FishSpeak logo, tagline, call to action and the original Pacton logo. */
export const EndCard: React.FC = () => {
  const b = useB(); const a = SECS.end; if (b < a) return null;
  const bg = tween(b, [a, a + 1.5], [0, 0.7]);
  const lp = tween(b, [a + 0.3, a + 1.0], [0, 1], EASE_BACK);
  const tg = tween(b, [a + 1.5, a + 2.3], [0, 1], EASE_IN_OUT); const cta = tween(b, [a + 3, a + 3.6], [0, 1], EASE_BACK);
  const pw = tween(b, [a + 4, a + 4.8], [0, 1], EASE_IN_OUT);
  const fade = 1 - tween(b, [BEATS + 0.2, BEATS + 1], [0, 1]);
  return (
    <AbsoluteFill style={{ background: `rgba(2,8,16,${bg})`, alignItems: "center", justifyContent: "center", opacity: fade }}>
      <Img src={staticFile("logo_fishspeak_a.png")} style={{ width: 720, opacity: Math.min(1, lp * 1.5), transform: `scale(${0.7 + 0.3 * lp})` }} />
      <div style={{ marginTop: 30, opacity: tg, fontFamily: FONT_DISPLAY, fontWeight: 300, fontSize: 44, letterSpacing: 10, color: C.white, textAlign: "center", textTransform: "uppercase", lineHeight: 1.3 }}>Smart Aquaculture,<br />Sustainable Future</div>
      <div style={{ marginTop: 60, opacity: Math.min(1, cta * 1.5), transform: `scale(${0.7 + 0.3 * cta})`, padding: "22px 50px", borderRadius: 999, background: FS_GRAD, fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 48, color: C.white, textAlign: "center" }}>
        Follow for more!
        <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 30, opacity: 0.9 }}>Follow untuk lagi!</div>
      </div>
      <div style={{ marginTop: 80, opacity: pw, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <span style={{ fontFamily: FONT_BODY, fontWeight: 500, fontSize: 24, letterSpacing: 7, color: "rgba(229,245,255,0.7)", textTransform: "uppercase" }}>Powered by</span>
        <Img src={staticFile("logo_pacton_a.png")} style={{ height: 84 }} />
      </div>
    </AbsoluteFill>
  );
};
