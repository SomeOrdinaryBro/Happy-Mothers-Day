"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface DelayedRevealProps {
  delay: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export default function DelayedReveal({ delay, children, style }: DelayedRevealProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={style}
    >
      {children}
    </motion.div>
  );
}
