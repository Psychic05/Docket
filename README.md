# Docket — Design System & Interactive Prototype

**Docket** is a firsthand product longevity, repairability, and claimed-vs-reality spec-verification platform.

## Repository Structure
- **[`design-system/`](./design-system)** — Figma design tokens (`docket-tokens.css`, `tokens.json`), reusable React components, and 7 design-system skill specs synced from `Docket_Proto`.
- **[`prototype/`](./prototype)** — Versioned interactive React + TypeScript + Vite prototypes:
  - **[`prototype/v.01`](./prototype/v.01)** — Initial interactive build (all 5 screens + 8 dialog flows)
  - **[`prototype/v.02`](./prototype/v.02)** — Visual alignment pass matching the `v5` Figma screens

## Run Prototype Locally
```bash
cd prototype/v.02
npm install
npm run dev
```

## Deploy to Vercel (for Framer Portfolio)
1. Import `Psychic05/Docket` at [vercel.com/new](https://vercel.com/new).
2. Set **Root Directory** to `prototype/v.02`.
3. Click **Deploy** and link the live URL from your Framer site.
