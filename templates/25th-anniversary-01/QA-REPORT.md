# QA Report — `25th-anniversary-01` ("Moonlit Platinum")

**Test URL:** `http://127.0.0.1:4174/`  
**Verification Date:** December 19, 2026  
**Final Verdict:** **PASS** across Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`430×932`, `390×844`, `375×812`).

---

## 1. Visual & Functional Checklist

| Check | Status | Verified Result |
|---|---|---|
| Console & Network | **PASS** | `0` console errors, `0` failed network requests (`HTTP 200`), `0` broken images (`naturalWidth > 0`), all 9 local WOFF2 fonts present (`0` CDN dependencies). |
| Static Integrity | **PASS** | 8/8 JS files pass `node --check`, 37/37 asset paths exist, 186/186 DOM IDs match `index.html`. |
| Opening Ritual (Screen 1) | **PASS** | Midnight-sapphire velvet curtains, carved sapphire/silver 3D doors aligned at center seam, crystal chandelier, clean white-rose/orchid cascade, glowing `25 · A & R` seal, high-contrast bold `TAP TO OPEN INVITATION` button. |
| Hero (Screen 2) | **PASS** | Full-bleed twilight glass conservatory, twin chandeliers, height-capped swag (zero overlap across all 5 viewports), animated SVG calligraphy stroke draw-on (`Ananya & Rohan`). |
| 25 Years Medallion (Screen 3) | **PASS** | Crystal ballroom background (duplicate center chandelier removed), interactive 3D flipping medallion (`25 SILVER YEARS` ↔ `2001 THE BEGINNING`). |
| Invitation & Scratch Foil (Screen 4) | **PASS** | Tonal shift into luminous pearl conservatory, stationery plaque, brushed-silver scratch foil reveal, immediate `Reveal Date` button removal on reveal, `.ics` + Google Calendar links. |
| Our Journey (Screen 5) | **PASS** | Moonlit marble garden walkway, continuous scroll-drawn silver timeline weaving 6 milestone compositions (`2001 → 2026`). |
| Celebrations (Screen 6) | **PASS** | Gala terrace background, 4 arched event cards, side chandeliers spaced cleanly outward on desktop & hidden `<900px` for zero collision on tablet/mobile. |
| Venue & Dress Code (Screen 7) | **PASS** | White-marble moonlit fountain pavilion with animated water shimmer, Google Maps + click-to-call, interactive 5-swatch Moonlit Platinum attire palette. |
| Countdown & Gallery (Screen 8) | **PASS** | Live ticking 3D split-flap countdown (`56 Days : 21 Hours : 07 Mins : 28 Secs` toward `14 Feb 2027`), draggable photo stack, framed grid, full-screen Lightbox (`Escape`/arrows/close, duplicate year fixed). |
| RSVP & Keepsake Pass (Screen 9) | **PASS** | Form validation, attendance toggle, guest stepper, event/dietary pills, stamped Platinum Keepsake Pass (`#SJ25-xxx`), honest local preview notice + WhatsApp RSVP button + optional `endpointUrl` POST. |
| Wishes & Starry Finale (Screen 10) | **PASS** | Twinkling starry balcony finale, Moonlit Wishes guestbook (`localStorage` + optional `endpointUrl`), Share on WhatsApp, Copy Link, instant `Replay Opening`, `Designed by Invitivals` (`44px` tap target clear of FABs). |
| Responsive / Zero Overflow | **PASS** | `0` horizontal overflow at `1440×900`, `768×1024`, `430×932`, `390×844`, and `375×812`. |
| Floating Controls | **PASS** | Fixed full-perimeter `48×48` `.auto-ring` SVG progress ring, clean bottom-right Chapter Menu & Music equalizer toggle, mobile footer padding clears all FABs. |

---

## 2. Issues Caught in Pass 1 & Fixed Before Pass 2

