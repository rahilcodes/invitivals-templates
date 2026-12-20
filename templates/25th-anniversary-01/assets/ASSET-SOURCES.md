# Asset Sources & License Ledger — `25th-anniversary-01`

All assets in this template are stored **locally inside `assets/`** — zero external hotlinks, zero watermarks, zero unverified copyrighted music.

## 1. Original Bespoke Generated Artwork (`assets/scenes/` & `assets/decor/`)
Generated specifically for **Moonlit Platinum — 25th Silver Jubilee** using the built-in Nano Banana image generation tool (`image-generator`), then processed locally into optimized `.webp` files via Python `PIL` 12.3.0 / `numpy` 2.5.4:

| Output File | Description | Processing Applied |
|---|---|---|
| `assets/decor/door-left.webp`, `door-right.webp` | Midnight sapphire & sterling silver carved double palace doors | Seam-detected vertical split (`x=431`) & WebP compression |
| `assets/decor/chandelier-crystal.webp` | Tiered platinum & cut-crystal chandelier | Luminance alpha extraction (69.5% transparent) + subtle cool-platinum shift |
| `assets/decor/floral-swag-top.webp` | Asymmetric ivory garden roses, white phalaenopsis orchids & silver-dollar eucalyptus cascade | Border-connected flood-fill white background removal (63.3% transparent) preserving inner white petals |
| `assets/scenes/scene-hero-courtyard.webp` | Twilight royal courtyard & glass-and-silver conservatory atrium | Resized 1344×756 WebP (118 KB) |
| `assets/scenes/scene-ballroom.webp` | Neoclassical crystal ballroom with mirrored arches & moonlight shafts | Resized 1344×756 WebP (130 KB) |
| `assets/scenes/scene-pearl-conservatory.webp` | Luminous pearl-ivory voile silk conservatory | Resized 1344×756 WebP (32 KB) |
| `assets/scenes/scene-moonlit-garden.webp` | Moonlit marble colonnaded garden walkway with fairy lights | Resized 1344×756 WebP (143 KB) |
| `assets/scenes/scene-gala-terrace.webp` | Twilight palace gala terrace & dining loggia over lake | Resized 1344×756 WebP (143 KB) |
| `assets/scenes/scene-venue-fountain.webp` | Grand white-marble palace pavilion & tiered moonlit fountain | Resized 1344×756 WebP (162 KB) |
| `assets/scenes/scene-starry-finale.webp` | Starry midnight balcony with chandeliers & crescent moon | Resized 1344×756 WebP (152 KB) |
| `assets/scenes/scene-gallery-salon.webp` | Soft silver-mist & pearl-blue silk salon backdrop (v1; unused in v2, replaced by `tex-pearl-embossed.webp`) | Original studio composite of `scene-ballroom` + `scene-pearl-conservatory` (25 KB) |
| `assets/scenes/scene-rsvp-salon.webp` | Intimate deep midnight-sapphire lounge backdrop (v1; unused in v2, replaced by draped sapphire curtains & cotton-rag stationery) | Original studio composite of `scene-gala-terrace` + `scene-starry-finale` (21 KB) |
| `assets/scenes/tex-pearl-embossed.webp` | Seamless blind-embossed cotton-rag white-rose & eucalyptus paper texture (**v2**) | Generated via Nano Banana, resized to 720×720 seamless tile (26 KB WebP) |
| `assets/decor/silver-border-ribbon.webp` | Continuous repeating vertical silver-filigree & white-orchid margin border (**v2**) | Generated via Nano Banana, background flood-fill cutout (128×1137 RGBA, 68 KB) |
| `assets/decor/marble-silver-arch.webp` | Hollow scalloped white-marble Corinthian arch with white roses & orchids (**v2 Hero Frame**) | Generated via Nano Banana, border + inner arch cutout (934×1235 RGBA, 110 KB) |
| `assets/decor/silver-scroll-full.webp`, `silver-scroll-foot.webp` | Mechanical unrolling pearl-parchment scroll with sapphire velvet rollers & braided tassels (**v2**) | Generated via Nano Banana, cutout & roller split at `y=809/918` (62 KB + 13 KB RGBA) |
| `assets/decor/silver-lantern.webp` | Glowing cut-crystal & sterling silver hanging lantern (**v2 Chime Lanterns & Sconces**) | Generated via Nano Banana, border flood-fill cutout (272×873 RGBA, 44 KB) |
| `assets/decor/silver-jhumar.webp` | Sterling-silver & pearl dome jhumar with white roses & teardrop crystal (**v2**) | Generated via Nano Banana, border flood-fill cutout (280×884 RGBA, 43 KB) |
| `assets/decor/orchid-spray-silver.webp` | Airy horizontal white orchid, sweet-pea & crystal-twig foreground spray (**v2 DOF Plane 4**) | Generated via Nano Banana, border flood-fill cutout (858×585 RGBA, 77 KB) |
| `assets/decor/silver-wax-seal.webp` | Sculpted antique sterling-silver laurel wax seal over navy & silver satin ribbons (**v2**) | Generated via Nano Banana, re-extracted with edge-aware gradient barrier + bounded navy V-gap cleanup (320×544 RGBA, 51 KB) |
| `assets/og-cover.jpg` | 1200×630 WhatsApp / Open Graph link preview card | Composited from `scene-hero-courtyard` with double platinum hairline & Georgia serif typography |

