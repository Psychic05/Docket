# Docket Design System

Design tokens, component specifications, 1-file-per-component React library, and AI design-system skills for **Docket** (`Docket_Proto`).

## Visual Grammar
- **Strictly flat:** Zero drop shadows anywhere.
- **2px borders:** All containers, cards, inputs, and buttons use `2px` (`--border-width-md`) semantic borders.
- **Radius hierarchy:** `2px` (atomic: Button, Input, Badge, Tag) → `4px` (composed: Product Card, Metric Box, Compact Empty State) → `8px` (large: Review Card, Dialog shells, Section cards).
- **Typography:** `Saira` (`H1`–`H6`) + `Inter` (`body-lg`, `body-md`, `body-sm`, `caption`).

## Structure
- `tokens/` — `docket-tokens.css` & `tokens.json` (`Primitive → Alias → Semantic → Responsive`)
- `types/` — `docket.ts` shared TypeScript interfaces and `TIER_META`
- `components/ui/` — 21 individual UI component files (`Button.tsx`, `Tag.tsx`, `Badge.tsx`, `Input.tsx`, `Dropdown.tsx`, `TextArea.tsx`, `CheckboxLabel.tsx`, `RadioButtonLabel.tsx`, `SwitchLabel.tsx`, `ButtonGroup.tsx`, `IconButton.tsx`, `Link.tsx`, `Breadcrumb.tsx`, `TabBar.tsx`, `PaginationBar.tsx`, `ProgressBar.tsx`, `ProsCons.tsx`, `AvatarLabel.tsx`, `EmptyState.tsx`, `DialogShell.tsx`, `Popup.tsx`)
- `components/custom/` — 14 individual custom & flow component files (`Navbar.tsx`, `Footer.tsx`, `CompareFloat.tsx`, `Metrics.tsx`, `ProductCard.tsx`, `ReviewCard.tsx`, `SignupLogin.tsx`, `Onboarding.tsx`, `AddProduct.tsx`, `ReviewFlow.tsx`, `AddVariant.tsx`, `ReportProduct.tsx`, `ReportReview.tsx`, `Reply.tsx`)
- `skills/` — 7 hub-and-spoke design system skill documents synced from `Docket_Proto`
