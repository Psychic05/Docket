---
name: docket-variables
description: >-
  Complete reference and usage guide exclusively for the Figma variable system
  in Docket_Proto (Primitive, Alias, Semantic, and Responsive collections).
  Teaches AI agents which variables exist, their exact modes, alias chains,
  values, naming conventions, and where each variable should be used.
---

# docket-variables (`Docket_Proto` — Design System Variables Only)

> **Scope Boundary:** This skill documents **exclusively** the **`235` local variables** defined across the 4 variable collections in `Docket_Proto` (`fileKey: 6df8vFHs9fIKwtwpfhfjIG`). **Do not invent, infer, or add variables that are not listed below.**

---

## 1. Variable System Architecture & Alias Hierarchy

`Docket_Proto` organizes variables into **4 collections** with a strict directional dependency chain:

| Collection | Collection ID | Modes | Count | Role in System | Bind Directly in UI? |
|---|---|---|---|---|---|
| **`Primitive`** | `VariableCollectionId:280:1524` | `Mode 1` (`280:0`) | 69 | Raw color ramps (`950→50`, plus `Grey/25`), `Foundation` black/white, and base numeric `Scale` (`0–32px`). | **No** — foundational layer only. |
| **`Alias`** | `VariableCollectionId:294:1548` | `Mode 1` (`294:3`) | 75 | Role-mapped color scales (`Primary`, `Error`, `Warning`, `Success`, `Neutral` including `Neutral/25`, `Foundation`) + direct-use typography family, border width, border radius, and spacing tokens. | **Colors: No** (feed `Semantic`). **Font Family / Border Width / Border Radius / Spacing: Yes.** |
| **`Semantic`** | `VariableCollectionId:296:1608` | `Mode 1` (`296:4`) | 50 | Purpose-specific UI colors (`surface/*`, `border/*`, `text/*`, `icon/*`), separating `action` (CTAs) from `active` (selected item in a group). | **Yes** — use for **all** UI colors. |
| **`Responsive`** | `VariableCollectionId:299:1653` | `Desktop` (`299:5`), `Mobile` (`304:0`) | 41 | Breakpoint-adaptive typography (`H1–H6`, `body-lg/md/sm`, `caption`) and responsive layout spacing (`Layout/lg-sm`). | **Yes** — use for all text metrics & responsive layout gaps/padding. |

```text
COLORS:      Primitive (Indigo / Red / Amber / Green / Grey [950..25] / Foundation)
                 └──▶ Alias (Primary / Error / Warning / Success / Neutral[950..25] / Foundation)
                          └──▶ Semantic (surface/* | border/* | text/* | icon/*) ──▶ UI

DIMENSIONS:  Primitive (Scale/0..800)
                 └──▶ Alias (Border Width/* | Border Radius/* | Spacing/*) ──────▶ UI

TYPOGRAPHY:  Alias (Font Family/Heading="Saira", Body="Inter") + Responsive ────▶ UI
LAYOUT:      Responsive (Layout/lg-sm) [Desktop: 24px | Mobile: 16px] ───────────▶ UI
```

---

## 2. Naming & Organizational Conventions

Preserve exact casing, slashes, and suffixes when referencing or binding variables:

- **`Semantic`:** Lowercase `category/role[-modifier]` — `surface/*`, `border/*`, `text/*`, `icon/*`. Modifiers use hyphens (`-secondary`, `-hover`, `-hover-light`, `on-action`, `active-fill`).
  - **`action` vs. `active`:** Reserve `action` strictly for interactive CTAs and links; use `active` for indicating the currently active/selected item out of a group (e.g., `Tab Bar`, `Button Group`, `Tag`, `Menu`, `Breadcrumb`).
- **`Responsive`:** `scale/property` — Headings use uppercase `H1`–`H6`; body/caption use lowercase hyphenated (`body-lg`, `body-md`, `body-sm`, `caption`); properties are lowercase (`font-size`, `line-height`, `paragraph-spacing`, `letter-spacing`); layout uses `Layout/lg-sm`.
- **`Alias`:**
  - Color scales: Title Case group + numeric step (`Primary/500`, `Neutral/25`, `Foundation/White`).
  - `Font Family/*`, `Border Width/*`, `Border Radius/*`: Title Case group and Title Case value (`Border Radius/Xl`, `Border Width/Sm`, `Font Family/Heading`).
  - `Spacing/*`: Title Case group with **lowercase** T-shirt sizes (`Spacing/xs`, `Spacing/sm`, `Spacing/md`, `Spacing/lg`, `Spacing/xl`).
