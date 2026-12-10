import React from "react";
import { DURATION_S } from "../theme";
import { VO } from "../timing";
import { SignatureOutro } from "../components/SignatureOutro";

/** Scene 9 — FishSpeak signature outro. */
export const S09Outro: React.FC = () => (
  <SignatureOutro impact={VO.fishspeak2} tagline="Your Digital Farming Companion." taglineAt={VO.your - 0.05} end={DURATION_S} />
);
