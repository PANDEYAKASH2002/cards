"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import type { AppStage } from "@/lib/content";
import { musicBox } from "@/lib/musicBox";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { MusicToggle } from "@/components/MusicToggle";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import { GiftBoxScreen } from "@/components/GiftBoxScreen";
import { LoveLetterScreen } from "@/components/LoveLetterScreen";
import { FinalSurpriseScreen } from "@/components/FinalSurpriseScreen";

export function SurpriseExperience() {
  const [stage, setStage] = useState<AppStage>("welcome");
  const [letterVisitCount, setLetterVisitCount] = useState(0);
  const [giftKey, setGiftKey] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  // Stop audio cleanly if component unmounts
  useEffect(() => {
    return () => {
      musicBox.stop();
    };
  }, []);

  const handleToggleMusic = useCallback(async () => {
    if (isMusicPlaying) {
      musicBox.stop();
      setIsMusicPlaying(false);
    } else {
      const started = await musicBox.start();
      setIsMusicPlaying(started);
    }
  }, [isMusicPlaying]);

  const handleOpenSurprise = useCallback(() => {
    setGiftKey((k) => k + 1);
    setStage("gift");
  }, []);

  const handleGiftOpened = useCallback(() => {
    setLetterVisitCount((c) => c + 1);
    setStage("letter");
  }, []);

  const handleGoToFinale = useCallback(() => {
    setStage("finale");
  }, []);

  const handleReadAgain = useCallback(() => {
    setLetterVisitCount((c) => c + 1);
    setStage("letter");
  }, []);

  const handleReplayGift = useCallback(() => {
    setGiftKey((k) => k + 1);
    setStage("gift");
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh w-full overflow-x-clip">
        <AmbientBackdrop stage={stage} />

        <MusicToggle isPlaying={isMusicPlaying} onToggle={handleToggleMusic} />

        <main className="relative z-10 w-full">
          <AnimatePresence mode="wait">
            {stage === "welcome" && (
              <WelcomeScreen
                key="stage-welcome"
                onOpenSurprise={handleOpenSurprise}
              />
            )}

            {stage === "gift" && (
              <GiftBoxScreen
                key={`stage-gift-${giftKey}`}
                onOpened={handleGiftOpened}
              />
            )}

            {stage === "letter" && (
              <LoveLetterScreen
                key={`stage-letter-${letterVisitCount}`}
                onContinue={handleGoToFinale}
                startInstant={letterVisitCount > 1}
              />
            )}

            {stage === "finale" && (
              <FinalSurpriseScreen
                key="stage-finale"
                onReadAgain={handleReadAgain}
                onReplayGift={handleReplayGift}
              />
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
