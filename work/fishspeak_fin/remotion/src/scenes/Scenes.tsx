import React from "react";
import { AbsoluteFill, random } from "remotion";
import { C, DURATION_S, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { SC } from "../sceneTimes";
import { useTime } from "../components/Scene";
import { Fade } from "../components/Fade";
import { KineticText } from "../components/KineticText";
import { LogoPlate } from "../components/LogoPlate";
import { SignatureOutro } from "../components/SignatureOutro";
import { RippleRings } from "../components/WaterRipple";
import { Receipt } from "../components/Receipt";
import { Glow, GOLD, Head, Pill, RED, Shot, WA } from "../components/ui";

const DASH_AR = 1024 / 918;

/* ---------------- 1 · HOOK: Ke mana duit ladang anda? ---------------- */
const Q: { at: keyof typeof VO; label: string; color: string; y: number }[] = [
  { at: "q1", label: "JUMLAH JUALAN", color: "#2ED47A", y: 640 },
  { at: "q2", label: "JUMLAH PERBELANJAAN", color: RED, y: 830 },
  { at: "q3", label: "BAKI SEBENAR", color: C.cyan, y: 1020 },
];
const QCard: React.FC<{ i: number }> = ({ i }) => {
  const { t, frame } = useTime();
  const q = Q[i];
  const a = VO[q.at] + 0.05;
  if (t < a - 0.02) return null;
  const p = springAt(frame, a, { damping: 15, stiffness: 140 });
  // unknown figure: flickering question marks (no invented numbers)
  const val = "RM ??,???.??".split("").map((ch, k) => (ch === "?" ? <span key={k} style={{ opacity: 0.35 + 0.65 * random(`d${i}-${k}-${Math.floor(frame / 3)}`) }}>?</span> : <span key={k}>{ch}</span>));
  return (
    <div style={{ position: "absolute", left: 130, right: 130, top: q.y, height: 160, transform: `translateX(${(1 - p) * (i % 2 ? 300 : -300)}px)`, opacity: Math.min(1, p * 1.3), borderRadius: 30, background: "rgba(11,42,77,0.78)", border: `2px solid ${q.color}66`, boxShadow: `0 20px 50px rgba(0,0,0,0.4), inset 0 0 40px ${q.color}22`, display: "flex", alignItems: "center", padding: "0 40px", gap: 30 }}>
      <div style={{ width: 16, height: 100, borderRadius: 8, background: q.color, boxShadow: `0 0 20px ${q.color}` }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, letterSpacing: 4, color: "rgba(229,245,255,0.75)" }}>{q.label}</div>
        <div style={{ fontFamily: "'DejaVu Sans Mono', monospace", fontWeight: 700, fontSize: 64, color: q.color, letterSpacing: -1 }}>{val}</div>
      </div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 110, color: q.color, opacity: 0.9, transform: `rotate(${8 * Math.sin(t * 3 + i)}deg)` }}>?</div>
    </div>
  );
};
export const S1Hook: React.FC = () => {
  const { t } = useTime();
  const [a, b] = SC.s1;
  return (
    <Fade a={a} b={b} inDur={0.2}>
      {/* receipts falling into a messy pile */}
      {Array.from({ length: 16 }, (_, i) => {
        const st = 0.1 + i * 0.13;
        const p = tween(t, [st, st + 0.7], [0, 1]);
        const x = 160 + random(`rx${i}`) * 760;
        const y = 1240 + random(`ry${i}`) * 130;
        return <Receipt key={i} x={x} y={-200 + (y + 200) * p} rot={(random(`rr${i}`) - 0.5) * 70 + (1 - p) * 90} s={0.9} o={p > 0 ? 0.92 : 0} />;
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,28,53,0) 55%, rgba(7,28,53,0.55) 100%)" }} />
      <Head a={0.1} b={b + 1} kicker="FARM FINANCE" lines={[["KE MANA DUIT"], ["LADANG ANDA?", true]]} size={92} />
      {[0, 1, 2].map((i) => <QCard key={i} i={i} />)}
    </Fade>
  );
};

/* ---------------- 2 · REVEAL: AKSES PERCUMA ---------------- */
export const S2Reveal: React.FC = () => {
  const { t, frame } = useTime();
  const [a, b] = SC.s2;
  const logoP = springAt(frame, VO.fs1 - 0.1, { damping: 16, stiffness: 90 });
  const slam = springAt(frame, VO.percuma1 - 0.08, { damping: 9, stiffness: 180, mass: 0.8 });
  const flash = tween(t, [a, a + 0.15], [0, 1]) * (1 - tween(t, [a + 0.15, a + 0.6], [0, 1]));
  return (
    <Fade a={a} b={b} inDur={0.25}>
      <Glow x={540} y={900} r={620} o={0.35 + 0.15 * slam} />
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", fontFamily: FONT_BODY, fontWeight: 700, fontSize: 34, letterSpacing: 12, color: C.cyan, opacity: tween(t, [VO.kini, VO.kini + 0.4], [0, 1]) }}>KINI</div>
      <div style={{ position: "absolute", left: 540 - 165, top: 330, transform: `scale(${0.6 + 0.4 * logoP})`, opacity: logoP }}>
        <LogoPlate width={300} p={logoP} shineAt={VO.fs1 + 0.5} />
      </div>
      <div style={{ position: "absolute", top: 720, left: 60, right: 60 }}>
        <KineticText text={"SISTEM REKOD\nKEWANGAN DIGITAL"} start={VO.sistem1 - 0.05} stagger={0.1} size={82} letterSpacing={-3} accent={["KEWANGAN", "DIGITAL"]} />
      </div>
      {t > VO.percuma1 - 0.1 && (
        <>
          <RippleRings start={VO.percuma1} cx={540} cy={1130} rings={3} maxR={900} duration={1.6} color={GOLD} width={4} gap={0.18} />
          <div style={{ position: "absolute", top: 1000, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${2.2 - 1.2 * slam}) rotate(${-4 + 2 * slam}deg)`, opacity: Math.min(1, slam * 2) }}>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 34, letterSpacing: 14, color: C.navy, background: GOLD, padding: "6px 24px", borderRadius: 10 }}>AKSES</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 190, letterSpacing: -6, lineHeight: 1, backgroundImage: `linear-gradient(100deg, ${GOLD}, #FFE08A 45%, ${GOLD})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", filter: `drop-shadow(0 0 30px ${GOLD}66)` }}>PERCUMA</div>
          </div>
        </>
      )}
      <Pill a={VO.ikan - 0.05} b={b} x={330} y={1330} text="Penternak Ikan" />
      <Pill a={VO.udang - 0.05} b={b} x={760} y={1330} text="Penternak Udang" />
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: flash * 0.6 }} />
    </Fade>
  );
};

/* ---------------- 3 · PLATFORM: one dashboard, every record ---------------- */
const TAB = (a: number, b: number, label: string) => <Pill a={a} b={b} x={540} y={560} text={label} solid color={C.cyan} size={34} />;
export const S3Platform: React.FC = () => {
  const [a, b] = SC.s3;
  return (
    <Fade a={a} b={b}>
      <Head a={a + 0.2} b={VO.jualan1 - 0.1} kicker="DASHBOARD FISHSPEAK" lines={[["SEMUA REKOD DALAM"], ["SATU PLATFORM", true]]} size={74} />
      <Head a={VO.jualan1} b={b + 1} kicker="PENGURUSAN KEWANGAN DIGITAL" lines={[["REKOD SETIAP"], ["TRANSAKSI LADANG", true]]} size={74} />
      <Shot src="dash_full.png" w={900} ar={DASH_AR} x={90} y={560} a={a + 0.3} b={VO.jualan1 + 0.1} />
      {/* page carousel: Jualan → Makanan → Belian Lain */}
      {TAB(VO.jualan1 - 0.05, VO.makanan1 - 0.05, "JUALAN")}
      <Shot src="sales_table.png" w={960} ar={1005 / 782} x={60} y={640} a={VO.jualan1 - 0.05} b={VO.makanan1 + 0.1} from="right" focus={[{ box: [0.28, 0.16, 0.695, 0.955], from: VO.jualan1 + 0.3, to: VO.makanan1 }]} />
      {TAB(VO.makanan1 - 0.05, VO.peralatan - 0.1, "MAKANAN")}
      <Shot src="feed.png" w={960} ar={1209 / 499} x={60} y={640} a={VO.makanan1 - 0.05} b={VO.peralatan} from="right" focus={[{ box: [0.008, 0.164, 0.495, 0.427], from: VO.makanan1 + 0.3, to: VO.peralatan }]} />
      {TAB(VO.peralatan - 0.1, b, "BELIAN LAIN")}
      <Shot src="other.png" w={960} ar={1209 / 510} x={60} y={640} a={VO.peralatan - 0.1} b={b + 0.5} from="right"
        focus={[{ box: [0.506, 0.167, 0.993, 0.431], from: VO.peralatan + 0.2, to: b + 0.5 }]} />
      <Pill a={VO.peralatan} b={b} x={250} y={1260} text="Peralatan" />
      <Pill a={VO.utiliti} b={b} x={540} y={1260} text="Utiliti" />
      <Pill a={VO.benih} b={b} x={810} y={1260} text="Benih" />
      <Pill a={VO.pelbagai} b={b} x={540} y={1355} text="+ Pelbagai perbelanjaan" color={GOLD} />
    </Fade>
  );
};

/* ---------------- 4 · MONITOR: highlights on the real dashboard ---------------- */
export const S4Monitor: React.FC = () => {
  const [a, b] = SC.s4;
  return (
    <Fade a={a} b={b}>
      <Head a={a + 0.2} b={b + 1} kicker="PANTAU" lines={[["KEWANGAN LADANG"], ["LEBIH JELAS", true]]} size={80} />
      <Shot src="dash_full.png" w={940} ar={DASH_AR} x={70} y={580} a={a + 0.25} b={b + 0.5} from="zoom"
        focus={[
          { box: [0.012, 0.078, 0.327, 0.231], from: VO.jualan2 - 0.3, to: VO.status - 0.05, color: "#2ED47A" },
          { box: [0.672, 0.078, 0.988, 0.231], from: VO.baki2 - 0.05, to: VO.pecahan - 0.05 },
          { box: [0.54, 0.248, 0.988, 0.572], from: VO.pecahan - 0.05, to: VO.trend - 0.05, color: "#FF9F1C" },
          { box: [0.012, 0.592, 0.988, 0.793], from: VO.trend - 0.05, to: VO.satu - 0.05 },
        ]} />
      {/* payment status: the sales page's status column floats over */}
      <Shot src="sales_status.png" w={720} ar={560 / 380} x={180} y={900} a={VO.status - 0.1} b={VO.baki2 + 0.05} from="up" dim={false}
        focus={[{ box: [0.755, 0.075, 0.99, 0.99], from: VO.status + 0.2, to: VO.baki2 + 0.05, color: GOLD }]} />
      <Pill a={VO.jumlah2 - 0.05} b={VO.status - 0.05} x={540} y={1330} text="Jumlah jualan" color="#2ED47A" />
      <Pill a={VO.status} b={VO.baki2 - 0.05} x={540} y={1330} text="Status pembayaran" color={GOLD} />
      <Pill a={VO.baki2} b={VO.pecahan - 0.05} x={540} y={1330} text="Baki bersih" />
      <Pill a={VO.pecahan} b={VO.trend - 0.05} x={540} y={1330} text="Pecahan perbelanjaan" color="#FF9F1C" />
      <Pill a={VO.trend} b={VO.satu - 0.05} x={540} y={1330} text="Trend 6 bulan" />
      <Pill a={VO.satu} b={b} x={540} y={1330} text="Semua dalam 1 platform" solid />
    </Fade>
  );
};

/* ---------------- 5 · WHATSAPP ---------------- */
export const S5WhatsApp: React.FC = () => {
  const { t } = useTime();
  const [a, b] = SC.s5;
  return (
    <Fade a={a} b={b}>
      <Glow x={540} y={1000} r={600} color={WA} o={0.28} />
      <Head a={a + 0.2} b={b + 1} kicker="LEBIH MENARIK" lines={[["REKOD MELALUI"], ["WHATSAPP", true]]} size={92} accent={WA} />
      <Shot src="phone1.png" w={440} ar={604 / 1218} x={320} y={560} a={VO.merekod3 - 0.5} b={b + 0.5} radius={60} shadow={false} tilt={18} />
      {[0, 1, 2].map((i) => {
        const p = tween(t, [VO.transaksi3 + i * 0.25, VO.transaksi3 + i * 0.25 + 0.4], [0, 1]);
        const fl = 10 * Math.sin(t * 2 + i);
        return (
          <div key={i} style={{ position: "absolute", left: i % 2 ? 800 : 130, top: 700 + i * 220 + fl, transform: `scale(${p})`, width: 120, height: 84, borderRadius: "24px 24px 24px 6px", background: i === 1 ? WA : "rgba(255,255,255,0.92)", boxShadow: "0 12px 30px rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            {[0, 1, 2].map((k) => <span key={k} style={{ width: 12, height: 12, borderRadius: 6, background: i === 1 ? "#fff" : "#8BA0B5", opacity: 0.5 + 0.5 * Math.abs(Math.sin(t * 5 + k)) }} />)}
          </div>
        );
      })}
    </Fade>
  );
};

/* ---------------- 6 · FLOW: Hantar. Pilih. Direkodkan. ---------------- */
const STEPS: { at: keyof typeof VO; n: string; title: string; sub: string }[] = [
  { at: "ambil", n: "01", title: "Ambil gambar resit", sub: "Snap resit dengan jelas" },
  { at: "hantar", n: "02", title: "Hantar ke FishSpeak Bot", sub: "Terus melalui WhatsApp" },
  { at: "pilih", n: "03", title: "Pilih kategori", sub: "Belian Makanan · Belian Lain\nJualan Ikan · Resit Bayaran" },
  { at: "teknologi", n: "04", title: "AI baca & rekod", sub: "Automatik ke dashboard" },
];
const StepCard: React.FC<{ i: number }> = ({ i }) => {
  const { t, frame } = useTime();
  const s = STEPS[i];
  const a = VO[s.at] - 0.05;
  const next = i < 3 ? VO[STEPS[i + 1].at] - 0.05 : VO.lebih6;
  if (t < a - 0.02) return null;
  const p = springAt(frame, a, { damping: 15, stiffness: 150 });
  const active = t < next;
  const y = 620 + i * 175;
  return (
    <div style={{ position: "absolute", left: 560, width: 470, top: y, transform: `translateX(${(1 - p) * 300}px) scale(${active ? 1 : 0.94})`, transformOrigin: "0 50%", opacity: Math.min(1, p) * (active ? 1 : 0.55), display: "flex", gap: 18, alignItems: "flex-start", padding: "20px 22px", borderRadius: 26, background: active ? "rgba(11,42,77,0.92)" : "rgba(11,42,77,0.6)", border: `2px solid ${active ? (i === 3 ? C.cyan : WA) : "rgba(255,255,255,0.12)"}`, boxShadow: active ? `0 0 30px ${i === 3 ? C.cyan : WA}44` : undefined }}>
      <div style={{ fontFamily: "'DejaVu Sans Mono', monospace", fontWeight: 700, fontSize: 30, color: i === 3 ? C.cyan : WA }}>{s.n}</div>
      <div>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 36, color: C.white, lineHeight: 1.1 }}>{s.title}</div>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 500, fontSize: 25, color: "rgba(229,245,255,0.75)", marginTop: 6, whiteSpace: "pre-line" }}>{s.sub}</div>
      </div>
    </div>
  );
};
export const S6Flow: React.FC = () => {
  const { t } = useTime();
  const [a, b] = SC.s6;
  const flash = tween(t, [VO.gambar, VO.gambar + 0.08], [0, 1]) * (1 - tween(t, [VO.gambar + 0.08, VO.gambar + 0.45], [0, 1]));
  const plane = tween(t, [VO.hantar - 0.1, VO.fs4 + 0.2], [0, 1], EASE_IN_OUT);
  const scanOn = t > VO.teknologi && t < VO.merekodkannya + 0.3;
  const scanY = 0.11 + 0.26 * ((t * 0.9) % 1);
  const words: [string, keyof typeof VO][] = [["HANTAR.", "hantar"], ["PILIH.", "pilih"], ["DIREKODKAN.", "merekodkannya"]];
  return (
    <Fade a={a} b={b}>
      {/* headline words light up with the steps */}
      <div style={{ position: "absolute", top: 215, left: 40, right: 40, display: "flex", justifyContent: "center", columnGap: 22, rowGap: 0, flexWrap: "wrap", lineHeight: 1.02 }}>
        {words.map(([w, k], i) => {
          const on = t >= VO[k] - 0.05;
          const p = tween(t, [a + 0.1 + i * 0.1, a + 0.5 + i * 0.1], [0, 1]);
          return <span key={i} style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 80, letterSpacing: -2, opacity: p * (on ? 1 : 0.28), color: on ? (i === 2 ? C.cyan : WA) : C.white, transform: `scale(${on ? 1 : 0.96})`, textShadow: on ? `0 0 30px ${i === 2 ? C.cyan : WA}66` : undefined }}>{w}</span>;
        })}
      </div>
      <div style={{ position: "absolute", top: 405, left: 0, right: 0, textAlign: "center", fontFamily: FONT_BODY, fontWeight: 600, fontSize: 28, letterSpacing: 6, color: "rgba(229,245,255,0.7)" }}>FISHSPEAK WHATSAPP BOT</div>
      {/* phone 1: receipt sent, AI reading, recorded */}
      <Shot src="phone1.png" w={430} ar={604 / 1218} x={90} y={490} a={a + 0.15} b={VO.pilih - 0.05} radius={56} shadow={false} dim
        focus={[{ box: [0.318, 0.122, 0.91, 0.386], from: VO.gambar, to: VO.pilih, color: WA }]} />
      <Shot src="phone2.png" w={420} ar={584 / 1098} x={95} y={500} a={VO.pilih - 0.1} b={VO.teknologi} radius={56} shadow={false} from="zoom" tilt={0}
        focus={[{ box: [0.068, 0.62, 0.933, 0.678], from: VO.kategori - 0.1, to: VO.teknologi, color: WA }]} />
      <Shot src="phone1.png" w={430} ar={604 / 1218} x={90} y={490} a={VO.teknologi - 0.05} b={b + 0.5} radius={56} shadow={false} from="zoom" tilt={0}
        focus={[
          { box: [0.1, 0.737, 0.765, 0.773], from: VO.teknologi + 0.2, to: VO.merekodkannya - 0.05, color: C.cyan },
          { box: [0.1, 0.78, 0.894, 0.893], from: VO.merekodkannya - 0.05, to: b + 0.5, color: "#2ED47A" },
        ]} />
      {scanOn && (
        <div style={{ position: "absolute", left: 90 + 430 * 0.33, width: 430 * 0.6, top: 490 + (430 / (604 / 1218)) * scanY, height: 6, background: C.cyan, boxShadow: `0 0 24px 8px ${C.cyan}88`, borderRadius: 3 }} />
      )}
      {/* paper plane: receipt goes to the bot */}
      {plane > 0 && plane < 1 && (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <path d="M980 1360 Q760 1180 420 700" stroke={WA} strokeWidth={4} strokeDasharray="14 14" fill="none" opacity={0.6} strokeDashoffset={-t * 60} />
          <g transform={`translate(${980 - 560 * plane - 0 * plane} ${1360 - 660 * plane}) rotate(-130)`}>
            <path d="M0 0 L60 22 L0 44 L12 22 Z" fill="#FFFFFF" />
          </g>
        </svg>
      )}
      {[0, 1, 2, 3].map((i) => <StepCard key={i} i={i} />)}
      {/* dashboard receives the record */}
      <Shot src="dash_tx.png" w={470} ar={1004 / 175} x={560} y={1320 - 0} a={VO.dash5 - 0.15} b={b + 0.5} from="right" radius={18} dim={false}
        focus={[{ box: [0.01, 0.42, 0.99, 0.99], from: VO.dash5 + 0.1, to: b + 0.5 }]} />
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: flash * 0.8 }} />
    </Fade>
  );
};

