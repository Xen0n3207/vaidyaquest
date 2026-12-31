# VaidyaQuest

An interactive, Apple-HIG-inspired 3D study arcade built for **BAMS** (Bachelor of Ayurvedic Medicine and Surgery) students — combining real open-source 3D human anatomy, cross-domain domino recall, spaced repetition, and bite-sized game modes.

## Features

- **Atlas (Real 3D BodyParts3D)** — Interactive Three.js human anatomy with 128 live selectable meshes, X-ray dimming, smooth camera fly-to, layer peeling (Skin, Muscles, Skeleton, Organs, Vessels, Nerves), color-coded **Marma Points**, and **Recall / Swap / Inspect** modes.
- **Chain (Daily 5 Domino Recall)** — Cross-domain 5-link chains connecting *Anatomy → Physiology/Dosha → Trap → Herb*, with **Voice-to-Lock** (`en-IN` Web Speech API), auto-synthesized 10-mark exam answer paragraphs, and a downloadable high-DPI **Share Card PNG**.
- **Herbs (Dravyaguna)** — Wallet-style swipe matchmaker paired with patient presentations, a Latin binomial typing sprint, and a searchable herb library.
- **Verses (Samhita)** — Live-lyrics–style Sanskrit pacing over an 85 BPM Web Audio groove, plain-letter cloze recall, and *pada* arrange mode.
- **Blitz & Clinical Cases** — 60-second rapid-fire NCISM exam-trap roulette (3 lives + 50:50 hints) and step-by-step Tridosha clinical case battles.
- **Review & Guide** — Real **FSRS v6** (`ts-fsrs`) spaced-repetition deck, copyable 10-mark exam answer blueprints, 48-hour pass kit, progress tracking, and JSON backup/restore.
- **Quick Jump (`⌘K` / `Ctrl+K`)** — Spotlight command palette to jump straight to any organ, bone, herb, verse, or blueprint.

## Run Locally

```bash
npm install
npm run build
npm start
```

Or for development with hot reload:

```bash
npm run dev
```

Requires Node.js 20+. Open `http://localhost:8080`.

## Open-Source Stack & Attribution

- **Anatomy:** BodyParts3D © The Database Center for Life Science (CC BY 4.0); female organs: Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0); female body: MakeHuman (CC0). Modified by [open-anatomy-3d](https://github.com/MervinR07/open-anatomy-3d), CC BY 4.0.
- **Three.js** (MIT) — WebGL rendering, `OrbitControls`, `GLTFLoader`, and `MeshoptDecoder`.
- **ts-fsrs** (MIT) — FSRS v6 spaced-repetition scheduler.
- **Lucide** (ISC) & **canvas-confetti** (ISC) — UI icons and milestone bursts.
- **Vite** (MIT) — Production bundler.
