"use client";

import { motion } from "framer-motion";
import { slideContent, slideLine } from "@/lib/motion";
import ContinueButton from "@/components/ContinueButton";
import DelayedReveal from "@/components/DelayedReveal";

interface Props {
  onAdvance: () => void;
}

// delayChildren=0.25s, stagger=0.18s × 3 items → last item starts 0.25+0.36=0.61s, settles 1.21s
// Button: 600ms after last item settles → 1900ms
const BUTTON_DELAY_MS = 1900;

export default function Slide03_LetterIntro({ onAdvance }: Props) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        width: "100%",
      }}
    >
      <motion.div
        variants={slideContent}
        initial="hidden"
        animate="visible"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0,
        }}
      >
        <motion.span
          variants={slideLine}
          style={{
            fontFamily: "var(--font-ui)",
            fontSize: "10.5px",
            fontWeight: 500,
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            color: "var(--gold)",
            display: "block",
            marginBottom: "28px",
          }}
        >
          CHAPTER ONE
        </motion.span>

        <motion.h2
          variants={slideLine}
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: "clamp(30px, 7vw, 44px)",
            lineHeight: 1.2,
            color: "var(--plum)",
            margin: 0,
            marginBottom: "18px",
          }}
        >
          What follows is a letter.
        </motion.h2>

        <motion.p
          variants={slideLine}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(15px, 3.5vw, 17px)",
            color: "var(--text-muted)",
            lineHeight: 1.6,
            maxWidth: "32ch",
            margin: 0,
          }}
        >
          Written with care, for someone who has given so much.
        </motion.p>
      </motion.div>

      {/* Button only enters the DOM after its delay */}
      <DelayedReveal delay={BUTTON_DELAY_MS} style={{ marginTop: "48px" }}>
        <ContinueButton onClick={onAdvance} />
      </DelayedReveal>
    </div>
  );
}
