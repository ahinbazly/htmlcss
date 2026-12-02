#!/usr/bin/env node
// SubX Player — Lightweight Zero-Dependency Static Subpage Generator (v2)
// Outputs clean static index.html files directly into GitHub Pages directory routes.

import fs from 'node:fs';
import path from 'node:path';
import { PAGES } from './subpages-data.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE_URL = 'https://www.subx.app';
const APP_STORE = 'https://apps.apple.com/us/app/subx-player-dual-subtitles/id6747609766';
const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.androyal.subxplayer';
const BUILD_DATE = '2026-12-02';
const ASSET_VER = '20261202';

function readInlineSvg(relPath, ariaLabel) {
  const full = path.join(ROOT, relPath);
  const raw = fs.readFileSync(full, 'utf8');
  const match = raw.match(/<svg[\s\S]*<\/svg>/);
  if (!match) throw new Error(`Invalid SVG in ${relPath}`);
  return match[0].replace('<svg ', `<svg role="img" aria-label="${escAttr(ariaLabel)}" `);
}

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escAttr(str) {
  return esc(str).replace(/"/g, '&quot;');
}

const qrIosSvg = readInlineSvg('reference/qr-ios.svg', 'QR code for SubX Player on Apple App Store');
const qrAndroidSvg = readInlineSvg('reference/qr-android.svg', 'QR code for SubX Player on Google Play');

const pageByRoute = new Map(PAGES.map((p) => [p.route, p]));

function renderJsonLd(page) {
  const canonical = `${SITE_URL}/${page.route}/`;
  const graph = [
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'SubX Player', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: page.breadcrumbName, item: canonical }
      ]
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ];

  if (page.kind === 'guide') {
    graph.push({
      '@type': 'Article',
      '@id': `${canonical}#article`,
      headline: page.h1,
      description: page.description,
      datePublished: BUILD_DATE,
      dateModified: BUILD_DATE,
      mainEntityOfPage: canonical,
      author: { '@type': 'Organization', name: 'SubX Player', url: `${SITE_URL}/` },
      publisher: {
        '@type': 'Organization',
        name: 'Abdulhameed ALHINBAZLY',
        url: `${SITE_URL}/`,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/assets/logo.svg` }
      },
      image: `${SITE_URL}/assets/og-image.jpg`
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
}

function renderPricingMain(page) {
  const [col0, col1, col2] = page.compareColumns;
  const rowsHtml = page.compareRows
    .map(
      ([label, v1, v2]) => `
              <tr>
                <td><strong>${esc(label)}</strong></td>
                <td class="${v1 === '—' ? 'cell-no' : 'cell-yes'}">${esc(v1)}</td>
                <td class="${v2 === 'Included' || v2.includes('130+') || v2.includes('Language-specific') || v2.includes('Double-tap') ? 'cell-plus' : ''}">${esc(v2)}</td>
              </tr>`
    )
    .join('');

  return `
      <section class="section" aria-labelledby="offer-heading">
        <div class="wrap">
          <div class="section-head section-head--center">
            <p class="eyebrow">Simple, Honest Pricing</p>
            <h2 id="offer-heading">Choose Free Forever or unlock SubX+ once</h2>
          </div>

          <div class="offer-grid reveal-stagger">
            <article class="offer-card reveal">
              <div class="offer-card-head">
                <h3>Free Forever</h3>
                <span class="pill pill-free">100% Ad-Free</span>
              </div>
              <p class="offer-tagline">No ads. No account. Everything you need to watch and start learning.</p>
              <ul class="offer-list">
                <li>All-format libmpv playback, local libraries &amp; online URL / M3U8 streams</li>
                <li>Stacked dual text subtitles + Blu-ray PGS &amp; DVD/DVB display</li>
                <li>60+ offline translation languages on-device (incl. Hindi-to-Hinglish)</li>
                <li>Free on-device AI models: Whisper Base, Moonshine Tiny (EN) &amp; Arabic Conformer</li>
                <li>Tap-to-seek subtitle lines, Reading Mode &amp; SubX Clips (burned-in text)</li>
                <li>10-band per-video EQ, Chromecast with dual subtitles &amp; Android PiP</li>
              </ul>
              <div class="offer-actions">
                <a href="#download" class="btn btn-primary">Download Free</a>
              </div>
            </article>

            <article class="offer-card offer-card--plus reveal">
              <div class="offer-card-head">
                <h3>SubX+</h3>
                <span class="pill pill-plus">One-Time Lifetime</span>
              </div>
              <p class="offer-tagline">Unlock language-specific AI models and full active-study tools in one purchase.</p>
              <ul class="offer-list">
                <li>Everything in Free Forever—still 100% ad-free</li>
                <li>Language-specific on-device AI models (KO, JA, ES, EN, DE, FR, RU, TR, ZH, YUE, EU, HI)</li>
                <li>130+ online translation languages &amp; One-Click Generate + Translate</li>
                <li>Subtitle A–B Repeat, auto-pause shadowing, auto-repeat &amp; bilingual audio</li>
                <li>AnkiDroid export with audio (Android) &amp; Share Sheet text + audio (iOS)</li>
                <li>Timing &amp; wording edits, clip subtitle styling &amp; SRT / VTT / TXT / PDF export</li>
              </ul>
              <div class="offer-actions">
                <a href="${APP_STORE}" target="_blank" rel="noopener noreferrer" class="btn btn-plus">App Store</a>
                <a href="${PLAY_STORE}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">Google Play</a>
              </div>
            </article>
          </div>

          <p class="offer-footnote">${esc(page.compareSub)}</p>

          <details class="compare-disclosure" open>
            <summary>Compare every feature</summary>
            <div class="table-scroll">
              <table class="compare-table">
                <thead>
                  <tr>
                    <th scope="col">${esc(col0)}</th>
                    <th scope="col" class="col-free-head">${esc(col1)}</th>
                    <th scope="col" class="col-plus-head">${esc(col2)}</th>
                  </tr>
                </thead>
                <tbody>${rowsHtml}
                </tbody>
              </table>
            </div>
          </details>
          ${renderParity(page.parityNote)}
        </div>
      </section>`;
}

function renderMainContent(page) {
  if (page.kind === 'pricing') {
    return renderPricingMain(page);
  }

  if (page.cards) {
    const cardsHtml = page.cards
      .map(
        (c) => `
          <article class="feature-card reveal">
            ${
              c.badge
                ? `<div class="feature-card-head"><h3>${esc(c.title)}</h3><span class="pill pill-plus">${esc(c.badge)}</span></div>`
                : `<h3>${esc(c.title)}</h3>`
            }
            <p>${esc(c.body)}</p>
          </article>`
      )
      .join('');
    return `
      <section class="section" aria-labelledby="main-grid-heading">
        <div class="wrap">
          <div class="section-head">
            <p class="eyebrow">${esc(page.sectionName)}</p>
            <h2 id="main-grid-heading">${esc(page.highlightsHeading)}</h2>
            <p class="section-sub">${esc(page.highlightsSub)}</p>
          </div>
          <div class="feature-grid reveal-stagger">${cardsHtml}
          </div>
          ${renderParity(page.parityNote)}
        </div>
      </section>`;
  }

  if (page.compareRows) {
    const [col0, col1, col2] = page.compareColumns;
    const rowsHtml = page.compareRows
      .map(
        ([label, v1, v2]) => `
              <tr>
                <td><strong>${esc(label)}</strong></td>
                <td class="${v1 === '—' ? 'cell-no' : 'cell-yes'}">${esc(v1)}</td>
                <td class="${v2 === 'Included' || v2.includes('130+') ? 'cell-plus' : ''}">${esc(v2)}</td>
              </tr>`
      )
      .join('');
    return `
      <section class="section" aria-labelledby="compare-matrix-heading">
        <div class="wrap">
          <div class="section-head">
            <p class="eyebrow">${esc(page.sectionName)}</p>
            <h2 id="compare-matrix-heading">${esc(page.compareHeading)}</h2>
            <p class="section-sub">${esc(page.compareSub)}</p>
          </div>
          <div class="table-scroll">
            <table class="compare-table">
              <thead>
                <tr>
                  <th scope="col">${esc(col0)}</th>
                  <th scope="col" class="col-free-head">${esc(col1)}</th>
                  <th scope="col" class="col-plus-head">${esc(col2)}</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}
              </tbody>
            </table>
          </div>
          ${renderParity(page.parityNote)}
        </div>
      </section>`;
  }

  if (page.steps) {
    const stepsHtml = page.steps
      .map(
        (s) => `
          <li class="guide-step-card reveal">
            <span class="guide-step-num">${esc(s.num)}</span>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.body)}</p>
          </li>`
      )
      .join('');
    return `
      <section class="section" aria-labelledby="guide-steps-heading">
        <div class="wrap">
          <div class="section-head">
            <p class="eyebrow">${esc(page.sectionName)}</p>
            <h2 id="guide-steps-heading">${esc(page.guideHeading)}</h2>
            <p class="section-sub">${esc(page.guideSub)}</p>
          </div>
          <ol class="guide-steps reveal-stagger">${stepsHtml}
          </ol>
          ${renderParity(page.parityNote)}
        </div>
      </section>`;
  }

  return '';
}

function renderParity(parity) {
  if (!parity) return '';
  return `
          <div class="parity-callout" aria-label="Android and iOS platform parity">
            <div class="parity-col">
              <h3><span class="pill pill-android">Android 10.0+</span></h3>
              <p>${esc(parity.android)}</p>
            </div>
            <div class="parity-col">
              <h3><span class="pill pill-ios">iOS &amp; iPadOS 15.5+</span></h3>
              <p>${esc(parity.ios)}</p>
            </div>
          </div>`;
}

function renderRelated(page) {
  const cards = page.related
    .map((r) => {
      const target = pageByRoute.get(r);
      if (!target) throw new Error(`Unknown related route: ${r}`);
      return `
          <a class="related-card" href="/${target.route}/">
            <span class="related-card-tag">${esc(target.sectionName)}</span>
            <h3>${esc(target.breadcrumbName)}</h3>
            <p>${esc(target.description)}</p>
          </a>`;
    })
    .join('');

  return `
      <section class="section section-alt" aria-labelledby="related-heading">
        <div class="wrap">
          <div class="section-head">
            <p class="eyebrow">Keep Exploring</p>
            <h2 id="related-heading">Related SubX Player guides &amp; features</h2>
          </div>
          <div class="related-grid">${cards}
          </div>
        </div>
      </section>`;
}

function renderHeroVisual(visual) {
  if (!visual) return '';
  return `
        <div class="hero-media">
          <div class="${escAttr(visual.frame)}">
            <picture>
              <source srcset="/assets/images/${escAttr(visual.base)}.avif" type="image/avif">
              <source srcset="/assets/images/${escAttr(visual.base)}.webp" type="image/webp">
              <img src="/assets/images/${escAttr(visual.base)}.webp" alt="${escAttr(visual.alt)}" width="${visual.width}" height="${visual.height}" fetchpriority="high">
            </picture>
          </div>
        </div>`;
}

function renderPage(page) {
  const canonical = `${SITE_URL}/${page.route}/`;
  const isProductCurrent = page.kind === 'feature' ? ' aria-current="page"' : '';
  const isPricingCurrent = page.kind === 'pricing' ? ' aria-current="page"' : '';
  const isGuidesCurrent = page.kind === 'guide' ? ' aria-current="page"' : '';
  const heroGridClass = page.heroVisual ? 'subpage-hero-grid subpage-hero-grid--visual' : 'subpage-hero-grid';

  const faqsHtml = page.faqs
    .map(
      (f) => `
          <details class="faq-item">
            <summary>${esc(f.q)}</summary>
            <div class="faq-answer">${esc(f.a)}</div>
          </details>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${esc(page.title)}</title>
  <meta name="description" content="${escAttr(page.description)}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=${ASSET_VER}">
  <link rel="apple-touch-icon" sizes="180x180" href="/favicon.svg?v=${ASSET_VER}">
  <link rel="canonical" href="${canonical}">
  <meta name="theme-color" content="#0B0F17">

  <meta property="og:type" content="${page.kind === 'guide' ? 'article' : 'website'}">
  <meta property="og:title" content="${escAttr(page.title)}">
  <meta property="og:site_name" content="SubX Player">
  <meta property="og:description" content="${escAttr(page.description)}">
  <meta property="og:image" content="${SITE_URL}/assets/og-image.jpg">
  <meta property="og:url" content="${canonical}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escAttr(page.title)}">
  <meta name="twitter:description" content="${escAttr(page.description)}">
  <meta name="twitter:image" content="${SITE_URL}/assets/og-image.jpg">

  <script type="application/ld+json">
${renderJsonLd(page)}
  </script>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css?v=${ASSET_VER}">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header">
    <div class="wrap">
      <nav class="nav" aria-label="Primary">
        <a href="/" class="nav-logo" aria-label="SubX Player home">
          <img src="/assets/logo.svg?v=${ASSET_VER}" alt="" class="logo-mark" width="34" height="34">
          <span class="nav-wordmark-text">SubX <span>Player</span></span>
        </a>
        <ul class="nav-links">
          <li><a href="/#features"${isProductCurrent}>Product</a></li>
          <li><a href="/pricing/"${isPricingCurrent}>Pricing</a></li>
          <li><a href="/guides/anki-sentence-mining-mobile/"${isGuidesCurrent}>Guides</a></li>
        </ul>
        <div class="nav-end">
          <a href="#download" class="btn btn-primary btn-sm">Download Free</a>
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu">
            <span class="nav-toggle-bars"></span>
          </button>
        </div>
      </nav>
    </div>
    <div id="mobile-nav" class="nav-drawer" hidden>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/#features"${isProductCurrent}>Product</a></li>
        <li><a href="/pricing/"${isPricingCurrent}>Pricing</a></li>
        <li><a href="/guides/anki-sentence-mining-mobile/"${page.route === 'guides/anki-sentence-mining-mobile' ? ' aria-current="page"' : ''}>Anki Mining Guide</a></li>
        <li><a href="/guides/shadowing-practice/"${page.route === 'guides/shadowing-practice' ? ' aria-current="page"' : ''}>Shadowing Guide</a></li>
        <li><a href="#download">Download Free</a></li>
      </ul>
    </div>
  </header>

  <main id="main">
    <section class="subpage-hero" aria-labelledby="page-heading">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">SubX Player</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">${esc(page.breadcrumbName)}</span>
        </nav>

        <div class="${heroGridClass}">
          <div>
            <p class="hero-eyebrow"><span class="hero-eyebrow-dot" aria-hidden="true"></span>${esc(page.eyebrow)}</p>
            <h1 id="page-heading">${esc(page.h1)}</h1>

            <div class="answer-quote">
              <p>${esc(page.answerFirst)}</p>
            </div>

            <div class="hero-actions" id="download">
              <div class="store-badges">
                <a class="store-badge" href="${APP_STORE}" target="_blank" rel="noopener noreferrer" aria-label="Download SubX Player on the Apple App Store">
                  <img src="/assets/badges/appstore_badge.png" alt="Download on the App Store" width="132" height="44">
                </a>
                <a class="store-badge" href="${PLAY_STORE}" target="_blank" rel="noopener noreferrer" aria-label="Get SubX Player on Google Play">
                  <img src="/assets/badges/google-play-badge.png" alt="Get it on Google Play" width="148" height="44">
                </a>
              </div>

              <div class="qr-wrap">
                <button type="button" class="btn btn-ghost btn-sm" id="qr-toggle" aria-expanded="false" aria-controls="qr-popover">
                  Get on phone (QR)
                </button>
                <div id="qr-popover" class="qr-popover" role="dialog" aria-label="Scan QR codes to install SubX Player" hidden>
                  <p class="qr-popover-title">Scan to install SubX Player</p>
                  <div class="qr-grid">
                    <div class="qr-card">
                      ${qrIosSvg}
                      <span>App Store (iOS)</span>
                    </div>
                    <div class="qr-card">
                      ${qrAndroidSvg}
                      <span>Google Play</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <a href="/#reviews" class="rating-link">
              <span class="rating-stars" aria-hidden="true">★★★★★</span>
              <span><strong>4.8</strong> App Store (US · 6 ratings)</span>
              <span class="rating-sep" aria-hidden="true">·</span>
              <span><strong>4.4</strong> Google Play (244 reviews)</span>
            </a>

            <div class="trust-strip" role="list" aria-label="Privacy and free-tier guarantees">
              <span role="listitem">100% Ad-Free</span>
              <span role="listitem">On-Device AI</span>
              <span role="listitem">Zero Cloud Uploads</span>
              <span role="listitem">No Account</span>
            </div>
          </div>
          ${renderHeroVisual(page.heroVisual)}
        </div>
      </div>
    </section>

    ${renderMainContent(page)}

    <section id="faq" class="section section-alt" aria-labelledby="faq-heading">
      <div class="wrap">
        <div class="section-head section-head--center">
          <p class="eyebrow">Frequently Asked Questions</p>
          <h2 id="faq-heading">${esc(page.breadcrumbName)} — FAQ</h2>
        </div>
        <div class="faq-list">${faqsHtml}
        </div>
      </div>
    </section>

    ${renderRelated(page)}

    <section class="section" aria-labelledby="cta-heading">
      <div class="wrap">
        <div class="cta-band reveal">
          <h2 id="cta-heading">Watch what you want. Learn from what you watch.</h2>
          <p>100% ad-free on iOS and Android. Private on-device AI captions and dual subtitles.</p>
          <div class="store-badges">
            <a class="store-badge" href="${APP_STORE}" target="_blank" rel="noopener noreferrer" aria-label="Download SubX Player on the Apple App Store">
              <img src="/assets/badges/appstore_badge.png" alt="Download on the App Store" width="132" height="44" loading="lazy">
            </a>
            <a class="store-badge" href="${PLAY_STORE}" target="_blank" rel="noopener noreferrer" aria-label="Get SubX Player on Google Play">
              <img src="/assets/badges/google-play-badge.png" alt="Get it on Google Play" width="148" height="44" loading="lazy">
            </a>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <a href="/" class="nav-logo" aria-label="SubX Player home">
            <img src="/assets/logo.svg?v=${ASSET_VER}" alt="" class="logo-mark" width="30" height="30">
            <span class="nav-wordmark-text">SubX <span>Player</span></span>
          </a>
          <p class="footer-blurb">100% ad-free all-format mobile video player built for language learners and foreign-media viewers.</p>
        </div>
        <div>
          <p class="footer-col-title">Features</p>
          <ul class="footer-col-list">
            <li><a href="/features/dual-subtitle-player/">Dual Subtitle Player</a></li>
            <li><a href="/features/ai-subtitle-generator/">Offline AI Subtitles</a></li>
            <li><a href="/features/url-video-player-subtitles/">URL &amp; M3U8 Player</a></li>
            <li><a href="/pricing/">Pricing (Free vs. SubX+)</a></li>
          </ul>
        </div>
        <div>
          <p class="footer-col-title">Comparisons &amp; Guides</p>
          <ul class="footer-col-list">
            <li><a href="/compare/language-reactor-mobile-alternative/">Language Reactor Alternative</a></li>
            <li><a href="/compare/mx-player-alternative/">MX Player Alternative</a></li>
            <li><a href="/guides/anki-sentence-mining-mobile/">Anki Sentence Mining</a></li>
            <li><a href="/guides/shadowing-practice/">Shadowing Practice</a></li>
          </ul>
        </div>
        <div>
          <p class="footer-col-title">Legal</p>
          <ul class="footer-col-list">
            <li><a href="/privacy/">Privacy Policy</a></li>
            <li><a href="/terms/">Terms of Service</a></li>
            <li><a href="/privacy/#contact-us">Contact</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-inner">
        <p>&copy; 2026 SubX Player · Abdulhameed ALHINBAZLY</p>
        <span class="footer-meta-tag">iOS 15.5+ · Android 10.0+</span>
      </div>
    </div>
  </footer>

  <script src="/assets/site.js?v=${ASSET_VER}" defer></script>
</body>
</html>
`;
}

for (const page of PAGES) {
  const dir = path.join(ROOT, page.route);
  fs.mkdirSync(dir, { recursive: true });
  const outPath = path.join(dir, 'index.html');
  fs.writeFileSync(outPath, renderPage(page), 'utf8');
  console.log(`Generated /${page.route}/index.html (title: ${page.title.length} chars, desc: ${page.description.length} chars)`);
}
