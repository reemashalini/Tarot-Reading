# Arcana

Arcana is a browser-based tarot app for daily reflection, three-card readings, and exploring the 22 cards of the Major Arcana.

## Features

- **Daily Card:** Reveal a card selected from your device’s local date. The card and its orientation stay the same for that date.
- **Three-Card Spread:** Draw three cards for Past, Present, and Future. Reveal them individually or start a new spread.
- **Major Arcana Library:** Search by card name or upright keyword. Open any card to see its upright and reversed meanings, keywords, description, and elemental and planetary or zodiac correspondences.

Arcana runs entirely in the browser. It does not require an account, database, API key, or backend. Search and reveal state reset when you reload the page.

## Run locally

Use Node.js 22.12 or later in the Node 22 series and pnpm 10.34.3, as configured in `.mise.toml`.

```sh
pnpm install
pnpm dev
```

Open the local URL printed by Vite. In Figma Make, use the existing preview panel instead of starting another server.

## Check and build

```sh
pnpm exec tsc --noEmit
pnpm build
pnpm preview
```

The production build goes to `dist/`. `pnpm preview` serves that build locally.

## Project structure

Built with React, TypeScript, Vite, and Tailwind CSS.

| File | Purpose |
| --- | --- |
| `src/App.tsx` | Major Arcana data, daily and spread logic, library, card details, and inline SVG artwork |
| `src/index.css` | Theme, Cinzel and Crimson Pro fonts, and card animations |
| `src/main.tsx` | React entry point |
