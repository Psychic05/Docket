---
name: docket-variables
description: >-
  Complete reference and usage guide exclusively for the Figma variable system
  in Docket_Proto (Primitive, Alias, Semantic, and Responsive collections).
  Teaches AI agents which variables exist, their exact modes, alias chains,
  values, naming conventions, and where each variable should be used.
---

# docket-variables (`Docket_Proto` — Design System Variables Only)

> **Scope Boundary:** This skill documents **exclusively** the **`263` local variables** defined across the 4 variable collections in `Docket_Proto` (`fileKey: 6df8vFHs9fIKwtwpfhfjIG`). **Do not invent, infer, or add variables that are not listed below.**

---

## 1. Variable System Architecture & Alias Hierarchy

`Docket_Proto` organizes variables into **4 collections** with a strict directional dependency chain:

| Collection | Collection ID | Modes | Count | Role in System | Bind Directly in UI? |
|---|---|---|---|---|---|
| **`Primitive`** | `VariableCollectionId:280:1524` | `Mode 1` (`280:0`) | 79 | Raw color ramps (`950→25`, including `850` and `25` steps across all 5 hues), `Foundation` black/white, and base numeric `Scale` (`0–32px`, `+++` = `999`). | **No** — foundational layer only. |
| **`Alias`** | `VariableCollectionId:294:1548` | `Mode 1` (`294:3`) | 87 | Role-mapped color scales (`Primary`, `Error`, `Warning`, `Success`, `Neutral`, `Foundation`) + direct-use typography family, border width, border radius, and spacing tokens. | **Colors: No** (feed `Semantic`). **Font Family / Border Width / Border Radius / Spacing: Yes.** |
| **`Semantic`** | `VariableCollectionId:296:1608` | `Light` (`296:4`), `Dark` (`908:0`) | 56 | Purpose-specific UI colors (`surface/*`, `border/*`, `text/*`, `icon/*`), separating `action` (CTAs), `active` (selected item), `on-*` (foreground on filled status/active surfaces), and `*-subtle` (soft status surfaces). | **Yes** — use for **all** UI colors. |
| **`Responsive`** | `VariableCollectionId:299:1653` | `Desktop` (`299:5`), `Mobile` (`304:0`) | 41 | Breakpoint-adaptive typography (`H1–H6`, `body-lg/md/sm`, `caption`) and responsive layout spacing (`Layout/lg-sm`). | **Yes** — use for all text metrics & responsive layout gaps/padding. |

```text
COLORS:      Primitive (Indigo / Red / Amber / Green / Grey [950..25] / Foundation)
                 └──▶ Alias (Primary / Error / Warning / Success / Neutral [950..25] / Foundation)
                          └──▶ Semantic [Light | Dark] (surface/* | border/* | text/* | icon/*) ──▶ UI

DIMENSIONS:  Primitive (Scale/0..800, Scale/+++)
                 └──▶ Alias (Border Width/* | Border Radius/* | Spacing/*) ──────▶ UI

TYPOGRAPHY:  Alias (Font Family/Heading="Saira", Body="Inter") + Responsive ────▶ UI
LAYOUT:      Responsive (Layout/lg-sm) [Desktop: 24px | Mobile: 16px] ───────────▶ UI
```

---

## 2. Naming & Organizational Conventions

Preserve exact casing, slashes, and suffixes when referencing or binding variables:

- **`Semantic`:** Lowercase `category/role[-modifier]` — `surface/*`, `border/*`, `text/*`, `icon/*`. Modifiers use hyphens (`-subtle`, `-secondary`, `-hover`, `-hover-light`, `on-action`, `on-active`, `on-success`, `on-error`, `on-warning`, `active-fill`).
  - **`action` vs. `active` vs. `on-active`:** Reserve `action` for interactive CTAs and links; use `active` for unfilled active states (`text/active`, `icon/active`, `border/active`); use `on-active` (`text/on-active`, `icon/on-active`) for text/icons placed directly on top of `surface/active`.
  - **`surface/{status}` vs. `surface/{status}-subtle`:** Use `surface/success`, `surface/error`, `surface/warning` for solid/emphasized chips (Number/Dot badges, InfoCard progress fill) paired with `text/on-success`, `text/on-error`, `text/on-warning`. Use `surface/success-subtle`, `surface/error-subtle`, `surface/warning-subtle` for subtle tinted containers (Pill badges, Pros/Cons, InfoCard backgrounds, Metric Score Bars, Comparison Bars) paired with `text/success`, `text/error`, `text/warning`.
