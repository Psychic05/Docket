---
name: docket-navigation-elements
description: >-
  Complete reference and usage guide exclusively for the Navigation Components
  group in the Docket_Proto Figma design system (Button, Button Group, Icon
  Button, Link, Breadcrumb, Tab Bar, Navbar, Pagination Bar, and Footer).
  Teaches AI agents which navigation components exist, their exact variants,
  configurable properties, and how nested sub-components relate.
---

# docket-navigation-elements (`Docket_Proto` — Navigation Components Only)

> **Scope Boundary:** This skill covers **exclusively** the components inside the **`→ NAVIGATION COMPONENTS`** group of `Docket_Proto` (`fileKey: 6df8vFHs9fIKwtwpfhfjIG`). Do **not** assume or reference components from Form, Data Display, or Custom Components here.

---

## 1. Available Navigation Components (Public vs. Internal)

Always instantiate **Public Components** on screens. Dot-prefixed components (`.`) are **internal building blocks**—never place them standalone; configure them *inside* their parent public component.

| Public Component | Figma Type & ID | Internal Sub-Component(s) Used | Primary Purpose |
|---|---|---|---|
| **`Button`** | `COMPONENT_SET` (`311:1845`) | — | Main interactive CTA when a text label is needed (`Fill`, `Outline`, `Transparent`, `Secondary`). |
| **`Button Group`** | `COMPONENT_SET` (`316:6105`) | `.button-group-item` (`316:5911`) | Groups related buttons/options in the same category (`Default` text+icon or `Icon`-only). Flexible item count. |
| **`Icon Button`** | `COMPONENT_SET` (`311:2065`) | — | Interactive CTA when **no text label** is needed; the icon is the sole signifier. |
| **`Link`** | `COMPONENT_SET` (`313:3875`) | — | Inline navigation link to other pages. Right icon should always remain visible to indicate a link. |
| **`Breadcrumb`** | `COMPONENT` (`314:4532`) | `.breadcrumb-items` (`314:4327`) | Displays the hierarchical path of pages taken by the user. Item count is flexible. |
| **`Tab Bar`** | `COMPONENT` (`315:5637`) | `.tab-items` (`315:5235`) | Horizontal tab switcher for sections/pages. Flexible item count, **max 8 items**. |
| **`Navbar`** | `COMPONENT_SET` (`430:2048`) | `.navbar-search` (`432:2288`), `.view-mode` (Moon/Sun theme toggle) | Top navigation bar across all screen types (`Default` vs. `Home` × `Guest`, `Logged In`, `Onboarding`) with Light/Dark theme switcher. |
| **`Pagination Bar`** | `COMPONENT` (`575:5190`) | — | Page-number navigation bar with optional results context text for search results or long lists. |
| **`Footer`** | `COMPONENT` (`581:5309`) | — | Bottom page footer chrome across Docket screens. |

---

## 2. Composition & Relationship Map

```text
Button (311:1845)          ──▶ Standalone CTA (Fill | Outline | Transparent | Secondary)
Icon Button (311:2065)     ──▶ Standalone icon-only CTA (Fill | Outline | Transparent)
Link (313:3875)            ──▶ Standalone inline link (keep Icon Right=true)
Pagination Bar (575:5190)  ──▶ Standalone pagination strip (9 visibility/text toggles)
Footer (581:5309)          ──▶ Standalone page footer chrome

Button Group (316:6105) [Type=Default | Icon]
 └── .button-group-item (316:5911) × N [Status: Default | Hover | Disabled | Focus | Selected]

Breadcrumb (314:4532)
 └── .breadcrumb-items (314:4327) × N
      ├── Leading items (1..N-1): Icon Right#313:42 = true (chevron-right)
      └── Last / current item (N): Icon Right#313:42 = false (use Type=Active if highlighted)

Tab Bar (315:5637)
 └── .tab-items (315:5235) × 1..8 [Type=Selected for active tab, Type=Default for inactive]

Navbar (430:2048) [Type=Default | Home × Status=Guest | Logged In | Onboarding]
 ├── .navbar-search (432:2288) [Type=Default | Filled × Status=Default | Active | Focus] (keyboard-only focus ring)
 └── .view-mode [Type=moon | sun] (Light/Dark theme toggle Icon Button, icon/action)
```

---

## 3. Component-by-Component Specifications

### 3.1 `Button` (`311:1845` — `COMPONENT_SET`)
- **Usage:** Main interactive CTA when a text label is needed (`36px` single canonical height; `Outline` default fill is transparent). Icons are optional.
  - **Do:** Use at most **1 Primary (`Type=Fill`) CTA per section**; use `Secondary`, `Outline`, and `Transparent` for lower-priority actions. Use direct Verb + Noun labels.
  - **Don't:** Place two Primary (`Type=Fill`) buttons side-by-side or add drop shadows.
