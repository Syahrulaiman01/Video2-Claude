import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Q } from "../cues";
import { END, M, SECS } from "../timeline";
import { C, EASE_BACK, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, FPS, FS_GRAD, fadeWin, gradText, tween } from "../theme";

const useT = () => useCurrentFrame() / FPS;

/** Opening headline over the hook. */
export const Hook: React.FC = () => {
  const t = useT(); const b = Q.sick + 0.9;   // over the opening fish shot, gone before the on-camera cut
  if (t > b + 0.05) return null;
  const o = 1 - tween(t, [b - 0.35, b], [0, 1], EASE_IN_OUT);
  const words1 = ["Why", "fish", "get", "sick"]; const words2 = ["—", "and", "why", "farm", "tech", "fails."];
  const w = (txt: string, at: number, style: React.CSSProperties) => {
    const p = tween(t, [at, at + 0.35], [0, 1], EASE_BACK);
    return <span key={txt + at} style={{ display: "inline-block", opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 40}px) scale(${0.85 + 0.15 * p})`, marginRight: "0.22em", ...style }}>{txt}</span>;
  };
  return (
    <div style={{ position: "absolute", top: 150, left: 70, right: 70, opacity: o, textAlign: "left" }}>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 104, lineHeight: 1.0, color: C.white, letterSpacing: -3, textShadow: "0 8px 30px rgba(0,0,0,0.45)" }}>
        {words1.map((x, i) => w(x, 0.15 + i * 0.12, {}))}
      </div>
      <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 62, lineHeight: 1.08, letterSpacing: -1.5 }}>
        {words2.map((x, i) => w(x, 0.75 + i * 0.1, { ...gradText, filter: "drop-shadow(0 6px 20px rgba(0,0,0,0.5))" }))}
      </div>
    </div>
  );
};

/** Name super. */
export const LowerThird: React.FC = () => {
  const t = useT(); const a = Q.name - 0.1, b = M.intro_end - 0.3;
  if (t < a || t > b) return null;
  const o = fadeWin(t, a, b, 0.3, 0.3); const wv = tween(t, [a, a + 0.6], [0, 1]);
  return (
    <div style={{ position: "absolute", left: 60, bottom: 330, opacity: o, display: "flex", gap: 18 }}>
      <div style={{ width: 6, background: FS_GRAD, borderRadius: 3, transform: `scaleY(${wv})`, transformOrigin: "top" }} />
      <div style={{ padding: "14px 24px 16px", background: "rgba(3,14,26,0.72)", backdropFilter: "blur(8px)", borderRadius: 8, clipPath: `inset(0 ${100 - wv * 100}% 0 0)` }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 46, color: C.white }}>Faisal Shadli Hj Arshad</div>
        <div style={{ marginTop: 4, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 24, color: C.cyan, letterSpacing: 1.5, textTransform: "uppercase" }}>Group Managing Director · Pacton Technologies</div>
      </div>
    </div>
  );
};

/** Progress bar, brand bug and the section tag. */
const SEC_LABEL: Record<string, [string, string]> = {
  intro: ["AI + IoT for aquaculture", "AI + IoT untuk aquaculture"], problem: ["The problem", "Masalah"], approach: ["The approach", "Pendekatan"],
  result: ["The result", "Hasil"], system: ["The system", "Sistem"], scale: ["The scale", "Skala"],
};
export const Chrome: React.FC = () => {
  const t = useT(); if (t >= M.outro) return null;
  const sec = [...SECS].reverse().find(([, s]) => t >= s - 0.01);
  const lab = sec && SEC_LABEL[sec[0]]; const s0 = sec ? sec[1] : 0;
  const p = tween(t, [s0, s0 + 0.45], [0, 1], EASE_BACK);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, top: 0, height: 8, width: `${(t / M.outro) * 100}%`, background: FS_GRAD }} />
      <div style={{ position: "absolute", left: 44, top: 40, display: "flex", alignItems: "center", gap: 12, opacity: tween(t, [0.2, 0.8], [0, 1]) }}>
        <Img src={staticFile("logo_fishspeak_a.png")} style={{ height: 64 }} />
      </div>
      {lab && (
        <div style={{ position: "absolute", right: 44, top: 50, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 40}px)`, textAlign: "right" }}>
          <div style={{ display: "inline-block", padding: "9px 18px 10px", borderRadius: 999, background: "rgba(3,14,26,0.7)", border: "1.5px solid rgba(0,212,239,0.6)", fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 24, letterSpacing: 2.5, color: C.white, textTransform: "uppercase" }}>{lab[0]}</div>
          <div style={{ marginTop: 6, marginRight: 10, fontFamily: FONT_BODY, fontWeight: 500, fontSize: 19, letterSpacing: 2, color: "rgba(229,245,255,0.75)", textTransform: "uppercase" }}>{lab[1]}</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/** Data cards — only what Encik Faisal states. */