- **`Responsive`:** `scale/property` — Headings use uppercase `H1`–`H6`; body/caption use lowercase hyphenated (`body-lg`, `body-md`, `body-sm`, `caption`); properties are lowercase (`font-size`, `line-height`, `paragraph-spacing`, `letter-spacing`); layout uses `Layout/lg-sm`.
- **`Alias`:**
  - Color scales: Title Case group + numeric step (`Primary/500`, `Neutral/25`, `Foundation/White`).
  - `Font Family/*`, `Border Width/*`, `Border Radius/*`: Title Case group and Title Case value (`Border Radius/Xl`, `Border Radius/Full`, `Border Width/Sm`, `Font Family/Heading`).
  - `Spacing/*`: Title Case group with **lowercase** T-shirt sizes (`Spacing/none`, `Spacing/xxs`, `Spacing/xs`, `Spacing/sm`, `Spacing/md`, `Spacing/lg`, `Spacing/xl`).
- **`Primitive`:** Title Case group + descending step (`950` → `25`, including `850` and `25` across Indigo, Red, Amber, Green, Grey) or `Scale/*` (`0` → `800`, `+++` = `999`).
  - **Exact 500-step naming quirks:** `Indigo/500 - default` (lowercase `d`), `Green/500 - Default` (capital `D`), `Grey/500 - Default` (capital `D`), `Red/500`, `Amber/500`.

---

## 3. `Semantic` Collection (`56` Color Tokens — `Light` & `Dark` Modes)

All `Semantic` variables are `COLOR` tokens aliased to `Alias` variables with two modes: **`Light`** (`296:4`) and **`Dark`** (`908:0`).

### 3.1 `surface/*` — Used **only** as fill colors (`14` tokens)

| Token | Light Alias (Hex) | Dark Alias (Hex) | When & Where to Use |
|---|---|---|---|
| `surface/page` | `Foundation/White` (`#FFFFFF`) | `Neutral/900` (`#191919`) | Base page background color. |
| `surface/default-primary` | `Foundation/White` (`#FFFFFF`) | `Neutral/900` (`#191919`) | Primary surface of components, cards, inputs, and panels. |
| `surface/default-secondary` | `Neutral/25` (`#F9F9F9`) | `Neutral/850` (`#262626`) | Secondary subtle surface for static containers, table headers, or neutral pills. |
| `surface/action` | `Primary/500` (`#1D4ED8`) | `Primary/500` (`#1D4ED8`) | Actionable surfaces or primary CTAs. |
| `surface/action-hover` | `Primary/600` (`#173EAD`) | `Primary/600` (`#173EAD`) | Hover state for actionable surfaces or CTAs. |
| `surface/action-hover-light` | `Primary/100` (`#D2DCF7`) | `Primary/800` (`#0C1F56`) | Light hover fill & progress/carousel track background. |
| `surface/active` | `Primary/50` (`#E8EDFB`) | `Primary/200` (`#A5B8EF`) | Active/selected element fill in a group (`Menu`, `Tag`, `Tab Bar`, `Button Group`, `Button Fill Active`, `Badge Default/Info`). |
| `surface/success` | `Success/100` (`#D3F3D1`) | `Success/200` (`#A8E7A2`) | Emphasized success fill (`Badge` Number/Dot, `Info Card` progress indicator). Pair text with `text/on-success`. |
| `surface/success-subtle` | `Success/50` (`#E9F9E8`) | `Success/900` (`#072705`) | Subtle success background (`Badge` Pill, `Pros&Cons`, `Info Card`, `Score Bar`, `Comparison Bars`). Pair text with `text/success`. |
| `surface/error` | `Error/100` (`#F9CFCF`) | `Error/200` (`#F3A0A0`) | Emphasized error fill (`Badge` Number/Dot, `Info Card` progress indicator). Pair text with `text/on-error`. |
| `surface/error-subtle` | `Error/25` (`#FEF3F3`) | `Error/900` (`#2D0303`) | Subtle error background (`Badge` Pill, `Pros&Cons`, `Info Card`, `Score Bar`, `Comparison Bars`). Pair text with `text/error`. |
| `surface/warning` | `Warning/100` (`#F7E4CD`) | `Warning/200` (`#F0C99B`) | Emphasized warning fill (`Badge` Number/Dot, `Info Card` progress indicator). Pair text with `text/on-warning`. |
| `surface/warning-subtle` | `Warning/50` (`#FBF1E6`) | `Warning/900` (`#2B1801`) | Subtle warning background (`Badge` Pill, `Info Card`, `Score Bar`). Pair text with `text/warning`. |
| `surface/disabled` | `Neutral/100` (`#E5E5E5`) | `Neutral/800` (`#323232`) | Background when an element is disabled or in skeleton loading state. |

