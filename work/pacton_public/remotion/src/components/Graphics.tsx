import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Q } from "../cues";
import { M } from "../timeline";
import { ACEH, DOTS, LBL_ID, LBL_MY, MALAYSIA, MAP_H, MAP_W } from "../mapdots";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, FPS, FS_GRAD, fadeWin, tween } from "../theme";

const useT = () => useCurrentFrame() / FPS;
const gradText: React.CSSProperties = { background: FS_GRAD, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" };

/** Opening title over the farm aerial. */
export const TitleCard: React.FC = () => {
  const t = useT(); const a = M.title, b = M.intro;
  if (t < a - 0.1 || t > b + 0.1) return null;
  const o = fadeWin(t, a, b, 0.7, 0.6);
  const s = tween(t, [a, a + 4.6], [1.04, 1.0]);
  const line = tween(t, [a + 0.6, a + 1.8], [0, 1]);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(3,14,26,0.62) 0%, rgba(3,14,26,0.25) 70%, rgba(3,14,26,0.1) 100%)" }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transform: `scale(${s})` }}>
        <Img src={staticFile("logo_fishspeak_a.png")} style={{ height: 300, filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.45))" }} />
        <div style={{ marginTop: 26, width: 620 * line, height: 2, background: FS_GRAD }} />
        <div style={{ marginTop: 22, fontFamily: FONT_DISPLAY, fontWeight: 300, fontSize: 40, letterSpacing: 14, color: C.white, textTransform: "uppercase", opacity: tween(t, [a + 0.9, a + 1.7], [0, 1]) }}>
          Smart Aquaculture, Sustainable Future
        </div>
        <div style={{ marginTop: 18, fontFamily: FONT_BODY, fontWeight: 500, fontSize: 22, letterSpacing: 4, color: "rgba(229,245,255,0.8)", textTransform: "uppercase", opacity: tween(t, [a + 1.4, a + 2.2], [0, 1]) }}>
          Pacton Technologies · AI + IoT for Aquaculture
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Chapter card: number, English title, Malay subtitle. */
const CH = [
  ["ch1", "01", "The Challenge", "Cabaran Industri"],
  ["ch2", "02", "The Solution", "Penyelesaian"],
  ["ch3", "03", "The Technology", "Teknologi FishSpeak"],
  ["ch4", "04", "The Impact", "Impak"],
];
export const Chapters: React.FC = () => {
  const t = useT();
  const ch = CH.find(([k]) => t >= M[k] - 0.1 && t < M[k] + 2.75);
  if (!ch) return null;
  const [k, n, en, bm] = ch; const a = M[k], b = a + 2.6;
  const o = fadeWin(t, a, b + 0.1, 0.35, 0.45);
  const x = tween(t, [a, a + 1.2], [-30, 0]);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(3,14,26,0.72) 0%, rgba(3,14,26,0.35) 45%, rgba(3,14,26,0) 75%)" }} />
      <div style={{ position: "absolute", left: 150 + x, top: 380 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 30, letterSpacing: 4, ...gradText }}>{n}</span>
          <span style={{ width: 160 * tween(t, [a + 0.2, a + 1.1], [0, 1]), height: 2, background: FS_GRAD }} />
        </div>
        <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 300, fontSize: 92, letterSpacing: 10, color: C.white, textTransform: "uppercase", lineHeight: 1.05 }}>{en}</div>
        <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontWeight: 500, fontSize: 30, letterSpacing: 6, color: "rgba(229,245,255,0.78)", textTransform: "uppercase", opacity: tween(t, [a + 0.5, a + 1.2], [0, 1]) }}>{bm}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Name super for Encik Faisal. */
