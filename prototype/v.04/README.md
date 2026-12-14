# Docket Prototype — v.03

Interactive React + TypeScript prototype wired directly to the 1:1 Figma-aligned **`design-system/`** (`tokens/` + 42 individual `components/ui/` and `components/custom/` files) with zero duplicated component code.

## Highlights
- **Single source of truth:** Imports tokens (`@docket/tokens/docket-tokens.css`), types (`@docket/types/docket`), and all UI/Custom/Flow components (`@docket/components`) directly from `../../design-system/`.
- **1:1 Figma parity:** Uses exact `Docket_Proto` spacing (`4/8/12/16/20`), `80px` Navbar, `36px` dashed/solid Tags, `16px/20px` Buttons, borderless Badges & ProsCons, `2px`-radius Metrics, and `ReviewCard` with `.profile-bar`.
- **Full interactivity:** All 5 v5 screens (`Home`, `Search Results`, `Product Page`, `Compare` with 4th+ horizontal scroll, `Profile`), `Compare Float`, and all 8 guest-gated dialog flows.

## Local Development
```bash
npm install
npm run dev
```

## Vercel Deployment
Set **Root Directory** to `prototype/v.03`.
