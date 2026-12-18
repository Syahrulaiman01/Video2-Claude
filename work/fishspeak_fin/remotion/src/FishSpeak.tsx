import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { C, DURATION_S } from "./theme";
import { SC } from "./sceneTimes";
import { Scene } from "./components/Scene";
import { ReportBg } from "./components/Report";
import { Particles } from "./components/Particles";
import { Subtitles } from "./components/Subtitles";
import { S1Hook, S2Reveal, S3Platform, S4Monitor, S5WhatsApp, S6Flow, S7Benefits, S8CTA, S9Outro } from "./scenes/Scenes";

const LIST: [keyof typeof SC, string, React.FC][] = [
  ["s1", "01 Ke mana duit ladang", S1Hook],
  ["s2", "02 Akses percuma", S2Reveal],
  ["s3", "03 Semua rekod satu platform", S3Platform],
  ["s4", "04 Pantau lebih jelas", S4Monitor],
  ["s5", "05 Rekod melalui WhatsApp", S5WhatsApp],
  ["s6", "06 Hantar pilih direkodkan", S6Flow],
  ["s7", "07 Mudah tersusun jelas", S7Benefits],
  ["s8", "08 Daftar percuma", S8CTA],
  ["s9", "09 Signature outro", S9Outro],
];

export const FishSpeak: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => (
  <AbsoluteFill style={{ background: C.navy }}>
    <Scene from={0} to={DURATION_S} name="Background">
      <ReportBg grid={0.06} />
      <Particles count={45} seed="bg" color={C.cyan} opacity={0.35} speed={16} />
    </Scene>
    {LIST.map(([k, name, Comp]) => (
      <Scene key={k} from={SC[k][0]} to={SC[k][1]} name={name}>
        <Comp />
      </Scene>
    ))}
    <Scene from={0} to={DURATION_S} name="Subtitles">
      <Subtitles />
    </Scene>
    {withAudio && <Audio src={staticFile("mix.wav")} />}
  </AbsoluteFill>
);
