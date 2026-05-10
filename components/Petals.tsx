"use client";

import { useMemo, useState, useEffect } from "react";

const PETAL_PATH = "M12 2 C 16 6, 18 12, 12 22 C 6 12, 8 6, 12 2 Z";

const COLORS = [
  { fill: "#B8893A", opacity: 0.35 }, // gold
  { fill: "#C99892", opacity: 0.32 }, // rose
  { fill: "#FFF1DC", opacity: 0.4 },  // cream
];

interface PetalConfig {
  id: number;
  left: string;
  duration: number;
  delay: number;
  scale: number;
  color: (typeof COLORS)[number];
  driftX: number;
}

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

export default function Petals() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const petals = useMemo<PetalConfig[]>(() => {
    const rand = seededRandom(42);
    return Array.from({ length: 9 }, (_, i) => ({
      id: i,
      left: `${5 + rand() * 90}%`,
      duration: 22 + rand() * 18,
      delay: -(rand() * 30),
      scale: 0.6 + rand() * 0.8,
      color: COLORS[i % COLORS.length],
      driftX: -30 + rand() * 60,
    }));
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      className="petal-layer"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {petals.map((petal) => (
        <div
          key={petal.id}
          style={{
            position: "absolute",
            top: "-5vh",
            left: petal.left,
            transform: `scale(${petal.scale})`,
            animation: `petal-drift ${petal.duration}s ${petal.delay}s linear infinite`,
            ["--drift-x" as string]: `${petal.driftX}px`,
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill={petal.color.fill}
            style={{ opacity: petal.color.opacity }}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d={PETAL_PATH} />
          </svg>
        </div>
      ))}
    </div>
  );
}
