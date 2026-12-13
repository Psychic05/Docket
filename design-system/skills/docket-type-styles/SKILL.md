---
name: docket-type-styles
description: >-
  Complete reference and usage guide exclusively for the Figma text styles
  defined in the Docket_Proto design system (H1–H6, body-lg, body-md,
  body-md-underlined, body-sm, and caption). Teaches AI agents which type styles
  exist, their exact font family, weight, size, line height, letter spacing,
  paragraph spacing, responsive Desktop/Mobile values, and naming hierarchy.
---

# docket-type-styles (`Docket_Proto` — Type Styles Only)

> **Scope Boundary:** This skill documents **exclusively** the **`11` local text styles** defined in `Docket_Proto` (`fileKey: 6df8vFHs9fIKwtwpfhfjIG`). **Do not invent, infer, or add type styles that are not listed below** (e.g. there are no Display, Overline, Monospace, Italic, or Bold Body text styles).

---

## 1. Organization & Naming Conventions

All `11` text styles live at the **top level** (flat names—no `/` folder prefixes) and fall into **3 clear tiers**:

1. **Headings (`H1`–`H6`):** Uppercase `H` + level number (`1` through `6`). All use **`Saira`** (`Alias` → `Font Family/Heading`), `textCase: ORIGINAL`, `textDecoration: NONE`.
   - **`H1`–`H4`:** Weight **`Medium` (500)**
   - **`H5`–`H6`:** Weight **`Regular` (400)**
2. **Body (`body-lg`, `body-md`, `body-md-underlined`, `body-sm`):** Lowercase `body-` + T-shirt size (`lg`, `md`, `sm`), plus one underlined modifier (`body-md-underlined`). All use **`Inter`** (`Alias` → `Font Family/Body`), weight **`Regular` (400)**, `textCase: ORIGINAL`.
3. **Caption (`caption`):** Single lowercase style using **`Inter`** (`Alias` → `Font Family/Body`), weight **`Light` (300)**, `textCase: ORIGINAL`, `textDecoration: NONE`.

```text
Headings (Saira · Alias/Font Family/Heading)
 ├── H1  (Medium 500)  ──▶ 76/92px (Desktop) | 56/68px (Mobile)
 ├── H2  (Medium 500)  ──▶ 60/72px (Desktop) | 44/52px (Mobile)
 ├── H3  (Medium 500)  ──▶ 48/56px (Desktop) | 36/44px (Mobile)
 ├── H4  (Medium 500)  ──▶ 40/48px (Desktop) | 28/32px (Mobile)
 ├── H5  (Regular 400) ──▶ 32/40px (Desktop) | 24/28px (Mobile)
 └── H6  (Regular 400) ──▶ 24/28px (Desktop) | 20/24px (Mobile)

Body (Inter · Regular 400 · Alias/Font Family/Body)
 ├── body-lg             ──▶ 20/24px (Desktop) | 16/20px (Mobile)
 ├── body-md             ──▶ 16/20px (Desktop) | 12/16px (Mobile)
 ├── body-md-underlined  ──▶ 16/20px (Desktop) | 12/16px (Mobile) · Underline
 └── body-sm             ──▶ 12/16px (Desktop) | 12/16px (Mobile)

Caption (Inter · Light 300 · Alias/Font Family/Body)
 └── caption             ──▶ 12/16px (Desktop) | 12/16px (Mobile)
```

---

## 2. Complete Type Style Reference (`11` Styles)

Every text style is **responsive**: its `fontSize`, `lineHeight`, `paragraphSpacing`, and `letterSpacing` are bound to variables in the `Responsive` collection (`Desktop` and `Mobile` modes), and its `fontFamily` is bound to `Alias` (`Font Family/Heading` = `"Saira"` or `Font Family/Body` = `"Inter"`).

### 2.1 Headings (`6` styles — `Saira`)

| Style Name | Figma Style ID | Font Family | Weight (`fontStyle`) | Size (Desktop / Mobile) | Line Height (Desktop / Mobile) | Letter Spacing | Paragraph Spacing (Desktop / Mobile) | Decoration |
|---|---|---|---|---|---|---|---|---|
| **`H1`** | `S:811ab0bc55a39d45933c1933935ba80b426927eb,` | `Saira` *(Heading)* | `Medium` (500) | `76px` / `56px` | `92px` / `68px` | `0px` | `24px` / `20px` | None |
| **`H2`** | `S:5607afc0f3693a96b22ce5193928026224881784,` | `Saira` *(Heading)* | `Medium` (500) | `60px` / `44px` | `72px` / `52px` | `0px` | `20px` / `16px` | None |
| **`H3`** | `S:dff29a764857cddaf76e036f69edc283405f8146,` | `Saira` *(Heading)* | `Medium` (500) | `48px` / `36px` | `56px` / `44px` | `0px` | `16px` / `12px` | None |
| **`H4`** | `S:bb30ee60da374e8bfb6df453c763ea2664e2853e,` | `Saira` *(Heading)* | `Medium` (500) | `40px` / `28px` | `48px` / `32px` | `0px` | `12px` / `8px` | None |
| **`H5`** | `S:7ca4dc77df7b44b7a6782c2cb347a6958df65887,` | `Saira` *(Heading)* | `Regular` (400) | `32px` / `24px` | `40px` / `28px` | `0px` | `12px` / `8px` | None |
| **`H6`** | `S:343c8138dc622bc28f5f5fe8e5441f4e9ab25318,` | `Saira` *(Heading)* | `Regular` (400) | `24px` / `20px` | `28px` / `24px` | `0px` | `8px` / `8px` | None |

