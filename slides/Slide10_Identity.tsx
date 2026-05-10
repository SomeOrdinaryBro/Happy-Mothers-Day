"use client";

import { motion } from "framer-motion";
import ContinueButton from "@/components/ContinueButton";
import DelayedReveal from "@/components/DelayedReveal";

interface Props {
  onAdvance: () => void;
}

// Lines 1–4: start at 0.2, 0.6, 1.0, 1.4s — line 4 settles at 2.0s
// Line 5: delay 2.6s (600ms after line 4 settles), duration 0.7s → settles 3.3s
// Button: 800ms after line 5 settles → 4100ms
const BUTTON_DELAY_MS = 4100;

const identityLines = ["A teacher.", "A mother.", "A guide.", "A woman of strength."];

export default function Slide10_Identity({ onAdvance }: Props) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        width: "100%",
        gap: "8px",
      }}
    >
      {identityLines.map((text, i) => (
        <motion.p
          key={text}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + i * 0.4, duration: 0.6, ease: "easeOut" }}
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 500,
            fontSize: "clamp(32px, 7vw, 40px)",
            lineHeight: 1.4,
            color: "var(--plum)",
            margin: 0,
          }}
        >
          {text}
        </motion.p>
      ))}

      <motion.p
        initial={{ opacity: 0, y: 14, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 2.6, duration: 0.7, ease: "easeOut" }}
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontWeight: 500,
          fontSize: "clamp(26px, 5.5vw, 32px)",
          lineHeight: 1.5,
          color: "var(--gold)",
          maxWidth: "28ch",
          margin: "16px 0 0",
        }}
      >
        A superwoman in every real sense of the word.
      </motion.p>

      <DelayedReveal delay={BUTTON_DELAY_MS} style={{ marginTop: "32px" }}>
        <ContinueButton onClick={onAdvance} />
      </DelayedReveal>
    </div>
  );
}