- **`Primitive`:** Title Case group + descending step (`950` → `25`, including `Indigo/25` `#F4F6FD`, `Red/25` `#FEF3F3`, `Green/25` `#F4FCF3`, `Amber/25` `#FDF8F3`, `Grey/25` `#F9F9F9` at `5% on #FFF`) or `Scale/*` (`0` → `800`).
  - **Exact 500-step naming quirks:** `Indigo/500 - default` (lowercase `d`), `Green/500 - Default` (capital `D`), `Grey/500 - Default` (capital `D`), `Red/500`, `Amber/500`.

---

## 3. `Semantic` Collection (`50` Color Tokens — `Mode 1`)

All `Semantic` variables are `COLOR` tokens aliased to `Alias` variables. Follow the category rules strictly:

### 3.1 `surface/*` — Used **only** as fill colors (`14` tokens)

| Token | Alias | Resolved | When & Where to Use |
|---|---|---|---|
| `surface/page` | `Foundation/White` | `#FFFFFF` | Base page background color. |
| `surface/default-primary` | `Foundation/White` | `#FFFFFF` | Primary white surfaces of components, cards, inputs, and panels. |
| `surface/default-secondary` | `Neutral/25` | `#F9F9F9` | Secondary subtle grey surfaces for nested containers or table headers. |
| `surface/action` | `Primary/500` | `#1D4ED8` | Actionable surfaces or primary CTAs. |
| `surface/action-hover` | `Primary/600` | `#173EAD` | Hover state for actionable surfaces or CTAs. |
| `surface/action-hover-light` | `Primary/100` | `#D2DCF7` | Secondary/light hover state for actionable surfaces or CTAs. |
| `surface/active` | `Primary/50` | `#E8EDFB` | Used on the active element in a group of elements. |
| `surface/success` | `Success/25` | `#F4FCF3` | Soft background to inform success / positive action. |
| `surface/success-secondary` | `Success/600` | `#1E9D12` | High-emphasis secondary option to inform success. |
| `surface/error` | `Error/25` | `#FEF3F3` | Soft background to inform failure / negative action. |
| `surface/error-secondary` | `Error/500` | `#E11111` | High-emphasis secondary option to inform failure / negative action. |
| `surface/warning` | `Warning/50` | `#FBF1E6` | Soft background to inform warning / incomplete action. |
| `surface/warning-secondary` | `Warning/400` | `#E19238` | High-emphasis secondary option to inform warning / incomplete action. |
| `surface/disabled` | `Neutral/100` | `#E5E5E5` | Background when an element cannot be interacted with. |

### 3.2 `border/*` — Used **only** as border / stroke colors (`11` tokens)

| Token | Alias | Resolved | When & Where to Use |
|---|---|---|---|
| `border/default` | `Neutral/100` | `#E5E5E5` | Default resting border for non-active/neutral elements. |
| `border/action` | `Primary/500` | `#1D4ED8` | Border of actionable elements or CTAs. |
| `border/action-hover` | `Primary/600` | `#173EAD` | Border of actionable elements or CTAs on hover. |
| `border/active` | `Primary/200` | `#A5B8EF` | Border on the active element in a group of elements **with no fill**. |
| `border/active-fill` | `Primary/50` | `#E8EDFB` | Border on the active element in a group of elements **with the active fill** (`surface/active`). |
| `border/success` | `Success/200` | `#A8E7A2` | Border of elements displaying success or correctness. |
| `border/success-secondary` | `Success/600` | `#1E9D12` | Border of secondary elements displaying success or correctness when extra contrast is needed. |
| `border/error` | `Error/500` | `#E11111` | Border of elements displaying failure or incorrectness. |
| `border/warning` | `Warning/400` | `#E19238` | Border of elements displaying warning or incompleteness. |
| `border/disabled` | `Neutral/500` | `#7D7D7D` | Border of elements in an inactive / disabled state. |
| `border/focus` | `Primary/500` | `#1D4ED8` | Accessibility focus ring border when tabbing to an element. |

