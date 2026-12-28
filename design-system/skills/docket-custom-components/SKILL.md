---
name: docket-custom-components
description: >-
  Complete reference and usage guide exclusively for the Custom Components group
  in the Docket_Proto Figma design system (Compare Float, Metric Box / Metrics,
  Product Card, Review Card, Profile-bar, and Filters — including Skeleton
  loading variants and nested internal sub-components). For modal dialog flows,
  load docket-flow-components.
---

# docket-custom-components (`Docket_Proto` — Custom Components Only)

> **Scope Boundary:** This skill covers **exclusively** the non-modal Docket domain components inside the **`→ CUSTOM COMPONENTS`** group of `Docket_Proto` (`fileKey: 6df8vFHs9fIKwtwpfhfjIG`). For the 8 multi-step modal flows (`Signup-Login`, `Onboarding`, `Add product`, `Write Review`, `Add Variant`, `Report Product`, `Report Review`, `Reply`), load **`docket-flow-components`**.

---

## 1. Available Custom Components (Public vs. Internal)

Always instantiate **Public Components** on screens. Dot-prefixed components (`.`) are **internal building blocks**—never place them standalone unless composing inside their designated custom wrapper.

| Public Component | Figma Type & ID | Internal Sub-Component(s) Used | Primary Purpose |
|---|---|---|---|
| **`Compare Float`** | `COMPONENT` (`646:6430`, `468×60`, `4px` radius `Border Radius/Lg`) | `Tag` (`Selected`/`Default`), `Button`, `Icon Button` | Floating session tracker showing products selected for comparison; lets users remove items, add via search, save comparison to Profile, or dismiss. **Multi-row rule:** if tags wrap onto 2+ rows, stack tags below each other while keeping Compare, Save, and Close buttons pinned on the side (never below). |
| **`Metrics`** | `COMPONENT` (`410:385`) | `.metric-item` (`459:12341`), `Score Bar` (`843:19109`) | Displays product durability/longevity metric scores at a glance on product pages (`Monetary Repair Value`, `Fix Speed`, `Repair Safety`, `Repair Simplicity`) with an absolute-positioned background `Score Bar` (`surface/success-subtle`, `surface/warning-subtle`, `surface/error-subtle`, `surface/default-secondary`) proportional to `score / 10` and an accessible hover/keyboard `?` tooltip (`icon/default`). |
| **`Comparison Bars`** | `COMPONENT` (`845:108`) | `.comparison-bar` (`845:88`) | Side-by-side borderless vertical Claimed vs. Found bars (`16×32px`, `8px` gap, `2px` radius, flat fills only — no border; `Default` `surface/default-secondary` vs. `More` `surface/success-subtle` / `Less` `surface/error-subtle`) used on the **Compare** page (`Claimed vs. Reality` column rows). *(Removed from Product Page specs table.)* |
| **`Comparison Header`** | `COMPONENT` (`856:9973`, Page `856:9957`, `269×303`) | `Thumbnail` (`16:9`), `Icon Button` (`X`), `Tag` (`Owned`) | Column header for each product in Compare Models (`28px` vertical gap): top row with Product Name + Variant + `X` remove button, `16:9` Thumbnail, and bottom row with Price (`H6`) + `{n} Reviews` + toggleable `Owned` Tag. |
| **`Product Info`** | `COMPONENT` (`855:7017`, Page `847:6791`) | `Thumbnail` (`112×112`), `Avatar Group`, `Dropdown`, `Button`, `Badge`, `Button Group` | Borderless `surface/default-secondary` (`20px` pad, `8px` radius, `32px` vertical gap) 5-row Product Page header: Row 1 (`112×112` `Thumbnail` + Name + `{n} verified reviews` + `Avatar Group` \| Variant `Dropdown` with inline `+ Add Variant` option + `Compare` `Button`); Row 2 (3-col `2px`-bordered transparent KPI strip: `Upfront Cost` \| `True Cost` \| `Easily Fixable by` `Badge`); Row 3 (2-col `2px`-bordered transparent `Pros` \| `Cons` strip); Row 4 (full-width red `Badge` Traps, no heading label); Row 5 (borderless `Breakage Timeline` + `Button Group` triage). Empty Pros/Cons, Traps, or Timeline rows are hidden. |
| **`Product Card`** | `COMPONENT_SET` (`459:11816`, `8px` radius) | `Thumbnail`, `Pros/Cons`, `Button`, `Icon Button` | Concise tiled (`Format=Grid` — **max 4 per row at Desktop breakpoint**), horizontal (`Format=List`), or compact (`Compact`/`Compact 2`) product summary (`Status=Default \| Skeleton`) with price, True Cost/yr, pros/cons, `{n} verified reviews` (never `n =`), bookmark, and compare action. |
| **`Review Card`** | `COMPONENT_SET` (`459:12302`, `8px` radius) | `Profile-bar` (`559:3674`, `Type=Transparent`), `Pros/Cons` (`Padding=None`), `Thumbnail`, `Button` (`Type=Transparent`), `.reply-item` (`856:9294`) | Borderless `surface/default-secondary` owner review card (`Type=Default \| Skeleton`, `12px` pad, `20px` gap) used on product pages & Profile, showing reviewer tier context, ownership/repairs row, pros/cons, plain-text review body, optional photos, `Transparent` Reply CTA, and borderless `.reply-item` thread (`Profile-bar` + `Reply body`, `16px 0` padding, `12px` gap). |
| **`Profile-bar`** | `COMPONENT_SET` (`559:3674`, Page `746:8236`) | `Avatar Label`, `Badge` (`Type=Pill`) | Standalone reviewer identity & tier-comparison bar (`Tier=Same \| 1 Tier Difference \| 2 Tier Difference \| Skeleton` × `Type=Fill \| Transparent` × `Orientation=Row \| Column`) used inside `Review Card`, `.reply-item`, and `Profile Info`. |
| **`Profile Info`** | `COMPONENT_SET` (`824:18655`, Page `824:18311`) | `Profile-bar`, `Icon Button` (`Settings`, `Flag`), `Button` (`Outline` `Retake Quiz`, `Log Out`) | User profile header / summary card (`Type=Row` `824:18653`: left `Profile-bar` + stacked `Retake Quiz` & `Log Out`, middle 4-row stats, right stacked Settings & Flag; `Type=Column` `824:18654`: top `Profile-bar`, middle stats, bottom horizontal Settings/Flag/Retake Quiz/Log Out). |
| **`Filters`** | `COMPONENT_SET` (`856:8909`, Page `770:8321`) | `Dropdown`, `Field`, `Button`, `Label`, `Button Group`, `Switch Label`, `.price-slider` (`773:8713`), `.filter-metric` (`773:9199`) | 3 variants: `Type=Search` (`773:8866`, `283px` sidebar with Category, `Upfront Cost` dual slider, `True Cost` dual slider, 4 durability metrics, `Fixable By Tier`); `Type=Reviews` (`856:8910`, horizontal borderless Product Page review filters); `Type=Reviews Vertical` (`856:9170`, stacked). |