export const LowerThird: React.FC = () => {
  const t = useT(); const a = Q.name - 0.2, b = M.intro_end - 1.6;
  if (t < a || t > b) return null;
  const o = fadeWin(t, a, b, 0.4, 0.4); const w = tween(t, [a, a + 0.7], [0, 1]);
  return (
    <div style={{ position: "absolute", left: 130, bottom: 255, opacity: o, display: "flex", gap: 20 }}>
      <div style={{ width: 5, background: FS_GRAD, borderRadius: 3, transform: `scaleY(${w})`, transformOrigin: "top" }} />
      <div style={{ padding: "12px 26px 14px", background: "rgba(3,14,26,0.66)", backdropFilter: "blur(8px)", borderRadius: 6, clipPath: `inset(0 ${100 - w * 100}% 0 0)` }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 42, color: C.white, letterSpacing: 0.3 }}>Faisal Shadli Hj Arshad</div>
        <div style={{ marginTop: 4, fontFamily: FONT_BODY, fontWeight: 500, fontSize: 24, color: C.cyan, letterSpacing: 1.5, textTransform: "uppercase" }}>Group Managing Director · Pacton Technologies</div>
      </div>
    </div>
  );
};

/** Glass panel on the right for data the speaker states. */
const Panel: React.FC<{ a: number; b: number; top?: number; side?: "left" | "right"; children: React.ReactNode }> = ({ a, b, top = 130, side = "right", children }) => {
  const t = useT();
  if (t < a - 0.05 || t > b + 0.05) return null;
  const o = fadeWin(t, a, b, 0.35, 0.4); const x = tween(t, [a, a + 0.6], [40, 0]);
  return (
    <div style={{ position: "absolute", ...(side === "left" ? { left: 120 } : { right: 120 }), top, width: 560, opacity: o, transform: `translateX(${side === "left" ? -x : x}px)` }}>
      <div style={{ padding: "26px 32px 28px", background: "rgba(3,14,26,0.66)", backdropFilter: "blur(10px)", borderRadius: 10, borderTop: "2px solid", borderImage: `${FS_GRAD} 1` }}>{children}</div>
    </div>
  );
};
const Kicker: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 20, letterSpacing: 5, color: C.cyan, textTransform: "uppercase", marginBottom: 14 }}>{children}</div>
);
const Item: React.FC<{ at: number; n?: string; children: React.ReactNode }> = ({ at, n, children }) => {
  const t = useT(); const p = tween(t, [at - 0.1, at + 0.4], [0, 1]);
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginTop: 12, opacity: p, transform: `translateY(${(1 - p) * 10}px)` }}>
      {n && <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 24, ...gradText }}>{n}</span>}
      <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 34, color: C.white }}>{children}</span>
    </div>
  );
};
const Big: React.FC<{ at: number; children: React.ReactNode; size?: number }> = ({ at, children, size = 96 }) => {
  const t = useT(); const p = tween(t, [at - 0.1, at + 0.5], [0, 1]);
  return <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: -2, opacity: p, transform: `scale(${0.9 + 0.1 * p})`, transformOrigin: "left center", ...gradText }}>{children}</div>;
};
const Sub: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const t = useT(); const p = tween(t, [at, at + 0.5], [0, 1]);
  return <div style={{ marginTop: 8, fontFamily: FONT_BODY, fontWeight: 500, fontSize: 26, color: "rgba(229,245,255,0.85)", opacity: p }}>{children}</div>;
};

