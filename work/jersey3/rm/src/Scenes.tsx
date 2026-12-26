// SANTUY BC jersey batch 4 promo (9:16). Every cue comes from timing.json (voice-over word times).
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import { C, BODY, DISPLAY, W, H, FPS, lin, sp, EO, EI, EIO, rand } from "./brand";
import { Text3D, Reveal, LogoBadge, Tag, Kicker, Sweep, fitSize } from "./kit";
import TT from "./timing.json";

type P = { t: number };
const CX = W / 2;
const GOLD_SHADOW = "1px 2px 0 #9C6A0E, 2px 4px 0 #8A5A06, 3px 6px 0 #7A4E05, 4px 8px 0 #6A4404, 5px 10px 0 #5A3803, 0 24px 44px rgba(0,0,0,0.6)";

export const Cam: React.FC<{ t: number; a: number; b: number; zoom?: number; children: React.ReactNode }> = ({ t, a, b, zoom = 0.035, children }) => {
  const s = lin(t, a, b, 1, 1 + zoom, (x) => x);
  return <AbsoluteFill style={{ transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};
export const Abs: React.FC<{ y: number; x?: number; w?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x = CX, y, w = W, children, style }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, display: "flex", flexDirection: "column", alignItems: "center", ...style }}>{children}</div>
);
const Slab: React.FC<{ t: number; at: number; x: number; y: number; w: number; h: number; from: "left" | "right" | "top" | "bottom"; bg: string; skew?: number; o?: number }> = ({ t, at, x, y, w, h, from, bg, skew = -10, o = 1 }) => {
  const k = 1 - lin(t, at, at + 0.75, 0, 1);
  const dx = from === "left" ? -k * (x + w + 300) : from === "right" ? k * (W - x + 300) : 0;
  const dy = from === "top" ? -k * (y + h + 300) : from === "bottom" ? k * (H - y + 300) : 0;
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: bg, opacity: o, transform: `translate(${dx}px, ${dy}px) skewY(${skew}deg)` }} />;
};
const Glow: React.FC<{ x: number; y: number; r: number; o?: number; pink?: boolean }> = ({ x, y, r, o = 1, pink }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", opacity: o,
    background: `radial-gradient(closest-side, ${pink ? "rgba(244,59,155,0.55)" : "rgba(115,40,188,0.6)"}, ${pink ? "rgba(115,40,188,0.25)" : "rgba(244,59,155,0.2)"} 60%, rgba(0,0,0,0))` }} />
);

// jersey cut-out (front / back_a / back_b / back_c), springs in with a 3D turn
const Jersey: React.FC<{ t: number; at: number; img: string; x: number; y: number; w: number; turn?: number; dim?: number; float?: boolean }> = ({ t, at, img, x, y, w, turn = -30, dim = 0, float = true }) => {
  const k = sp(t, at, { damping: 17, stiffness: 120 });
  const o = lin(t, at, at + 0.25, 0, 1);
  const bob = float ? Math.sin((t - at) * 1.6) * 8 : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y + bob, width: w, opacity: o,
      transform: `perspective(1600px) rotateY(${(1 - k) * turn}deg) translateY(${(1 - k) * 90}px) scale(${0.82 + 0.18 * k})` }}>
      <Img src={staticFile(`img/${img}.png`)} style={{ width: "100%", display: "block",
        filter: `drop-shadow(0 34px 44px rgba(0,0,0,0.7)) drop-shadow(0 0 22px rgba(244,59,155,0.3)) brightness(${1 - dim * 0.55}) saturate(${1 - dim * 0.4})` }} />
    </div>
  );
};

