# VaidyaQuest

An interactive 3D study arcade built for **BAMS** (Bachelor of Ayurvedic Medicine and Surgery) students — combining real open-source 3D human anatomy, cross-domain domino recall, spaced repetition, and focused game modes.

## Features

- **Atlas (Real 3D BodyParts3D)** — Lazy-loaded Three.js adult male anatomy model ([`public/models/anatomy-male.glb`](public/models/anatomy-male.glb), **128 selectable meshes** across 134 GLB nodes) with X-ray dimming, smooth camera fly-to, layer peeling (Skin, Muscles, Skeleton, Organs, Vessels, Nerves), color-coded **Marma Points**, and **Recall / Swap / Inspect** modes.
- **Chain (Daily 5 Domino Recall)** — Cross-domain 5-link chains connecting *Anatomy → Physiology/Dosha → Trap → Herb*, with **Voice-to-Lock** (`en-IN` Web Speech API), auto-synthesized 10-mark exam answer paragraphs, and a downloadable high-DPI **Share Card PNG**.
- **Herbs (Dravyaguna)** — Swipe matchmaker paired with patient presentations, a Latin binomial typing sprint, and a searchable herb library.
- **Verses (Samhita)** — Live-lyrics–style Sanskrit pacing over an 85 BPM Web Audio groove, plain-letter cloze recall, and *pada* arrange mode.
- **Blitz & Clinical Cases** — 60-second rapid-fire NCISM exam-trap roulette (3 lives + 50:50 hints) and step-by-step Tridosha clinical case battles.
- **Review & Guide** — **FSRS v6** (`ts-fsrs`) spaced-repetition deck wired across every game answer via `recordAnswer()`, honest **Readiness** score (`coverage × accuracy × freshness`), copyable 10-mark exam answer blueprints, 48-hour study guide, local-timezone streaks, and validated JSON backup/restore.
- **Quick Jump (`⌘K` / `Ctrl+K`)** — Spotlight command palette to jump straight to any organ, bone, herb, verse, or blueprint.

## Run Locally

```bash
npm install
npm test
npm run build
npm start
```

Or for development with hot reload:

```bash
npm run dev
```

Requires Node.js 20+. Open `http://localhost:8080`. The Node server enables gzip compression for HTML, JS, CSS, JSON, SVG, and GLB assets and safely returns `400` on malformed URLs.

## Open-Source Stack & Attribution

- **Anatomy:** BodyParts3D 4.0 © The Database Center for Life Science (DBCLS), CC BY 4.0, as processed and compressed by [open-anatomy-3d](https://github.com/MervinR07/open-anatomy-3d) (CC BY 4.0). Only the adult male model (`anatomy-male.glb`, 128 meshes) is bundled in this repository.
- **Three.js** (MIT) — WebGL rendering, `OrbitControls`, `GLTFLoader`, and `MeshoptDecoder`.
- **ts-fsrs** (MIT) — FSRS v6 spaced-repetition scheduler.
- **Lucide** (ISC) & **canvas-confetti** (ISC) — UI icons and milestone bursts.
- **Vite** (MIT) — Production bundler with lazy-loaded 3D code splitting.

## Roadmap

- Split `src/main.js` into per-tab modules.
- Expand verified content depth for one full professional year with BAMS faculty review and source citations per card.
- Observe BAMS students using the app unassisted to trim modes down to the highest-retention loop.
