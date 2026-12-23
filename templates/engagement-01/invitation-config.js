/**
 * ============================================================================
 * INVITIVALS MASTER TEMPLATE — "NOOR-E-SAGAI" (ENGAGEMENT 01)
 * Inspired by luxury tactile Indian e-cards ("Pull the Pearl" split kundan
 * medallion reveal + golden-hour back-view couple scenic card).
 *
 * FAST CLIENT DELIVERY: Edit ONLY this file + <head> OG tags in index.html.
 * Zero hardcoded client strings live inside scripts/*.js.
 * ============================================================================
 */
window.INVITATION_CONFIG = {
  // Unique slug used for localStorage keys & .ics UID (keep lowercase-hyphenated)
  slug: "ananya-vihaan-engagement",

  meta: {
    title: "Ananya & Vihaan — Engagement Invitation",
    description: "Pull the pearl to unveil the engagement celebration of Ananya Sharma & Vihaan Malhotra · 14 February 2027, Udaipur.",
    themeColor: "#FBF3EE",
    brandCredit: "Designed by Invitivals",
    brandUrl: "https://invitivals.com/",
  },

  features: {
    autoScrollOnEnter: false, // Keep false unless client explicitly requests auto-scroll
    showPetals: true,
    showButterflies: true,
    showScratchCard: true,
    showStory: true,
    showEvents: true,
    showDressCode: true,
    showGallery: false, // Flip to true after adding client photos to assets/gallery/
    showRsvp: true,
    showBlessings: true,
    enableAudio: true,
  },

  couple: {
    partner1First: "Ananya",
    partner1Full: "Ananya Sharma",
    partner1Parents: "Daughter of Mrs. Meera & Mr. Rajesh Sharma",
    partner2First: "Vihaan",
    partner2Full: "Vihaan Malhotra",
    partner2Parents: "Son of Mrs. Kavita & Mr. Vikram Malhotra",
    ampersand: "&",
    monogram: "A & V",
    hashtag: "#AnanyaGotVihaand",
  },

  cover: {
    emblemText: "ॐ श्री गणेशाय नमः", // Leave "" to hide cultural header line
    showRingIcon: true,
    kicker: "AN ENGAGEMENT INVITATION",
    title: "The Engagement",
    subtitle: "Two hearts, one golden promise",
    pullPrompt: "Pull the pearl",
    skipLabel: "Skip opening",
    // Optional real 2-3s MP4/WebM entrance video! Drop file into assets/video/ & set path.
    // Leave "" to use the built-in 60 FPS 2.8s cinematic zoom-through portal entrance.
    videoSrc: "",
    videoPoster: "",
    entranceDurationMs: 2800,
  },

  hero: {
    kicker: "SAVE THE DATE",
    dividerLabel: "Engagement",
    dateDisplay: "14 February 2027",
    timeDisplay: "5:00 PM Onwards",
    venueShort: "The Oberoi Udaivilas, Udaipur",
    tagline: "An evening where forever quietly begins",
    primaryActions: {
      directionsLabel: "Directions",
      calendarLabel: "Save to calendar",
      rsvpLabel: "RSVP",
    },
  },

  // ISO timestamps (include timezone offset so countdown & calendar are exact)
  eventTime: {
    startISO: "2027-02-14T17:00:00+05:30",
    endISO: "2027-02-14T22:30:00+05:30",
    timezone: "Asia/Kolkata",
    calendarTitle: "Engagement Ceremony — Ananya & Vihaan",
    calendarDescription: "Join us to celebrate the engagement (Sagai) of Ananya Sharma & Vihaan Malhotra.",
    icsFilename: "ananya-vihaan-engagement.ics",
  },

  media: {
    paperTexture: "assets/scenes/tex-ivory-paper.webp",
    roseBouquet: "assets/decor/rose-bouquet.webp",
    roseSpray: "assets/decor/rose-spray.webp",
    sageSwag: "assets/decor/sage-white-swag.webp",
    jasmineCanopy: "assets/decor/jasmine-canopy.webp",
    peacockLeft: "assets/decor/peacock-left.webp",
    peacockRight: "assets/decor/peacock-right.webp",
    lotusArch: "assets/decor/lotus-arch.webp",
    lotusDivider: "assets/decor/lotus-divider.webp",
    palaceGarden: "assets/decor/palace-garden.webp",
    swanPond: "assets/decor/swan-pond.webp",
    monogramFrame: "assets/decor/monogram-medallion.webp",
    waxSeal: "assets/decor/lotus-wax-seal.webp",
    petals: [
      "assets/decor/petal-rose-2.webp",
      "assets/decor/petal-mogra.webp",
      "assets/decor/petal-rani-1.webp",
    ],
    butterfly: {
      body: "assets/decor/butterfly-body.webp",
      wingL: "assets/decor/butterfly-wing-l.webp",
      wingR: "assets/decor/butterfly-wing-r.webp",
    },
  },

  invitation: {
    kicker: "WITH BLESSINGS OF BOTH FAMILIES",
    heading: "A Joyful Beginning",
    message:
      "With full hearts and the cherished blessings of our parents, we joyfully invite you to celebrate the exchange of rings and the beginning of our forever together.",
    hostsFooter: "Warmly hosted by the Sharma & Malhotra Families",
  },

  scratch: {
    kicker: "A GOLDEN KEEPSAKE",
    heading: "Reveal Our Date",
    hint: "Brush the gold foil with your fingertip or tap to reveal",
    foilLabel: "SCRATCH TO REVEAL",
    revealButtonLabel: "Reveal Date",
    revealedKicker: "MARK YOUR CALENDAR",
    revealedDate: "Sunday, 14 February 2027",
    revealedDetail: "Ring Ceremony · 5:00 PM IST  ·  Muhurat 5:35 PM",
    revealedNote: "Followed by sundowner melodies & celebratory dinner",
  },

  story: {
    kicker: "OUR STORY",
    heading: "Little Moments, One Promise",
    milestones: [
      {
        date: "October 2022",
        title: "First Glance",
        text: "A rainy evening book launch in Jaipur where two strangers reached for the very same last cup of masala chai.",
      },
      {
        date: "March 2023",
        title: "Long Drives & Playlists",
        text: "Countless late-night drives, shared playlists, and conversations that effortlessly turned hours into minutes.",
      },
      {
        date: "August 2026",
        title: "She Said Yes",
        text: "Beneath a lantern-lit courtyard sky by Lake Pichola, one quiet question sealed the happiest yes of our lives.",
      },
      {
        date: "February 2027",
        title: "The Ring Ceremony",
        text: "And now, surrounded by everyone we adore, we gather to exchange rings and begin this next chapter.",
      },
    ],
  },

  events: {
    kicker: "ORDER OF CELEBRATION",
    heading: "The Evening Unfolds",
    items: [
      {
        id: "ring-ceremony",
        name: "Sagai & Ring Exchange",
        subtitle: "Traditional Blessings & Rings",
        date: "Sunday, 14 February 2027",
        time: "5:00 PM – 6:30 PM",
        startISO: "2027-02-14T17:00:00+05:30",
        endISO: "2027-02-14T18:30:00+05:30",
        venue: "The Courtyard Pavilion, Oberoi Udaivilas",
        attire: "Ivory, Blush Pink, Champagne or Pastel Ethnic",
        description:
          "Welcome marigold showers, traditional family blessings, tilak ceremony, and the exchange of rings overlooking the tranquil lake.",
      },
      {
        id: "sunset-cocktail",
        name: "Golden Hour Toast",
        subtitle: "Acoustic Music & Canapés",
        date: "Sunday, 14 February 2027",
        time: "6:30 PM – 8:00 PM",
        startISO: "2027-02-14T18:30:00+05:30",
        endISO: "2027-02-14T20:00:00+05:30",
        venue: "Lakeview Terrace",
        attire: "Festive Indo-Western or Formal Evening",
        description:
          "Raise a glass under twilight lanterns with live acoustic melodies, artisanal mocktails, and curated Rajasthani bites.",
      },
      {
        id: "celebratory-dinner",
        name: "Royal Engagement Dinner",
        subtitle: "Feast & Celebration",
        date: "Sunday, 14 February 2027",
        time: "8:00 PM Onwards",
        startISO: "2027-02-14T20:00:00+05:30",
        endISO: "2027-02-14T22:30:00+05:30",
        venue: "The Grand Darbar Hall",
        attire: "Same as ceremony · Comfortable festive wear",
        description:
          "A candlelit royal dinner celebrating both families coming together with heartfelt toasts, desserts, and dancing.",
      },
    ],
  },

  countdown: {
    kicker: "COUNTING DOWN",
    heading: "Until We Celebrate",
    labels: { days: "Days", hours: "Hours", minutes: "Mins", seconds: "Secs" },
    arrivedText: "Today we celebrate forever.",
  },

  dressCode: {
    kicker: "DRESS CODE & PALETTE",
    heading: "Soft Jewel & Pastel Grace",
    note: "We would love to see you in airy pastels, champagne gold, ivory silks, or rich emerald and ruby accents.",
    swatches: [
      { name: "Blush Rose", hex: "#E6B8B8" },
      { name: "Champagne Gold", hex: "#D6B77A" },
      { name: "Ivory Pearl", hex: "#F6EFE7" },
      { name: "Emerald", hex: "#1B5E47" },
      { name: "Crimson Wine", hex: "#8E283A" },
    ],
  },

  venue: {
    kicker: "THE SETTING",
    heading: "The Oberoi Udaivilas",
    addressLine1: "Haridasji Ki Magri, Mulla Talai",
    addressLine2: "Udaipur, Rajasthan 313001, India",
    mapUrl: "https://maps.google.com/?q=The+Oberoi+Udaivilas+Udaipur",
    phoneDisplay: "+91 98200 12345",
    phoneTel: "+919820012345",
    note: "Valet parking & golf-cart transfers are arranged at the grand arrival gate.",
  },

  gallery: {
    kicker: "KEEPSAKES",
    heading: "Captured Moments",
    items: [
      // Replace src with client engagement shoot photos when enabling features.showGallery
      { src: "assets/decor/palace-garden.webp", caption: "Where we gather at dusk" },
      { src: "assets/decor/swan-pond.webp", caption: "Two hearts, one serene promise" },
    ],
  },

  rsvp: {
    kicker: "KINDLY RESPOND",
    heading: "Will You Celebrate With Us?",
    subtitle: "Please confirm your presence by 31 January 2027 so we can welcome you warmly.",
    // Country code + digits ONLY (e.g. "919820012345"). Leave "" to show confirmation pass only.
    whatsappNumber: "919820012345",
    // Leave "" unless client gives a real Google Sheet/server endpoint (never fake submissions).
    endpointUrl: "",
    passPrefix: "NS27-",
    passYear: "2027",
    passTitle: "Engagement Invitation Pass",
    defaultGuests: "2",
    maxGuests: 8,
  },

  wishes: {
    kicker: "BLESSINGS & NOTES",
    heading: "Leave a Little Love",
    subtitle: "Write a wish for Ananya & Vihaan to treasure on their engagement day.",
    seeds: [
      {
        name: "Riya & Kabir Mehta",
        message: "Wishing you both a lifetime of laughter, gentle mornings, and endless adventures together!",
        time: "Warm wishes",
      },
      {
        name: "Dr. Meenakshi Nair",
        message: "May your hearts always stay as full as they are today. So thrilled to celebrate in Udaipur!",
        time: "Family blessing",
      },
    ],
  },

  closing: {
    kicker: "WITH ALL OUR LOVE",
    heading: "We Can’t Wait to See You",
    poem: "Come for the blessings, stay for the sunset, and leave with a piece of our joy.",
    shareLabel: "Share Invitation",
    shareMessage: "You are warmly invited to the Engagement of Ananya & Vihaan on 14 February 2027 in Udaipur.",
  },

  audio: {
    title: "Evening Santoor Melody",
    autoPromptOnOpen: true,
    volume: 0.24,
  },
};