/* ---------------- 7 · Mudah. Tersusun. Jelas. + manual → digital ---------------- */
export const S7Benefits: React.FC = () => {
  const { t, frame } = useTime();
  const [a, b] = SC.s7;
  const wordsOut = tween(t, [VO.tak - 0.35, VO.tak - 0.05], [0, 1], EASE_IN_OUT);
  const W3: [string, keyof typeof VO][] = [["MUDAH.", "lebih6"], ["TERSUSUN.", "lebih7"], ["JELAS.", "lebih8"]];
  const pileIn = tween(t, [VO.tak - 0.2, VO.tak + 0.4], [0, 1]);
  const suck = tween(t, [VO.resit9 + 0.4, VO.resit9 + 1.3], [0, 1], EASE_IN_OUT);
  const shake = t < VO.resit9 + 0.4 ? 6 * Math.sin(t * 40) * tween(t, [VO.pening, VO.pening + 0.2], [0, 1]) : 0;
  return (
    <Fade a={a} b={b}>
      {/* three benefit words */}
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, opacity: 1 - wordsOut, transform: `translateY(${-wordsOut * 80}px)` }}>
        {W3.map(([w, k], i) => {
          const p = springAt(frame, VO[k] - 0.05, { damping: 11, stiffness: 170, mass: 0.7 });
          if (t < VO[k] - 0.07) return <div key={i} style={{ height: 230 }} />;
          return (
            <div key={i} style={{ height: 230, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${1.6 - 0.6 * p})`, opacity: Math.min(1, p * 1.5) }}>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 32, letterSpacing: 10, color: "rgba(229,245,255,0.7)" }}>LEBIH</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 132, letterSpacing: -4, lineHeight: 1, backgroundImage: `linear-gradient(100deg, ${C.white}, ${C.cyan})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{w}</div>
            </div>
          );
        })}
      </div>
      {/* manual pile -> sucked into the digital dashboard */}
      {pileIn > 0 && (
        <>
          <Head a={VO.tak - 0.05} b={VO.resit9 + 0.5} kicker="REKOD MANUAL" lines={[["TAK PERLU LAGI"], ["PENING", true]]} size={86} accent={RED} />
          <Head a={VO.resit9 + 0.5} b={b + 1} kicker="DASHBOARD DIGITAL" lines={[["SEMUA REKOD"], ["TERSUSUN", true]]} size={86} />
          {Array.from({ length: 22 }, (_, i) => {
            const px = 160 + random(`px${i}`) * 760, py = 760 + random(`py${i}`) * 520;
            const x = px + (540 - px) * suck + shake * (i % 2 ? 1 : -1);
            const y = py + (980 - py) * suck;
            return <Receipt key={i} x={x} y={y} rot={(random(`pr${i}`) - 0.5) * 80 * (1 - suck) + suck * 360} s={(0.95 - 0.8 * suck) * pileIn} o={1 - tween(t, [VO.resit9 + 1.1, VO.resit9 + 1.35], [0, 1])} />;
          })}
          {t < VO.resit9 + 0.4 && t > VO.pening && (
            <div style={{ position: "absolute", left: 540 - 70, top: 1000, transform: `scale(${springAt(frame, VO.pening, { damping: 10, stiffness: 160 })})` }}>
              <svg width={140} height={140}><circle cx={70} cy={70} r={62} fill={RED} stroke="#fff" strokeWidth={8} /><path d="M45 45 L95 95 M95 45 L45 95" stroke="#fff" strokeWidth={14} strokeLinecap="round" /></svg>
            </div>
          )}
          <Shot src="dash_full.png" w={900} ar={DASH_AR} x={90} y={600} a={VO.resit9 + 1.05} b={b + 0.5} from="zoom" tilt={0} dim={false} />
          {t > VO.resit9 + 1.05 && <RippleRings start={VO.resit9 + 1.05} cx={540} cy={980} rings={3} maxR={800} duration={1.4} color={C.cyan} width={3} gap={0.2} />}
        </>
      )}
    </Fade>
  );
};

