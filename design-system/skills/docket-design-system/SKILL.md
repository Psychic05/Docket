---
name: docket-design-system
description: Hub rules, visual grammar, component pairing matrix, content/accessibility standards, and routing guide for the Docket_Proto design system. Always load this skill FIRST before designing or building any Docket screen, flow, or component, then load only the specific spoke skills you need.
---

# docket-design-system (`Docket_Proto` — System Grammar & Hub)

> **Figma Source:** `Docket_Proto` (`fileKey: 6df8vFHs9fIKwtwpfhfjIG`)
> **Role:** This is the **Hub** skill for the Docket design system. It defines *how* tokens and components combine into consistent screens. For exact variable IDs, type style values, and component variant specs, route to the 7 spoke skills below.

---

## 1. Spoke Skills Routing Table

Load **this Hub first**, then load **only** the spoke skills relevant to your task:

| Need | Load Spoke Skill | Covers |
|---|---|---|
| Colors, spacing, radius, stroke, responsive tokens | `docket-variables` | All 263 variables across `Primitive`, `Alias`, `Semantic` (`Light`/`Dark`), and `Responsive` (`Desktop`/`Mobile`) collections. |
| Headings, body, caption typography | `docket-type-styles` | `H1`–`H6` (`Saira`), `body-lg` / `body-md` / `body-md-underlined` / `body-sm` / `caption` (`Inter`). |
| Inputs, selects, menus, toggles | `docket-form-elements` | `Label`, `Field`, `Input`, `Menu`, `Dropdown`, `Checkbox`, `Radio Button`, `Switch`, `Text Area`. |
| CTAs, links, tabs, navbars, pagination, footer | `docket-navigation-elements` | `Button`, `Button Group`, `Icon Button`, `Link`, `Breadcrumb`, `Tab Bar`, `Navbar`, `Pagination Bar`, `Footer`. |
| Status pills, chips, tables, info cards, media, empty states | `docket-data-display-elements` | `Badge`, `Tag`, `Carousel`, `Progress Bar`, `Info Card` *(formerly `Popup`, 10 variants)*, `Table`, `Avatar`, `Thumbnail`, `Pros/Cons`, `Empty State`. |
| Domain cards, metrics, profile bar & filters | `docket-custom-components` | `Compare Float`, `Comparison Header`, `Comparison Bars`, `Metrics`, `Product Info`, `Product Card`, `Review Card`, `Profile-bar`, `Profile Info`, `Filters` (`→ CUSTOM COMPONENTS`). |
| Multi-step modal dialogs & inner `.item` sets | `docket-flow-components` | Fixed-size `→ FLOWS`: `Signup-Login`, `Onboarding`, `Add product`, `Write Review`, `Add Variant`, `Report Product`, `Report Review`, `Reply` + their `.item` step sets. |

---

## 2. Foundations & Visual Grammar

### 2.1 Layout Grid & Breakpoints
- **Desktop:** `1440px` canvas, `1280px` max content width, `80px` equal left/right rails, **12-column** grid.
- **Product Card Tile Cap:** Maximum **4 `Product Card` tiles (`Format=Grid`) per row** at Desktop breakpoint (`1280px` / `1440px`).
- **Mobile:** `16px` equal left/right margins, **4-column** grid.
- Use `Responsive` variable modes (`Desktop` vs. `Mobile`) for type ramp and layout tokens (`Layout/lg-sm`).

### 2.2 Depth, Borders & Surfaces (Purely Flat)
- **Zero drop shadows anywhere** — Docket is strictly flat.
- **All borders are `2px` (`Border Width/Md`, `VariableID:308:1673`) positioned `OUTSIDE` (`strokeAlign = "OUTSIDE"`)** and bound to semantic border tokens (`border/default`, `border/active`, `border/focus`, etc.). Never use `1px` (`Border Width/Sm`) or `INSIDE`/`CENTER` strokes on cards, containers, or components, and keep `clipsContent = false` on parent auto-layout wrappers so outside strokes are never clipped.
- **Borders vs. Surface Separation Rule:**
  - Use **`border/default` (`Border Width/Md`)** for **interactable components** (buttons, inputs, fields, dropdowns, button groups, checkboxes, radios, navbar search) and floating overlays (`Menu`, `DialogShell`, `Compare Float`).
  - Use **`surface/default-secondary`** (borderless) for **visually separating static information containers** (`Product Info`, `Review Card`, `Info Card`, `Thumbnail`, non-interactive panels). On Product pages, Specs, Metrics, and Reviews sections stay borderless without outer section boxes or heading dividers.
- **Light & Dark Modes:** `Semantic` tokens support both **`Light`** (`296:4`, default) and **`Dark`** (`908:0`, `:root[data-theme="dark"]`) modes, toggled via the `.view-mode` Moon/Sun button in `Navbar`. Always pair `surface/active` with `text/on-active` / `icon/on-active`, `surface/{success|error|warning}` with `text/on-{success|error|warning}`, and `surface/{success|error|warning}-subtle` with `text/{success|error|warning}` so contrast holds in both modes.
- Create hierarchy using **`2px` borders** on interactive controls and **surface contrast** (`surface/page`, `surface/default-primary`, `surface/default-secondary`).
- Floating overlays (`Menu`, `Dropdown`, `Info Card`) also remain flat — never add drop shadows to them.

