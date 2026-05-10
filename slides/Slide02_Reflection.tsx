"use client";

import { motion } from "framer-motion";
import { slideContent, slideLine } from "@/lib/motion";
import ContinueButton from "@/components/ContinueButton";
import DelayedReveal from "@/components/DelayedReveal";

interface Props {
  onAdvance: () => void;
}

// Timing breakdown:
// delayChildren=0.25s, stagger=0.18s × 3 lines → last line starts at 0.25+0.36=0.61s, settles 0.61+0.6=1.21s
// Punchline separate: delay=1.55s, duration=0.7s → settles at 2.25s
// Button: appears 600ms after punchline settles → 2850ms
const BUTTON_DELAY_MS = 2850;

export default function Slide02_Reflection({ onAdvance }: Props) {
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
          gap: "4px",
        }}
      >
        <motion.p
          variants={slideLine}
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 500,
            fontSize: "clamp(22px, 5.5vw, 34px)",
            lineHeight: 1.35,
            color: "var(--plum)",
            margin: 0,
          }}
        >
          Some people teach lessons from books.
        </motion.p>

        <motion.p
          variants={slideLine}
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 500,
            fontSize: "clamp(22px, 5.5vw, 34px)",
            lineHeight: 1.35,
            color: "var(--plum)",
            margin: 0,
          }}
        >
          Some people teach through patience, sacrifice,
        </motion.p>

        <motion.p
          variants={slideLine}
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 500,
            fontSize: "clamp(22px, 5.5vw, 34px)",
            lineHeight: 1.35,
            color: "var(--plum)",
            margin: 0,
          }}
        >
          strength, and love.
        </motion.p>
      </motion.div>

      {/* Punchline — separate motion element, beats in after the three lines settle */}
      <motion.p
        initial={{ opacity: 0, y: 10, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 1.55, duration: 0.7, ease: "easeOut" }}
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "clamp(24px, 6vw, 38px)",
          lineHeight: 1.3,
          color: "var(--plum)",
          margin: 0,
          marginTop: "28px",
        }}
      >
        You have done both.
      </motion.p>

      {/* Button only enters the DOM after its delay — never intercepts earlier taps */}
      <DelayedReveal delay={BUTTON_DELAY_MS} style={{ marginTop: "48px" }}>
        <ContinueButton onClick={onAdvance} />
      </DelayedReveal>
    </div>
  );
}
