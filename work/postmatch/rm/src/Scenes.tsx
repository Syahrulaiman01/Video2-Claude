// SANTUY BC 24th Friendly Match post-match recap (9:16). Every cue comes from timing.json.
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import { C, BODY, DISPLAY, W, H, FPS, lin, sp, EO, EI, EIO, rand } from "./brand";
import { Text3D, Reveal, LogoBadge, Panel, Tag, Kicker, Sweep, fitSize } from "./kit";
import TT from "./timing.json";

type P = { t: number };
const CX = W / 2;
const GOLD = C.gold;
const GOLD_EXTRUDE = "0.5px 1px 0 #9C6A0E, 1px 2px 0 #9C6A0E, 1.5px 3px 0 #8A5A06, 2px 4px 0 #7A4E05, 2.5px 5px 0 #6A4404, 3px 6px 0 #5A3803, 3.5px 7px 0 #4A2E02, 0 20px 40px rgba(0,0,0,0.65)";

// ---------- confirmed data (results screenshot; XD1 partner = Rani as confirmed by the club) ----------
type Match = { id: string; s: [string, string]; m: [string, string]; ss: number; ms: number };
export const MATCHES: Record<"MD" | "XD" | "WD", Match[]> = {
  MD: [
    { id: "MD1", s: ["Alep", "Bader"], m: ["Aboy", "Syf"], ss: 42, ms: 33 },
    { id: "MD2", s: ["Ammar", "Afizul"], m: ["Afif", "Hanafy"], ss: 42, ms: 27 },
    { id: "MD3", s: ["Fino", "Jemi"], m: ["Sukry", "Ridhwan"], ss: 29, ms: 42 },
    { id: "MD4", s: ["Thani", "Fizan"], m: ["Ehsan", "AC Man"], ss: 27, ms: 42 },
  ],
  XD: [
    { id: "XD1", s: ["Ipin", "Rani"], m: ["Ben", "Ms Fai"], ss: 42, ms: 32 },
    { id: "XD2", s: ["Rol", "Fatin"], m: ["Shibi", "Neesa"], ss: 42, ms: 33 },
  ],
  WD: [
    { id: "WD1", s: ["Ann", "Dalina"], m: ["Mira", "Sha"], ss: 22, ms: 42 },
    { id: "WD2", s: ["Mimie", "Laili"], m: ["Nunad", "Shii"], ss: 20, ms: 42 },
  ],
};
const WINNERS = [
  { img: "wc_md1", id: "MD1", cat: "Men's Doubles", names: "Bader & Alep", score: "42 – 33" },
  { img: "wc_md2", id: "MD2", cat: "Men's Doubles", names: "Ammar & Afizul", score: "42 – 27" },
  { img: "wc_xd1", id: "XD1", cat: "Mixed Doubles", names: "Ipin & Rani", score: "42 – 32" },
  { img: "wc_xd2", id: "XD2", cat: "Mixed Doubles", names: "Rol & Fatin", score: "42 – 33" },
];

// ---------- shared helpers ----------
export const Cam: React.FC<{ t: number; a: number; b: number; zoom?: number; children: React.ReactNode }> = ({ t, a, b, zoom = 0.035, children }) => {
  const s = lin(t, a, b, 1, 1 + zoom, (x) => x);
  return <AbsoluteFill style={{ transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};
export const Abs: React.FC<{ y: number; x?: number; w?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x = CX, y, w = W, children, style }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, display: "flex", flexDirection: "column", alignItems: "center", ...style }}>{children}</div>
);
export const Line: React.FC<{ t: number; at: number; x: number; y: number; w: number; h?: number; color?: string; from?: "left" | "right" }> = ({ t, at, x, y, w, h = 4, color = C.pink, from = "left" }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: color, transform: `scaleX(${lin(t, at, at + 0.6, 0, 1)})`,
    transformOrigin: from === "left" ? "0 50%" : "100% 50%", boxShadow: `0 0 18px ${color}` }} />
);
const Slab: React.FC<{ t: number; at: number; x: number; y: number; w: number; h: number; from: "left" | "right" | "top" | "bottom"; bg: string; skew?: number; o?: number }> = ({ t, at, x, y, w, h, from, bg, skew = -10, o = 1 }) => {
  const k = 1 - lin(t, at, at + 0.75, 0, 1);
  const dx = from === "left" ? -k * (x + w + 300) : from === "right" ? k * (W - x + 300) : 0;
  const dy = from === "top" ? -k * (y + h + 300) : from === "bottom" ? k * (H - y + 300) : 0;
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: bg, opacity: o, transform: `translate(${dx}px, ${dy}px) skewY(${skew}deg)` }} />;
};
const Flash: React.FC<{ t: number; at: number; s?: number }> = ({ t, at, s = 0.5 }) => {
  const o = t >= at ? lin(t, at, at + 0.25, s, 0, EO) : 0;
  return o > 0 ? <AbsoluteFill style={{ background: C.white, opacity: o, mixBlendMode: "overlay", pointerEvents: "none" }} /> : null;
};
const Glints: React.FC<{ t: number; at: number; cx: number; cy: number; n?: number; spread?: number; gold?: boolean }> = ({ t, at, cx, cy, n = 16, spread = 420, gold = true }) => {
  if (t < at) return null;
  const p = lin(t, at, at + 1.2, 0, 1, EO);
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const ang = rand(i + cx) * Math.PI * 2, d = spread * (0.45 + rand(i + 7) * 0.55);
        const col = gold && i % 3 ? GOLD : C.pinkHot;
        return <div key={i} style={{ position: "absolute", left: cx + Math.cos(ang) * d * p - 4, top: cy + Math.sin(ang) * d * p - 4, width: 8, height: 8,
          borderRadius: "50%", background: col, opacity: (1 - p) * 0.9, boxShadow: `0 0 14px ${col}` }} />;
      })}
    </>
  );
};

