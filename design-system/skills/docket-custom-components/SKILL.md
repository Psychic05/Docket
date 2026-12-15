---
name: docket-custom-components
description: >-
  Complete reference and usage guide exclusively for the Custom Components group
  in the Docket_Proto Figma design system (Compare Float, Metric Box / Metrics,
  Product Card, Review Card, Profile Bar, SignUp/LogIn, Onboarding, Add Product,
  Review, Add Variant, Report Product, Report Review, and Reply — including
  Skeleton loading variants and nested inner flow item sets).
---

# docket-custom-components (`Docket_Proto` — Custom Components Only)

> **Scope Boundary:** This skill covers **exclusively** the Docket-specific domain components inside the **`→ CUSTOM COMPONENTS`** group of `Docket_Proto` (`fileKey: 6df8vFHs9fIKwtwpfhfjIG`). Do **not** assume or reference generic Form, Navigation, or Data Display primitives as custom components here.

---

## 1. Available Custom Components (Public vs. Internal)

Always instantiate **Public Components** on screens. Dot-prefixed components (`.`) are **internal building blocks**—never place them standalone unless composing inside their designated custom wrapper.

| Public Component | Figma Type & ID | Internal Sub-Component(s) Used | Primary Purpose |
|---|---|---|---|
| **`Compare Float`** | `COMPONENT` (`646:6430`, `468×60`, `4px` radius `Border Radius/Lg`) | `Tag` (`Selected`/`Default`), `Button`, `Icon Button` | Floating session tracker showing products selected for comparison; lets users remove items, add via search, save comparison to Profile, or dismiss. **Multi-row rule:** if tags wrap onto 2+ rows, stack tags below each other while keeping Compare, Save, and Close buttons pinned on the side (never below). |
| **`Metrics`** | `COMPONENT` (`410:385`) | `.metric-item` (`459:12341`) | Displays product durability/longevity metric scores at a glance on product pages (`Monetary Repair Value`, `Fix Speed`, `Repair Safety`, `Repair Simplicity`). |
| **`Product Card`** | `COMPONENT_SET` (`459:11816`, `8px` radius) | `Thumbnail`, `Pros/Cons`, `Button`, `Icon Button` | Concise tiled (`Format=Grid` — **max 4 per row at Desktop breakpoint**), horizontal (`Format=List`), or compact (`Compact`/`Compact 2`) product summary (`Status=Default \| Skeleton`) with price, pros/cons, bookmark (filled icon when active), and compare action. |
| **`Review Card`** | `COMPONENT_SET` (`459:12302`, `8px` radius) | `Profile-bar` (`559:3674`), `Pros/Cons`, `Thumbnail`, `Button` | Owner review card (`Type=Default \| Skeleton`) used exclusively on product pages, showing reviewer tier context, pros/cons, review body, optional photos, and reply CTA. |
| **`Profile-bar`** | `COMPONENT_SET` (`559:3674`, Page `746:8236`) | `Avatar Label`, `Badge` (`Type=Pill`) | Standalone reviewer identity & tier-comparison bar (`Tier=Same \| ! Tier Difference \| 2 Tier Difference \| Skeleton`) used inside `Review Card` and reusable wherever reviewer tier context is shown. |
| **`Filters`** | `COMPONENT` (`773:8866`, Page `770:8321`, `283×596`, `8px` radius) | `Dropdown`, `Field`, `Button`, `Label`, `Button Group`, `.price-slider` (`773:8713`), `.filter-metric` (`773:9199`) | Product filter sidebar for Search Results: Category dropdown, Price Min/Max + dual-thumb `.price-slider`, and 4 positive-polarity durability metrics (`Monetary Repair Value`, `Fix Speed`, `Repair Safety`, `Repair Simplicity` — `Any \| 6+ \| 8+`). Keep Canvas stacking `First on top`. |
| **`Signup-Login`** *(→ FLOWS)* | `COMPONENT_SET` (`622:10644`, fixed `360×572`) | `.signup-login-item` (`664:8154`, `320px`) | Onsite authentication dialog (`Type=Default`, `623:10645`) with close button; hosts multi-step Sign Up / Log In flows. |
| **`Onboarding`** *(→ FLOWS)* | `COMPONENT` (`675:14334`, fixed `432×464`) | `.onboarding-item` (`675:14309`), `Info Card` (`Tone=Info`) | Reviewer Tier calibration quiz dialog (Q1–Q3B + Tier 1–3 results using `Info Card` for unlocks summary). |
| **`Add product`** *(→ FLOWS)* | `COMPONENT` (`701:8195`, fixed `520×564`) | `.add-product items` (`701:8128`), `Info Card` (`Info`/`Default`/`Success`) | Dialog for adding a new product from Search empty state or Navbar `+ Add Product`. |
| **`Write Review`** *(→ FLOWS, formerly `Review`)* | `COMPONENT` (`706:11534`, fixed `520×604`) | `.review-items` (`704:1961`), `Info Card` (`Default`/`Success`) | Multi-step firsthand review dialog launched from Product Page (`Write a Review`). Claimed vs. Reality `Button Group` order: **`Overstated` \| `Matches` \| `Exceeds`** (`Matches` in middle). |
| **`Add Variant`** *(→ FLOWS)* | `COMPONENT_SET` (`710:1733`, fixed `520×564`) | `.add-variant-items` | Multi-step flow for adding a missing manufacturer SKU under an existing parent product. |
| **`Report Product`** *(→ FLOWS)* | `COMPONENT_SET` (`710:1881`, fixed `440×564`) | `.report-product-items`, `Info Card` (`Tone=Warning`) | Compact dialog flow for flagging inaccurate specs or listing errors (`Under Review` via `Info Card`). |
| **`Report Review`** *(→ FLOWS)* | `COMPONENT_SET` (`710:1977`, fixed `440×456`) | `.report-review-items` | Compact dialog flow for flagging spam, fake ownership, or abusive reviews. |
| **`Reply`** *(→ FLOWS)* | `COMPONENT_SET` (`710:2039`, fixed `520×456`) | `.reply-items`, `Info Card` (`Tone=Default`) | Reply dialog for posting follow-up comments under a review card. |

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
      ├── ↪ Metric#459:30        (TEXT, e.g., "Build Quality")
      ├── ↪ Score#459:31         (TEXT, e.g., "8.8/10")
      └── Quick Summary#459:32   (BOOLEAN) / ↪ Quick Summary#459:33 (TEXT)

