"use client";

import { motion } from "framer-motion";
import { slideContent, slideLine, slideLineSlow } from "@/lib/motion";

export default function Slide01_Title() {
  return (
    <motion.div
      variants={slideContent}
      initial="hidden"
      animate="visible"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        width: "100%",
      }}
    >
      {/* Eyebrow */}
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
          marginBottom: "24px",
        }}
      >
        MOTHER&rsquo;S DAY · 2026
      </motion.span>

      {/* Main heading: "Happy Mother's Day," */}
      <motion.h1
        variants={slideLine}
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 500,
          fontSize: "clamp(40px, 10vw, 64px)",
          lineHeight: 1.05,
          letterSpacing: "-0.015em",
          color: "var(--plum)",
          margin: 0,
          marginBottom: "4px",
        }}
      >
        Happy Mother&rsquo;s Day,
      </motion.h1>

      {/* "Amma" — italic gold, larger, slow reveal */}
      <motion.div
        variants={slideLineSlow}
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontWeight: 500,
          fontSize: "clamp(56px, 14vw, 88px)",
          lineHeight: 1,
          color: "var(--gold)",
          marginBottom: "28px",
        }}
      >
        Amma
      </motion.div>

      {/* Subhead */}
      <motion.p
        variants={slideLine}
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "clamp(17px, 4vw, 22px)",
          color: "var(--text-muted)",
          margin: 0,
          maxWidth: "32ch",
          lineHeight: 1.4,
        }}
      >
        A small letter, written with love.
      </motion.p>
    </motion.div>
  );
}
