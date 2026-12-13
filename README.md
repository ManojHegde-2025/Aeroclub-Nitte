# AeroClub Nitte — Official Website

> *"If it's about the skies, then it's about us."*

The official website for **AeroClub Nitte**, the aeromodelling, UAV, and drone innovation club of **NMAM Institute of Technology, Nitte**. Built with React, TypeScript, Vite, Tailwind CSS v4, and Framer Motion.

---

## Tech Stack

- **Framework:** React 19 + TypeScript 5.7
- **Build Tool:** Vite 6
- **Routing:** React Router v7 (`react-router-dom`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)

---

## Project Structure

```text
├── index.html
├── package.json
├── public/
│   └── images/
│       ├── achievements/     # 26 competition & award photographs
│       ├── events/           # 12 workshop & outreach photographs
│       ├── gallery-slides/   # 21 flight archive photographs
│       ├── home/             # Hero banner, logo, & capability images
│       ├── mentors/          # Mentor portraits
│       ├── projects/         # 10 UAV & RC project photographs
│       ├── sponsors/         # 6 sponsor logos
│       └── team/             # 65 member portraits
└── src/
    ├── App.tsx               # Route definitions
    ├── index.css             # Theme tokens, fluid typography, marquee keyframes
    ├── components/
    │   ├── home/             # CinematicHero
    │   ├── layout/           # Header, Footer, Layout, PageHero
    │   ├── team/             # TeamMarqueeShowcase
    │   └── ui/               # DetailModal, ImagePlaceholder, MotionPrimitives
    ├── data/                 # Typed content modules (home, events, projects, team, mentors, achievements, legal, siteConfig)
    └── pages/                # Route page components
```

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Development

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev
```

### Production Build & Preview

```bash
# Typecheck and build for production
npm run build

# Preview the production build locally
npm run preview
```

