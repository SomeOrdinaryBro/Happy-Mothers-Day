"use client";

import LegacySlide from "@/components/LegacySlide";

interface Props {
  onAdvance: () => void;
}

export default function Slide13_LegacyCaregiver({ onAdvance }: Props) {
  return (
    <LegacySlide
      roman="III · V"
      eyebrow="the caregiver"
      lines={[
        { text: "Some people love loudly. Some love through action." },
        { text: "Through care, food, attention, protection, and sacrifice." },
        {
          text: "You have always been someone who gave through what you did, not just what you said.",
          emphasis: "plum-italic",
        },
      ]}
      onAdvance={onAdvance}
    />
  );
}
