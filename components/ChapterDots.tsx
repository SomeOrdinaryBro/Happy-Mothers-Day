"use client";

import { motion } from "framer-motion";

interface ChapterDotsProps {
  currentChapter: number;
}

const CHAPTERS = [1, 2, 3, 4];

export default function ChapterDots({ currentChapter }: ChapterDotsProps) {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
        paddingBottom: "max(env(safe-area-inset-bottom), 24px)",
        zIndex: 10,
        pointerEvents: "none",
      }}
    >
      {CHAPTERS.map((chapter) => {
        const isActive = chapter === currentChapter;
        return (
          <motion.div
            key={chapter}
            animate={{
              width: isActive ? 7 : 5,
              height: isActive ? 7 : 5,
              opacity: isActive ? 1 : 0.35,
              scale: isActive ? 1 : 1,
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{
              borderRadius: "50%",
              backgroundColor: isActive
                ? "var(--gold)"
                : "var(--gold-soft)",
            }}
          />
        );
      })}
    </div>
  );
}
