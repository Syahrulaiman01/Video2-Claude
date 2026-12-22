// AMINA brand theme + reusable animation components
import React from "react";
import { AbsoluteFill, Img, continueRender, delayRender, interpolate, spring, staticFile, Easing } from "remotion";

export const FPS = 30;
export const C = {
  deep: "#240F46",
  royal: "#803CCB",
  lav: "#C49AF5",
  gold: "#FFD34E",
  white: "#FFFFFF",
  plum: "#4E1747",
};
export const FONT_HEAD = "Fredoka";
export const FONT_BODY = "Jakarta";

// ---------- fonts: loaded once, render waits for them ----------
let fontsDone = false;
export const useFonts = () => {
  const [handle] = React.useState(() => (fontsDone ? null : delayRender("fonts")));
  React.useEffect(() => {
    if (!handle) return;
    const faces = [
      new FontFace(FONT_HEAD, `url(${staticFile("fonts/fredoka-500.woff2")})`, { weight: "500" }),
      new FontFace(FONT_HEAD, `url(${staticFile("fonts/fredoka-600.woff2")})`, { weight: "600" }),
      new FontFace(FONT_HEAD, `url(${staticFile("fonts/fredoka-700.woff2")})`, { weight: "700" }),
      new FontFace(FONT_BODY, `url(${staticFile("fonts/jakarta-700.woff2")})`, { weight: "700" }),
      new FontFace("Cinzel", `url(${staticFile("fonts/cinzel.woff2")})`, { weight: "400 900" }),
      new FontFace(FONT_BODY, `url(${staticFile("fonts/jakarta-800.woff2")})`, { weight: "800" }),
      new FontFace(FONT_BODY, `url(${staticFile("fonts/jakarta-500.woff2")})`, { weight: "500" }),
      new FontFace("Amiri", `url(${staticFile("fonts/Amiri-Regular.ttf")})`, { weight: "400" }),
      new FontFace("Amiri", `url(${staticFile("fonts/Amiri-Bold.ttf")})`, { weight: "700" }),
      new FontFace("AmiriQuran", `url(${staticFile("fonts/AmiriQuran.ttf")})`, { weight: "400" }),
    ];
    Promise.all(faces.map((f) => f.load())).then((loaded) => {
      loaded.forEach((f) => document.fonts.add(f));
      fontsDone = true;
      continueRender(handle);
    });
  }, [handle]);
};

// ---------- time helpers (absolute seconds) ----------
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const lin = (t: number, a: number, b: number, from: number, to: number, ease: (x: number) => number = Easing.inOut(Easing.cubic)) =>
  interpolate(t, [a, b], [from, to], { ...clamp, easing: ease });
export const sp = (t: number, at: number, cfg: { damping?: number; stiffness?: number; mass?: number } = {}) =>
  t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping: 12, stiffness: 170, mass: 0.8, ...cfg } });
