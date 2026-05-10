"use client";

import { useEffect } from "react";

export function useKeyboardNav(onForward: () => void, onBack: () => void) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onForward();
      if (e.key === "ArrowLeft") onBack();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onForward, onBack]);
}
