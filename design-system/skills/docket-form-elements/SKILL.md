---
name: docket-form-elements
description: >-
  Complete reference and usage guide exclusively for the Form Components group
  in the Docket_Proto Figma design system (Label, Field, Input, Menu, Dropdown,
  Checkbox Label, Radio Button Label, Switch Label, and Text area). Teaches AI
  agents which form components exist, their exact variants, configurable
  properties, and how nested sub-components relate.
---

# docket-form-elements (`Docket_Proto` — Form Components Only)

> **Scope Boundary:** This skill covers **exclusively** the components inside the **`→ FORM COMPONENTS`** group of `Docket_Proto` (`fileKey: 6df8vFHs9fIKwtwpfhfjIG`). Do **not** assume or reference components from Navigation, Data Display, or Custom Components here.

---

## 1. Available Form Components (Public vs. Internal)

Always instantiate **Public Components** on screens. Components prefixed with a dot (`.`) are **internal building blocks**—never place them standalone; configure them *inside* their parent public component.

| Public Component | Figma Type & ID | Internal Sub-Component(s) Used | Primary Purpose |
|---|---|---|---|
| **`Label`** | `COMPONENT_SET` (`312:2209`) | — | Concise field label (1–4 words) with optional help icon (`Shape / circle-help`). |
| **`Field`** | `COMPONENT_SET` (`312:2381`) | — | Base single-line text input box (placeholder, filled, error, states, optional left/right icons). |
| **`Input`** | `COMPONENT_SET` (`312:2748`) | `Label` + `Field` | Complete labeled input (`Label` + `Field` + optional `Hint Copy`). **Always prefer `Input` over placing `Label` + `Field` separately.** |
| **`Menu`** | `COMPONENT_SET` (`432:2386`) | `.menu-Item` (`312:3212`), `.scroll bar` (`313:3367`) | Multi-option list container (`Type=Default | Open`) for organizing categories/groups. Row count is flexible. |
| **`Dropdown`** | `COMPONENT_SET` (`313:3702`) | `Input` (`Label` + `Field`) + `Menu` (`.menu-Item`) | Dropdown menu trigger and floating list. Open menu floats above content without shifting layout. |
| **`Checkbox Label`** | `COMPONENT` (`315:4665`) | `.checkbox-item` (`315:4626`) | Multi-select toggle with optional label (use when user can pick more than one option). |
| **`Radio Button Label`** | `COMPONENT` (`315:4723`) | `.radio-button-item` (`315:4680`) | Single-select option with optional label (use for mutually exclusive choices). |
| **`Switch Label`** | `COMPONENT` (`315:4762`) | `.switch-item` (`315:4740`) | Instant binary on/off preference toggle with optional label. |
| **`Text area`** | `COMPONENT` (`315:4789`) | `Label` + `.text-area-item` (`315:4886`) | Multi-line text input with label and optional hint copy for long-form input. |

---

## 2. Composition & Relationship Map

```text
Input (312:2748)
 ├── Label (312:2209)              ← Type: Default | Required, optional help Icon
 ├── Field (312:2381)              ← Status × Type, optional Icon Left / Icon Right
 └── Hint Copy (TEXT, default on)

Dropdown (313:3702)
 ├── Input (312:2748)              ← Trigger (chevron-down when Default, chevron-up when Open)
 └── Menu (432:2386)               ← Type: Default | Open; floats over content
      ├── .menu-Item (312:3212) × N
      └── .scroll bar (313:3367)   ← Toggled via Scroll Bar#432:0 boolean

Checkbox Label (315:4665)  ──▶ wraps .checkbox-item (315:4626) + optional text label
Radio Button Label (315:4723) ▶ wraps .radio-button-item (315:4680) + optional text label
Switch Label (315:4762)    ──▶ wraps .switch-item (315:4740) + optional text label
Text area (315:4789)       ──▶ wraps Label (312:2209) + .text-area-item (315:4886) + optional Hint Copy
```