### 3.3 `text/*` — Used **only** for text fills (`13` tokens)

| Token | Alias | Resolved | When & Where to Use |
|---|---|---|---|
| `text/heading` | `Neutral/900` | `#191919` | Heading text styles (`H1`–`H6`). |
| `text/body` | `Neutral/700` | `#4B4B4B` | Body text styles (`body-lg`, `body-md`, `body-sm`). |
| `text/caption` | `Neutral/500` | `#7D7D7D` | Caption text styles (`caption`). |
| `text/placeholder` | `Neutral/400` | `#979797` | Placeholder text inside text input fields. |
| `text/on-action` | `Foundation/White` | `#FFFFFF` | Text placed on filled actionable elements or CTAs. |
| `text/on-action-hover` | `Foundation/White` | `#FFFFFF` | Text on filled actionable elements or CTAs when hovered. |
| `text/action` | `Primary/500` | `#1D4ED8` | Text on actionable elements or CTAs with a light or transparent background. |
| `text/action-hover` | `Primary/600` | `#173EAD` | Hover text on actionable elements or CTAs with a light or transparent background. |
| `text/active` | `Primary/500` | `#1D4ED8` | Text of the active element in a group of elements. |
| `text/success` | `Success/800` | `#0F4E09` | Text displaying a message conveying success or correctness. |
| `text/error` | `Error/700` | `#870A0A` | Text displaying a message conveying failure or incorrectness. |
| `text/warning` | `Warning/700` | `#824704` | Text displaying a message conveying warning or incompleteness. |
| `text/disabled` | `Neutral/400` | `#979797` | Text within inactive / disabled elements. |

### 3.4 `icon/*` — Used **only** for icon fills/strokes (`12` tokens)

| Token | Alias | Resolved | When & Where to Use |
|---|---|---|---|
| `icon/default` | `Neutral/700` | `#4B4B4B` | Default icon color when paired with body text. |
| `icon/caption` | `Neutral/500` | `#7D7D7D` | Icon color when paired with caption text. |
| `icon/placeholder` | `Neutral/400` | `#979797` | Icon color when paired with placeholder text. |
| `icon/on-action` | `Foundation/White` | `#FFFFFF` | Icons on filled actionable elements or CTAs. |
| `icon/on-action-hover` | `Foundation/White` | `#FFFFFF` | Icons on filled actionable elements or CTAs when hovered. |
| `icon/action` | `Primary/500` | `#1D4ED8` | Icons on actionable elements or CTAs with a light or transparent background. |
| `icon/action-hover` | `Primary/600` | `#173EAD` | Hover icons on actionable elements or CTAs with a light or transparent background. |
| `icon/active` | `Primary/500` | `#1D4ED8` | Icon of the active element in a group of elements. |
| `icon/success` | `Success/600` | `#1E9D12` | Icons conveying success or correctness. |
| `icon/error` | `Error/500` | `#E11111` | Icons conveying failure or incorrectness. |
| `icon/warning` | `Warning/500` | `#D97706` | Icons conveying warning or incompleteness. |
| `icon/disabled` | `Neutral/400` | `#979797` | Icons within inactive / disabled elements. |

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

## 5. `Alias` Collection (`75` Tokens — `Mode 1`)

### 5.1 Direct-Use UI Tokens (`17` tokens)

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

- **Spacing (`FLOAT`, scope `ALL_SCOPES`):**
  - `Spacing/xs` → `Scale/100` (`4px`)
  - `Spacing/sm` → `Scale/200` (`8px`)
  - `Spacing/md` → `Scale/300` (`12px`)
  - `Spacing/lg` → `Scale/400` (`16px`)
  - `Spacing/xl` → `Scale/500` (`20px`)

### 5.2 Intermediate Color Aliases (`58` tokens, `scopes = []` — do not bind directly in UI)