### 3.2 `border/*` — Used **only** as border / stroke colors (`12` tokens)

| Token | Light Alias (Hex) | Dark Alias (Hex) | When & Where to Use |
|---|---|---|---|
| `border/default` | `Neutral/100` (`#E5E5E5`) | `Neutral/800` (`#323232`) | Default resting border for non-active/neutral elements. |
| `border/default-secondary` | `Neutral/500` (`#7D7D7D`) | `Neutral/850` (`#262626`) | Secondary border (e.g., `Button` `Outline-Secondary` hover state). |
| `border/action` | `Primary/500` (`#1D4ED8`) | `Primary/500` (`#1D4ED8`) | Border of actionable elements or CTAs. |
| `border/action-hover` | `Primary/600` (`#173EAD`) | `Primary/600` (`#173EAD`) | Border of actionable elements or CTAs on hover. |
| `border/active` | `Primary/200` (`#A5B8EF`) | `Primary/200` (`#A5B8EF`) | Border on the active/selected element in a group. |
| `border/active-fill` | `Primary/50` (`#E8EDFB`) | `Primary/700` (`#112F82`) | Border on filled active `Icon Button` (`Type=Fill, Status=Active`). |
| `border/success` | `Success/200` (`#A8E7A2`) | `Success/950` (`#041402`) | Border of elements displaying success or correctness. |
| `border/success-secondary` | `Success/600` (`#1E9D12`) | `Success/850` (`#0B3B07`) | Secondary success border when extra contrast is needed. |
| `border/error` | `Error/500` (`#E11111`) | `Error/850` (`#440505`) | Border of elements displaying failure or incorrectness. |
| `border/warning` | `Warning/400` (`#E19238`) | `Warning/850` (`#412402`) | Border of elements displaying warning or incompleteness. |
| `border/disabled` | `Neutral/500` (`#7D7D7D`) | `Neutral/800` (`#323232`) | Border of elements in an inactive / disabled state. |
| `border/focus` | `Primary/500` (`#1D4ED8`) | `Primary/500` (`#1D4ED8`) | Accessibility focus ring border when tabbing to an element. |

### 3.3 `text/*` — Used **only** for text fills (`17` tokens)

| Token | Light Alias (Hex) | Dark Alias (Hex) | When & Where to Use |
|---|---|---|---|
| `text/heading` | `Neutral/900` (`#191919`) | `Neutral/50` (`#F2F2F2`) | Heading text styles (`H1`–`H6`) and `Label`. |
| `text/body` | `Neutral/700` (`#4B4B4B`) | `Neutral/200` (`#CBCBCB`) | Body text styles (`body-lg`, `body-md`, `body-sm`). |
| `text/caption` | `Neutral/600` (`#646464`) | `Neutral/300` (`#B1B1B1`) | Caption text styles (`caption`). |
| `text/placeholder` | `Neutral/600` (`#646464`) | `Neutral/400` (`#979797`) | Placeholder text inside text input fields. |
| `text/on-action` | `Foundation/White` (`#FFFFFF`) | `Foundation/White` (`#FFFFFF`) | Text placed on filled actionable elements or CTAs. |
| `text/on-action-hover` | `Foundation/White` (`#FFFFFF`) | `Foundation/White` (`#FFFFFF`) | Text on filled actionable elements or CTAs when hovered. |
| `text/action` | `Primary/500` (`#1D4ED8`) | `Primary/200` (`#A5B8EF`) | Actionable CTA/link text on neutral or transparent surfaces. |
| `text/action-hover` | `Primary/600` (`#173EAD`) | `Primary/300` (`#7795E8`) | Hover text on actionable elements or links. |
| `text/active` | `Primary/500` (`#1D4ED8`) | `Primary/200` (`#A5B8EF`) | Text of unfilled active elements (`Button` Outline/Transparent/Secondary Active, `Breadcrumb` Active). |
| `text/on-active` | `Primary/500` (`#1D4ED8`) | `Primary/700` (`#112F82`) | Text on top of `surface/active` (`Menu`, `Button Group`, `Tab Bar`, `Tag`, `Button Fill Active`). |
| `text/success` | `Success/800` (`#0F4E09`) | `Success/200` (`#A8E7A2`) | Success text on neutral or `surface/success-subtle` surfaces (`Badge` Pill, `Pros&Cons`, `Metrics`). |
| `text/on-success` | `Success/700` (`#16760E`) | `Success/950` (`#041402`) | Text placed on top of `surface/success` (`Badge` Number). |
| `text/error` | `Error/700` (`#870A0A`) | `Error/200` (`#F3A0A0`) | Error text on neutral or `surface/error-subtle` surfaces (`Badge` Pill, `Pros&Cons`, `Field`, `Metrics`). |
| `text/on-error` | `Error/700` (`#870A0A`) | `Error/950` (`#170202`) | Text placed on top of `surface/error` (`Badge` Number). |
| `text/warning` | `Warning/700` (`#824704`) | `Warning/200` (`#F0C99B`) | Warning text on neutral or `surface/warning-subtle` surfaces (`Badge` Pill, `Metrics`). |
| `text/on-warning` | `Warning/700` (`#824704`) | `Warning/950` (`#160C01`) | Text placed on top of `surface/warning` (`Badge` Number). |
| `text/disabled` | `Neutral/400` (`#979797`) | `Neutral/200` (`#CBCBCB`) | Text within inactive / disabled elements. |

