import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { Footage } from "./components/Footage";
import { Look } from "./components/Look";
import { Chapters, Closing, DataCards, FadeIn, LowerThird, MapAceh, Outro, TeamWall, TitleCard } from "./components/Graphics";
import { Subtitles } from "./components/Subtitles";

export const Film: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Footage />
    <Look />
    <TitleCard />
    <Chapters />
    <LowerThird />
    <DataCards />
    <TeamWall />
    <MapAceh />
    <Closing />
    <Outro />
    <Subtitles />
    <FadeIn />
    {withAudio && <Audio src={staticFile("mix.wav")} />}
  </AbsoluteFill>
);
