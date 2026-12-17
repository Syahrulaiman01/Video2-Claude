import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { T, tween, EASE_IN_OUT } from "../theme";
import { TOON } from "../fonts";
import { VO } from "../timing";
import { oxyAt } from "../story";
import { camAt, toScreen } from "../camera";
import { Badge, Chip, Headline, IcBell, IcClock, IcEye, IcTherm, IconChip, Itulah, Pin, usePop } from "./toon";
import { win } from "./kf";
import { useTime } from "./Scene";

/** Concept oxygen meter (no numbers: illustration only). */
const OxyMeter: React.FC = () => {
  const { t } = useTime();
  const v = win(t, VO.alga1 - 0.3, VO.lepas1 + 0.2, 0.4, 0.4);
  if (v <= 0) return null;
  const o = oxyAt(t);
  const c = o > 0.55 ? T.ok : o > 0.3 ? T.orange : T.red;
  return (
    <div style={{ position: "absolute", left: 60, top: 640, opacity: v, transform: `translateX(${(1 - v) * -60}px)` }}>
      <div style={{ background: T.paper, borderRadius: 30, padding: "14px 14px 12px", boxShadow: "0 10px 24px rgba(7,28,53,0.25)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <div style={{ fontFamily: TOON, fontWeight: 700, fontSize: 34, color: T.ink }}>O₂</div>
        <div style={{ width: 44, height: 300, borderRadius: 22, background: "#E3EEF7", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: `${o * 100}%`, background: c, borderRadius: 22 }} />
        </div>
        <div style={{ fontFamily: TOON, fontWeight: 500, fontSize: 18, color: "#6A7F95" }}>ilustrasi</div>
      </div>
    </div>
  );
};

/** FishSpeak parameter chips (what FishSpeak measures). */
const PARAMS: [string, keyof typeof VO][] = [["O₂", "oks5"], ["NH₃", "amm5"], ["pH", "ph5"], ["Suhu", "suhu5"], ["Salinity", "salinity"]];
const ParamRow: React.FC = () => (
  <div style={{ position: "absolute", top: 430, left: 40, right: 120, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
    {PARAMS.map(([k, cue]) => (
      <ParamChip key={k} text={k} a={VO[cue] - 0.05} />
    ))}
  </div>
);
const ParamChip: React.FC<{ text: string; a: number }> = ({ text, a }) => {
  const s = usePop(a, VO.hantar - 0.15);
  return (
    <div style={{ transform: `scale(${s})`, opacity: s > 0 ? 1 : 0, background: "#00B8D9", color: T.paper, fontFamily: TOON, fontWeight: 700, fontSize: 42, padding: "6px 24px 9px", borderRadius: 999, boxShadow: "0 8px 0 rgba(0,90,120,0.25)" }}>{text}</div>
  );
};

/** Phone: original FishSpeak phone mock-up (WhatsApp bot screen), shown as-is. */
const Phone: React.FC = () => {
  const { t } = useTime();
  const s = usePop(VO.hantar - 0.1, VO.jadi6 + 0.2);
  if (s <= 0) return null;
  const shake = t > VO.bahaya - 0.1 && t < VO.bahaya + 0.6 ? 6 * Math.sin(t * 60) : 0;
  return (
    <div style={{ position: "absolute", left: 560, top: 700, width: 330, transform: `scale(${s}) rotate(${4 + shake * 0.3}deg) translateX(${shake}px)`, transformOrigin: "50% 100%" }}>
      <Img src={staticFile("phone.png")} style={{ width: "100%", filter: "drop-shadow(0 24px 30px rgba(7,28,53,0.45))" }} />
    </div>
  );
};

const QMarks: React.FC = () => {
  const { t } = useTime();
  const v = win(t, VO.tadi, VO.masalahnya, 0.3, 0.3);
  if (v <= 0) return null;
  const cam = camAt(t);
  return (
    <>
      {[[360, 470, 0], [520, 420, 0.3], [650, 520, 0.6]].map(([x, y, d], i) => {
        const p = toScreen(cam, x, y);
        const s = tween(t, [VO.tadi + d, VO.tadi + d + 0.35], [0, 1]) * v;
        return (
          <div key={i} style={{ position: "absolute", left: p.x, top: p.y, transform: `translate(-50%,-50%) scale(${s}) rotate(${10 * Math.sin(t * 3 + i)}deg)`, fontFamily: TOON, fontWeight: 700, fontSize: 110, color: T.paper, textShadow: "0 6px 0 rgba(7,28,53,0.4)" }}>?</div>
        );
      })}
    </>
  );
};

const Zzz: React.FC = () => {
  const { t } = useTime();
  const v = win(t, VO.waktu - 0.3, VO.jadi6 - 0.15, 0.4, 0.2);
  if (v <= 0) return null;
  const p = toScreen(camAt(t), 850, 70);
  return (
    <>
      {[0, 1, 2].map((i) => {
        const ph = (t * 0.6 + i / 3) % 1;
        return (
          <div key={i} style={{ position: "absolute", left: p.x + ph * 70, top: p.y - ph * 160, opacity: v * Math.sin(Math.PI * ph), fontFamily: TOON, fontWeight: 700, fontSize: 50 + ph * 40, color: T.paper, textShadow: "0 4px 0 rgba(7,28,53,0.4)" }}>Z</div>
        );
      })}
    </>
  );
};

const Exclaim: React.FC = () => {
  const { t } = useTime();
  const s = usePop(VO.terapung1 - 0.1, VO.malam3 - 0.1);
  if (s <= 0) return null;
  const p = toScreen(camAt(t), 895, 140);
  return <div style={{ position: "absolute", left: p.x, top: p.y, transform: `translate(-50%,-50%) scale(${s})`, fontFamily: TOON, fontWeight: 700, fontSize: 96, color: T.red, WebkitTextStroke: `4px ${T.paper}` }}>!</div>;
};

/** Window glow on the hut at night (drawn above the night tint). */
export const Lights: React.FC = () => {
  const { t } = useTime();
  const n = win(t, VO.malam2, VO.lepas1, 0.6, 0.6) + win(t, VO.malam3, VO.jadi6 + 0.6, 0.5, 0.6);
  if (n <= 0) return null;
  const p = toScreen(camAt(t), 850, 113);
  const z = camAt(t).z;
  return <div style={{ position: "absolute", left: p.x - 18 * z, top: p.y - 15 * z, width: 36 * z, height: 30 * z, borderRadius: 4 * z, background: "#FFD36B", boxShadow: `0 0 ${40 * z}px ${14 * z}px rgba(255,200,90,0.55)`, opacity: Math.min(1, n) }} />;
};

export const Overlays: React.FC = () => {
  const { t } = useTime();
  const outro = tween(t, [VO.fs3 - 0.25, VO.fs3 + 0.25], [0, 1], EASE_IN_OUT);
  return (
    <AbsoluteFill>
      {/* HOOK + SETUP */}
      <Headline a={0.15} b={VO.lemas - 0.12} parts={[["Nampak "], ["tenang...", true]]} />
      <Headline a={VO.lemas - 0.08} b={VO.kolam1 - 0.12} parts={[["Ikan boleh "], ["LEMAS", true]]} size={84} />
      <Headline a={VO.kolam1} b={VO.siang1 - 0.1} parts={[["Kolam "], ["tanah", true], [" biasa"]]} />
      <Headline a={VO.siang1} b={VO.korang1 - 0.1} parts={[["Siang: semua "], ["okay", true]]} />
      <Pin a={VO.air1 - 0.05} b={VO.korang1 - 0.05} at={[500, 470]} off={[-260, -60]} text="air" />
      <Pin a={VO.ikan1 - 0.05} b={VO.korang1 - 0.05} at={[470, 590]} off={[-230, 90]} text="ikan" />
      <Pin a={VO.makanan1 - 0.05} b={VO.korang1 - 0.05} at={[940, 285]} off={[-120, -170]} text="makanan" />
      <Badge a={VO.okay - 0.05} b={VO.korang1 - 0.05} x={540} y={560} ok />
      {/* BAB 1 · OKSIGEN */}
      <Chip a={VO.korang1} b={VO.lepas1 - 0.2} text="BAB 1 · OKSIGEN" />
      <Headline a={VO.korang1} b={VO.siang2 - 0.08} parts={[["Korang "], ["tahu", true], [" tak?"]]} />
      <Headline a={VO.siang2} b={VO.tapi2 - 0.08} parts={[["Siang: alga "], ["buat O₂", true]]} />
      <Headline a={VO.tapi2} b={VO.bila - 0.08} parts={[["Malam: alga "], ["guna O₂", true]]} />
      <Headline a={VO.bila} b={VO.itulah1 - 0.08} parts={[["Subuh: O₂ "], ["paling rendah", true]]} />
      <Pin a={VO.alga1 - 0.05} b={VO.tapi2 - 0.1} at={[410, 360]} off={[180, -150]} text="alga" />
      <Pin a={VO.alga2 - 0.05} b={VO.bila - 0.1} at={[560, 395]} off={[170, -150]} text="alga + ikan guna O₂" />
      <IconChip a={VO.subuh1 - 0.1} b={VO.itulah1 - 0.05} x={540} y={470} icon={<IcClock />} text="5:00 pagi" />
      <Badge a={VO.tercungapcungap - 0.1} b={VO.hidupkan - 0.1} x={540} y={1180} ok={false} label="tercungap-cungap" />
      <Itulah a={VO.itulah1 - 0.05} b={VO.hidupkan - 0.1} text={"Oksigen jatuh\nwaktu subuh"} size={80} />
      <Headline a={VO.hidupkan} b={VO.lepas1 - 0.12} parts={[["Hidupkan "], ["kincir", true], [" awal"]]} />
      <Pin a={VO.kincir - 0.05} b={VO.lepas1 - 0.12} at={[330, 220]} off={[200, -120]} text="kincir air" />
      <Badge a={VO.jatuh2 - 0.4} b={VO.lepas1 - 0.12} x={540} y={1200} ok label="O₂ naik balik" />
      {/* BAB 2 · AMMONIA */}
      <Chip a={VO.lepas1} b={VO.panas - 0.2} text="BAB 2 · AMMONIA" />
      <Headline a={VO.lepas1} b={VO.air2 - 0.08} parts={[["Makanan lebih → "], ["ammonia", true]]} size={58} />
      <Pin a={VO.tenggelam + 0.4} b={VO.reput - 0.05} at={[520, 652]} off={[-40, 200]} text="makanan tak habis" />
      <Pin a={VO.reput} b={VO.jadi1 - 0.05} at={[520, 652]} off={[-40, 200]} text="reput" color={T.mud} textColor={T.paper} />
      <Pin a={VO.amm1 - 0.1} b={VO.air2 - 0.05} at={[470, 520]} off={[0, -260]} text="NH₃ ammonia" color="#7E57C2" textColor={T.paper} />
      <Headline a={VO.air2} b={VO.itulah2 - 0.08} parts={[["Air jernih ≠ "], ["selamat", true]]} />
      <IconChip a={VO.amm2 - 0.05} b={VO.itulah2 - 0.05} x={540} y={470} icon={<IcEye />} text="tak nampak dengan mata" size={38} />
      <Itulah a={VO.itulah2 - 0.05} b={VO.bagi - 0.1} text="Racun senyap" />
      <Headline a={VO.bagi} b={VO.panas - 0.12} parts={[["Bagi makan "], ["sikit-sikit", true]]} />
      <Badge a={VO.habiskan - 0.1} b={VO.panas - 0.12} x={540} y={1230} ok label="habis dimakan" />
      {/* BAB 3 · CUACA */}
      <Chip a={VO.panas} b={VO.satu1 - 0.2} text="BAB 3 · CUACA" />
      <Headline a={VO.panas} b={VO.suhu1 - 0.08} parts={[["Panas terik → "], ["hujan lebat", true]]} size={58} />
      <IconChip a={VO.terik - 0.1} b={VO.hujan - 0.05} x={300} y={640} icon={<IcTherm />} text="suhu ↑" />
      <Headline a={VO.suhu1} b={VO.itulah3 - 0.08} parts={[["Suhu & pH "], ["berubah mendadak", true]]} size={56} />
      <IconChip a={VO.suhu1 - 0.05} b={VO.itulah3 - 0.05} x={300} y={640} icon={<IcTherm c="#3D7DD8" />} text="suhu ↓" />
      <IconChip a={VO.ph1 - 0.05} b={VO.itulah3 - 0.05} x={700} y={640} icon={<span style={{ fontFamily: TOON, fontWeight: 700, color: "#7E57C2" }}>pH</span>} text="naik turun?" />
      <Itulah a={VO.itulah3 - 0.05} b={VO.satu1 - 0.12} text="Kejutan cuaca" />
      {/* MINI STORY */}
      <Headline a={VO.satu1} b={VO.ikan4 - 0.08} parts={[["Satu "], ["pagi", true], ["..."]]} />
      <Headline a={VO.ikan4} b={VO.malam3 - 0.08} parts={[["Ikan "], ["tak naik makan", true]]} />
      <Pin a={VO.terapung1 - 0.1} b={VO.malam3 - 0.08} at={[700, 300]} off={[-200, -170]} text="terapung" color={T.red} textColor={T.paper} />
      <Exclaim />
      <Headline a={VO.malam3} b={VO.masalahnya - 0.08} parts={[["Malam tadi... "], ["apa jadi?", true]]} />
      <QMarks />
      <Headline a={VO.masalahnya} b={VO.fs1 - 0.12} parts={[["Semua jadi waktu korang "], ["tidur", true]]} size={56} />
      <Zzz />
      {/* SOLUTION */}
      <Chip a={VO.fs1} b={VO.satu7 - 0.2} text="PENYELESAIAN" color="#00A6C8" />
      <Headline a={VO.fs1} b={VO.hantar - 0.12} parts={[["FishSpeak pantau "], ["24 jam", true]]} />
      <Pin a={VO.fs1 + 0.1} b={VO.hantar - 0.15} at={[350, 140]} off={[260, -90]} text="FishSpeak" color="#00A6C8" textColor={T.paper} />
      <ParamRow />
      <Headline a={VO.hantar} b={VO.jadi6 - 0.12} parts={[["Amaran terus ke "], ["telefon", true]]} />
      <Phone />
      <IconChip a={VO.amaran - 0.05} b={VO.jadi6 - 0.05} x={420} y={760} icon={<IcBell />} text="Amaran" color={T.red} textColor={T.paper} />
      <Headline a={VO.jadi6} b={VO.itulah4 - 0.08} parts={[["Sempat "], ["bertindak", true]]} />
      <Badge a={VO.sempat + 0.3} b={VO.itulah4 - 0.08} x={540} y={1200} ok label="kincir hidup awal" />
      <Itulah a={VO.itulah4 - 0.05} b={VO.satu7 - 0.12} text="FishSpeak" size={110} />
      {/* PAYOFF */}
      <Headline a={VO.satu7} b={VO.fs3 - 0.2} parts={[["Satu kolam, satu "], ["teman digital", true]]} size={58} />
      <OxyMeter />
      {/* OUTRO: brand card over the world */}
      {outro > 0 && (
        <AbsoluteFill style={{ background: `rgba(7,28,53,${0.55 * outro})` }}>
          <div style={{ position: "absolute", top: 470, left: 110, right: 110, opacity: outro, transform: `translateY(${(1 - outro) * 60}px) scale(${0.92 + 0.08 * outro})`, background: T.paper, borderRadius: 48, padding: "50px 40px 44px", display: "flex", flexDirection: "column", alignItems: "center", boxShadow: "0 30px 60px rgba(0,0,0,0.35)" }}>
            <Img src={staticFile("logo.png")} style={{ width: 470 }} />
            <div style={{ marginTop: 26, fontFamily: TOON, fontWeight: 700, fontSize: 52, color: T.ink, textAlign: "center", lineHeight: 1.1 }}>
              Teman digital untuk <span style={{ color: T.orange }}>farm anda</span>
            </div>
            <div style={{ marginTop: 22, fontFamily: TOON, fontWeight: 500, fontSize: 28, color: "#6A7F95", letterSpacing: 1 }}>Powered by Pacton Technologies</div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