---

## 2. Composition & Relationship Map

```text
Compare Float (646:6430)
 ├── Tag (Selected) × N    ──▶ Click to remove product from comparison session
 ├── Tag (Default)         ──▶ Always kept when 0 selected; click opens search bar
 ├── Save Button           ──▶ Saves comparison to Profile
 └── Close Icon Button     ──▶ Dismisses Compare Float from screen

Metrics (410:385)
 └── .metric-item (459:12341) × 4 [Score: Default | Good | Moderate | Bad | Skeleton]
      ├── ↪ Metric#459:30        (TEXT, e.g., "Monetary Repair Value")
      ├── ↪ Score#459:31         (TEXT, e.g., "8.8/10" — positive polarity: 10 = best, 1 = worst)
      └── Quick Summary#459:32   (BOOLEAN) / ↪ Quick Summary#459:33 (TEXT)

Product Card (459:11816) [Format=Grid | List × Status=Default | Skeleton]
 ├── Name#459:20, Cost#459:21 / ↪ Cost#459:22
 ├── Pros#459:16 / ↪ Pros#459:17, Cons#459:18 / ↪ Cons#459:19
 ├── ↪ Content#508:34 (score badge text)
 └── Nested Thumbnail + Bookmark Icon Button + Compare Button

Review Card (459:12302) [Type=Default | Skeleton — borderless surface/default-secondary]
 ├── Profile-bar (559:3674) [Tier: Same | 1 Tier Difference | 2 Tier Difference | Skeleton × Type: Fill | Transparent] (uses Type=Transparent)
 │    ├── Avatar Label (318:2163)
 │    └── Badge (315:4915, Type=Pill: Success / Warning / Error / Skeleton)
 ├── Pros/Cons (561:3953, Padding=None)
 ├── Review body plain text + Thumbnail (346:1379, 1:1, optional)
 └── Button (311:1845, Type=Transparent — Reply)

Filters (773:8866, 283px)
 ├── Header (H6 "Filters" + Reset Filters Button)
 ├── Category Dropdown (9 categories)
 ├── Price (Min/Max Field + .price-slider 773:8713)
 └── .filter-metric (773:9199) × 4 (Monetary Repair Value, Fix Speed, Repair Safety, Repair Simplicity — Any | 6+ | 8+)
```

