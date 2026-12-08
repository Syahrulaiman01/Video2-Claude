// Scenes 1-7. Every scene receives absolute time t (seconds on the VO timeline).
import React from "react";
import { AbsoluteFill, Img, staticFile, Easing } from "remotion";
import { Background, C, Center, Chip, FONT_BODY, FONT_HEAD, LogoGlow, Particles, Phone, Shot, Sparkle, Word, lin, out, pop, rand, sp } from "./brand";

const QM: React.FC<{ x: number; y: number; size: number; color?: string; o?: number; s?: number; r?: number }> = ({ x, y, size, color = C.gold, o = 1, s = 1, r = 0 }) => (
  <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, textAlign: "center", lineHeight: `${size}px`,
    fontFamily: FONT_HEAD, fontWeight: 700, fontSize: size, color, opacity: o, transform: `scale(${s}) rotate(${r}deg)`, textShadow: `0 0 24px ${color}66` }}>?</div>
);
const MiniBubble: React.FC<{ x: number; y: number; w: number; o: number; s: number; flip?: boolean; children?: React.ReactNode }> = ({ x, y, w, o, s, flip, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.7, opacity: o, transform: `scale(${s})` }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: w * 0.3, background: "rgba(255,255,255,0.94)", boxShadow: "0 16px 40px rgba(0,0,0,0.3)",
      display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_HEAD, fontWeight: 700, fontSize: w * 0.42, color: C.royal }}>{children ?? "?"}</div>
    <div style={{ position: "absolute", bottom: -w * 0.1, [flip ? "right" : "left"]: w * 0.18, width: w * 0.2, height: w * 0.2, background: "rgba(255,255,255,0.94)",
      transform: "rotate(45deg)", borderRadius: 6 }} />
  </div>
);

// ======================= S1 HOOK 0 - 5.88 =======================
export const S1: React.FC<{ t: number }> = ({ t }) => {
  const freeze: [number, number] = [4.32, 4.62];
  const push = t < 4.32 ? lin(t, 0, 4.32, 1, 1.12, Easing.out(Easing.quad)) : 1;
  const bub = sp(t, 0, { damping: 10, stiffness: 220 });
  const bubAway = lin(t, 4.2, 4.42, 0, 1, Easing.in(Easing.cubic));
  const slam = sp(t, 4.32, { damping: 8, stiffness: 320, mass: 0.6 });
  const shake = t > 4.32 && t < 4.7 ? Math.sin(t * 90) * 14 * (1 - (t - 4.32) / 0.38) : 0;
  const flash = lin(t, 4.32, 4.36, 0, 0.55) * lin(t, 4.36, 4.6, 1, 0);
  const qs = [[150, 360, 120], [930, 330, 150], [110, 1240, 100], [960, 1180, 130], [250, 1480, 80], [840, 1500, 90], [540, 230, 70], [70, 820, 70], [1010, 800, 80]];
  const tq = t > freeze[0] ? (t < freeze[1] ? freeze[0] : t - (freeze[1] - freeze[0])) : t; // brief visual freeze on TERKEDU
  return (
    <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
      <Background t={tq} />
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        {qs.map(([x, y, s], i) => {
          const p = pop(tq, 0.2 + i * 0.2, undefined, 0.2);
          return <QM key={i} x={x + Math.sin(tq * 1.3 + i) * 18} y={y + Math.cos(tq * 1.1 + i) * 22} size={s} color={i % 3 === 1 ? C.lav : C.gold} o={p.opacity} s={p.scale} r={Math.sin(tq + i) * 16} />;
        })}
        {[[110, 560, 150, 1.0], [820, 590, 160, 1.5], [760, 1290, 140, 2.2]].map(([x, y, w, at], i) => {
          const p = pop(tq, at, undefined, 0.3);
          return <MiniBubble key={i} x={x} y={y + Math.sin(tq * 1.6 + i) * 12} w={w} o={p.opacity * (1 - bubAway * 0.6)} s={p.scale} flip={i === 1} />;
        })}
        {/* big speech bubble */}
        <div style={{ position: "absolute", left: 100, top: 700, width: 880, height: 520, opacity: Math.min(1, bub * 2) * (1 - bubAway),
          transform: `scale(${(0.3 + 0.7 * bub) * (1 - bubAway * 0.35)}) translateY(${-bubAway * 380}px)` }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 120, background: "#fff", boxShadow: "0 40px 90px rgba(0,0,0,0.45), 0 0 0 8px rgba(196,154,245,0.5)" }} />
          <div style={{ position: "absolute", left: 160, bottom: -56, width: 120, height: 120, background: "#fff", transform: "rotate(45deg)", borderRadius: 18 }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <div><Word t={t} at={0.5} size={120} color={C.deep}>ANAK </Word><Word t={t} at={1.6} size={120} color={C.royal}>TANYA</Word></div>
            <div><Word t={t} at={2.1} size={120} color={C.deep}>SOALAN </Word></div>
            <div><Word t={t} at={2.4} size={120} color={C.deep} style={{ background: C.gold, borderRadius: 26, padding: "0 22px" }}>AGAMA?</Word></div>
          </div>
        </div>
      </AbsoluteFill>
      {/* TERKEDU slam */}
      <Center top={640} style={{ opacity: Math.min(1, slam * 3), transform: `scale(${2.2 - 1.2 * slam})` }}>
        <span style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 200, color: C.gold, letterSpacing: "-0.02em", textShadow: "0 18px 60px rgba(255,211,78,0.45)" }}>TERKEDU</span>
      </Center>
      <Center top={880}>
        <Word t={t} at={5.18} size={120}>NAK JAWAB?</Word>
      </Center>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};

