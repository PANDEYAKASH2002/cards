/**
 * Centralized content & portrait configuration.
 *
 * TO ADD HER 3D CARTOON PORTRAIT:
 * 1. Save her Pixar-style 3D cartoon portrait image as:
 *      public/images/motu-3d-portrait.png   (or .jpg / .webp)
 * 2. Change PORTRAIT_IMAGE_PATH below to:
 *      "/images/motu-3d-portrait.png"
 *
 * Note: We intentionally use a tasteful floral/gold placeholder SVG by default
 * so there is no fake face pretending to be her and no 404 image errors.
 */
export const PORTRAIT_IMAGE_PATH = "/images/img-1.jpeg";

export const PORTRAIT_ALT = "Cute 3D cartoon portrait of Motu";

export const WELCOME_CONTENT = {
  heading: "Hey Motu!",
  subheading: "I have something special for you...",
  ctaLabel: "Open Your Surprise",
};

export const GIFT_CONTENT = {
  caption: "A little surprise, just for you!",
  hint: "Tap the gift box to unwrap",
  openingText: "Opening something special...",
};

export const LETTER_META = {
  eyebrow: "A Note From My Heart",
  dateLabel: "Always & Forever",
  nextButtonLabel: "One Last Thing...",
  skipTypingLabel: "Reveal all",
};

export const LOVE_LETTER_PARAGRAPHS: string[] = [
  "Hey Motu,",
  "I don't know if I say this enough, but you really mean so much to me.",
  "You bring a kind of happiness into my life that I can't always explain in words. Even the smallest moments with you become special, and somehow, just talking to you can make an ordinary day feel beautiful.",
  "I may not always have the perfect words, and I may not always express everything the way I should, but one thing I want you to always remember is that you are incredibly special to me.",
  "I want to be there for your happy moments, your silly talks, your difficult days, your random moods, and even those moments when you don't feel like saying anything.",
  "You never have to pretend to be okay around me. You can be yourself, always.",
  "No matter what life brings, I want you to know that you are never alone. I am always available for you, whether you need someone to listen, someone to support you, someone to make you smile, or simply someone to sit quietly beside you.",
  "I might not be perfect, but my care for you is genuine.",
  "Thank you for being you, Motu. ❤️",
];

export const LOVE_LETTER_SIGNATURE = {
  closing: "With all my love,",
  name: "Your Person ❤️",
};

export const FINALE_CONTENT = {
  heading: "One last thing, Motu...",
  message:
    "Whenever you need me, remember that I'm just one call or one message away. No matter the situation, I'll always make time for you. You can count on me. ❤️",
  closing: "Always yours. ❤️",
  readAgainLabel: "Read Again ❤️",
  replayGiftLabel: "Replay the gift box",
};

export type AppStage = "welcome" | "gift" | "letter" | "finale";
