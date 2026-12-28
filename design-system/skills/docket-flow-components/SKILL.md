---
name: docket-flow-components
description: >-
  Complete reference and usage guide exclusively for the Flow Components group
  in the Docket_Proto Figma design system (Signup-Login, Onboarding, Add Product,
  Write Review, Add Variant, Report Product, Report Review, and Reply — including
  fixed DialogShell dimensions, inner dot-prefixed step item sets, and inline
  Info Card usage).
---

# docket-flow-components (`Docket_Proto` — Flow Dialogs & Inner Step Sets)

> **Scope Boundary:** This skill covers **exclusively** the 8 multi-step modal flows inside the **`→ FLOWS`** group of `Docket_Proto` (`fileKey: 6df8vFHs9fIKwtwpfhfjIG`) and their code implementations in `design-system/components/custom/`. For non-modal domain components (`Compare Float`, `Metrics`, `Product Card`, `Review Card`, `Profile-bar`, `Filters`), load `docket-custom-components`.

---

## 1. Core Flow Architecture Rules

1. **Fixed Dialog Dimensions (Never Jump Size):** Every flow dialog uses a fixed outer `DialogShell` width and height that **never changes between steps**. Only the nested inner `.item` variant swaps inside the shell.
2. **Outer Shell vs. Inner `.item` Split & Accessibility:**
   - **Outer Shell (`Public`):** `surface/default-primary` (`#FFFFFF` Light / `#191919` Dark), `2px` (`Border Width/Md`) `OUTSIDE` stroke (`border/default`), `8px` (`Border Radius/Xl`) inner corner radius, **`20px` (`Spacing/xl`) outer padding on all 4 sides**, `0` drop shadow, top-right `36×36` close `Icon Button` at `16px–20px` inset.
   - **Modal Accessibility (`DialogShell.tsx`):** Automatically wires `role="dialog"`, `aria-modal="true"`, `aria-labelledby` (to the first heading), traps keyboard focus (`Tab` / `Shift+Tab`), closes on `Escape`, and restores focus to the trigger element on unmount.
   - **Inner `.item` Set (`Internal`, dot-prefixed `.`):** Bare `0px`-padding step variants using `SPACE_BETWEEN` between the top `Content` stack (`44px` gap on Onboarding / Write Review / Add Variant / Report Product / Report Review / Reply; `60px` gap on Add Product) and bottom `Actions` row (`12px` gap, right-aligned). **Never** place `.item` sets standalone on a page without their outer dialog shell.
3. **Inline Feedback via `Info Card` (`Type=Info`):** Use `Info Card` (`573:4795`, `Type=Info`) inside flow steps for duplicate detection (`Tone=Info`), preview summaries (`Tone=Default`), submission confirmations (`Tone=Success`), and moderation notices (`Tone=Warning`). Never build ad-hoc callout boxes.
4. **Unified Metric & Category Rules:**
   - All durability metrics use positive polarity (`Monetary Repair Value`, `Fix Speed`, `Repair Safety`, `Repair Simplicity` — higher = better).
   - Category dropdowns expose the standard 9 categories: `All`, `Laptops`, `Audio`, `Smartphones`, `Monitors`, `Kitchen`, `Home`, `Wearables`, `Tools & Gear`.

---

## 2. Available Flow Components & Fixed Dimensions

