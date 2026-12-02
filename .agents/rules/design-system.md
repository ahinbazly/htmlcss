# SubX Player — Cinema-First Design System (v2)

Every page, component, and stylesheet edit in this repository MUST follow these visual, accessibility, and performance specifications.

## 1. Color Tokens (App-Aligned Cinema-First Dark Default)

Define and use these CSS custom properties in `/styles.css`:

```css
:root {
  /* Core Surfaces (Layered Cinema Depth) */
  --bg-canvas: #0B0F17;                /* Deep slate theater backdrop */
  --bg-surface-1: #101725;             /* Cards, panels, comparison columns */
  --bg-surface-2: #172134;             /* Elevated hover states, active pills, spec headers */
  --bg-glass: rgba(11, 15, 23, 0.78);  /* Sticky header glass */
  --bg-glass-scrolled: rgba(11, 15, 23, 0.90);

  /* Typography (All WCAG AA/AAA Verified) */
  --text-primary: #F8FAFC;             /* 18.33:1 on canvas — Headlines & emphasis */
  --text-secondary: #B4C2D6;           /* 10.62:1 on canvas — Body & leads */
  --text-muted: #8294AD;               /*  6.20:1 on canvas / 5.73:1 on surface-1 — Timestamps & captions */

  /* App-Native Interactive Accent (Flutter PlayerAccentPresets.subxBlue) */
  --accent-blue: #4BA3FF;              /* Links, focus, primary CTA fill */
  --accent-blue-hover: #73B8FF;
  --accent-blue-ink: #07182C;          /* 6.79:1 on #4BA3FF — Primary CTA label */
  --accent-blue-glow: rgba(75, 163, 255, 0.16);

  /* Semantic Subtitle & Star Accent (App Amber — Never Used for SubX+) */
  --accent-amber: #E8A23A;             /* 8.82:1 on canvas — Native subtitle line & review stars */
  --accent-amber-glow: rgba(232, 162, 58, 0.14);

  /* SubX+ Premium Ocean Surfaces (AA-Safe White Text + Atmospheric Glow) */
  --plus-gradient: linear-gradient(135deg, #0077B6 0%, #005A8D 100%);
  --plus-accent: #0094E0;              /* Borders, top-edge sheen, radial card wash */
  --plus-text-light: #7CC4FF;          /* High-contrast SubX+ text on dark cells */
  --plus-glow: rgba(0, 148, 224, 0.18);

  /* Utility & Trust Semantics */
  --border-subtle: rgba(148, 163, 184, 0.13);
  --border-strong: rgba(148, 163, 184, 0.24);
  --border-active: rgba(75, 163, 255, 0.48);
  --specular-top: inset 0 1px 0 rgba(255, 255, 255, 0.08);
  --trust-privacy: #34D399;            /* Emerald — Privacy & 100% Ad-Free guarantees */
  --platform-ios: #E2E8F0;             /* Neutral silver pill for iOS/iPadOS */
  --platform-android: #A3E635;         /* Subtle lime pill for Android-specific features */
}
```

## 2. Typography & Multilingual Subtitles

- **Display & UI Sans:** `Plus Jakarta Sans` (`display=swap`), with `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs.
  - `H1`: `clamp(2.35rem, 5.2vw, 3.95rem)`, weight `800`, line-height `1.05`, letter-spacing `-0.035em`.
  - `H2`: `clamp(1.8rem, 3.4vw, 2.75rem)`, weight `700`, line-height `1.14`, letter-spacing `-0.025em`.
  - `Body`: `1.0625rem` desktop / `1rem` mobile, line-height `1.65`, max measure `60ch`.
- **Technical Spec Monospace:** `JetBrains Mono` (`0.8125rem–0.875rem`) for codecs, AI model tags, timestamps (`tabular-nums`), and OS versions.
- **In-Page Subtitle Demos:** Use `system-ui` CJK-safe stacks (do not reference unloaded font names like `Noto Sans`). Target language renders in `--text-primary` / `--accent-blue`; translated line renders directly beneath in `--accent-amber` (`#E8A23A`).

## 3. Layout, Spacing & Component Rules

- **Grid & Rhythm:** Max container `1200px`, section vertical padding `104px–128px` desktop / `64px–72px` mobile, `16px` card radius, `20px–24px` hero/viewport frames. Official store badges have no extra border, padding, or box wrapper.
- **Editorial Single-Story Homepage Arc:**
  1. Sticky Glass Header (Product, Pricing, Guides + single `#4BA3FF` Download CTA; `aria-current="page"`, Escape + focus-trapped mobile drawer).
  2. Hero (short promise + quotable 2-sentence definition + official store badges + desktop QR popover + verified platform-labeled ratings link + 4-item quiet trust strip + full-bleed Cinema Viewport hero frame without contradicting captions).
  3. 4 Visual Beats (`01 Watch` → `02 Understand` → `03 Practice` with interactive 3-state Tokyo-train Practice Stage → `04 Remember`), each strictly 1 visual + outcome headline + 3 bullets + contextual link.
  4. Cinema Curtain Lite YouTube Demo (click-to-load poster replacing eager iframe; preserves `VideoObject` JSON-LD).
  5. Compact 6-Tile Daily Craft Bento Strip (monoline icons + 1-line power features incl. 10-band EQ, Reading Mode, Bilingual Audio, Android PiP, Subtitle Export, Controls).
  6. Verified Store Reviews Grid (3 cards `< 900px`, 6 cards `>= 900px`, verbatim store quotes only, no carousel).
  7. Two-Card Offer (`Free Forever` vs. `SubX+` one-time lifetime) + `<details>` "Compare every feature" full matrix.
  8. Infuse-style 5-Row Technical Specifications Matrix + Concise Accordion FAQ (backed 1:1 by `FAQPage` JSON-LD) + Closing Band + Unified Footer (single legal row).
- **Site-Wide Dark Theme Parity:** `/privacy/index.html`, `/terms/index.html`, `/404.html`, and all marketing subpages MUST share `/styles.css`, `/assets/site.js`, and `<meta name="theme-color" content="#0B0F17">`.

## 4. Performance, Motion & Accessibility Guardrails

- Target **Mobile LCP < 2.0s**, **CLS = 0**, **Accessibility = 100**, **SEO = 100**.
- Explicit `width` and `height` attributes on every `<img>`; serve AVIF/WebP under `/assets/images/`.
- Progressive-enhancement scroll reveal only when `prefers-reduced-motion: no-preference` (CSS defaults visible; hero never animates); honor `@media (prefers-reduced-motion: reduce)`.
- Zero horizontal overflow at `390×844` mobile and `1440×900` desktop viewports.