const PriceCard: React.FC<{ t: number; at: number; y: number; price: string; label: string; sub: string; hero?: boolean }> = ({ t, at, y, price, label, sub, hero = true }) => {
  const k = sp(t, at, { damping: 11, stiffness: 180 });
  return (
    <div style={{ position: "absolute", left: 110, top: y, width: 860, height: 220, opacity: Math.min(1, k * 2), transform: `scale(${0.55 + 0.45 * k})` }}>
      <div style={{ position: "absolute", inset: 0, transform: "skewX(-8deg)", borderRadius: 12, overflow: "hidden",
        background: hero ? `linear-gradient(110deg, ${C.pink}, #C42A85 55%, ${C.violet})` : "rgba(28,10,51,0.94)", border: hero ? "none" : `4px solid ${C.violet}`,
        boxShadow: "0 30px 70px rgba(0,0,0,0.6), 0 0 50px rgba(244,59,155,0.4)" }}>
        <Sweep t={t} at={at + 0.3} strength={0.4} />
      </div>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 36 }}>
        <Text3D size={180} spacing={0} color={C.gold} style={{ textShadow: GOLD_SHADOW }}>{price}</Text3D>
        <div>
          <Kicker size={24} color="rgba(255,255,255,0.9)">{sub}</Kicker>
          <div style={{ height: 4 }} />
          <Text3D size={62} depth={3} weight={900}>{label}</Text3D>
        </div>
      </div>
    </div>
  );
};

// ===================== SCENE 1: countdown hook =====================
export const S1: React.FC<P> = ({ t }) => {
  const k5 = sp(t, TT.four, { damping: 10, stiffness: 160 });
  const ring = lin(t, TT.four, TT.four + 0.9, 0, 1, EO);
  const shock = lin(t, TT.four, TT.four + 0.8, 0, 1, EO);
  const beat = t > TT.closed ? 1 + 0.06 * Math.max(0, Math.sin((t - TT.closed) * 9)) * lin(t, TT.closed, TT.closed + 0.8, 1, 0) : 1;
  const k4 = sp(t, TT.batch + 0.45, { damping: 10, stiffness: 200 });
  return (
    <Cam t={t} a={0} b={TT.S2} zoom={0.06}>
      <Slab t={t} at={0.0} x={-120} y={170} w={1320} h={640} from="left" bg="linear-gradient(120deg, rgba(115,40,188,0.8), rgba(58,18,102,0.6) 60%, rgba(16,16,20,0))" />
      <Slab t={t} at={0.1} x={-120} y={1180} w={1320} h={520} from="right" bg="linear-gradient(240deg, rgba(244,59,155,0.5), rgba(58,18,102,0.4) 55%, rgba(16,16,20,0))" />
      <Glow x={CX} y={520} r={520} o={ring} pink />
      {/* 5-segment countdown ring */}
      <svg width={760} height={760} style={{ position: "absolute", left: CX - 380, top: 520 - 380, transform: `rotate(-90deg) scale(${0.8 + 0.2 * ring})`, opacity: ring }}>
        {Array.from({ length: 5 }).map((_, i) => {
          const r = 340, c = 2 * Math.PI * r, seg = c / 5;
          return <circle key={i} cx={380} cy={380} r={r} fill="none" stroke={i >= 3 ? "rgba(255,255,255,0.18)" : i === 0 ? C.pink : C.gold} strokeWidth={22} strokeLinecap="round"
            strokeDasharray={`${seg - 40} ${c - seg + 40}`} strokeDashoffset={-i * seg} opacity={lin(t, TT.four + i * 0.08, TT.four + i * 0.08 + 0.3, 0, 1)} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: CX - 300, top: 520 - 300, width: 600, height: 600, borderRadius: "50%", border: `4px solid ${C.white}`,
        transform: `scale(${1 + shock * 0.9})`, opacity: (1 - shock) * 0.8 * (t > TT.four ? 1 : 0) }} />
      <Abs y={190}>
        <div style={{ transform: `scale(${(0.3 + 0.7 * k5) * beat})`, opacity: Math.min(1, k5 * 2) }}>
          <Text3D size={600} spacing={0} color={C.gold} style={{ textShadow: GOLD_SHADOW, lineHeight: 0.9 }}>3</Text3D>
        </div>
      </Abs>
      <Abs y={890}>
        <Reveal t={t} at={TT.days} dur={0.4}><Text3D size={150} spacing={0.03}>Days Left</Text3D></Reveal>
      </Abs>
      <Abs y={1100}>
        <Reveal t={t} at={TT.order} dir="left"><Tag size={56}>Order Closing Soon</Tag></Reveal>
      </Abs>
      <Abs y={1260}>
        <Reveal t={t} at={TT.jersey} dur={0.45}><Text3D size={fitSize(["Santuy Jersey"], 960, 150)} pinkExtrude spacing={0.02}>Santuy Jersey</Text3D></Reveal>
      </Abs>
      <Abs y={1470}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, opacity: lin(t, TT.batch, TT.batch + 0.2, 0, 1) }}>
          <Text3D size={110} spacing={0.04}>Batch</Text3D>
          <div style={{ transform: `scale(${0.3 + 0.7 * k4})`, opacity: Math.min(1, k4 * 2) }}>
            <Text3D size={170} spacing={0} color={C.gold} style={{ textShadow: GOLD_SHADOW }}>04</Text3D>
          </div>
        </div>
      </Abs>
    </Cam>
  );
};

