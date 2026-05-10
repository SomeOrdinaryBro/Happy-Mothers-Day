"use client";

import { useState, useCallback, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { SlideEntry } from "@/lib/slides";
import Slide01_Title from "@/slides/Slide01_Title";
import Slide02_Reflection from "@/slides/Slide02_Reflection";
import Slide03_LetterIntro from "@/slides/Slide03_LetterIntro";
import Slide04_DearAmma from "@/slides/Slide04_DearAmma";
import Slide05_Teacher from "@/slides/Slide05_Teacher";
import Slide06_HeartOfFamily from "@/slides/Slide06_HeartOfFamily";
import Slide07_Extraordinary from "@/slides/Slide07_Extraordinary";
import Slide08_LikeMyMother from "@/slides/Slide08_LikeMyMother";
import Slide09_Appreciated from "@/slides/Slide09_Appreciated";
import Slide10_Identity from "@/slides/Slide10_Identity";
import Slide11_LegacyTeacher from "@/slides/Slide11_LegacyTeacher";
import Slide12_LegacyMother from "@/slides/Slide12_LegacyMother";
import Slide13_LegacyCaregiver from "@/slides/Slide13_LegacyCaregiver";
import Slide14_LegacyStrength from "@/slides/Slide14_LegacyStrength";
import Slide15_LegacyLegacy from "@/slides/Slide15_LegacyLegacy";
import Slide16_MayYouFeel from "@/slides/Slide16_MayYouFeel";
import Slide17_Remembered from "@/slides/Slide17_Remembered";
import Slide18_Signature from "@/slides/Slide18_Signature";
import Background from "./Background";
import Petals from "./Petals";
import BackArrow from "./BackArrow";
import ChapterDots from "./ChapterDots";
import TapHint from "./TapHint";
import Slide from "./Slide";
import { useKeyboardNav } from "@/lib/useKeyboardNav";
import { useSwipe } from "@/lib/useSwipe";

const slides: SlideEntry[] = [
  { id: "title",            chapter: 1, Component: Slide01_Title },
  { id: "reflection",       chapter: 1, Component: Slide02_Reflection },
  { id: "letter-intro",     chapter: 1, Component: Slide03_LetterIntro },
  { id: "dear-amma",        chapter: 2, Component: Slide04_DearAmma },
  { id: "teacher",          chapter: 2, Component: Slide05_Teacher },
  { id: "heart-of-family",  chapter: 2, Component: Slide06_HeartOfFamily },
  { id: "extraordinary",    chapter: 2, Component: Slide07_Extraordinary },
  { id: "like-my-mother",   chapter: 2, Component: Slide08_LikeMyMother },
  { id: "appreciated",      chapter: 2, Component: Slide09_Appreciated },
  { id: "identity",         chapter: 2, Component: Slide10_Identity },
  { id: "legacy-teacher",   chapter: 3, Component: Slide11_LegacyTeacher },
  { id: "legacy-mother",    chapter: 3, Component: Slide12_LegacyMother },
  { id: "legacy-caregiver", chapter: 3, Component: Slide13_LegacyCaregiver },
  { id: "legacy-strength",  chapter: 3, Component: Slide14_LegacyStrength },
  { id: "legacy-legacy",    chapter: 3, Component: Slide15_LegacyLegacy },
  { id: "may-you-feel",     chapter: 4, Component: Slide16_MayYouFeel },
  { id: "remembered",       chapter: 4, Component: Slide17_Remembered },
  { id: "signature",        chapter: 4, Component: Slide18_Signature },
];

const TOTAL = slides.length;
// Slightly longer than exit animation (450ms) to block re-entry during transition.
const TRANSITION_LOCK_MS = 550;

export default function Experience() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const lockRef = useRef(false);

  const goForward = useCallback(() => {
    if (lockRef.current) return;
    setHasInteracted(true);
    setCurrentIndex((i) => {
      if (i >= TOTAL - 1) return i;
      lockRef.current = true;
      setTimeout(() => { lockRef.current = false; }, TRANSITION_LOCK_MS);
      return i + 1;
    });
  }, []);

  const goBack = useCallback(() => {
    if (lockRef.current) return;
    setCurrentIndex((i) => {
      if (i <= 0) return i;
      lockRef.current = true;
      setTimeout(() => { lockRef.current = false; }, TRANSITION_LOCK_MS);
      return i - 1;
    });
  }, []);

  const resetToStart = useCallback(() => {
    lockRef.current = false;
    setCurrentIndex(0);
    setHasInteracted(false);
  }, []);

  useKeyboardNav(goForward, goBack);
  useSwipe(containerRef, goForward, goBack);

  const currentSlide = slides[currentIndex];
  if (!currentSlide) return null;

  const { Component: CurrentSlide, chapter } = currentSlide;

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        height: "100dvh",
        overflow: "hidden",
      }}
    >
      <Background />
      <Petals />

      <BackArrow visible={currentIndex > 0} onClick={goBack} />

      <main style={{ width: "100%", height: "100%" }}>
        <AnimatePresence mode="wait">
          <Slide key={currentIndex} onAdvance={goForward}>
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            <CurrentSlide onAdvance={goForward} onReset={resetToStart} />
          </Slide>
        </AnimatePresence>
      </main>

      <ChapterDots currentChapter={chapter} />

      <TapHint visible={!hasInteracted && currentIndex === 0} />
    </div>
  );
}