**Key Relationship Rule:**
- **Wrapper components** (`Checkbox Label`, `Radio Button Label`, `Switch Label`, `Text area`, `Menu`) expose **content & visibility properties** (`Label`, `Hint Copy`, `Scroll Bar`), while **interactive states & selection variants** (`Status`, `Type`) live on their nested internal sub-components (`.checkbox-item`, `.radio-button-item`, `.switch-item`, `.text-area-item`, `.menu-Item`).

---

## 3. Component-by-Component Specifications

### 3.1 `Label` (`312:2209` — `COMPONENT_SET`)
- **Usage:** Place above inputs, text areas, and dropdowns; keep copy to 1–4 words. Uses `text/heading` for label copy, `icon/error` for the required `*` indicator, and `icon/action` for the optional help icon.
- **Variants (`Type`):** `Type=Default` (`312:2207`), `Type=Required` (`312:2210`), `Type=Skeleton`.
- **Properties:** `Content#315:60` (`TEXT`, `"Label"`), `Icon#374:4` (`BOOLEAN`, `true`).

### 3.2 `Field` (`312:2381` — `COMPONENT_SET`)
- **Usage:** Base single-line text input box (`36px` height). Use standalone only when no label is needed; otherwise use **`Input`**. Hover keeps `surface/default-primary` (`#FFFFFF`) fill with `border/action-hover` + `icon/action-hover` while text keeps its semantic color (`text/placeholder` for empty, `text/body` for filled; `border/error` + `text/error` + `icon/error` for Error). When clicked/selected in live UI, transitions to `Active` (`border/active` `#A5B8EF`) without an outer focus ring; outer ring (`border/focus`) is reserved for keyboard focus.
- **Variants (`Status` × `Type` — 21 total):**
  - `Status`: `Default`, `Hover`, `Focus`, `Disabled`
  - `Type`: `Default` (placeholder), **`Default-Active`** (`border/active`), `Filled` (entered text), **`Filled-Active`** (`border/active`), `Error`, `Skeleton`
  - Key IDs: `Default/Default` (`312:2380`), `Default/Default-Active` (`781:10441`), `Default/Filled` (`312:2459`), `Default/Filled-Active` (`781:10471`), `Default/Error` (`312:2588`), `Default/Skeleton` (`603:6604`).
- **Properties:** `Label#312:10` (`TEXT`, `"Text"`), `Icon Left#312:13` (`BOOLEAN`, `true`), `↪ Icon Left#312:16` (`INSTANCE_SWAP`), `Icon Right#312:19` (`BOOLEAN`, `true`), `↪ Icon Right#312:22` (`INSTANCE_SWAP`).

### 3.3 `Input` (`312:2748` — `COMPONENT_SET`)
- **Usage:** Complete form field (`Label` + `Field` + optional `Hint Copy`). Always use `Input` instead of placing `Label` and `Field` separately. Automatically wires `htmlFor`, `aria-describedby` (hint/error), and `aria-invalid` on error.
- **Variants (`Type`):** `Type=Default` (`312:2735`), `Type=Email` (`312:2749`).
- **Properties:**
  - `Label#374:7` (`BOOLEAN`, default `true`)
  - `Hint Copy#312:28` (`BOOLEAN`, default **`true`**)
  - `↪ Hint Copy#312:27` (`TEXT`, default `"Hint Copy"`)

### 3.4 `Menu` (`432:2386` — `COMPONENT_SET`) & `.menu-Item` (`312:3212` — `COMPONENT_SET`)
- **Usage:** Multi-option list for categories or groups. Composed of `.menu-Item` rows plus an optional `.scroll bar` (`313:3367`). Never use `.menu-Item` standalone.
- **`Menu` Variants (`Type` — 2 total):** `Default`, `Open` (default `"Open"`).
- **`Menu` Properties:** `Scroll Bar#432:0` (`BOOLEAN`, default `false`).
- **`.menu-Item` Variants (`Status` × `Type` — 6 total):**
  - `Status`: `Default`, `Hover`, `Disabled`
  - `Type`: `Unselected` (default), `Selected` (uses `surface/active`, `border/active`, `text/on-active`, `icon/on-active`)