### 2.3 Corner Radius Hierarchy (`2px → 4px → 8px`)
Docket uses three strict structural radius tiers (note exact Alias token names):
- **`2px` (`Border Radius/Md`, `VariableID:308:1677`):** Atomic components (`Button`, `Input`, `Field`, `Badge` Pill, `Tag`, `Metric Box`, skeleton text lines).
- **`4px` (`Border Radius/Lg`, `VariableID:308:1678`):** Composed inner containers (`Profile-bar`, `Info Card`, `Compare Float`, `Menu`, `Pagination Bar`, `Empty State` Compact, skeleton blocks).
- **`8px` (`Border Radius/Xl`, `VariableID:308:1679`):** Top-level cards, modals, and section panels (`Product Card`, `Review Card`, `Filters`, `Empty State` Page, flow dialog shells, custom section cards).
- **Strict rule:** Never override the built-in radius of an existing Figma component. Whenever generating a custom card or container where no component exists, always apply **`8px` (`Border Radius/Xl`)** and **`2px` border (`Border Width/Md`)**.

### 2.4 Icons & Component Fidelity
- **Icon system (`lucide-react`, `stroke-width: 2`):** Use Lucide icons consistently at `stroke-width: 2`. **For active/toggled icon states** (e.g., bookmarked `Bookmark`, active `Icon Button`), use **filled** versions (`fill="currentColor"`).
- **Component fidelity:** Always use `Product Card`, `Navbar`, `Metrics`, `Filters`, `Info Card`, and `Review Card` strictly as built — never detach them or invent extra ad-hoc slots.

---

## 3. Component Decision Matrix & Pairing Rules

### 3.1 Button Hierarchy (`Button` — `Fill`, `Secondary`, `Outline`, `Transparent`)
- **Max 1 Primary (`Type=Fill`) CTA per section.**
- **Never** place two `Type=Fill` buttons side-by-side.
- Use **`Secondary`**, **`Outline`**, and **`Transparent`** for secondary, tertiary, and quaternary actions in descending visual priority.

### 3.2 `Badge` vs. `Tag`
- **`Badge`** = **Read-only** status, count, or verdict (`Verified`, `Best`, `Mixed`, `Overstated`, notification count).
- **`Tag`** = **Interactive** toggleable or removable filter chip (`+` to add, `×` to remove).
- **Never swap their roles** — don't use `Tag` for static statuses or `Badge` as a clickable filter.

### 3.3 `Tab Bar` vs. `Button Group` vs. `Dropdown`
- **`Tab Bar`:** Switching top-level views or page sections (**2–5 tabs recommended**, max 8).
- **`Button Group`:** Switching local display modes or in-place filters (**2–4 options**, e.g. `Grid` / `List`).
- **`Dropdown`:** **5+ choices** or any form selection input.

### 3.4 Feedback, Loading & Empty States
- **`Info Card` (`Type=Snackbar`):** Max **1 Snackbar** visible at a time across 5 semantic tones (`Default`, `Info`, `Error`, `Success`, `Warning`).
- **`Info Card` (`Type=Info`):** Inline flow status, duplicate alerts, preview summaries, and contextual tips across all 5 tones.
- **`Empty State`:** Use `Type=Page` for full-page/section fallbacks (`8px` radius) and `Type=Compact` for inline tables, search results, or empty review lists (`4px` radius).
- **Loading Skeletons:** Use the built-in skeleton variants directly on each custom component — `.metric-item` (`Score=Skeleton`), `Product Card` (`Status=Skeleton`, matching `Format=Grid | List`), and `Review Card` (`Type=Skeleton`) — while data loads. Never mix skeletons with spinners.

---

## 4. Content, Microcopy & Truncation

- **Voice:** Direct, calm, and factual — no marketing hype or filler copy.
- **CTAs:** Always **Verb + Noun** (`Write a review`, `Compare models`, `Clear filters`) — never vague labels (`Submit`, `Click here`, `Learn more`).
- **Metrics & Numbers:** Use consistent units and formatting across cards and tables (`4.6 / 5`, `128 reviews`, `$299`).
- **Truncation:**
  - `Product Card` titles: clamp at **2 lines**.
  - `Review Card` body excerpts: clamp at **3 lines** (with expand affordance if longer).

---

## 5. Form Validation & Accessibility Baseline

### 5.1 Forms
- Always prefer **`Input`** (bundled `Label` + `Field` + `Hint Copy`) over placing `Label` and `Field` separately.
- **Validation timing:** Validate on **blur** and on **submit**.
- **Error presentation:** Show clear inline error copy via `Field`/`Input` error state (`border/error`, `text/error`).
- **Required/Optional:** Mark optional (or required `*`) fields consistently within a form.
- **Submit button:** Keep enabled unless actively submitting — do not pre-disable Submit while fields are incomplete.

### 5.2 Accessibility
- **Contrast:** Meet **WCAG 2.1 AA** (`4.5:1` for body text, `3:1` for large text and UI boundaries/icons). `text/caption` and `text/placeholder` use `Neutral/600` (`#646464`) in Light mode for AA contrast; watch warning amber tones and dark-mode action text on dark backgrounds.
- **Keyboard Focus & Navigation:** Use `border/focus` as the consistent keyboard focus ring (keyboard-only on `.navbar-search`). `DialogShell` provides full focus trapping (`Tab`/`Shift+Tab`), `Escape` close, focus restoration, and `aria-labelledby`; `Dropdown` supports `ArrowUp`/`ArrowDown`/`Escape` and `aria-haspopup="listbox"`; `Input`/`TextArea` wire `aria-describedby` and `aria-invalid`.
- **Touch Targets:** Minimum **`44×44px`** interactive touch targets on Mobile.
