import React from "react";
import { Composition } from "remotion";
import { Film, DURATION } from "./Film";
import { FPS } from "./brand";
export const RemotionRoot: React.FC = () => (
  <Composition id="NantiMakAjar" component={Film} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURATION * FPS)} />
);
