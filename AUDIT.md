# Invitivals Template System — Phase 1 Technical & Visual Audit

**Audit Date:** December 19, 2026  
**Scope:** `https://invitivals.com/` + all **25 reference template URLs** (14 Hindu, 7 Muslim, 4 Sikh) — **26 / 26 URLs returned HTTP 200** with zero blocks or CAPTCHAs.  
**Verification Method:** Automated DOM/CSS/JS/bundle analysis of every URL (plus linked stylesheets & scripts for Vite bundles) paired with live visual inspection in headless browser at mobile (`412×840`) and desktop (`1280×800`) viewports on 4 benchmark pages (`invitivals.com/`, `nandini-satyam-wedding`, `dr-mohammed-nihal-nooha`, and `sikh-heritage-sage`).

---

## 1. Executive Summary & Tech Stack Architecture

Invitivals does **not** use WordPress, Elementor, Webflow, or heavy React/Next.js bundles. Every invitation is built as a **bespoke, lightweight, mobile-first static experience** engineered to load fast on mobile connections inside WhatsApp's in-app browser:

| Architecture Pattern | Count (of 26) | Representative Templates |
| :--- | :---: | :--- |
| **Multi-file Static HTML / CSS / JS** | 13 | `aashna-sanket-celebrations`, `sanket-aashna-wedding`, `karan-rhythm-wedding-only`, `ram-mandir-wedding`, `govindarao-marriage`, `showcase/gulzar`, `zayd-amina-nikah`, `nikah-lubna-azeem`, `shifa-umair-family-wedding`, `ankita-kaushik-wedding`, `vihaan-anaya-wedding`, `vidhant-harshita-wedding`, `invitivals.com` |
| **Vite Module Bundle (Vanilla JS + modular CSS)** | 12 | `nandini-satyam-wedding`, `anirudh-sreya-groom`, `lokesh-akansha-wedding`, `dr-snehal-dr-rushikesh-wedding`, `gangesh-swejal-wedding`, `lakshmi-saicharan-engagement`, `dr-mohammed-nihal-nooha`, `arif-zuha-wedding`, `maham-azeem-nasir-hussain-nikah`, `amandeep-ishpreet-wedding`, `sikh-heritage-sage`, `prabhdeep-manpreet-wedding-only` |
| **Single-file Inline HTML / CSS / JS** | 1 | `rr-wedding-26nov` |

### Shared Studio Utilities Discovered
- **`_fit/v1/fit.js`** (2.8 KB) — Shared viewport/card scaling helper for consistent mobile framing across devices.
- **`credit.js`** (3.4 KB) — Shared subtle `Designed by Invitivals` footer credit.
- **`invitation-config.js` / `config.js`** — Centralized client configuration object enabling rapid name/date/venue/event customization (`showcase/gulzar`, `shifa-umair-family-wedding`, `vihaan-anaya-wedding`, `ankita-kaushik-wedding`, `vidhant-harshita-wedding`).
- **`opening-state.js` & `palace-entrance.css` / `motion.css` / `recording.css`** — Modular opener state handling and motion choreography.
- **Zero-bloat motion:** Native CSS `@keyframes`, `IntersectionObserver` scroll reveals, `requestAnimationFrame` ambient petal/sparkle loops, HTML5 `<canvas>` scratch-card foil date reveals, and `Lenis` smooth scroll on 2 storybook templates (`ram-mandir-wedding`, `zayd-amina-nikah`).

---

## 2. Feature & Metadata Frequency Across All 26 URLs

| Feature / Capability | Frequency | Notes |
| :--- | :---: | :--- |
| Interactive Opener (doors, envelope, seal, veil) | **26 / 26** | Universal signature moment; doubles as audio unlock gesture |
| Lazy / WebP Optimized Media | **26 / 26** | Illustrated WebP plates + transparent cutout layers |
| Complete Open Graph (`og:title`, `og:image`, `theme-color`) | **26 / 26** | Engineered for crisp WhatsApp link preview cards |
| WhatsApp Share / Direct RSVP (`wa.me`) | **22 / 26** | Primary sharing & family response channel |
| `prefers-reduced-motion` Accessibility Support | **21 / 26** | Respects system motion settings |
| Live Countdown Timer | **20 / 26** | Graceful day-of / post-event fallback message |
| RSVP Flow | **18 / 26** | Guest stepper, event pills, WhatsApp or inline confirmation |
| Wishes / Guestbook / Blessings | **18 / 26** | Name + blessing message submission |
| Story / Timeline / Family Lineage | **18 / 26** | Couple or multi-generation family presentation |
| Ambient Petals / Sparkles / Floating Particles | **13 / 26** | Subtle depth without hurting mobile performance |
| Google Maps Directions Links | **13 / 26** | One-tap `maps.app.goo.gl` / Google Maps venue actions |
| HTML5 Audio / Music Player | **12 / 26** | Triggered cleanly after first user tap + mute/pause control |
| `.ics` Calendar Download | **12 / 26** | Native Apple/Outlook/Android calendar import |
| Google Calendar Quick Link | **11 / 26** | `calendar.google.com/calendar/render?action=TEMPLATE` |
| Interactive Scratch-Card Canvas Date Reveal | **10 / 26** | High-delight signature interaction on modern templates |
| Photo Gallery + Lightbox | **6 / 26** | Featured tile + responsive grid viewer |
| Click-to-Call Host Actions (`tel:`) | **6 / 26** | Family coordination convenience |
| Web Share API / Copy Link | **4 / 26** | Native share sheet with clipboard fallback |
| `localStorage` Persistence | **4 / 26** | Preserves guestbook/RSVP preview state |

