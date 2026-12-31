<img src="public/favicon.svg" width="56" height="56" alt="G1Ace logo">

# G1Ace — Official Ontario G1 Study Platform

**Live App:** [https://dembaiscodingg.github.io/g1ace/](https://dembaiscodingg.github.io/g1ace/)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/DembaIsCodingg/g1ace)

An interactive, clean, and easy-to-learn web application built to help you master the **Ontario G1 Knowledge Test** directly from official sources (*The Official MTO Driver’s Handbook* & Ontario Highway Traffic Act, including 2025 updates).

## Features

- **Smart Study Dashboard**: Dynamic G1 Readiness Score (0–100%), progress bars across Handbook, Signs, and Question Bank, next-best-action recommendations, and mock exam history.
- **8-Module Official MTO Handbook Guide**: Bite-sized, scannable chapters with 3-point memory summaries, direct links to official `ontario.ca` chapters, inline 3-question Quick Checks, and interactive labs:
  - **Interactive Hill Parking Wheel Visualizer** (toggle Uphill/Downhill + Curb/No Curb)
  - **G1 vs. G2 Licence Comparison Table**
  - **Interactive Demerit Points Explorer** (with Novice Escalating Sanctions flags)
- **Road Signs Studio**: 32 hand-crafted vector SVG Ontario MTO road signs, category filtering & search, detailed driver-action drawers, and **3D spaced-repetition flashcards** (with keyboard shortcuts `Space`, `1`, `2`).
- **Authentic DriveTest G1 Mock Exam Simulator**:
  - Full 40-question official format (**20 Road Signs + 20 Rules of the Road**) enforcing the exact **independent 16/20 (80%) per-section pass mark**.
  - Also includes **Signs Only (20 Q)**, **Rules Only (20 Q)**, **Weak Spots Drill**, and **Quick 10 Sprint**, in either **Study Mode** (instant explanations) or **Strict Exam Mode**.
  - 72 verified MTO questions, including official MTO "Test Yourself" sample questions.
- **Numbers, Demerits & Test-Day Cheat Sheet**: Interactive **Memory Quiz Mode** (hide/reveal numbers), Sign Shape & Colour Decoder, Demerit Point Schedule, and interactive DriveTest Day Checklist.
- **Local-First & Dark Mode**: Automatic progress persistence via `localStorage` with light and dark themes.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start local Vite dev server
- `npm run build` — Type-check and build production bundle
- `npm test` — Run Vitest content & exam engine integrity suite
- `npm run preview` — Preview production build locally

## Official Sources

All content is based on [The Official MTO Driver’s Handbook (Ontario.ca)](https://www.ontario.ca/document/official-mto-drivers-handbook) and [DriveTest Ontario](https://drivetest.ca/tests/knowledge-tests/). G1Ace is an independent study aid and is not affiliated with DriveTest or the Government of Ontario.