1. Oversized Hero floral swag overlapping badge/calligraphy on `1440×900` & `768×1024` → height-capped + `translate`/`rotate` decoupled from GSAP parallax.
2. White pocket holes & dark blotches on `floral-swag-top.webp` → re-extracted with strict neutral flat-pocket BFS (`lum>=251, sat<=4, area>=220`) and zero dark edge-burn.
3. Low contrast sheen over `.btn-platinum` labels → darkened bold text (`#081326`, `z-index: 2`) over subtle `soft-light` sweep (`z-index: 1`).
4. Misaligned `18×18` auto-scroll progress ring → fixed `.fab > svg:not(.auto-ring)` CSS specificity.
5. `Replay Opening` delayed invisibility → moved `1.55s` delay solely onto `.opener.is-opened` + instant `.is-resetting` door restore.
6. Duplicate center chandelier on Screen 3 & tablet chandelier collision on Screen 6 → removed Screen 3 duplicate, pushed Screen 6 chandeliers outward, hid `<900px`.
7. Hard seams & abrupt RSVP curtain bottoms → updated dark↔pearl blend gradients and added vertical mask-image fade on `.rsvp-curtain`.
8. Mobile FAB overlap on `Designed by Invitivals` & `Replay Opening` → increased `.scene-finale` bottom padding (`136px` mobile) + `44px` min tap height on credit & scroll cue.
9. Lightbox duplicate `(2001)` year + lingering `Reveal Date` button + static `00` post-event countdown → deduplicated year, hid button with `display:none`, updated demo date to `Sunday, 14 February 2027` (with updated `og-cover.jpg`).

---

## 3. Remaining Limitations & Notes
- **Demo Photography & Copy:** All couple details (`Ananya & Rohan Mehta`), venue (`The Crescent Pavilion, Udaipur`), WhatsApp number (`+91 98200 00000`), and sample wishes are placeholder demo data configured in `invitation-config.js`.
- **No Server Database Included:** By design, `rsvp.endpointUrl` and `wishes.endpointUrl` are empty strings (`""`), so RSVPs show an honest local keepsake pass + WhatsApp delivery link, and wishes save in browser `localStorage`. Set either URL to connect a live Formspree / Google Apps Script / API endpoint.
- **Audio File Weight:** `moonlit-platinum-theme.wav` (3.1 MB) is uncompressed PCM stereo WAV generated locally without `ffmpeg` for 100% copyright-free originality; it uses `preload="metadata"` so it does not block page paint. Clients may optionally replace it with a smaller licensed `.mp3` (~600–900 KB) in `invitation-config.js`.
- **Mobile Opener First-Frame Decode:** At `390×844` on an uncached cold reload, decorative curtains/swag/chandelier finish decoding within ~0.5–1s before snapping fully crisp.
- **Screenshots Archive:** Saved in [`research/screenshots/`](./research/screenshots/) (desktop `1440×900`, tablet `768×1024`, mobile `390×844` & `375×812`).

---

## 4. Pass 3 Final Craft Polish (Verified December 20, 2026)

During post-delivery visual review of all remaining screenshots, 4 additional refinements were applied and re-verified live on `http://127.0.0.1:4174/`:

1. **Hero SVG Calligraphy Spacing:** Expanded `viewBox` from `0 0 780 190` → `0 0 780 236` (`Ananya` `y=74`, `&` `y=132`, `Rohan` `y=206`) — eliminated `&` touch on descenders/ascenders across desktop and mobile.
2. **Global `[hidden] { display: none !important; }` Fix:** Author `.rsvp-form { display: grid; }` had overridden native `[hidden]` after RSVP submit — now `#rsvp-form` disappears cleanly and only the stamped **Silver Keepsake Pass** (`#SJ25-578`) is displayed.
3. **Crisp Dark↔Pearl Seams:** Replaced soft hazy gray horizontal fades on `.scene__seam--top-pearl` / `--bot-pearl` with refined `2px` brushed-silver hairline rules.
4. **Pause / Resume Animations Toggle (`#motion-btn`):** Added a discreet sparkle FAB button alongside Menu and Music (matching best-in-class accessibility seen in `vidhant-harshita-wedding` / `vihaan-anaya-wedding`), wired to CSS `animation-play-state`, `SilverParticles`, and `SilverButterflies`.
5. **Expanded Screenshot Coverage:** Captured and visually confirmed **Screen 5 (Our Journey 2001/2006/2012 timeline)**, **Screen 7 (Venue Fountain & 5 Dress-Code Swatches)**, and **Screen 8 (Photo Stack & 3×2 Gallery Grid)**, plus `375×812` & `390×844` 3-FAB cluster spacing (`0` overlap, `0` overflow).

