---
trigger: always_on
description: SubX Player Cinema-First Dark Design System, typography, component architecture, and site-wide parity rules.
---

# SubX Player — Cinema-First Design System

Every page, component, and stylesheet edit in this repository MUST follow these visual, accessibility, and performance specifications.

## 1. Color Tokens (Cinema-First Dark Default)

Define and use these CSS custom properties in `/styles.css`:

```css
:root {
  /* Core Surfaces (Cinema-First Dark Default) */
  --bg-canvas: #0B0F17;               /* Deep slate theater backdrop */
  --bg-surface-1: #111827;            /* Cards, tabs, comparison columns */
  --bg-surface-2: #1A2333;            /* Elevated hover states, active pills, spec headers */
  --bg-glass: rgba(17, 24, 39, 0.72); /* Sticky header & subtitle overlay backdrop */

  /* Typography */
  --text-primary: #F8FAFC;            /* Crisp off-white headlines & body (WCAG AAA on #0B0F17) */
  --text-secondary: #94A3B8;          /* Subheadlines, captions, metadata (WCAG AA) */
  --text-muted: #64748B;              /* Fine print, disabled states */

  /* Dual-Subtitle Semantic Accents */
  --accent-target: #38BDF8;           /* Electric Cyan — Target language line, interactive focus, AI badges */
  --accent-target-glow: rgba(56, 189, 248, 0.16);
  --accent-native: #FBBF24;           /* Warm Amber — Translated/native subtitle line, SubX+ highlight, study cues */
  --accent-native-glow: rgba(251, 191, 36, 0.14);

  /* Utility & Trust Semantics */
  --border-subtle: rgba(148, 163, 184, 0.14);
  --border-active: rgba(56, 189, 248, 0.45);
  --trust-privacy: #34D399;           /* Emerald — "100% Ad-Free · On-Device AI · Zero Cloud Uploads" badges */
  --platform-ios: #E2E8F0;            /* Neutral silver pill for iOS/iPadOS parity */
  --platform-android: #A3E635;        /* Subtle lime pill for Android-specific direct Anki export */
}
```

## 2. Typography & Multilingual Subtitles

- **Display & UI Sans:** `Plus Jakarta Sans` or `Inter` (`font-display: swap`, self-hosted WOFF2 in `/assets/fonts/` with `<link rel="preload">` or optimized Google Fonts `display=swap`).
  - `H1`: `clamp(2.25rem, 5vw, 3.75rem)`, weight `800`, line-height `1.08`, letter-spacing `-0.03em`.
  - `H2`: `clamp(1.75rem, 3.2vw, 2.5rem)`, weight `700`, line-height `1.18`, letter-spacing `-0.02em`.
  - `Body`: `1.0625rem` (17px) desktop / `1rem` mobile, line-height `1.65`, max measure `65ch`.
- **Technical Spec Monospace:** `JetBrains Mono` (`0.875rem`) for codecs, AI model tags, and OS versions.
- **In-Page Subtitle Demos:** Use CJK-safe font stacks (`Noto Sans`, system fallbacks). Target language line renders in `--text-primary` / `--accent-target` (`#38BDF8`); translated line renders directly beneath in `--accent-native` (`#FBBF24`).

## 3. Layout, Spacing & Component Rules

- **Grid & Rhythm:** Max container `1200px`, section vertical padding `96px–128px` desktop / `64px` mobile, `24px` gutter, `16px` card radius (`24px` hero/device frames).
- **Zero Feature Repetition:** Every homepage section has one distinct job:
  1. Sticky Glass Header (dark-mode-safe logo/wordmark, concise links to real routes, Download CTA).
  2. Hero + Trust Strip + Desktop QR Handoff (side-by-side App Store & Google Play badges, compact desktop QR trigger for desktop visitors, emerald trust strip: `100% Ad-Free · On-Device AI · Zero Cloud Uploads · No Account Required`).
  3. Lite YouTube Video Facade (click-to-load poster replacing eager iframe; zero fallback text; preserves `VideoObject` JSON-LD).
  4. 4-Step Visual Flywheel (`01 Understand` → `02 Generate` → `03 Practice` → `04 Remember`), strictly capped at 1 outcome headline + 2 sentences + 1 UI visual per step, featuring an interactive 3-state subtitle practice unit demo.
  5. 3-Tab Accessible ARIA Feature Switcher (`Everyday Media Player` | `Offline AI & Subtitle Engine` | `Active Study & Mining`) with all 3 tab panels present in static HTML DOM and subtle iOS/Android parity pills.
  6. Free Forever vs. SubX+ 2-Column Comparison Table (`100% Ad-Free` in Free Forever, never in SubX+).
  7. Infuse-style 5-Row Technical Specifications Matrix + Accordion FAQ (backed 1:1 by `FAQPage` JSON-LD).
- **Site-Wide Dark Theme Parity:** `/privacy/index.html`, `/terms/index.html`, `/404.html`, and all new subpages MUST share the `#0B0F17` dark theme and `<meta name="theme-color" content="#0B0F17">`.

## 4. Performance & Accessibility Guardrails

- Target **Mobile LCP < 2.5s**, **CLS < 0.1**, **Accessibility >= 95**, **SEO = 100**.
- Explicit `width` and `height` attributes on every `<img>` and `<picture>` asset; serve AVIF/WebP under `/assets/images/`.
- Honor `@media (prefers-reduced-motion: reduce)` for all transitions/animations.
- Zero horizontal overflow at `390×844` mobile and `1440×900` desktop viewports.
