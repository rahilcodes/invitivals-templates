# Invitivals Templates — Guide for Claude

This repository stores **reusable master digital invitation templates** for **Invitivals** (`https://invitivals.com/`). Every template is a self-contained, zero-CDN, mobile-first static site engineered to load fast inside WhatsApp's in-app browser.

## Current Templates
- `templates/25th-anniversary-01/` — **Moonlit Platinum (v5)**, 25th Silver Jubilee flagship master.
  - Read `templates/25th-anniversary-01/CUSTOMIZATION-GUIDE.md`, `QA-REPORT.md`, and `assets/ASSET-SOURCES.md` before making structural edits.
  - Local preview:
    - PowerShell: `$env:DEFAULT_TEMPLATE="25th-anniversary-01"; node serve.mjs` → `http://127.0.0.1:4173/`
    - macOS/Linux: `DEFAULT_TEMPLATE=25th-anniversary-01 node serve.mjs` → `http://127.0.0.1:4173/`
    - Or simply `node serve.mjs` → `http://127.0.0.1:4173/25th-anniversary-01/`

## Golden Workflow Rule
- **Never overwrite a master template in `templates/` for a single client order.** Create a branch (e.g., `client/<slug>`) or copy `templates/25th-anniversary-01/` to a new folder first.
- Keep all assets **100% local inside `assets/`** — zero Google Fonts links, CDN scripts, or external image hotlinks.

## Client Customization Checklist (`25th-anniversary-01`)
1. **Primary edits — `invitation-config.js`** (single source of truth):
   - `meta`, `theme`, `features`, `media`, `couple`, `opener`, `jubilee`, `invitation`, `journey.milestones`, `events.items`, `venue` (incl. `swatches`, `mapUrl`, `phone`), `countdown`, `gallery.items`, `rsvp`, `wishes`, `audio`, `closing`.
   - Keep `rsvp.whatsappNumber` as **country code + digits only** (e.g., `"919820012345"`).
   - Leave `rsvp.endpointUrl` and `wishes.endpointUrl` as `""` unless the client provides a live endpoint (never fake server submission).
   - Keep `features.autoScrollOnEnter: false` unless the client explicitly asks for auto-start scrolling.
2. **Static HTML tags — `index.html`** (WhatsApp & iMessage read HTML without running JS):
   - Lines `6–20`: `<title>`, `<meta name="description">`, `theme-color`, `og:title`, `og:description`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image`.
   - For production hosting, rename the card to `og-<slug>.jpg` (`1200×630` JPEG) and set an **absolute `https://`** URL in `og:image` and `twitter:image`.
   - Also update static fallback/accessibility labels if changing occasion/names/year: lines `50`, `63`, `70`, `88`, `111–125`, `165–172`, `212` (`25` / `OPEN`), `230–231`, `268`, `339` (`alt`), `369`, `439`, `495` (`25th Silver Jubilee · Admission Ticket`), `502–503` (`2027`, `#SJ25-001`), `556`, `640`.
3. **Known hardcoded strings in `scripts/`** (update when adapting client/year/milestone):
   - `scripts/app.js`:
     - Line `167`: `"silver-jubilee-25th.ics"`
     - Line `225`: `${activeEvent.name} — ... 25th`
     - Line `661`: ticket code prefix `#SJ25-`
     - Line `667`: stamp year `2027` inside `#pass-stamp`
     - Line `669`: `"25th Silver Jubilee"` inside RSVP WhatsApp message
     - Line `714`: `"25th Silver Jubilee"` inside Share WhatsApp message
   - `scripts/calendar.js`:
     - Lines `34`, `43`, `48`, `55`: fallback title, default `.ics` filename, `PRODID`, `UID`.
4. **Media swaps:**
   - Replace `assets/og-cover.jpg` (`1200×630` JPEG) and client photos in `assets/gallery/` (`1000–1200px` WebP, keep each `<= 180 KB`).
   - Legacy unused v1 files (safe to delete in a client copy, not referenced in v2/v5): `assets/scenes/scene-gallery-salon.webp`, `assets/scenes/scene-rsvp-salon.webp`, `assets/gallery/mem-04-fountain.webp`, `assets/gallery/mem-05-terrace.webp`, `assets/gallery/mem-06-garden.webp`.
   - `assets/audio/moonlit-platinum-theme.wav` is an uncompressed 3.0 MB loop (`preload="metadata"`); clients may swap to a lighter licensed `.mp3` via `audio.src`.

## v5 Design & Engineering Rules (Do Not Regress)
- **Grounded Hero pillars:** Left and right marble arch pillars must sit flush on the bottom sapphire terrace plinth at `1440×900`, `768×1024`, `390×844`, and `375×812`.
- **Margin filigree ribbons:** Hidden on Hero and faded in only after scrolling past (`body.past-hero`).
- **Ambient motion:** Infinite curled rose petals (`petal-1..5.webp`) stay strictly in the left/right side lanes (`0–21%` desktop / `0–16%` mobile) — zero floating dust dots. 3-piece butterflies roam freely.
- **Reduced motion:** Controlled explicitly via the in-app `Ambient Petals & Motion: On/Off` drawer toggle (`body.motion-paused`). Do **not** re-add `prefers-reduced-motion: reduce` kill-switches that hide animations on visitors' machines.
- **Floating controls:** Keep labeled `Scroll`/`Pause`, `Sound`/`Mute`, and `Menu` pills with `>= 44px` tap targets clear of `Designed by Invitivals`. Toggle SVG icons via `setAttribute("hidden", "")` / `removeAttribute("hidden")` (never `svg.hidden = true`).
- **Visibility rule:** Keep global `[hidden] { display: none !important; }` so RSVP confirmation hides `#rsvp-form` cleanly.
- **Visual craft:** Tap-playable rolled scroll, symmetric double-gatefold event folio modal, local procedural Web Audio foley, and **zero glassmorphism / heavy dark slabs**.

## Pre-Delivery QA Check
Before handing a client edit back:
- Run `node --check` on every `.js` file under `scripts/`.
- Confirm zero demo strings remain (`Ananya`, `Rohan`, `Mehta`, `Udaipur`, `The Crescent Pavilion`, `+91 98200 00000`, `919820000000`, `#SJ25-`).
- Confirm zero missing local asset/font paths, zero console errors, zero HTTP `>= 400` requests, and zero horizontal overflow at `1440×900`, `768×1024`, `390×844`, and `375×812`.
- Check that `.gitignore` rules are respected (never commit client secrets, `admin/`, `.zip` archives, or personal photos of unrelated clients).

## Example Prompt for Team Members
> Read `CLAUDE.md` and `templates/25th-anniversary-01/CUSTOMIZATION-GUIDE.md`. Create a client branch `client/<slug>` (do not edit `main`). Update `invitation-config.js`, static `<head>` OG/title tags in `index.html`, and the hardcoded lines listed in `CLAUDE.md` (`app.js` lines 167, 225, 661, 667, 669, 714 and `calendar.js` lines 34, 43, 48, 55) using these details: `<PASTE CLIENT DETAILS>`. Keep all v5 layout/motion rules intact and run `node --check` on all scripts.