// ===================== SCENE 2: THE JERSEY EVERYONE'S WEARING =====================
export const S2: React.FC<P> = ({ t }) => {
  const a = TT.S2;
  const word = (at: number, txt: string, size: number, pink?: boolean, gold?: boolean) => {
    const k = sp(t, at, { damping: 12, stiffness: 220 });
    return <div style={{ transform: `scale(${1.6 - 0.6 * k})`, opacity: Math.min(1, k * 2.5) }}>
      <Text3D size={size} spacing={0.02} pinkExtrude={pink} color={gold ? C.gold : C.white} style={gold ? { textShadow: GOLD_SHADOW } : undefined}>{txt}</Text3D></div>;
  };
  const shake = t > TT.hero && t < TT.hero + 0.3 ? Math.sin((t - TT.hero) * 90) * 10 * (1 - (t - TT.hero) / 0.3) : 0;
  return (
    <Cam t={t} a={a} b={TT.S3} zoom={0.05}>
      <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
        <Glow x={CX} y={1100} r={600} o={lin(t, TT.hero, TT.hero + 0.5, 0, 1)} pink />
        <Abs y={110}>
          {word(TT.w1, "The Jersey", 150)}
          {word(TT.w2, "Everyone's", 150, true)}
          {word(TT.w3, "Wearing", 190, false, true)}
        </Abs>
        <Jersey t={t} at={TT.hero} img="front" x={CX - 400} y={700} w={800} turn={-50} />
        <div style={{ position: "absolute", left: CX - 300, top: 1000 - 300, width: 600, height: 600, borderRadius: "50%", border: `4px solid ${C.white}`,
          transform: `scale(${1 + lin(t, TT.hero, TT.hero + 0.7, 0, 1, EO) * 1.2})`, opacity: (1 - lin(t, TT.hero, TT.hero + 0.7, 0, 1)) * 0.7 * (t > TT.hero ? 1 : 0) }} />
        <Abs y={1640}>
          <Reveal t={t} at={TT.tagline} dir="left"><Tag size={56}>Batch 04 · Final Days</Tag></Reveal>
        </Abs>
      </AbsoluteFill>
    </Cam>
  );
};