---

## 5. v2 Ground-Up 5-Plane Redesign QA (Verified December 20, 2026)

Rebuilt after feedback that v1 felt flat and basic past the opener. Replaced flat/glass sections with 5 physical depth planes, continuous vertical filigree borders, blind-embossed cotton-rag stationery, GSAP 3.15.1 ScrollTrigger parallax & 3D medallion rotation, carved hollow marble arch, mechanical unrolling scroll, fairy-light hanging garland, 4 distinct-mood event folios + full-screen illustrated modal, 4 interactive chime lanterns, silk ribbon dress-code swatches, pearl-beaded countdown arches, asymmetrical non-duplicate scrapbook collage, cotton-rag underline reply card → serrated-notch platinum ticket, wax-sealed wishes ribbon releasing butterflies, and moonlit lakeside finale.

| Check | Status | Verified Result (`http://127.0.0.1:4174/`) |
|---|---|---|
| Console & Network | **PASS** | `0` console errors, `0` page errors, `0` failed network requests (`HTTP >= 400`). |
| Static Verification (`verify_static.py`) | **PASS** | 8/8 JS files pass `node --check`, 44/44 asset refs exist, 9/9 local WOFF2 fonts exist, 196/196 DOM IDs match `index.html`. |
| Horizontal Overflow | **PASS** | `0` overflow across all 5 viewports: `1440×900` (`1424.67px`), `768×1024` (`752.67px`), `430×932` (`414.67px`), `390×844` (`374.67px`), `375×812` (`360px`). |
| Screen 1 — Opener & Sculpted Wax Seal | **PASS** | Re-extracted `silver-wax-seal.webp` removes baked right/center shadow; `25 / A & R` sits centered inside smooth laurel disc across desktop & mobile. |
| Screen 2 — Carved Marble Hero Arch | **PASS** | Hollow `marble-silver-arch.webp` frames `Ananya & Rohan` with `ink-write` reveal, vivid conservatory, clear top-left orchid clearance, and zero pillar clipping on `390×844` / `375×812`. |
| Screen 3 — Ballroom & 3D Medallion | **PASS** | Flips cleanly on tap (`25 · SILVER YEARS · 2001 – 2026` ↔ `2001 · THE FIRST VOW · A & R`). |
| Screen 4 — Mechanical Royal Scroll & Foil | **PASS** | Auto-unrolls (`is-unrolled`), copy clears corner flourishes, full-height un-squashed brushed silver scratch foil (`62.67px` on `390px`/`375px`), roller finials stay inside silver margin ribbons, `Reveal Date` unveils `Sunday · 14 February 2027`. |
| Screen 5 — Hanging Memories Garland | **PASS** | Scalloped fairy-light SVG cord bulbs sit directly ON the wave curve; `‹ Earlier` / `Later ›` scroll cleanly; bottom-left lily clears all card body text on desktop & mobile. |
| Screen 6 — 4 Event Folios & Modal | **PASS** | Distinct pearl/mist/sapphire/alabaster arched folios; clicking Folio II (`Silver Vow Renewal`) opens/closes full-screen illustrated `#event-modal`. |
| Screen 7 — Chime Lanterns & Silk Ribbons | **PASS** | Full-bleed moonlit fountain courtyard with 4 clickable lanterns (`is-ringing` + toast + Web Audio chime); silk ribbon tail swatches update `#ribbon-tip`. |
| Screen 8 — Pearl Countdown & Scrapbook | **PASS** | Live ticking beaded arches (`56d 06h 56m 29s` → `28s`); 6 distinct non-duplicate photos (couple promenade, rings, coupe tower, cake, candlelit coupes, conservatory table); wrapping mobile captions with zero `...`; Lightbox closes on `Escape`. |
| Screen 9 — Reply Card & Platinum Ticket | **PASS** | Wax seal clears `GUEST FULL NAME *` and `PHONE / WHATSAPP`; submitting hides `#rsvp-form` and renders crisp serrated-notch `.platinum-ticket` (`#SJ25-425`) on desktop & tablet with zero `mask-composite` corner artifacts. |
| Screen 10 — Wishes Ribbon & Finale | **PASS** | Submitting a wish prepends a wax-sealed note slip (`3 -> 4`) and releases a butterfly upward; clean moonlit balustrade finale with FAB clearance on `390×844`; `#motion-btn`, `#menu-btn`, and instant `#replay-btn` all verified. |

