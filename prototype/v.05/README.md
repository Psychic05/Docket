# Docket Prototype `v.05` (Frozen Snapshot)

Frozen historical milestone at commit `25f3117` using its self-contained `src/frozen-design-system/` snapshot so future `design-system/` and `v.065+` updates never mutate `v.05`.

## What's New in `v.05`
- **100% Design System Component Purity:** Every screen (`Home`, `Search`, `Product`, `Compare`, `Profile`) composes real Docket primitives (`Field` w/ `Default-Active`/`Filled-Active`, `Dropdown`, `Breadcrumb`, `TabBar`, `Table`, `Thumbnail`, `AvatarGroup`, `AvatarLabel`, `EmptyState`, `Link`, `Button`/`ButtonGroup` locked at `36px`, `Navbar` at `60px`).
- **New `Filters` Sidebar (`773:8866`):** Category dropdown, Min/Max price inputs + dual-thumb `.price-slider`, and all 4 positive-polarity durability `.filter-metric` controls (`Monetary Repair Value`, `Fix Speed`, `Repair Safety`, `Repair Simplicity` — `Any | 6+ | 8+`).
- **Unified `Info Card` (`573:4795`, 10 variants):** 2 types (`Snackbar`, `Info`) × 5 semantic tones (`Default`, `Info`, `Error`, `Success`, `Warning`) wired into all multi-step flows (`Add Product`, `Write Review`, `Report Product`, `Onboarding`, `Reply`) and live app notifications.
- **Unified Research Metrics Across Every Screen:** `Monetary Repair Value`, `Fix Speed`, `Repair Safety`, and `Repair Simplicity` synced across Product `Metrics`, `Filters`, and `Compare`.
- **Frozen `v.04` Snapshot:** `prototype/v.04` is permanently frozen at its `v.04` milestone so `v.05+` evolves cleanly.

## Run Locally
```bash
npm install
npm run dev
```
