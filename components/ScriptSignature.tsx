"use client";

import { motion, useReducedMotion } from "framer-motion";

interface Props {
  delay?: number;
}

export default function ScriptSignature({ delay = 0 }: Props) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.span
      initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: prefersReducedMotion ? 0.3 : 0.9,
        delay: prefersReducedMotion ? 0 : delay,
        ease: "easeOut",
      }}
      style={{
        display: "block",
        fontFamily: "var(--font-script)",
        fontWeight: 600,
        fontSize: "clamp(44px, 10vw, 56px)",
        color: "var(--gold)",
        lineHeight: 1,
        letterSpacing: "0.01em",
      }}
    >
      Sajid
    </motion.span>
  );
}
