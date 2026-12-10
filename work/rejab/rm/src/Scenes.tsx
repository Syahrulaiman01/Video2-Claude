import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import { FONT_BODY, FONT_HEAD, FPS, lin, rand, sp } from "./brand";
import { BG, Box, ClockIcon, Coin, Crescent, E, H, Halo, Moon, Mosque, Mushaf, NumBadge, Ornament, Rays, Row, ease } from "./kit";
import TJ from "./timing.json";
import CAPS from "./captions.json";
export const T = TJ as Record<string, number>;
type P = { t: number };

// ============ synced captions (Malay narration), lower third, never over the clip ============
const CAP = CAPS as [number, number, string][][];
export const Captions: React.FC<P> = ({ t }) => {
  let i = -1;
  for (let k = 0; k < CAP.length; k++) {
    const st = CAP[k][0][0] - 0.06, en = Math.min(k + 1 < CAP.length ? CAP[k + 1][0][0] - 0.06 : 1e9, CAP[k][CAP[k].length - 1][1] + 0.8);
    if (t >= st && t < en) { i = k; break; }
  }
  if (i < 0) return null;
  const ph = CAP[i], k = sp(t, ph[0][0] - 0.06, { damping: 16, stiffness: 220 });
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1530, display: "flex", justifyContent: "center" }}>
      <div style={{ padding: "16px 30px", borderRadius: 26, background: "rgba(2,26,21,0.62)", border: "1.5px solid rgba(232,195,106,0.35)", backdropFilter: "blur(6px)",
        transform: `translateY(${(1 - k) * 24}px) scale(${0.94 + 0.06 * k})`, opacity: Math.min(1, k * 2), textAlign: "center", maxWidth: 900 }}>
        {ph.map(([a, , w], j) => {
          const on = t >= a - 0.03, cur = on && (j === ph.length - 1 || t < ph[j + 1][0] - 0.03);
          return <span key={j} style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 50, lineHeight: 1.25, color: cur ? E.gold2 : E.cream, opacity: on ? 1 : 0.45,
            display: "inline-block", margin: "0 8px", transform: `scale(${cur ? 1.06 : 1})`, textShadow: cur ? "0 0 18px rgba(232,195,106,0.6)" : "none" }}>{w}</span>;
        })}
      </div>
    </div>
  );
};