### 3.4 `icon/*` — Used **only** for icon fills/strokes (`13` tokens)

| Token | Light Alias (Hex) | Dark Alias (Hex) | When & Where to Use |
|---|---|---|---|
| `icon/default` | `Neutral/700` (`#4B4B4B`) | `Neutral/200` (`#CBCBCB`) | Default icon color when paired with body text. |
| `icon/caption` | `Neutral/600` (`#646464`) | `Neutral/400` (`#979797`) | Icon color when paired with caption text. |
| `icon/placeholder` | `Neutral/600` (`#646464`) | `Neutral/400` (`#979797`) | Icon color when paired with placeholder text. |
| `icon/on-action` | `Foundation/White` (`#FFFFFF`) | `Foundation/White` (`#FFFFFF`) | Icons on filled actionable elements or CTAs. |
| `icon/on-action-hover` | `Foundation/White` (`#FFFFFF`) | `Foundation/White` (`#FFFFFF`) | Icons on filled actionable elements or CTAs when hovered. |
| `icon/action` | `Primary/500` (`#1D4ED8`) | `Primary/200` (`#A5B8EF`) | Icons on actionable elements or CTAs with a light or transparent background. |
| `icon/action-hover` | `Primary/600` (`#173EAD`) | `Primary/300` (`#7795E8`) | Hover icons on actionable elements or CTAs. |
| `icon/active` | `Primary/500` (`#1D4ED8`) | `Primary/200` (`#A5B8EF`) | Icon of unfilled active elements (`Icon Button` Active, `Button` Outline/Transparent/Secondary Active, `Breadcrumb`). |
| `icon/on-active` | `Primary/500` (`#1D4ED8`) | `Primary/700` (`#112F82`) | Icons placed on top of `surface/active` (`Menu`, `Button Group`, `Tab Bar`, `Tag`, `Button Fill Active`). |
| `icon/success` | `Success/600` (`#1E9D12`) | `Success/400` (`#51D045`) | Icons conveying success or correctness. |
| `icon/error` | `Error/500` (`#E11111`) | `Error/300` (`#ED7070`) | Icons conveying failure or incorrectness. |
| `icon/warning` | `Warning/600` (`#AE5F05`) | `Warning/400` (`#E19238`) | Icons conveying warning or incompleteness. |
| `icon/disabled` | `Neutral/400` (`#979797`) | `Neutral/400` (`#979797`) | Icons within inactive / disabled elements. |

---

## 4. `Responsive` Collection (`41` Float Tokens — `Desktop` & `Mobile` Modes)

All `Responsive` variables are `FLOAT` (px) tokens with two modes: **`Desktop`** (`299:5`) and **`Mobile`** (`304:0`).

