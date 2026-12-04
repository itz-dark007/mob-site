# Shashank Kumar — Portfolio

A dark-mode-first personal portfolio built with Next.js (App Router), React, Tailwind CSS v4, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run build
npm start
```

## Project structure

```
app/
  layout.tsx        Fonts, metadata, global shell
  page.tsx          Single-page portfolio (all sections)
  globals.css       Design tokens, glass effects, themes, animations
  icon.jpeg         Anchor favicon (copied from assets/SK.jpeg)
assets/
  SK.jpeg           Anchor/dragon logo
  amka.png          Amka wordmark
components/
  site-nav.tsx      Sticky glass nav, scroll spy, theme toggle and scroll progress
  amka-logo.tsx     Compact SVG Amka wordmark
  motion-primitives/text-scramble.tsx   Hero name scramble animation
  hero.tsx          Hero + terminal card + highlight strip
  about.tsx         Bio and categorised tech stack
  experience.tsx    Timeline
  projects.tsx      Filterable project grid (client)
  awards.tsx        Honors table
  community.tsx     Ambassador, clubs, conferences
  education.tsx     Degree + PUC
  contact.tsx       Contact card + copy email
  copy-email.tsx    Clipboard button with fallback
lib/
  data.ts           All site content in one typed file
```

## Editing content

Everything textual lives in `lib/data.ts` — profile links, skills, experience, projects, awards, community, and education. Update it there and every section stays in sync.

## Notes

- The one-click theme button switches between dark and light and remembers the selection locally; dark is the default.
- The thin green progress bar tracks the page scroll position.
- Motion effects respect `prefers-reduced-motion`; the theme wipe falls back to an immediate switch when reduced motion is enabled or the browser lacks View Transitions.
