"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { slideContent, slideLine } from "@/lib/motion";
import ContinueButton from "@/components/ContinueButton";
import DelayedReveal from "@/components/DelayedReveal";

export interface LineConfig {
  text: string;
  emphasis?: "plum-italic" | "plum-italic-large";
}

interface LegacySlideProps {
  eyebrow: string;
  lines: LineConfig[];
  roman?: string;
  onAdvance: () => void;
}

// Variant for the roman numeral — same stagger participation as slideLine
// but reveals to 70% opacity instead of 100%.
const romanVariant: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 0.7,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function LegacySlide({ eyebrow, lines, roman, onAdvance }: LegacySlideProps) {
  // Compute button delay from number of stagger items.
  // staggerChildren: 0.18, delayChildren: 0.25
  const numItems = (roman ? 1 : 0) + 1 + lines.length; // roman + eyebrow + lines
  const lastStart = 0.25 + 0.18 * (numItems - 1);
  const buttonDelay = Math.round((lastStart + 0.6 + 0.6) * 1000);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        width: "100%",
      }}
    >
      <motion.div
        variants={slideContent}
        initial="hidden"
        animate="visible"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          maxWidth: "min(100%, 480px)",
        }}
      >
        {roman && (
          <motion.span
            variants={romanVariant}
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: "9px",
              fontWeight: 400,
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              color: "var(--gold-soft)",
              display: "block",
              marginBottom: "18px",
            }}
          >
            {roman}
          </motion.span>
        )}

        <motion.p
          variants={slideLine}
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: "clamp(20px, 4.5vw, 24px)",
            letterSpacing: "0.04em",
            color: "var(--gold)",
            margin: 0,
            marginBottom: "clamp(32px, 5vw, 40px)",
          }}
        >
          {eyebrow}
        </motion.p>

        {lines.map((line, i) => {
          const isLast = i === lines.length - 1;
          const mb = isLast ? 0 : "12px";

          if (line.emphasis === "plum-italic") {
            return (
              <motion.p
                key={i}
                variants={slideLine}
                style={{
                  fontFamily: "var(--font-display)",
                  fontStyle: "italic",
                  fontSize: "clamp(19px, 4.5vw, 21px)",
                  lineHeight: 1.65,
                  color: "var(--plum)",
                  margin: 0,
                  marginBottom: mb,
                }}
              >
                {line.text}
              </motion.p>
            );
          }

          if (line.emphasis === "plum-italic-large") {
            return (
              <motion.p
                key={i}
                variants={slideLine}
                style={{
                  fontFamily: "var(--font-display)",
                  fontStyle: "italic",
                  fontWeight: 500,
                  fontSize: "clamp(22px, 5.5vw, 26px)",
                  lineHeight: 1.5,
                  color: "var(--plum)",
                  margin: 0,
                  marginBottom: mb,
                }}
              >
                {line.text}
              </motion.p>
            );
          }

          return (
            <motion.p
              key={i}
              variants={slideLine}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "clamp(16px, 3.8vw, 19px)",
                lineHeight: 1.7,
                color: "var(--text)",
                margin: 0,
                marginBottom: mb,
              }}
            >
              {line.text}
            </motion.p>
          );
        })}
      </motion.div>

      <DelayedReveal delay={buttonDelay} style={{ marginTop: "40px" }}>
        <ContinueButton onClick={onAdvance} />
      </DelayedReveal>
    </div>
  );
}