### 4.1 Typography Scale (`40` tokens)
Scopes: `*/font-size` → `FONT_SIZE`, `*/line-height` → `LINE_HEIGHT`, `*/paragraph-spacing` → `PARAGRAPH_SPACING`, `*/letter-spacing` → `LETTER_SPACING`.

| Scale Group | `font-size` (Desktop / Mobile) | `line-height` (Desktop / Mobile) | `paragraph-spacing` (Desktop / Mobile) | `letter-spacing` (Desktop / Mobile) |
|---|---|---|---|---|
| **`H1`** | `76` / `56` | `92` / `68` | `24` / `20` | `0` / `0` |
| **`H2`** | `60` / `44` | `72` / `52` | `20` / `16` | `0` / `0` |
| **`H3`** | `48` / `36` | `56` / `44` | `16` / `12` | `0` / `0` |
| **`H4`** | `40` / `28` | `48` / `32` | `12` / `8` | `0` / `0` |
| **`H5`** | `32` / `24` | `40` / `28` | `12` / `8` | `0` / `0` |
| **`H6`** | `24` / `20` | `28` / `24` | `8` / `8` | `0` / `0` |
| **`body-lg`** | `20` / `16` | `24` / `20` | `12` / `8` | `0` / `0` |
| **`body-md`** | `16` / `12` | `20` / `16` | `8` / `8` | `0` / `0` |
| **`body-sm`** | `12` / `12` | `16` / `16` | `8` / `8` | `0` / `0` |
| **`caption`** | `12` / `12` | `16` / `16` | `8` / `8` | `0` / `0` |

### 4.2 Responsive Layout (`1` token)

| Token | Type | Scope | Desktop | Mobile | When & Where to Use |
|---|---|---|---|---|---|
| `Layout/lg-sm` | `FLOAT` | `ALL_SCOPES` | `24` | `16` | Responsive container padding or section/grid gap (`24px` Desktop / `16px` Mobile). |

---

## 5. `Alias` Collection (`87` Tokens — `Mode 1`)

### 5.1 Direct-Use UI Tokens (`20` tokens)

- **Font Family (`STRING`, scope `ALL_SCOPES`):**
  - `Font Family/Heading` = **`"Saira"`**
  - `Font Family/Body` = **`"Inter"`**

- **Border Width (`FLOAT`, scope `STROKE_FLOAT`):**
  - `Border Width/None` → `Scale/0` (`0px`)
  - `Border Width/Sm` → `Scale/25` (`1px`)
  - `Border Width/Md` → `Scale/50` (`2px`)
  - `Border Width/Lg` → `Scale/100` (`4px`)

- **Border Radius (`FLOAT`, scope `CORNER_RADIUS`):**
  - `Border Radius/None` → `Scale/0` (`0px`)
  - `Border Radius/Sm` → `Scale/25` (`1px`)
  - `Border Radius/Md` → `Scale/50` (`2px`)
  - `Border Radius/Lg` → `Scale/100` (`4px`)
  - `Border Radius/Xl` → `Scale/200` (`8px`)
  - `Border Radius/Xxl` → `Scale/300` (`12px`)
  - `Border Radius/Full` → `Scale/+++` (`999px`)

- **Spacing (`FLOAT`, scope `ALL_SCOPES`):**
  - `Spacing/none` → `Scale/0` (`0px`)
  - `Spacing/xxs` → `Scale/50` (`2px`)
  - `Spacing/xs` → `Scale/100` (`4px`)
  - `Spacing/sm` → `Scale/200` (`8px`)
  - `Spacing/md` → `Scale/300` (`12px`)
  - `Spacing/lg` → `Scale/400` (`16px`)
  - `Spacing/xl` → `Scale/500` (`20px`)

### 5.2 Intermediate Color Aliases (`67` tokens, `scopes = []` — do not bind directly in UI)

Each role scale aliases the corresponding `Primitive` scale (`950..25`, including `850` and `25`):
- `Primary/950..25` → `Indigo/950..25` (`Primary/500` → `Indigo/500 - default`)
- `Error/950..25` → `Red/950..25`
- `Warning/950..25` → `Amber/950..25`
- `Success/950..25` → `Green/950..25` (`Success/500` → `Green/500 - Default`)
- `Neutral/950..25` → `Grey/950..25` (`Neutral/500` → `Grey/500 - Default`)
- `Foundation/Black` → `Foundation/Black` (`#000000`)
- `Foundation/White` → `Foundation/White` (`#FFFFFF`)

