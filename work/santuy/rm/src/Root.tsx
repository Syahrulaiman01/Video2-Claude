import React from "react";
import { Composition } from "remotion";
import { Video, DURATION } from "./Video";
import { FPS, W, H } from "./brand";
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="SantuyOpener" component={Video} width={W} height={H} fps={FPS} durationInFrames={Math.round(DURATION * FPS)} defaultProps={{ audio: true }} />
    <Composition id="SantuyOpenerPortrait" component={Video} width={H} height={W} fps={FPS} durationInFrames={Math.round(DURATION * FPS)} defaultProps={{ audio: true }} />
  </>
);
