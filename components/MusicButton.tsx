"use client";

import { motion } from "framer-motion";
import { Music } from "lucide-react";

const YOUTUBE_URL = "https://youtu.be/EjQ9WiwbipY";

export default function MusicButton() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
      <motion.button
        onClick={(e) => {
          e.stopPropagation();
          window.open(YOUTUBE_URL, "_blank", "noopener,noreferrer");
        }}
        whileHover={{ backgroundColor: "rgba(184, 137, 58, 0.08)" }}
        whileTap={{ y: 1 }}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          fontFamily: "var(--font-ui)",
          fontSize: "11px",
          fontWeight: 500,
          letterSpacing: "0.24em",
          textTransform: "uppercase",
          color: "var(--plum)",
          backgroundColor: "transparent",
          border: "1px solid var(--gold)",
          borderRadius: "2px",
          padding: "10px 20px",
          cursor: "pointer",
          minHeight: "44px",
          minWidth: "44px",
          transition: "background-color 0.2s ease",
        }}
      >
        <Music size={14} strokeWidth={1.5} />
        Play Music
      </motion.button>

      <span
        style={{
          fontFamily: "var(--font-ui)",
          fontSize: "11px",
          letterSpacing: "0.1em",
          color: "var(--text-muted)",
          opacity: 0.7,
        }}
      >
        Opens in a new tab
      </span>
    </div>
  );
}