Product Card (459:11816) [Format=Grid | List × Status=Default | Skeleton]
 ├── Name#459:20, Cost#459:21 / ↪ Cost#459:22
 ├── Pros#459:16 / ↪ Pros#459:17, Cons#459:18 / ↪ Cons#459:19
 ├── ↪ Content#508:34 (score badge text)
 └── Nested Thumbnail + Bookmark Icon Button + Compare Button

Review Card (459:12302) [Type=Default | Skeleton]
 ├── Profile-bar (559:3674) [Tier: Same | 1 Tier Difference | 2 Tier Difference | Skeleton × Type: Fill | Transparent] (uses Type=Transparent)
 │    ├── Avatar Label (318:2163)
 │    └── Badge (315:4915, Type=Pill: Success / Warning / Error / Skeleton)
 ├── Pros/Cons (561:3953, Padding=None)
 ├── Review body plain text + Thumbnail (346:1379, 1:1, optional)
 └── Button (311:1845, Type=Outline — Reply)

Signup-Login (622:10644) [Type=Default (623:10645)]
 └── .signup-login-item (664:8154) [Type: SignUp | LogIn | Verify-Number | Verify-Email | Password | Username | Success]

Onboarding (675:14334)
 └── .onboarding-item (675:14309) [Type: 01 · Q1 — First Instinct | 02A · Q2A — Quick DIY | 02B · Q2B — Tools Owned | 03B · Q3B — Past Repairs | Result-1 | Result-2 | Result-3]