### v2 Visual Fixes Applied After Live Pass 1
1. Re-extracted `silver-wax-seal.webp` cleanly from source JPG using edge-aware gradient flood-fill + strictly bounded navy ribbon V-gap clearing; shifted `25 / A & R` to `top: 28.5%` inside smooth laurel disc.
2. Fixed `.scrap-print > img:not(.scrap-sprig)` specificity so the corner lily no longer stretched over `mem-04-couple.webp`, and allowed Polaroid captions to wrap cleanly on mobile.
3. Tuned mobile Hero arch width & inner text box (`55%`) so `THE SILVER JUBILEE · 25` and `SUNDAY, 14 FEBRUARY 2027` fit completely inside the marble pillars on `390×844` and `375×812`.
4. Added `flex-shrink: 0; min-height: 62px;` on `.scroll-scratch`, tightened mobile scroll typography/insets, and gave `.royal-scroll-wrap` horizontal clearance inside `.margin-ribbon`.
5. Increased `.hanging-frame` bottom padding (`48px`) and shrunk `.hanging-frame__sprig` (`78px`) so corner lilies clear all copy.
6. Increased `.reply-card` top padding (`clamp(92px, 12vw, 112px)`) so the seal ribbon clears the first input row.
7. Tucked `.dof-branch--tl/--tr` outward (`width: clamp(128px, 16vw, 232px)`) so Hero foreground orchids clear hanging pearl jhumars.

### Minor Non-Blocking Observations (Honest Notes)
- On narrow `390×844` opener (`v2-mobile-390-opener.png`), `Silver Jubilee` spans slightly across the carved door scrollwork (remains legible due to crisp white script).
- The smaller decorative wax seal atop `#rsvp-form` intentionally omits text (`25 / A & R`) to keep the form header airy.
- As in v1, `rsvp.endpointUrl` / `wishes.endpointUrl` default to `""` (honest local preview + WhatsApp handoff), and `moonlit-platinum-theme.wav` is 3.1 MB uncompressed PCM stereo WAV (`preload="metadata"`).
- **v2 Screenshot Archive:** 29 curated captures saved in [`research/screenshots/`](./research/screenshots/) (`v2-desktop-*.png`, `v2-tablet-*.png`, `v2-mobile-390-*.png`, `v2-mobile-375-*.png`).

---

## 6. v3 Room-Dolly, Real Petals, Tap-Playable Scroll/Folio & Clear Controls (Verified December 20, 2026)

Upgraded specifically around walking *into* the room on entry, lush falling/roaming real rose petals, tap-playable & replayable paper mechanics, unmistakable bottom controls, and a critical `prefers-reduced-motion` fix.