/* ---------------- 8 · CTA: Daftar secara percuma ---------------- */
export const S8CTA: React.FC = () => {
  const { t, frame } = useTime();
  const [a, b] = SC.s8;
  const btn = springAt(frame, VO.daftar + 0.1, { damping: 12, stiffness: 140 });
  const pulse = 1 + 0.04 * Math.sin((t - VO.daftar) * 6);
  const stamp = springAt(frame, VO.percuma10 - 0.05, { damping: 9, stiffness: 180 });
  return (
    <Fade a={a} b={b}>
      <Glow x={540} y={900} r={650} o={0.3} />
      <Head a={a + 0.2} b={b + 1} kicker="AKSES PERCUMA" lines={[["DAFTAR SECARA"], ["PERCUMA", true]]} size={96} accent={GOLD} />
      <Shot src="dash_full.png" w={720} ar={DASH_AR} x={60} y={600} a={a + 0.3} b={b + 0.5} from="left" tilt={0} dim={false} />
      <Shot src="phone1.png" w={330} ar={604 / 1218} x={690} y={560} a={a + 0.55} b={b + 0.5} from="right" radius={44} shadow={false} tilt={0} dim={false} />
      <div style={{ position: "absolute", top: 1250, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${btn * pulse})` }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 52, letterSpacing: 1, color: C.navy, padding: "22px 56px", borderRadius: 999, background: `linear-gradient(100deg, ${C.cyan}, #7CF0FF)`, boxShadow: `0 0 40px ${C.cyan}99, 0 16px 30px rgba(0,0,0,0.4)` }}>DAFTAR SEKARANG  →</div>
      </div>
      {t > VO.percuma10 - 0.1 && (
        <div style={{ position: "absolute", left: 770, top: 1080, transform: `rotate(-14deg) scale(${2 - stamp})`, opacity: Math.min(1, stamp * 1.5) }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 46, color: GOLD, border: `5px solid ${GOLD}`, borderRadius: 16, padding: "4px 18px", background: "rgba(7,28,53,0.85)" }}>PERCUMA</div>
        </div>
      )}
    </Fade>
  );
};

/* ---------------- 9 · SIGNATURE OUTRO ---------------- */
export const S9Outro: React.FC = () => (
  <SignatureOutro impact={VO.fs11 - 0.05} tagline="Helping Farmers Make Better Decisions." taglineAt={VO.helping - 0.05} end={DURATION_S} accentWords={[3, 4]} creditDy={70} />
);
