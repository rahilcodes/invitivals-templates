# Customization Guide — 25th Silver Jubilee ("Moonlit Platinum")

You do **not** need to touch any CSS or complex JavaScript to create an invitation for a new couple. Almost every single piece of text, photo, color, date, toggle, and link is controlled from **one single file**:

`invitation-config.js`

---

## 1. Quick Start for a New Client (5 Minutes)

1. **Duplicate the folder** `templates/25th-anniversary-01/` and give it a client name (e.g., `meera-vikram-25th/`).
2. **Open `invitation-config.js`** in any plain text editor (Notepad, VS Code).
3. **Update the sections below** and save the file.
4. **Update the WhatsApp Link Preview Tags** in `index.html` (`<title>`, `og:title`, `og:description`, `og:image`, `twitter:title`) because WhatsApp reads those tags without running JavaScript.
5. **Replace `assets/og-cover.jpg`** with a `1200×630` preview image showing the new couple's names and date.

---

## 2. What You Can Change in `invitation-config.js`

### Couple Details (`couple`)
- `person1` / `person2`: First names shown in the animated calligraphy hero, opener, invitation plaque, and RSVP messages.
- `familyName`: Last name below the couple's names.
- `monogram`: Short seal letters (e.g., `"A & R"`).
- `anniversaryNumber`: Defaults to `"25"` — can even be adapted to `"10"`, `"15"`, `"30"`, etc.
- `startYear` / `endYear` / `yearRange`: Displayed on the spinning 3D medallion and hero.
- `eventDateISO`: Exact ISO date/time with timezone offset (e.g., `"2026-11-14T18:00:00+05:30"`). This powers both the **live countdown timer** and the **calendar links** automatically!

### Turn Features On or Off (`features`)
Set any option to `true` or `false`:
- `music` — Background piano/celesta music toggle
- `soundEffects` — Opening crystal chime and gentle UI ticks
- `butterflies` — Animated 3-piece ice-silver butterflies
- `particles` — Falling white petals & crystal stardust
- `scratchCard` — Brushed silver foil date reveal
- `countdown` — 3D split-flap countdown clock
- `gallery` — Draggable photo stack + framed grid + lightbox
- `rsvp` — RSVP form + stamped silver keepsake pass
- `wishes` — Moonlit Wishes guestbook wall
- `whatsappShare` — WhatsApp share button in the finale
- `autoScroll` — Cinematic film auto-scroll button

### Colors & Fonts (`theme`)
Change hex codes directly in `theme`:
- `sapphireDeep`, `sapphireMid`, `silver`, `silverBright`, `pearl`, `moonlight`, `candleWhisper`
- Swap `fontDisplay`, `fontScript`, or `fontSerif` if loading another local font in `assets/fonts/fonts.css`.

### Events (`events.items`)
Add, remove, or reorder gatherings! Each event needs:
`chapter`, `name`, `date`, `time`, `startISO`, `endISO`, `venue`, `address`, `attire`, `description`, `icon` (`"tea"`, `"rings"`, `"toast"`, or `"sun"`), and `mapUrl`.

### Couple & Gallery Photos (`gallery.items` and `journey.milestones`)
Drop the client's optimized photos (`.webp` or `.jpg`, ~1000–1400 px wide) into `assets/gallery/` and update each `src` / `image` path and `caption` / `alt`.

### Audio (`audio`)
Replace `assets/audio/moonlit-platinum-theme.wav` with any properly licensed `.mp3` or `.wav` track and update `audio.src`. Same for `audio.chimeSrc`.

### RSVP & Wishes Integration (`rsvp` & `wishes`)
- **WhatsApp RSVP:** Put the host's number with country code and **digits only** in `rsvp.whatsappNumber` (e.g., `"919820012345"`).
- **Optional Live Backend:**
  - Leave `rsvp.endpointUrl: ""` for honest local keepsake pass + WhatsApp delivery.
  - Paste a Formspree / Google Apps Script Web App URL into `rsvp.endpointUrl` (accepts JSON `POST`) to save responses server-side automatically.
  - Same for `wishes.endpointUrl`.

---

## 3. Keeping Performance Fast on WhatsApp Mobile
- Keep background scene images under **200 KB** (`.webp`).
- Keep gallery photographs around **1000–1200 px** wide and under **200 KB**.
- Test the final link on both an **iPhone (Safari)** and **Android (Chrome / WhatsApp WebView)** before sharing with guests.