Add product (701:8195)
 └── .add-product items (701:8128) [Type: Specs | Preview | Success]

Review (706:11534)
 └── .review-items (704:1961) [Type: Variant | Metrics | Claimed vs Reality | Written Review | Photos | Preview | Submit]

Flow Inner Sets (bare 0-padding variants for outer dialog shells):
 ├── .add-variant-items (710:1733)     [Type: Define SKU | Variant Specs | Preview | Success]
 ├── .report-product-items (710:1881)  [Type: Select Issue | Evidence | Submitted]
 ├── .report-review-items (710:1977)   [Type: Reason | Context | Submitted]
 └── .reply-items (710:2039)           [Type: Compose | Posted]
```

---

## 3. Component-by-Component Specifications

### 3.1 `Metrics` (`410:385` — `COMPONENT`) & `.metric-item` (`459:12341` — `COMPONENT_SET`)
- **Usage:** Used on product pages to display key durability/longevity scores at a glance (e.g., Build Quality, Failure Rate, Repairability, Value Over Time).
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
- **Usage:** Displays concise product summaries in grids or lists; choose the `Format` variant matching the layout context. Both variants are natively responsive to width and height changes (`Grid`: `minWidth: 240`, `maxWidth: 420`, `minHeight: 280`; `List`: `minWidth: 420`, `minHeight: 160`). Uses `16px` (`Spacing/lg`) outer padding, `16px` (`Spacing/lg`) thumbnail-to-header gap in Grid, `20px` (`Spacing/xl`) section gaps, and `12px` (`Spacing/md`) title-meta gap in Grid & List (`4px` `Spacing/xs` in Compact).
  - **Do:** Always use `Product Card` as built; clamp product titles to **2 lines**. Max **4 tiles per row** at Desktop breakpoint (`1440px`).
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
- **Usage:** `Review Card` is used **only on product pages** to display verified owner reviews (`12px` `Spacing/md` padding, `20px` `Spacing/xl` vertical gap). Review body is rendered as plain `body-md` text directly inside the card (no bordered input box); clamp body excerpts to **3 lines** with an expand affordance when longer. **`Profile-bar`** is a **public standalone custom component** composed of `Avatar Label` + `Badge` (`Type=Pill`), used inside `Review Card` and anywhere reviewer identity + tier-difference context is needed. All corner radii, gaps, and padding are bound to `Alias` variables.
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

### 3.4 `Compare Float` (`646:6430` — `COMPONENT`, `468×60`)
- **Usage:** Floating session tracker displayed when a user clicks **Compare** on one or more products.
- **Behavior rules:**
  - Add or remove `Tag` (`Selected`) items to reflect the active comparison session.
  - Always keep a `Tag` (`Default`) item to add more products when zero are selected.
  - Clicking a `Selected` `Tag` removes that product from the float; clicking the `Default` `Tag` opens the search bar.
  - Clicking **Save** saves the comparison to the user's Profile; clicking the **Close** `Icon Button` dismisses the float from the screen.
  - On the **Compare** page, if more than 3 products are selected, the 4th product onward scrolls horizontally.

### 3.5 `Signup-Login` (`622:10644` — `COMPONENT_SET`, `360×572`) & `.signup-login-item` (`664:8154`)
- **Usage:** Onsite authentication dialog (`Type=Default`, `623:10645`) with close `Icon Button`. Triggered from Navbar or whenever a Guest attempts a gated action (`Write a Review`, `Add Product`, `Add Variant`, `Report`, `Reply`).
- **`.signup-login-item` Variants (`7`):** `Type=SignUp` (`664:8148`), `Type=LogIn` (`664:8153`), `Type=Verify-Number` (`664:8149`), `Type=Verify-Email` (`664:8151`), `Type=Password` (`664:8147`), `Type=Username` (`664:8150`), `Type=Success` (`664:8152`).
- **Deprecated (do not use):** Legacy `520×900` full-page Onboarding auth variants (`622:10642`, `622:10643`, `623:11326`).

### 3.6 `Onboarding` (`675:14334` — `COMPONENT`, `432×464`) & `.onboarding-item` (`675:14309`)
- **Usage:** Optional Reviewer Tier calibration quiz dialog launched after `Signup-Login` (`Type=Success`) or from Profile.
- **`.onboarding-item` Variants (`7`, `392×424`):** `Type=01 · Q1 — First Instinct` (`675:14302`), `Type=02A · Q2A — Quick DIY` (`675:14305`), `Type=02B · Q2B — Tools Owned` (`675:14303`), `Type=03B · Q3B — Past Repairs` (`675:14304`), `Type=Result-1` (`675:14308`), `Type=Result-2` (`675:14307`), `Type=Result-3` (`675:14306`).

### 3.7 `Add product` (`701:8195` — `COMPONENT`, `520×564`) & `.add-product items` (`701:8128`)
- **Usage:** Dialog for adding a new product from Search empty/not-found state or Navbar `+ Add Product`.
- **`.add-product items` Variants (`3`, `480×524`):** `Type=Specs` (`701:8125`), `Type=Preview` (`701:8126`), `Type=Success` (`701:8127`).

### 3.8 `Review` (`706:11534` — `COMPONENT`, `520×604`) & `.review-items` (`704:1961`)
- **Usage:** Multi-step firsthand review dialog launched from Product Page (`Add Review` / `Write a Review`).
- **`.review-items` Variants (`7`, `480×564`):** `Type=Variant` (`704:1669`), `Type=Metrics` (`704:1723`, uses `.metric-item` + `+ / −` `Button Group` steppers), `Type=Claimed vs Reality` (`704:1796`, 1-click `Matches / Overstated / Exceeds` `Button Group` + optional context `Field`), `Type=Written Review` (`704:1855`), `Type=Photos` (`704:1878`), `Type=Preview` (`704:1909`), `Type=Submit` (`704:1938`).

### 3.9 Flow Inner Component Sets (`Add Variant`, `Report Product`, `Report Review`, `Reply`)
- **`.add-variant-items` (`710:1733`, `480×524`):** `Type=Define SKU`, `Type=Variant Specs`, `Type=Preview`, `Type=Success`.
- **`.report-product-items` (`710:1881`, `400×524`):** `Type=Select Issue`, `Type=Evidence`, `Type=Submitted`.
- **`.report-review-items` (`710:1977`, `400×416`):** `Type=Reason`, `Type=Context`, `Type=Submitted`.
- **`.reply-items` (`710:2039`, `480×416`):** `Type=Compose`, `Type=Posted`.

---

## 4. Quick Decision Guide for AI Agents

- **Product durability KPI block on a Product Page?** → **`Metrics`** (configure nested `.metric-item` with `Score=Default | Good | Moderate | Bad`).
- **Product summary in Home / Browse grid?** → **`Product Card`** (`Format=Grid`).
- **Product summary in Search Results / list view?** → **`Product Card`** (`Format=List`).
- **Verified owner review on a Product Page?** → **`Review Card`** (configure nested `.profile-bar` `Tier` and `Thumbnails#459:29`).
- **Side-by-side Compare page?** → Do **not** use `Product Card` on Compare; use aligned column-and-row sections with `Dropdown`, `Thumbnail`, and `Badge` (`Type=Pill`).
- **Loading state for metrics, product grids/lists, or review feeds?** → Toggle the built-in skeleton variant directly on each component: `.metric-item` (`Score=Skeleton`), **`Product Card`** (`Status=Skeleton`, matching `Format=Grid | List`), or **`Review Card`** (`Type=Skeleton`). Never mix skeletons with spinners.