const Card: React.FC<{ a: number; b: number; top?: number; children: React.ReactNode }> = ({ a, b, top = 170, children }) => {
  const t = useT(); if (t < a - 0.05 || t > b + 0.05) return null;
  const o = fadeWin(t, a, b, 0.25, 0.3); const p = tween(t, [a, a + 0.45], [0, 1], EASE_BACK);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top, opacity: o, transform: `translateY(${(1 - p) * 30}px) scale(${0.94 + 0.06 * p})`, transformOrigin: "50% 0%" }}>
      <div style={{ padding: "28px 34px 32px", background: "rgba(3,14,26,0.72)", backdropFilter: "blur(12px)", borderRadius: 22, border: "1.5px solid rgba(255,255,255,0.10)", boxShadow: "0 20px 60px rgba(0,0,0,0.35)" }}>{children}</div>
    </div>
  );
};
const Kicker: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 22, letterSpacing: 4, color: C.cyan, textTransform: "uppercase", marginBottom: 16 }}>{children}</div>
);
const Tile: React.FC<{ at: number; big: string; small: string; mark?: string; color?: string }> = ({ at, big, small, mark, color }) => {
  const t = useT(); const p = tween(t, [at - 0.1, at + 0.35], [0, 1], EASE_BACK);
  return (
    <div style={{ flex: 1, opacity: Math.min(1, p * 1.5), transform: `scale(${0.8 + 0.2 * p})`, padding: "18px 10px 16px", borderRadius: 16, background: "rgba(255,255,255,0.07)", border: `1.5px solid ${p > 0.5 ? (color ?? "rgba(0,212,239,0.55)") : "transparent"}`, textAlign: "center" }}>
      {mark && <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 30, color: color ?? C.teal, marginBottom: 4 }}>{mark}</div>}
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 40, color: C.white, lineHeight: 1.05 }}>{big}</div>
      <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontWeight: 500, fontSize: 20, color: "rgba(229,245,255,0.75)" }}>{small}</div>
    </div>
  );
};
const Big: React.FC<{ at: number; size?: number; children: React.ReactNode; grad?: boolean }> = ({ at, size = 140, children, grad = true }) => {
  const t = useT(); const p = tween(t, [at - 0.1, at + 0.45], [0, 1], EASE_BACK);
  return <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: size, lineHeight: 0.95, letterSpacing: -4, opacity: Math.min(1, p * 1.5), transform: `scale(${0.8 + 0.2 * p})`, transformOrigin: "left center", ...(grad ? gradText : { color: C.white }) }}>{children}</div>;
};
const Sub: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const t = useT(); const p = tween(t, [at, at + 0.4], [0, 1]);
  return <div style={{ marginTop: 12, fontFamily: FONT_BODY, fontWeight: 500, fontSize: 28, color: "rgba(229,245,255,0.85)", opacity: p }}>{children}</div>;
};

