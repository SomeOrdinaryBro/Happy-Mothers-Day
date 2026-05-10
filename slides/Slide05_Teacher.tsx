"use client";

import { motion } from "framer-motion";
import { slideLine } from "@/lib/motion";
import LetterCard from "@/components/LetterCard";
import ContinueButton from "@/components/ContinueButton";
import DelayedReveal from "@/components/DelayedReveal";

interface Props {
  onAdvance: () => void;
}

// 4 items: last starts 0.79s → settles 1.39s → button 600ms later
const BUTTON_DELAY_MS = 2000;

export default function Slide05_Teacher({ onAdvance }: Props) {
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
          You were a teacher for so many years.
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
          But your impact was never only inside a classroom.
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
          You taught children, guided them, shaped them, and helped them become better people.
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
          That kind of influence does not disappear. It stays in the lives of everyone you touched.
        </motion.p>
      </LetterCard>

      <DelayedReveal delay={BUTTON_DELAY_MS} style={{ marginTop: "32px" }}>
        <ContinueButton onClick={onAdvance} />
      </DelayedReveal>
    </div>
  );
}
