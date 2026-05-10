"use client";

import { motion } from "framer-motion";
import { slideLine } from "@/lib/motion";
import LetterCard from "@/components/LetterCard";
import ContinueButton from "@/components/ContinueButton";
import DelayedReveal from "@/components/DelayedReveal";

interface Props {
  onAdvance: () => void;
}

// 4 items: delayChildren 0.25 + stagger 0.18×3 = 0.79s start → settles 1.39s → button 600ms later
const BUTTON_DELAY_MS = 2000;

export default function Slide04_DearAmma({ onAdvance }: Props) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
      <LetterCard>
        <motion.p
          variants={slideLine}
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: "clamp(26px, 6vw, 32px)",
            lineHeight: 1.3,
            color: "var(--plum)",
            margin: 0,
            marginBottom: "22px",
          }}
        >
          Dear Amma,
        </motion.p>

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
          Happy Mother&rsquo;s Day.
        </motion.p>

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
          I wanted to take a moment to wish you in a way that felt more thoughtful than a simple message.
        </motion.p>

        <motion.p
          variants={slideLine}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(15px, 3.5vw, 17px)",
            lineHeight: 1.7,
            color: "var(--text)",
            margin: 0,
          }}
        >
          You are someone I have always valued deeply, and I wanted this day to remind you how much your love, care, and strength mean.
        </motion.p>
      </LetterCard>

      <DelayedReveal delay={BUTTON_DELAY_MS} style={{ marginTop: "32px" }}>
        <ContinueButton onClick={onAdvance} />
      </DelayedReveal>
    </div>
  );
}