| Flow Component (Public) | Figma ID | Fixed Dialog Size | Inner `.item` Set (Internal) | Primary Trigger |
|---|---|---|---|---|
| **`Signup-Login`** | `622:10644` (`Type=Default` `623:10645`) | **`360 × 572`** | `.signup-login-item` (`664:8154`, `320px`) | Navbar Sign Up / Log In, or any Guest gated action (`Write a Review`, `Add Product`, `Add Variant`, `Report`, `Reply`). |
| **`Onboarding`** | `675:14334` | **`420 × 510`** | `.onboarding-item` (`675:14309`, `380×470`) | Post-signup calibration or Profile tier quiz. |
| **`Add product`** | `701:8195` | **`520 × 640`** | `.add-product items` (`701:8128`, `480×600`) | Search empty/not-found state or Navbar `+ Add Product`. |
| **`Write Review`** *(Figma: `Review`)* | `706:11534` | **`520 × 760`** | `.review-items` (`704:1961`, `480×720`) | Product Page → `Write a Review` (next to Verified Owner Reviews). |
| **`Add Variant`** | `712:14020` | **`520 × 660`** | `.add-variant-items` (`710:1733`, `480×620`) | Product Page → `+ Add Variant` next to variant selector. |
| **`Report Product`** | `712:14018` | **`440 × 672`** | `.report-product-items` (`710:1881`, `400×632`) | Product Page → `Report` in Specs section. |
| **`Report Review`** | `712:13977` | **`440 × 480`** | `.report-review-items` (`710:1977`, `400×440`) | Review Card → `Report` action. |
| **`Reply`** | `710:2039` | **`520 × 456`** | `.reply-items` (`480×416`) | Review Card → `Reply` Transparent button. |

---

## 3. Flow-by-Flow Step Specifications

### 3.1 `Signup-Login` (`622:10644`, `360×572`) & `.signup-login-item` (`664:8154`)
- **Code:** `design-system/components/custom/SignupLogin.tsx` (`flow="signup"`).
- **Spacing:** `20px` outer shell padding; inner `.signup-login-item` (`320px`) uses **`40px`** vertical gap on `SignUp` & `LogIn` (placeholder-only `36px` inputs, no separate labels above) and `51px` top spacer + `SPACE_BETWEEN` bottom-anchored actions (`10px` gap) on `Verify-Number`, `Verify-Email`, `Password`, `Username` (`40px` body gap) and `Success` (`60px` body gap, `Home` + `Continue to Onboarding`).
- **Steps (`7`):** `Type=SignUp` (`664:8148`), `Type=LogIn` (`664:8153`), `Type=Verify-Number` (`664:8149`), `Type=Verify-Email` (`664:8151`), `Type=Password` (`664:8147`), `Type=Username` (`664:8150`), `Type=Success` (`664:8152`).
- **Deprecated (do not use):** Legacy `520×900` full-page Onboarding auth variants (`622:10642`, `622:10643`, `623:11326`).

### 3.2 `Onboarding` (`675:14334`, `420×510`) & `.onboarding-item` (`675:14309`)
- **Code:** `design-system/components/custom/Onboarding.tsx` (`flow="onboarding"`).
- **Steps (`7`, uniform `380×470`, `60px` outer gap, `44px` content gap, `12px` header/actions gap):** `Type=01 · Q1 — First Instinct` (`675:14302`), `Type=02A · Q2A — Quick DIY` (`675:14305`), `Type=02B · Q2B — Tools Owned` (`675:14303`), `Type=03B · Q3B — Past Repairs` (`675:14304`), `Type=Result-1` (`675:14308`), `Type=Result-2` (`675:14307`), `Type=Result-3` (`675:14306`).
- **Tier Order & Actions:** **Tier 1 = Pro / Technical DIYer** (soldering/mechanical/sealed repairs), **Tier 2 = Everyday DIYer** (basic/precision tools, simple part swaps), **Tier 3 = Casual / Shop-first** (warranty/shop/replacement). Result step uses `Info Card` (`Type=Info`, `Tone=Info`, `Pill#819:9`) and strictly two actions: `Retake Quiz` (`Outline`) + `Apply Tier` / `Save Tier & Continue` (`Fill`) — no `Create Account` button on the result step.

### 3.3 `Add product` (`701:8195`, `520×640`) & `.add-product items` (`701:8128`)
- **Code:** `design-system/components/custom/AddProduct.tsx` (`flow="add-product"`).
- **Steps (`3`, `480×600`):** `Type=Specs` (`701:8125` — Row 1: `Brand` + `Release year`, Row 2: `Variant` + `Launch price (MSRP)`, Row 3: single-line `Key claimed specs` `Input`), `Type=Preview` (`701:8126`), `Type=Success` (`701:8127`).
- **Info Card usage:** Duplicate product alert (`Tone=Info`), listing preview card (`Tone=Default`), and created confirmation (`Tone=Success`).

