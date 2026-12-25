"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { GIFT_CONTENT } from "@/lib/content";
import { fireGiftExplosion } from "@/lib/confetti";

interface GiftBoxScreenProps {
  onOpened: () => void;
}

type BoxPhase = "idle" | "shaking" | "opening" | "revealing";

export function GiftBoxScreen({ onOpened }: GiftBoxScreenProps) {
  const [phase, setPhase] = useState<BoxPhase>("idle");
  const [tilt, setTilt] = useState({ x: -16, y: 26 });
  const hasTriggeredRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phase !== "idle" || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: -16 - relY * 14,
      y: 26 + relX * 26,
    });
  };

  const handlePointerLeave = () => {
    if (phase !== "idle") return;
    setTilt({ x: -16, y: 26 });
  };

  const handleOpenGift = () => {
    // Strictly fire only once per opening
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;

    setTilt({ x: -18, y: 18 });
    setPhase("shaking");

    const t1 = window.setTimeout(() => {
      setPhase("opening");
      fireGiftExplosion();
    }, 680);

    const t2 = window.setTimeout(() => {
      setPhase("revealing");
    }, 1520);

    const t3 = window.setTimeout(() => {
      onOpened();
    }, 2350);

    timersRef.current.push(t1, t2, t3);
  };

  const isLidOpen = phase === "opening" || phase === "revealing";

  return (
    <motion.section
      key="gift-screen"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-center px-5 py-16 text-center overflow-hidden"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-labelledby="gift-heading"
    >
      {/* Dramatic radiant golden burst when opening */}
      <AnimatePresence>
        {isLidOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.35 }}
            animate={{
              opacity: phase === "revealing" ? [0.9, 1, 0.85] : [0, 0.95],
              scale: phase === "revealing" ? 2.4 : 1.7,
            }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center"
            aria-hidden="true"
          >
            <div
              className="h-[34rem] w-[34rem] rounded-full blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,252,240,0.95) 0%, rgba(255,224,162,0.72) 28%, rgba(244,162,184,0.42) 55%, transparent 78%)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Soft eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isLidOpen ? 0 : 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-crimson/75"
      >
        <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
        <span>Unwrap Your Moment</span>
        <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
      </motion.div>

      {/* Interactive 3D Gift Stage */}
      <div className="gift-scene relative flex h-[320px] w-full max-w-sm items-center justify-center sm:h-[360px]">
        {/* Warm glow aura directly behind box */}
        <motion.div
          animate={{
            scale:
              phase === "shaking"
                ? [1, 1.25, 1.15]
                : isLidOpen
                ? 1.85
                : [1, 1.09, 1],
            opacity: isLidOpen ? 0.95 : phase === "shaking" ? 0.9 : 0.65,
          }}
          transition={{
            duration: phase === "idle" ? 3.5 : 0.7,
            repeat: phase === "idle" ? Infinity : 0,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute h-64 w-64 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 224, 168, 0.7) 0%, rgba(235, 118, 148, 0.48) 48%, transparent 76%)",
          }}
          aria-hidden="true"
        />

        {/* Floor soft shadow */}
        <motion.div
          animate={{
            scaleX: phase === "idle" ? [1, 0.9, 1] : isLidOpen ? 1.18 : 1,
            opacity: phase === "idle" ? [0.42, 0.28, 0.42] : isLidOpen ? 0.28 : 0.45,
          }}
          transition={{
            duration: phase === "idle" ? 3.8 : 0.6,
            repeat: phase === "idle" ? Infinity : 0,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute bottom-7 h-10 w-52 sm:w-64 rounded-full blur-xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(109, 22, 44, 0.45) 0%, transparent 75%)",
          }}
          aria-hidden="true"
        />

        {/* Clickable 3D Gift Wrapper */}
        <motion.button
          type="button"
          onClick={handleOpenGift}
          disabled={phase !== "idle"}
          aria-label="Open the surprise gift box"
          initial={{ y: 36, opacity: 0, scale: 0.85 }}
          animate={
            phase === "idle"
              ? { y: [0, -14, 0], opacity: 1, scale: 1, rotateZ: 0 }
              : phase === "shaking"
              ? {
                  y: [0, -6, 0, -8, 0],
                  opacity: 1,
                  scale: [1, 1.04, 1.02, 1.06, 1.04],
                  rotateZ: [0, -5, 5, -6, 6, -4, 4, 0],
                }
              : phase === "opening"
              ? { y: 12, opacity: 1, scale: 1.03, rotateZ: 0 }
              : { y: 38, opacity: 0, scale: 0.9, rotateZ: 0 }
          }
          transition={
            phase === "idle"
              ? {
                  y: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
                  opacity: { duration: 0.7 },
                  scale: { duration: 0.7 },
                }
              : phase === "shaking"
              ? { duration: 0.66, ease: "easeInOut" }
              : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
          }
          whileHover={phase === "idle" ? { scale: 1.05 } : undefined}
          whileTap={phase === "idle" ? { scale: 0.96 } : undefined}
          className="relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-crimson rounded-3xl p-4 disabled:cursor-default"
        >
          <div
            className="gift-3d-root"
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
          >
            {/* Box Base */}
            <div className="gift-base">
              <div className="gift-face gift-face-front" />
              <div className="gift-face gift-face-back" />
              <div className="gift-face gift-face-right" />
              <div className="gift-face gift-face-left" />
              <div className="gift-face gift-face-bottom" />

              {/* Inner warm magical glow */}
              <div
                className="gift-inside-glow transition-opacity duration-500"
                style={{ opacity: isLidOpen ? 1 : 0.25 }}
              />

              {/* Peeking magical light & floating mini love letter inside box */}
              <AnimatePresence>
                {isLidOpen && (
                  <motion.div
                    initial={{ y: 20, opacity: 0, scale: 0.65 }}
                    animate={{ y: -115, opacity: 1, scale: 1.05 }}
                    transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-32 h-24 rounded-xl paper-surface flex flex-col items-center justify-center z-30"
                    style={{
                      transform: "translateX(-50%) rotateY(-20deg)",
                      boxShadow:
                        "0 0 40px 12px rgba(255, 240, 198, 0.85), 0 18px 30px rgba(130, 28, 56, 0.25)",
                    }}
                  >
                    <span className="text-2xl mb-0.5" aria-hidden="true">💌</span>
                    <span className="font-hand text-sm text-crimson">For Motu</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 3D Hinged Lid + Golden Satin Bow */}
            <div
              className="gift-lid"
              style={{
                transform: isLidOpen
                  ? "translate3d(0, -108px, -110px) rotateX(128deg)"
                  : phase === "shaking"
                  ? "translate3d(0, -8px, 0) rotateX(10deg)"
                  : "translate3d(0, 0, 0) rotateX(0deg)",
                opacity: phase === "revealing" ? 0 : 1,
              }}
            >
              <div className="gift-lid-top">
                {/* Sculpted Golden 3D Ribbon Bow */}
                <div
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{
                    transform: "translate(-50%, -50%) translateZ(18px)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Left bow loop */}
                  <div
                    className="absolute -left-11 -top-3 h-11 w-14 rounded-full border-[6px]"
                    style={{
                      borderColor: "#e6bf72",
                      background:
                        "linear-gradient(135deg, rgba(255,240,196,0.92) 0%, rgba(196,142,64,0.88) 100%)",
                      transform: "rotate(-26deg) rotateX(48deg)",
                      boxShadow:
                        "0 8px 18px rgba(109, 52, 16, 0.35), inset 0 2px 6px rgba(255,255,240,0.8)",
                    }}
                  />
                  {/* Right bow loop */}
                  <div
                    className="absolute -right-11 -top-3 h-11 w-14 rounded-full border-[6px]"
                    style={{
                      borderColor: "#e6bf72",
                      background:
                        "linear-gradient(225deg, rgba(255,240,196,0.92) 0%, rgba(196,142,64,0.88) 100%)",
                      transform: "rotate(26deg) rotateX(48deg)",
                      boxShadow:
                        "0 8px 18px rgba(109, 52, 16, 0.35), inset 0 2px 6px rgba(255,255,240,0.8)",
                    }}
                  />
                  {/* Top bow loops */}
                  <div
                    className="absolute -left-6 -top-8 h-9 w-11 rounded-full border-[5px]"
                    style={{
                      borderColor: "#f3d89c",
                      background:
                        "linear-gradient(145deg, rgba(255,247,224,0.96) 0%, rgba(208,156,78,0.88) 100%)",
                      transform: "rotate(-58deg) rotateX(55deg)",
                    }}
                  />
                  <div
                    className="absolute -right-6 -top-8 h-9 w-11 rounded-full border-[5px]"
                    style={{
                      borderColor: "#f3d89c",
                      background:
                        "linear-gradient(215deg, rgba(255,247,224,0.96) 0%, rgba(208,156,78,0.88) 100%)",
                      transform: "rotate(58deg) rotateX(55deg)",
                    }}
                  />
                  {/* Center bow knot */}
                  <div
                    className="relative h-8 w-8 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 35% 30%, #fff4d2 0%, #d9a75c 62%, #9a6727 100%)",
                      boxShadow:
                        "0 6px 14px rgba(84, 42, 12, 0.45), inset 0 2px 4px rgba(255,255,255,0.7)",
                    }}
                  />
                </div>
              </div>
              <div className="gift-lid-side gift-lid-front" />
              <div className="gift-lid-side gift-lid-back" />
              <div className="gift-lid-side gift-lid-right" />
              <div className="gift-lid-side gift-lid-left" />
            </div>
          </div>
        </motion.button>
      </div>

      {/* Caption underneath */}
      <motion.h2
        id="gift-heading"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: isLidOpen ? 0.25 : 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="mt-6 font-serif italic text-2xl sm:text-3xl md:text-4xl text-crimson font-medium"
      >
        {isLidOpen ? GIFT_CONTENT.openingText : GIFT_CONTENT.caption}
      </motion.h2>

      {/* Subtle tap hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{
          opacity: phase === "idle" ? [0.55, 0.95, 0.55] : 0,
        }}
        transition={{
          duration: 2.4,
          repeat: phase === "idle" ? Infinity : 0,
          ease: "easeInOut",
        }}
        className="mt-4 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-ink-muted"
      >
        {GIFT_CONTENT.hint}
      </motion.p>
    </motion.section>
  );
}