export const out = (t: number, at: number, d = 0.18) => lin(t, at, at + d, 1, 0, Easing.in(Easing.cubic));
// pop-in transform/opacity, optional exit
export const pop = (t: number, at: number, exitAt?: number, s0 = 0.3, cfg = {}) => {
  const k = sp(t, at, cfg);
  const o = Math.min(1, lin(t, at, at + 0.12, 0, 1)) * (exitAt !== undefined ? out(t, exitAt) : 1);
  return { opacity: o, scale: s0 + (1 - s0) * k };
};
// seeded random
export const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// ---------- background: premium purple gradient, golden light, particles, optional geometric pattern ----------
export const Background: React.FC<{ t: number; glow?: string; pattern?: number; warm?: number }> = ({ t, glow = C.royal, pattern = 0, warm = 0 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(110% 70% at 50% 40%, ${glow} 0%, #3a1a6e 38%, ${C.deep} 78%, #160828 100%)` }}>
    <AbsoluteFill style={{ background: `radial-gradient(60% 40% at 50% 30%, rgba(255,211,78,${0.12 + warm * 0.2}) 0%, rgba(255,211,78,0) 70%)` }} />
    {pattern > 0 && <GeoPattern opacity={pattern} t={t} />}
    <Particles t={t} />
  </AbsoluteFill>
);

export const Particles: React.FC<{ t: number; n?: number; freezeAt?: [number, number] }> = ({ t, n = 46, freezeAt }) => {
  let tt = t;
  if (freezeAt && t > freezeAt[0]) tt = t < freezeAt[1] ? freezeAt[0] : t - (freezeAt[1] - freezeAt[0]);
  return (
    <AbsoluteFill>
      {Array.from({ length: n }).map((_, i) => {
        const x = rand(i) * 1080, y0 = rand(i + 99) * 2000, sp_ = 18 + rand(i + 7) * 40;
        const y = ((y0 - tt * sp_) % 2000 + 2000) % 2000 - 40;
        const s = 3 + rand(i + 3) * 6, gold = rand(i + 5) > 0.45;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(tt * (0.8 + rand(i + 11) * 1.6) + i));
        return (
          <div key={i} style={{ position: "absolute", left: x + Math.sin(tt * 0.7 + i) * 14, top: y, width: s, height: s, borderRadius: "50%",
            background: gold ? C.gold : C.lav, opacity: 0.55 * tw, boxShadow: `0 0 ${s * 2.5}px ${gold ? C.gold : C.lav}` }} />
        );
      })}
    </AbsoluteFill>
  );
};

// 8-point Islamic star lattice in thin gold lines
export const GeoPattern: React.FC<{ opacity: number; t: number }> = ({ opacity, t }) => {
  const cells: React.ReactElement[] = [];
  const S = 180;
  for (let y = -1; y < 13; y++)
    for (let x = -1; x < 8; x++) {
      const cx = x * S + (y % 2 ? S / 2 : 0), cy = y * S * 0.9;
      const pts: string[] = [];
      for (let k = 0; k < 16; k++) {
        const r = k % 2 ? 34 : 62, a = (k * Math.PI) / 8 + Math.PI / 16;
        pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
      }
      cells.push(<polygon key={`${x}-${y}`} points={pts.join(" ")} fill="none" stroke={C.gold} strokeWidth={1.6} />);
    }
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", opacity: opacity * 0.16, transform: `translateY(${-t * 6}px)` }}>
      {cells}
    </svg>
  );
};

// ---------- 4-point sparkle (logo style) ----------
export const Sparkle: React.FC<{ x: number; y: number; size: number; color?: string; rot?: number; opacity?: number; scale?: number }> = ({
  x, y, size, color = C.gold, rot = 0, opacity = 1, scale = 1,
}) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100"
    style={{ position: "absolute", left: x - size / 2, top: y - size / 2, opacity, transform: `rotate(${rot}deg) scale(${scale})`, filter: `drop-shadow(0 0 10px ${color})` }}>
    <path d="M0 -50 C6 -12 12 -6 50 0 C12 6 6 12 0 50 C-6 12 -12 6 -50 0 C-12 -6 -6 -12 0 -50Z" fill={color} />
  </svg>
);

// ---------- smartphone mockup (real screenshots only) ----------
export const Phone: React.FC<{ screen: string; width: number; style?: React.CSSProperties; scrollY?: number; glow?: boolean }> = ({
  screen, width, style, scrollY = 0, glow = true,
}) => {
  const h = Math.round(width * (2447 / 1159));
  return (
    <div style={{ position: "absolute", padding: width * 0.03, borderRadius: width * 0.14, background: "#0b0818", border: "3px solid rgba(255,255,255,0.18)",
      boxShadow: `0 40px 90px rgba(0,0,0,0.55)${glow ? `, 0 0 90px rgba(196,154,245,0.45)` : ""}`, ...style }}>
      <div style={{ position: "relative", width, height: h * 0.9, overflow: "hidden", borderRadius: width * 0.11, background: "#13102a" }}>
        <Img src={staticFile(`img/${screen}`)} style={{ width, display: "block", transform: `translateY(${-scrollY}px)` }} />
        <div style={{ position: "absolute", left: "50%", top: width * 0.04, width: width * 0.26, height: width * 0.065, marginLeft: -width * 0.13, borderRadius: 20, background: "#000" }} />
      </div>
    </div>
  );
};

