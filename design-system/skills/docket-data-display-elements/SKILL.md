---
name: docket-data-display-elements
description: >-
  Complete reference and usage guide exclusively for the Data Display Components
  group in the Docket_Proto Figma design system (Badge, Tag, Carousel, Progress
  Bar, Info Card, Table, Avatar Label, Avatar Group, Thumbnail, Pros/Cons, and Empty
  State). Teaches AI agents which data display components exist, their exact
  variants, configurable properties, and how nested sub-components relate.
---

# docket-data-display-elements (`Docket_Proto` — Data Display Components Only)

> **Scope Boundary:** This skill covers **exclusively** the components inside the **`→ DATA DISPLAY COMPONENTS`** group of `Docket_Proto` (`fileKey: 6df8vFHs9fIKwtwpfhfjIG`). *(Note: `Button Group` and `Tab Bar` moved to Navigation; `Product Card`, `Review Card`, and `Metric Box` live in Custom Components.)*

---

## 1. Available Data Display Components (Public vs. Internal)

Always instantiate **Public Components** on screens. Dot-prefixed components (`.`) are **internal building blocks**—never place them standalone; configure them *inside* their parent public component.

| Public Component | Figma Type & ID | Internal Sub-Component(s) Used | Primary Purpose |
|---|---|---|---|
| **`Badge`** | `COMPONENT_SET` (`315:4915`) | — | Non-interactive glanceable indicator: `Number` (`≤2` digits), `Dot` (`≥3` digits), `Dot-small` (`12px` compact), or `Pill` (short status text like `Best`, `Verified`, `Mixed`, `Overstated`). |
| **`Tag`** | `COMPONENT_SET` (`315:5003`) | — | Interactive toggleable filter/item pill (`Default` = inactive with `+`, `Selected` = active with `×`). |
| **`Carousel`** | `COMPONENT` (`315:5800`) | `.carousel-item` (`315:5717`), `.carousel-bar` (`315:5790`) | Media/content carousel arrow controls + slide progress bar. |
| **`Progress Bar`** | `COMPONENT` (`316:5829`) | `.progress-bar` (`315:5822`) | Displays completion progress visually with an optional text label. |
| **`Info Card`** *(formerly `Popup`)* | `COMPONENT_SET` (`573:4795`) | — | Unified notification & inline status surface (`Type=Snackbar \| Info` × `Tone=Default \| Info \| Error \| Success \| Warning`). Used both for floating Snackbars and inline flow status/preview cards. |
| **`Table`** | `COMPONENT_SET` (`434:7347`) | `.row` (`434:6571`), `.column` (`434:6416`), `.Cells` (`318:30`), `.cell-item` (`318:25`) | Structured tabular data in `Row-Table` or `Column-Table` orientation. |
| **`Avatar Label`** | `COMPONENT` (`318:2163`) | `.avatar-item` (`318:2133`) | Displays a single profile avatar (photo or 1–2 char initials) paired with an optional username. |
| **`Avatar Group`** | `COMPONENT` (`318:2158`) | `.avatar-item` (`318:2133`) | Displays a connected group of user profiles. **Max 8 items**; use a 9th overflow item with dots (`...`) when >8. |
| **`Thumbnail`** | `COMPONENT_SET` (`346:1379`) | — | Responsive aspect-ratio image frame (`16:9`, `1:1`, `4:3`). |
| **`Pros/Cons`** | `COMPONENT_SET` (`561:3953`) | — | Displays product pros and cons inside other components or standalone (`Padding=Lg Padding | Sm Pdding | None`). |
| **`Empty State`** | `COMPONENT_SET` (`591:1547`) | `Button` (`Type=Outline`) | Structured fallback when a page, table, search, or list has no items (`Type=Page | Compact`). |

---

## 2. Composition & Relationship Map

