"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { WELCOME_CONTENT } from "@/lib/content";
import { HeartDivider, WaxSeal } from "@/components/OrnamentIcons";

interface WelcomeScreenProps {
  onOpenSurprise: () => void;
}

export function WelcomeScreen({ onOpenSurprise }: WelcomeScreenProps) {
  const [envelopeHovered, setEnvelopeHovered] = useState(false);

  return (
    <motion.section
      key="welcome-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-center px-5 py-16 text-center"
      aria-labelledby="welcome-heading"
    >
      {/* Subtle eyebrow badge */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="glass-pill mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-crimson/85"
      >
        <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
        <span>Just For You</span>
        <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
      </motion.div>

      {/* Romantic Animated Wax-Sealed Envelope */}
      <motion.button
        type="button"
        onClick={onOpenSurprise}
        onHoverStart={() => setEnvelopeHovered(true)}
        onHoverEnd={() => setEnvelopeHovered(false)}
        aria-label="Open your surprise envelope"
        initial={{ opacity: 0, y: 24, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="group relative mb-9 flex h-44 w-64 sm:h-48 sm:w-72 items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-crimson rounded-2xl"
      >
        {/* Warm aura behind envelope */}
        <motion.div
          animate={{
            scale: envelopeHovered ? [1, 1.12, 1.08] : [1, 1.06, 1],
            opacity: envelopeHovered ? 0.85 : 0.62,
          }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 -z-10 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(244, 159, 176, 0.65) 0%, rgba(255, 224, 185, 0.45) 55%, transparent 78%)",
          }}
        />

        {/* Floating envelope body */}
        <motion.div
          animate={{
            y: envelopeHovered ? -6 : [0, -9, 0],
            rotate: envelopeHovered ? -1.5 : [-0.8, 0.8, -0.8],
          }}
          transition={{
            y: envelopeHovered
              ? { duration: 0.35 }
              : { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          }}
          className="relative h-40 w-60 sm:h-44 sm:w-68"
          style={{ perspective: "900px" }}
        >
          {/* Envelope Back Plate */}
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: "linear-gradient(160deg, #fff5ed 0%, #f9dce2 100%)",
              boxShadow:
                "0 24px 55px -16px rgba(130, 28, 56, 0.3), 0 0 0 1px rgba(212, 163, 93, 0.42)",
            }}
          />

          {/* Peeking Inner Love Card */}
          <motion.div
            animate={{
              y: envelopeHovered ? -34 : -8,
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-4 right-4 top-3 bottom-6 rounded-xl paper-surface flex flex-col items-center justify-start pt-4 z-10"
            style={{
              boxShadow:
                "0 -6px 18px rgba(145, 39, 68, 0.12), inset 0 0 0 1px rgba(212, 163, 93, 0.38)",
            }}
          >
            <Heart className="h-5 w-5 text-crimson fill-rose/80 mb-1" aria-hidden="true" />
            <span className="font-hand text-base sm:text-lg text-crimson/90">
              For My Motu
            </span>
          </motion.div>

          {/* Left / Right Envelope Side Folds */}
          <svg
            viewBox="0 0 280 180"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full rounded-2xl pointer-events-none z-[15]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="env-side-l" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fde9ee" />
                <stop offset="100%" stopColor="#f4cad5" />
              </linearGradient>
              <linearGradient id="env-side-r" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffefe8" />
                <stop offset="100%" stopColor="#f2c4d0" />
              </linearGradient>
              <linearGradient id="env-bottom" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fff8f2" />
                <stop offset="100%" stopColor="#f7d2dc" />
              </linearGradient>
            </defs>
            <path d="M0 0 L140 96 L0 180 Z" fill="url(#env-side-l)" />
            <path d="M280 0 L140 96 L280 180 Z" fill="url(#env-side-r)" />
            <path
              d="M0 180 L132 88 Q140 82 148 88 L280 180 Z"
              fill="url(#env-bottom)"
            />
            <path
              d="M0 180 L132 88 Q140 82 148 88 L280 180"
              fill="none"
              stroke="rgba(212, 163, 93, 0.48)"
              strokeWidth="1.2"
            />
          </svg>

          {/* Animated Top Flap */}
          <motion.div
            animate={{
              rotateX: envelopeHovered ? 142 : 4,
            }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-0 h-[58%] origin-top pointer-events-none"
            style={{ transformStyle: "preserve-3d", zIndex: envelopeHovered ? 0 : 20 }}
          >
            <svg
              viewBox="0 0 280 106"
              preserveAspectRatio="none"
              className="h-full w-full drop-shadow-md"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="env-flap" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f8cfd9" />
                  <stop offset="100%" stopColor="#fff6ef" />
                </linearGradient>
              </defs>
              <path
                d="M4 2 L276 2 L146 98 Q140 103 134 98 Z"
                fill="url(#env-flap)"
                stroke="rgba(212, 163, 93, 0.52)"
                strokeWidth="1.2"
              />
            </svg>
          </motion.div>

          {/* Centered Wax Seal */}
          <motion.div
            animate={{
              scale: envelopeHovered ? 0.92 : [1, 1.05, 1],
              opacity: envelopeHovered ? 0 : 1,
            }}
            transition={{
              scale: envelopeHovered
                ? { duration: 0.25 }
                : { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
              opacity: { duration: 0.2 },
            }}
            className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 h-12 w-12 sm:h-14 sm:w-14 drop-shadow-lg pointer-events-none z-30"
          >
            <WaxSeal className="h-full w-full" />
          </motion.div>
        </motion.div>
      </motion.button>

      {/* Main Heading */}
      <motion.h1
        id="welcome-heading"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.32 }}
        className="font-serif text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.08]"
      >
        <span className="gold-shimmer-text">{WELCOME_CONTENT.heading}</span>{" "}
        <span className="inline-block animate-heartbeat align-middle text-[0.72em]" aria-hidden="true">
          ❤️
        </span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scaleX: 0.6 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.7, delay: 0.45 }}
      >
        <HeartDivider className="my-5" />
      </motion.div>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.52 }}
        className="max-w-md font-serif italic text-xl sm:text-2xl text-ink-soft leading-relaxed mb-9"
      >
        {WELCOME_CONTENT.subheading}
      </motion.p>

      {/* Glowing Primary Button */}
      <motion.button
        type="button"
        onClick={onOpenSurprise}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.66 }}
        whileHover={{ scale: 1.045, y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="glow-cta group inline-flex items-center gap-3 rounded-full px-8 sm:px-10 py-4 text-base sm:text-lg font-medium tracking-wide text-cream cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
      >
        <span className="relative z-10">{WELCOME_CONTENT.ctaLabel}</span>
        <Heart
          className="relative z-10 h-5 w-5 fill-cream/90 text-cream transition-transform duration-300 group-hover:scale-125"
          aria-hidden="true"
        />
      </motion.button>

      {/* Soft whisper hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.72 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="mt-6 text-xs tracking-[0.14em] uppercase text-ink-muted"
      >
        Turn on music above for the full vibe ♪
      </motion.p>
    </motion.section>
  );
}