// full-bleed portrait footage: hard cuts with a flash, slow push-in, broadcast grade
type Clip = { src: string; at: number; len: number };
const FullClips: React.FC<{ t: number; clips: Clip[]; dim?: number }> = ({ t, clips, dim = 0.25 }) => (
  <AbsoluteFill style={{ overflow: "hidden", background: C.black }}>
    {clips.map((c, i) => {
      if (t < c.at - 0.1 || t > c.at + c.len + 0.1) return null;
      const lt = Math.max(0, t - c.at);
      const z = 1.03 + 0.07 * Math.min(1, lt / c.len);
      return (
        <Sequence key={i} from={Math.round(c.at * FPS)} durationInFrames={Math.round(c.len * FPS)} layout="none">
          <AbsoluteFill style={{ transform: `scale(${z})` }}>
            <OffthreadVideo src={staticFile(`clips/${c.src}.mp4`)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(1.08) contrast(1.05)" }} />
          </AbsoluteFill>
        </Sequence>
      );
    })}
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(16,16,20,0.85) 0%, rgba(28,10,51,0.35) 22%, rgba(0,0,0,0) 40%, rgba(0,0,0,0) 62%, rgba(28,10,51,0.55) 80%, rgba(16,16,20,0.92) 100%)` }} />
    <AbsoluteFill style={{ background: `rgba(16,16,20,${dim})`, mixBlendMode: "multiply" }} />
    <AbsoluteFill style={{ background: "linear-gradient(160deg, rgba(115,40,188,0.22), rgba(0,0,0,0) 45%, rgba(244,59,155,0.18))", mixBlendMode: "screen" }} />
    {clips.map((c, i) => <Flash key={i} t={t} at={c.at} s={i ? 0.55 : 0} />)}
  </AbsoluteFill>
);

// corner brackets around a frame
const Brackets: React.FC<{ w: number; h: number; color?: string; size?: number; th?: number; inset?: number }> = ({ w, h, color = C.white, size = 64, th = 6, inset = -20 }) => (
  <>
    {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([cx, cy], i) => (
      <div key={i} style={{ position: "absolute", left: cx ? w - size - inset : inset, top: cy ? h - size - inset : inset, width: size, height: size,
        borderLeft: cx ? undefined : `${th}px solid ${color}`, borderRight: cx ? `${th}px solid ${color}` : undefined,
        borderTop: cy ? undefined : `${th}px solid ${color}`, borderBottom: cy ? `${th}px solid ${color}` : undefined }} />
    ))}
  </>
);

// framed photo with gradient border, push-in and a light sweep
const PhotoFrame: React.FC<{ t: number; at: number; src: string; x: number; y: number; w: number; h: number; pos?: string; from?: "left" | "right" | "bottom"; zoom?: number; dur?: number; border?: string; label?: React.ReactNode }> = ({
  t, at, src, x, y, w, h, pos = "50% 50%", from = "bottom", zoom = 0.06, dur = 5, border = `linear-gradient(135deg, ${C.pink}, ${C.violet} 60%, ${C.purple})`, label,
}) => {
  const k = sp(t, at, { damping: 20, stiffness: 120 });
  const o = lin(t, at, at + 0.25, 0, 1);
  const dx = from === "left" ? (1 - k) * -1200 : from === "right" ? (1 - k) * 1200 : 0;
  const dy = from === "bottom" ? (1 - k) * 220 : 0;
  const z = 1 + lin(t, at, at + dur, 0, zoom, (q) => q);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: o, transform: `translate(${dx}px, ${dy}px) scale(${0.94 + 0.06 * k})` }}>
      <div style={{ position: "absolute", inset: -7, borderRadius: 18, background: border, boxShadow: "0 34px 80px rgba(0,0,0,0.65), 0 0 50px rgba(244,59,155,0.22)" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 12, overflow: "hidden", background: C.black }}>
        <Img src={staticFile(`img/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${z})`, transformOrigin: pos }} />
        <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 90px rgba(16,16,20,0.45)" }} />
        <Sweep t={t} at={at + 0.5} dur={1.0} strength={0.28} />
      </div>
      {label}
    </div>
  );
};

// ===================== SCENE 1: post-match opening =====================
export const S1: React.FC<P> = ({ t }) => {
  const punch = 1 + (1 - sp(t, TT.ed, { damping: 13, stiffness: 170 })) * 0.35;
  return (
    <Cam t={t} a={0} b={TT.S2} zoom={0.06}>
      <Slab t={t} at={0.0} x={-120} y={420} w={1320} h={560} from="left" bg={`linear-gradient(120deg, rgba(115,40,188,0.88), rgba(58,18,102,0.7) 60%, rgba(16,16,20,0))`} />
      <Slab t={t} at={0.08} x={-120} y={1000} w={1320} h={420} from="right" bg={`linear-gradient(240deg, rgba(244,59,155,0.55), rgba(58,18,102,0.45) 55%, rgba(16,16,20,0))`} />
      <Slab t={t} at={0.12} x={60} y={380} w={420} h={14} from="left" bg={C.pink} />
      <Slab t={t} at={0.18} x={600} y={1500} w={420} h={14} from="right" bg={C.pink} />
      <Slab t={t} at={0.22} x={840} y={170} w={10} h={560} from="top" bg={C.white} o={0.5} />
      <Slab t={t} at={0.26} x={230} y={1250} w={10} h={560} from="bottom" bg={C.violet} />
      <Abs y={250}>
        <Reveal t={t} at={TT.tamat} dur={0.4} dir="left"><Tag size={64}>Full Time</Tag></Reveal>
      </Abs>
      <Abs y={430}>
        <div style={{ transform: `scale(${punch})`, opacity: t >= TT.ed ? 1 : 0 }}>
          <Text3D size={330} spacing={0.01} color={GOLD} style={{ textShadow: GOLD_EXTRUDE }}>24TH</Text3D>
        </div>
      </Abs>
      <Glints t={t} at={TT.ed} cx={CX} cy={590} n={22} spread={560} />
      <Abs y={790}>
        <Reveal t={t} at={TT.friendly} dur={0.45}><Text3D size={150} spacing={0.02}>Friendly Match</Text3D></Reveal>
      </Abs>
      <Line t={t} at={TT.friendly + 0.2} x={CX - 260} y={960} w={520} h={6} />
      <Abs y={1020}>
        <Reveal t={t} at={TT.recap} dur={0.45}><Text3D size={130} pinkExtrude spacing={0.04}>Match Recap</Text3D></Reveal>
      </Abs>
      <Abs y={1220}>
        <Reveal t={t} at={TT.recap + 0.25} dur={0.4}><Kicker size={30} color={C.white}>Santuy BC  ·  McMinton BC</Kicker></Reveal>
      </Abs>
    </Cam>
  );
};

// ===================== SCENE 2: matchup + recap footage =====================
const StatChip: React.FC<{ t: number; at: number; n: string; label: string; from: "left" | "right" }> = ({ t, at, n, label, from }) => {
  const k = lin(t, at, at + 0.5, 0, 1);
  return (
    <div style={{ position: "relative", padding: "10px 40px 6px", transform: `translateX(${(1 - k) * (from === "left" ? -700 : 700)}px)`, opacity: Math.min(1, k * 3), display: "flex", alignItems: "center", gap: 20 }}>
      <div style={{ position: "absolute", inset: 0, transform: "skewX(-12deg)", background: "linear-gradient(110deg, rgba(58,18,102,0.95), rgba(16,16,20,0.92))", borderLeft: `8px solid ${C.pink}`, boxShadow: "0 20px 50px rgba(0,0,0,0.6)" }} />
      <div style={{ position: "relative" }}><Text3D size={140} pinkExtrude>{n}</Text3D></div>
      <div style={{ position: "relative" }}><Text3D size={74} depth={3}>{label}</Text3D></div>
    </div>
  );
};
export const S2: React.FC<P> = ({ t }) => {
  const a = TT.S2;
  if (t < TT.clips) {
    return (
      <Cam t={t} a={a} b={TT.clips} zoom={0.04}>
        <Slab t={t} at={a} x={-150} y={250} w={1380} h={560} from="left" bg={`linear-gradient(120deg, rgba(244,59,155,0.45), rgba(58,18,102,0.55) 60%, rgba(16,16,20,0))`} />
        <Slab t={t} at={a + 0.08} x={-150} y={1000} w={1380} h={560} from="right" bg={`linear-gradient(240deg, rgba(115,40,188,0.75), rgba(58,18,102,0.45) 60%, rgba(16,16,20,0))`} />
        <Abs y={170}><Reveal t={t} at={a + 0.1}><Kicker size={30} color={C.white}>The Matchup</Kicker></Reveal></Abs>
        <div style={{ position: "absolute", left: CX - 170, top: 260 }}><LogoBadge which="santuy" size={340} t={t} at={TT.santuy - 0.25} from="left" /></div>
        <Abs y={640}><Reveal t={t} at={TT.santuy} dir="left"><Text3D size={110} spacing={0.03}>Santuy BC</Text3D></Reveal></Abs>
        <div style={{ position: "absolute", left: CX - 85, top: 790, width: 170, height: 170, transform: `scale(${sp(t, TT.mcm - 0.45, { damping: 12, stiffness: 180 })})` }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `radial-gradient(circle at 35% 30%, ${C.pinkHot}, ${C.pink} 45%, #A01E66)`, boxShadow: "0 0 50px rgba(244,59,155,0.7)" }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><Text3D size={96} depth={4}>VS</Text3D></div>
        </div>
        <div style={{ position: "absolute", left: CX - 170, top: 1000 }}><LogoBadge which="mcminton" size={340} t={t} at={TT.mcm - 0.1} from="right" /></div>
        <Abs y={1380}><Reveal t={t} at={TT.mcm + 0.2} dir="right"><Text3D size={110} spacing={0.03}>McMinton BC</Text3D></Reveal></Abs>
        <Abs y={1540}>
          <Reveal t={t} at={TT.level} dir="left">
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}><Kicker size={26} color={C.mist}>Level</Kicker><Tag size={50}>High Beginner</Tag></div>
          </Reveal>
        </Abs>
      </Cam>
    );
  }
  const clips: Clip[] = [{ src: "r1", at: TT.clips, len: 1.6 }, { src: "r2", at: TT.clips + 1.6, len: 1.6 }, { src: "r3", at: TT.clips + 3.2, len: 1.65 }];
  return (
    <AbsoluteFill>
      <FullClips t={t} clips={clips} />
      {/* top bug */}
      <div style={{ position: "absolute", left: 60, top: 150, right: 60, display: "flex", alignItems: "center", gap: 16, opacity: lin(t, TT.clips + 0.1, TT.clips + 0.4, 0, 1) }}>
        <div style={{ width: 76, height: 76, flex: "none" }}><LogoBadge which="santuy" size={76} t={t} at={TT.clips} glow={0} /></div>
        <Text3D size={52} depth={3}>Santuy BC</Text3D>
        <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontStyle: "italic", fontSize: 40, color: C.pinkHot, margin: "0 4px" }}>VS</div>
        <Text3D size={52} depth={3}>McMinton BC</Text3D>
        <div style={{ width: 76, height: 76, flex: "none" }}><LogoBadge which="mcminton" size={76} t={t} at={TT.clips} glow={0} /></div>
      </div>
      <Abs y={252}><div style={{ opacity: lin(t, TT.clips + 0.2, TT.clips + 0.5, 0, 1) }}><Tag size={34} outline>High Beginner</Tag></div></Abs>
      <div style={{ position: "absolute", left: 70, top: 1300, display: "flex", flexDirection: "column", gap: 22, alignItems: "flex-start" }}>
        <StatChip t={t} at={TT.eight} n="8" label="Matches" from="left" />
        <StatChip t={t} at={TT.aksi} n="32" label="Players" from="left" />
      </div>
    </AbsoluteFill>
  );
};