```text
Badge (315:4915)       ──▶ Standalone indicator (Status × Type: Number | Dot | Dot-small | Pill)
Tag (315:5003)         ──▶ Standalone interactive filter pill (Status × Type: Default | Selected)
Info Card (573:4795)   ──▶ Type=Snackbar | Info × Tone=Default | Info | Error | Success | Warning (10 variants)
Thumbnail (346:1379)   ──▶ Standalone aspect-ratio image container (Aspect Ratio: 16:9 | 1:1 | 4:3)
Pros/Cons (561:3953)   ──▶ Standalone or nested pros/cons block (Padding: Lg Padding | Sm Pdding | None)
Empty State (591:1547) ──▶ Type=Page (8px radius, centered) | Type=Compact (4px radius, inline) + Button (Outline)

Carousel (315:5800)
 ├── .carousel-item (315:5717) [Type=Left | Right]
 └── .carousel-bar (315:5790)

Progress Bar (316:5829)
 ├── Optional Label (Label#316:68, ↪ Content#316:67)
 └── .progress-bar (315:5822)

Table (434:7347) [Type=Row-Table | Column-Table]
 ├── Row-Table (434:7017)    ──▶ .row (434:6571) [Type=Heading | Content]    ──▶ .Cells (318:30) [Type=Heading | Content] ──▶ .cell-item (318:25) [Label#434:8]
 └── Column-Table (434:7346) ──▶ .column (434:6416) [Type=Heading | Content] ──▶ .Cells (318:30) [Type=Heading | Content] ──▶ .cell-item (318:25) [Label#434:8]

Avatar Label (318:2163) ──▶ .avatar-item (318:2133) + optional username (Label#318:8, ↪ Label#318:7)
Avatar Group (318:2158) ──▶ .avatar-item (318:2133) × 1..8 (+ 9th overflow dots if >8)
```

**Exact Figma Naming Quirks (Do Not "Fix" When Calling Figma APIs):**
- `.carousel-item` uses **`Status=Focu`** (missing trailing `s`).
- `Pros/Cons` uses **`Padding=Sm Pdding`** (missing `a`).

---

## 3. Component-by-Component Specifications

### 3.1 `Badge` (`315:4915` — `COMPONENT_SET`)
- **Usage:** Displays glanceable data. Non-interactive unless stated otherwise.
  - `Number`: `≤2` digits (with or without `-`).
  - `Dot`: `≥3` digits or standard dot indicator.
  - `Dot-small`: compact `12×12` dot to conserve space.
  - `Pill`: short read-only status text (`2px` radius `Border Radius/Md`, `24px` height — e.g., `Best`, `Verified`, `Mixed`, `Overstated`, `Low`).
- **Variants (`Status` × `Type` — `16` total):**
  - `Status`: `Default` (default), `Info` (Pill only), `Error`, `Success`, `Warning`, `Disabled`
  - `Type`: `Number` (default — `surface/active` + `text/on-active` for Default; `surface/{success|warning|error}` + `text/on-{success|warning|error}` for status), `Dot` & `Dot-small` (`surface/active` or `surface/{success|warning|error}`), `Pill` (`surface/default-secondary` + `text/body` for Default; `surface/active` + `text/on-active` for Info; `surface/{success|warning|error}-subtle` + `text/{success|warning|error}` for status).
  - Pill IDs: `Default/Pill` (`503:16257`), `Error/Pill` (`503:16259`), `Success/Pill` (`503:16261`), `Warning/Pill` (`503:16263`).
  - Dot-small IDs: `Default` (`494:16237`), `Error` (`494:16238`), `Success` (`494:16239`), `Warning` (`494:16240`).
- **Properties:** `↪ Content#315:64` (`TEXT`, default `"99"`).

