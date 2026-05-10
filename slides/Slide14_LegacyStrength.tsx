"use client";

import LegacySlide from "@/components/LegacySlide";

interface Props {
  onAdvance: () => void;
}

export default function Slide14_LegacyStrength({ onAdvance }: Props) {
  return (
    <LegacySlide
      roman="IV · V"
      eyebrow="the strength"
      lines={[
        { text: "Being strong does not mean life was easy." },
        { text: "It means you kept showing up. You kept giving. You kept caring." },
        {
          text: "That kind of strength is rare. And it deserves to be honored.",
          emphasis: "plum-italic",
        },
      ]}
      onAdvance={onAdvance}
    />
  );
}
