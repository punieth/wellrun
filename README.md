# Wellrun Website

Public website for **Wellrun** — a modern local business advisor and technology partner helping independent and growing businesses improve operations, customer relationships, and everyday work through better processes and practical technology.

## Stack

- **Astro** (`7.4.1`) — static-first web framework
- **React** (`^19.3.1`) via `@astrojs/react` (`7.1.0`) — selective interactive islands (`MobileNav`, `ConversationStarter`)
- **TypeScript** (`^6.0.3`, strict mode via `astro/tsconfigs/strict`) + `@astrojs/check`
- **Tailwind CSS** (`^4.3.5`) via `@tailwindcss/vite`
- **Typography**: Self-hosted `Plus Jakarta Sans Variable` + `DM Sans Variable` via Fontsource
- **npm** — package manager

## Brand Colour System

- Electric blue: `#174BE8` (dominant brand colour)
- Lime: `#C9F36A` (selective accent, paired with dark ink `#17212D`)
- Dark ink: `#17212D`
- Cloud white: `#F5F7FC`

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SiteHeader.astro
│   │   │   └── SiteFooter.astro
│   │   ├── react/
│   │   │   ├── MobileNav.tsx
│   │   │   └── ConversationStarter.tsx
│   │   ├── sections/
│   │   │   ├── Hero.astro
│   │   │   ├── WhatWeDo.astro
│   │   │   ├── BusinessesWeHelp.astro
│   │   │   ├── ProblemsWeImprove.astro
│   │   │   ├── HowItWorks.astro
│   │   │   ├── AboutWellrun.astro
│   │   │   └── StartConversation.astro
│   │   └── ui/
│   │       ├── Button.astro
│   │       └── Container.astro
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Local Development

Requires **Node.js 22.12.0+** and **npm**.

```bash
npm install
npm run dev     # http://localhost:5176 (strictPort: true)
npm run check   # Astro & TypeScript diagnostics
npm run build   # Production static build
npm run preview # Preview production build
```