### 3.2 `Tag` (`315:5003` — `COMPONENT_SET`)
- **Usage:** Interactive filter/active item chip that can be toggled on/off. Never use for read-only status labels (use `Badge` `Type=Pill` instead).
- **Variants (`8`):** `Status`: `Default`, `Hover`, `Focus`, `Disabled`; `Type`: `Default` (`+`), `Selected` (`×`, uses `surface/active`, `border/active`, `text/on-active`, `icon/on-active`).
- **Properties:** `↪ Content#315:66` (`TEXT`, `"Tag"`).

### 3.3 `Carousel` (`315:5800`), `.carousel-item` (`315:5717`) & `.carousel-bar` (`315:5790`)
- **Usage:** Media/slide navigation controls. Never use `.carousel-item` or `.carousel-bar` standalone.
- **`.carousel-item` Variants (`8`):** `Status`: `Default`, `Hover`, `Disabled`, **`Focu`** *(exact Figma spelling)*; `Type`: `Right`, `Left`.

### 3.4 `Progress Bar` (`316:5829`) & `.progress-bar` (`315:5822`)
- **Usage:** Displays completion progress visually; label is optional.
- **Properties:** `↪ Content#316:67` (`TEXT`, `"Completion: 10%"`), `Label#316:68` (`BOOLEAN`, `true`).

### 3.5 `Info Card` (`573:4795` — `COMPONENT_SET`, formerly `Popup`)
- **Usage:** Unified notification banner (`Type=Snackbar`) and inline status/summary callout (`Type=Info`). **Purely flat and borderless** (`border: none`, `4px` inner radius, zero drop shadow) — separated purely by surface fill (`surface/default-primary`, `surface/active`, `surface/error-subtle`, `surface/success-subtle`, `surface/warning-subtle`; Snackbar progress fill uses `surface/action`, `surface/error`, `surface/success`, `surface/warning`).
  - **Do:** Show at most **1 `Type=Snackbar`** at a time. Use `Type=Info` inline inside flows for duplicate alerts (`Info`), preview summaries (`Default`), confirmations (`Success`), and moderation status (`Warning`).
  - **Don't:** Stack multiple Snackbars, add borders or drop shadows, or use for author attribution (use `Profile-bar`).
- **Variants (`Type` × `Tone` — `10` total):**
  - `Type=Snackbar` × `Tone=Default | Info | Error | Success | Warning` (`775:10293`, `316:6191`, `774:10093`, `775:10178`, `775:10217`)
  - `Type=Info` × `Tone=Default | Info | Error | Success | Warning` (`775:10308`, `573:4796`, `774:10108`, `775:10193`, `775:10232`)
- **Properties:** `Info Icon#573:2`, `Close Icon#573:3`, `Primary CTA#573:4`, `Secondary CTA#573:5`, `Progress Bar#573:6`, **`Pill#819:9`** *(optional `Badge` pill rendered inside `Type=Info` between title and body)* (all `BOOLEAN`, default `true`).

### 3.6 `Table` (`434:7347` — `COMPONENT_SET`) & Sub-Components
- **Usage:** Structured tabular data. Hide unused `.row`/`.column` and `.Cells` children inside instances rather than detaching; swap rows between `.row` `Type=Heading` (`318:122`) and `Type=Content` (`434:6572`).
- **`Table` Variants (`2`):** `Type=Row-Table` (`434:7017`, default — 9 nested `.row`s), `Type=Column-Table` (`434:7346` — 8 nested `.column`s).
- **Internal Sub-Components:**
  - `.row` (`434:6571`, `COMPONENT_SET`): `Type=Heading` (`318:122`) | `Type=Content` (`434:6572`) (12 `.Cells` each).
  - `.column` (`434:6416`, `COMPONENT_SET`): `Type=Heading` | `Type=Content`.
  - `.Cells` (`318:30`, `COMPONENT_SET`): `Type=Heading` | `Type=Content`.
  - `.cell-item` (`318:25`, `COMPONENT`): `Label#434:8` (`TEXT`, default `"Copy"`).