---

## 3. Design Families & Visual System

### Typography Pairings (Google Fonts Frequency)
1. **`Cormorant Garamond`** (18/26) — Core editorial serif for names, dates, italic subtitles, and body prose.
2. **`Cinzel`** (10/26) — Regal uppercase display serif for headings, monograms, and section eyebrows.
3. **`Great Vibes`** (6/26) & **`Pinyon Script`** (5/26) & **`Alex Brush`** (3/26) — Flowing calligraphic accents for hero openers and closing sign-offs.
4. **`Playfair Display`** (5/26) & **`Marcellus`** (1/26) & **`DM Sans`** (1/26) — Clean editorial headings and crisp UI labels/buttons.
5. **Regional Scripts:** `Noto Serif Devanagari` (5/26), `Noto Serif Telugu` (2/26), `Noto Sans Telugu` (1/26), `Amiri` (2/26), `Noto Nastaliq Urdu` (1/26), `Noto Serif Gurmukhi` (1/26).

### Reusable Color-Token Families Observed
| Family | Key CSS Tokens / Hex | Used In |
| :--- | :--- | :--- |
| **Royal Maroon & Antique Gold** | `--maroon: #651522 / #7c1d2c`, `--ivory: #f7ebd2`, `--gold: #b88932` | `nandini-satyam`, `anirudh-sreya`, `gangesh-swejal`, `dr-snehal-dr-rushikesh`, `prabhdeep-manpreet` |
| **Ivory & Brushed Gold Scroll** | `--ivory: #fff5e5`, `--gold: #a9782d`, `--maroon: #702a32`, `--rose: #e9b5ae` | `aashna-sanket-celebrations`, `sanket-aashna-wedding`, `karan-rhythm`, `lokesh-akansha`, `lakshmi-saicharan`, `maham-azeem` |
| **Sage & Sandstone Heritage** | `--sage: #89977a`, `--olive: #59664c`, `--ivory: #f5f0e5`, `--sandstone: #c4a987` | `sikh-heritage-sage`, `ankita-kaushik`, `vihaan-anaya`, `vidhant-harshita` |
| **Emerald / Teal Mughal** | `--ink: #174b49 / #1d3b2f`, `--gold: #a78851 / #c9a24f`, `--cream: #f6e8d2` | `arif-zuha-wedding`, `showcase/gulzar` |
| **Plum / Mauve Silk & Pearl** | `--ink: #4a1f35 / #7b2a4e`, `--cream: #fbf1ea`, `--gold: #d8b36a / #a9812e` | `dr-mohammed-nihal-nooha`, `nikah-lubna-azeem` |
| **Velvet Wine & Dark Gold** | `#2a0508 / #3a0b18`, `--gold: #f3d596 / #d9b26a`, `--cream: #f4dfc3` | `rr-wedding-26nov`, `shifa-umair-family-wedding` |
| **Royal Navy & Ivory** | `--navy: #1b2a52`, `--ivory: #f3e9d2`, `--cream: #fbf5e7` | `amandeep-ishpreet-wedding` *(Creativals credit)* |
| **Warm Terracotta Storybook** | `#5f250f`, `#fff0e1`, `#b5551d` | `ram-mandir-wedding`, `zayd-amina-nikah` |
| **Temple Crimson & Gold (Telugu)** | `#64151c`, `#e5c875`, `#c69a3a` | `govindarao-marriage` |

