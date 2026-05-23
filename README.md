# 👁 Illusion Lab

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11-ff69b4?logo=framer)
![Tests](https://img.shields.io/badge/Tests-37%20passing-22c55e?logo=vitest)
![License](https://img.shields.io/badge/License-MIT-orange)

> **Interactive optical illusion gallery** — 11 classic illusions, live parameter controls, perceptual science explanations, and a perception quiz. All rendered in-browser via the Canvas API — no images, pure math.

---

## Problem Statement

Optical illusions are among the most powerful windows into how the human visual system works. They reveal the assumptions, shortcuts, and predictive models that the brain constantly applies to make sense of the world. Yet most illusion galleries on the web are static — a fixed image with a brief caption.

**Illusion Lab** makes illusions interactive and educational:
- Every illusion is rendered with pure Canvas 2D math — no pre-drawn images. This means parameters are truly live.
- Each illusion includes a "Reveal" mode that overlays the objective geometry, making the perceptual distortion visceral and clear.
- A science panel explains the neuroscience: which brain regions are involved, what mechanisms cause the effect, and why it persists even when you know about it.
- A timed quiz tests your own perceptual resistance — and explains why your score is basically determined by physics, not intelligence.

---

## Features

- **11 classic illusions** across 5 perceptual categories: Müller-Lyer, Café Wall, Kanizsa Triangle, Ponzo, Ebbinghaus, Hering, Hermann Grid, Zöllner, White's Illusion, Peripheral Drift, Ames Room
- **Live parameter controls** — sliders adjust every meaningful property of each illusion in real time
- **Reveal mode** — toggle overlay that exposes the true geometry, proving the distortion
- **Perceptual science explanations** — accordion panel with neuroscience behind each illusion
- **Timed perception quiz** — 11 questions, 15 seconds each, with instant explanation after each answer
- **Category filtering + search** — filter by Geometric, Color & Contrast, Motion, Cognitive, Figure & Ground
- **3D hover card effects** — perspective-1000 card tilts with depth shadows in the gallery
- **Full dark/light mode** — system-quality toggle with glassmorphism panels
- **Staggered entrance animations** — Framer Motion grid reveal with per-card delay
- **Previous/Next navigation** — cycle through illusions without returning to gallery
- **Fully accessible** — ARIA labels, keyboard navigation, semantic HTML

---

## Tech Stack

| Technology | Purpose | Why chosen |
|---|---|---|
| **Next.js 14** | Framework (App Router) | Server components, routing, `standalone` Docker output |
| **TypeScript 5 (strict)** | Type safety | Catches parameter/render interface mismatches at compile time |
| **Canvas API** | Illusion rendering | Native, zero-dependency, perfectly precise 2D math |
| **Tailwind CSS 3** | Utility styling | Rapid dark/light mode, glassmorphism, responsive grid |
| **Framer Motion 11** | Animations | Page transitions, staggered card reveals, accordion panels |
| **clsx + tailwind-merge** | Class name merging | Prevents Tailwind class conflicts in conditional styling |
| **Vitest** | Unit testing | 10× faster than Jest, native ES modules, Vite integration |
| **@testing-library/react** | Component testing | Accessible query-based component assertions |

---

## Architecture

```
Browser
   │
   ├── Next.js App Router (React Server Components)
   │      ├── / ─────────────────── Gallery page (filterable, searchable)
   │      ├── /illusions/[slug] ─── Detail page (canvas + controls + science)
   │      └── /quiz ─────────────── Timed perception quiz
   │
   ├── Client Components
   │      ├── IllusionCanvas ──── useEffect + requestAnimationFrame loop
   │      ├── ParameterControls ─ Range sliders → re-render canvas
   │      ├── IllusionCard ────── 3D tilt hover + Framer Motion entrance
   │      ├── QuizGame ────────── State machine: idle → active → result
   │      └── Navigation ──────── Sticky header with dark mode toggle
   │
   └── Pure Logic (no React)
          ├── src/lib/illusions/ ─ 11 render functions (ctx, params) → void
          ├── src/lib/quiz.ts ──── buildQuestions, scoreQuiz, shuffleArray
          └── src/lib/utils.ts ─── cn, clamp, lerp, hexToRgb, formatTime
```

---

## Project Structure

```
illusion-lab/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout + metadata
│   │   ├── globals.css             # Tailwind directives + custom utilities
│   │   ├── page.tsx                # Gallery home page
│   │   ├── illusions/
│   │   │   └── [slug]/
│   │   │       └── page.tsx        # Individual illusion detail page
│   │   └── quiz/
│   │       └── page.tsx            # Quiz mode page
│   ├── components/
│   │   ├── IllusionCanvas.tsx      # Canvas renderer (static + animated)
│   │   ├── IllusionCard.tsx        # Gallery card with 3D hover
│   │   ├── ParameterControls.tsx   # Range slider panel
│   │   ├── QuizGame.tsx            # Full quiz state machine + UI
│   │   └── Navigation.tsx          # Sticky header with dark toggle
│   ├── lib/
│   │   ├── illusions/
│   │   │   ├── index.ts            # Registry + getIllusion() + CATEGORY_LABELS
│   │   │   ├── mullerLyer.ts       # Müller-Lyer illusion renderer
│   │   │   ├── cafeWall.ts         # Café Wall illusion renderer
│   │   │   ├── kanizsa.ts          # Kanizsa Triangle renderer
│   │   │   ├── ponzo.ts            # Ponzo illusion renderer
│   │   │   ├── ebbinghaus.ts       # Ebbinghaus illusion renderer
│   │   │   ├── hering.ts           # Hering illusion renderer
│   │   │   ├── hermannGrid.ts      # Hermann Grid renderer
│   │   │   ├── zollner.ts          # Zöllner illusion renderer
│   │   │   ├── whitesIllusion.ts   # White's Illusion renderer
│   │   │   ├── peripheralDrift.ts  # Peripheral Drift renderer
│   │   │   └── ames.ts             # Ames Room distortion renderer
│   │   ├── quiz.ts                 # Quiz logic: build, shuffle, score, grade
│   │   └── utils.ts                # cn, clamp, lerp, hexToRgb, formatTime
│   └── types/
│       └── illusion.ts             # IllusionDef, ParameterDef, QuizState types
├── tests/
│   ├── setup.ts                    # Canvas mock + jest-dom setup
│   ├── illusions.test.ts           # Registry, render, parameter validation (8 tests)
│   ├── quiz.test.ts                # Quiz logic, scoring, grading (9 tests)
│   ├── utils.test.ts               # Utility function tests (15 tests)
│   └── components.test.tsx         # ParameterControls component tests (5 tests)
├── Dockerfile                      # Multi-stage production build
├── docker-compose.yml              # One-command production deploy
├── docker-compose.dev.yml          # Hot-reload development setup
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── vitest.config.ts
├── .eslintrc.js
├── .prettierrc
├── .env.example
└── .gitignore
```

---

## Quick Start (Docker)

```bash
git clone https://github.com/AgastyaTeja1/project-2026-05-23-illusion-lab.git
cd project-2026-05-23-illusion-lab

cp .env.example .env

docker-compose up -d

# Open http://localhost:3000
```

---

## Local Dev Setup

### Prerequisites

- Node.js 20+
- npm 9+

### Install

```bash
git clone https://github.com/AgastyaTeja1/project-2026-05-23-illusion-lab.git
cd project-2026-05-23-illusion-lab
npm install
```

### Configure

```bash
cp .env.example .env
# No variables needed — edit .env if you add analytics
```

### Run

```bash
npm run dev
# → http://localhost:3000
```

### Test

```bash
npm test          # Run all 37 tests once
npm run test:watch  # Watch mode
npm run test:coverage  # Coverage report
```

### Build

```bash
npm run build
npm start
```

### Lint + Format

```bash
npm run lint
npm run format
```

---

## Environment Variables

| Variable | Required | Default | Description | Example |
|---|---|---|---|---|
| *(none)* | — | — | No variables required. All processing is client-side. | — |
| `NEXT_PUBLIC_ANALYTICS_ID` | No | — | Optional analytics integration (future use) | `G-XXXXXXXX` |

---

## API Documentation

This project is a fully static Next.js app (no API routes). All data lives in the illusion registry.

### Illusion Registry

**`getIllusion(slug: string): IllusionDef | undefined`**

Look up a single illusion by slug. Returns `undefined` if not found.

**`ILLUSIONS: IllusionDef[]`**

All 11 illusions in display order.

**`CATEGORY_LABELS: Record<IllusionCategory, string>`**

Human-readable labels for all 5 categories.

### IllusionDef Schema

```typescript
type IllusionDef = {
  slug: string;              // URL-safe identifier
  name: string;              // Display name
  category: IllusionCategory;
  tagline: string;           // One-line teaser
  description: string;       // What the observer experiences
  scienceExplanation: string; // Neuroscience explanation
  discoveredBy: string;
  year: number;
  parameters: ParameterDef[]; // Adjustable sliders
  animated: boolean;          // Uses requestAnimationFrame?
  render: (p: RenderParams) => void; // Canvas draw function
  quizQuestion: string;
  quizOptions: string[];
  quizCorrectIndex: number;
  quizExplanation: string;
};
```

### Quiz Functions

| Function | Signature | Description |
|---|---|---|
| `buildQuizQuestions` | `() → QuizQuestion[]` | Build questions from all illusions |
| `shuffleArray` | `<T>(T[]) → T[]` | Fisher-Yates shuffle (non-mutating) |
| `createQuizState` | `(questions, timePerQ) → QuizState` | Initialize state with null answers |
| `scoreQuiz` | `(QuizState) → {correct, total, percentage, grade}` | Score a completed quiz |
| `getGradeMessage` | `(grade) → string` | Human message for A+/A/B/C/D/F |

---

## The Illusions

| # | Name | Category | Year | Discoverer |
|---|---|---|---|---|
| 1 | Müller-Lyer | Geometric | 1889 | Franz Carl Müller-Lyer |
| 2 | Café Wall | Geometric | 1979 | Richard Gregory |
| 3 | Kanizsa Triangle | Figure & Ground | 1955 | Gaetano Kanizsa |
| 4 | Ponzo | Geometric | 1911 | Mario Ponzo |
| 5 | Ebbinghaus | Geometric | 1902 | Hermann Ebbinghaus |
| 6 | Hering | Geometric | 1861 | Ewald Hering |
| 7 | Hermann Grid | Color & Contrast | 1870 | Ludimar Hermann |
| 8 | Zöllner | Geometric | 1860 | J.K.F. Zöllner |
| 9 | White's Illusion | Color & Contrast | 1979 | Michael White |
| 10 | Peripheral Drift | Motion | 2000 | Pinna & Brelstaff |
| 11 | Ames Room | Cognitive | 1946 | Adalbert Ames Jr. |

---

## Design System

### Color Palette

| Token | Value | Usage |
|---|---|---|
| Brand Orange | `#f97316` | CTAs, active states, reveal overlay |
| Slate 950 | `#0f172a` | Dark mode background |
| Slate 50 | `#f8fafc` | Light mode background |
| Slate 400 | `#94a3b8` | Muted text |
| Green 500 | `#22c55e` | Reveal mode, correct answers |
| Red 500 | `#ef4444` | Wrong answers, timer warning |

### Typography

- **Font:** System UI stack (no external fonts, fastest load)
- **Scale:** `text-xs` (12px) → `text-5xl` (48px)
- **Hero:** `font-black tracking-tight` with `gradient-text` (orange-to-pink)

### Design Trends Implemented

1. **Glassmorphism** — `backdrop-blur-md bg-white/5 border-white/10` on all panels and controls
2. **3D Hover Effects** — `perspective(1000px) rotateX/Y` on gallery cards, computed from mouse position
3. **Motion UI** — Framer Motion `initial/animate/exit` on page content, AnimatePresence for accordion and quiz transitions
4. **Micro-interactions** — `active:scale-95` on all buttons, hover color shifts on nav links, timer bar color change at 5s
5. **Gradient Accents** — `gradient-text` on hero title, gradient progress bars, shimmer utility class
6. **Dark Mode** — Full system with `isDark` prop threading + `bg-slate-950` / `bg-slate-50` roots
7. **Skeleton/Loading States** — N/A (all data is synchronous client-side)
8. **Neubrutalism** — Category badge borders with high-contrast colors, strong box-shadow on hover cards

---

## Performance

- **No external fonts** — zero layout shift from font loading
- **Canvas rendering** — all illusions are computed geometry, not decoded images
- **Tree-shaken imports** — each illusion file imported individually, not as a barrel
- **Static generation** — Gallery and Quiz pages are statically generated at build time
- **requestAnimationFrame** — animated illusions only run their loop when mounted, cancelled on unmount
- **Bundle sizes:** First Load JS = 87 kB shared + ~2.5 kB per page (excellent for Next.js)
- **No database** — zero cold-start latency, infinite scale

---

## Security

- **No user input goes to a server** — fully client-side, zero XSS attack surface
- **No third-party scripts** — no tracking pixels, no CDN dependencies in production
- **Content Security Policy** — can be added via `next.config.js` `headers()` for production hardening
- **No secrets** — `.env.example` documents only optional analytics keys
- **Dependency audit** — run `npm audit` to check for vulnerabilities in dependencies

---

## Deployment

### Railway

```bash
railway login
railway init
railway up
```

### Fly.io

```bash
fly launch --name illusion-lab
fly deploy
```

### DigitalOcean App Platform

1. Push to GitHub
2. Create App → select repository
3. Set build command: `npm run build`
4. Set run command: `node .next/standalone/server.js`
5. Set environment: `PORT=3000`

### VPS (any cloud)

```bash
git clone https://github.com/AgastyaTeja1/project-2026-05-23-illusion-lab.git
cd project-2026-05-23-illusion-lab
docker-compose up -d
# Nginx reverse proxy → localhost:3000
```

---

## Known Limitations

- **Peripheral Drift** is a simplified version — the true Pinna-Brelstaff illusion uses very specific color sequences (`black → white → dark gray → light gray`) that are difficult to render with pure procedural segment fills while maintaining the effect strongly. The current version gives a mild impression.
- **Rotating Snakes** illusion (by Akiyoshi Kitaoka) requires specific copyrighted tile patterns and is not included. It cannot be cleanly reproduced procedurally.
- **Checker Shadow** (Adelson) was excluded because convincingly rendering a realistic 3D cylinder shadow on a checkerboard requires raytracing-level shading, which is beyond a simple 2D canvas implementation.
- **Canvas rendering is blocking** — very large canvas sizes on slow devices may cause frame drops for animated illusions. The canvas dimensions are fixed to reasonable preview sizes.
- **No URL state for parameters** — changing sliders does not update the URL, so parameter configurations can't be shared via link (future enhancement).

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/new-illusion`
3. Add your illusion in `src/lib/illusions/yourIllusion.ts` implementing `IllusionDef`
4. Register it in `src/lib/illusions/index.ts`
5. Add tests in `tests/illusions.test.ts`
6. Run `npm test` and `npm run build` — both must pass
7. Submit a PR with a description of the perceptual mechanism

### Coding Standards

- TypeScript strict mode — no `any`, no `!` non-null assertions without a comment
- All `render` functions must be pure (no side effects outside `ctx`)
- Parameters must have sensible defaults that produce a clear illusion
- Every illusion must have a `quizQuestion` with 2-3 options and a correct index
- No external runtime dependencies

---

## License

MIT © 2026 — feel free to use, remix, and share.