---

## 3. Component-by-Component Specifications

### 3.1 `Metrics` (`410:385` — `COMPONENT`) & `.metric-item` (`459:12341` — `COMPONENT_SET`)
- **Usage:** Used on product pages to display the 4 canonical positive-polarity durability/longevity scores at a glance (`Monetary Repair Value`, `Fix Speed`, `Repair Safety`, `Repair Simplicity` — where `10` = best/easiest and `1` = worst/hardest). Do **not** collapse these into a single overall `/100` score on cards or headers.
- **`Metrics` Properties:** None on outer wrapper (`{}`); configure each nested `.metric-item`.
- **`.metric-item` Variants (`Score` — `5` total):**
  - `Score=Default` (`346:1436`, default)
  - `Score=Good` (`459:12342`)
  - `Score=Moderate` (`459:12349`)
  - `Score=Bad` (`459:12356`)
  - `Score=Skeleton` (`603:6733`) — Loading placeholder state for metric boxes.
- **`.metric-item` Properties:**
  - `↪ Metric#459:30` (`TEXT`, default `"Metric"`) — Metric name.
  - `↪ Score#459:31` (`TEXT`, default `"8/10"`) — Score value.
  - `Quick Summary#459:32` (`BOOLEAN`, default `true`) — Toggle short summary line.
  - `↪ Quick Summary#459:33` (`TEXT`, default `"Quick summary"`) — One-line owner takeaway.

### 3.2 `Product Card` (`459:11816` — `COMPONENT_SET`)
- **Usage:** Displays concise product summaries in grids or lists; choose the `Format` variant matching the layout context. Both variants are natively responsive to width and height changes (`Grid`: `minWidth: 240`, `maxWidth: 420`, `minHeight: 280`; `List`: `minWidth: 420`, `minHeight: 160`). Uses `12px` (`Spacing/md`) outer padding across all formats, `16px` (`Spacing/lg`) thumbnail-to-header gap in Grid, `20px` (`Spacing/xl`) section gaps, and `12px` (`Spacing/md`) title-meta gap in Grid & List (`4px` `Spacing/xs` in Compact).
  - **Do:** Always use `Product Card` as built; clamp product titles to **2 lines**. Max **4 tiles per row** at Desktop breakpoint (`1440px`). When stacking **`Format=List`** cards vertically, the gap between cards must be **at least `20px` (`Spacing/xl`)**.
  - **Don't:** Detach, add ad-hoc extra slots, override its `8px` (`Border Radius/Xl`) radius, or add drop shadows.
