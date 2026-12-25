import React from "react";

export function CornerFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 58 C4 26, 26 4, 58 4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M12 52 C14 32, 32 14, 52 12"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.45"
      />
      <circle cx="8" cy="8" r="2.2" fill="currentColor" opacity="0.8" />
      <path
        d="M18 18 C14 14, 14 9, 19 8 C22 12, 21 16, 18 18 Z"
        fill="currentColor"
        opacity="0.5"
      />
      <path
        d="M18 18 C22 14, 27 14, 28 19 C24 22, 20 21, 18 18 Z"
        fill="currentColor"
        opacity="0.4"
      />
    </svg>
  );
}

export function HeartDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent via-gold/70 to-gold" />
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="text-rose/85"
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
      <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent via-gold/70 to-gold" />
    </div>
  );
}

export function WaxSeal({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="seal-grad" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#e25878" />
          <stop offset="52%" stopColor="#b02849" />
          <stop offset="100%" stopColor="#72142b" />
        </radialGradient>
      </defs>
      {/* Organic scalloped wax edge */}
      <path
        d="M32 3 C37 3, 41 6, 46 7 C52 8, 56 14, 57 20 C59 25, 62 29, 61 35 C60 41, 56 46, 52 51 C48 56, 41 58, 35 60 C29 62, 23 60, 17 56 C12 53, 8 47, 5 41 C2 35, 3 27, 6 21 C9 15, 13 9, 19 7 C24 5, 27 3, 32 3 Z"
        fill="url(#seal-grad)"
      />
      <circle
        cx="32"
        cy="32"
        r="21"
        fill="none"
        stroke="rgba(255, 224, 200, 0.42)"
        strokeWidth="1.2"
      />
      <path
        d="M32 42.5 C29.5 40.5, 21 34.4, 21 27.9 C21 23.6, 24.4 20.6, 28.2 21.4 C30.1 21.8, 31.3 23.2, 32 24.4 C32.7 23.2, 33.9 21.8, 35.8 21.4 C39.6 20.6, 43 23.6, 43 27.9 C43 34.4, 34.5 40.5, 32 42.5 Z"
        fill="rgba(255, 238, 228, 0.92)"
      />
    </svg>
  );
}
