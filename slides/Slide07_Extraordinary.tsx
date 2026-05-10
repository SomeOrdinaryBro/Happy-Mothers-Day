"use client";

import { motion, useReducedMotion } from "framer-motion";
import ContinueButton from "@/components/ContinueButton";
import DelayedReveal from "@/components/DelayedReveal";

interface Props {
  onAdvance: () => void;
}

// Text fades in over 1.2s; button at 1.4s after slide entry per spec
const BUTTON_DELAY_MS = 1400;

export default function Slide07_Extraordinary({ onAdvance }: Props) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        width: "100%",
        overflow: "hidden",
      }}
    >
      {/* Gold radial glow — builds in behind the text */}
      <motion.div
        initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0.3 : 1.5,
          ease: "easeOut",
          delay: prefersReducedMotion ? 0 : 0.1,
        }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(100vw, 720px)",
          height: "min(100vw, 720px)",
          background:
            "radial-gradient(circle, rgba(184, 137, 58, 0.32) 0%, transparent 65%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontWeight: 500,
          fontSize: "clamp(30px, 8vw, 52px)",
          color: "var(--plum)",
          letterSpacing: "-0.01em",
          lineHeight: 1.2,
          maxWidth: "22ch",
          margin: 0,
          position: "relative",
          zIndex: 1,
        }}
      >
        That is what makes you extraordinary.
      </motion.p>

      <DelayedReveal
        delay={BUTTON_DELAY_MS}
        style={{ marginTop: "48px", position: "relative", zIndex: 1 }}
      >
        <ContinueButton onClick={onAdvance} />
      </DelayedReveal>
    </div>
  );
}
