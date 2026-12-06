// SubX Player — Stage 4 & Premium Redesign Subpages Content Definitions
// Strictly follows .agents/rules/design-system.md, .agents/rules/seo-geo-standards.md, and reference/fact check corrections.txt

export const PAGES = [
  // =========================================================================
  // TIER 1 (5 Pages)
  // =========================================================================
  {
    route: 'features/ai-subtitle-generator',
    tier: 1,
    kind: 'feature',
    sectionName: 'Features',
    breadcrumbName: 'AI Subtitle Generator',
    title: 'Offline AI Subtitle Generator Video Player: SubX Player',
    description:
      'Generate clean captions offline on iOS & Android with on-device Whisper, Moonshine, Canary & SenseVoice AI—built for dual subtitles & shadowing.',
    eyebrow: 'On-Device AI Transcription · iOS & Android',
    h1: 'Generate Video Subtitles Offline, Right on Your Device',
    answerFirst:
      'SubX Player is a 100% ad-free mobile video player with built-in on-device AI subtitle generation for videos with missing captions. Speech models download once and run locally via sherpa-onnx, so your video files are never uploaded.',
    heroVisual: {
      base: 'flywheel-02',
      frame: 'studio-frame',
      width: 1200,
      height: 800,
      alt: 'SubX Player Generate Subtitle screen showing downloadable on-device speech models with zero cloud uploads'
    },
    highlightsHeading: 'How SubX On-Device AI Works',
    highlightsSub:
      'When a video has missing subtitles, download a local speech model once and generate captions straight from the audio track.',
    cards: [
      {
        title: 'Free & SubX+ Local Speech Models',
        body: 'Models download once, then run locally via sherpa-onnx. Free surfaced models include Whisper Base, Moonshine Tiny for English, and Arabic Conformer.'
      },
      {
        title: 'Language-Specific Speech Models',
        badge: 'SubX+',
        body: 'SubX+ adds Moonshine (Korean, Japanese, Spanish), Canary 180M Flash (English, German, French), GigaAM (Russian), Turkish Conformer, SenseVoice (Chinese, Japanese, Korean, Cantonese), Parakeet (European languages), and Indic Conformer (Hindi).'
      },
      {
        title: 'One-Click Generate & Translate',
        badge: 'SubX+',
        body: 'Transcribe missing captions on-device and translate them into stacked dual subtitles in one flow. Transcription runs locally, and the 130+ language translation step runs online without uploading your video.'
      },
      {
        title: 'Offline (60+) & Online (130+) Translation',
        body: 'Free offline translation covers 60+ languages on-device (including Hindi-to-Hinglish). SubX+ adds 130+ online translation languages where subtitle text is sent to the translation service while video files stay on your device.'
      },
      {
        title: 'Timing Edits, Wording Edits & Export',
        badge: 'SubX+',
        body: 'Adjust subtitle timing, edit wording directly inside the player, and export clean SRT, VTT, TXT, or PDF files.'
      },
      {
        title: 'Native Language-Learning Layer Built In',
        body: 'Generated text captions immediately work with stacked dual subtitles, free tap-to-seek, Reading Mode, free SubX Clips, plus SubX+ Subtitle-Based Navigation (Auto Pause, Auto Repeat, and Auto Skip), Subtitle A–B Repeat, and AnkiDroid / iOS Share Sheet export.'
      }
    ],
    parityNote: {
      android: 'Runs on Android 10.0+ with local sherpa-onnx acceleration, folder browsing, Picture-in-Picture, and direct AnkiDroid export with audio clips (SubX+).',
      ios: 'Runs on iOS 15.5+ and iPadOS 15.5+ using an imported library (or opening files directly), full on-device AI transcription, and Share Sheet export for subtitle text and audio (SubX+).'
    },
    faqs: [
      {
        q: 'Does SubX Player upload my video to generate AI subtitles?',
        a: 'No. Speech models download once and then run locally on your device via sherpa-onnx. Free offline translation (60+ languages) also runs on-device; SubX+ 130+ language translation sends subtitle text to the translation service, never your video files.'
      },
      {
        q: 'Can I generate AI subtitles for free in SubX Player?',
        a: 'Yes. The 100% ad-free Free Forever tier includes Whisper Base, Moonshine Tiny for English, and Arabic Conformer for missing subtitles, plus 60+ free offline translation languages. SubX+ is a one-time lifetime purchase adding language-specific speech models and One-Click Generate & Translate.'
      },
      {
        q: 'Which language-specific speech models are included in SubX+?',
        a: 'SubX+ adds Moonshine (Korean, Japanese, Spanish), Canary 180M Flash (English, German, French), GigaAM (Russian), Turkish Conformer, SenseVoice (Chinese, Japanese, Korean, Cantonese), Parakeet (European languages), and Indic Conformer (Hindi), all downloaded once and run locally.'
      },
      {
        q: 'Can I edit timing or export generated subtitles to SRT or PDF?',
        a: 'Yes. Generating captions is for missing subtitles; with SubX+, you can adjust timing, edit wording in-app, and export SRT, VTT, TXT, or PDF files.'
      }
    ],
    related: [
      'features/dual-subtitle-player',
      'features/url-video-player-subtitles',
      'pricing'
    ]
  },

  {
    route: 'features/dual-subtitle-player',
    tier: 1,
    kind: 'feature',
    sectionName: 'Features',
    breadcrumbName: 'Dual Subtitle Player',
    title: 'Dual Subtitles Video Player for Language Learners: SubX',
    description:
      'Watch movies, anime & podcasts with dual subtitles on iOS & Android. 100% ad-free libmpv player with 60+ offline & 130+ online translation.',
    eyebrow: 'Dual Subtitles · iOS & Android',
    h1: 'The Dual Subtitles Video Player Built for Language Learners',
    answerFirst:
      'SubX Player is the 100% ad-free everyday video player built on libmpv that displays your target-language subtitles alongside your native translation—stacked together or positioned top-and-bottom. Pair any two text tracks, or translate inside the app across 60+ free offline languages or 130+ SubX+ online languages (subtitle text only; videos stay on your phone).',
    heroVisual: {
      base: 'scene-01',
      frame: 'cinema-frame',
      width: 1600,
      height: 1073,
      alt: 'SubX Player playing Dragon_Watch_S02E06.mkv, a fantasy watchtower and dragon scene with stacked English and Korean dual subtitles'
    },
    highlightsHeading: 'Why Language Learners Choose SubX Dual Subtitles',
    highlightsSub:
      'Follow fast dialogue without pausing every ten seconds, while keeping full-featured, all-format mobile video playback.',
    cards: [
      {
        title: 'Stacked or Top-and-Bottom Positioning',
        body: 'Display dual subtitles simultaneously—choose stacked positioning so both lines sit together for effortless reading, or top-and-bottom positioning to separate your target language from the translation, with independent font size, color, spacing, and background styling.'
      },
      {
        title: 'Offline (60+ Free) & Online (130+ SubX+) Translation',
        body: 'Free offline translation covers 60+ languages on-device. SubX+ adds 130+ online translation languages where subtitle text is sent to the translation service while video files are never uploaded.'
      },
      {
        title: 'Hindi-to-Hinglish Transliteration',
        body: 'Convert Devanagari Hindi subtitles into readable Latin-script Hinglish on-device directly from the subtitle translation menu.'
      },
      {
        title: 'Text Tracks & Bitmap Subtitle Playback',
        body: 'Translation, line-seek, and Anki export apply to text tracks (SRT, ASS/SSA, VTT, LRC). Bitmap tracks (Blu-ray PGS, DVD, DVB) display cleanly on screen but cannot be listed as text.'
      },
      {
        title: 'Chromecast with Dual Subtitles',
        body: 'Cast your local files or streams via Chromecast to the TV while keeping dual subtitles visible for comfortable living-room watching.'
      },
      {
        title: 'Reading Mode & Free Line-Seek',
        body: 'Switch to distraction-free full-screen Reading Mode with audio-only playback, tap any text subtitle line to seek for free, or create free SubX Clips with burned-in text.'
      }
    ],
    parityNote: {
      android: 'Android 10.0+ browses device folders, supports Picture-in-Picture, plays Blu-ray PGS/DVD/DVB tracks, and exports text lines directly to AnkiDroid with audio clips (SubX+).',
      ios: 'iOS/iPadOS 15.5+ uses an imported library (or opens a file directly), supports iPadOS split-friendly viewing, and shares subtitle text and audio via the Share Sheet (SubX+).'
    },
    faqs: [
      {
        q: 'How do dual subtitles work in SubX Player?',
        a: 'Load two text subtitle tracks, or load one track and translate it inside SubX (60+ languages offline free, or 130+ languages online with SubX+ where only subtitle text is sent and video files stay on your phone), to display both languages stacked simultaneously on screen.'
      },
      {
        q: 'Is dual-subtitle playback free in SubX Player?',
        a: 'Yes. Stacked dual subtitles, 60+ offline translation languages, Hindi-to-Hinglish transliteration, Blu-ray PGS/DVD/DVB playback, tap-to-seek, Reading Mode, and SubX Clips (burned-in text) are all included in the 100% ad-free Free Forever tier.'
      },
      {
        q: 'Can SubX display dual subtitles on MKV anime with ASS or Blu-ray PGS tracks?',
        a: 'Yes. Powered by libmpv, SubX plays MKV containers with ASS/SSA text subtitles as well as bitmap Blu-ray PGS and DVD/DVB tracks. Note that bitmap tracks play on screen but cannot be listed as text, so translation, line-seek, and Anki apply to text tracks.'
      },
      {
        q: 'What if my video has no subtitles at all?',
        a: 'Use SubX’s built-in on-device AI subtitle generator (models download once, then run locally) to transcribe missing captions from the audio, then pair them with a translated second line.'
      }
    ],
    related: [
      'features/ai-subtitle-generator',
      'compare/language-reactor-mobile-alternative',
      'guides/shadowing-practice'
    ]
  },

  {
    route: 'compare/language-reactor-mobile-alternative',
    tier: 1,
    kind: 'compare',
    sectionName: 'Compare',
    breadcrumbName: 'Language Reactor Mobile Alternative',
    title: 'Language Reactor Alternative for iPhone & Android: SubX',
    description:
      'Looking for a Language Reactor alternative on iOS or Android? SubX Player brings dual subtitles, offline AI, subtitle-based navigation & Anki to mobile.',
    eyebrow: 'Mobile Immersion Comparison · iOS & Android',
    h1: 'The Native Mobile Alternative to Language Reactor for iOS & Android',
    answerFirst:
      'Language Reactor is built around desktop Chrome extensions, leaving phone and tablet learners tied to laptops. SubX Player brings 100% ad-free stacked dual subtitles, on-device AI captions, shadowing, and Anki export natively to iOS and Android for your own local files, streams, and YouTube Practice.',
    heroVisual: {
      base: 'scene-02',
      frame: 'cinema-frame',
      width: 1600,
      height: 893,
      alt: 'SubX Player playing Rainy_Booth_S01E04.mkv, three friends in a rainy café booth with stacked English and Chinese dual subtitles'
    },
    compareHeading: 'SubX Player vs. Language Reactor at a Glance',
    compareSub:
      'An objective comparison of native mobile immersion versus desktop browser-extension study.',
    compareColumns: ['Capability', 'SubX Player (Mobile)', 'Language Reactor (Desktop)'],
    compareRows: [
      ['Primary Platform', 'Native iOS 15.5+, iPadOS & Android 10.0+', 'Desktop Chrome / Edge browser extension'],
      ['Local Media Library (MKV, MP4, Anime, Podcasts)', 'Full libmpv all-format playback offline (Android folders; iOS imported library)', 'Desktop browser only; built for web streaming'],
      ['Ads & Pricing Model', '100% Ad-Free Forever · One-time lifetime SubX+ purchase · No account', 'Account sign-in & recurring subscription for Pro'],
      ['Stacked Dual Subtitles & Translation', '60+ offline free (on-device); 130+ online with SubX+ (text only sent)', 'Supported online via browser'],
      ['On-Device AI Subtitle Generation', 'Models download once, then run locally via sherpa-onnx (zero video uploads)', 'Cloud/web-dependent subtitles'],
      ['Line-Seek, Shadowing & YouTube Practice', 'Free tap-to-seek & Reading Mode; SubX+ Subtitle-Based Navigation (Auto Pause, Auto Repeat, Auto Skip) & A–B Repeat; separate YouTube Practice tab (online)', 'Auto-pause & line repeat in browser'],
      ['Anki / Flashcard Export', 'AnkiDroid + audio (Android, SubX+) / Share Sheet (iOS, SubX+)', 'CSV / Anki export via desktop browser']
    ],
    parityNote: {
      android: 'Android 10.0+ browses device folders, supports Picture-in-Picture, and exports text subtitle lines with audio clips directly to AnkiDroid (SubX+).',
      ios: 'iOS/iPadOS 15.5+ uses an imported library (or opens files directly) and shares subtitle text and audio via the Share Sheet (SubX+).'
    },
    faqs: [
      {
        q: 'Is there a Language Reactor app for iPhone or Android?',
        a: 'Language Reactor is primarily a desktop browser extension rather than a native mobile video player. SubX Player fills that gap on iOS and Android with stacked dual subtitles, on-device AI transcription, free tap-to-seek and Reading Mode, plus SubX+ Subtitle-Based Navigation (Auto Pause, Auto Repeat, and Auto Skip), Subtitle A–B Repeat, and AnkiDroid / iOS Share Sheet export.'
      },
      {
        q: 'Can I watch my own downloaded movies and anime offline in SubX?',
        a: 'Yes. SubX Player plays your own local video and audio files offline (powered by libmpv), and also plays direct network URLs and M3U/M3U8 streams when connected.'
      },
      {
        q: 'Does SubX Player work with YouTube for language learning too?',
        a: 'Yes. YouTube Practice is a separate tab featuring curated videos by level plus pasted YouTube links played from YouTube (requires an internet connection; it is not offline and not part of Anki export).'
      },
      {
        q: 'How is SubX Player priced compared to desktop immersion tools?',
        a: 'SubX Player’s Free Forever tier is 100% ad-free with all-format playback, dual subtitles, free on-device AI models, 60+ offline translation languages, tap-to-seek, Reading Mode, and SubX Clips. SubX+ is a one-time lifetime purchase, never a recurring bill.'
      }
    ],
    related: [
      'features/dual-subtitle-player',
      'guides/anki-sentence-mining-mobile',
      'guides/shadowing-practice'
    ]
  },

  {
    route: 'compare/mx-player-alternative',
    tier: 1,
    kind: 'compare',
    sectionName: 'Compare',
    breadcrumbName: 'Ad-Free MX Player Alternative',
    title: 'Ad-Free MX Player Alternative for Foreign Media: SubX',
    description:
      'Switch from ad-heavy players to SubX Player: 100% ad-free libmpv all-format playback, gestures, 10-band EQ, plus dual subtitles & on-device AI captions.',
    eyebrow: 'Android & iOS Comparison · 100% Ad-Free',
    h1: 'The 100% Ad-Free MX Player Alternative Built for Foreign Media & Subtitles',
    answerFirst:
      'SubX Player distills the classic playback strengths viewers loved in MX Player (all-format libmpv decoding, swipe gestures, Android folder browsing and PiP, 10-band EQ, and zero ads) and builds stacked dual subtitles, on-device AI captions, and language-learning controls directly on top.',
    heroVisual: {
      base: 'scene-05',
      frame: 'cinema-frame',
      width: 1600,
      height: 1073,
      alt: 'SubX Player playing Fjord_Crossing_S01E02.mkv ad-free, a Viking longship in a misty fjord with stacked Norwegian and English dual subtitles'
    },
    compareHeading: 'Built for Foreign-Media Viewers Who Refuse Playback Compromises',
    compareSub:
      'SubX isn’t trying to be a generic video portal. It pairs clean, ad-free all-format playback with first-class subtitle intelligence.',
    compareColumns: ['Capability', 'SubX Player', 'Typical Ad-Supported Mobile Players'],
    compareRows: [
      ['Ads on Free Tier', '100% Ad-Free Forever (zero banners or popups)', 'Frequent banner, pause, and interstitial ads'],
      ['All-Format Playback Engine', 'libmpv (LGPL) all-format video, audio & bitmap subtitle playback (full format list on homepage Specs)', 'Varies; often requires manual custom codec packs'],
      ['Everyday Playback Craft', 'Android folder browsing & PiP, iOS imported library, gestures, 10-band EQ, Fit/Fill/Stretch/16:9/1:1, Chromecast', 'Basic playback cluttered by streaming feeds'],
      ['Stacked Dual Subtitles', 'Native dual text subtitles + 60+ free offline / 130+ SubX+ online translation (subtitle text only; videos never uploaded)', 'Single subtitle track only'],
      ['On-Device AI Subtitle Generation', 'Models download once, run locally via sherpa-onnx (zero video uploads)', 'Not built in (manual online subtitle search only)'],
      ['Foreign-Media Study Workflow', 'Free tap-to-seek, Reading Mode & SubX Clip; SubX+ Subtitle-Based Navigation (Auto Pause, Auto Repeat, Auto Skip), A–B Repeat & AnkiDroid / iOS Share Sheet', 'Not designed for active language study'],
      ['Pricing Model', '100% Ad-Free Free Forever · One-time lifetime SubX+ purchase', 'Ad-supported with recurring ad-removal plans']
    ],
    parityNote: {
      android: 'Built as a clean, 100% ad-free upgrade on Android 10.0+ with device folder browsing, Picture-in-Picture, swipe gestures, 10-band per-video EQ, Blu-ray PGS/DVD/DVB playback, and direct AnkiDroid export (SubX+).',
      ios: 'Available on iOS 15.5+ and iPadOS 15.5+ with an imported library (or direct file open), 10-band EQ, Chromecast, and Share Sheet text & audio export (SubX+).'
    },
    faqs: [
      {
        q: 'Why choose SubX Player as an MX Player alternative?',
        a: 'If you watch foreign movies, anime, or dramas and want clean, 100% ad-free all-format playback without popups, plus stacked dual subtitles, on-device AI caption generation, and native dialogue study tools, SubX combines both layers in one app.'
      },
      {
        q: 'Is SubX Player really ad-free without needing a modded APK?',
        a: 'Yes. SubX Player’s Free Forever tier has zero ads and requires no account. You never need unsafe third-party mod APKs; just install the official app from Google Play or the Apple App Store.'
      },
      {
        q: 'Does SubX support local folders, gestures, AC3/FLAC audio, and Blu-ray PGS subtitles?',
        a: 'Yes. Powered by libmpv, SubX plays MKV, MP4, AVI, MOV, WebM, TS, MP3, FLAC, AAC, AC3, OGG, WAV, and online M3U/M3U8 streams, with Android folder browsing and PiP (iOS uses an imported library), swipe gestures, 10-band per-video EQ, and SRT, ASS/SSA, VTT, LRC text tracks plus Blu-ray PGS and DVD/DVB bitmap playback.'
      },
      {
        q: 'How do Android and iOS differ in SubX Player?',
        a: 'Android browses device folders, supports Picture-in-Picture, offers SubX+ volume-button seek, and exports directly to AnkiDroid (SubX+). iOS uses an imported library (or opens a file directly) and shares subtitle text and audio via the native iOS Share Sheet (SubX+).'
      }
    ],
    related: [
      'features/dual-subtitle-player',
      'features/ai-subtitle-generator',
      'pricing'
    ]
  },

  {
    route: 'pricing',
    tier: 1,
    kind: 'pricing',
    sectionName: 'Pricing',
    breadcrumbName: 'Pricing',
    title: 'SubX Player Pricing: 100% Ad-Free Forever vs. SubX+',
    description:
      'Free Forever is 100% ad-free with libmpv playback & dual subtitles. One-time SubX+ unlocks language-specific AI, 130+ online translation & auto-pause.',
    eyebrow: 'Transparent Pricing · One-Time Lifetime Upgrade',
    h1: '100% Ad-Free Forever. One-Time Lifetime SubX+ for Pro AI & Study Tools.',
    answerFirst:
      'SubX Player is 100% ad-free on the Free Forever tier with full libmpv playback, dual subtitles, 60+ offline translation languages, free on-device AI models, tap-to-seek, Reading Mode, and SubX Clips. SubX+ is a one-time lifetime purchase unlocking language-specific AI models, 130+ online translation (subtitle text only; videos stay local), Subtitle-Based Navigation (Auto Pause, Auto Repeat, and Auto Skip), A–B Repeat, and Anki export.',
    compareHeading: 'Free Forever vs. SubX+ Full Breakdown',
    compareSub:
      'SubX+ is a one-time lifetime purchase. Exact price is shown in the App Store and Google Play and varies by region.',
    compareColumns: ['Capability', 'Free Forever', 'SubX+ (Lifetime)'],
    compareRows: [
      ['100% Ad-Free Experience (No banners or popups)', 'Included', 'Included'],
      ['All-Format Playback (libmpv) & Online URL / M3U8 Streams', 'Included', 'Included'],
      ['Stacked Dual Text Subtitles + Blu-ray PGS & DVD/DVB Playback', 'Included', 'Included'],
      ['On-Device AI Speech Models (Download Once, Run Locally)', 'Whisper Base, Moonshine Tiny (EN), Arabic Conformer', 'Language-specific models (KO, JA, ES, EN, DE, FR, RU, TR, ZH, YUE, EU, HI)'],
      ['Subtitle Translation (Text Tracks)', '60+ offline (incl. Hindi-to-Hinglish)', '130+ online (video never uploaded)'],
      ['10-Band Per-Video EQ, Reading Mode, Chromecast & Android PiP', 'Included', 'Included'],
      ['Tap-to-Seek Subtitle Lines + SubX Clip (Burned-In Text)', 'Included (prev/next/repeat preview)', 'Double-tap & Android volume seek + clip styling'],
      ['One-Click Generate & Translate', '-', 'Included'],
      ['Subtitle-Based Navigation (Auto Pause, Auto Repeat, Auto Skip), A–B Repeat & Bilingual Audio', '-', 'Included'],
      ['Timing & Wording Edits + Export (SRT, VTT, TXT, PDF)', '-', 'Included'],
      ['AnkiDroid Export with Audio (Android) / Share Sheet Text & Audio (iOS)', '-', 'Included']
    ],
    parityNote: {
      android: 'Install safely from Google Play and never risk malware from unofficial mod APKs. SubX+ is a one-time lifetime purchase managed directly via Google Play.',
      ios: 'Install from the Apple App Store on iOS/iPadOS 15.5+. SubX+ is a one-time lifetime purchase managed securely via Apple In-App Purchase.'
    },
    faqs: [
      {
        q: 'Does the Free Forever version of SubX Player show ads?',
        a: 'No. SubX Player is 100% ad-free on the Free Forever tier, with no banners, no interstitials, and no account sign-up required.'
      },
      {
        q: 'Why shouldn’t I download a SubX Player mod APK?',
        a: 'Unofficial mod APKs often contain malware, break on-device AI model downloads, and miss security and libmpv updates. The official Free Forever app on Google Play is already 100% ad-free with full all-format playback, dual subtitles, free tap-to-seek, free SubX Clips, and free on-device AI models.'
      },
      {
        q: 'Is SubX+ a recurring plan or a one-time lifetime purchase?',
        a: 'SubX+ is a one-time lifetime purchase. Pricing adapts automatically to your local currency on Google Play (Android) and the Apple App Store (iOS/iPadOS).'
      },
      {
        q: 'Does SubX+ upload my videos to the cloud?',
        a: 'No. Both Free and SubX+ AI speech models download once and run locally on your device via sherpa-onnx. For SubX+ 130+ online translation, only subtitle text is sent to the translation service; your video files are never uploaded.'
      }
    ],
    related: [
      'features/ai-subtitle-generator',
      'features/dual-subtitle-player',
      'compare/mx-player-alternative'
    ]
  },

  // =========================================================================
  // TIER 2 (3 Pages)
  // =========================================================================
  {
    route: 'guides/anki-sentence-mining-mobile',
    tier: 2,
    kind: 'guide',
    sectionName: 'Guides',
    breadcrumbName: 'Mobile Anki Sentence Mining Guide',
    title: 'Anki Sentence Mining on Mobile (Android & iOS): SubX',
    description:
      'Step-by-step guide to mobile sentence mining from movies & anime: dual subtitles, on-device AI captions, and SubX+ AnkiDroid / iOS Share Sheet export.',
    eyebrow: 'Immersion Workflow Guide · Android & iOS',
    h1: 'How to Do Anki Sentence Mining on Mobile from Movies & Anime',
    answerFirst:
      'Mobile sentence mining turns real movie, anime, and podcast dialogue into audio-backed flashcards right on your phone. With SubX Player, watch local files with dual text subtitles, tap any line to seek for free, and export bilingual lines with audio clips via SubX+ to AnkiDroid on Android or Share Sheet on iOS.',
    heroVisual: {
      base: 'flywheel-04',
      frame: 'studio-frame',
      width: 1200,
      height: 800,
      alt: 'SubX Player Export to Anki screen sending a Spanish and English subtitle line with trimmed audio clip to a flashcard'
    },
    guideHeading: '5-Step Mobile Sentence-Mining Workflow',
    guideSub:
      'Build high-retention immersion flashcards directly from your local media library on phone or tablet.',
    steps: [
      {
        num: 'Step 1',
        title: 'Open Your Own Movie, Anime Episode, or Podcast',
        body: 'Browse device folders on Android or open from your imported library on iOS—any local video or audio file supported by libmpv works offline. Note that Anki export applies to text subtitle tracks. Bitmap tracks (Blu-ray PGS, DVD, DVB) display on screen but cannot be listed as text, and the separate YouTube Practice tab is not part of Anki export.'
      },
      {
        num: 'Step 2',
        title: 'Enable Stacked Dual Subtitles (or Generate Missing Captions On-Device)',
        body: 'Turn on your target-language text subtitle track above your native translation (60+ free offline languages, or 130+ online languages with SubX+ where only subtitle text is sent and videos stay on your device). If subtitles are missing, download a free or SubX+ language-specific speech model once and generate cleaner captions on-device.'
      },
      {
        num: 'Step 3',
        title: 'Spot an i+1 Sentence & Isolate It',
        body: 'Tap any line in the text subtitle list to seek straight to that moment for free (with a free preview of previous, next, and repeat). With SubX+, lock tricky exchanges with Subtitle A–B Repeat or double-tap / Android volume-button seek.'
      },
      {
        num: 'Step 4',
        title: 'Export the Bilingual Line + Audio Clip (SubX+)',
        body: 'With SubX+, Android users tap Export to send the target sentence, translation, and trimmed audio clip directly into AnkiDroid. On iOS, SubX+ shares the subtitle text and audio clip through the native iOS Share Sheet into your flashcard app. You can also create free SubX Clips with burned-in text.'
      },
      {
        num: 'Step 5',
        title: 'Review in Spaced Repetition with Real Context',
        body: 'Because every card carries native speaker audio from a scene you actually enjoyed, recall is faster and listening comprehension improves alongside vocabulary.'
      }
    ],
    parityNote: {
      android: 'On Android 10.0+, SubX+ provides direct one-tap AnkiDroid export with target text, translation, and trimmed audio clips, alongside folder browsing and Picture-in-Picture.',
      ios: 'On iOS/iPadOS 15.5+, SubX+ shares subtitle text and trimmed audio clips via the native iOS Share Sheet; creating SubX Clips with burned-in text is free.'
    },
    faqs: [
      {
        q: 'Can I export video audio clips directly to Anki on Android?',
        a: 'Yes. With SubX+ (one-time lifetime purchase) on Android 10.0+, you can export bilingual text subtitle lines together with trimmed audio clips directly to AnkiDroid.'
      },
      {
        q: 'How does sentence mining work on iPhone and iPad?',
        a: 'On iOS and iPadOS 15.5+, SubX+ lets you share subtitle text and trimmed audio clips via the native iOS Share Sheet into your study app, while creating SubX Clips with burned-in text is free.'
      },
      {
        q: 'Can I mine sentences from videos that don’t have subtitle files?',
        a: 'Yes. When subtitles are missing, download a local speech model once and generate captions on-device via sherpa-onnx, then mine directly from the generated text lines.'
      },
      {
        q: 'Does Anki export work on Blu-ray PGS subtitles or YouTube Practice?',
        a: 'No. Translation, line-seek, and Anki export apply to text subtitle tracks (bitmap Blu-ray PGS/DVD/DVB tracks play on screen but cannot be listed as text), and the separate YouTube Practice tab is not part of Anki export.'
      }
    ],
    related: [
      'guides/shadowing-practice',
      'compare/language-reactor-mobile-alternative',
      'features/ai-subtitle-generator'
    ]
  },

  {
    route: 'guides/shadowing-practice',
    tier: 2,
    kind: 'guide',
    sectionName: 'Guides',
    breadcrumbName: 'Shadowing Practice Guide',
    title: 'Shadowing & Auto-Pause Video Player on Mobile: SubX',
    description:
      'Practice active listening & shadowing on iOS & Android with SubX Player: free Reading Mode, plus SubX+ Subtitle-Based Navigation & A–B Repeat.',
    eyebrow: 'Active Listening Guide · iOS & Android',
    h1: 'How to Practice Shadowing with Movies, Anime & Podcasts on Mobile',
    answerFirst:
      'Shadowing (repeating native speech aloud line by line) builds pronunciation, rhythm, and listening speed fast. SubX Player includes free tap-to-seek and full-screen Reading Mode, plus one-time SubX+ Subtitle-Based Navigation (Auto Pause, Auto Repeat, and Auto Skip), Subtitle A–B Repeat, and Android volume-button seek.',
    heroVisual: {
      base: 'scene-04',
      frame: 'cinema-frame',
      width: 1600,
      height: 893,
      alt: 'SubX Player playing Corner_Table_E05.mkv, two men talking at a dusk café table with stacked English and German dual subtitles for mobile shadowing'
    },
    guideHeading: '4-Step Mobile Shadowing Routine in SubX Player',
    guideSub:
      'Turn any 10-minute scene or podcast segment into a focused pronunciation and listening drill.',
    steps: [
      {
        num: 'Step 1',
        title: 'Pick Native Audio You Enjoy & Tune Clarity with 10-Band EQ',
        body: 'Open a local movie, anime episode, or podcast (or a video in the online YouTube Practice tab). Use the built-in 10-band per-video equalizer to boost vocal frequencies if background music is loud.'
      },
      {
        num: 'Step 2',
        title: 'Jump to Any Line Free & Turn On Subtitle-Based Navigation (SubX+)',
        body: 'Tap any text subtitle line to seek for free and try the free preview of previous, next, and repeat. With SubX+, pair clean on-device AI captions with Subtitle-Based Navigation (Auto Pause, Auto Repeat, and Auto Skip) so playback pauses, repeats, or skips automatically for hands-free shadowing.'
      },
      {
        num: 'Step 3',
        title: 'Drill Fast Phrases with Subtitle A–B Repeat (SubX+)',
        body: 'When a character speaks too fast, set Point A on the starting subtitle line and Point B on the ending line using Subtitle A–B Repeat (SubX+) to loop that exact exchange until your ear catches every syllable.'
      },
      {
        num: 'Step 4',
        title: 'Switch to Reading Mode for Focused Audio-Only Shadowing',
        body: 'Activate Reading Mode (included free) for a distraction-free, full-screen dual-subtitle view with audio-only playback, ideal for commuting or repeating an entire episode transcript cleanly.'
      }
    ],
    parityNote: {
      android: 'Reading Mode and tap-to-seek are free on Android 10.0+; SubX+ adds Subtitle-Based Navigation (Auto Pause, Auto Repeat, Auto Skip), Subtitle A–B Repeat, double-tap seek, and Android volume-button seek.',
      ios: 'Reading Mode (with device rotation), tap-to-seek, and 10-band per-video EQ are free on iOS/iPadOS 15.5+; SubX+ adds Subtitle-Based Navigation (Auto Pause, Auto Repeat, Auto Skip), Subtitle A–B Repeat, and double-tap seek.'
    },
    faqs: [
      {
        q: 'What is Subtitle A–B Repeat in SubX Player?',
        a: 'Subtitle A–B Repeat (SubX+) lets you loop playback precisely from the start of one text subtitle line to the end of another, far more accurate than scrubbing a timeline manually.'
      },
      {
        q: 'Are Reading Mode and line-seek included in the free version of SubX?',
        a: 'Yes. Reading Mode and tapping a text subtitle line to seek are included in the 100% ad-free Free Forever tier, along with a free preview of previous, next, and repeat controls.'
      },
      {
        q: 'Can I shadow podcasts and audiobooks that don’t have subtitles?',
        a: 'Yes. Open your local audio file in SubX, download a local speech model once, and generate missing captions on-device.'
      },
      {
        q: 'Can I keep shadowing lines for later review?',
        a: 'Yes. Creating SubX Clips with burned-in text is free (clip styling with SubX+), and SubX+ lets you export bilingual text lines and audio to AnkiDroid on Android or via Share Sheet on iOS.'
      }
    ],
    related: [
      'guides/anki-sentence-mining-mobile',
      'features/dual-subtitle-player',
      'features/ai-subtitle-generator'
    ]
  },

  {
    route: 'features/url-video-player-subtitles',
    tier: 2,
    kind: 'feature',
    sectionName: 'Features',
    breadcrumbName: 'URL & Stream Video Player',
    title: 'Online Video Player from URL with Subtitles: SubX',
    description:
      'Play direct video URLs and M3U/M3U8 streams on iOS & Android (connection required) with dual subtitles, 60+ offline & 130+ online translation.',
    eyebrow: 'Direct URL & M3U8 Streaming · iOS & Android',
    h1: 'Play Online Video URLs & M3U8 Streams with Dual & AI Subtitles',
    answerFirst:
      'SubX Player plays direct video URLs and M3U/M3U8 playlists on iOS and Android (internet connection required) using its 100% ad-free libmpv engine. Attach stacked dual text subtitles, translate across 60+ free offline or 130+ SubX+ online languages (subtitle text only; streams and files are never uploaded), or generate missing captions on-device.',
    heroVisual: {
      base: 'scene-03',
      frame: 'cinema-frame',
      width: 1600,
      height: 1073,
      alt: 'SubX Player playing Bamboo_Mist_E03.mkv, a samurai on a lantern-lit misty bamboo bridge with stacked Japanese and English dual subtitles'
    },
    highlightsHeading: 'Built for Network Streams Without Losing Subtitle Intelligence',
    highlightsSub:
      'Paste a direct media link or open an M3U/M3U8 playlist while connected and watch with full cinema controls and dual-language captions.',
    cards: [
      {
        title: 'Direct Video URL & M3U / M3U8 Playlists',
        body: 'Stream direct video links and HLS M3U/M3U8 playlists on mobile (internet connection required) using libmpv, with playlist ordering and smooth seeking.'
      },
      {
        title: 'Stacked Dual Subtitles & Offline/Online Translation',
        body: 'Attach local text subtitles to any stream and translate across 60+ free offline languages on-device or 130+ online languages with SubX+ (subtitle text only; streams and files are never uploaded).'
      },
      {
        title: 'On-Device AI for Missing Captions',
        body: 'When a stream lacks captions, speech models download once and transcribe locally on your device. Video files are never uploaded.'
      },
      {
        title: 'Chromecast with Dual Subtitles',
        body: 'Cast streamed videos via Chromecast to your TV while keeping stacked dual subtitles visible and synchronized.'
      },
      {
        title: '10-Band EQ, Background Audio & Android PiP',
        body: 'Keep lectures, interviews, or foreign broadcasts running smoothly in background audio on both platforms, plus floating Picture-in-Picture on Android.'
      },
      {
        title: 'Zero Ads & No Account Required',
        body: 'Unlike web-based URL players packed with redirect popups, SubX Player is a native 100% ad-free app on Google Play and the Apple App Store.'
      }
    ],
    parityNote: {
      android: 'Supports direct video URLs and M3U/M3U8 streaming (connection required) on Android 10.0+ with libmpv decoding, Picture-in-Picture, dual subtitles, and Chromecast.',
      ios: 'Supports direct video URLs and M3U/M3U8 streaming (connection required) on iOS 15.5+ and iPadOS 15.5+ with dual subtitles, 10-band EQ, and Chromecast.'
    },
    faqs: [
      {
        q: 'Can SubX Player play online video URLs with external subtitles?',
        a: 'Yes. Paste a direct video URL or open an M3U/M3U8 stream in SubX Player (requires an internet connection), then load external SRT, ASS/SSA, VTT, or LRC text subtitles, or display stacked dual subtitles with 60+ free offline or 130+ SubX+ online translation (subtitle text only; streams and files are never uploaded).'
      },
      {
        q: 'Does URL streaming work on both Android and iOS?',
        a: 'Yes. Direct URL and M3U/M3U8 stream playback with dual subtitles works on Android 10.0+ and iOS/iPadOS 15.5+ when connected to the internet.'
      },
      {
        q: 'Is URL playback free and ad-free in SubX Player?',
        a: 'Yes. Direct URL and M3U/M3U8 playback, stacked dual subtitles, 60+ offline translation languages, tap-to-seek, Reading Mode, and the 10-band equalizer are included in the 100% ad-free Free Forever tier.'
      },
      {
        q: 'Can I also play local downloaded videos offline?',
        a: 'Yes. SubX Player plays local libraries offline (Android browses device folders; iOS uses an imported library or opens files directly) alongside online URL and M3U/M3U8 streams.'
      }
    ],
    related: [
      'features/dual-subtitle-player',
      'features/ai-subtitle-generator',
      'compare/mx-player-alternative'
    ]
  }
];
