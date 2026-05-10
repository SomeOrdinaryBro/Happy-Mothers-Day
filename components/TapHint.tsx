"use client";

import { motion, AnimatePresence } from "framer-motion";

interface TapHintProps {
  visible: boolean;
}

export default function TapHint({ visible }: TapHintProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.03, 1] }}
          exit={{ opacity: 0, transition: { duration: 0.4 } }}
          transition={{
            opacity: { duration: 2, repeat: Infinity, ease: "easeInOut" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
          }}
          style={{
            position: "fixed",
            bottom: "max(env(safe-area-inset-bottom), 24px)",
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            zIndex: 10,
            pointerEvents: "none",
            paddingBottom: "32px",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: "10.5px",
              fontWeight: 400,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
            }}
          >
            tap to continue
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
