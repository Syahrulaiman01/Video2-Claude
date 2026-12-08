import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { C } from "./theme";
import { SCENES } from "./timing";
import { Scene } from "./components/Scene";
import { S01Hook } from "./scenes/S01Hook";
import { S02Reality } from "./scenes/S02Reality";
import { S03Routine } from "./scenes/S03Routine";
import { S04Barrier } from "./scenes/S04Barrier";
import { S05Reveal } from "./scenes/S05Reveal";
import { S06Ecosystem } from "./scenes/S06Ecosystem";
import { S07OneStep } from "./scenes/S07OneStep";
import { S08Message } from "./scenes/S08Message";
import { S09Outro } from "./scenes/S09Outro";
import { Subtitles } from "./components/Subtitles";

const LIST: [keyof typeof SCENES, string, React.FC][] = [
  ["s1", "01 Hook", S01Hook],
  ["s2", "02 Reality", S02Reality],
  ["s3", "03 Daily routine", S03Routine],
  ["s4", "04 Technology barrier", S04Barrier],
  ["s5", "05 FishSpeak reveal", S05Reveal],
  ["s6", "06 Ecosystem", S06Ecosystem],
  ["s7", "07 One small step", S07OneStep],
  ["s8", "08 Brand message", S08Message],
  ["s9", "09 Signature outro", S09Outro],
];

export const FishSpeak: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => (
  <AbsoluteFill style={{ background: C.navy }}>
    {LIST.map(([k, name, Comp]) => (
      <Scene key={k} from={SCENES[k][0]} to={SCENES[k][1]} name={name}>
        <Comp />
      </Scene>
    ))}
    <Scene from={0} to={48} name="Subtitles">
      <Subtitles />
    </Scene>
    {withAudio && <Audio src={staticFile("mix.wav")} />}
  </AbsoluteFill>
);