// ============ S1 RAMADAN BELUM TIBA ============
export const S1: React.FC<P> = ({ t }) => {
  const moon = lin(t, 0, 1.4, 0, 1, ease);
  const months = ["REJAB", "SYAABAN", "RAMADAN"];
  const path = lin(t, 2.9, 4.3, 0, 1, ease);
  return (
    <AbsoluteFill>
      <BG t={t} glow={0.6} />
      <Rays t={t} x={540} y={720} o={moon * 0.8} />
      <div style={{ position: "absolute", left: 540 - 150, top: 900 - 330 * moon, opacity: moon }}><Crescent s={300} /></div>
      <Row top={220}><H t={t} at={0.15} size={84}>RAMADAN BELUM TIBA</H></Row>
      <Row top={330}><H t={t} at={2.5} size={70} color={E.gold2} glow>MASA UNTUK BERSEDIA</H></Row>
      {months.map((m, i) => {
        const k = sp(t, 0.6 + i * 0.25, { damping: 14 }), lit = i === 0 ? 1 : lin(t, 2.9 + i * 0.55, 3.3 + i * 0.55, 0, 1);
        return <div key={m} style={{ position: "absolute", left: 75 + i * 320, top: 1010, width: 290, height: 220, borderRadius: 28, transform: `translateY(${(1 - k) * 120}px)`, opacity: Math.min(1, k * 2),
          background: i === 2 ? "linear-gradient(160deg,#16805f,#0a4d3c)" : "rgba(10,77,60,0.7)", border: `3px solid rgba(232,195,106,${0.35 + 0.65 * lit})`,
          boxShadow: `0 0 ${50 * lit}px rgba(232,195,106,${0.45 * lit})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
          <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 24, color: E.mint, letterSpacing: "0.15em" }}>BULAN</div>
          <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 52, color: i === 0 ? E.gold2 : E.cream }}>{m}</div>
        </div>;
      })}
      {/* progress line Rejab -> Ramadan */}
      <div style={{ position: "absolute", left: 220, top: 1268, width: 640 * path, height: 6, borderRadius: 3, background: `linear-gradient(90deg, ${E.gold}, ${E.gold2})`, boxShadow: `0 0 18px ${E.gold}` }} />
      <div style={{ position: "absolute", left: 220 - 13 + 640 * path, top: 1258, width: 26, height: 26, borderRadius: 13, background: E.gold2, boxShadow: `0 0 24px ${E.gold2}`, opacity: lin(t, 2.6, 2.9, 0, 1) }} />
      <div style={{ position: "absolute", left: 75, width: 290, top: 1296, textAlign: "center", fontFamily: FONT_BODY, fontWeight: 800, fontSize: 26, color: E.gold2, opacity: lin(t, 1.3, 1.7, 0, 1) }}>KITA DI SINI</div>
    </AbsoluteFill>
  );
};

// ============ S2 AMALAN APA? ============
export const S2: React.FC<P> = ({ t }) => {
  const a = T.s2, big = lin(t, a + 2.0, a + 2.8, 0, 1, ease);
  return (
    <AbsoluteFill>
      <BG t={t} glow={0.7} />
      <Rays t={t} x={540} y={900} o={0.9} />
      <Halo x={540} y={900} r={420} o={0.6} />
      <Row top={270}><H t={t} at={a + 0.05} size={62}>DAH TAHU NAK BUAT</H></Row>
      <Row top={360}><H t={t} at={a + 0.9} size={118} color={E.gold2} glow>AMALAN APA?</H></Row>
      <div style={{ position: "absolute", left: 540 - 130, top: 600, transform: `rotate(${-10 + Math.sin(t) * 3}deg)`, opacity: lin(t, a, a + 0.6, 0, 1) }}><Crescent s={260} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 210, color: E.gold2, opacity: big,
        letterSpacing: `${(1 - big) * 0.4 + 0.04}em`, textShadow: "0 0 50px rgba(232,195,106,0.6)", filter: big < 0.98 ? `blur(${(1 - big) * 10}px)` : undefined }}>REJAB</div>
      {[0, 1, 2, 3].map((i) => {
        const k = sp(t, a + 0.5 + i * 0.3, { damping: 9 });
        const pos = [[150, 760], [860, 700], [190, 1240], [880, 1220]][i];
        return <div key={i} style={{ position: "absolute", left: pos[0] - 40, top: pos[1] + Math.sin(t * 2 + i) * 14, fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 90, color: E.mint, opacity: 0.55 * Math.min(1, k * 2), transform: `scale(${k}) rotate(${(i % 2 ? 1 : -1) * 14}deg)` }}>?</div>;
      })}
    </AbsoluteFill>
  );
};

// ============ S3 4 BULAN HARAM ============
const MONTHS = ["Muharam", "Safar", "Rabiulawal", "Rabiulakhir", "Jamadilawal", "Jamadilakhir", "Rejab", "Syaaban", "Ramadan", "Syawal", "Zulkaedah", "Zulhijah"];
const HARAM = [0, 6, 10, 11];
export const S3: React.FC<P> = ({ t }) => {
  const a = T.s3, rot = lin(t, a + 0.1, a + 1.9, 0, 180, ease), R = 345, cx = 540, cy = 990;
  const ring = lin(t, a, a + 0.6, 0, 1, ease);
  return (
    <AbsoluteFill>
      <BG t={t} glow={0.5} spot={[50, 52]} />
      <Halo x={cx} y={cy} r={300} o={0.5} />
      <Row top={210}><H t={t} at={a + 0.05} size={60}>REJAB SALAH SATU</H></Row>
      <Row top={300}><H t={t} at={T.empat} size={108} color={E.gold2} glow>4 BULAN HARAM</H></Row>
      <Row top={440}><H t={t} at={T.haram + 0.5} size={52} color={E.mint}>YANG DIMULIAKAN ALLAH</H></Row>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: ring }}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(232,195,106,0.35)" strokeWidth={2} strokeDasharray="6 10" />
        <circle cx={cx} cy={cy} r={R - 70} fill="none" stroke="rgba(127,224,189,0.25)" strokeWidth={2} />
      </svg>
      {MONTHS.map((m, i) => {
        const ang = ((-90 + i * 30 + rot) * Math.PI) / 180, x = cx + Math.cos(ang) * R, y = cy + Math.sin(ang) * R;
        const h = HARAM.indexOf(i), lit = h < 0 ? 0 : sp(t, T.empat + h * 0.18, { damping: 10 });
        const k = sp(t, a + i * 0.04, { damping: 14 });
        return <div key={m} style={{ position: "absolute", left: x - 105, top: y - 30, width: 210, height: 60, borderRadius: 30, display: "flex", alignItems: "center", justifyContent: "center",
          background: lit > 0.01 ? `rgba(232,195,106,${0.95 * Math.min(1, lit)})` : "rgba(10,77,60,0.85)", border: `2px solid rgba(232,195,106,${0.4 + 0.6 * Math.min(1, lit)})`,
          boxShadow: lit > 0.01 ? `0 0 ${30 * lit}px rgba(232,195,106,0.7)` : "none", transform: `scale(${k * (1 + 0.12 * Math.min(1, lit))})`, opacity: Math.min(1, k * 2) * (h < 0 ? 1 - 0.45 * lin(t, T.empat, T.empat + 0.4, 0, 1) : 1),
          fontFamily: FONT_BODY, fontWeight: 800, fontSize: 25, color: lit > 0.5 ? E.deep : E.cream }}>{m}</div>;
      })}
      <div style={{ position: "absolute", left: cx - 90, top: cy - 120, opacity: ring }}><Crescent s={180} glow={0.8} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: cy + 70, textAlign: "center", fontFamily: FONT_BODY, fontWeight: 800, fontSize: 30, color: E.mint, letterSpacing: "0.12em", opacity: ring }}>12 BULAN HIJRAH</div>
    </AbsoluteFill>
  );
};

// ============ S4 3 AMALAN ============
const Tasbih: React.FC<{ t: number; r: number; x: number; y: number; bead?: number; o?: number }> = ({ t, r, x, y, bead = 16, o = 1 }) => {
  const n = 33, cur = Math.floor(t * 5) % n;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: o }}>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2, d = (i - cur + n) % n, glow = d < 3 ? 1 - d / 3 : 0;
        return <div key={i} style={{ position: "absolute", left: Math.cos(a) * r - bead / 2, top: Math.sin(a) * r - bead / 2, width: bead, height: bead, borderRadius: "50%",
          background: glow > 0 ? E.gold2 : "radial-gradient(circle at 35% 30%, #3fd3a0, #0d6b50)", boxShadow: glow > 0 ? `0 0 ${20 * glow}px ${E.gold2}` : "0 3px 6px rgba(0,0,0,0.4)", transform: `scale(${1 + glow * 0.35})` }} />;
      })}
    </div>
  );
};
export const S4: React.FC<P> = ({ t }) => {
  const a = T.s4;
  const cards = [{ n: 1, l: "DOA &\nISTIGHFAR" }, { n: 2, l: "AMAL\nSOLEH" }, { n: 3, l: "PUASA\nSUNAT" }];
  return (
    <AbsoluteFill>
      <BG t={t} glow={0.5} />
      <Row top={290}><H t={t} at={a + 0.05} size={66}>ADA</H></Row>
      <Row top={380}><H t={t} at={T.tiga - 0.05} size={130} color={E.gold2} glow>3 AMALAN</H></Row>
      <Row top={560}><H t={t} at={a + 1.6} size={50} color={E.mint}>YANG BOLEH KITA MULAKAN</H></Row>
      {cards.map((c, i) => {
        const k = sp(t, T.tiga + 0.1 + i * 0.22, { damping: 13, stiffness: 130 });
        return <div key={i} style={{ position: "absolute", left: 60 + i * 330, top: 760, width: 300, height: 450, borderRadius: 34, background: "linear-gradient(165deg,#13805f,#08402f)",
          border: `3px solid ${E.gold}`, boxShadow: "0 30px 60px rgba(0,0,0,0.45), 0 0 40px rgba(232,195,106,0.25)", opacity: Math.min(1, k * 2),
          transform: `translateY(${(1 - k) * 300 + Math.sin(t * 1.5 + i) * 8}px) rotate(${(1 - k) * (i - 1) * 25}deg)` }}>
          <div style={{ position: "absolute", left: 105, top: 30, width: 90, height: 90, borderRadius: 45, background: E.gold, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 56, color: E.deep }}>{c.n}</div>
          {i === 0 && <Tasbih t={t} r={62} x={150} y={225} bead={13} />}
          <div style={{ position: "absolute", left: 0, right: 0, top: 150, height: 150, display: "flex", justifyContent: "center", alignItems: "center" }}>
            
            {i === 1 && <Box w={140} />}
            {i === 2 && <Moon s={120} />}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 320, textAlign: "center", whiteSpace: "pre", fontFamily: FONT_BODY, fontWeight: 800, fontSize: 36, lineHeight: 1.15, color: E.cream }}>{c.l}</div>
        </div>;
      })}
    </AbsoluteFill>
  );
};

// ============ S5 PERTAMA: DOA & ISTIGHFAR ============
export const S5: React.FC<P> = ({ t }) => {
  const a = T.s5, moon = sp(t, T.ramadan1 - 0.2, { damping: 12 });
  return (
    <AbsoluteFill>
      <BG t={t} glow={0.6} spot={[50, 55]} />
      <NumBadge t={t} at={a} n={1} top={170} />
      <Row top={340}><H t={t} at={a + 0.7} size={100} color={E.gold2} glow>DOA & ISTIGHFAR</H></Row>
      <Row top={480}><H t={t} at={T.mohon} exit={20.85} size={56}>MOHON KEAMPUNAN</H></Row>
      <Row top={480}><H t={t} at={21.0} size={50}>{"MOGA DIPERTEMUKAN\nDENGAN RAMADAN"}</H></Row>
      <Rays t={t} x={540} y={1020} o={lin(t, a, a + 1, 0, 0.9)} />
      <Halo x={540} y={1020} r={320} o={0.55} />
      <Tasbih t={t} r={250} x={540} y={1020} bead={24} o={lin(t, a + 0.3, a + 1, 0, 1)} />
      <div style={{ position: "absolute", left: 540 - 110, top: 1020 - 110, transform: `scale(${moon})`, opacity: Math.min(1, moon * 2) }}><Crescent s={220} /></div>
      <div style={{ position: "absolute", left: 540 - 60, top: 1020 - 60, opacity: 1 - Math.min(1, moon * 2) }}><Ornament s={120} /></div>
    </AbsoluteFill>
  );
};

// ============ S6 KEDUA: AMAL SOLEH ============
export const S6: React.FC<P> = ({ t }) => {
  const a = T.s6;
  const tiles = [{ at: T.sedekah, l: "SEDEKAH" }, { at: T.solat - 0.4, l: "SOLAT\nTEPAT WAKTU" }, { at: T.quran - 0.6, l: "BACA\nAL-QURAN" }];
  return (
    <AbsoluteFill>
      <BG t={t} glow={0.5} />
      <NumBadge t={t} at={a} n={2} top={170} />
      <Row top={340}><H t={t} at={a + 0.85} size={108} color={E.gold2} glow>AMAL SOLEH</H></Row>
      {tiles.map((c, i) => {
        const k = sp(t, a + 1.1 + i * 0.18, { damping: 13, stiffness: 130 }), loc = t - c.at, lit = lin(t, c.at - 0.15, c.at + 0.25, 0, 1);
        return <div key={i} style={{ position: "absolute", left: 45 + i * 340, top: 640, width: 310, height: 560, borderRadius: 34, overflow: "hidden", background: "linear-gradient(165deg,#13805f,#073a2c)",
          border: `3px solid rgba(232,195,106,${0.35 + 0.65 * lit})`, boxShadow: `0 30px 60px rgba(0,0,0,0.45), 0 0 ${60 * lit}px rgba(232,195,106,0.45)`, opacity: Math.min(1, k * 2) * (0.55 + 0.45 * lit), transform: `translateY(${(1 - k) * 260}px) scale(${(0.9 + 0.1 * k) * (0.94 + 0.06 * lit)})` }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 360 }}>
            {i === 0 && <>
              <div style={{ position: "absolute", left: 85, top: 200 }}><Box w={140} /></div>
              {[0, 1, 2].map((j) => { const p = ((loc + j * 0.45) % 1.35) / 1.35; return <div key={j} style={{ position: "absolute", left: 125 + (j - 1) * 8, top: 40 + p * 175, opacity: loc > 0 ? Math.min(1, (1 - p) * 4) : 0 }}><Coin s={60} /></div>; })}
            </>}
            {i === 1 && <>
              <div style={{ position: "absolute", left: 35, top: 150 }}><Mosque w={240} /></div>
              <div style={{ position: "absolute", left: 105, top: 40 }}><ClockIcon s={100} t={t} /></div>
            </>}
            {i === 2 && <Mushaf open={lin(t, c.at, c.at + 0.9, 0, 1, ease)} t={t} x={155} y={70} scale={0.55} />}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 390, textAlign: "center", whiteSpace: "pre", fontFamily: FONT_BODY, fontWeight: 800, fontSize: 38, lineHeight: 1.15, color: E.cream }}>{c.l}</div>
        </div>;
      })}
    </AbsoluteFill>
  );
};

// ============ S7 NAK PERBAIKI BACAAN AL-QURAN? ============
export const S7: React.FC<P> = ({ t }) => {
  const a = T.s7, open = lin(t, a + 0.3, a + 1.5, 0, 1, ease);
  return (
    <AbsoluteFill>
      <BG t={t} glow={0.8} spot={[50, 50]} />
      <Rays t={t} x={540} y={820} o={0.9} color="127,224,189" />
      <Halo x={540} y={820} r={420} o={0.6} />
      <Row top={250}><H t={t} at={a + 0.2} exit={T.perbaiki - 0.35} size={74}>{"BELUM LANCAR\nMENGAJI?"}</H></Row>
      <Row top={250}><H t={t} at={T.perbaiki} size={70} color={E.gold2} glow>{"NAK PERBAIKI BACAAN\nAL-QURAN?"}</H></Row>
      <Mushaf open={open} t={t} x={540} y={600} />
      {Array.from({ length: 14 }).map((_, i) => {
        const p = ((t - a) * 0.35 + rand(i)) % 1;
        return <div key={i} style={{ position: "absolute", left: 360 + rand(i + 3) * 360, top: 900 - p * 420, width: 8, height: 8, borderRadius: 4, background: E.gold2, opacity: open * Math.sin(p * Math.PI), boxShadow: `0 0 14px ${E.gold2}` }} />;
      })}
      <Row top={1250}><H t={t} at={T.malu} size={62} color={E.cream}>JANGAN MALU UNTUK BELAJAR</H></Row>
    </AbsoluteFill>
  );
};

// ============ S8 REAL CLIP: AMINA Studio Surah recitation + correction (original footage, original audio) ============
const CW = 864, CH = 1620; // cropped clip size (status bar removed, interface untouched)
const Focus: React.FC<{ t: number; a: number; b: number; r: [number, number, number, number]; s: number; x0: number; y0: number }> = ({ t, a, b, r, s, x0, y0 }) => {
  const o = lin(t, a, a + 0.3, 0, 1) * (1 - lin(t, b - 0.3, b, 0, 1)), pulse = 0.75 + 0.25 * Math.sin((t - a) * 6), pad = 10;
  if (o <= 0) return null;
  const [x, y, w, h] = r, k = sp(t, a, { damping: 12 });
  return (
    <>
      <div style={{ position: "absolute", left: x0 + x * s - pad, top: y0 + y * s - pad, width: w * s + pad * 2, height: h * s + pad * 2, borderRadius: 22, border: `4px solid ${E.gold2}`,
        boxShadow: `0 0 ${26 * pulse}px rgba(255,226,154,0.85), inset 0 0 ${16 * pulse}px rgba(255,226,154,0.35)`, opacity: o, transform: `scale(${1.08 - 0.08 * k})` }} />
      <svg width={70} height={60} viewBox="0 0 70 60" style={{ position: "absolute", left: x0 + x * s - pad - 74 + Math.sin((t - a) * 6) * 6, top: y0 + (y + h / 2) * s - 30, opacity: o }}>
        <path d="M4 22 H40 V8 L66 30 L40 52 V38 H4 Z" fill={E.gold2} stroke={E.deep} strokeWidth={3} />
      </svg>
    </>
  );
};
export const S8: React.FC<P> = ({ t }) => {
  const a = T.s8, end = T.C0 + T.CLIPLEN;
  const enter = sp(t, a + 0.1, { damping: 16, stiffness: 120 });
  const grow = lin(t, T.CUT - 0.1, T.CUT + 0.55, 0, 1, ease);
  const s = 0.6 + 0.3 * grow, w = CW * s, h = CH * s, x0 = 540 - w / 2, y0 = 360 - 75 * grow + (1 - enter) * 300;
  const ct = t - T.C0; // clip-local time
  const sweep = lin(t, a - 0.25, a + 0.55, -0.3, 1.3);
  return (
    <AbsoluteFill>
      <BG t={t} glow={0.6} />
      <Halo x={540} y={y0 + h / 2} r={620} o={0.45} color="19,128,95" />
      <Row top={95}><H t={t} at={a + 0.2} size={grow > 0.5 ? 46 : 52} color={E.cream}>NAK PERBAIKI BACAAN AL-QURAN?</H></Row>
      <Row top={178}><H t={t} at={T.C0 + 6.6} size={35} color={E.gold2} glow>BELAJAR & BETULKAN BACAAN BERSAMA AMINA</H></Row>
      <div style={{ position: "absolute", left: x0, top: y0, width: w, height: h, borderRadius: 28, overflow: "hidden", opacity: Math.min(1, enter * 1.5),
        border: `3px solid ${E.gold}`, boxShadow: "0 0 50px rgba(19,128,95,0.8), 0 0 90px rgba(232,195,106,0.3), 0 40px 80px rgba(0,0,0,0.5)" }}>
        {t < T.C0 && <Img src={staticFile("clip_first.jpg")} style={{ width: w, height: h }} />}
        <Sequence from={Math.round(T.C0 * FPS)} durationInFrames={Math.round(T.CLIPLEN * FPS) - 1} layout="none">
          <OffthreadVideo src={staticFile("clip.mp4")} muted style={{ width: w, height: h }} />
        </Sequence>
        {t >= end - 1 / FPS && <Img src={staticFile("clip_last.jpg")} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />}
      </div>
      {/* subtle focus indicators around the app's own feedback (no overlay on the Quranic words) */}
      <Focus t={t} a={T.C0 + 3.4} b={T.C0 + 6.3} r={[84, 690, 692, 520]} s={s} x0={x0} y0={y0} />
      <Focus t={t} a={T.C0 + 6.95} b={T.C0 + 9.4} r={[84, 842, 696, 140]} s={s} x0={x0} y0={y0} />
      <Focus t={t} a={T.C0 + 10.6} b={T.C0 + 11.9} r={[52, 282, 760, 282]} s={s} x0={x0} y0={y0} />
      <Focus t={t} a={T.C0 + 11.6} b={end + 0.3} r={[52, 594, 760, 132]} s={s} x0={x0} y0={y0} />
      {/* emerald + gold light sweep transition in */}
      <AbsoluteFill style={{ opacity: sweep > -0.3 && sweep < 1.3 ? 1 : 0, background: `linear-gradient(115deg, rgba(0,0,0,0) ${sweep * 100 - 25}%, rgba(127,224,189,0.55) ${sweep * 100 - 8}%, rgba(255,226,154,0.85) ${sweep * 100}%, rgba(127,224,189,0.55) ${sweep * 100 + 8}%, rgba(0,0,0,0) ${sweep * 100 + 25}%)`, mixBlendMode: "screen" }} />
    </AbsoluteFill>
  );
};

// ============ S9 KETIGA: PUASA SUNAT ============
const DAYS = ["ISN", "SEL", "RAB", "KHA", "JUM", "SAB", "AHD"];
export const S9: React.FC<P> = ({ t }) => {
  const a = T.s9, wk = 1 - lin(t, T.putih - 0.3, T.putih + 0.2, 0, 1), mo = sp(t, T.putih - 0.1, { damping: 16, stiffness: 90 });
  const dates: [number, number, number, number][] = [[13, 23, T.d13, T.d23], [14, 24, T.d14, T.d24], [15, 25, T.d15, T.d25]];
  return (
    <AbsoluteFill>
      <BG t={t} glow={0.5} />
      <NumBadge t={t} at={a} n={3} top={170} />
      <Row top={340}><H t={t} at={a + 0.6} size={106} color={E.gold2} glow>PUASA SUNAT</H></Row>
      <Row top={480}><H t={t} at={T.mampu - 0.1} exit={T.putih - 0.4} size={48} color={E.mint}>BAGI YANG MAMPU</H></Row>
      {/* week strip: Isnin & Khamis */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, opacity: wk, transform: `translateY(${(1 - wk) * -60}px)` }}>
        {DAYS.map((d, i) => {
          const on = i === 0 ? sp(t, T.isnin, { damping: 10 }) : i === 3 ? sp(t, T.khamis, { damping: 10 }) : 0, k = sp(t, a + 0.9 + i * 0.07, { damping: 14 });
          return <div key={d} style={{ position: "absolute", left: 50 + i * 142, top: 0, width: 126, height: 190, borderRadius: 22, opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * 80}px) scale(${1 + 0.1 * Math.min(1, on)})`,
            background: on > 0.01 ? `linear-gradient(170deg, ${E.gold2}, ${E.gold})` : "rgba(10,77,60,0.85)", border: `2px solid rgba(232,195,106,${0.4 + 0.6 * Math.min(1, on)})`,
            boxShadow: on > 0.01 ? `0 0 ${36 * on}px rgba(232,195,106,0.7)` : "none", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 30, color: on > 0.5 ? E.deep : E.cream }}>{d}</div>
            <div style={{ width: 40, height: 40, borderRadius: 20, border: `3px solid ${on > 0.5 ? E.deep : "rgba(255,246,226,0.35)"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {on > 0.5 && <svg width={26} height={26} viewBox="0 0 26 26"><path d="M4 13 L11 20 L22 6" fill="none" stroke={E.deep} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </div>
          </div>;
        })}
        <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center" }}><H t={t} at={T.khamis + 0.1} size={76} color={E.cream}>ISNIN & KHAMIS</H></div>
      </div>
      {/* Hari Putih: full moon + 13/14/15 Rejab = 23/24/25 Disember */}
      <div style={{ position: "absolute", left: 540 - 130, top: 560 + (1 - mo) * 200, opacity: Math.min(1, mo * 2) }}><Moon s={260} /></div>
      <Row top={850}><H t={t} at={T.putih + 0.1} size={84} color={E.gold2} glow>HARI PUTIH</H></Row>
      {dates.map(([r, d, at1, at2], i) => {
        const k = sp(t, at1 - 0.1, { damping: 12 }), flip = lin(t, at2 - 0.15, at2 + 0.25, 0, 180, ease), back = flip > 90;
        return <div key={i} style={{ position: "absolute", left: 120 + i * 290, top: 1010, width: 260, height: 250, perspective: 900, opacity: Math.min(1, k * 2), transform: `scale(${0.6 + 0.4 * k})` }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 28, transform: `rotateY(${back ? flip - 180 : flip}deg)`, background: back ? `linear-gradient(170deg, ${E.gold2}, ${E.gold})` : "linear-gradient(165deg,#13805f,#08402f)",
            border: `3px solid ${E.gold}`, boxShadow: "0 20px 50px rgba(0,0,0,0.45)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 118, lineHeight: 1, color: back ? E.deep : E.gold2 }}>{back ? d : r}</div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 30, color: back ? E.deep : E.cream, letterSpacing: "0.06em" }}>{back ? "DISEMBER" : "REJAB"}</div>
          </div>
        </div>;
      })}
      <Row top={1300}><H t={t} at={T.sama} size={36} color={E.mint}>BERSAMAAN</H></Row>
    </AbsoluteFill>
  );
};

// ============ S10 TAK PERLU TUNGGU RAMADAN ============
export const S10: React.FC<P> = ({ t }) => {
  const a = T.s10;
  return (
    <AbsoluteFill>
      <BG t={t} glow={0.5} spot={[60, 45]} />
      <Row top={250}><H t={t} at={a + 0.05} size={60} color={E.mint}>INGAT,</H></Row>
      <Row top={340}><H t={t} at={a + 0.9} size={84} color={E.gold2} glow>{"TAK PERLU TUNGGU\nRAMADAN"}</H></Row>
      <Row top={560}><H t={t} at={T.berubah - 0.7} size={60}>UNTUK MULA BERUBAH</H></Row>
      {Array.from({ length: 6 }).map((_, i) => {
        const k = sp(t, a + 0.6 + i * 0.32, { damping: 12 }), x = 120 + i * 140, y = 1360 - i * 95;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 130, height: 34, borderRadius: 10, background: `linear-gradient(90deg, ${E.gold}, ${E.gold2})`, opacity: Math.min(1, k * 2),
          transform: `scaleX(${k})`, boxShadow: `0 0 ${26 * k}px rgba(232,195,106,0.6)` }} />;
      })}
      <div style={{ position: "absolute", left: 870, top: 690, opacity: lin(t, a + 2.4, a + 3, 0, 1) }}><Crescent s={150} /></div>
    </AbsoluteFill>
  );
};

// ============ S11 JADIKAN REJAB PERMULAAN ============
export const S11: React.FC<P> = ({ t }) => {
  const a = T.s11, path = lin(t, a + 0.3, T.allah, 0, 1, ease);
  return (
    <AbsoluteFill>
      <BG t={t} glow={0.9} spot={[50, 45]} />
      <Rays t={t} x={540} y={830} o={0.9} />
      <Row top={220}><H t={t} at={a + 0.05} size={64}>JADIKAN REJAB</H></Row>
      <Row top={310}><H t={t} at={T.permulaan - 0.15} size={110} color={E.gold2} glow>PERMULAAN</H></Row>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M540 1420 C 380 1300, 700 1160, 540 1020" fill="none" stroke={E.gold2} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${path} 1`} style={{ filter: "drop-shadow(0 0 12px #FFE29A)" }} />
      </svg>
      <div style={{ position: "absolute", left: 540 - 180, top: 760, opacity: lin(t, a + 0.2, a + 1, 0, 1) }}><Mosque w={360} color={E.gold} /></div>
      <div style={{ position: "absolute", left: 540 - 55, top: 590 }}><Crescent s={110} /></div>
      <Row top={1060}><H t={t} at={T.allah - 0.6} size={56} color={E.cream}>LEBIH DEKAT DENGAN ALLAH</H></Row>
    </AbsoluteFill>
  );
};

// ============ OUTRO: SALAM REJAB 1448H ============
export const Outro: React.FC<P> = ({ t }) => {
  const a = T.outro, k = sp(t, a + 0.1, { damping: 13, stiffness: 110 }), shine = lin(t, T.chime - 0.2, T.chime + 0.9, -0.3, 1.3);
  return (
    <AbsoluteFill>
      <BG t={t} glow={1} spot={[50, 38]} />
      <Rays t={t} x={540} y={640} o={1} />
      <Halo x={540} y={640} r={380} o={0.7} />
      <div style={{ position: "absolute", left: 540 - 140, top: 470 - (1 - k) * 120, opacity: Math.min(1, k * 2), transform: `scale(${0.7 + 0.3 * k})` }}><Crescent s={280} /></div>
      {[-1, 1].map((sd) => <div key={sd} style={{ position: "absolute", left: 540 + sd * 330 - 24, top: 300 + Math.sin(t * 1.5 + sd) * 8, opacity: lin(t, a + 0.4, a + 1, 0, 1) }}>
        <div style={{ width: 2, height: 120, background: E.gold, marginLeft: 23 }} />
        <svg width={48} height={86} viewBox="0 0 48 86"><path d="M24 0 L34 12 H14 Z" fill={E.gold} /><rect x={8} y={12} width={32} height={56} rx={10} fill="rgba(255,226,154,0.85)" stroke={E.gold} strokeWidth={3} /><path d="M14 68 H34 L24 86 Z" fill={E.gold} /></svg>
      </div>)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 830, textAlign: "center", overflow: "hidden" }}>
        <H t={t} at={a + 0.35} size={130} color={E.gold2} font="head" glow>SALAM REJAB</H>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 990, textAlign: "center" }}><H t={t} at={a + 0.7} size={104} color={E.cream} font="head" ls={0.08}>1448H</H></div>
      <div style={{ position: "absolute", left: 340, width: 400, top: 1140, height: 3, background: `linear-gradient(90deg, transparent, ${E.gold}, transparent)`, opacity: lin(t, a + 0.9, a + 1.3, 0, 1) }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1190, textAlign: "center" }}><H t={t} at={a + 1.1} size={46}>{"Simpan & kongsikan\nilmu yang bermanfaat ini"}</H></div>
      {/* save + share icons (generic) */}
      {[0, 1].map((i) => {
        const kk = sp(t, a + 1.5 + i * 0.2, { damping: 9 });
        return <div key={i} style={{ position: "absolute", left: 540 + (i ? 30 : -150), top: 1350, width: 120, height: 120, borderRadius: 60, background: "rgba(10,77,60,0.9)", border: `3px solid ${E.gold}`,
          display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${kk})`, boxShadow: "0 0 30px rgba(232,195,106,0.4)" }}>
          {i === 0 ? <svg width={56} height={64} viewBox="0 0 56 64"><path d="M8 4 H48 V60 L28 46 L8 60 Z" fill="none" stroke={E.gold2} strokeWidth={6} strokeLinejoin="round" /></svg>
            : <svg width={62} height={62} viewBox="0 0 62 62"><circle cx={48} cy={12} r={9} fill={E.gold2} /><circle cx={14} cy={31} r={9} fill={E.gold2} /><circle cx={48} cy={50} r={9} fill={E.gold2} /><path d="M48 12 L14 31 L48 50" fill="none" stroke={E.gold2} strokeWidth={5} /></svg>}
        </div>;
      })}
      <AbsoluteFill style={{ background: `linear-gradient(110deg, rgba(0,0,0,0) ${shine * 100 - 12}%, rgba(255,240,200,0.28) ${shine * 100}%, rgba(0,0,0,0) ${shine * 100 + 12}%)`, mixBlendMode: "screen" }} />
    </AbsoluteFill>
  );
};
