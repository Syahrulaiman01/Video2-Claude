import React from "react";
import { Composition } from "remotion";
import { Video, DURATION } from "./Video";
import { FPS, W, H } from "./brand";
export const RemotionRoot: React.FC = () => (
  <Composition id="SantuyPostMatch" component={Video} width={W} height={H} fps={FPS} durationInFrames={Math.round(DURATION * FPS)} defaultProps={{ audio: true }} />
);
