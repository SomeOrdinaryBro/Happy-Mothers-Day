"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";

interface BackArrowProps {
  onClick: () => void;
  visible: boolean;
}

export default function BackArrow({ onClick, visible }: BackArrowProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          aria-label="Go back"
          style={{
            position: "fixed",
            top: "max(env(safe-area-inset-top), 16px)",
            left: "16px",
            zIndex: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "44px",
            height: "44px",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: "var(--gold)",
            padding: 0,
          }}
        >
          <ArrowLeft size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
