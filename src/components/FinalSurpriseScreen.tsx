"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Gift, Heart, RotateCcw } from "lucide-react";
import { FINALE_CONTENT } from "@/lib/content";
import { fireFinaleConfetti, fireHeartTapBurst } from "@/lib/confetti";
import { HeartDivider } from "@/components/OrnamentIcons";

interface FinalSurpriseScreenProps {
  onReadAgain: () => void;
  onReplayGift: () => void;
}

export function FinalSurpriseScreen({
  onReadAgain,
  onReplayGift,
}: FinalSurpriseScreenProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const timer = window.setTimeout(() => {
      fireFinaleConfetti();
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  const handleHeartTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    fireHeartTapBurst(x, y);
  };

  return (
    <motion.section
      key="finale-screen"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97, filter: "blur(6px)" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-center px-5 py-16 text-center"
      aria-labelledby="finale-heading"
    >
      {/* Animated Beating Heart with Concentric Luminous Rings */}
      <motion.div
        initial={{ opacity: 0, scale: 0.65 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-9 flex items-center justify-center"
      >
        <motion.div
          animate={{ scale: [1, 1.48, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
          className="pointer-events-none absolute h-28 w-28 sm:h-36 sm:w-36 rounded-full border border-rose/45"
          aria-hidden="true"
        />
        <motion.div
          animate={{ scale: [1, 1.8, 1], opacity: [0.35, 0, 0.35] }}
          transition={{ duration: 2.2, delay: 0.45, repeat: Infinity, ease: "easeOut" }}
          className="pointer-events-none absolute h-28 w-28 sm:h-36 sm:w-36 rounded-full border border-gold/45"
          aria-hidden="true"
        />
        <button
          type="button"
          onClick={handleHeartTap}
          aria-label="Send a shower of hearts"
          className="relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full glass-pill cursor-pointer transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
        >
          <Heart
            className="animate-heartbeat h-12 w-12 sm:h-14 sm:w-14 fill-crimson text-crimson"
            aria-hidden="true"
          />
        </button>
      </motion.div>

      {/* Main Heading */}
      <motion.h2
        id="finale-heading"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25 }}
        className="font-serif italic text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight"
      >
        <span className="gold-shimmer-text">{FINALE_CONTENT.heading}</span>
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scaleX: 0.6 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        <HeartDivider className="my-6" />
      </motion.div>

      {/* Soft Glowing Promise Message Card */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-2xl rounded-[32px] px-7 py-9 sm:px-12 sm:py-11 paper-surface"
        style={{
          boxShadow:
            "0 0 65px 8px rgba(244, 175, 194, 0.42), 0 24px 60px -18px rgba(109, 22, 44, 0.26), 0 0 0 1px rgba(212, 163, 93, 0.42)",
        }}
      >
        <p className="font-serif text-xl sm:text-2xl md:text-[1.7rem] leading-[1.6] text-ink">
          {FINALE_CONTENT.message}
        </p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="mt-7 font-hand text-3xl sm:text-4xl font-semibold text-crimson"
        >
          {FINALE_CONTENT.closing}
        </motion.p>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 1.15 }}
        className="mt-10 flex flex-col sm:flex-row items-center gap-4"
      >
        <motion.button
          type="button"
          onClick={onReadAgain}
          whileHover={{ scale: 1.045, y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="glow-cta inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-base sm:text-lg font-medium tracking-wide text-cream cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
        >
          <RotateCcw className="relative z-10 h-4.5 w-4.5" aria-hidden="true" />
          <span className="relative z-10">{FINALE_CONTENT.readAgainLabel}</span>
        </motion.button>

        <button
          type="button"
          onClick={onReplayGift}
          className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-ink-soft transition-colors hover:text-crimson cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
        >
          <Gift className="h-4 w-4 text-gold-deep" aria-hidden="true" />
          <span>{FINALE_CONTENT.replayGiftLabel}</span>
        </button>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ duration: 0.9, delay: 1.4 }}
        className="mt-6 text-xs uppercase tracking-[0.16em] text-ink-muted"
      >
        Tap the glowing heart for extra confetti ✨
      </motion.p>
    </motion.section>
  );
}