### 3.7 `Avatar Label` (`318:2163`), `Avatar Group` (`318:2158`) & `.avatar-item` (`318:2133`)
- **`Avatar Label` Properties:** `↪ Label#603:16` (`TEXT`, `"Name"`, `body-md`), `Label#603:17` (`BOOLEAN`, `true`), **`Captions#824:20`** (`BOOLEAN`, `true`) / **`↪Captions#824:23`** (`TEXT`, `"Captions"`, `body-sm` 12px/16px, `4px` `Spacing/xs` below name). Propagates automatically into `Profile-bar` and `Review Card`.
- **`Avatar Group` (`318:2158`):** Max **8 items** overlapping at `-16px` (`32×32` white circles with `2px` `--border-default` stroke); when there are >8 items, render the 9th circle with **`...`** (dots, never `+N`).
- **`.avatar-item` Properties:** `↪ Initials#318:6` (`TEXT`, `"CP"`, max 2 chars when no image fill).

### 3.8 `Thumbnail` (`346:1379` — `COMPONENT_SET`)
- **Usage:** Responsive **borderless** (`border: none`) image container organized by aspect ratio (`Border Radius/Md`, `2px`) on `surface/default-secondary`. On hover (`Status=Hover`), applies `border/action-hover` (`#173EAD`).
- **Variants (`Aspect Ratio` × `Status` — `9` total):** `16:9` | `4:3` | `1:1` × `Filled` | `Hover` (`804:11120`, `804:11121`, `804:11122`) | `Empty` (upload button).

### 3.9 `Pros/Cons` (`561:3953` — `COMPONENT_SET`)
- **Usage:** Displays product pros and cons inside other components (like `Product Card` / `Review Card`) or standalone. Uses `12px` (`Spacing/md`) vertical gap between the Pro and Con rows across all padding variants.
- **Variants (`Padding` × `Type` — `6`):** `Padding=Lg Padding` (`12px` pad + `2px` border), `Padding=Sm` (`8px` pad + `2px` border), `Padding=None` (`0px` pad, borderless) × `Type=Default | Skeleton`.

### 3.10 `Empty State` (`591:1547` — `COMPONENT_SET`, Page `591:1524`)
- **Usage:** Structured fallback when a page, table, search, or list has no items.
  - **Do:** Use `Type=Page` (`591:1525`, `8px` radius) for full-section/page empty states and `Type=Compact` (`591:1537`, `4px` radius) for inline tables, search results, or review lists. Pair with a clear Verb + Noun CTA when actionable.
  - **Don't:** Leave blank whitespace without explanation, add drop shadows, or place more than one Primary CTA inside an empty state.
- **Variants (`Type` — `2`):** `Type=Page` (`591:1525`), `Type=Compact` (`591:1537`).
- **Properties:** `Show Description#591:0` (`BOOLEAN`, `true`), `Show Action#591:3` (`BOOLEAN`, `true`).

---

## 4. Quick Decision Guide for AI Agents

- **Read-only status pill (`Best`, `Verified`, `Mixed`, `Overstated`), count, or dot?** → **`Badge`** (`Type=Pill | Number | Dot | Dot-small`).
- **Interactive toggleable filter chip?** → **`Tag`** (`Default` with `+`, `Selected` with `×`).
- **Feedback toast, inline status/summary card, or info tip?** → **`Info Card`** (`Type=Snackbar | Info` × `Tone=Default | Info | Error | Success | Warning`).
- **Structured rows/columns?** → **`Table`** (`Type=Row-Table` or `Column-Table`; swap `.row` to `Type=Content` for body rows).
- **Product or review image container?** → **`Thumbnail`** (`Aspect Ratio=1:1 | 4:3 | 16:9`).
- **Pros & cons readout?** → **`Pros/Cons`** (`Padding=Lg Padding | Sm Pdding | None`).
- **No search results, empty table, or 0 reviews?** → **`Empty State`** (`Type=Page` for full sections, `Type=Compact` for inline lists/tables).