| Check | Status | Verified Result (`http://127.0.0.1:4174/`) |
|---|---|---|
| Root-Cause Motion Fix | **PASS** | Host Windows/Chrome had `prefers-reduced-motion: reduce` enabled, silently suppressing all petals, butterflies, dolly zoom, scroll unroll, folio flip, GSAP, and auto-scroll. Moved motion control to the explicit in-app **`Ambient Petals & Motion: On/Off`** drawer toggle (`body.motion-paused`). |
| Console / Network / Overflow | **PASS** | `0` console/page errors, `0` failed requests (`50` HTTP 200), `0` horizontal overflow at `1440×900`, `768×1024`, `430×932`, `390×844`, and `375×812`. |
| Walk-Through Room Dolly + Shower | **PASS** | At `~780ms`, carved doors swing wide (`±112°`) & push forward past the camera (`scale 1→1.56`) while courtyard pulls in (`0.92→1.04`), marble arch emerges (`0.76→1.0`), 3-piece ice-silver butterflies take flight, and ~15+ curled white rose petals shower down from the top. |
| Roaming Petals on Dark & Pearl | **PASS** | `petal-1..5.webp` (~3 KB each) tumble in 3D with dual-contrast shadows visibly across midnight sapphire vistas, unrolling scroll parchment, and the bright embossed scrapbook collage. |
| Tap-Playable & Replayable Scroll | **PASS** | Starts **rolled shut** (`25 / OPEN` seal + `TAP SEAL TO UNROLL`); no auto-unroll on scroll. Tapping unrolls parchment with curling shadow sheen, DPR-sharp un-stretched scratch foil (`266.7×106.7px` desktop, `176.8×62.7px` on `390px`), and `ROLL UP & REPLAY` rolls it cleanly shut (`124.7px` clearance above bottom pills on `390×844`). |
| Bi-Fold Paper Event Folio | **PASS** | Left-spine 3D fold on desktop/tablet (`rotateY(-172°)`) and top-hinged tent fold on mobile (`rotateX(172°)`). Fixed Chromium `opacity` flattening so the inside face of the swinging cover renders **opaque ivory-lined stationery with spine shadow** (`0` mirrored text bleed-through). |
| Clear Bottom Floating Pills | **PASS** | Replaced confusing arrow/sparkle icons with labeled **`Scroll` / `Pause`** (Play/Pause inside progress ring; verified `+87px` live scroll in `1.2s`), **`Sound` / `Mute`**, and **`Menu`** (`Ambient Petals & Motion: On/Off` inside drawer). |
| Extra Polish | **PASS** | Added `25 / A & R` monogram on RSVP wax seal, darkened mobile opener vignette behind `Silver Jubilee`, removed `6–8px` Section 3 diamond peek below `390×844` Hero, and added varied GSAP `ScrollTrigger` entrances with `clearProps: "transform"`. |
| **v3 Screenshot Archive** | **PASS** | 10 curated live action captures in [`research/screenshots/`](./research/screenshots/) (`v3-desktop-*.png`, `v3-mobile-390-*.png`). |

---

## 7. v4 Polish Pass: Pure Floral Loop, Double-Gatefold Folio, Paid Auto-Scroll, Glows & Foley (Verified December 20, 2026)

| Check | Status | Verified Result (`http://127.0.0.1:4174/`) |
|---|---|---|
| Console / Network / Overflow | **PASS** | `0` console/page errors, `0` failed requests (`50` HTTP 200), `0` horizontal overflow at `1440×900`, `768×1024`, `390×844`, and `375×812`. |
| Static Integrity (`verify_static.py`) | **PASS** | 8/8 JS OK, 49/49 asset refs, 9/9 local WOFF2 fonts, 207/207 DOM IDs matched. |
| Infinite Loop = Flowers & Butterflies Only | **PASS** | Removed permanent white `mote` dots from `particles.js`; burst sparkles/dots decay cleanly within `~1.0–1.7s` (zero lingering dots over `Moonlit Gala Dinner` or Hero). |
| Symmetric Double-Gatefold Folio | **PASS** | Replaced off-screen left-hinged cover with two matched embossed-paper flaps (`.gf-flap--l` / `.gf-flap--r`) parting smoothly from center seam inside the modal frame (`0` mirroring, `0` clipping). Mobile `390×844` fits `Google Maps`, `Google Calendar`, and `Save .ICS` with `28px` bottom padding. |
| Paid Auto-Scroll Auto-Start & Modal Pause | **PASS** | `features.autoScrollOnEnter: true` auto-engages `2.6s` after entry dolly (`scrollY`: `0 → 54 → 170`, `+116px` in `1.2s`). Freezes cleanly while `.event-modal.is-open` (`4806 → 4806`, `delta = 0px`). |
| SVG Play/Pause & Sound Icon Swap Fix | **PASS** | Caught `SVGElement` lacking `.hidden` JS property; replaced with CSS state rules + `setAttribute`/`removeAttribute("hidden")`. Confirmed `||` **Pause** icon + `PAUSE` and Speaker-with-waves ↔ Speaker-with-X icons swap cleanly. |
| Glowing Bulbs, Halos & Tap Ripples | **PASS** | Added warm-ivory `<radialGradient>` bulb halos + twinkle on Screen 5's garland cord, blooming halos on chandeliers/jhumars, breathing rim glow on the `25` medallion bezel, and moonlight tap-glow ripples. |
| Local Procedural Foley (`audio.js`) | **PASS** | Zero external downloads: wax snap → wooden palace door whoosh/creak → D-major chime, linen paper rustle (scroll/folio), silver coin clink (medallion), foil-brush whisper, wax-stamp thud (RSVP ticket), and soft silk button clicks — all muted cleanly by `Sound` / `Mute`. |
| **v4 Screenshot Archive** | **PASS** | 6 curated live captures in [`research/screenshots/`](./research/screenshots/) (`v4-desktop-*.png`, `v4-mobile-390-gatefold-fit.png`). |

