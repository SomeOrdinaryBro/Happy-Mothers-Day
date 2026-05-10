"use client";

import LegacySlide from "@/components/LegacySlide";

interface Props {
  onAdvance: () => void;
}

export default function Slide11_LegacyTeacher({ onAdvance }: Props) {
  return (
    <LegacySlide
      roman="I · V"
      eyebrow="the teacher"
      lines={[
        { text: "A teacher does more than explain lessons." },
        { text: "A teacher notices, encourages, corrects, protects," },
        { text: "and believes in children before they know how to believe in themselves." },
        {
          text: "Your work has touched more lives than you may ever fully see.",
          emphasis: "plum-italic",
        },
      ]}
      onAdvance={onAdvance}
    />
  );
}