// ===================== SCENE 3: full-time scoreboard =====================
export const S3: React.FC<P> = ({ t }) => {
  const a = TT.S3;
  const kL = sp(t, TT.scoreL, { damping: 11, stiffness: 190 });
  const kR = sp(t, TT.scoreR, { damping: 11, stiffness: 190 });
  const kD = sp(t, TT.draw, { damping: 13, stiffness: 150 });
  const seriPulse = t > TT.seri ? lin(t, TT.seri, TT.seri + 0.6, 1, 0) : 0;
  const Side: React.FC<{ which: "santuy" | "mcminton"; name: string; k: number; x: number; from: "left" | "right" }> = ({ which, name, k, x, from }) => (
    <div style={{ position: "absolute", left: x, top: 470, width: 400, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <LogoBadge which={which} size={250} t={t} at={a + 0.3} from={from} />
      <div style={{ height: 26 }} />
      <Text3D size={fitSize([name], 400, 66)} depth={3}>{name}</Text3D>
      <div style={{ height: 14 }} />
      <div style={{ height: 270, display: "flex", alignItems: "center", transform: `scale(${0.3 + 0.7 * k})`, opacity: Math.min(1, k * 2) }}>
        <Text3D size={300} spacing={0} style={{ fontVariantNumeric: "tabular-nums" }}>4</Text3D>
      </div>
    </div>
  );
  return (
    <Cam t={t} a={a} b={TT.S4} zoom={0.03}>
      <Abs y={150}>
        <Reveal t={t} at={a + 0.1}><Kicker size={30} color={C.white}>24th Friendly Match</Kicker></Reveal>
        <div style={{ height: 6 }} />
        <Reveal t={t} at={TT.fulltime}><Text3D size={126} spacing={0.03}>Full Time</Text3D></Reveal>
      </Abs>
      <Panel x={50} y={420} w={980} h={880} t={t} at={a + 0.05} from="bottom" skew={0} edge={C.pink} sweepAt={[TT.draw + 0.2]}>
        <div style={{ position: "absolute", left: 490 - 2, top: 120, width: 4, height: 640, background: "linear-gradient(180deg, rgba(255,255,255,0), rgba(255,255,255,0.35), rgba(255,255,255,0))" }} />
      </Panel>
      <Side which="santuy" name="Santuy BC" k={kL} x={70} from="left" />
      <Side which="mcminton" name="McMinton BC" k={kR} x={610} from="right" />
      <div style={{ position: "absolute", left: CX - 40, top: 905, width: 80, textAlign: "center", fontFamily: DISPLAY, fontWeight: 900, fontSize: 120, color: C.pinkHot, opacity: kR }}>–</div>
      <Abs y={1330}>
        <div style={{ transform: `scale(${0.4 + 0.6 * kD})`, opacity: Math.min(1, kD * 2), filter: `drop-shadow(0 0 ${30 + 30 * seriPulse}px rgba(244,59,155,0.6))` }}>
          <Text3D size={190} spacing={0.03} pinkExtrude>Match Draw</Text3D>
        </div>
      </Abs>
      <Abs y={1540}>
        <Reveal t={t} at={TT.draw + 0.45}><Kicker size={28} color={C.mist}>4 Wins Each  ·  8/8 Matches Played</Kicker></Reveal>
      </Abs>
      <Glints t={t} at={TT.draw} cx={CX} cy={1420} n={20} spread={520} gold={false} />
    </Cam>
  );
};

// ===================== SCENE 4: winning pairs intro =====================
export const S4: React.FC<P> = ({ t }) => {
  const a = TT.S4;
  const rays = lin(t, TT.pairs, TT.pairs + 0.8, 0, 1);
  return (
    <Cam t={t} a={a} b={TT.S5} zoom={0.04}>
      <div style={{ position: "absolute", left: CX - 620, top: 820 - 620, width: 1240, height: 1240, opacity: 0.4 * rays, transform: `rotate(${t * 9}deg) scale(${0.6 + 0.4 * rays})`,
        background: "repeating-conic-gradient(from 0deg, rgba(242,193,78,0.32) 0deg 5deg, rgba(0,0,0,0) 5deg 20deg)", WebkitMaskImage: "radial-gradient(closest-side, #000 25%, transparent 100%)", borderRadius: "50%" }} />
      <div style={{ position: "absolute", left: CX - 160, top: 230 }}><LogoBadge which="santuy" size={320} t={t} at={TT.tahniah - 0.1} /></div>
      <Abs y={620}><Reveal t={t} at={TT.tahniah + 0.3}><Kicker size={36} color={C.white}>Santuy BC</Kicker></Reveal></Abs>
      <Abs y={700}>
        <Reveal t={t} at={TT.pairs} dur={0.45}><Text3D size={230} spacing={0.02}>Winning</Text3D></Reveal>
        <Reveal t={t} at={TT.pairs + 0.15} dur={0.45}><Text3D size={230} spacing={0.02} color={GOLD} style={{ textShadow: GOLD_EXTRUDE, marginTop: -8 }}>Pairs</Text3D></Reveal>
      </Abs>
      <Line t={t} at={TT.pairs + 0.4} x={CX - 300} y={1170} w={600} h={6} color={GOLD} />
      <Abs y={1230}>
        <div style={{ transform: `scale(${sp(t, TT.wins, { damping: 12, stiffness: 170 })})` }}>
          <Tag size={78} bg={GOLD} color={C.black}>4 Match Wins</Tag>
        </div>
      </Abs>
      <Glints t={t} at={TT.wins} cx={CX} cy={1290} n={24} spread={600} />
    </Cam>
  );
};

// ===================== SCENE 5: winning pair showcases (cut-out overlay) =====================
const WinnerCard: React.FC<{ t: number; i: number }> = ({ t, i }) => {
  const w = WINNERS[i];
  const a = TT.S5 + i * TT.SLOT, b = a + TT.SLOT;
  const outK = lin(t, b - 0.35, b, 0, 1, EI);
  const side = i % 2 ? 1 : -1;
  const fromSide = i % 2 ? "right" : "left";
  const head = sp(t, a + 0.25, { damping: 13, stiffness: 160 });
  const pk = sp(t, a + 0.15, { damping: 19, stiffness: 110 });
  const po = lin(t, a + 0.15, a + 0.45, 0, 1);
  const drift = lin(t, a, b, 0, 1, (q) => q);
  const ring = lin(t, a + 0.3, a + 1.4, 0, 1, EO);
  return (
    <AbsoluteFill style={{ transform: `translateX(${outK * side * 1300}px)`, opacity: 1 - outK * 0.6 }}>
      {/* back layer: slabs, glow, giant outline category */}
      <Slab t={t} at={a} x={-150} y={520} w={1380} h={760} from={fromSide} bg={`linear-gradient(${i % 2 ? 240 : 120}deg, rgba(115,40,188,0.85), rgba(58,18,102,0.5) 60%, rgba(16,16,20,0))`} />
      <Slab t={t} at={a + 0.06} x={-150} y={1180} w={1380} h={240} from={i % 2 ? "left" : "right"} bg={`linear-gradient(${i % 2 ? 120 : 240}deg, rgba(244,59,155,0.55), rgba(58,18,102,0.25) 60%, rgba(16,16,20,0))`} />
      <div style={{ position: "absolute", left: CX - 470, top: 800 - 470, width: 940, height: 940, borderRadius: "50%", opacity: 0.85 * ring,
        background: "radial-gradient(closest-side, rgba(242,193,78,0.35), rgba(244,59,155,0.25) 45%, rgba(115,40,188,0.12) 70%, rgba(0,0,0,0))", transform: `scale(${0.7 + 0.3 * ring})` }} />
      <div style={{ position: "absolute", left: CX - 380, top: 800 - 380, width: 760, height: 760, borderRadius: "50%", border: `3px solid rgba(242,193,78,${0.5 * ring})`, transform: `scale(${0.8 + 0.2 * ring + 0.03 * drift})` }} />
      <div style={{ position: "absolute", left: 0, width: W, top: 620, display: "flex", justifyContent: "center", opacity: 0.16 * po,
        transform: `translateX(${side * (60 - 120 * drift)}px)` }}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontStyle: "italic", fontSize: 560, lineHeight: 0.8, color: "transparent", WebkitTextStroke: `4px ${C.white}`, whiteSpace: "nowrap" }}>{w.id}</div>
      </div>
      {/* WINNER headline sits behind the players' heads */}
      <Abs y={250}>
        <div style={{ transform: `scale(${0.5 + 0.5 * head})`, opacity: Math.min(1, head * 2) }}>
          <Text3D size={250} spacing={0.04} color={GOLD} style={{ textShadow: GOLD_EXTRUDE }}>Winner</Text3D>
        </div>
      </Abs>
      <Glints t={t} at={a + 0.25} cx={CX} cy={380} n={20} spread={560} />
      {/* players: background removed, anchored to the bottom, soft fade into the lower-third */}
      <div style={{ position: "absolute", left: CX - 520, top: 380, width: 1040, height: 1100, opacity: po,
        transform: `translateY(${(1 - pk) * 160}px) scale(${(0.92 + 0.08 * pk) * (1 + 0.035 * drift)})`, transformOrigin: "50% 100%",
        WebkitMaskImage: "linear-gradient(180deg, #000 82%, transparent 100%)" }}>
        <Img src={staticFile(`img/${w.img}.png`)} style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "50% 100%",
          filter: "drop-shadow(0 0 2px rgba(255,255,255,0.35)) drop-shadow(0 24px 40px rgba(0,0,0,0.55)) drop-shadow(0 0 40px rgba(244,59,155,0.28))" }} />
      </div>
      {/* front layer */}
      <Abs y={130}>
        <Reveal t={t} at={a + 0.1} dir={fromSide === "left" ? "left" : "right"}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Tag size={48} bg={GOLD} color={C.black}>{w.id}</Tag>
            <Text3D size={58} depth={3}>{w.cat}</Text3D>
          </div>
        </Reveal>
      </Abs>
      <Abs y={1370}>
        <Reveal t={t} at={a + 0.7} dir={fromSide === "left" ? "left" : "right"}>
          <div style={{ position: "relative", padding: "14px 54px 8px" }}>
            <div style={{ position: "absolute", inset: 0, transform: "skewX(-14deg)", background: `linear-gradient(100deg, ${C.pink}, #C42A85)`, boxShadow: "0 18px 44px rgba(0,0,0,0.6)" }} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -10, height: 8, transform: "skewX(-14deg)", background: GOLD }} />
            <div style={{ position: "relative" }}><Text3D size={fitSize([w.names], 860, 108)} spacing={0.03}>{w.names}</Text3D></div>
            <Sweep t={t} at={a + 1.2} strength={0.3} />
          </div>
        </Reveal>
      </Abs>
      <Abs y={1520}>
        <Reveal t={t} at={a + 1.0} pad={24}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <LogoBadge which="santuy" size={84} t={t} at={a + 0.95} glow={0.5} />
            <Kicker size={26} color={C.mist}>Santuy BC Won</Kicker>
            <Text3D size={62} depth={3}>{w.score}</Text3D>
          </div>
        </Reveal>
      </Abs>
    </AbsoluteFill>
  );
};
export const S5: React.FC<P> = ({ t }) => {
  const i = Math.min(3, Math.max(0, Math.floor((t - TT.S5) / TT.SLOT)));
  return (
    <Cam t={t} a={TT.S5} b={TT.S6} zoom={0.02}>
      <WinnerCard key={i} t={t} i={i} />
      <div style={{ position: "absolute", left: 0, width: W, top: 1650, display: "flex", justifyContent: "center", gap: 14 }}>
        {WINNERS.map((_, j) => <div key={j} style={{ width: j === i ? 56 : 18, height: 10, borderRadius: 5, background: j === i ? GOLD : "rgba(255,255,255,0.3)" }} />)}
      </div>
    </Cam>
  );
};

