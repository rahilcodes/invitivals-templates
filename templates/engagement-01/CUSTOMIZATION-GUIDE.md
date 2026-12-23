# Noor-e-Sagai (`engagement-01`) — 2-Minute Client Customization Guide

Inspired by **`@everafter.ecards`**' signature tactile mobile web invitations:
- **Interactive "Pull the Pearl" cover** with a split emerald-and-gold **twin-peacock kundan medallion** (supports drag/pull OR tap, plus a `"Skip opening"` pill).
- **Full-bleed scenic hero card** with editorial serif + calligraphy script names, palace courtyard & lotus pond art, grounded twin peacocks, `Directions`, `Save to calendar`, and `RSVP` links.
- **Interactive extras:** Antique-gold **scratch-to-reveal** date card, pearl-thread **Our Story** timeline, click-to-open **Event Folio Modals** (Google Calendar + `.ics`), live **Countdown** with twin swans, silk **Dress Code swatches**, **Venue Maps & Copy Address**, **WhatsApp RSVP + Instant Pass**, **Blessings Wall**, drifting blush/jasmine **petals**, 3-piece **butterflies**, and a zero-download **Web Audio Santoor melody** toggle.

## Fast Delivery Checklist (for an urgent client!)

1. **Copy this folder** for your client (keep `templates/engagement-01/` clean as your master template).
2. **Edit `invitation-config.js`** (100% of names, dates, venues, events, WhatsApp number, and copy live here — zero hardcoded strings in `scripts/`):
   - `slug` — unique lowercase slug (e.g., `"meera-kabir-engagement"`).
   - `couple` — `partner1First`, `partner1Full`, `partner1Parents`, `partner2First`, `partner2Full`, `partner2Parents`, `monogram`, `hashtag`.
   - `cover.emblemText` — `"ॐ श्री गणेशाय नमः"`, `"ੴ"`, `"بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ"`, or `""` to hide.
   - `cover.videoSrc` *(optional)* — Drop a real 2–3s `.mp4` / `.webm` entrance video into `assets/video/` and set `"assets/video/entrance.mp4"`. Leave `""` to use the built-in 60 FPS **2.8s medallion split + camera zoom-through portal entrance**!
   - `hero` — `dateDisplay`, `timeDisplay`, `venueShort`, `tagline`.
   - `eventTime` — `startISO`, `endISO`, `calendarTitle`, `icsFilename`.
   - `events.items` — Ring Ceremony, Cocktail, Dinner (or keep just 1–2!).
   - `venue` — `heading`, `addressLine1`, `addressLine2`, `mapUrl`, `phoneDisplay`, `phoneTel`.
   - `rsvp.whatsappNumber` — **country code + digits only**, e.g. `"919820012345"` (set `""` for confirmation pass only).
   - `features.showGallery` — flip to `true` after dropping client photos into `assets/gallery/` and updating `gallery.items`.
3. **Update `<head>` preview tags in `index.html`** (lines 6–18: `<title>`, `description`, `og:title`, `og:description`, `og:image`, `twitter:*`). WhatsApp reads HTML without running JavaScript.
4. **Preview locally:**
   ```powershell
   $env:DEFAULT_TEMPLATE="engagement-01"; node serve.mjs
   ```
   Open `http://127.0.0.1:4173/`.
5. **Pre-send syntax check:**
   ```powershell
   Get-ChildItem scripts\*.js, invitation-config.js | ForEach-Object { node --check $_.FullName }
   ```