### 3.4 `Write Review` (`706:11534`, `520×760`) & `.review-items` (`704:1961`)
- **Code:** `design-system/components/custom/ReviewFlow.tsx` (`flow="review"`).
- **Steps (`7`, `480×720`):**
  1. `Type=Variant` (`704:1669`) — Select exact SKU owned, ownership duration, workload, optional **Issue Faced**, **Repair Difficulty** (`No repairs yet` / `Easy DIY` / `Pro Shop` / `Glued / Unfixable`), and **Repair Cost**. Also supports pre-filled **Update Review** editing from Profile.
  2. `Type=Metrics` (`704:1723`) — Rate the 4 canonical positive-polarity research metrics (`Monetary Repair Value`, `Fix Speed`, `Repair Safety`, `Repair Simplicity` — where `10` = best/easiest and `1` = worst/hardest) using `.metric-item` + `− / +` `Button Group` steppers (minus left, plus right).
  3. `Type=Claimed vs Reality` (`704:1796`) — 1-click `Button Group` with exact option order: **`Worse` | `Matches` | `Better`** (`Matches` in the middle) + optional context `Field`.
  4. `Type=Written Review` (`704:1855`) — Top Pro, Top Con, and detailed `TextArea`.
  5. `Type=Photos` (`704:1878`) — Optional owner photo uploads (`Thumbnail` `status="upload"`).
  6. `Type=Preview` (`704:1909`) — Uses `Info Card` (`Tone=Default`) for summary preview.
  7. `Type=Submit` (`704:1938`) — Uses `Info Card` (`Tone=Success`) for published confirmation.

### 3.5 `Add Variant` (`712:14020`, `520×660`) & `.add-variant-items` (`710:1733`)
- **Code:** `design-system/components/custom/AddVariant.tsx` (`flow="add-variant"`).
- **Steps (`4`, `480×620`):** `Type=Define SKU` (`Info Card` `Tone=Default`, no pill), `Type=Variant Specs`, `Type=Preview` (`Info Card` `Tone=Default`, price pill), `Type=Success` (`Info Card` `Tone=Success`, `"Published"` pill).

### 3.6 `Report Product` (`710:1881`, `440×672`)
- **Code:** `design-system/components/custom/ReportProduct.tsx` (`flow="report-product"`).
- **Steps (`3`, `400×632`):** `Type=Select Issue`, `Type=Evidence`, `Type=Submitted` (uses `Info Card` `Tone=Warning` + `"Under Review"` pill).

### 3.7 `Report Review` (`712:13977`, `440×480`) & `.report-review-items` (`710:1977`)
- **Code:** `design-system/components/custom/ReportReview.tsx` (`flow="report-review"`).
- **Steps (`3`, `400×440`):** `Type=Reason` (uses `Info Card` `Tone=Default` for quoted review snippet), `Type=Context`, `Type=Submitted` (uses `Info Card` `Tone=Warning` + `"Under Review"` pill).

### 3.8 `Reply` (`710:2039`, `520×456`)
- **Code:** `design-system/components/custom/Reply.tsx` (`flow="reply"`).
- **Steps (`2`, `480×416`):** `Type=Compose` (uses `Info Card` `Tone=Default` to quote the parent review), `Type=Posted`.

---

## 4. Quick Decision Guide for AI Agents

- **Guest clicks any write/report/reply CTA?** → Launch **`Signup-Login`** (`360×572`) first, then continue the intended flow.
- **Need to collect a multi-step firsthand owner review?** → Use **`Write Review`** (`520×760`), keeping `− / +` stepper order on Metrics and `Worse | Matches | Better` on Claimed vs. Reality.
- **Need to show status, duplicate warning, or preview inside any flow step?** → Use **`Info Card`** (`Type=Info`) in the appropriate semantic tone (`Default | Info | Success | Warning | Error`).
- **Need to change dialog steps?** → Swap the inner `.item` variant **only**; never resize the outer `DialogShell`.