Each role scale aliases the corresponding `Primitive` scale (`950..50`, plus `Neutral/25`):
- `Primary/950..50` → `Indigo/950..50` (`Primary/500` → `Indigo/500 - default`)
- `Error/950..50` → `Red/950..50`
- `Warning/950..50` → `Amber/950..50`
- `Success/950..50` → `Green/950..50` (`Success/500` → `Green/500 - Default`)
- `Neutral/950..25` → `Grey/950..25` (`Neutral/500` → `Grey/500 - Default`, `Neutral/25` → `Grey/25` `#F9F9F9`)
- `Foundation/Black` → `Foundation/Black` (`#000000`)
- `Foundation/White` → `Foundation/White` (`#FFFFFF`)

---

## 6. `Primitive` Collection (`69` Tokens — `Mode 1`, Foundational Only)

Do **not** bind `Primitive` tokens directly to UI elements; they exist solely as the raw palette and base numeric scale consumed by `Alias`.

### 6.1 Color Ramps (`58` tokens)

| Step | `Indigo/*` | `Red/*` | `Amber/*` | `Green/*` | `Grey/*` |
|---|---|---|---|---|---|
| `950` | `#030816` | `#170202` | `#160C01` | `#041402` | `#0D0D0D` |
| `900` | `#06102B` | `#2D0303` | `#2B1801` | `#072705` | `#191919` |
| `800` | `#0C1F56` | `#5A0707` | `#573002` | `#0F4E09` | `#323232` |
| `700` | `#112F82` | `#870A0A` | `#824704` | `#16760E` | `#4B4B4B` |
| `600` | `#173EAD` | `#B40E0E` | `#AE5F05` | `#1E9D12` | `#646464` |
| `500` | `#1D4ED8` *(`500 - default`)* | `#E11111` | `#D97706` | `#25C417` *(`500 - Default`)* | `#7D7D7D` *(`500 - Default`)* |
| `400` | `#4A71E0` | `#E74141` | `#E19238` | `#51D045` | `#979797` |
| `300` | `#7795E8` | `#ED7070` | `#E8AD6A` | `#7CDC74` | `#B1B1B1` |
| `200` | `#A5B8EF` | `#F3A0A0` | `#F0C99B` | `#A8E7A2` | `#CBCBCB` |
| `100` | `#D2DCF7` | `#F9CFCF` | `#F7E4CD` | `#D3F3D1` | `#E5E5E5` |
| `50` | `#E8EDFB` | `#FCE7E7` | `#FBF1E6` | `#E9F9E8` | `#F2F2F2` |
| `25` | — | — | — | — | `#F9F9F9` |

- `Foundation/Black` = `#000000`
- `Foundation/White` = `#FFFFFF`

### 6.2 Numeric Base Scale (`11` `FLOAT` tokens, `scopes = []`)
- `Scale/0` = `0`, `Scale/25` = `1`, `Scale/50` = `2`, `Scale/100` = `4`, `Scale/200` = `8`, `Scale/300` = `12`, `Scale/400` = `16`, `Scale/500` = `20`, `Scale/600` = `24`, `Scale/700` = `28`, `Scale/800` = `32`.

---

## 7. Quick Application Rules for AI Agents

1. **Background / Fill?** → Bind only **`Semantic` → `surface/*`** (`surface/active` for selected item in a group; `surface/action` strictly for CTAs).
2. **Stroke / Divider / Focus Ring?** → Bind color to **`Semantic` → `border/*`** (`border/active` for unfilled active items, `border/active-fill` for filled active items, `border/success-secondary` when higher contrast is needed) and thickness to **`Alias` → `Border Width/*`**.
3. **Text Color?** → Bind only **`Semantic` → `text/*`** (`text/active` for active item in a group; `text/action` / `text/on-action` for CTAs).
4. **Icon Color?** → Bind only **`Semantic` → `icon/*`** (`icon/active` for active item in a group).
5. **Corner Radius?** → Bind **`Alias` → `Border Radius/*`** (`None` `0`, `Sm` `1`, `Md` `2`, `Lg` `4`, `Xl` `8`, `Xxl` `12`).
6. **Padding & Gaps?** → Bind **`Alias` → `Spacing/*`** (`xs` `4` → `xl` `20`) or **`Responsive` → `Layout/lg-sm`** (`24` Desktop / `16` Mobile).
7. **Typography?** → Bind family to **`Alias` → `Font Family/*`** (`Saira` for headings, `Inter` for body) and metrics to **`Responsive`**.
8. **Never invent tokens:** Use only the `235` variables documented above.
