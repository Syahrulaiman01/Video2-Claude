import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FPS, useFonts, lin, EI } from "./brand";
import { Background, Wipe, Fade } from "./kit";
import { S1, S2, S3, S4, S5, S6, S7, S8, S9, S10 } from "./Scenes";
import TT from "./timing.json";

export const DURATION = TT.END;

export const Video: React.FC<{ audio?: boolean }> = ({ audio = true }) => {
  useFonts();
  const t = useCurrentFrame() / FPS;
  const inn = (a: number, b: number) => t >= a && t < b;
  const s9out = lin(t, TT.S10 - 0.45, TT.S10 + 0.05, 1, 0, EI);
  const s10in = lin(t, TT.S10 - 0.1, TT.S10 + 0.45, 0, 1);
  const end = lin(t, TT.END - 0.5, TT.END - 0.02, 1, 0, EI);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ opacity: end }}>
        <Background t={t} pinkAmt={0.6} court={t < TT.S10 ? 1 : 0} glowY={40} />
        {inn(0, TT.S2) && <S1 t={t} />}
        {inn(TT.S2, TT.S3) && <S2 t={t} />}
        {inn(TT.S3, TT.S4) && <S3 t={t} />}
        {inn(TT.S4, TT.S5) && <S4 t={t} />}
        {inn(TT.S5, TT.S6) && <S5 t={t} />}
        {inn(TT.S6, TT.S7) && <S6 t={t} />}
        {inn(TT.S7, TT.S8) && <S7 t={t} />}
        {inn(TT.S8, TT.S9) && <S8 t={t} />}
        {inn(TT.S9, TT.S10 + 0.1) && <Fade o={s9out}><S9 t={t} /></Fade>}
        {inn(TT.S10 - 0.1, TT.END) && <Fade o={s10in}><S10 t={t} /></Fade>}
        {TT.CUTS.map((w) => <Wipe key={w} t={t} at={w} />)}
      </AbsoluteFill>
      {audio && <Audio src={staticFile("mix.wav")} />}
    </AbsoluteFill>
  );
};
