import React from "react";
import { DURATION_S } from "../theme";
import { VO } from "../timing";
import { SignatureOutro } from "../components/SignatureOutro";

/** Scene 9 — navy signature outro. */
export const S09Outro: React.FC = () => (
  <SignatureOutro impact={VO.fishspeak2} tagline="Teman Digital Untuk Farm Anda." taglineAt={VO.teman - 0.05} end={DURATION_S} accentWords={[1]} />
);
