"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ScriptSignature from "@/components/ScriptSignature";
import MusicButton from "@/components/MusicButton";
import DelayedReveal from "@/components/DelayedReveal";

interface Props {
  onAdvance: () => void;
  onReset: () => void;
}

// Heading: delay 0.3s, duration 0.7s → settles 1.0s
// Pre-signature: delay 1.3s, duration 0.6s → settles 1.9s
// Signature (ScriptSignature): delay 2.3s (1.9 + 0.4), duration 0.9s → settles 3.2s
// Controls: 3.2 + 0.6 = 3.8s

export default function Slide18_Signature({ onReset }: Props) {
  const prefersReducedMotion = useReducedMotion();
  const [readHovered, setReadHovered] = useState(false);
  const controlsDelay = prefersReducedMotion ? 1500 : 3800;

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        width: "100%",
        overflow: "hidden",
      }}
    >
      {/* Gold radial glow — larger and slower than slide 7 */}
      <motion.div
        initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0.3 : 1.6,
          ease: "easeOut",
        }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(100vw, 800px)",
          height: "min(100vw, 800px)",
          background:
            "radial-gradient(circle, rgba(184, 137, 58, 0.35) 0%, transparent 65%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: prefersReducedMotion ? 0.1 : 0.3,
            duration: prefersReducedMotion ? 0.3 : 0.7,
            ease: "easeOut",
          }}
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 500,
            fontSize: "clamp(28px, 7vw, 42px)",
            color: "var(--plum)",
            lineHeight: 1.2,
            margin: 0,
            marginBottom: "32px",
          }}
        >
          Happy Mother&rsquo;s Day, Amma.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: prefersReducedMotion ? 0.3 : 1.3,
            duration: prefersReducedMotion ? 0.3 : 0.6,
            ease: "easeOut",
          }}
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "clamp(15px, 3.5vw, 18px)",
            color: "var(--text-muted)",
            letterSpacing: "0.02em",
            lineHeight: 1.5,
            margin: 0,
            marginBottom: "12px",
          }}
        >
          Always with love and respect,
        </motion.p>

        <ScriptSignature delay={prefersReducedMotion ? 0.5 : 2.3} />

        <div style={{ height: "48px" }} />

        <DelayedReveal delay={controlsDelay}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "24px",
            }}
          >
            <MusicButton />

            <button
              onClick={(e) => {
                e.stopPropagation();
                onReset();
              }}
              onMouseEnter={() => setReadHovered(true)}
              onMouseLeave={() => setReadHovered(false)}
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "10px",
                fontWeight: 400,
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                color: readHovered ? "var(--plum)" : "var(--text-muted)",
                backgroundColor: "transparent",
                border: "none",
                cursor: "pointer",
                padding: "12px 24px",
                minHeight: "44px",
                textDecoration: "underline",
                textDecorationColor: "var(--gold-soft)",
                textUnderlineOffset: "4px",
                transition: "color 0.2s ease",
              }}
            >
              Read again
            </button>
          </div>
        </DelayedReveal>
      </div>
    </div>
  );
}