- **Variants (`Status` × `Type` — `26` total):**
  - `Status`: `Default`, `Hover` *(`Outline` hovers to solid `surface/action-hover` + `text/on-action-hover`; `Outline-Secondary` hovers to `surface/default-secondary` + `border/default-secondary`)*, `Focus`, **`Active`** *(Fill: `surface/active` + `border/active` + `text/on-active` + `icon/on-active`; Outline & Outline-Secondary: transparent + `border/active` + `text/active` + `icon/active`; Transparent & Secondary: transparent + `text/active` + `icon/active`)*, `Disabled` *(`Outline` & `Outline-Secondary` stay transparent with `border/disabled`)*
  - `Type`: `Fill` (primary CTA, default), `Outline` (secondary action), **`Outline-Secondary`** (neutral bordered CTA), `Transparent` (tertiary action), `Secondary` (borderless neutral CTA), `Skeleton`.
- **Properties:** `Label#311:5` (`TEXT`, `"Button"`), `Icon Left#311:6` (`BOOLEAN`, `true`), `↪ Icon Left#311:8` (`INSTANCE_SWAP`), `Icon Right#311:7` (`BOOLEAN`, `true`), `↪ Icon Right#311:9` (`INSTANCE_SWAP`).

### 3.2 `Button Group` (`316:6105`) & `.button-group-item` (`316:5911`)
- **Usage:** Used to filter the same type of content (e.g., SKU variant selector, Grid/List mode toggle, Tier/Ownership filter). Never use `.button-group-item` standalone.
  - **Do:** Use for switching local display modes or in-place filters (**2–4 options**, e.g. Grid/List).
  - **Don't:** Use for top-level page/view switching (use `Tab Bar`) or 5+ choices (use `Dropdown`).
- **`Button Group` Variants (`2`):** `Type=Default` (`316:6067`), `Type=Icon` (`316:6106`).
- **`.button-group-item` Variants (`10`):** `Status`: `Default`, `Hover` *(uses `surface/action-hover`, `border/action-hover`, `text/on-action-hover` — applies on inactive items only; keep `Selected` items in their consistent active tint on hover/click)*, `Disabled`, `Focus`, `Selected` *(uses `surface/active`, `border/active`, `text/on-active`, `icon/on-active`)*; `Type`: `Default`, `Icon`. Canonical height: `36px`.
- **`.button-group-item` Properties:** `Label#311:5` (`TEXT`, `"Button"`), `Icon#311:6` (`BOOLEAN`, `true`), `↪ Icon#311:8` (`INSTANCE_SWAP`).

### 3.3 `Icon Button` (`311:2065` — `COMPONENT_SET`)
- **Usage:** Interactive CTA when no text label is needed and the icon is the main signifier (`36×36px`). Active states use filled icons (`icon/active`).
- **Variants (`Status` × `Type` — `26` total):**
  - `Status`: `Default`, `Hover` *(`Outline` hovers to solid `surface/action-hover` + `icon/on-action-hover`; `Transparent` hovers borderless with filled `icon/action-hover`; `Secondary` hovers borderless with `icon/action-hover`)*, `Focus`, **`Active`** *(filled `icon/active`: `Fill` uses `surface/active`; `Outline` uses `surface/default-primary` + `border/active`; `Transparent` & `Secondary` stay transparent; `Secondary-Outline` uses transparent + `border/active`)*, `Disabled`
  - `Type`: `Fill`, `Outline`, `Transparent`, `Secondary`, `Secondary-Outline`, `Skeleton`.
- **Properties:** `Icon#311:8` (`INSTANCE_SWAP`).

### 3.4 `Link` (`313:3875` — `COMPONENT_SET`)
- **Usage:** Inline navigation links to other pages. Left icon is optional; **right icon should always remain enabled (`true`)** to indicate a link. Use **`ArrowRight` (`→`)** for internal in-app navigation links (`Browse all`, `Details`, `Read logs`), and reserve **`ExternalLink` (`↗`)** strictly for external URLs (`external={true}`).
- **Variants (`16`):** `Status`: `Default`, `Hover`, `Focus`, `Disabled`; `Type`: `Default`, `Underlined`, `Action`, `Act-Underlined`.
- **Properties:** `Label#313:41` (`TEXT`, `"Link"`), `Icon Left#313:44` (`BOOLEAN`, `true`), `↪ Icon Left#313:45` (`INSTANCE_SWAP`), `Icon Right#313:42` (`BOOLEAN`, `true`), `↪ Icon Right#313:43` (`INSTANCE_SWAP`).

### 3.5 `Breadcrumb` (`314:4532`) & `.breadcrumb-items` (`314:4327`)
- **Usage:** Displays the path of pages taken by the user. Flexible item count. Never use `.breadcrumb-items` standalone.
- **`.breadcrumb-items` Variants (`16`):** `Status`: `Default`, `Hover`, `Focus`, `Disabled`; `Type`: `Default`, `Underlined`, **`Active`**, `Act-Underlined`.
- **`.breadcrumb-items` Properties:** `Label#313:41` (`TEXT`, `"Link"`), `Icon Right#313:42` (`BOOLEAN`, `true` — **set `false` on the last item**), `↪ Icon Right#313:43` (`INSTANCE_SWAP`).

