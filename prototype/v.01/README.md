# Docket — Interactive Design System & Prototype

**Docket** is a firsthand product longevity, repairability, and claimed-vs-reality review platform built with a strictly flat design system (`2px` borders, `2px / 4px / 8px` radius hierarchy, zero drop shadows, `Saira` + `Inter`).

## Tech Stack
- **React 18 + TypeScript + Vite**
- **Design Tokens:** `design-tokens/docket-tokens.css` & `design-tokens/tokens.json` (synced from `Docket_Proto` Figma variables)
- **Icons:** `lucide-react`
- **AI Design System Skills:** `.agents/skills/` (7 hub-and-spoke skills documenting tokens, typography, and components)

## Run Locally
```bash
npm install
npm run dev
```

## Deploy to Vercel (for Framer Portfolio Link)
1. Push this repo to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new) (Vite is auto-detected; `vercel.json` is included for clean routing).
3. Copy the live HTTPS URL into your Framer portfolio button.
