"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { slideLine } from "@/lib/motion";
import LetterCard from "@/components/LetterCard";
import ContinueButton from "@/components/ContinueButton";
import DelayedReveal from "@/components/DelayedReveal";

interface Props {
  onAdvance: () => void;
}

// Emphasis lines use 0.8s duration. Last emphasis (item 3) starts at 0.61s → settles 1.41s → button 600ms later
const BUTTON_DELAY_MS = 2100;

const slideLineEmphasis: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function Slide08_LikeMyMother({ onAdvance }: Props) {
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
          To me, you have always been more than just someone I respected.
        </motion.p>

        <motion.p
          variants={slideLineEmphasis}
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "clamp(16px, 3.8vw, 20px)",
            lineHeight: 1.6,
            color: "var(--plum)",
            margin: 0,
            marginBottom: "6px",
          }}
        >
          I saw you like my own mother.
        </motion.p>

        <motion.p
          variants={slideLineEmphasis}
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "clamp(16px, 3.8vw, 20px)",
            lineHeight: 1.6,
            color: "var(--plum)",
            margin: 0,
            marginBottom: "14px",
          }}
        >
          And I still do.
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
          Life may change, people may take different paths. Love and respect like that do not simply go away.
        </motion.p>
      </LetterCard>

      <DelayedReveal delay={BUTTON_DELAY_MS} style={{ marginTop: "32px" }}>
        <ContinueButton onClick={onAdvance} />
      </DelayedReveal>
    </div>
  );
}
