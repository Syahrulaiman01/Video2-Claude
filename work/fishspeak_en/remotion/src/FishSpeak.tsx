import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { C } from "./theme";
import { SCENES } from "./timing";
import { Scene } from "./components/Scene";
import { S01Hook } from "./scenes/S01Hook";
import { S02Reality } from "./scenes/S02Reality";
import { S03Worries } from "./scenes/S03Worries";
import { S04Connection } from "./scenes/S04Connection";
import { S05Digital } from "./scenes/S05Digital";
import { S06Reveal } from "./scenes/S06Reveal";
import { S07Support } from "./scenes/S07Support";
import { S08Future } from "./scenes/S08Future";
import { S09Outro } from "./scenes/S09Outro";
import { Subtitles } from "./components/Subtitles";

const LIST: [keyof typeof SCENES, string, React.FC][] = [
  ["s1", "01 Hook", S01Hook],
  ["s2", "02 Reality", S02Reality],
  ["s3", "03 Worries", S03Worries],
  ["s4", "04 Connection", S04Connection],
  ["s5", "05 New perspective", S05Digital],
  ["s6", "06 Meet FishSpeak", S06Reveal],
  ["s7", "07 Human + technology", S07Support],
  ["s8", "08 Farm smarter", S08Future],
  ["s9", "09 Signature outro", S09Outro],
];

export const FishSpeak: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => (
  <AbsoluteFill style={{ background: C.navy }}>
    {LIST.map(([k, name, Comp]) => (
      <Scene key={k} from={SCENES[k][0]} to={SCENES[k][1]} name={name}>
        <Comp />
      </Scene>
    ))}
    <Scene from={0} to={43} name="Subtitles">
      <Subtitles />
    </Scene>
    {withAudio && <Audio src={staticFile("mix.wav")} />}
  </AbsoluteFill>
);
