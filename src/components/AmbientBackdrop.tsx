"use client";

import React from "react";
import type { AppStage } from "@/lib/content";

interface AmbientBackdropProps {
  stage: AppStage;
}

// Deterministic particle configurations so SSR and CSR match with zero hydration warnings
const FLOATING_HEARTS = [
  { left: "6%", size: 16, dur: "16s", delay: "-2s", drift: "26px", spin: "18deg", opacity: 0.38 },
  { left: "15%", size: 12, dur: "19s", delay: "-8s", drift: "-20px", spin: "-16deg", opacity: 0.3 },
  { left: "26%", size: 20, dur: "15s", delay: "-11s", drift: "32px", spin: "22deg", opacity: 0.34 },
  { left: "39%", size: 13, dur: "21s", delay: "-4s", drift: "-24px", spin: "-14deg", opacity: 0.28 },
  { left: "54%", size: 18, dur: "17s", delay: "-13s", drift: "28px", spin: "20deg", opacity: 0.34 },
  { left: "68%", size: 14, dur: "20s", delay: "-6s", drift: "-30px", spin: "-18deg", opacity: 0.32 },
  { left: "79%", size: 22, dur: "15.5s", delay: "-9s", drift: "20px", spin: "15deg", opacity: 0.36 },
  { left: "91%", size: 15, dur: "18.5s", delay: "-3s", drift: "-26px", spin: "-22deg", opacity: 0.34 },
];

const ROSE_PETALS = [
  { left: "8%", size: 18, dur: "15s", delay: "-3s", drift: "58px", opacity: 0.58 },
  { left: "22%", size: 15, dur: "18s", delay: "-10s", drift: "-44px", opacity: 0.5 },
  { left: "37%", size: 20, dur: "16.5s", delay: "-6s", drift: "52px", opacity: 0.52 },
  { left: "52%", size: 16, dur: "19.5s", delay: "-14s", drift: "-48px", opacity: 0.48 },
  { left: "66%", size: 19, dur: "14.5s", delay: "-8s", drift: "42px", opacity: 0.56 },
  { left: "82%", size: 15, dur: "17.5s", delay: "-2s", drift: "-54px", opacity: 0.52 },
  { left: "93%", size: 17, dur: "16s", delay: "-11s", drift: "-36px", opacity: 0.46 },
];

const SPARKLES = [
  { left: "12%", top: "18%", size: 14, dur: "4.2s", delay: "0s" },
  { left: "28%", top: "11%", size: 10, dur: "5.1s", delay: "-1.4s" },
  { left: "46%", top: "22%", size: 12, dur: "4.7s", delay: "-2.2s" },
  { left: "73%", top: "14%", size: 15, dur: "3.9s", delay: "-0.7s" },
  { left: "88%", top: "26%", size: 11, dur: "5.4s", delay: "-3.1s" },
  { left: "18%", top: "68%", size: 12, dur: "4.6s", delay: "-1.8s" },
  { left: "62%", top: "78%", size: 13, dur: "5.2s", delay: "-2.6s" },
  { left: "86%", top: "72%", size: 14, dur: "4.1s", delay: "-0.4s" },
  { left: "34%", top: "84%", size: 10, dur: "4.9s", delay: "-3.5s" },
];

export function AmbientBackdrop({ stage }: AmbientBackdropProps) {
  const showPetals = stage === "letter" || stage === "finale" || stage === "gift";
  const isWarmDusk = stage === "finale";

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Ambient shifting radial stage aura */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: isWarmDusk ? 1 : 0,
          background:
            "radial-gradient(circle at 50% 42%, rgba(255, 214, 224, 0.72) 0%, rgba(242, 166, 186, 0.42) 45%, rgba(164, 48, 78, 0.16) 100%)",
        }}
      />

      {/* Soft dreamy light orbs */}
      <div
        className="animate-orb absolute -top-28 -left-24 h-80 w-80 sm:h-[420px] sm:w-[420px] rounded-full blur-3xl opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(255,214,224,0.92) 0%, rgba(248,184,200,0.2) 70%, transparent 100%)",
        }}
      />
      <div
        className="animate-orb absolute -bottom-32 -right-24 h-96 w-96 sm:h-[480px] sm:w-[480px] rounded-full blur-3xl opacity-50"
        style={{
          animationDelay: "-5s",
          background:
            "radial-gradient(circle, rgba(255,232,205,0.9) 0%, rgba(244,186,202,0.22) 68%, transparent 100%)",
        }}
      />
      <div
        className="animate-orb absolute top-1/3 right-1/4 h-64 w-64 rounded-full blur-3xl opacity-35"
        style={{
          animationDelay: "-8s",
          background:
            "radial-gradient(circle, rgba(255,250,240,0.95) 0%, transparent 72%)",
        }}
      />

      {/* Floating delicate hearts */}
      {FLOATING_HEARTS.map((item, idx) => (
        <span
          key={`heart-${idx}`}
          className="ambient-heart absolute bottom-0 text-rose/60"
          style={
            {
              left: item.left,
              "--dur": item.dur,
              "--delay": item.delay,
              "--drift-x": item.drift,
              "--spin": item.spin,
              "--item-opacity": item.opacity,
            } as React.CSSProperties
          }
        >
          <svg
            width={item.size}
            height={item.size}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </span>
      ))}

      {/* Drifting rose petals */}
      {showPetals &&
        ROSE_PETALS.map((petal, idx) => (
          <span
            key={`petal-${idx}`}
            className="ambient-petal absolute top-0"
            style={
              {
                left: petal.left,
                "--dur": petal.dur,
                "--delay": petal.delay,
                "--drift-x": petal.drift,
                "--item-opacity": petal.opacity,
              } as React.CSSProperties
            }
          >
            <svg
              width={petal.size}
              height={petal.size * 1.25}
              viewBox="0 0 24 30"
              fill="none"
            >
              <path
                d="M12 1C20 8 23 18 12 29C1 18 4 8 12 1Z"
                fill={`url(#petal-grad-${idx})`}
              />
              <defs>
                <linearGradient
                  id={`petal-grad-${idx}`}
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#ffedf1" />
                  <stop offset="55%" stopColor="#f29cb0" />
                  <stop offset="100%" stopColor="#c84464" />
                </linearGradient>
              </defs>
            </svg>
          </span>
        ))}

      {/* Subtle golden sparkles */}
      {SPARKLES.map((s, idx) => (
        <span
          key={`sparkle-${idx}`}
          className="ambient-sparkle absolute text-gold"
          style={
            {
              left: s.left,
              top: s.top,
              "--dur": s.dur,
              "--delay": s.delay,
            } as React.CSSProperties
          }
        >
          <svg width={s.size} height={s.size} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
          </svg>
        </span>
      ))}
    </div>
  );
}
