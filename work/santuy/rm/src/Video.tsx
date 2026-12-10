import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FPS, useFonts, lin, EI } from "./brand";
import { Background, Wipe, Fade } from "./kit";
import { S1, S2, S3, S7, S8, Lineup, MD, XD, WD } from "./Scenes";
import TT from "./timing.json";

export const DURATION = TT.END;

export const Video: React.FC<{ audio?: boolean }> = ({ audio = true }) => {
  useFonts();
  const t = useCurrentFrame() / FPS;
  const inn = (a: number, b: number) => t >= a && t < b;
  const s7out = lin(t, TT.S8 - 0.45, TT.S8 + 0.05, 1, 0, EI);
  const s8in = lin(t, TT.S8 - 0.1, TT.S8 + 0.45, 0, 1);
  const end = lin(t, TT.END - 0.6, TT.END - 0.05, 1, 0, EI);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ opacity: end }}>
        <Background t={t} pinkAmt={t > TT.S8 - 0.5 ? 1 : 0.4} court={t < TT.S8 ? 1 : 0} />
        {inn(0, TT.S2) && <S1 t={t} />}
        {inn(TT.S2, TT.S3) && <S2 t={t} />}
        {inn(TT.S3, TT.S4) && <S3 t={t} />}
        {inn(TT.S4, TT.S5) && <Lineup t={t} start={TT.S4} end={TT.S5} title="Men's Doubles" prefix="MD" times={TT.MD} matches={MD} />}
        {inn(TT.S5, TT.S6) && <Lineup t={t} start={TT.S5} end={TT.S6} title="Mixed Doubles" prefix="XD" times={TT.XD} matches={XD} />}
        {inn(TT.S6, TT.S7) && <Lineup t={t} start={TT.S6} end={TT.S7} title="Women's Doubles" prefix="WD" times={TT.WD} matches={WD} />}
        {inn(TT.S7, TT.S8 + 0.1) && <Fade o={s7out}><S7 t={t} /></Fade>}
        {inn(TT.S8 - 0.1, TT.END) && <Fade o={s8in}><S8 t={t} /></Fade>}
        {[TT.S2, TT.S3, TT.S4, TT.S5, TT.S6, TT.S7].map((w) => <Wipe key={w} t={t} at={w} />)}
      </AbsoluteFill>
      {audio && <Audio src={staticFile("mix.wav")} />}
    </AbsoluteFill>
  );
};