## 2. Studio-Owned Archive Elements (Recolored to Moonlit Platinum)
Reused exclusively from Invitivals' own internal studio template archive (`C:\Invitivals Templates\`) with zero client personal data:

| Output File | Internal Source | Transformation |
|---|---|---|
| `assets/decor/floral-corner-silver.webp` | `eternal-grace/ASSETS/Elements/floral-corner.webp` | Cool sterling-silver desaturation & moonlight tint |
| `assets/decor/floral-divider-top.webp` | `eternal-grace/ASSETS/Elements/floral-top-border.webp` | Recolored warm stems → brushed platinum |
| `assets/decor/floral-divider-bottom.webp` | `eternal-grace/ASSETS/Elements/floral-bottom-border.webp` | Recolored warm stems → brushed platinum |
| `assets/decor/floral-bouquet-silver.webp` | `eternal-grace/ASSETS/Elements/floral-bouquet-ivory.webp` | Cool silver-platinum botanical grade |
| `assets/decor/silver-filigree-divider.webp` | `eternal-grace/ASSETS/Ornaments/ornamental-divider.webp` | Recolored gold fleur-de-lis → sterling silver |
| `assets/decor/butterfly-{body,wing-l,wing-r}.webp` | `vihaan-anaya-wedding/assets/butterfly/butterfly-pink-*.png` | Recolored from pink → pearlescent ice-silver/moonlight |
| `assets/decor/curtain-{left,right}.webp` | `vihaan-anaya-wedding/assets/intro/curtain-{left,right}.png` | Remapped luminance curve → deep midnight sapphire velvet |
| `assets/decor/petal-{1..5}.webp` | `showcase/imperial-mughal/assets/petal{2,3,4,5,7}.webp` | Recolored to luminous pearl-ivory & moonlit-slate translucent curled rose petals (`2.5–3.5 KB` each; `petal-2.webp` alpha cleaned for dark navy) (**v3**) |

## 3. Demo Keepsake Gallery Photographs (`assets/gallery/`)
All demo photos are watermark-free, client-neutral, and replaceable via `invitation-config.js`:

| Output File | Source | Treatment |
|---|---|---|
| `assets/gallery/mem-01-rings.webp` | `templates/50th-anniversary-01/assets/gallery/gallery-01-rings.jpg` | Platinum-graded (gold bands → sterling silver/platinum) |
| `assets/gallery/mem-02-toast.webp` | `templates/50th-anniversary-01/assets/gallery/gallery-02-toast.jpg` | Platinum-graded crystal champagne coupes |
| `assets/gallery/mem-03-table.webp` | `templates/50th-anniversary-01/assets/gallery/gallery-03-table.jpg` | Platinum-graded ivory porcelain & silver flatware |
| `assets/gallery/mem-04-couple.webp` | Bespoke Nano Banana illustration (**v2**) | Indian couple (rear view) in pearl-ivory silver saree & midnight-sapphire bandhgala walking hand-in-hand along Udaipur lakeside marble promenade (1100×825, 109 KB) |
| `assets/gallery/mem-05-tower.webp` | Bespoke Nano Banana photo (**v2**) | Faceted crystal champagne coupe tower gleaming on silver mirror tray under moonlight (1100×825, 122 KB) |
| `assets/gallery/mem-06-cake.webp` | Bespoke Nano Banana photo (**v2**) | Three-tier pearl anniversary cake with white sugar orchids & silver leaf (1100×825, 98 KB) |
| `assets/gallery/mem-04-fountain.webp`, `mem-05-terrace.webp`, `mem-06-garden.webp` | v1 scene-derived gallery placeholders (**unused in v2**) | Replaced in v2 so no gallery card duplicates a background scene crop |

## 4. Audio Tracks (`assets/audio/`)
**100% original procedural synthesis** generated in Python (`numpy` + `wave`) — zero external samples, zero copyright restrictions, safe for commercial client use:
- `assets/audio/chime-open.wav` (327 KB, 3.8s stereo 22.05 kHz) — Crystalline celesta & harp glissando in D major with stereo Schroeder hall reverb.
- `assets/audio/moonlit-platinum-theme.wav` (3.1 MB, 36.0s seamless loop, stereo 22.05 kHz) — Felt piano, celesta sparkle, and airy string pad waltz progression in D major, reverb-tail folded for gapless looping.

> Clients may swap either path in `invitation-config.js` → `audio.src` / `audio.chimeSrc` for any licensed MP3/WAV track.

## 5. Typography (`assets/fonts/`) — SIL Open Font License
Bundled locally as WOFF2 (copied from Invitivals studio archive; zero Google Fonts CDN runtime calls):
- `Cinzel` (`cinzel-400-normal-1.woff2`)
- `Marcellus` (`marcellus-latin-400-normal.woff2`)
- `Cormorant Garamond` (400/600/700 normal + 400/600 italic)
- `Pinyon Script` (`pinyon-script-400-normal-5.woff2`)
- `DM Sans` (`dm-sans-400-normal-4.woff2`)

## 6. Vendor JavaScript Libraries (`assets/vendor/`)
- **GSAP 3.15.1** (`gsap.min.js`, 71 KB) & **ScrollTrigger 3.15.1** (`ScrollTrigger.min.js`, 43 KB) — Bundled locally from `showcase/imperial-mughal/js/vendor/` (GSAP standard free license via Webflow / https://gsap.com).
