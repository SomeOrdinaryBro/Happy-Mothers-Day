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

export default function Slide06_HeartOfFamily({ onAdvance }: Props) {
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
          Beyond being a teacher, you have also been the heart of your family.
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
          You cared for everyone. You raised your children.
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
          You gave your time, your energy, your patience, and your love, often without asking for anything in return.
        </motion.p>
      </LetterCard>

      <DelayedReveal delay={BUTTON_DELAY_MS} style={{ marginTop: "32px" }}>
        <ContinueButton onClick={onAdvance} />
      </DelayedReveal>
    </div>
  );
}