---

## 6. `Primitive` Collection (`79` Tokens — `Mode 1`, Foundational Only)

Do **not** bind `Primitive` tokens directly to UI elements; they exist solely as the raw palette and base numeric scale consumed by `Alias`.

### 6.1 Color Ramps (`67` tokens)

| Step | `Indigo/*` | `Red/*` | `Amber/*` | `Green/*` | `Grey/*` |
|---|---|---|---|---|---|
| `950` | `#030816` | `#170202` | `#160C01` | `#041402` | `#0D0D0D` |
| `900` | `#06102B` | `#2D0303` | `#2B1801` | `#072705` | `#191919` |
| `850` | `#091741` | `#440505` | `#412402` | `#0B3B07` | `#262626` |
| `800` | `#0C1F56` | `#5A0707` | `#573002` | `#0F4E09` | `#323232` |
| `700` | `#112F82` | `#870A0A` | `#824704` | `#16760E` | `#4B4B4B` |
| `600` | `#173EAD` | `#B40E0E` | `#AE5F05` | `#1E9D12` | `#646464` |
| `500` | `#1D4ED8` *(`500 - default`)* | `#E11111` | `#D97706` | `#25C417` *(`500 - Default`)* | `#7D7D7D` *(`500 - Default`)* |
| `400` | `#4A71E0` | `#E74141` | `#E19238` | `#51D045` | `#979797` |
| `300` | `#7795E8` | `#ED7070` | `#E8AD6A` | `#7CDC74` | `#B1B1B1` |
| `200` | `#A5B8EF` | `#F3A0A0` | `#F0C99B` | `#A8E7A2` | `#CBCBCB` |
| `100` | `#D2DCF7` | `#F9CFCF` | `#F7E4CD` | `#D3F3D1` | `#E5E5E5` |
| `50` | `#E8EDFB` | `#FCE7E7` | `#FBF1E6` | `#E9F9E8` | `#F2F2F2` |
| `25` | `#F4F6FD` | `#FEF3F3` | `#FDF8F3` | `#F4FCF3` | `#F9F9F9` |

- `Foundation/Black` = `#000000`
- `Foundation/White` = `#FFFFFF`

### 6.2 Numeric Base Scale (`12` `FLOAT` tokens, `scopes = []`)
- `Scale/0` = `0`, `Scale/25` = `1`, `Scale/50` = `2`, `Scale/100` = `4`, `Scale/200` = `8`, `Scale/300` = `12`, `Scale/400` = `16`, `Scale/500` = `20`, `Scale/600` = `24`, `Scale/700` = `28`, `Scale/800` = `32`, `Scale/+++` = `999`.

---

## 7. Quick Application Rules for AI Agents

1. **Background / Fill?** → Bind only **`Semantic` → `surface/*`** (`surface/active` for selected item in a group; `surface/action` strictly for CTAs; `surface/*-subtle` for tinted pills/cards/bars; `surface/{success|error|warning}` for emphasized dots/number badges/progress fills).
2. **Stroke / Divider / Focus Ring?** → Bind color to **`Semantic` → `border/*`** (`border/default-secondary` for secondary hover borders, `border/active` for active items, `border/active-fill` for filled active Icon Button) and thickness to **`Alias` → `Border Width/*`**.
3. **Text Color?** → Bind only **`Semantic` → `text/*`** (`text/on-active` on `surface/active`; `text/on-success|on-error|on-warning` on `surface/success|error|warning`; `text/success|error|warning` on neutral or `surface/*-subtle` surfaces).
4. **Icon Color?** → Bind only **`Semantic` → `icon/*`** (`icon/on-active` on `surface/active`; `icon/active` on unfilled active states).
5. **Corner Radius?** → Bind **`Alias` → `Border Radius/*`** (`None` `0`, `Sm` `1`, `Md` `2`, `Lg` `4`, `Xl` `8`, `Xxl` `12`, `Full` `999`).
6. **Padding & Gaps?** → Bind **`Alias` → `Spacing/*`** (`none` `0` → `xl` `20`) or **`Responsive` → `Layout/lg-sm`** (`24` Desktop / `16` Mobile).
7. **Typography?** → Bind family to **`Alias` → `Font Family/*`** (`Saira` for headings, `Inter` for body) and metrics to **`Responsive`**.
8. **Never invent tokens:** Use only the `263` variables documented above.
