# Kechirasiz — interactive apology site

A single-page, cosmic-themed apology experience built with React, Vite, Tailwind CSS, and Framer Motion.

## Project structure

```
kechirasiz/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.jsx              # React entry point
│   ├── index.css             # Tailwind + base styles
│   ├── App.jsx                # Step flow, timing, background state
│   ├── components/
│   │   ├── GlassButton.jsx    # Shared glassmorphism button
│   │   ├── RunawayButton.jsx  # The dodging "Hali yo'q" button
│   │   └── RevealText.jsx     # Staggered fade/blur text reveal
│   ├── sections/
│   │   ├── IntroSection.jsx
│   │   ├── SecondSection.jsx
│   │   ├── ApologySection.jsx
│   │   ├── FinalSection.jsx
│   │   └── SuccessSection.jsx
│   └── effects/
│       └── CosmicBackground.jsx  # Canvas star field, particles, meteors
```

## Getting started

```bash
npm install
```

## Development

```bash
npm run dev
```

Opens a local dev server (usually http://localhost:5173) with hot reload.

## Production build

```bash
npm run build
```

Outputs a static, deployable site to `dist/`. Preview it locally with:

```bash
npm run preview
```

You can host the contents of `dist/` anywhere that serves static files (Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.), or just open `dist/index.html` after building.

## How the runaway button works

`RunawayButton.jsx` keeps a small state machine: `idle → dodging → vanishing → gone`.

- On desktop, hovering the button (`onMouseEnter`) counts as an "attempt." On mobile, a `touchstart` on the button counts the same way (with `preventDefault` so it doesn't also register as a tap).
- Each attempt computes a new random position within the viewport, with an 28px margin from every edge so it can never leave the screen. It samples a few candidate positions and keeps whichever one is farthest from the button's last spot, so consecutive dodges read as genuinely different directions and distances instead of small jitters.
- The button is repositioned with a Framer Motion spring (`x`/`y` transform on a `position: fixed` element), which is what gives the dodge its smooth, elastic feel rather than a hard jump.
- After 5 dodges, instead of moving again the button fades and scales down over half a second, then unmounts. There's no loop and no dead end — the visitor always lands on "Ha 🤍".

## Notes on the background

`CosmicBackground.jsx` draws everything on a single `<canvas>` for performance (no per-star DOM nodes): a field of ~70–180 twinkling stars sized to the viewport, a small number of slow-drifting dust particles, and occasional diagonal meteors with a soft gradient trail. Three props drive the scripted beats in `App.jsx`:

- `calm` — slows twinkling and meteor spawn rate, paired with a dark overlay fade, for the hushed moment before the final question.
- `burst` — increment it to guarantee exactly one meteor fires immediately (used for the transition beat and the acceptance moment).
- `radiant` — brightens stars and particles slightly after "Ha 🤍" is pressed.

`prefers-reduced-motion` is respected: meteor spawning is skipped and all CSS transitions collapse to near-zero duration for visitors with that OS setting on.