- **Variants (`Format` × `Status` — `4` total):**
  - `Format=Grid, Status=Default` (`433:2791`, default) — Vertical card for Home and multi-column browse grids (3–5 columns).
  - `Format=Grid, Status=Skeleton` (`603:6669`) — Loading placeholder matching `Format=Grid`.
  - `Format=List, Status=Default` (`459:11817`) — Horizontal row card for Search Results and list views.
  - `Format=List, Status=Skeleton` (`603:6690`) — Loading placeholder matching `Format=List`.
- **Properties:**
  - `Name#459:20` (`TEXT`, default `"Name"`) — Product title.
  - `Cost#459:21` (`BOOLEAN`, `true`) / `↪ Cost#459:22` (`TEXT`, `"Cost"`) — Price readout.
  - `Pros#459:16` (`BOOLEAN`, `true`) / `↪ Pros#459:17` (`TEXT`, `"Pros"`) — Top pro line.
  - `Cons#459:18` (`BOOLEAN`, `true`) / `↪ Cons#459:19` (`TEXT`, `"Cons"`) — Top con line.
  - `↪ Content#508:34` (`TEXT`, `"99"`) — Score badge value.

### 3.3 `Review Card` (`459:12302` — `COMPONENT_SET`) & Standalone `Profile-bar` (`559:3674` — `COMPONENT_SET`, Page `746:8236`)
- **Usage:** `Review Card` is a borderless `surface/default-secondary` container (`8px` radius, `12px` `Spacing/md` padding, `20px` `Spacing/xl` vertical gap) used on product pages and Profile (`Your Reviews`) to display verified owner reviews. Uses `Button` **`Type=Transparent`** for `Reply`. Review body is rendered as plain `body-md` text directly inside the card (no bordered input box); clamp body excerpts to **3 lines** and show the expand affordance **only when text actually overflows** the clamp. Attached owner photos (up to 3) render in a **single 3-column horizontal row** (`grid-template-columns: repeat(3, minmax(0, 1fr))`) so the 3rd thumbnail never wraps onto an orphan row. **`Profile-bar`** is a **public standalone custom component** composed of `Avatar Label` + `Badge` (`Type=Pill`), used inside `Review Card` and anywhere reviewer identity + tier-difference context is needed. All corner radii, gaps, and padding are bound to `Alias` variables.
- **`Review Card` Variants (`Type` — `2` total):**
  - `Type=Default` (`459:12303`, default)
  - `Type=Skeleton` (`603:6450`) — Loading placeholder matching `Review Card`.
- **`Review Card` Properties:**
  - `Pros#459:23` (`BOOLEAN`, `true`) / `↪ Pros#459:24` (`TEXT`, `"Pros"`)
  - `Cons#459:25` (`BOOLEAN`, `true`) / `↪ Cons#459:26` (`TEXT`, `"Cons"`)
  - `Thumbnails#459:29` (`BOOLEAN`, `true`) — Show/hide attached owner photo thumbnails.
- **`Profile-bar` Variants (`Tier` × `Type`):**
  - `Type=Fill` (white surface + `2px` border) | `Type=Transparent` (borderless, transparent background — used inside `Review Card`).
  - `Tier=Same` (`559:3604` / `800:11047`, default) — Reviewer is in the same account tier as the viewer (`Success` pill).
  - `Tier=1 Tier Difference` (`559:3675` / `800:11050`) — Reviewer differs by 1 tier (`Warning` pill).
  - `Tier=2 Tier Difference` (`559:3682` / `800:11053`) — Reviewer differs by 2 tiers (`Error` pill).
  - `Tier=Skeleton` (`603:6530`) — Loading placeholder for reviewer profile bar.

