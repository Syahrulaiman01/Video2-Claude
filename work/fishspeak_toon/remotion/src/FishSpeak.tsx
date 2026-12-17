import "./fonts";
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { C, DURATION_S, tween } from "./theme";
import { VO } from "./timing";
import { lookAt } from "./story";
import { camAt, SCREEN_C } from "./camera";
import { Scene, useTime } from "./components/Scene";
import { Sky, WeatherFx } from "./components/Sky";
import { World } from "./components/World";
import { Lights, Overlays } from "./components/Overlays";
import { Subtitles } from "./components/Subtitles";
import { win } from "./components/kf";

/** One persistent toon world: the camera moves, the time of day changes, the story is told on top of it. */
const Stage: React.FC = () => {
  const { t } = useTime();
  const cam = camAt(t);
  const L = lookAt(t);
  const flash = win(t, VO.malam3 - 0.1, VO.masalahnya, 0.35, 0.4); // flashback treatment
  const intro = tween(t, [0, 0.5], [0, 1]);
  const tf = `translate(${SCREEN_C.x - cam.x * cam.z}px, ${SCREEN_C.y - cam.y * cam.z}px) scale(${cam.z})`;
  return (
    <AbsoluteFill style={{ opacity: intro }}>
      <Sky />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1000, height: 900, transformOrigin: "0 0", transform: tf, filter: `saturate(${1 - 0.45 * flash}) sepia(${0.25 * flash})` }}>
        <World />
      </div>
      <AbsoluteFill style={{ background: L.tint, opacity: L.tintA, mixBlendMode: "multiply" }} />
      <Lights />
      <WeatherFx />
      {flash > 0 && <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(10,8,30,0.75) 100%)", opacity: flash }} />}
      <Overlays />
    </AbsoluteFill>
  );
};

export const FishSpeak: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => (
  <AbsoluteFill style={{ background: C.navy }}>
    <Scene from={0} to={DURATION_S} name="World + story">
      <Stage />
    </Scene>
    <Scene from={0} to={DURATION_S} name="Subtitles">
      <Subtitles />
    </Scene>
    {withAudio && <Audio src={staticFile("mix.wav")} />}
  </AbsoluteFill>
);
