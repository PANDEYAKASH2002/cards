# A Little Surprise for My Motu ❤️

A single-page interactive digital love letter built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4 CLI** (no PostCSS!), **Framer Motion**, **Lucide React**, and **canvas-confetti**.

## Replace With Her 3D Cartoon Portrait

1. Put her Pixar-style 3D cartoon portrait image in:
   ```
   public/images/motu-3d-portrait.png
   ```
   (JPG or WebP work too.)
2. Open [src/lib/content.ts](./src/lib/content.ts) and update:
   ```ts
   export const PORTRAIT_IMAGE_PATH = "/images/motu-3d-portrait.png";
   ```

The placeholder image at `public/images/motu-3d-portrait-placeholder.svg` is intentionally a soft floral/gold romantic frame with no random face.

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm start
```

## Notes

- **No PostCSS**: Tailwind CSS v4 is compiled directly with `@tailwindcss/cli` from `src/styles/tailwind.css` into `src/app/globals.css` during `dev` and `build`.
- **Optional Music**: Gentle romantic music-box chime generated with the Web Audio API (no external MP3 files required). Starts muted until toggled on.
- **Edit Letter Content**: All messages and headings live cleanly in `src/lib/content.ts`.
