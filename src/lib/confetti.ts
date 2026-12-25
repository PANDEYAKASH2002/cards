import confetti from "canvas-confetti";

const ROMANTIC_COLORS = [
  "#c83e5b",
  "#e66480",
  "#f49fb0",
  "#f9cbd4",
  "#d9ad6a",
  "#f2d7a4",
  "#fff5ee",
  "#a32443",
];

let cachedHeartShape: confetti.Shape | null = null;
let cachedPetalShape: confetti.Shape | null = null;

function getHeartShape(): confetti.Shape | "circle" {
  if (cachedHeartShape) return cachedHeartShape;
  if (typeof confetti.shapeFromPath === "function") {
    try {
      cachedHeartShape = confetti.shapeFromPath({
        path: "M167 72c19,-38 37,-56 75,-56 42,0 76,33 76,75 0,76 -76,151 -151,227 -76,-76 -151,-151 -151,-227 0,-42 33,-75 75,-75 38,0 57,18 76,56z",
      });
      return cachedHeartShape;
    } catch {
      return "circle";
    }
  }
  return "circle";
}

function getPetalShape(): confetti.Shape | "circle" {
  if (cachedPetalShape) return cachedPetalShape;
  if (typeof confetti.shapeFromPath === "function") {
    try {
      cachedPetalShape = confetti.shapeFromPath({
        path: "M12 0 C22 8, 24 22, 12 32 C0 22, 2 8, 12 0 Z",
      });
      return cachedPetalShape;
    } catch {
      return "circle";
    }
  }
  return "circle";
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Dramatic heart-shaped confetti + rose petal explosion for the gift box opening.
 */
export function fireGiftExplosion(): void {
  if (typeof window === "undefined" || prefersReducedMotion()) return;

  const heart = getHeartShape();
  const petal = getPetalShape();

  // Main central heart burst
  confetti({
    particleCount: 55,
    spread: 95,
    startVelocity: 42,
    gravity: 0.72,
    ticks: 260,
    scalar: 1.35,
    origin: { x: 0.5, y: 0.52 },
    colors: ROMANTIC_COLORS,
    shapes: [heart],
  });

  // Soft golden & cream shimmer burst
  confetti({
    particleCount: 38,
    spread: 120,
    startVelocity: 32,
    gravity: 0.62,
    ticks: 220,
    scalar: 0.95,
    origin: { x: 0.5, y: 0.48 },
    colors: ["#d9ad6a", "#f2d7a4", "#fff5ee", "#f9cbd4"],
    shapes: ["circle", petal],
  });

  // Side petal waves for cinematic fullness
  setTimeout(() => {
    confetti({
      particleCount: 28,
      angle: 60,
      spread: 62,
      startVelocity: 44,
      gravity: 0.65,
      ticks: 280,
      scalar: 1.25,
      origin: { x: 0.14, y: 0.62 },
      colors: ["#c83e5b", "#e66480", "#f49fb0", "#d9ad6a"],
      shapes: [heart, petal],
    });
    confetti({
      particleCount: 28,
      angle: 120,
      spread: 62,
      startVelocity: 44,
      gravity: 0.65,
      ticks: 280,
      scalar: 1.25,
      origin: { x: 0.86, y: 0.62 },
      colors: ["#c83e5b", "#e66480", "#f49fb0", "#d9ad6a"],
      shapes: [heart, petal],
    });
  }, 190);
}

/**
 * Gentle celebratory heart shower for the final surprise screen.
 */
export function fireFinaleConfetti(): void {
  if (typeof window === "undefined" || prefersReducedMotion()) return;

  const heart = getHeartShape();
  const petal = getPetalShape();

  const duration = 2200;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 68,
      spread: 58,
      startVelocity: 26,
      gravity: 0.55,
      ticks: 260,
      scalar: 1.15,
      origin: { x: 0.08, y: 0.35 },
      colors: ["#e66480", "#f49fb0", "#d9ad6a", "#fff5ee"],
      shapes: [heart, petal],
    });
    confetti({
      particleCount: 3,
      angle: 112,
      spread: 58,
      startVelocity: 26,
      gravity: 0.55,
      ticks: 260,
      scalar: 1.15,
      origin: { x: 0.92, y: 0.35 },
      colors: ["#c83e5b", "#f49fb0", "#f2d7a4", "#f9cbd4"],
      shapes: [heart, petal],
    });

    if (Date.now() < end) {
      window.requestAnimationFrame(frame);
    }
  };

  window.requestAnimationFrame(frame);
}

/**
 * Small localized burst when tapping the beating heart.
 */
export function fireHeartTapBurst(x = 0.5, y = 0.4): void {
  if (typeof window === "undefined" || prefersReducedMotion()) return;
  const heart = getHeartShape();

  confetti({
    particleCount: 18,
    spread: 70,
    startVelocity: 24,
    gravity: 0.58,
    ticks: 180,
    scalar: 1.15,
    origin: { x, y },
    colors: ["#c83e5b", "#e66480", "#f7c6ce", "#f0d5a3"],
    shapes: [heart],
  });
}