### 3.6 `Tab Bar` (`315:5637`) & `.tab-items` (`315:5235`)
- **Usage:** Used to change content type and switch top-level sections/views. Flexible item count (**2–5 tabs recommended**, max 8). Never use `.tab-items` standalone.
  - **Do:** Use for switching top-level views/sections (2–5 tabs recommended, max 8).
  - **Don't:** Use for local display mode toggles (use `Button Group`) or form inputs (use `Dropdown`).
- **`.tab-items` Variants (`8`):** `Status`: `Default`, `Hover`, `Focus`, `Disabled`; `Type`: `Default` (inactive), `Selected` (active, uses `surface/active`, `border/active`, `text/on-active`, `icon/on-active`).
- **`.tab-items` Properties:** `Label#311:5` (`TEXT`, `"Button"`), `Icon Left#311:6` (`BOOLEAN`, `true`), `↪ Icon Left#311:8` (`INSTANCE_SWAP`).

### 3.7 `Navbar` (`430:2048` — `COMPONENT_SET`), `.navbar-search` (`432:2288`) & `.view-mode`
- **Usage:** Top navigation bar (`60px` height, `20px` horizontal padding, `2px` bottom border) for all screen types; pick the variant matching the screen and auth state. Every variant includes the `.view-mode` Light/Dark theme toggle (`Transparent` `Icon Button` with Moon/Sun in `icon/action`, toggling `data-theme="light" | "dark"`). Never use `.navbar-search` or `.view-mode` standalone.
  - **Do:** Always use the built-in `Navbar` variants as designed. Keep `.navbar-search` focus ring keyboard-only (do not show outer focus outline on mouse click).
  - **Don't:** Detach or invent ad-hoc navigation bars or custom icons.
- **`Navbar` Variants (`5` — all `60px` height):**
  - `Type=Default, Status=Guest` (`430:2049`) — Standard pages with Menu + Docket | `Category` `Dropdown` + `.navbar-search` | `.view-mode` theme toggle, Compare, Sign Up, Log In.
  - `Type=Default, Status=Logged In` (`430:2217`) — Standard pages with Menu + Docket | `Category` `Dropdown` + `.navbar-search` | `.view-mode` theme toggle, Compare + User `Icon Button`.
  - `Type=Default, Status=Onboarding` (`548:3345`) — Focused onboarding header: Docket wordmark | `.view-mode` theme toggle, `Exit to Home` transparent `Button`.
  - `Type=Home, Status=Guest` (`627:5659`) — Home landing (no inline search bar): Menu + Docket | `.view-mode` theme toggle, `Find My Tier` (`Transparent`), Compare (`Transparent`), Sign Up (`Transparent`), Log In (`Fill`).
  - `Type=Home, Status=Logged In` (`627:5685`) — Authenticated Home landing (no inline search bar): Menu + Docket | `.view-mode` theme toggle, Compare + User `Icon Button`.
- **`.navbar-search` Variants:** `Type=Default | Filled` × `Status=Default | Active | Focus`.
- **`.view-mode` Variants:** `Type=moon` (Light mode → switch to Dark), `Type=sun` (Dark mode → switch to Light).

### 3.8 `Pagination Bar` (`575:5190` — `COMPONENT`)
- **Usage:** Displays page numbers and optional item range context on Search Results or long review lists.
- **Properties:**
  - `Context#575:7` (`BOOLEAN`, `true`) / `↪ Context#575:8` (`TEXT`, `"Showing 1–12 of 218 verified owner logs"`)
  - `Prev Button#575:9` (`BOOLEAN`, `true`), `Next Button#575:10` (`BOOLEAN`, `true`)
  - `Page 1#575:11`, `Page 2#575:12`, `Page 3#575:13`, `Dots#575:14`, `Last Page#575:15` (all `BOOLEAN`, default `true`)

### 3.9 `Footer` (`581:5309` — `COMPONENT`)
- **Usage:** Standard bottom page footer across Docket screens (`48px 80px 32px` padding, `2px` top border, `H5` wordmark, `PRODUCT` and `CATEGORIES` columns composed of atomic `Link` instances, and `© 2026 Docket.`). No exposed outer properties (`{}`).

---

## 4. Quick Decision Guide for AI Agents

- **Primary / Secondary / Tertiary CTA with text?** → **`Button`** (`Fill`, `Outline`, `Secondary`, `Transparent`).
- **Grouped related choices (e.g., SKU variants)?** → **`Button Group`** (`.button-group-item` `Status=Selected` for active).
- **Icon-only CTA?** → **`Icon Button`**.
- **Inline text link?** → **`Link`** (keep `Icon Right=true`).
- **Page hierarchy trail?** → **`Breadcrumb`** (`Icon Right=false` on the last `.breadcrumb-items` child; `Type=Active` if highlighted).
- **Switching views/sections in place?** → **`Tab Bar`** (≤8 `.tab-items`; `Type=Selected` for active tab).
- **Top page navigation?** → **`Navbar`** (match `Type=Default|Search` and `Status=Guest|Logged In|Onboarding`).
- **Multi-page list navigation?** → **`Pagination Bar`**.
- **Page bottom chrome?** → **`Footer`**.
