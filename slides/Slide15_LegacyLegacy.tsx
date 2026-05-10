"use client";

import LegacySlide from "@/components/LegacySlide";

interface Props {
  onAdvance: () => void;
}

export default function Slide15_LegacyLegacy({ onAdvance }: Props) {
  return (
    <LegacySlide
      roman="V · V"
      eyebrow="the legacy"
      lines={[
        { text: "Your legacy is not only in your family." },
        { text: "It is in the students you taught, the children you guided," },
        { text: "and the people who remember your kindness." },
        {
          text: "You have shaped more lives than you know.",
          emphasis: "plum-italic-large",
        },
      ]}
      onAdvance={onAdvance}
    />
  );
}
