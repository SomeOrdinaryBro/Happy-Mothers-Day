"use client";

import { motion, useReducedMotion } from "framer-motion";
import ContinueButton from "@/components/ContinueButton";
import DelayedReveal from "@/components/DelayedReveal";

interface Props {
  onAdvance: () => void;
}

// Lead: delay 0.25s, duration 0.9s → settles 1.15s
// "May you..." lines: 350ms stagger starting 350ms after lead settles
//   Line 1: delay 1.5s → settles 2.1s
//   Line 2: delay 1.85s → settles 2.45s
//   Line 3: delay 2.2s → settles 2.8s
// Button: 2.8 + 0.6 = 3.4s
const MAY_YOU_LINES = [
  "May you feel appreciated.",
  "May you feel celebrated.",
  "May you feel seen.",
];

export default function Slide16_MayYouFeel({ onAdvance }: Props) {
  const prefersReducedMotion = useReducedMotion();
  const buttonDelay = prefersReducedMotion ? 1200 : 3400;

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
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: prefersReducedMotion ? 0.1 : 0.25,
          duration: prefersReducedMotion ? 0.3 : 0.9,
          ease: "easeOut",
        }}
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 500,
          fontSize: "clamp(24px, 6vw, 36px)",
          color: "var(--plum)",
          lineHeight: 1.3,
          maxWidth: "24ch",
          margin: 0,
          marginBottom: "36px",
        }}
      >
        May this Mother&rsquo;s Day bring you the same warmth you have given others for so many years.
      </motion.p>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
        {MAY_YOU_LINES.map((text, i) => (
          <motion.p
            key={text}
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: prefersReducedMotion ? 0.2 + i * 0.1 : 1.5 + i * 0.35,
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
            }}
          >
            {text}
          </motion.p>
        ))}
      </div>

      <DelayedReveal delay={buttonDelay} style={{ marginTop: "40px" }}>
        <ContinueButton onClick={onAdvance} />
      </DelayedReveal>
    </div>
  );
}