// ===================== SCENE 6: full individual match results =====================
const ResultCard: React.FC<{ t: number; at: number; m: Match; y: number; h: number }> = ({ t, at, m, y, h }) => {
  const k = lin(t, at, at + 0.55, 0, 1);
  const sWin = m.ss > m.ms;
  const sc = (n: number) => Math.round(lin(t, at + 0.35, at + 1.0, 0, n));
  const nameSize = h > 260 ? 60 : 52;
  const Names: React.FC<{ n: [string, string]; win: boolean; align: "left" | "right" }> = ({ n, win, align }) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: align === "left" ? "flex-start" : "flex-end", gap: 2 }}>
      {n.map((s, i) => (
        <div key={i} style={{ fontFamily: DISPLAY, fontWeight: win ? 900 : 700, fontStyle: "italic", fontSize: nameSize, lineHeight: 1.0, textTransform: "uppercase", letterSpacing: "0.02em",
          color: win ? C.white : "rgba(211,198,234,0.62)", whiteSpace: "nowrap", textShadow: win ? "0 3px 0 rgba(58,18,102,0.9)" : undefined }}>{s}</div>
      ))}
      {win && <div style={{ marginTop: 6, transform: `scale(${sp(t, at + 1.05, { damping: 12, stiffness: 200 })})`, transformOrigin: align === "left" ? "0 50%" : "100% 50%" }}><Tag size={24} bg={GOLD} color={C.black}>Win</Tag></div>}
    </div>
  );
  return (
    <div style={{ position: "absolute", left: 50, top: y, width: 980, height: h, transform: `translateX(${(1 - k) * 1200}px)`, opacity: Math.min(1, k * 2.5) }}>
      <div style={{ position: "absolute", inset: 0, transform: "skewX(-6deg)", borderRadius: 10, overflow: "hidden",
        background: "linear-gradient(110deg, rgba(58,18,102,0.95), rgba(28,10,51,0.95) 55%, rgba(16,16,20,0.96))", boxShadow: "0 26px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.12)" }}>
        <div style={{ position: "absolute", top: 0, bottom: 0, left: sWin ? 0 : "55%", width: "45%", background: sWin ? "linear-gradient(90deg, rgba(244,59,155,0.4), rgba(244,59,155,0))" : "linear-gradient(270deg, rgba(242,193,78,0.22), rgba(242,193,78,0))" }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: 10, background: sWin ? C.pink : C.violet }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: 10, background: sWin ? C.violet : GOLD }} />
        <Sweep t={t} at={at + 0.9} strength={0.18} />
      </div>
      {/* match id */}
      <div style={{ position: "absolute", left: 40, top: 16 }}><Kicker size={24} color={C.pinkHot}>{m.id}</Kicker></div>
      <div style={{ position: "absolute", left: 50, top: 0, bottom: 0, width: 330, display: "flex", alignItems: "center", paddingTop: 18 }}><Names n={m.s} win={sWin} align="left" /></div>
      <div style={{ position: "absolute", right: 50, top: 0, bottom: 0, width: 330, display: "flex", alignItems: "center", justifyContent: "flex-end", paddingTop: 18 }}><Names n={m.m} win={!sWin} align="right" /></div>
      <div style={{ position: "absolute", left: 340, width: 300, top: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontFamily: DISPLAY, fontWeight: 900, fontStyle: "italic", fontVariantNumeric: "tabular-nums" }}>
        <div style={{ fontSize: 100, color: sWin ? C.white : "rgba(211,198,234,0.55)", width: 120, textAlign: "right", textShadow: sWin ? "0 0 26px rgba(244,59,155,0.8), 0 4px 0 #7A1450" : undefined }}>{sc(m.ss)}</div>
        <div style={{ fontSize: 60, color: C.pinkHot }}>–</div>
        <div style={{ fontSize: 100, color: !sWin ? C.white : "rgba(211,198,234,0.55)", width: 120, textAlign: "left", textShadow: !sWin ? "0 0 26px rgba(242,193,78,0.8), 0 4px 0 #7A4E05" : undefined }}>{sc(m.ms)}</div>
      </div>
    </div>
  );
};
const Tally: React.FC<{ t: number; at: number; s: number; m: number; final?: boolean }> = ({ t, at, s, m, final }) => (
  <div style={{ position: "absolute", left: 90, top: 1560, width: 900, height: 96, opacity: lin(t, at, at + 0.35, 0, 1), transform: `translateY(${lin(t, at, at + 0.45, 60, 0)}px)` }}>
    <div style={{ position: "absolute", inset: 0, transform: "skewX(-10deg)", background: final ? `linear-gradient(100deg, ${C.pink}, #C42A85 50%, ${C.violet})` : "rgba(16,16,20,0.88)", border: final ? undefined : `3px solid ${C.violet}`, borderRadius: 6 }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
      <Kicker size={22} color={final ? C.white : C.mist}>{final ? "Final" : "Running Score"}</Kicker>
      <Text3D size={52} depth={3}>Santuy BC</Text3D>
      <Text3D size={64} depth={3} color={final ? C.white : C.pinkHot}>{`${s} – ${m}`}</Text3D>
      <Text3D size={52} depth={3}>McMinton BC</Text3D>
    </div>
  </div>
);
const Board: React.FC<{ t: number; a: number; b: number; title: string; list: Match[]; tally: [number, number]; final?: boolean }> = ({ t, a, b, title, list, tally, final }) => {
  const big = list.length <= 2;
  const h = big ? 330 : 255, gap = big ? 50 : 28;
  const y0 = big ? 560 : 430;
  const outK = lin(t, b - 0.3, b, 0, 1, EI);
  return (
    <AbsoluteFill style={{ opacity: 1 - outK, transform: `translateY(${-outK * 80}px)` }}>
      <Abs y={160}>
        <Reveal t={t} at={a}><Kicker size={28} color={C.white}>Full Match Results</Kicker></Reveal>
        <div style={{ height: 6 }} />
        <Reveal t={t} at={a + 0.1}><Text3D size={fitSize([title], 960, 124)} spacing={0.02}>{title}</Text3D></Reveal>
      </Abs>
      <div style={{ position: "absolute", left: 70, right: 70, top: y0 - 82, display: "flex", justifyContent: "space-between", alignItems: "center", opacity: lin(t, a + 0.2, a + 0.5, 0, 1) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}><LogoBadge which="santuy" size={62} t={t} at={a + 0.2} glow={0} /><Kicker size={24} color={C.white}>Santuy BC</Kicker></div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}><Kicker size={24} color={C.white}>McMinton BC</Kicker><LogoBadge which="mcminton" size={62} t={t} at={a + 0.2} glow={0} /></div>
      </div>
      {list.map((m, i) => <ResultCard key={m.id} t={t} at={a + 0.35 + i * 0.32} m={m} y={y0 + i * (h + gap)} h={h} />)}
      <Tally t={t} at={a + 0.6 + list.length * 0.32} s={tally[0]} m={tally[1]} final={final} />
    </AbsoluteFill>
  );
};
export const S6: React.FC<P> = ({ t }) => {
  const a = TT.S6;
  return (
    <Cam t={t} a={a} b={TT.S7} zoom={0.015}>
      {t < TT.MD && (
        <AbsoluteFill style={{ opacity: lin(t, TT.MD - 0.3, TT.MD, 1, 0, EI) }}>
          <Slab t={t} at={a} x={-150} y={640} w={1380} h={560} from="left" bg={`linear-gradient(120deg, rgba(115,40,188,0.85), rgba(58,18,102,0.55) 60%, rgba(16,16,20,0))`} />
          <Abs y={560}><Reveal t={t} at={a + 0.1}><Kicker size={34} color={C.white}>Santuy BC  vs  McMinton BC</Kicker></Reveal></Abs>
          <Abs y={650}>
            <Reveal t={t} at={a + 0.2}><Text3D size={200} spacing={0.02}>Full Match</Text3D></Reveal>
            <Reveal t={t} at={a + 0.35}><Text3D size={200} spacing={0.02} pinkExtrude>Results</Text3D></Reveal>
          </Abs>
          <Abs y={1110}><Reveal t={t} at={a + 0.6}><Kicker size={28} color={C.mist}>1 Set  ·  42 Points  ·  No Deuce</Kicker></Reveal></Abs>
        </AbsoluteFill>
      )}
      {t >= TT.MD && t < TT.XD && <Board t={t} a={TT.MD} b={TT.XD} title="Men's Doubles" list={MATCHES.MD} tally={[2, 2]} />}
      {t >= TT.XD && t < TT.WD && <Board t={t} a={TT.XD} b={TT.WD} title="Mixed Doubles" list={MATCHES.XD} tally={[4, 2]} />}
      {t >= TT.WD && <Board t={t} a={TT.WD} b={TT.S7 + 0.5} title="Women's Doubles" list={MATCHES.WD} tally={[4, 4]} final={t > TT.WD + 2.6} />}
    </Cam>
  );
};

// ===================== SCENE 7: highlights montage =====================
const HEADS7 = [
  { at: TT.syabas, small: "Great", big: "Performance" },
  { at: TT.games, small: "Great", big: "Games" },
  { at: TT.spirit, small: "Fighting", big: "Spirit" },
];
export const S7: React.FC<P> = ({ t }) => {
  const a = TT.S7, b = TT.S8;
  const L = (b - a) / 5;
  const clips: Clip[] = ["m1", "m2", "m3", "m4", "m5"].map((s, i) => ({ src: s, at: a + i * L, len: L + 0.05 }));
  return (
    <AbsoluteFill>
      <FullClips t={t} clips={clips} dim={0.18} />
      <div style={{ position: "absolute", left: 0, top: 170, width: W, height: 320 }}>
        {HEADS7.map((h, i) => {
          const end = i < HEADS7.length - 1 ? HEADS7[i + 1].at : b + 1;
          if (t < h.at - 0.05 || t > end + 0.05) return null;
          return (
            <div key={i} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Reveal t={t} at={h.at} dur={0.35} out={end - 0.2} outDur={0.2} dir="left" pad={14}><Text3D size={96} spacing={0.06}>{h.small}</Text3D></Reveal>
              <Reveal t={t} at={h.at + 0.06} dur={0.4} out={end - 0.18} outDur={0.2} pad={20}><Text3D size={fitSize([h.big], 960, 170)} pinkExtrude spacing={0.02}>{h.big}</Text3D></Reveal>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 60, bottom: 300, display: "flex", alignItems: "center", gap: 14, opacity: lin(t, a + 0.3, a + 0.6, 0, 1) }}>
        <div style={{ width: 8, height: 46, background: C.pink }} />
        <Kicker size={26} color={C.white}>Match Highlights</Kicker>
      </div>
    </AbsoluteFill>
  );
};

// ===================== SCENE 8: team photographs & appreciation =====================
export const S8: React.FC<P> = ({ t }) => {
  const a = TT.S8, sw = TT.both;
  if (t < sw) {
    const o = lin(t, sw - 0.35, sw, 1, 0, EI);
    return (
      <Cam t={t} a={a} b={sw} zoom={0.03}>
        <AbsoluteFill style={{ opacity: o }}>
          <Abs y={140}>
            <Reveal t={t} at={TT.thanks}><Text3D size={150} spacing={0.03}>Thank You</Text3D></Reveal>
            <Reveal t={t} at={TT.mcm2 - 0.1}><Text3D size={110} spacing={0.03} pinkExtrude>McMinton BC</Text3D></Reveal>
          </Abs>
          <PhotoFrame t={t} at={a + 0.2} src="team_santuy" x={90} y={470} w={900} h={506} from="left" dur={5} pos="50% 50%"
            label={<div style={{ position: "absolute", left: 24, bottom: -26 }}><Tag size={36}>Santuy BC</Tag></div>} />
          <PhotoFrame t={t} at={TT.mcm2 - 0.2} src="team_mcminton" x={90} y={1060} w={900} h={506} from="right" dur={5} pos="50% 50%"
            border={`linear-gradient(135deg, ${GOLD}, #E9A93A 40%, ${C.violet})`}
            label={<div style={{ position: "absolute", right: 24, bottom: -26 }}><Tag size={36} bg={GOLD} color={C.black}>McMinton BC</Tag></div>} />
        </AbsoluteFill>
      </Cam>
    );
  }
  return (
    <Cam t={t} a={sw} b={TT.S9} zoom={0.03}>
      <Slab t={t} at={sw} x={-150} y={480} w={1380} h={760} from="right" bg={`linear-gradient(240deg, rgba(115,40,188,0.8), rgba(58,18,102,0.5) 60%, rgba(16,16,20,0))`} />
      <Abs y={150}>
        <Reveal t={t} at={sw + 0.05}><Kicker size={34} color={C.white}>Respect To</Kicker></Reveal>
        <div style={{ height: 6 }} />
        <Reveal t={t} at={sw + 0.15}><Text3D size={150} spacing={0.03}>Both Teams</Text3D></Reveal>
      </Abs>
      <PhotoFrame t={t} at={sw + 0.1} src="team_both" x={40} y={520} w={1000} h={563} from="bottom" zoom={0.1} dur={5} pos="50% 75%"
        label={<Brackets w={1000} h={563} />} />
      <Abs y={1170}>
        <Reveal t={t} at={sw + 1.0} dir="left"><Tag size={64}>Great Sportsmanship</Tag></Reveal>
      </Abs>
      <div style={{ position: "absolute", left: CX - 260, top: 1320, display: "flex", alignItems: "center", gap: 40 }}>
        <LogoBadge which="santuy" size={190} t={t} at={sw + 1.4} from="left" />
        <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontStyle: "italic", fontSize: 70, color: C.pinkHot, opacity: lin(t, sw + 1.6, sw + 1.9, 0, 1) }}>&amp;</div>
        <LogoBadge which="mcminton" size={190} t={t} at={sw + 1.5} from="right" />
      </div>
    </Cam>
  );
};

// ===================== SCENE 9: closing =====================
export const S9: React.FC<P> = ({ t }) => {
  const a = TT.S9;
  return (
    <AbsoluteFill>
      <FullClips t={t} clips={[{ src: "c1", at: a, len: TT.S10 - a + 0.2 }]} dim={0.22} />
      <Abs y={170}>
        <Reveal t={t} at={TT.jumpa} dir="left"><Kicker size={40} color={C.white}>See You At The Next</Kicker></Reveal>
        <div style={{ height: 10 }} />
        <Reveal t={t} at={TT.next}><Text3D size={170} spacing={0.03}>Santuy</Text3D></Reveal>
        <Reveal t={t} at={TT.fm}><Text3D size={130} spacing={0.02} pinkExtrude>Friendly Match</Text3D></Reveal>
      </Abs>
    </AbsoluteFill>
  );
};

// ===================== SCENE 10: signature outro =====================
export const S10: React.FC<P> = ({ t }) => {
  const a = TT.S10;
  return (
    <Cam t={t} a={a} b={TT.END} zoom={0.03}>
      <AbsoluteFill style={{ background: C.black }} />
      <AbsoluteFill style={{ background: "radial-gradient(70% 45% at 50% 38%, rgba(115,40,188,0.5), rgba(28,10,51,0.25) 50%, rgba(0,0,0,0) 75%)", opacity: lin(t, a, a + 0.8, 0, 1) }} />
      <AbsoluteFill style={{ background: "linear-gradient(170deg, rgba(0,0,0,0) 60%, rgba(244,59,155,0.25) 100%)", opacity: lin(t, a, a + 1, 0, 1) }} />
      {[0, 0.25, 0.5].map((d, i) => {
        const k = lin(t, TT.outroLogo + d, TT.outroLogo + d + 1.6, 0, 1, EO);
        return <div key={i} style={{ position: "absolute", left: CX - 220, top: 760 - 220, width: 440, height: 440, borderRadius: "50%",
          border: `2px solid ${i % 2 ? C.violet : C.pink}`, transform: `scale(${1 + k * 1.4})`, opacity: (1 - k) * 0.7 * (t > TT.outroLogo + d ? 1 : 0) }} />;
      })}
      <div style={{ position: "absolute", left: CX - 210, top: 760 - 210 }}><LogoBadge which="santuy" size={420} t={t} at={TT.outroLogo} sweepAt={[TT.END - 1.2]} /></div>
      <Abs y={1050}>
        <Reveal t={t} at={TT.outroText}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Text3D size={128} spacing={0.04}>Santuy</Text3D>
            <Text3D size={86} spacing={0.04} style={{ marginTop: 4 }}>Badminton Club</Text3D>
          </div>
        </Reveal>
      </Abs>
      <Line t={t} at={TT.outroText + 0.35} x={CX - 340} y={1318} w={150} h={3} from="right" />
      <Line t={t} at={TT.outroText + 0.35} x={CX + 190} y={1318} w={150} h={3} />
      <Abs y={1292}>
        <Reveal t={t} at={TT.outroText + 0.4}>
          <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 44, letterSpacing: "0.1em", color: C.pinkHot }}>santuybc.com</div>
        </Reveal>
      </Abs>
    </Cam>
  );
};

export { EI, EIO };