// ===================== SCENE 3: LOOK GOOD. PLAY BETTER. (footage on the beat) =====================
const CUTS3 = ["m5", "m3", "r1", "m1"];
export const S3: React.FC<P> = ({ t }) => {
  const a = TT.S3, b = TT.S4;
  const len = (b - a) / CUTS3.length;
  const big = (at: number, top: string, bottom: string, gold?: boolean) => {
    const k = sp(t, at, { damping: 12, stiffness: 200 });
    return <div style={{ transform: `scale(${0.5 + 0.5 * k})`, opacity: Math.min(1, k * 2), display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Text3D size={190} spacing={0.02}>{top}</Text3D>
      <Text3D size={190} spacing={0.02} color={gold ? C.gold : C.white} pinkExtrude={!gold} style={gold ? { textShadow: GOLD_SHADOW } : undefined}>{bottom}</Text3D>
    </div>;
  };
  return (
    <AbsoluteFill>
      {CUTS3.map((c, i) => {
        const at = a + i * len;
        if (t < at - 0.05 || t > at + len + 0.05) return null;
        return (
          <Sequence key={i} from={Math.round(at * FPS)} durationInFrames={Math.round((len + 0.1) * FPS)} layout="none">
            <OffthreadVideo src={staticFile(`clips/${c}.mp4`)} muted style={{ position: "absolute", inset: 0, width: W, height: H, objectFit: "cover", transform: `scale(${1.08 + 0.06 * (t - at) / len})` }} />
          </Sequence>
        );
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,16,20,0.35) 0%, rgba(16,16,20,0) 35%, rgba(28,10,51,0.35) 60%, rgba(16,16,20,0.85) 100%)" }} />
      {CUTS3.map((_, i) => {
        const at = a + i * len; const o = t >= at ? lin(t, at, at + 0.2, i === 0 ? 0 : 0.6, 0, EO) : 0;
        return o > 0 ? <AbsoluteFill key={i} style={{ background: C.white, opacity: o }} /> : null;
      })}
      <Abs y={1260}>
        {t < TT.play - 0.05 ? big(TT.look, "Look", "Good.") : big(TT.play, "Play", "Better.", true)}
      </Abs>
      <div style={{ position: "absolute", left: 60, top: 90, display: "flex", alignItems: "center", gap: 18, opacity: lin(t, a, a + 0.3, 0, 1) }}>
        <LogoBadge which="santuy" size={88} t={t} at={a} />
        <Kicker size={26} color={C.white}>Santuy Jersey · On Court</Kicker>
      </div>
    </AbsoluteFill>
  );
};

// ===================== SCENE 4: with name, design A & B, RM35 =====================
const DesignLabel: React.FC<{ t: number; at: number; x: number; y: number; letter: string; text: string; on: boolean }> = ({ t, at, x, y, letter, text, on }) => (
  <div style={{ position: "absolute", left: x - 250, top: y, width: 500, display: "flex", flexDirection: "column", alignItems: "center", opacity: lin(t, at, at + 0.3, 0, 1) }}>
    <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
      <Kicker size={24} color={on ? C.white : C.mist}>Design</Kicker>
      <Text3D size={84} spacing={0} color={on ? C.gold : C.white} style={on ? { textShadow: GOLD_SHADOW } : undefined}>{letter}</Text3D>
    </div>
    <div style={{ marginTop: 6 }}><Tag size={34} bg={on ? C.pink : C.violet}>{text}</Tag></div>
  </div>
);
export const S4: React.FC<P> = ({ t }) => {
  const a = TT.S4;
  const onA = t >= TT.atas && t < TT.bawah, onB = t >= TT.bawah;
  const focus = (start: number, end: number) => (t >= start && t < end ? 1 : 0);
  const aDim = t >= TT.bawah ? 0.45 : 0;
  const bDim = t >= TT.atas && t < TT.bawah ? 0.45 : 0;
  return (
    <Cam t={t} a={a} b={TT.S5} zoom={0.035}>
      <Abs y={120}>
        <Reveal t={t} at={a + 0.05}><Kicker size={32} color={C.white}>Your Name. Your Jersey.</Kicker></Reveal>
        <div style={{ height: 8 }} />
        <Reveal t={t} at={TT.name}><Text3D size={140} spacing={0.02} pinkExtrude>Add Your Name</Text3D></Reveal>
      </Abs>
      <Glow x={290} y={720} r={360} o={focus(TT.atas, TT.bawah)} pink />
      <Glow x={790} y={720} r={360} o={focus(TT.bawah, 999)} pink />
      <Jersey t={t} at={a + 0.2} img="back_a" x={40} y={420} w={500} turn={-35} dim={aDim} />
      <Jersey t={t} at={a + 0.35} img="back_b" x={540} y={420} w={500} turn={35} dim={bDim} />
      <DesignLabel t={t} at={a + 0.4} x={290} y={990} letter="A" text="Name Top" on={onA} />
      <DesignLabel t={t} at={a + 0.5} x={790} y={990} letter="B" text="Name Bottom" on={onB} />
      <PriceCard t={t} at={TT.rm35} y={1300} price="RM35" sub="With" label="Name" />
    </Cam>
  );
};

// ===================== SCENE 5: without name, design C, RM30 =====================
export const S5: React.FC<P> = ({ t }) => {
  const a = TT.S5;
  return (
    <Cam t={t} a={a} b={TT.S6} zoom={0.035}>
      <Abs y={120}>
        <Reveal t={t} at={a + 0.05}><Kicker size={32} color={C.white}>No Name?</Kicker></Reveal>
        <div style={{ height: 8 }} />
        <Reveal t={t} at={TT.tanpa}><Text3D size={140} spacing={0.02}>Keep It Clean</Text3D></Reveal>
      </Abs>
      <Glow x={CX} y={780} r={480} o={lin(t, a, a + 0.5, 0, 1)} />
      <Jersey t={t} at={a + 0.1} img="back_c" x={CX - 360} y={370} w={720} turn={35} />
      <div style={{ position: "absolute", left: CX - 250, top: 1130, width: 500, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 14, opacity: lin(t, a + 0.4, a + 0.7, 0, 1) }}>
        <Kicker size={24} color={C.white}>Design</Kicker>
        <Text3D size={84} spacing={0} color={C.gold} style={{ textShadow: GOLD_SHADOW }}>C</Text3D>
      </div>
      <PriceCard t={t} at={TT.rm30} y={1300} price="RM30" sub="Without" label="Name" hero={false} />
    </Cam>
  );
};

// ===================== SCENE 6: wear it to social, RM2 off =====================
export const S6: React.FC<P> = ({ t }) => {
  const a = TT.S6;
  const k2 = sp(t, TT.rm2, { damping: 10, stiffness: 190 });
  const rays = lin(t, TT.rm2, TT.rm2 + 0.6, 0, 1, EO);
  return (
    <AbsoluteFill>
      <Sequence from={Math.round(a * FPS)} layout="none">
        <OffthreadVideo src={staticFile("clips/r2.mp4")} muted style={{ position: "absolute", inset: 0, width: W, height: H, objectFit: "cover", transform: `scale(${1.05 + 0.06 * lin(t, a, TT.S7, 0, 1)})` }} />
      </Sequence>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(16,16,20,0.82) 0%, rgba(28,10,51,0.55) 40%, rgba(28,10,51,0.6) 65%, rgba(16,16,20,0.9) 100%)" }} />
      <Cam t={t} a={a} b={TT.S7} zoom={0.03}>
        <Abs y={130}>
          <Reveal t={t} at={TT.tahu}><Kicker size={34} color={C.white}>Bonus Perk</Kicker></Reveal>
          <div style={{ height: 10 }} />
          <Reveal t={t} at={TT.pakai} dur={0.4}><Text3D size={150} spacing={0.02}>Wear It</Text3D></Reveal>
          <Reveal t={t} at={TT.pakai + 0.25} dur={0.4}><Text3D size={150} spacing={0.02} pinkExtrude>& Save</Text3D></Reveal>
        </Abs>
        <Abs y={560}>
          <Reveal t={t} at={TT.sosial} dir="left"><Tag size={62} bg={C.white} color={C.pink}>Wear It To Social</Tag></Reveal>
        </Abs>
        <div style={{ position: "absolute", left: CX - 470, top: 1000 - 470, width: 940, height: 940, opacity: 0.55 * rays, transform: `rotate(${t * 14}deg) scale(${0.6 + 0.4 * rays})`,
          background: "repeating-conic-gradient(from 0deg, rgba(242,193,78,0.35) 0deg 6deg, rgba(0,0,0,0) 6deg 22deg)", WebkitMaskImage: "radial-gradient(closest-side, #000 30%, transparent 100%)", borderRadius: "50%" }} />
        <Abs y={720}>
          <Reveal t={t} at={TT.disc} dir="left"><Kicker size={36} color={C.gold}>Discount</Kicker></Reveal>
        </Abs>
        <Abs y={790}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 26, transform: `scale(${0.3 + 0.7 * k2})`, opacity: Math.min(1, k2 * 2) }}>
            <Text3D size={300} spacing={0} color={C.gold} style={{ textShadow: GOLD_SHADOW }}>RM2</Text3D>
            <Text3D size={170} spacing={0.02}>Off</Text3D>
          </div>
        </Abs>
        <Abs y={1190}>
          <Reveal t={t} at={TT.every} dir="left"><Tag size={60}>Every Session You Play</Tag></Reveal>
        </Abs>
        <Jersey t={t} at={TT.pakai + 0.1} img="front" x={CX - 190} y={1330} w={380} turn={-35} />
      </Cam>
    </AbsoluteFill>
  );
};