### Visual Craft Signature
- **Layered Plates + Transparent Cutouts:** Instead of flat boxed cards, templates stack textured backgrounds (`paper-texture.webp`, `satin.webp`, `hero-arch.webp`) with hanging decorative layers (`floral-canopy.webp`, `corner-floral.webp`, `jhumar.webp`, `bell.webp`, `garland.webp`, `diya`, `khanda`, `divider.webp`).
- **Two Framing Modes:**
  - *Portrait Card Stage* (`450–480px` centered column on warm backdrop on desktop) — used by `nandini-satyam`, `dr-mohammed-nihal-nooha`, `ram-mandir`, `zayd-amina`.
  - *Full-Bleed Responsive Editorial* — used by `sikh-heritage-sage` (2-col hero on desktop, centered sections below).
- **Floating Control Pattern:** Minimal bottom-left **auto-scroll toggle**, bottom-right **quick chapter menu** + **music play/pause toggle** with animated equalizer bars.

---

## 4. Complete 26-URL Inspection Matrix

| # | Category | Slug | Architecture | Key Features Verified |
| :-: | :--- | :--- | :--- | :--- |
| 1 | Main | `/` | Multi-file Static | 7-moment guest journey, 29-design showcase carousel, pricing, FAQ, WhatsApp CTAs, `Marcellus` + `Cormorant Garamond` |
| 2 | Hindu | `nandini-satyam-wedding` | Vite Module | Maroon double doors + Ganesha wax seal, 12 sections, family lineage, timeline, Pheras arch, RSVP, wishes, auto-scroll, menu |
| 3 | Hindu | `anirudh-sreya-groom` | Vite Module | Royal maroon/gold skin twin (`Cinzel`, `Cormorant Garamond`, `Pinyon Script`), countdown, RSVP, story |
| 4 | Hindu | `aashna-sanket-celebrations` | Multi-file Static | Ivory/gold scroll, `intro.mp4` + `music.mp3`, scratch card, ICS + Google Calendar, RSVP, wishes, click-to-call, `credit.js` |
| 5 | Hindu | `sanket-aashna-wedding` | Multi-file Static | Multi-day Hindu ceremony counterpart to #4 with full Google Calendar day links & WhatsApp host buttons |
| 6 | Hindu | `rr-wedding-26nov` | Single-file HTML | Deep wine envelope opener (`envelope.webp`), gallery lightbox, scratch card, ICS + GCal, wishes, single-file deploy |
| 7 | Hindu | `lokesh-akansha-wedding` | Vite Module | `opening-la-v2.mp4`, layered `bell.webp` & `ganesha.webp`, scratch card, ICS + GCal, wishes |
| 8 | Hindu | `dr-snehal-dr-rushikesh-wedding` | Vite Module | Burgundy/gold (`Great Vibes`), animated butterfly/sway keyframes, gallery, dress code, wishes |
| 9 | Hindu | `ram-mandir-wedding` | Multi-file Static | Illustrated temple double-doors (`temple-door-left/right.webp`), Lenis smooth scroll, storybook letter unfold |
| 10 | Hindu | `vihaan-anaya-wedding` | Multi-file Static | Olive/cream/rose config-driven (`invitation-config.js`), jhumar decor, butterfly flight keyframes, RSVP, wishes |
| 11 | Hindu | `ankita-kaushik-wedding` | Multi-file Static | Sage/gold config-driven, illustrated elephant & sprig door reveal (`door-l`/`door-r`), canvas confetti, maps, RSVP |
| 12 | Hindu | `karan-rhythm-wedding-only` | Multi-file Static | Ivory/gold scroll family, `intro.mp4`, scratch card, ICS + GCal, maps, click-to-call, `credit.js` |
| 13 | Hindu | `govindarao-marriage` | Multi-file Static | Telugu `కళ్యాణ శుభలేఖ` (`Noto Serif Telugu`), door reveal, bell swing & diya glow keyframes, scratch card, maps |
| 14 | Hindu | `gangesh-swejal-wedding` | Vite Module | Maroon/gold family (`nandini-satyam` engine), hero-arch, countdown, RSVP, story |
| 15 | Hindu | `lakshmi-saicharan-engagement` | Vite Module | Telugu engagement (`opening-lc.mp4`), scratch card, ICS + GCal, maps, wishes |
| 16 | Muslim | `dr-mohammed-nihal-nooha` | Vite Module | Mauve silk envelope + `NN` seal + opening film, 5 stacked pearl-satin plates, Bismillah calligraphy, ICS, glowing countdown |
| 17 | Muslim | `arif-zuha-wedding` | Vite Module | Emerald/gold Mughal (`Amiri`, `Noto Nastaliq Urdu`), double doors, scratch card, gallery, wishes, RSVP |
| 18 | Muslim | `showcase/gulzar` | Multi-file Static | Teal/gold palace entrance (`palace-entrance.css`), lantern sway, config-driven (`invitation-config.js`), ICS, RSVP |
| 19 | Muslim | `zayd-amina-nikah` | Multi-file Static | Terracotta storybook doors (`Nikah-Door-Wall.webp`), Lenis scroll, gallery, wishes, RSVP, GCal |
| 20 | Muslim | `nikah-lubna-azeem` | Multi-file Static | Plum/gold (`Marcellus`, `Amiri`), `auto.js` auto-scroll, wax seal, mosque backdrop, scratch card, ICS + GCal |
| 21 | Muslim | `maham-azeem-nasir-hussain-nikah` | Vite Module | Cream/champagne foil Nikah, hanging garlands, ICS, countdown, RSVP |
| 22 | Muslim | `shifa-umair-family-wedding` | Multi-file Static | Dark velvet/gold (`config.js`), curtain settle keyframes, butterfly layer, ICS, maps, wishes |
| 23 | Sikh | `amandeep-ishpreet-wedding` | Vite Module | Royal navy/ivory (`khanda.webp`), ICS, gallery, wishes, RSVP, story *(older Creativals credit)* |
| 24 | Sikh | `sikh-heritage-sage` | Vite Module | Sage/olive heritage doors + Khanda seal, full-bleed responsive split hero, scratch card, journal chapters, gallery, WhatsApp RSVP |
| 25 | Sikh | `prabhdeep-manpreet-wedding-only` | Vite Module | Burgundy/gold (`Noto Serif Gurmukhi`), butterfly/sway motion, countdown, click-to-call |
| 26 | Sikh | `vidhant-harshita-wedding` | Multi-file Static | Cream/olive/rose config-driven (`invitation-config.js`), scratch card, maps, RSVP, wishes, click-to-call |

