"use client";

import { motion } from "framer-motion";
import { slideLine } from "@/lib/motion";
import LetterCard from "@/components/LetterCard";
import ContinueButton from "@/components/ContinueButton";
import DelayedReveal from "@/components/DelayedReveal";

interface Props {
  onAdvance: () => void;
}

// 3 items: last starts 0.61s → settles 1.21s → button 600ms later
const BUTTON_DELAY_MS = 1850;

export default function Slide09_Appreciated({ onAdvance }: Props) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
      <LetterCard>
        <motion.p
          variants={slideLine}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(15px, 3.5vw, 17px)",
            lineHeight: 1.7,
            color: "var(--text)",
            margin: 0,
            marginBottom: "14px",
          }}
        >
          I hope today reminds you that you are appreciated.
        </motion.p>

        <motion.p
          variants={slideLine}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(15px, 3.5vw, 17px)",
            lineHeight: 1.7,
            color: "var(--text)",
            margin: 0,
            marginBottom: "4px",
          }}
        >
          Not just for what you have done,
        </motion.p>

        <motion.p
          variants={slideLine}
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "clamp(16px, 3.8vw, 20px)",
            lineHeight: 1.6,
            color: "var(--plum)",
            margin: 0,
          }}
        >
          but for who you are.
        </motion.p>
      </LetterCard>

      <DelayedReveal delay={BUTTON_DELAY_MS} style={{ marginTop: "32px" }}>
        <ContinueButton onClick={onAdvance} />
      </DelayedReveal>
    </div>
  );
}