### 2.2 Body & Caption (`5` styles — `Inter`)

| Style Name | Figma Style ID | Font Family | Weight (`fontStyle`) | Size (Desktop / Mobile) | Line Height (Desktop / Mobile) | Letter Spacing | Paragraph Spacing (Desktop / Mobile) | Decoration |
|---|---|---|---|---|---|---|---|---|
| **`body-lg`** | `S:6790f50aad12ca39a5323c017de70f990e1aabdb,` | `Inter` *(Body)* | `Regular` (400) | `20px` / `16px` | `24px` / `20px` | `0px` | `12px` / `8px` | None |
| **`body-md`** | `S:2b6807c2a78f3cc628c747e43d36b474ca9f1369,` | `Inter` *(Body)* | `Regular` (400) | `16px` / `12px` | `20px` / `16px` | `0px` | `8px` / `8px` | None |
| **`body-md-underlined`** | `S:1383e7797423657d8508e4ca7ecb55dd7b0b8ad3,` | `Inter` *(Body)* | `Regular` (400) | `16px` / `12px` | `20px` / `16px` | `0px` | `8px` / `8px` | **Underline** |
| **`body-sm`** | `S:d35d348c2be71eb510f77698669aa4250f2ca2db,` | `Inter` *(Body)* | `Regular` (400) | `12px` / `12px` | `16px` / `16px` | `0px` | `8px` / `8px` | None |
| **`caption`** | `S:8f4e98ce572e883024999362132a176fe2c12d62,` | `Inter` *(Body)* | `Light` (300) | `12px` / `12px` | `16px` / `16px` | `0px` | `8px` / `8px` | None |

---

## 3. Variable Bindings Behind Each Type Style

Every text style follows a 1-to-1 binding pattern so switching a frame's `Responsive` collection mode between `Desktop` and `Mobile` automatically updates all typography:

- **`H1`–`H6`:**
  - `fontFamily` → `Alias` → `Font Family/Heading` (`"Saira"`)
  - `fontSize` → `Responsive` → `<H1..H6>/font-size`
  - `lineHeight` → `Responsive` → `<H1..H6>/line-height`
  - `paragraphSpacing` → `Responsive` → `<H1..H6>/paragraph-spacing`
  - `letterSpacing` → `Responsive` → `<H1..H6>/letter-spacing`
- **`body-lg`, `body-md`, `body-sm`, `caption`:**
  - `fontFamily` → `Alias` → `Font Family/Body` (`"Inter"`)
  - `fontSize` → `Responsive` → `<name>/font-size`
  - `lineHeight` → `Responsive` → `<name>/line-height`
  - `paragraphSpacing` → `Responsive` → `<name>/paragraph-spacing`
  - `letterSpacing` → `Responsive` → `<name>/letter-spacing`
- **`body-md-underlined`:**
  - Identical variable bindings to `body-md` (`Font Family/Body`, `body-md/font-size`, `body-md/line-height`, `body-md/paragraph-spacing`, `body-md/letter-spacing`), with `textDecoration = "UNDERLINE"`.

---

## 4. Application Rules for AI Agents

1. **Apply the Figma Text Style ID directly** (`node.textStyleId = style.id`) rather than manually setting raw `fontSize` / `lineHeight` values, so responsive mode switching (`Desktop` ↔ `Mobile`) stays intact.
2. **Exact Figma font style strings to load before writing:**
   - `{ family: "Saira", style: "Medium" }` for `H1`–`H4`
   - `{ family: "Saira", style: "Regular" }` for `H5`–`H6`
   - `{ family: "Inter", style: "Regular" }` for `body-lg`, `body-md`, `body-md-underlined`, `body-sm`
   - `{ family: "Inter", style: "Light" }` for `caption`
3. **`body-sm` vs. `caption`:** Both resolve to `12px` / `16px`, but `body-sm` uses `Inter Regular` for compact body copy while `caption` uses `Inter Light` for metadata, helper text, and captions.
4. **Underlined inline links / text:** Use `body-md-underlined` rather than manually adding underline decoration to `body-md`.
5. **Do not invent styles:** Stick strictly to these `11` text styles.