// simple, friendly flat illustration: a parent explaining to a child
const Family: React.FC<{ t: number; think: number }> = ({ t, think }) => {
  const nod = Math.sin(t * 2.2) * 2, kid = Math.sin(t * 2.8 + 1) * 3;
  return (
    <svg width={760} height={620} viewBox="0 0 760 620" style={{ position: "absolute", left: 160, top: 900, overflow: "visible" }}>
      <ellipse cx={380} cy={600} rx={330} ry={22} fill="rgba(0,0,0,0.25)" />
      {/* parent */}
      <g transform={`rotate(${nod} 250 300)`}>
        <path d="M120 600 Q120 360 250 330 Q380 360 380 600Z" fill={C.royal} />
        <path d="M168 200 Q168 96 250 96 Q332 96 332 200 L338 330 Q250 380 162 330Z" fill="#5b2a9e" />
        <circle cx={250} cy={210} r={70} fill="#f6d2b8" />
        <path d="M180 190 Q182 120 250 118 Q318 120 320 190 Q290 150 250 150 Q210 150 180 190Z" fill="#5b2a9e" />
        <circle cx={226} cy={214} r={7} fill="#3a2440" /><circle cx={274} cy={214} r={7} fill="#3a2440" />
        <path d="M232 246 Q250 258 268 246" stroke="#3a2440" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d={`M360 420 Q430 ${400 - think * 40} 470 ${370 - think * 60}`} stroke="#5b2a9e" strokeWidth={34} strokeLinecap="round" fill="none" />
        <circle cx={472} cy={368 - think * 60} r={20} fill="#f6d2b8" />
      </g>
      {/* child */}
      <g transform={`translate(0 ${kid})`}>
        <path d="M500 600 Q500 440 590 420 Q680 440 680 600Z" fill={C.gold} />
        <circle cx={590} cy={350} r={62} fill="#f6d2b8" />
        <path d="M530 330 Q540 270 594 272 Q650 276 654 330 Q620 300 590 304 Q556 306 530 330Z" fill="#4a2a1a" />
        <circle cx={570} cy={356} r={6} fill="#3a2440" /><circle cx={612} cy={356} r={6} fill="#3a2440" />
        <ellipse cx={591} cy={388} rx={9} ry={11} fill="#3a2440" />
      </g>
    </svg>
  );
};