- **`.menu-Item` Properties:** `Label#312:32` (`TEXT`, `"Menu"`), `Icon#312:34` (`BOOLEAN`, `true`), `↪ Icon#312:33` (`INSTANCE_SWAP`).

### 3.5 `Dropdown` (`313:3702` — `COMPONENT_SET`)
- **Usage:** Dropdown selector combining `Input` + `Menu`. **Purely flat** (`2px` border, zero drop shadow). Supports full keyboard navigation (`ArrowDown`/`ArrowUp` to open/cycle options, `Escape` to close and return focus) and ARIA (`aria-haspopup="listbox"`, `aria-expanded`, `aria-labelledby`, `aria-describedby`).
  - **Do:** Use for **5+ options** or form selection inputs.
  - **Don't:** Use for 2–4 local mode toggles (use `Button Group`) or add drop shadows to the open `Menu`.
- **Variants (`Type`):** `Type=Default` (`313:3572`, closed), `Type=Open` (`374:1728`, floating menu), `Type=Skeleton`.

### 3.6 `Checkbox Label` (`315:4665`) & `.checkbox-item` (`315:4626`)
- **Outer Properties:** `Label#315:46` (`BOOLEAN`, `true`), `↪ Content#315:47` (`TEXT`, `"Hello"`).
- **`.checkbox-item` Variants (`8`):** `Status`: `Default`, **`Hove`** *(exact Figma spelling—do not pass `"Hover"`)*, `Focus`, `Disabled`; `Type`: `Unselected`, `Selected`.

### 3.7 `Radio Button Label` (`315:4723`) & `.radio-button-item` (`315:4680`)
- **Outer Properties:** `Label#315:49` (`BOOLEAN`, `true`), `↪ Content#315:48` (`TEXT`, `"Hello"`).
- **`.radio-button-item` Variants (`8`):** `Status`: `Default`, `Hover`, `Focus`, `Disabled`; `Type`: `Unselected`, `Selected`.

### 3.8 `Switch Label` (`315:4762`) & `.switch-item` (`315:4740`)
- **Outer Properties:** `Label#315:51` (`BOOLEAN`, `true`), `↪ Content#315:50` (`TEXT`, `"Hello"`).
- **`.switch-item` Variants (`8`):** `Status`: `Default`, `Hover`, `Focus`, `Disabled`; `Type`: `Unselected` (thumb `text/disabled`, focus thumb `surface/action`), `Selected` (thumb `icon/on-action`, hover thumb `icon/on-action-hover`), `Skeleton`.

### 3.9 `Text area` (`315:4789`) & `.text-area-item` (`315:4886`)
- **Outer Properties:** `Hint Copy#315:52` (`BOOLEAN`, `true`), `↪ Content#315:53` (`TEXT`, `"Hint Copy"`).
- **`.text-area-item` Variants (`9`):** `Status`: `Default`, `Hover` *(uses `surface/default-primary` `#FFFFFF` fill, `border/action-hover`, `text/body`)*, `Focus`, `Disabled`; `Type`: `Default`, `Filled`, `Skeleton`.

---

## 4. Quick Decision Guide for AI Agents

- **Single-line text with label?** → **`Input`** (`Hint Copy#312:28` defaults `true`—set `false` if not needed).
- **Single-line text without label (inline search)?** → **`Field`**.
- **Long multi-line text?** → **`Text area`**.
- **Pick 1 from a floating list?** → **`Dropdown`** (`Type=Default` closed, `Type=Open` floating).
- **Standalone category/option list?** → **`Menu`** (`432:2386`, `Type=Default | Open`).
- **Pick multiple options?** → **`Checkbox Label`** (note `.checkbox-item` uses `Status=Hove`).
- **Pick 1 mutually exclusive option?** → **`Radio Button Label`**.
- **Instant on/off setting?** → **`Switch Label`**.
- **Form validation?** → Validate on **blur + submit**, show inline errors via `Field`/`Input` error state, and keep Submit enabled unless actively submitting.
