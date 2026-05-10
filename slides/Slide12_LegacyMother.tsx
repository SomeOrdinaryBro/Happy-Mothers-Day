"use client";

import LegacySlide from "@/components/LegacySlide";

interface Props {
  onAdvance: () => void;
}

export default function Slide12_LegacyMother({ onAdvance }: Props) {
  return (
    <LegacySlide
      roman="II · V"
      eyebrow="the mother"
      lines={[
        { text: "You raised your children with care, strength, and patience." },
        { text: "You carried the everyday weight of family." },
        { text: "The quiet responsibilities. The sacrifices. The worry." },
        {
          text: "And the love that holds everything together.",
          emphasis: "plum-italic",
        },
      ]}
      onAdvance={onAdvance}
    />
  );
}