// ======================= S2 RELATABLE 5.88 - 14.3 =======================
export const S2: React.FC<{ t: number }> = ({ t }) => {
  const enter = sp(t, 5.88, { damping: 16, stiffness: 120 });
  const par = (k: number) => `translateY(${(1 - enter) * 300 * k + Math.sin(t * 0.8) * 8 * k}px)`;
  const simple = sp(t, 7.96, { damping: 11, stiffness: 180 });
  const breakK = lin(t, 8.96, 9.6, 0, 1, Easing.out(Easing.cubic)); // SIMPLE letters turn into question marks
  const think = lin(t, 10.3, 10.8, 0, 1) * (1 - lin(t, 12.8, 13.4, 0, 1));
  const toGold = lin(t, 13.5, 14.3, 0, 1, Easing.in(Easing.cubic)); // question marks dissolve toward the reveal
  const letters = "SIMPLE".split("");
  return (
    <AbsoluteFill>
      <Background t={t} />
      <AbsoluteFill style={{ transform: par(0.4) }}>
        {[[90, 760, 0], [930, 700, 1], [820, 1600, 2]].map(([x, y, i]) => (
          <svg key={i} width={120} height={100} viewBox="-60 -50 120 100" style={{ position: "absolute", left: x - 60, top: y - 50 + Math.sin(t + i) * 14, opacity: 0.85 * (1 - toGold),
            transform: `rotate(${Math.sin(t * 0.8 + i) * 12}deg) scale(${pop(t, 10.34 + i * 0.25).scale})` }}>
            <path d="M-50 -30 Q-25 -42 0 -28 Q25 -42 50 -30 V36 Q25 26 0 40 Q-25 26 -50 36Z" fill={i === 1 ? "#f2a1d6" : "#fff"} />
            <path d="M0 -28 V40" stroke={C.royal} strokeWidth={5} />
          </svg>
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{ transform: par(1), opacity: 1 - toGold * 0.6 }}>
        <Family t={t} think={think} />
        {/* the child's question */}
        <MiniBubble x={700} y={780} w={170} o={pop(t, 6.3).opacity * (1 - toGold)} s={pop(t, 6.3).scale} flip />
        {/* parent thinking: book / moon / star cycle */}
        <div style={{ position: "absolute", left: 330, top: 760, width: 200, height: 150, opacity: think, transform: `scale(${0.6 + 0.4 * think})` }}>
          <MiniBubble x={0} y={0} w={200} o={1} s={1}>{["📖", "🌙", "⭐"][Math.floor(Math.max(0, t - 10.4) / 0.7) % 3]}</MiniBubble>
        </div>
      </AbsoluteFill>
      {/* SIMPLE -> ? ? ? ? ? ? */}
      <Center top={330}>
        <div style={{ display: "inline-flex", gap: 6, opacity: Math.min(1, simple * 2) * out(t, 11.9, 0.3), transform: `scale(${0.5 + 0.5 * simple})` }}>
          {letters.map((ch, i) => {
            const dx = (rand(i + 20) - 0.5) * 900 * breakK, dy = (rand(i + 40) - 0.2) * 700 * breakK, rot = (rand(i + 60) - 0.5) * 120 * breakK;
            return (
              <span key={i} style={{ position: "relative", display: "inline-block", width: 125, textAlign: "center", fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 190, color: C.white,
                transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg)`, textShadow: "0 14px 40px rgba(0,0,0,0.4)" }}>
                <span style={{ opacity: 1 - breakK }}>{ch}</span>
                <span style={{ position: "absolute", left: 0, width: 125, color: i % 2 ? C.lav : C.gold, opacity: breakK }}>?</span>
              </span>
            );
          })}
        </div>
        <div style={{ height: 14, width: 560 * simple * (1 - breakK), margin: "10px auto 0", borderRadius: 7, background: C.gold }} />
      </Center>
      <Center top={360}>
        <Word t={t} at={11.98} size={120} color={C.lav} exit={13.5}>BUKAN </Word>
        <Word t={t} at={12.44} size={120} color={C.gold} exit={13.5}>SENANG</Word>
      </Center>
      {/* golden particles converge for the reveal */}
      {Array.from({ length: 40 }).map((_, i) => {
        const x0 = rand(i + 300) * 1080, y0 = rand(i + 400) * 1700 + 100, k = toGold;
        return <div key={i} style={{ position: "absolute", left: x0 + (540 - x0) * k * k, top: y0 + (620 - y0) * k * k, width: 10, height: 10, borderRadius: "50%",
          background: C.gold, boxShadow: `0 0 16px ${C.gold}`, opacity: k > 0 ? Math.min(1, k * 3) : 0 }} />;
      })}
    </AbsoluteFill>
  );
};

// ======================= S3+S4 REVEAL + SHOWCASE 14.3 - 26.2 =======================
const FEATURES = [
  { at: 19.4, key: "ASAS FARDU AIN", screen: "screen_home.jpg" },
  { at: 20.9, key: "KUIZ KAFA", screen: "screen_soalan.jpg" },
  { at: 21.96, key: "BELAJAR MENGAJI", screen: "screen_ayat.jpg" },
  { at: 23.26, key: "TANYA CIKGU AMINA", screen: "screen_chat.jpg" },
];
export const S34: React.FC<{ t: number }> = ({ t }) => {
  const burst = lin(t, 14.3, 15.0, 0, 1, Easing.out(Easing.cubic));
  const lg = sp(t, 14.7, { damping: 14, stiffness: 120 });
  const logoUp = lin(t, 16.5, 17.0, 0, 1);
  const ph = sp(t, 15.85, { damping: 15, stiffness: 110 });
  const am = sp(t, 16.05, { damping: 16, stiffness: 120 });
  const amOut = lin(t, 18.9, 19.3, 0, 1, Easing.in(Easing.cubic));
  // which screen is on the phone; flip (rotateY) at each feature change = match cut
  let idx = -1; FEATURES.forEach((f, i) => { if (t >= f.at) idx = i; });
  const screen = idx < 0 ? "screen_home.jpg" : FEATURES[idx].screen;
  let flip = 0; FEATURES.forEach((f) => { const d = t - f.at; if (d > -0.16 && d < 0.16) flip = d < 0 ? (d + 0.16) / 0.16 * 90 : (1 - d / 0.16) * -90; });
  const orbit = t < 19.4 ? lin(t, 16.6, 19.3, -22, 18) : Math.sin(t * 1.4) * 6;
  const phX = idx === 0 ? -150 : idx === 1 ? 150 : idx === 2 ? -120 : idx === 3 ? 0 : 0;
  const phXs = lin(t, (idx >= 0 ? FEATURES[idx].at : 0) - 0.15, (idx >= 0 ? FEATURES[idx].at : 0) + 0.3, 0, 1);
  const prevX = idx === 1 ? -150 : idx === 2 ? 150 : idx === 3 ? -120 : 0;
  const x = prevX + (phX - prevX) * phXs;
  const sweep = lin(t, 15.9, 16.8, 0, 1);
  return (
    <AbsoluteFill>
      <Background t={t} warm={0.4 * (1 - logoUp) + 0.2} />
      {/* golden burst where the question marks dissolved */}
      <div style={{ position: "absolute", left: 540 - 600, top: 620 - 600, width: 1200, height: 1200, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,211,78,0.55) 0%, rgba(255,211,78,0) 60%)", opacity: (1 - burst) * (t > 14.3 ? 1 : 0), transform: `scale(${0.3 + burst})` }} />
      {/* logo: glow reveal, then moves up small for the showcase */}
      <LogoGlow width={520 - 230 * logoUp} sweep={sweep}
        style={{ left: 540 - (520 - 230 * logoUp) * 0.625, top: 260 - 150 * logoUp - (1 - lg) * 40, opacity: Math.min(1, lg * 1.4) * (1 - lin(t, 16.55, 16.9, 0, 1)),
          transform: `scale(${0.6 + 0.4 * lg})` }} />
      {/* phone */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, perspective: 1600 }}>
        <div style={{ position: "absolute", left: 540 - 205 + x, top: 830 - (1 - ph) * 1100 - logoUp * 120, transform: `rotateY(${orbit + flip}deg) rotateZ(${Math.sin(t * 1.1) * 1.5}deg)`,
          transformStyle: "preserve-3d", opacity: Math.min(1, ph * 2) }}>
          <Phone screen={screen} width={380} scrollY={screen === "screen_home.jpg" && t > 19.4 ? lin(t, 19.5, 20.8, 0, 260) : 0} />
        </div>
      </div>
      {/* Cikgu Amina (model) beside the phone during the reveal */}
      <Img src={staticFile("img/amina_model.png")} style={{ maskImage: "linear-gradient(to bottom, #000 72%, transparent 98%)", WebkitMaskImage: "linear-gradient(to bottom, #000 72%, transparent 98%)", position: "absolute", left: -40, top: 1000, height: 640, opacity: Math.min(1, am * 2) * (1 - amOut),
        transform: `translateX(${(1 - am) * -400 - amOut * 400}px)`, filter: "drop-shadow(0 20px 40px rgba(10,2,30,0.5))" }} />
      {[[860, 760, 60], [930, 1120, 40], [180, 820, 46]].map(([sx, sy, s], i) => (
        <Sparkle key={i} x={sx} y={sy} size={s} rot={t * 50 + i * 40} opacity={lg * (1 - lin(t, 18.8, 19.2, 0, 1)) * (0.6 + 0.4 * Math.sin(t * 4 + i))} />
      ))}
      <Center top={210}><Word t={t} at={16.98} exit={19.25} size={104} color={C.gold}>SATU APLIKASI</Word></Center>
      {/* feature keywords, one at a time */}
      {FEATURES.map((f, i) => {
        const end = i < 3 ? FEATURES[i + 1].at - 0.12 : 26.0;
        return (
          <Center key={f.key} top={210}>
            <Word t={t} at={f.at} exit={end} size={f.key.length > 14 ? 92 : 104} color={i % 2 ? C.gold : C.white}>{f.key}</Word>
          </Center>
        );
      })}
      {/* 1 Asas Fardu Ain: floating 3D books */}
      {[[820, 760, 1.1], [160, 980, 0.9], [880, 1360, 0.8], [130, 1440, 1]].map(([bx, by, s], i) => {
        const p = pop(t, 19.45 + i * 0.12, 20.75, 0.2);
        return (
          <div key={i} style={{ position: "absolute", left: bx - 90, top: by - 60 + Math.sin(t * 2 + i) * 16, width: 180, height: 120, perspective: 500, opacity: p.opacity, transform: `scale(${p.scale * s})` }}>
            <div style={{ width: 180, height: 120, transform: `rotateX(25deg) rotateY(${-30 + Math.sin(t + i) * 20}deg)`, transformStyle: "preserve-3d" }}>
              <svg width={180} height={120} viewBox="-60 -50 120 100"><path d="M-55 -32 Q-27 -44 0 -30 Q27 -44 55 -32 V38 Q27 28 0 42 Q-27 28 -55 38Z" fill={i % 2 ? "#f2a1d6" : "#fff"} />
                <path d="M0 -30 V42" stroke={C.royal} strokeWidth={5} /><path d="M-42 -14 H-12 M-42 0 H-12 M12 -14 H42 M12 0 H42" stroke={C.lav} strokeWidth={4} strokeLinecap="round" /></svg>
            </div>
          </div>
        );
      })}
      {/* 2 Kuiz KAFA: real quiz card, ticks and stars */}
      {(() => {
        const p = pop(t, 21.0, 21.85, 0.5);
        return <Shot src="question.jpg" width={470} style={{ left: 560, top: 820, opacity: p.opacity, transform: `scale(${p.scale}) rotate(4deg)` }} />;
      })()}
      {[[600, 1500, "✓"], [760, 1560, "★"], [920, 1490, "★"]].map(([sx, sy, ch], i) => {
        const p = pop(t, 21.25 + i * 0.12, 21.85, 0.2, { damping: 8 });
        return <div key={i} style={{ position: "absolute", left: (sx as number) - 55, top: (sy as number) - 55, width: 110, height: 110, borderRadius: "50%", background: i ? C.gold : "#2fbf71",
          color: i ? C.deep : "#fff", fontSize: 70, fontWeight: 700, fontFamily: FONT_BODY, display: "flex", alignItems: "center", justifyContent: "center", opacity: p.opacity, transform: `scale(${p.scale})` }}>{ch}</div>;
      })}
      {/* 3 Belajar mengaji: microphone + gentle waveform */}
      {(() => {
        const p = pop(t, 22.05, 23.15, 0.4);
        return (
          <div style={{ position: "absolute", left: 640, top: 900, width: 360, opacity: p.opacity, transform: `scale(${p.scale})` }}>
            <div style={{ width: 170, height: 170, borderRadius: "50%", margin: "0 auto", background: `linear-gradient(140deg, ${C.lav}, ${C.royal})`,
              boxShadow: `0 0 0 ${16 + Math.sin(t * 8) * 8}px rgba(196,154,245,0.25), 0 20px 50px rgba(0,0,0,0.4)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width={80} height={100} viewBox="0 0 80 100"><rect x={22} y={4} width={36} height={60} rx={18} fill="#fff" /><path d="M10 46 Q10 78 40 78 Q70 78 70 46" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M40 78 V96" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></svg>
            </div>
            <div style={{ display: "flex", gap: 8, justifyContent: "center", alignItems: "center", height: 140, marginTop: 20 }}>
              {Array.from({ length: 16 }).map((_, i) => <div key={i} style={{ width: 12, borderRadius: 6, background: i % 3 ? C.lav : C.gold,
                height: 20 + 90 * Math.abs(Math.sin(t * 6 + i * 0.7)) * (0.4 + 0.6 * rand(i + Math.floor(t * 8))) }} />)}
            </div>
          </div>
        );
      })()}
      {/* 4 Tanya Cikgu Amina: real chat pieces float out around the real chat screen */}
      {(() => {
        const a = pop(t, 23.45, 26.0, 0.4), q = pop(t, 24.28, 26.0, 0.5), r = pop(t, 24.9, 26.0, 0.5);
        return (
          <>
            <Img src={staticFile("img/amina.png")} style={{ position: "absolute", left: 60, top: 820, width: 230, opacity: a.opacity, transform: `scale(${a.scale})`,
              borderRadius: "50%", boxShadow: "0 0 0 8px rgba(196,154,245,0.6), 0 0 60px rgba(196,154,245,0.6)" }} />
            <Shot src="chatq.jpg" width={560} radius={60} style={{ left: 480, top: 700, opacity: q.opacity, transform: `scale(${q.scale}) translateY(${Math.sin(t * 2) * 8}px)` }} />
            <Shot src="chata.jpg" width={500} style={{ left: 40, top: 1180, opacity: r.opacity, transform: `scale(${r.scale}) translateY(${Math.sin(t * 2 + 1) * 8}px)` }} />
          </>
        );
      })()}
    </AbsoluteFill>
  );
};

// ======================= S5 NOORI 26.2 - 33.0 =======================
const STAGES = ["Benih", "Tunas", "Anak Pokok", "Mekar", "Berbunga", "Bercahaya"];
export const S5: React.FC<{ t: number }> = ({ t }) => {
  const nb = sp(t, 26.85, { damping: 6, stiffness: 150, mass: 0.9 });
  const shrink = lin(t, 29.8, 30.3, 0, 1);
  const ring = sp(t, 27.0, { damping: 14 });
  const squash = 1 + Math.sin(Math.min(1, Math.max(0, t - 26.85) * 2.2) * Math.PI) * 0.12;
  return (
    <AbsoluteFill>
      <Background t={t} glow="#9a4fd8" warm={0.7} />
      <div style={{ position: "absolute", left: 540 - 380, top: 760 - 380 - shrink * 160, width: 760, height: 760, borderRadius: "50%", opacity: ring * (1 - shrink * 0.5),
        background: "radial-gradient(circle, rgba(255,211,78,0.45) 0%, rgba(255,211,78,0.08) 55%, rgba(255,211,78,0) 70%)", transform: `scale(${0.5 + 0.5 * ring - shrink * 0.35})` }} />
      <div style={{ position: "absolute", left: 540 - 290, top: 760 - 290 - shrink * 160, width: 580, height: 580, borderRadius: "50%", border: `6px solid ${C.gold}`,
        opacity: ring * 0.7, transform: `scale(${(0.6 + 0.4 * ring) * (1 - shrink * 0.42)}) rotate(${t * 20}deg)`, borderStyle: "dashed" }} />
      <Img src={staticFile("img/noori_model.png")} style={{ position: "absolute", left: 540 - 240, top: 440 - shrink * 120, width: 480,
        transform: `translateY(${(1 - nb) * 900 + Math.sin(t * 3) * 12}px) scale(${(1 - shrink * 0.45) * squash}, ${(1 - shrink * 0.45) / squash})`, transformOrigin: "50% 30%",
        filter: "drop-shadow(0 30px 60px rgba(255,211,78,0.35))" }} />
      <Center top={130}>
        <Word t={t} at={27.7} size={92}>BELAJAR SAMBIL</Word>
      </Center>
      <Center top={230}>
        <Word t={t} at={28.4} size={92} color={C.gold}>NOORI MEMBESAR!</Word>
      </Center>
      {/* official growth stages, one after another (app artwork) */}
      {STAGES.map((name, i) => {
        const at = 30.1 + i * 0.42, p = pop(t, at, undefined, 0.3, { damping: 9 });
        const col = i % 3, row = Math.floor(i / 3), cx = 210 + col * 330, cy = 1000 + row * 330;
        const active = t >= at && (i === 5 || t < 30.1 + (i + 1) * 0.42);
        return (
          <div key={name} style={{ position: "absolute", left: cx - 125, top: cy - 125, width: 250, textAlign: "center", opacity: p.opacity, transform: `scale(${p.scale * (active ? 1.1 : 1)})` }}>
            <div style={{ width: 230, height: 230, margin: "0 auto", borderRadius: "50%", boxShadow: active ? `0 0 0 7px ${C.gold}, 0 0 60px ${C.gold}` : "0 0 0 3px rgba(196,154,245,0.6)", overflow: "hidden" }}>
              <Img src={staticFile(`img/stage${i + 1}.png`)} style={{ width: 230, display: "block" }} />
            </div>
            <div style={{ marginTop: 12, fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 40, color: active ? C.gold : C.white }}>{name}</div>
          </div>
        );
      })}
      {STAGES.slice(0, 5).map((_, i) => {
        const at = 30.1 + (i + 1) * 0.42, k = lin(t, at - 0.2, at, 0, 1);
        const col = i % 3, row = Math.floor(i / 3);
        if (col === 2) return null;
        return <div key={i} style={{ position: "absolute", left: 210 + col * 330 + 120, top: 1000 + row * 330 - 4, width: 90 * k, height: 8, borderRadius: 4, background: C.gold }} />;
      })}
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2, k = lin(t, 32.2, 32.9, 0, 1, Easing.out(Easing.cubic));
        return <Sparkle key={i} x={870 + Math.cos(a) * 200 * k} y={1330 + Math.sin(a) * 200 * k} size={34} opacity={k > 0 ? 1 - k * 0.8 : 0} rot={k * 90} />;
      })}
    </AbsoluteFill>
  );
};

