---
trigger: always_on
description: SubX Player static GitHub Pages tech stack, SEO/GEO standards, product fact accuracy, and protected paths.
---

# SubX Player — Repo, SEO & GEO Standards

## 1. Repository & Hosting Ground Truth

- **Stack:** Pure **static HTML5 + CSS3 + vanilla JavaScript** deployed on **GitHub Pages** from `main` branch root (`/`) with `CNAME` (`www.subx.app`) and `.nojekyll`.
- **No Framework Bloat:** Do NOT introduce React, Next.js, Astro, Vite, Tailwind, TypeScript, or a `public/` folder. All live files live at the repository root (`/index.html`, `/styles.css`, `/robots.txt`, `/llms.txt`, `/sitemap.xml`, `/assets/...`).
- **Clean URLs:** Every subpage MUST be a directory containing `index.html` (e.g., `/features/dual-subtitle-player/index.html` → `https://www.subx.app/features/dual-subtitle-player/`).
- **Protected Paths (NEVER MODIFY OR DELETE):**
  - `/catalog/` and `/subs/` serve live app data/assets on the same domain. Never alter, move, or include them in `sitemap.xml`.
  - `aso/` and `reference/` are local-only (gitignored); keep working audits, copy specs, raw assets, and trackers inside `reference/`.

## 2. Technical SEO & GEO Mandatory Standards

- **Static HTML First:** All core copy, feature switcher tab panels, comparison tables, specs matrices, and FAQ answers MUST exist in initial static HTML—never dynamically injected via client-side JS.
- **Answer-First Definition Block:** Every page (`/` and every subpage) MUST include a concise, self-contained, LLM-quotable definition of SubX Player (or the page's topic) within the **first 100 words**.
- **Canonical URLs:** Every HTML page MUST include a self-referencing `<link rel="canonical" href="https://www.subx.app/...">` using `https://www.subx.app/` with trailing slash for directory routes.
- **Structured Data (JSON-LD):**
  - Homepage: `WebSite`, `Organization`, `SoftwareApplication`, `BreadcrumbList`, `VideoObject`, and `FAQPage` (matching visible FAQs 1:1). Only add `aggregateRating` once live store rating & review count are verified.
  - Subpages: `BreadcrumbList` + `FAQPage` (plus `Article` on `/guides/...` pages; do not rely on deprecated `HowTo` rich results).
  - Validate all JSON-LD blocks for valid JSON syntax before committing.
- **Zero Format-List Repetition:** Keep raw codec/format lists exclusively in the **Technical Specifications Matrix**—do not repeat codec lists in narrative paragraphs.
- **AI Crawler & Discovery Sync:** Keep `/robots.txt` explicitly allowing `GPTBot`, `ClaudeBot`, `PerplexityBot`, and `Google-Extended`; keep `/llms.txt` synced with live routes and verified facts; keep `/sitemap.xml` limited to live HTML routes (no `/llms.txt`, `/catalog/`, or `/subs/`).

## 3. Product Fact Accuracy & Core Positioning Anchor (Verified via `reference/new_facts.md`)

- **Core Positioning Anchor (Two-Layer Identity):** SubX Player is built specifically for **language learners and foreign-media viewers** (not generic media viewers).
  - **Layer 1 (Zero-Compromise Foundation):** Full-featured, 100% ad-free, all-format mobile playback (`libmpv`, local folder library, network streams, casting, gestures, 10-band EQ, deep customization).
  - **Layer 2 (Core Differentiator):** An intelligent subtitle layer (stacked dual subtitles, private on-device AI transcription, offline translation) with **native language-learning tools** (seek-by-subtitle, A–B repeat, auto-pause shadowing, Reading Mode, SubX Clips, Anki sentence mining) built directly on top.
  - **NEVER call language-learning tools "optional"** or frame them as a bolt-on add-on—they are the app's native core differentiator.
  - Keep the homepage clean for iOS users and app-store guidelines (do NOT name "MX Player" in the homepage H1 or `<title>`). On `/compare/mx-player-alternative/`, frame SubX as distilling MX Player's playback strengths while adding an intelligent subtitle and language-learning layer for foreign-media viewers—not competing for generic viewers.
- **Free Forever Is 100% Ad-Free:** NEVER list `"Ad-free experience"` under SubX+. Always highlight **100% Ad-Free** in the Free Forever tier, hero trust strip (`100% Ad-Free · On-Device AI · Zero Cloud Uploads · No Account Required`), and FAQs.
- **Verified On-Device AI Models (Download Once, Run Locally via `sherpa-onnx`):**
  - **Free surfaced models:** `Whisper Base`, `Moonshine Tiny` (English), `Arabic Conformer`.
  - **SubX+ language-specific models** *(say "language-specific", NEVER "high-accuracy across 9 languages" or Arabic as SubX+-only)*: `Moonshine` (Korean, Japanese, Spanish), `Canary 180M Flash` (English, German, French), `GigaAM` (Russian), `Turkish Conformer`, `SenseVoice` (Chinese, Japanese, Korean, Cantonese), `Parakeet` (European languages), `Indic Conformer` (Hindi).
- **Translation Split:** Free offline translation = **60+ languages** on-device (incl. Hindi-to-Hinglish). SubX+ **130+ languages** = **online translation** (subtitle text sent to translation service; video files never uploaded).
- **Pricing Model:** **SubX+ is a one-time lifetime purchase** (NEVER say "subscription", NEVER publish a dollar price like `$4.99`).
- **Verified Formats, Engine & Platforms:** Powered by `libmpv` (LGPL): Video/Stream: `MKV`, `MP4`, `AVI`, `MOV`, `WebM`, `TS`, plus online `M3U/M3U8` (connection required); Audio: `MP3`, `FLAC`, `AAC`, `AC3`, `OGG`, `WAV`; Subtitles: text tracks (`SRT`, `ASS/SSA`, `VTT`, `LRC`) support translation/line-seek/Anki; bitmap tracks (`Blu-ray PGS`, `DVD`, `DVB`) display on screen but cannot be listed as text. Platforms: `iOS 15.5+`, `iPadOS 15.5+`, `Android 10.0+`. Live store rating: `4.5★` on Android and iOS.
- **Verified Feature Boundaries & Platform Differences:**
  - Free: tap-to-seek on text lines (prev/next/repeat = free preview), SubX Clip (burned-in text), Reading Mode, 10-band per-video EQ, Fit/Fill/Stretch/16:9/1:1 aspect ratios, Chromecast, custom accent colors.
  - SubX+: double-tap seek, Android volume-button seek, Subtitle A–B Repeat, auto-pause, auto-repeat, bilingual audio listening (original line + spoken translation), clip subtitle styling, timing/wording edits, SRT/VTT/TXT/PDF export, One-Click Generate & Translate (transcription on-device, translation step online), AnkiDroid export (Android) / Share Sheet text & audio (iOS).
  - Platform differences: **Picture-in-Picture is Android-only**; Android browses device folders; iOS uses an imported library (or opens files directly); casting is **Chromecast**.
  - YouTube Practice is a separate online tab (curated videos by level + pasted YouTube link, played from YouTube — not offline and not part of Anki export). Generating captions is for **missing subtitles** (not bad timing).
- **Schema Guardrail (`aggregateRating`):** Show `4.5★ on iOS & Android` in visible UI copy; only add `aggregateRating` to `SoftwareApplication` JSON-LD once exact `ratingCount` / `reviewCount` is supplied (required by Google Rich Results).
