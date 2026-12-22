import React from "react";
import { Composition } from "remotion";
import { Video, DURATION } from "./Video";
import { FPS } from "./brand";
export const RemotionRoot: React.FC = () => (
  <Composition id="DahBerkaliTaubat" component={Video} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURATION * FPS)} />
);