// ===================== SCENE 7: CTA =====================
export const S7: React.FC<P> = ({ t }) => {
  const a = TT.S7;
  const urlK = sp(t, TT.url, { damping: 13, stiffness: 160 });
  const pulse = t > TT.url + 0.6 ? 1 + 0.025 * Math.sin((t - TT.url) * 6) : 1;
  const k5 = sp(t, TT.three, { damping: 11, stiffness: 180 });
  return (
    <Cam t={t} a={a} b={TT.S8} zoom={0.04}>
      <Slab t={t} at={a} x={-150} y={430} w={1380} h={720} from="right" bg="linear-gradient(240deg, rgba(115,40,188,0.8), rgba(58,18,102,0.5) 60%, rgba(16,16,20,0))" />
      <Abs y={110}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, transform: `scale(${0.4 + 0.6 * k5})`, opacity: Math.min(1, k5 * 2) }}>
          <Text3D size={170} spacing={0} color={C.gold} style={{ textShadow: GOLD_SHADOW }}>3</Text3D>
          <Text3D size={110} spacing={0.03}>Days.</Text3D>
        </div>
        <Reveal t={t} at={TT.gone} dur={0.35}><Text3D size={96} spacing={0.02} pinkExtrude>Then It's Gone.</Text3D></Reveal>
      </Abs>
      <Jersey t={t} at={a + 0.15} img="back_a" x={60} y={520} w={380} turn={-35} dim={0.25} />
      <Jersey t={t} at={a + 0.25} img="back_c" x={640} y={520} w={380} turn={35} dim={0.25} />
      <Jersey t={t} at={a + 0.05} img="front" x={CX - 290} y={450} w={580} turn={-25} />
      <div style={{ position: "absolute", left: 0, top: 1150, width: W, display: "flex", justifyContent: "center", gap: 28, opacity: lin(t, a + 0.4, a + 0.7, 0, 1) }}>
        {[["RM35", "With Name"], ["RM30", "No Name"]].map(([p, l]) => (
          <div key={p} style={{ display: "flex", alignItems: "baseline", gap: 12, padding: "10px 26px", borderRadius: 14, background: "rgba(28,10,51,0.9)", border: `3px solid ${C.violet}` }}>
            <Text3D size={64} depth={3} spacing={0} color={C.gold}>{p}</Text3D>
            <Kicker size={22} color={C.white}>{l}</Kicker>
          </div>
        ))}
      </div>
      <Abs y={1310}>
        <Reveal t={t} at={TT.orderNow} dir="left"><Tag size={78}>Order Now</Tag></Reveal>
      </Abs>
      <div style={{ position: "absolute", left: 70, top: 1450, width: 940, height: 190, transform: `scale(${(0.5 + 0.5 * urlK) * pulse})`, opacity: Math.min(1, urlK * 2) }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 26, background: C.white, boxShadow: "0 30px 70px rgba(0,0,0,0.6), 0 0 60px rgba(244,59,155,0.55)", overflow: "hidden" }}>
          <Sweep t={t} at={TT.url + 0.4} strength={0.5} />
        </div>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: BODY, fontWeight: 800, fontSize: 104, letterSpacing: "-0.01em", color: C.black }}>
          santuybc<span style={{ color: C.pink }}>.com</span>
        </div>
      </div>
    </Cam>
  );
};

// ===================== SCENE 8: signature outro =====================
const Line: React.FC<{ t: number; at: number; x: number; y: number; w: number; h?: number; from?: "left" | "right" }> = ({ t, at, x, y, w, h = 4, from = "left" }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: C.pink, transform: `scaleX(${lin(t, at, at + 0.6, 0, 1)})`,
    transformOrigin: from === "left" ? "0 50%" : "100% 50%", boxShadow: `0 0 18px ${C.pink}` }} />
);
export const S8: React.FC<P> = ({ t }) => {
  const a = TT.S8;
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

export { EI, EIO, rand, DISPLAY };
