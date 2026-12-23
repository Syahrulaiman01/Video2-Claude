import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { Footage } from "./components/Footage";
import { Look } from "./components/Look";
import { Chrome, DataCards, Hook, LowerThird, Outro } from "./components/Graphics";
import { Subtitles } from "./components/Subtitles";

export const Film: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Footage />
    <Look />
    <Hook />
    <LowerThird />
    <DataCards />
    <Chrome />
    <Subtitles />
    <Outro />
    {withAudio && <Audio src={staticFile("mix.wav")} />}
  </AbsoluteFill>
);