export const DataCards: React.FC = () => {
  const t = useT();
  const pct = tween(t, [Q.pct1 - 0.1, Q.pct1 + 0.6], [0, 1], EASE_IN_OUT);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <Panel a={Q.feed - 0.6} b={M.prob_en_end + 0.2}>
        <Kicker>3 key challenges · 3 cabaran utama</Kicker>
        <Item at={Q.feed} n="01">Feed optimization</Item>
        <Item at={Q.mortality0} n="02">Mortality rates</Item>
        <Item at={Q.automation0} n="03">Worker automation</Item>
      </Panel>
      <Panel a={Q.ph - 0.4} b={Q.dissolved + 4.5}>
        <Kicker>Water quality · Kualiti air</Kicker>
        <Item at={Q.ph}>pH level</Item>
        <Item at={Q.ammonia}>Ammonia level</Item>
        <Item at={Q.dissolved}>Dissolved oxygen</Item>
      </Panel>
      <Panel a={Q.farmhands - 0.5} b={M.sol_end + 0.2}>
        <Kicker>Design principle · Prinsip reka bentuk</Kicker>
        <Big at={Q.farmhands - 0.3} size={70}>Simple enough</Big>
        <Sub at={Q.farmhands}>to be understood by farmhands · mudah difahami pekerja farm</Sub>
        <Item at={Q.without}>No managing, calibrating or maintaining hardware</Item>
      </Panel>
      <Panel a={Q.pct17 - 0.6} b={M.born_end + 0.3} side="left">
        <Kicker>Mortality rate · Kadar kematian</Kicker>
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 104, color: `rgba(255,255,255,${1 - 0.55 * pct})`, textDecoration: pct > 0.5 ? "line-through" : "none", textDecorationThickness: 5, textDecorationColor: "rgba(255,90,110,0.9)" }}>17%</span>
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 300, fontSize: 70, color: C.white, opacity: pct }}>→</span>
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 132, opacity: pct, ...gradText }}>1%</span>
        </div>
        <Sub at={Q.realtime - 0.4}>Automation + real-time monitoring · Automasi + pemantauan masa nyata</Sub>
      </Panel>
      <Panel a={Q.iot - 0.3} b={Q.autofeed + 5.5}>
        <Kicker>The system · Sistem</Kicker>
        <Item at={Q.iot}>IoT sensors</Item>
        <Item at={Q.solar}>Solar-powered farm management</Item>
        <Item at={Q.autofeed}>Auto-feeding machine</Item>
      </Panel>
      <Panel a={Q.twin - 0.3} b={Q.twin + 4.6}>
        <Big at={Q.twin} size={80}>Digital twin</Big>
        <Sub at={Q.twin + 0.3}>The whole farm, on one tablet · Seluruh farm dalam satu tablet</Sub>
      </Panel>
      <Panel a={Q.patents - 0.3} b={Q.farms90 - 2.1}>
        <Big at={Q.patents}>2 patents</Big>
        <Sub at={Q.patents + 0.3}>Registered · Paten berdaftar</Sub>
        <Item at={Q.vision} n="01">Computer vision AI monitoring</Item>
        <Item at={Q.shrimp1} n="02">For shrimp farms</Item>
      </Panel>
      <Panel a={Q.farms90 + 2.9} b={Q.indonesia - 0.4}>
        <Big at={Q.farms90 + 3.2}>90–100 farms</Big>
        <Sub at={Q.farms90 + 3.5}>Replicated across Malaysia · Di seluruh Malaysia</Sub>
      </Panel>
      <Panel a={Q.nanobubble - 0.4} b={M.nano_end + 0.2}>
        <Kicker>Built in-house · Dibangunkan sendiri</Kicker>
        <Item at={Q.nanobubble}>Nanobubble system</Item>
        <Item at={Q.insitu}>In-situ AI water-quality system</Item>
      </Panel>
    </AbsoluteFill>
  );
};

/** "100+ farms" — the closing number, then the logo outro. */
export const Closing: React.FC = () => {
  const t = useT(); const a = Q.farms100 - 0.1, b = M.outro + 4.2;
  if (t < a || t > b + 0.1) return null;
  const o = fadeWin(t, a, b, 0.5, 0.8); const sp = tween(t, [a, b], [6, 14]);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: o }}>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 190, letterSpacing: -4, lineHeight: 1, ...gradText, filter: "drop-shadow(0 8px 30px rgba(0,0,0,0.5))", transform: `scale(${tween(t, [a, a + 0.8], [0.9, 1], EASE_IN_OUT)})` }}>100+</div>
      <div style={{ marginTop: 6, fontFamily: FONT_DISPLAY, fontWeight: 200, fontSize: 70, letterSpacing: sp, color: C.white, textTransform: "uppercase", textShadow: "0 8px 40px rgba(0,0,0,0.5)" }}>Farms</div>
      <div style={{ marginTop: 14, width: 700, height: 2, background: FS_GRAD, transform: `scaleX(${tween(t, [a + 0.3, a + 1.6], [0, 1])})` }} />
      <div style={{ marginTop: 16, fontFamily: FONT_BODY, fontWeight: 500, fontSize: 28, letterSpacing: 8, color: "rgba(229,245,255,0.85)", textTransform: "uppercase", opacity: tween(t, [Q.nationwide - 0.1, Q.nationwide + 0.5], [0, 1]) }}>Malaysia · Indonesia</div>
    </AbsoluteFill>
  );
};

