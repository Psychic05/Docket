# Docket Design System

Design tokens, component specifications, reusable React components, and AI design-system skills for **Docket** (`Docket_Proto`).

## Visual Grammar
- **Strictly flat:** Zero drop shadows anywhere.
- **2px borders:** All containers, cards, inputs, and buttons use `2px` (`--border-width-md`) semantic borders.
- **Radius hierarchy:** `2px` (atomic: Button, Input, Badge, Tag) → `4px` (composed: Product Card, Metric Box, Compact Empty State) → `8px` (large: Review Card, Dialog shells, Section cards).
- **Typography:** `Saira` (`H1`–`H6`) + `Inter` (`body-lg`, `body-md`, `body-sm`, `caption`).

## Structure
- `tokens/` — `docket-tokens.css` & `tokens.json` (`Primitive → Alias → Semantic → Responsive`)
- `components/` — Reusable React components (`ui/` primitives + `custom/` domain components)
- `skills/` — 7 hub-and-spoke design system skill documents synced from `Docket_Proto`