*(Note: On `sikh-heritage-sage`, `assets/intro-video.mp4` aborted in the browser network panel, falling back smoothly to the poster/door reveal — an important reminder to always provide graceful poster/CSS door fallbacks.)*

---

## 5. Invitivals Reusable Template Blueprint (For All 28+ Upcoming Templates)

To scale rapidly across **25th/50th/1st/Standard Anniversaries, Hindu & Muslim Baby Showers, Gujarati & Marathi Weddings, Housewarmings, and ongoing Hindu/Muslim/Sikh Weddings**, every new template should share this clean, zero-dependency structure:

```text
templates/<category-slug>/
├── index.html                  # Semantic HTML + complete WhatsApp OG/Twitter meta tags
├── invitation-config.js        # SINGLE source of truth (names, dates, events, palette, assets, toggles)
├── styles/
│   ├── tokens.css              # Design tokens (:root palette, typography, spacing, foil gradients)
│   └── main.css                # Responsive portrait-stage layout, ornate arches, cards & motion
├── scripts/
│   ├── app.js                  # Renders config, doors, scratch card, countdown, RSVP, wishes, gallery, share
│   └── calendar.js             # Generates valid .ics downloads & Google Calendar links
└── assets/
    ├── art/                    # Cohesive hero arch, venue arch, floral canopy, paper texture
    ├── gallery/                # Curated high-res editorial frames
    ├── audio/                  # Optional local ambient music (user-gesture triggered only)
    └── og-cover.jpg            # 1200×630 WhatsApp preview image
```

### Signature 7-Beat Conversion Flow (Matched to Invitivals Homepage)
1. **Receive the link** → Dedicated `og:image`, `og:title`, `og:description`, `theme-color`.
2. **Tap the seal** → Tactile double-door / envelope / curtain opener that unlocks ambient audio.
3. **Read the blessing & names** → Hero arch artwork, monogram crest, cultural blessing, editorial typography.
4. **Uncover the date & timeline** → Scratch-card foil reveal + milestones / family hosts / structured event cards.
5. **One tap for directions & calendar** → Venue spotlight, Google Maps pill, `.ics` + Google Calendar actions.
6. **RSVP & warm wishes** → Accessible inline form with stepper + WhatsApp RSVP + guestbook persistence.
7. **Replay & forward** → Share on WhatsApp, Copy Link, Replay Opener, subtle studio credit.

### Improvements Our Blueprint Introduces Over Older Templates
- **100% single-file config (`invitation-config.js`)** across *every* template (eliminating hardcoded HTML edits for new clients).
- **Zero broken video fallbacks:** Pure CSS 3D double-door choreography + layered artwork loads instantaneously with no `intro.mp4` abort risk.
- **Complete accessibility:** Semantic landmarks, keyboard navigation (gallery lightbox `Escape` / arrows, scratch card button fallback), `≥44px` tap targets, strong contrast, and `prefers-reduced-motion`.
- **Self-contained local assets:** All artwork, textures, icons, and audio live inside `assets/` — zero fragile hotlinks or watermarks.