export const DataCards: React.FC = () => {
  const t = useT();
  const pct = tween(t, [Q.pct1 - 0.1, Q.pct1 + 0.5], [0, 1], EASE_IN_OUT);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <Card a={Q.ph - 0.35} b={M.ph_end + 0.1}>
        <Kicker>What every pond needs measured</Kicker>
        <div style={{ display: "flex", gap: 14 }}>
          <Tile at={Q.ph} big="pH" small="level · tahap pH" />
          <Tile at={Q.ammonia} big="NH₃" small="ammonia" />
          <Tile at={Q.dissolved} big="DO" small="dissolved oxygen" color="rgba(210,92,242,0.8)" mark="#1" />
        </div>
      </Card>
      <Card a={Q.tough - 0.3} b={M.fail_end + 0.1}>
        <Kicker>The old way · Cara lama</Kicker>
        <div style={{ display: "flex", gap: 14 }}>
          <Tile at={Q.tough} big="Hard" small="to handle · sukar diurus" mark="!" color="rgba(255,90,110,0.8)" />
          <Tile at={Q.fail} big="Fails" small="tech fails · teknologi gagal" mark="✕" color="rgba(255,90,110,0.8)" />
        </div>
      </Card>
      <Card a={Q.simple - 0.3} b={M.sol_end + 0.1}>
        <Kicker>Simple enough for farmhands</Kicker>
        <div style={{ display: "flex", gap: 22, alignItems: "baseline", marginBottom: 18 }}>
          <Big at={Q.simple} size={64} grad={false}>Simple to solve.</Big>
        </div>
        <div style={{ marginBottom: 20 }}><Big at={Q.farmhands - 1.6} size={64}>Simple to understand.</Big></div>
        <div style={{ display: "flex", gap: 14 }}>
          <Tile at={Q.without} big="No" small="managing · urus" mark="✓" />
          <Tile at={Q.calibrating} big="No" small="calibrating · kalibrasi" mark="✓" />
          <Tile at={Q.maintaining} big="No" small="maintenance · selenggara" mark="✓" />
        </div>
      </Card>
      <Card a={Q.pct17 - 0.6} b={M.born_end + 0.15}>
        <Kicker>Mortality rate · Kadar kematian</Kicker>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 120, letterSpacing: -3, color: `rgba(255,255,255,${1 - 0.5 * pct})`, textDecoration: pct > 0.5 ? "line-through" : "none", textDecorationThickness: 7, textDecorationColor: C.red }}>17%</span>
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 300, fontSize: 80, color: C.white, opacity: pct }}>→</span>
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 190, letterSpacing: -6, opacity: pct, display: "inline-block", transform: `scale(${0.7 + 0.3 * tween(t, [Q.pct1, Q.pct1 + 0.5], [0, 1], EASE_BACK)})`, ...gradText }}>1%</span>
        </div>
        <Sub at={Q.realtime - 0.3}>Automation + real-time monitoring</Sub>
      </Card>
      <Card a={Q.iot - 0.3} b={M.tech_end + 0.1}>
        <Kicker>The system · Sistem</Kicker>
        <div style={{ display: "flex", gap: 14 }}>
          <Tile at={Q.iot} big="IoT" small="sensors · sensor" />
          <Tile at={Q.solar} big="Solar" small="powered · berkuasa solar" />
          <Tile at={Q.autofeed} big="Auto" small="feeding · pemberian makan" />
        </div>
      </Card>
      <Card a={Q.twin - 0.3} b={M.wa_end + 0.1}>
        <Big at={Q.twin} size={110}>Digital twin</Big>
        <Sub at={Q.twin + 0.3}>The whole farm, on a tablet · Seluruh farm dalam tablet</Sub>
        <div style={{ opacity: tween(t, [Q.whatsapp - 0.2, Q.whatsapp + 0.2], [0, 1]), marginTop: 14, fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 40, color: C.white }}>
          <span style={{ color: "#25D366" }}>+</span> WhatsApp control
        </div>
      </Card>
      <Card a={Q.patents - 0.3} b={M.patents_end + 0.1} top={700}>
        <Big at={Q.patents}>2 patents</Big>
        <Sub at={Q.patents + 0.3}>Registered · Paten berdaftar</Sub>
        <div style={{ display: "flex", gap: 14, marginTop: 18 }}>
          <Tile at={Q.vision} big="AI vision" small="computer vision monitoring" />
          <Tile at={Q.shrimp1} big="Shrimp" small="for shrimp farms · farm udang" />
        </div>
      </Card>
      <Card a={Q.farms90 - 0.3} b={Q.indonesia - 0.3}>
        <Kicker>Malaysia</Kicker>
        <Big at={Q.farms90}>90–100</Big>
        <Sub at={Q.farms90 + 0.3}>farms running this model · farm menggunakan model ini</Sub>
      </Card>
      <Card a={Q.indonesia - 0.2} b={M.scale_end + 0.1}>
        <Kicker>Aceh, Indonesia · Shrimp farms</Kicker>
        <div style={{ display: "flex", alignItems: "baseline", gap: 30 }}>
          <div><Big at={Q.farms20} size={120}>20+</Big><Sub at={Q.farms20 + 0.2}>farms</Sub></div>
          <div><Big at={Q.ponds} size={120}>420</Big><Sub at={Q.ponds + 0.2}>ponds · kolam</Sub></div>
        </div>
      </Card>
    </AbsoluteFill>
  );
};

/** Logo outro. */
export const Outro: React.FC = () => {
  const t = useT(); const a = M.outro, end = END;
  if (t < a - 0.05) return null;
  const bg = tween(t, [a + 0.2, a + 1.2], [0, 0.88], EASE_IN_OUT);
  const lo = fadeWin(t, a + 0.3, end, 0.6, 0.5);
  return (
    <AbsoluteFill style={{ background: `rgba(2,8,16,${bg})` }}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: lo }}>
        <Img src={staticFile("logo_fishspeak_a.png")} style={{ height: 360, transform: `scale(${tween(t, [a + 0.3, end], [0.94, 1.02])})` }} />
        <div style={{ marginTop: 28, fontFamily: FONT_DISPLAY, fontWeight: 300, fontSize: 34, letterSpacing: 9, color: C.white, textTransform: "uppercase", textAlign: "center" }}>Smart Aquaculture,<br />Sustainable Future</div>
        <div style={{ marginTop: 50, fontFamily: FONT_BODY, fontWeight: 500, fontSize: 20, letterSpacing: 6, color: "rgba(229,245,255,0.6)", textTransform: "uppercase" }}>Powered by</div>
        <Img src={staticFile("logo_pacton_a.png")} style={{ marginTop: 14, height: 78 }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