### 3.4 `Compare Float` (`646:6430` — `COMPONENT`, `468×60`, `4px` inner radius `Border Radius/Lg`)
- **Usage:** Floating session tracker displayed when a user clicks **Compare** on one or more products.
- **Behavior rules:**
  - Add or remove `Tag` (`Selected`) items to reflect the active comparison session.
  - Always keep a `Tag` (`Default`) item to add more products when zero are selected.
  - Clicking a `Selected` `Tag` removes that product from the float; clicking the `Default` `Tag` opens the search bar.
  - Clicking **Save** saves the comparison to the user's Profile; clicking the **Close** `Icon Button` dismisses the float from the screen.
  - **Multi-row wrapping & clearance:** Truncate long product tags cleanly (`max-width: 190px`, ellipsis) so 1–3 items stay compact on one row on desktop; if tags wrap onto 2+ rows, stack tags below each other while keeping Compare/Save/Close pinned on the side (never wrapped underneath). Always add bottom clearance padding (`~96px`) to the active page container while the float is open so it never occludes underlying actions (e.g., `Reply` or footer links).
  - On the **Compare** page, if more than 3 products are selected, the 4th product onward scrolls horizontally.

### 3.5 `Filters` (`856:8909` — `COMPONENT_SET`, Page `770:8321`)
- **Variants (`3`):**
  - **`Type=Search`** (`773:8866`, `283px` width, `8px` inner radius, `20px` padding, `28px` vertical gap): Left-rail sidebar for Search Results with Category `Dropdown` (9 categories), `Upfront Cost` Min/Max + dual `.price-slider` (`773:8713`), `True Cost` Min/Max + dual `.price-slider`, 4 positive-polarity `.filter-metric` (`773:9199`) `Button Group` controls (`Any | 6+ | 8+`), and `Fixable By Tier` (`Any | T1 | T2 | T3`). Keep canvas stacking `First on top`.
  - **`Type=Reviews`** (`856:8910`, horizontal, `28px` gap, `0px` padding, borderless): Used in the Product Page Reviews section — 3 `Switch Label` toggles (`Similar to you`, `Photos only`, `Hide novice errors`, `32px` gap) + `"Owned for"` label + `Button Group` (`Any | 6+ mo | 1+ yr`, `12px` gap).
  - **`Type=Reviews Vertical`** (`856:9170`, vertical, `28px` gap, `0px` padding): Stacked responsive variant (`16px` gap between switches).

---

## 4. Quick Decision Guide for AI Agents

- **Product durability KPI block on a Product Page?** → **`Metrics`** (configure nested `.metric-item` with `Score=Default | Good | Moderate | Bad`).
- **Product summary in Home / Browse grid?** → **`Product Card`** (`Format=Grid`, max 4 per row at Desktop).
- **Product summary in Search Results / list view?** → **`Product Card`** (`Format=List`).
- **Verified owner review on a Product Page?** → **`Review Card`** (uses `Profile-bar` `Type=Transparent`, `Pros/Cons` `Padding=None`, and plain-text body).
- **Search Results filter rail?** → **`Filters`** (`283px`, `8px` radius).
- **Any multi-step modal flow (Auth, Onboarding, Add Product, Write Review, Add Variant, Report, Reply)?** → Load **`docket-flow-components`**.
- **Side-by-side Compare page?** → Do **not** use `Product Card` on Compare; use aligned column-and-row sections with `Dropdown`, `Thumbnail`, and `Badge` (`Type=Pill`).
- **Loading state for metrics, product grids/lists, or review feeds?** → Toggle the built-in skeleton variant directly on each component: `.metric-item` (`Score=Skeleton`), **`Product Card`** (`Status=Skeleton`, matching `Format=Grid | List`), or **`Review Card`** (`Type=Skeleton`). Never mix skeletons with spinners.
