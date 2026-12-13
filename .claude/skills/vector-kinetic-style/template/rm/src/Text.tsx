// Top text block: the spoken line (word-timed, keyword colours), then Arabic text and its source.
import React from "react";
import { AbsoluteFill } from "remotion";
import { lin } from "./brand";
import { ease } from "./kit";
import LJ from "./lines.json";
import TJ from "./timing.json";
const T = TJ as unknown as Record<string, number>;
const L = LJ as [number, string, number][][];
const COL = ["#ffffff", "#ff6b6b", "#ffc94a"];
const GLOW = ["0 3px 14px rgba(0,0,0,0.55)", "0 0 22px rgba(255,90,90,0.45), 0 3px 14px rgba(0,0,0,0.5)", "0 0 22px rgba(255,201,74,0.5), 0 3px 14px rgba(0,0,0,0.5)"];

export const Lines: React.FC<{ t: number }> = ({ t }) => {
  if (t > T.outro + 0.2) return null;
  let i = -1;
  for (let k = 0; k < L.length; k++) {
    const st = L[k][0][0] - 0.18, en = k + 1 < L.length ? L[k + 1][0][0] - 0.18 : T.outro;
    if (t >= st && t < en) { i = k; break; }
  }
  if (i < 0) return null;
  const ph = L[i], st = ph[0][0] - 0.18, en = i + 1 < L.length ? L[i + 1][0][0] - 0.18 : T.outro;
  const k0 = lin(t, st, st + 0.3, 0, 1, ease), k1 = 1 - lin(t, en - 0.16, en, 0, 1);
  const long = ph.length > 14;
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 170, textAlign: "center", opacity: Math.min(0.999, k0 * k1), transform: `translateY(${(1 - k0) * 18}px)` }}>
      {ph.map(([a, w, key], j) => {
        const on = lin(t, a - 0.06, a + 0.16, 0, 1);
        return <span key={j} style={{ display: "inline-block", margin: "0 8px", fontFamily: "Jakarta, Amiri", fontWeight: 800, fontSize: long ? 48 : 54, lineHeight: 1.28, color: COL[key],
          opacity: 0.3 + 0.7 * on, transform: `translateY(${(1 - on) * 6}px)`, textShadow: GLOW[key] }}>{w}</span>;
      })}
    </div>
  );
};

const REFS: [number, number, string, string][] = [
  [16.55, 21.3, "إِنَّ اللَّهَ إِذَا أَحَبَّ قَوْمًا ابْتَلَاهُمْ", "HR at-Tirmizi (2396), hasan"],
  [31.4, 39.35, "", "Rujuk maksud: Surah al-Fajr 89:15–17"],
  [39.8, 46.8, "رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ", "Surah al-Baqarah 2:286"],
  [47.2, 50.7, "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ", "Doa Nabi ﷺ · HR at-Tirmizi (2140)"],
  [52.95, 55.25, "إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ", "Surah Yusuf 12:86"],
  [59.25, 62.15, "", "Nabi ﷺ juga pernah menangis · HR al-Bukhari (1303)"],
  [71.0, 75.1, "إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُم بِغَيْرِ حِسَابٍ", "Surah az-Zumar 39:10"],
];
export const Refs: React.FC<{ t: number }> = ({ t }) => (
  <>{REFS.map(([a, b, ar, src], i) => {
    if (t < a || t > b + 0.4) return null;
    const k = lin(t, a, a + 0.6, 0, 1, ease), o = k * (1 - lin(t, b, b + 0.35, 0, 1));
    return (
      <div key={i} style={{ position: "absolute", left: 60, right: 60, top: ar ? 470 : 500, textAlign: "center", opacity: Math.min(0.999, o), transform: `translateY(${(1 - k) * 12}px)` }}>
        {ar && <div dir="rtl" style={{ fontFamily: "Amiri", fontWeight: 400, fontSize: 50, lineHeight: 1.5, color: "#fff3d6", textShadow: "0 0 18px rgba(255,220,150,0.35), 0 3px 12px rgba(0,0,0,0.6)" }}>{ar}</div>}
        <div style={{ fontFamily: "Jakarta, Amiri", fontWeight: 700, fontSize: 28, letterSpacing: "0.04em", color: "#8fe3d0", marginTop: 4, textShadow: "0 2px 10px rgba(0,0,0,0.7)" }}>{src}</div>
      </div>
    );
  })}</>
);
// readability scrim behind the top text block
export const Scrim: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ pointerEvents: "none", opacity: 1 - lin(t, T.outro - 0.2, T.outro + 0.3, 0, 1),
    background: "linear-gradient(180deg, rgba(6,10,22,0.62) 0%, rgba(6,10,22,0.42) 22%, rgba(6,10,22,0) 36%)" }} />
);
