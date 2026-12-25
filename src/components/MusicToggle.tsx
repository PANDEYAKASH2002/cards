"use client";

import React from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

interface MusicToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicToggle({ isPlaying, onToggle }: MusicToggleProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? "Mute background music" : "Play gentle background music"}
      className="glass-pill fixed top-4 right-4 sm:top-6 sm:right-6 z-50 flex items-center gap-2 rounded-full px-3.5 py-2 text-xs sm:text-sm font-medium text-ink-soft transition-colors hover:text-crimson cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
    >
      {isPlaying ? (
        <>
          <Volume2 className="h-4 w-4 text-crimson" aria-hidden="true" />
          <span className="hidden sm:inline">Music On</span>
          <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
            {[0, 0.2, 0.1].map((delay, i) => (
              <motion.span
                key={i}
                className="w-[2px] rounded-full bg-crimson"
                animate={{ height: ["35%", "100%", "45%"] }}
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  repeatType: "mirror",
                  delay,
                }}
              />
            ))}
          </span>
        </>
      ) : (
        <>
          <VolumeX className="h-4 w-4 text-ink-muted" aria-hidden="true" />
          <span className="hidden sm:inline">Music Off</span>
        </>
      )}
    </motion.button>
  );
}