// ---------- kinetic word: elastic pop with optional slam ----------
export const Word: React.FC<{ t: number; at: number; exit?: number; children: React.ReactNode; size: number; color?: string; style?: React.CSSProperties; from?: "up" | "down" | "scale" }> = ({
  t, at, exit, children, size, color = C.white, style, from = "scale",
}) => {
  const k = sp(t, at, { damping: 9, stiffness: 200, mass: 0.7 });
  const o = Math.min(1, lin(t, at, at + 0.1, 0, 1)) * (exit !== undefined ? out(t, exit) : 1);
  const tr = from === "up" ? `translateY(${(1 - k) * 80}px)` : from === "down" ? `translateY(${(k - 1) * 80}px)` : `scale(${0.4 + 0.6 * k})`;
  return (
    <span style={{ display: "inline-block", fontFamily: FONT_HEAD, fontWeight: 700, fontSize: size, lineHeight: 1.02, color, opacity: o, transform: tr,
      letterSpacing: "-0.01em", whiteSpace: "pre", textShadow: "0 10px 30px rgba(20,6,40,0.45)", ...style }}>
      {children}
    </span>
  );
};

export const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", left: 0, width: 1080, top, textAlign: "center", ...style }}>{children}</div>
);

export const Shot: React.FC<{ src: string; width: number; style?: React.CSSProperties; radius?: number }> = ({ src, width, style, radius = 30 }) => (
  <div style={{ position: "absolute", width, borderRadius: radius, overflow: "hidden", boxShadow: "0 30px 70px rgba(0,0,0,0.5), 0 0 0 2px rgba(196,154,245,0.35)", ...style }}>
    <Img src={staticFile(`img/${src}`)} style={{ width, display: "block" }} />
  </div>
);

// logo on a soft white glow disc (dark logo lettering stays readable on purple)
export const LogoGlow: React.FC<{ width: number; style?: React.CSSProperties; sweep?: number }> = ({ width, style, sweep = -1 }) => (
  <div style={{ position: "absolute", width: width * 1.25, height: width * 1.25, ...style }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.97) 0%, rgba(250,244,255,0.94) 52%, rgba(196,154,245,0.25) 68%, rgba(196,154,245,0) 72%)" }} />
    <div style={{ position: "absolute", left: width * 0.125, top: width * 0.125 + width * 0.02, width, height: width * (1208 / 1400), overflow: "hidden",
      WebkitMaskImage: `url(${staticFile("img/logo.png")})`, WebkitMaskSize: "100% 100%" }}>
      <Img src={staticFile("img/logo.png")} style={{ width, display: "block" }} />
      {sweep >= 0 && sweep <= 1 && (
        <div style={{ position: "absolute", top: 0, left: -width * 0.6 + sweep * width * 1.8, width: width * 0.35, height: "100%",
          background: "linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(255,246,200,0.85) 50%, rgba(255,255,255,0) 100%)", mixBlendMode: "screen" }} />
      )}
    </div>
  </div>
);

export const Chip: React.FC<{ children: React.ReactNode; top: number; opacity?: number; scale?: number; gold?: boolean }> = ({ children, top, opacity = 1, scale = 1, gold }) => (
  <div style={{ position: "absolute", left: 0, width: 1080, top, textAlign: "center", opacity }}>
    <span style={{ display: "inline-block", padding: "14px 36px", borderRadius: 999, fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 40, letterSpacing: "0.06em",
      color: gold ? C.deep : "#f3eaff", background: gold ? C.gold : "rgba(128,60,203,0.35)", border: gold ? "none" : "2px solid rgba(196,154,245,0.6)",
      transform: `scale(${scale})` }}>
      {children}
    </span>
  </div>
);