export const Outro: React.FC = () => {
  const t = useT(); const a = M.outro + 3.6, end = M.end;
  if (t < a) return null;
  const bg = tween(t, [a, a + 1.0], [0, 1], EASE_IN_OUT);
  const lo = fadeWin(t, a + 0.8, end, 0.8, 0.9);
  return (
    <AbsoluteFill style={{ background: `rgba(2,8,16,${bg})` }}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: lo }}>
        <Img src={staticFile("logo_fishspeak_a.png")} style={{ height: 270, transform: `scale(${tween(t, [a + 0.8, end], [0.96, 1.02])})` }} />
        <div style={{ marginTop: 22, fontFamily: FONT_DISPLAY, fontWeight: 300, fontSize: 30, letterSpacing: 10, color: C.white, textTransform: "uppercase" }}>Smart Aquaculture, Sustainable Future</div>
        <div style={{ marginTop: 46, fontFamily: FONT_BODY, fontWeight: 500, fontSize: 18, letterSpacing: 6, color: "rgba(229,245,255,0.6)", textTransform: "uppercase" }}>Powered by</div>
        <Img src={staticFile("logo_pacton_a.png")} style={{ marginTop: 14, height: 66 }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Fade from black at the very start. */
export const FadeIn: React.FC = () => {
  const t = useT();
  const o = 1 - tween(t, [0, 1.6], [0, 1], EASE_IN_OUT);
  return o > 0 ? <AbsoluteFill style={{ background: "#000", opacity: o }} /> : null;
};

/** Team-with-farmers "photo spam": eleven same-size 4:3 prints slam onto a pile one after another (flash, overshoot, shake), then the pile lifts away. */
const SPAM: [number, number, number][] = [
  [560, 430, -9], [1360, 450, 8], [960, 520, -4], [470, 610, 6], [1470, 620, -7], [780, 390, 11],
  [1180, 580, -10], [640, 580, -3], [1300, 395, 5], [960, 420, 9], [960, 560, -2],
];
export const SPAM_STEP = 0.34;
export const TeamWall: React.FC = () => {
  const t = useT(); const a = Q.farms90 - 2.0, b = a + 5.0;
  if (t < a - 0.05 || t > b + 0.05) return null;
  const bg = fadeWin(t, a, b, 0.35, 0.45);
  const CW = 600, CH = 450, BD = 10, OW = CW + 2 * BD, OH = CH + 2 * BD;
  const land = SPAM.map((_, i) => a + 0.1 + i * SPAM_STEP);
  const last = land.filter((x) => x <= t).pop();
  const k = last === undefined ? 1 : Math.min(1, (t - last) / 0.14);
  const shake = (1 - k) * 7;
  const out = tween(t, [b - 0.5, b], [0, 1], EASE_IN_OUT);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: bg, background: "radial-gradient(ellipse 80% 70% at 50% 48%, rgba(3,14,26,0.5) 0%, rgba(3,14,26,0.8) 100%)", backdropFilter: "blur(8px)" }} />
      <div style={{ position: "absolute", top: 80, left: 0, right: 0, textAlign: "center", opacity: bg * (1 - out), zIndex: 50 }}>
        <div style={{ display: "inline-block", padding: "8px 22px", background: "rgba(3,14,26,0.7)", borderRadius: 6, fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 28, letterSpacing: 8, color: C.white, textTransform: "uppercase" }}>
          On the ground with our farmers
          <span style={{ fontFamily: FONT_BODY, fontWeight: 500, fontSize: 21, letterSpacing: 4, color: C.cyan, marginLeft: 20 }}>· Bersama farmer</span>
        </div>
      </div>
      <AbsoluteFill style={{ transform: `translate(${shake * Math.sin(t * 90)}px, ${shake * Math.cos(t * 77)}px) scale(${1 - 0.08 * out})`, opacity: 1 - out }}>
        {SPAM.map(([cx, cy, r], i) => {
          const ti = land[i];
          if (t < ti - 0.12) return null;
          const p = tween(t, [ti - 0.12, ti + 0.1], [0, 1], (n) => n * n);
          const settle = tween(t, [ti + 0.1, ti + 0.35], [0, 1]);
          const sc = 1.7 - 0.7 * p - 0.04 * Math.sin(settle * Math.PI);
          const rot = r + (1 - p) * (i % 2 ? 14 : -14);
          const flash = tween(t, [ti + 0.05, ti + 0.3], [0.85, 0]) * (t >= ti + 0.05 ? 1 : 0);
          const after = land.filter((x) => x <= t && x > ti).length;
          return (
            <div key={i} style={{
              position: "absolute", left: cx - OW / 2, top: cy - OH / 2, width: OW, height: OH, padding: BD, background: "#F6F8FA", borderRadius: 4,
              boxShadow: `0 ${18 + 30 * (1 - p)}px ${40 + 40 * (1 - p)}px rgba(0,0,0,0.6)`, opacity: Math.min(1, p * 2),
              transform: `rotate(${rot}deg) scale(${sc})`, filter: `brightness(${Math.max(0.6, 1 - 0.06 * after)})`,
            }}>
              <div style={{ width: CW, height: CH, overflow: "hidden", borderRadius: 2, position: "relative" }}>
                <Img src={staticFile(`team/p${i + 1}.jpg`)} style={{ width: CW, height: CH, objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: flash }} />
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Minimal dot-matrix map: Malaysia + Indonesia sweep in, an arc flies from Malaysia to Aceh, the pin drops and the Aceh numbers count up. */
export const MapAceh: React.FC = () => {
  const t = useT(); const a = Q.indonesia - 0.5, b = M.impact_end + 0.2, tA = Q.indonesia + 1.0;
  if (t < a - 0.05 || t > b + 0.05) return null;
  const o = fadeWin(t, a, b, 0.5, 0.45);
  const X0 = 380, Y0 = 190;
  const [ax, ay] = ACEH, [mx, my] = MALAYSIA;
  const lit = tween(t, [tA, tA + 0.6], [0, 1]);
  const arc = tween(t, [tA - 0.9, tA], [0, 1], EASE_IN_OUT);
  const cx = (ax + mx) / 2, cy = Math.min(ay, my) - 120;
  const L = 260; // approx arc length for the dash draw
  const drop = tween(t, [tA, tA + 0.45], [0, 1]);
  const ring = ((t - tA) % 1.4) / 1.4;
  const n20 = Math.round(20 * tween(t, [Q.farms20 - 0.2, Q.farms20 + 0.7], [0, 1], EASE_IN_OUT));
  const n420 = Math.round(420 * tween(t, [Q.ponds - 0.2, Q.ponds + 0.8], [0, 1], EASE_IN_OUT));
  const card = tween(t, [tA + 0.2, tA + 0.8], [0, 1]);
  const lead = tween(t, [tA + 0.1, tA + 0.6], [0, 1]);
  const colour = (c: number) => c === 3 ? `rgba(25,227,227,${0.55 + 0.45 * lit})` : c === 1 ? "rgba(25,227,227,0.5)" : c === 2 ? "rgba(229,245,255,0.55)" : "rgba(229,245,255,0.14)";
  const label: React.CSSProperties = { position: "absolute", fontFamily: FONT_BODY, fontWeight: 600, fontSize: 18, letterSpacing: 7, textTransform: "uppercase", transform: "translate(-50%, -50%)" };
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ background: "rgba(3,14,26,0.84)", backdropFilter: "blur(10px)" }} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="fsg" x1="0" x2="1"><stop offset="0" stopColor="#19E3E3" /><stop offset="0.5" stopColor="#2C7BFF" /><stop offset="1" stopColor="#D25CF2" /></linearGradient>
          <filter id="glow"><feGaussianBlur stdDeviation="4" result="g" /><feMerge><feMergeNode in="g" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        <g transform={`translate(${X0},${Y0})`}>
          {DOTS.map(([x, y, c], i) => {
            const d = tween(t, [a + 0.15 + (x / MAP_W) * 0.9, a + 0.5 + (x / MAP_W) * 0.9], [0, 1]);
            return <circle key={i} cx={x} cy={y} r={(c === 3 ? 3.6 + 1.6 * lit : 3.4) * d} fill={colour(c)} filter={c === 3 && lit > 0 ? "url(#glow)" : undefined} />;
          })}
          <path d={`M ${mx} ${my} Q ${cx} ${cy} ${ax} ${ay}`} fill="none" stroke="url(#fsg)" strokeWidth={3} strokeLinecap="round" strokeDasharray={`${L * arc} ${L}`} opacity={arc > 0 ? 1 : 0} />
          <circle cx={mx} cy={my} r={6 * tween(t, [tA - 1.1, tA - 0.8], [0, 1])} fill="#E5F5FF" />
          {t >= tA && <circle cx={ax} cy={ay} r={10 + 46 * ring} fill="none" stroke="#19E3E3" strokeWidth={2} opacity={(1 - ring) * 0.8} />}
          <g transform={`translate(${ax},${ay - 30 * (1 - drop)})`} opacity={drop}>
            <circle r={9} fill="#19E3E3" filter="url(#glow)" /><circle r={4} fill="#031A2A" />
          </g>
          <line x1={ax - 18} y1={ay} x2={ax - 18 - 120 * lead} y2={ay + 90 * lead} stroke="rgba(229,245,255,0.6)" strokeWidth={1.5} />
        </g>
      </svg>
      <div style={{ ...label, left: X0 + LBL_MY[0], top: Y0 + LBL_MY[1], color: "rgba(229,245,255,0.7)", opacity: tween(t, [a + 0.8, a + 1.3], [0, 1]) }}>Malaysia</div>
      <div style={{ ...label, left: X0 + LBL_ID[0], top: Y0 + LBL_ID[1], color: "rgba(25,227,227,0.8)", opacity: tween(t, [a + 1.0, a + 1.5], [0, 1]) }}>Indonesia</div>
      <div style={{ position: "absolute", left: 80, top: Y0 + ay + 100, width: 360, opacity: card, transform: `translateY(${(1 - card) * 16}px)` }}>
        <div style={{ padding: "22px 28px 24px", background: "rgba(3,14,26,0.7)", borderRadius: 10, borderTop: "2px solid", borderImage: `${FS_GRAD} 1` }}>
          <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 18, letterSpacing: 5, color: C.cyan, textTransform: "uppercase" }}>Aceh · Shrimp farms</div>
          <div style={{ marginTop: 4, fontFamily: FONT_BODY, fontWeight: 500, fontSize: 16, letterSpacing: 3, color: "rgba(229,245,255,0.7)", textTransform: "uppercase" }}>Ladang udang</div>
          <div style={{ marginTop: 12, fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 72, lineHeight: 1, ...gradText, opacity: tween(t, [Q.farms20 - 0.3, Q.farms20], [0, 1]) }}>{n20}+ <span style={{ fontSize: 40 }}>farms</span></div>
          <div style={{ marginTop: 8, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, lineHeight: 1.05, color: C.white, opacity: tween(t, [Q.ponds - 0.3, Q.ponds], [0, 1]) }}>{n420} <span style={{ fontSize: 30, fontWeight: 500 }}>ponds · kolam</span></div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