---

## 8. v5 Grounded Hero Pillars, Grand Typography, Side-Lane Petals & Manual Auto-Scroll (Verified December 20, 2026)

| Check | Status | Verified Result (`http://127.0.0.1:4174/`) |
|---|---|---|
| Console / Network / Overflow | **PASS** | `0` console/page errors, `0` failed requests (`50` HTTP 200), `0` horizontal overflow at `1440×900` (`1424.67px`), `768×1024` (`752.67px`), `430×932` (`414.67px`), `390×844` (`374.67px`), and `375×812` (`360px`). |
| Grounded Marble Pillars (Desktop) | **PASS** | Both marble plinth bases sit flush on the full-width dark-sapphire marble terrace plinth (`y=16..862px`), `0` bottom gap, `0` bottom diamond peek. |
| Grounded Marble Pillars (Tablet) | **PASS** | Fixed inherited `justify-content: center` → `justify-content: flex-end` on `.hero-p3-grounded`; plinths sit flush on the terrace (`y=136..986px`). |
| Grounded Symmetric Pillars (Mobile) | **PASS** | Fixed flex overflow left-shift with `position: absolute; left: 50%; transform: translateX(-50%); width: 114vw; bottom: 52px;`; **both left & right fluted marble pillars frame the edges symmetrically** and plant flush into the `64px` dark terrace on `390×844` and `375×812`. |
| Larger Hero Names & Clear Ribbon | **PASS** | `Ananya & Rohan` (`clamp(3.0rem, 13.5vw, 3.95rem)` mobile / `clamp(3.9rem, 7.6vw, 5.65rem)` desktop) & `SUNDAY, 14 FEBRUARY 2027` read crisp and unclipped; `.margin-ribbon` hides on Hero (`[false, false]`) and fades back in cleanly once scrolled past Hero (`[true, true]` on `#events`). |
| Side-Lane Petals Only | **PASS** | Infinite ambient petals (`20–38px` curled white rose sprites, zero dust specks) drift strictly along left (`0–21%` desktop / `0–16%` mobile) & right edges; center names, scroll, and folios remain spotless while 3-piece ice-silver butterflies roam freely across the entire screen. |
| Manual-Only Auto-Scroll | **PASS** | `features.autoScrollOnEnter: false`; `scrollY = 0` after `4.0s` post-entry on `1440×900`, `390×844`, and `375×812`, bottom-left pill starts as `▶ Scroll` with no entry banner toast. Manual click advances `0 → 113px` in `1.25s` and swaps to `|| Pause`. |
| **v5 Screenshot Archive** | **PASS** | 5 curated live captures in [`research/screenshots/`](./research/screenshots/) (`v5-desktop-02-hero-grounded.png`, `v5-desktop-06-events-clean.png`, `v5-tablet-768-hero-grounded.png`, `v5-mobile-390-hero-grounded.png`, `v5-mobile-375-hero-grounded.png`). |
