"use client";

import { motion, useReducedMotion } from "framer-motion";
import ContinueButton from "@/components/ContinueButton";
import DelayedReveal from "@/components/DelayedReveal";

interface Props {
  onAdvance: () => void;
}

// Line 1: delay 0.25s → settles 0.85s
// Line 2: delay 0.43s → settles 1.03s
// Punchline: delay 1.03 + 0.6 = 1.63s → settles 2.23s
// Underline: delay 1.63 + 0.4 = 2.03s, duration 0.8s → settles 2.83s
// Button: 2.83 + 1.4 = 4.23s
const PUNCHLINE_DELAY = 1.63;
const UNDERLINE_DELAY = 2.03;

export default function Slide17_Remembered({ onAdvance }: Props) {
  const prefersReducedMotion = useReducedMotion();
  const buttonDelay = prefersReducedMotion ? 1200 : 4230;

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
      <motion.p
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: prefersReducedMotion ? 0.1 : 0.25,
          duration: prefersReducedMotion ? 0.3 : 0.6,
          ease: "easeOut",
        }}
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "clamp(20px, 4.5vw, 26px)",
          color: "var(--text-muted)",
          lineHeight: 1.5,
          margin: 0,
          marginBottom: "6px",
        }}
      >
        Some women are remembered for what they said.
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: prefersReducedMotion ? 0.2 : 0.43,
          duration: prefersReducedMotion ? 0.3 : 0.6,
          ease: "easeOut",
        }}
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "clamp(20px, 4.5vw, 26px)",
          color: "var(--text-muted)",
          lineHeight: 1.5,
          margin: 0,
          marginBottom: "32px",
        }}
      >
        Some are remembered for what they gave.
      </motion.p>

      {/* Punchline + underline in a positioned container */}
      <div style={{ position: "relative", maxWidth: "22ch", margin: "0 auto" }}>
        <motion.p
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: prefersReducedMotion ? 0.3 : PUNCHLINE_DELAY,
            duration: prefersReducedMotion ? 0.3 : 0.7,
            ease: "easeOut",
          }}
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: "clamp(28px, 7vw, 42px)",
            color: "var(--plum)",
            letterSpacing: "-0.005em",
            lineHeight: 1.2,
            margin: 0,
          }}
        >
          You are remembered for both.
        </motion.p>

        {/* Gold underline — draws left to right after punchline appears */}
        <motion.div
          initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            delay: prefersReducedMotion ? 0 : UNDERLINE_DELAY,
            duration: prefersReducedMotion ? 0 : 0.8,
            ease: [0.65, 0, 0.35, 1],
          }}
          style={{
            position: "absolute",
            bottom: -6,
            left: 0,
            right: 0,
            height: "1.5px",
            backgroundColor: "var(--gold)",
            transformOrigin: "left",
          }}
        />
      </div>

      <DelayedReveal delay={buttonDelay} style={{ marginTop: "48px" }}>
        <ContinueButton onClick={onAdvance} />
      </DelayedReveal>
    </div>
  );
}
