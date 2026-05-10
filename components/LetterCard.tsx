"use client";

import { motion } from "framer-motion";
import { slideContent } from "@/lib/motion";

interface LetterCardProps {
  children: React.ReactNode;
  eyebrow?: string;
}

export default function LetterCard({ children, eyebrow }: LetterCardProps) {
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          style={{
            fontFamily: "var(--font-ui)",
            fontSize: "10.5px",
            fontWeight: 500,
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            color: "var(--gold)",
            display: "block",
            marginBottom: "16px",
          }}
        >
          {eyebrow}
        </motion.span>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        style={{
          width: "92%",
          maxWidth: "600px",
          position: "relative",
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "10px",
          boxShadow: "0 4px 24px -12px rgba(74, 29, 46, 0.18)",
          padding: "clamp(28px, 6vw, 48px)",
          overflow: "hidden",
        }}
      >
        {/* Gold ornament line at top of card */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "1px",
            background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
          }}
        />

        {/* Stagger container — children must use variants={slideLine} */}
        <motion.div
          variants={slideContent}
          initial="hidden"
          animate="visible"
          style={{ display: "flex", flexDirection: "column", textAlign: "left" }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