// ======================= S6 FAMILY (elegant) 33.0 - 39.66 =======================
const FAM = [
  { at: 35.26, label: "Al-Quran", screen: "screen_quran.jpg" },
  { at: 36.44, label: "Waktu Solat", screen: "" },
  { at: 38.04, label: "Tanya Amina", screen: "screen_chat.jpg" },
];
const SolatCard: React.FC = () => (
  <div style={{ width: 400, height: 760, borderRadius: 56, background: "linear-gradient(170deg, #3b1d6e, #1d0b3a)", border: `3px solid ${C.gold}`,
    boxShadow: "0 40px 90px rgba(0,0,0,0.55), 0 0 60px rgba(255,211,78,0.25)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30 }}>
    <svg width={220} height={220} viewBox="0 0 220 220">
      <path d="M40 200 V120 Q40 70 110 50 Q180 70 180 120 V200Z" fill="none" stroke={C.gold} strokeWidth={8} />
      <path d="M110 50 V20" stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
      <path d="M124 14 A14 14 0 1 1 104 30 A11 11 0 1 0 124 14Z" fill={C.gold} />
      <circle cx={110} cy={135} r={38} fill="none" stroke={C.lav} strokeWidth={6} />
      <path d="M110 135 V112 M110 135 L128 146" stroke={C.lav} strokeWidth={6} strokeLinecap="round" />
    </svg>
    <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 56, color: C.white }}>Waktu Solat</div>
  </div>
);
export const S6: React.FC<{ t: number }> = ({ t }) => {
  const enter = lin(t, 33.0, 33.6, 0, 1, Easing.out(Easing.cubic));
  let idx = -1; FAM.forEach((f, i) => { if (t >= f.at - 0.2) idx = i; });
  return (
    <AbsoluteFill>
      <Background t={t} glow="#5a2a9a" pattern={enter} warm={0.3} />
      <div style={{ position: "absolute", inset: 40, borderRadius: 60, border: `2px solid rgba(255,211,78,${0.45 * enter})` }} />
      <div style={{ position: "absolute", inset: 0, opacity: lin(t, 33.1, 33.5, 0, 1) * (1 - lin(t, 34.9, 35.2, 0, 1)), transform: `translateY(${(1 - sp(t, 33.1, { damping: 16 })) * 300 - 260}px)` }}>
        <Family t={t} think={lin(t, 33.6, 34.2, 0, 1)} />
        {[[260, 760], [820, 800]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} size={44} rot={t * 40} opacity={0.8} />)}
      </div>
      <Center top={140}><Word t={t} at={33.02} size={86}>MAK AYAH</Word></Center>
      <Center top={235}><Word t={t} at={33.78} size={86} color={C.gold}>PUN BOLEH</Word></Center>
      {/* 3D carousel: active feature in the centre */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, perspective: 1800 }}>
        {FAM.map((f, i) => {
          const p = sp(t, f.at - 0.2, { damping: 16, stiffness: 120 });
          const rel = i - Math.max(0, idx);
          const k = lin(t, (FAM[Math.max(0, idx)].at - 0.2), FAM[Math.max(0, idx)].at + 0.25, 0, 1);
          const prevRel = i - Math.max(0, idx - 1);
          const r = idx <= 0 ? rel : prevRel + (rel - prevRel) * k;
          const vis = t >= f.at - 0.2;
          return (
            <div key={f.label} style={{ position: "absolute", left: 540 - 205 + r * 330, top: 400 + Math.abs(r) * 60 + (1 - p) * 500, opacity: vis ? Math.min(1, p * 2) * (Math.abs(r) > 1.2 ? 0 : 1 - Math.abs(r) * 0.45) : 0,
              transform: `rotateY(${-r * 32}deg) scale(${1 - Math.abs(r) * 0.22})`, zIndex: 10 - Math.round(Math.abs(r) * 3) }}>
              {f.screen ? <Phone screen={f.screen} width={380} glow={false} style={{ position: "relative", border: `3px solid ${C.gold}` }} /> : <SolatCard />}
            </div>
          );
        })}
      </div>
      {/* feature highlight pills */}
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1330, display: "flex", justifyContent: "center", gap: 18 }}>
        {FAM.map((f, i) => {
          const p = pop(t, f.at, undefined, 0.5), on = idx === i;
          return (
            <div key={f.label} style={{ padding: "18px 26px", borderRadius: 999, fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 40, whiteSpace: "nowrap",
              color: on ? C.deep : C.white, background: on ? C.gold : "rgba(36,15,70,0.7)", border: `2px solid ${C.gold}`, opacity: p.opacity, transform: `scale(${p.scale})` }}>
              {f.label}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ======================= S7 10 MINIT 39.66 - 45.42 =======================
export const S7: React.FC<{ t: number }> = ({ t }) => {
  const c = sp(t, 39.7, { damping: 20, stiffness: 70 }); // slower, warmer
  const fill = lin(t, 41.3, 42.34, 0, 1, Easing.inOut(Easing.sin));
  const ten = sp(t, 42.34, { damping: 10, stiffness: 140 });
  const R = 300, L = 2 * Math.PI * R;
  const ch = sp(t, 43.7, { damping: 18, stiffness: 80 });
  return (
    <AbsoluteFill>
      <Background t={t} warm={0.6} />
      <div style={{ position: "absolute", left: 540 - 360, top: 780 - 360, width: 720, height: 720, opacity: c, transform: `scale(${0.7 + 0.3 * c})` }}>
        <svg width={720} height={720} viewBox="0 0 720 720">
          <circle cx={360} cy={360} r={R + 30} fill="rgba(36,15,70,0.6)" />
          <circle cx={360} cy={360} r={R} fill="none" stroke="rgba(196,154,245,0.3)" strokeWidth={30} />
          <circle cx={360} cy={360} r={R} fill="none" stroke={C.gold} strokeWidth={30} strokeLinecap="round" strokeDasharray={`${L * fill} ${L}`} transform="rotate(-90 360 360)" />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <line key={i} x1={360 + Math.cos(a) * 250} y1={360 + Math.sin(a) * 250} x2={360 + Math.cos(a) * 270} y2={360 + Math.sin(a) * 270} stroke={C.lav} strokeWidth={6} strokeLinecap="round" />;
          })}
          <line x1={360} y1={360} x2={360} y2={200} stroke={C.white} strokeWidth={10} strokeLinecap="round" opacity={1 - ten}
            transform={`rotate(${lin(t, 39.7, 42.34, 0, 360 * 1.5)} 360 360)`} />
        </svg>
        <div style={{ position: "absolute", left: 0, width: 720, top: 170, textAlign: "center", fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 300, lineHeight: 1, color: C.gold,
          opacity: Math.min(1, ten * 2), transform: `scale(${0.3 + 0.7 * ten})`, textShadow: "0 0 60px rgba(255,211,78,0.5)" }}>10</div>
        <div style={{ position: "absolute", left: 0, width: 720, top: 470, textAlign: "center", fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 64, color: C.lav, opacity: ten }}>MINIT</div>
      </div>
      <Center top={160}><Word t={t} at={39.66} exit={41.2} size={84}>TAK PERLU LAMA</Word></Center>
      <Center top={1220}><Word t={t} at={42.7} size={108} color={C.gold}>10 MINIT SEHARI</Word></Center>
      <Center top={1350}><Word t={t} at={43.96} size={70}>belajar bersama</Word></Center>
      {/* gentle company: books, stars, Cikgu Amina and Noori */}
      <Img src={staticFile("img/amina_model.png")} style={{ maskImage: "linear-gradient(to bottom, #000 72%, transparent 98%)", WebkitMaskImage: "linear-gradient(to bottom, #000 72%, transparent 98%)", position: "absolute", left: -30, top: 330, height: 420, opacity: ch, transform: `translateX(${(1 - ch) * -300}px) translateY(${Math.sin(t * 1.6) * 8}px)` }} />
      <Img src={staticFile("img/noori_model.png")} style={{ position: "absolute", left: 830, top: 420, height: 250, opacity: ch, transform: `translateX(${(1 - ch) * 300}px) translateY(${Math.sin(t * 2 + 1) * 10}px)` }} />
      {[[150, 1120, 40], [930, 1130, 50], [200, 260, 30], [880, 300, 36]].map(([x, y, s], i) => (
        <Sparkle key={i} x={x} y={y} size={s} rot={t * 25 + i * 20} opacity={c * (0.5 + 0.5 * Math.sin(t * 2 + i))} />
      ))}
    </AbsoluteFill>
  );
};
