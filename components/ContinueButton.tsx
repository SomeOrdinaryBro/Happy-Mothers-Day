"use client";

import { motion } from "framer-motion";

interface ContinueButtonProps {
  onClick: () => void;
  label?: string;
}

export default function ContinueButton({
  onClick,
  label = "Continue",
}: ContinueButtonProps) {
  return (
    <motion.button
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      whileHover={{ backgroundColor: "var(--plum-soft)", y: -1 }}
      whileTap={{ y: 1 }}
      style={{
        fontFamily: "var(--font-ui)",
        fontSize: "12.5px",
        fontWeight: 500,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        backgroundColor: "var(--plum)",
        color: "var(--bg)",
        padding: "14px 32px",
        borderRadius: "2px",
        border: "none",
        cursor: "pointer",
        minHeight: "48px",
        boxShadow: "0 4px 16px -4px rgba(74, 29, 46, 0.35)",
        transition: "background-color 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      {label}
    </motion.button>
  );
}
