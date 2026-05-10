"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";

interface SlideProps {
  children: React.ReactNode;
  onAdvance: () => void;
}

export default function Slide({ children, onAdvance }: SlideProps) {
  const prefersReducedMotion = useReducedMotion();

  const slideVariants: Variants = {
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0.2 : 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
    exit: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : -16,
      transition: {
        duration: prefersReducedMotion ? 0.15 : 0.45,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <motion.div
      variants={slideVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      onClick={onAdvance}
      style={{
        position: "relative",
        width: "100%",
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        zIndex: 1,
        paddingTop: "max(env(safe-area-inset-top), 24px)",
        paddingBottom: "max(env(safe-area-inset-bottom), 72px)",
        paddingLeft: "24px",
        paddingRight: "24px",
        overflowY: "hidden",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "min(100%, 640px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0,
        }}
      >
        {children}
      </div>
    </motion.div>
  );
}
