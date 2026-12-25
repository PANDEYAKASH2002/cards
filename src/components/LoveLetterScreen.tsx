"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Heart, Sparkles } from "lucide-react";
import {
  LETTER_META,
  LOVE_LETTER_PARAGRAPHS,
  LOVE_LETTER_SIGNATURE,
  PORTRAIT_ALT,
  PORTRAIT_IMAGE_PATH,
} from "@/lib/content";
import {
  CornerFlourish,
  HeartDivider,
  WaxSeal,
} from "@/components/OrnamentIcons";

interface LoveLetterScreenProps {
  onContinue: () => void;
  startInstant?: boolean;
}

export function LoveLetterScreen({
  onContinue,
  startInstant = false,
}: LoveLetterScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const fullTextLength = useMemo(
    () => LOVE_LETTER_PARAGRAPHS.reduce((sum, p) => sum + p.length, 0),
    []
  );

  const [typedCount, setTypedCount] = useState(() =>
    startInstant || prefersReducedMotion ? fullTextLength : 0
  );

  const isComplete = typedCount >= fullTextLength;

  // Smooth typing reveal across all paragraphs
  useEffect(() => {
    if (startInstant || prefersReducedMotion) {
      setTypedCount(fullTextLength);
      return;
    }
    if (typedCount >= fullTextLength) return;

    // Slight natural pause at end of paragraphs feel via variable chunking
    const timer = window.setTimeout(() => {
      setTypedCount((prev) => Math.min(fullTextLength, prev + 2));
    }, 24);

    return () => window.clearTimeout(timer);
  }, [typedCount, fullTextLength, startInstant, prefersReducedMotion]);

  // Scroll to top cleanly when opening the letter
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const progressPct = Math.min(100, Math.round((typedCount / fullTextLength) * 100));

  // Build visible slices for each paragraph
  let remaining = typedCount;
  const renderedParagraphs = LOVE_LETTER_PARAGRAPHS.map((paragraph) => {
    if (remaining <= 0) return { full: paragraph, shown: "", active: false };
    if (remaining >= paragraph.length) {
      remaining -= paragraph.length;
      return { full: paragraph, shown: paragraph, active: false };
    }
    const shown = paragraph.slice(0, remaining);
    remaining = 0;
    return { full: paragraph, shown, active: true };
  });

  const lastVisibleIdx = renderedParagraphs.findIndex((p) => p.active);

  return (
    <motion.section
      key="letter-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 min-h-dvh w-full px-4 py-12 sm:px-6 md:px-10 lg:px-12 lg:py-16"
      aria-labelledby="letter-heading"
    >
      {/* Subtle Portrait Atmospheric Glow on Desktop Background */}
      <div
        className="pointer-events-none fixed right-0 top-1/2 -z-10 h-[520px] w-[520px] -translate-y-1/2 rounded-full blur-3xl opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(255,214,224,0.82) 0%, rgba(255,232,200,0.4) 55%, transparent 78%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl">
        {/* Top bar / subtle eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-8 flex flex-col items-center text-center"
        >
          <div className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-crimson/85">
            <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{LETTER_META.eyebrow}</span>
            <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          </div>
          <h1
            id="letter-heading"
            className="sr-only"
          >
            Love Letter for Motu
          </h1>
        </motion.div>

        {/* Main Editorial Split: Love Letter + Glowing 3D Cartoon Portrait */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Girlfriend's 3D Cartoon Portrait (right column on desktop, graceful arched cameo on mobile) */}
          <motion.aside
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-16 flex flex-col items-center"
            aria-label="Her portrait"
          >
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, -10, 0] }
              }
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-full max-w-[270px] sm:max-w-[310px] lg:max-w-[390px]"
            >
              {/* Soft radiant ring aura behind portrait */}
              <div
                className="pointer-events-none absolute -inset-5 rounded-full blur-2xl opacity-75"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,222,228,0.88) 0%, rgba(255,235,198,0.52) 52%, transparent 78%)",
                }}
                aria-hidden="true"
              />

              {/* Portrait frame */}
              <div
                className="portrait-halo relative overflow-hidden p-2 sm:p-2.5 bg-cream/75 backdrop-blur-sm border border-gold/45"
                style={{
                  borderRadius: "9999px 9999px 30px 30px",
                }}
              >
                <div
                  className="relative overflow-hidden aspect-[3/3.8] w-full bg-blush-soft/70"
                  style={{
                    borderRadius: "9999px 9999px 22px 22px",
                  }}
                >
                  <img
                    src={PORTRAIT_IMAGE_PATH}
                    alt={PORTRAIT_ALT}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                  {/* Subtle warm romantic edge vignette */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 42%, transparent 56%, rgba(244, 186, 200, 0.22) 100%)",
                    }}
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Tiny floating heart accent on corner */}
              <motion.div
                animate={
                  prefersReducedMotion ? undefined : { scale: [1, 1.15, 1] }
                }
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -bottom-3 -left-3 flex h-11 w-11 items-center justify-center rounded-full glass-pill text-crimson shadow-md"
                aria-hidden="true"
              >
                <Heart className="h-5 w-5 fill-rose text-crimson" />
              </motion.div>

              <p className="mt-5 text-center font-serif italic text-base sm:text-lg text-ink-soft/90">
                The reason my days feel brighter ✨
              </p>
            </motion.div>
          </motion.aside>

          {/* Realistic Unfolding Cream Love Letter */}
          <motion.article
            initial={{ opacity: 0, rotateX: -22, y: 38, scale: 0.96 }}
            animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top center", perspective: "1200px" }}
            className="order-2 lg:order-1 lg:col-span-7 paper-surface paper-deckle relative px-6 py-9 sm:px-10 sm:py-12 md:px-12 md:py-14"
          >
            {/* Delicate Gold Corner Flourishes */}
            <CornerFlourish className="pointer-events-none absolute left-3 top-3 h-11 w-11 sm:h-14 sm:w-14 text-gold/75" />
            <CornerFlourish className="pointer-events-none absolute right-3 top-3 h-11 w-11 sm:h-14 sm:w-14 -scale-x-100 text-gold/75" />
            <CornerFlourish className="pointer-events-none absolute bottom-3 left-3 h-11 w-11 sm:h-14 sm:w-14 -scale-y-100 text-gold/75" />
            <CornerFlourish className="pointer-events-none absolute bottom-3 right-3 h-11 w-11 sm:h-14 sm:w-14 -scale-x-100 -scale-y-100 text-gold/75" />

            {/* Subtle top hairline reading progress */}
            <div
              className="absolute inset-x-12 top-0 h-[2px] overflow-hidden rounded-full bg-gold/15"
              aria-hidden="true"
            >
              <div
                className="h-full bg-gradient-to-r from-rose-petal via-crimson to-gold transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Letter Header with Wax Seal */}
            <div className="mb-7 flex flex-col items-center text-center sm:mb-9">
              <WaxSeal className="mb-3 h-12 w-12 sm:h-14 sm:w-14 drop-shadow-md" />
              <span className="font-serif italic text-sm tracking-[0.22em] uppercase text-gold-deep">
                {LETTER_META.dateLabel}
              </span>
              <HeartDivider className="mt-3" />
            </div>

            {/* Subtle Reveal-All skip control while typing */}
            {!isComplete && (
              <div className="mb-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setTypedCount(fullTextLength)}
                  className="text-xs font-medium uppercase tracking-[0.14em] text-ink-muted underline decoration-gold/60 underline-offset-4 transition-colors hover:text-crimson cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson rounded"
                >
                  {LETTER_META.skipTypingLabel}
                </button>
              </div>
            )}

            {/* Handwritten Letter Body */}
            <div className="space-y-5 sm:space-y-6 font-hand text-[1.42rem] leading-[1.52] sm:text-[1.68rem] sm:leading-[1.55] text-ink">
              {renderedParagraphs.map((item, idx) => {
                const isGreeting = idx === 0;
                const isThankYou = idx === LOVE_LETTER_PARAGRAPHS.length - 1;
                const showCaret = item.active && idx === lastVisibleIdx;

                return (
                  <p
                    key={idx}
                    aria-hidden={item.shown.length === 0 ? true : undefined}
                    className={`min-h-[1.2em] ${
                      isGreeting
                        ? "text-[1.85rem] sm:text-[2.2rem] font-semibold text-crimson"
                        : isThankYou
                        ? "pt-2 text-[1.6rem] sm:text-[1.92rem] font-medium text-crimson"
                        : ""
                    } ${item.shown.length === 0 ? "opacity-0 select-none" : "opacity-100"}`}
                  >
                    {item.shown.length > 0 ? item.shown : item.full}
                    {showCaret && (
                      <motion.span
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.75, repeat: Infinity }}
                        className="ml-0.5 inline-block h-[1em] w-[2px] align-middle bg-crimson/80 rounded-full"
                        aria-hidden="true"
                      />
                    )}
                  </p>
                );
              })}

              {/* Signature Reveal */}
              <motion.div
                initial={false}
                animate={{
                  opacity: isComplete ? 1 : 0,
                  y: isComplete ? 0 : 12,
                }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="pt-4 sm:pt-6 border-t border-gold/25 flex flex-col items-end text-right"
              >
                <span className="text-[1.45rem] sm:text-[1.7rem] text-ink-soft">
                  {LOVE_LETTER_SIGNATURE.closing}
                </span>
                <span className="mt-1 text-[1.9rem] sm:text-[2.3rem] font-semibold text-crimson">
                  {LOVE_LETTER_SIGNATURE.name}
                </span>
              </motion.div>
            </div>

            {/* Subtle scroll / continuation cue */}
            <motion.div
              initial={false}
              animate={{
                opacity: isComplete ? 1 : 0.72,
                y: isComplete ? 0 : 6,
              }}
              transition={{ duration: 0.65, delay: isComplete ? 0.2 : 0 }}
              className="mt-10 sm:mt-12 flex flex-col items-center gap-3 text-center"
            >
              <button
                type="button"
                onClick={onContinue}
                className="glow-cta group inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-base sm:text-lg font-medium tracking-wide text-cream cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson"
              >
                <span className="relative z-10">{LETTER_META.nextButtonLabel}</span>
                <Heart
                  className="relative z-10 h-4.5 w-4.5 fill-cream text-cream transition-transform duration-300 group-hover:scale-125"
                  aria-hidden="true"
                />
              </button>

              {!isComplete && (
                <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                  <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
                  Writing gently for you...
                </span>
              )}
            </motion.div>
          </motion.article>
        </div>
      </div>
    </motion.section>
  );
}
