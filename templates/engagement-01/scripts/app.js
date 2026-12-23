/**
 * Noor-e-Sagai — Engagement Invitation App Controller
 * 100% config-driven (zero hardcoded client names/dates/venues in logic).
 */
(function () {
  const cfg = window.INVITATION_CONFIG;
  if (!cfg) return;

  const $ = (id) => document.getElementById(id);
  const setText = (id, value) => {
    const el = $(id);
    if (el && value !== undefined && value !== null) el.textContent = value;
  };
  const show = (el) => { if (el) el.removeAttribute("hidden"); };
  const hide = (el) => { if (el) el.setAttribute("hidden", ""); };

  let toastTimer = null;
  function showToast(msg) {
    const t = $("toast");
    if (!t) return;
    t.textContent = msg;
    show(t);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => hide(t), 2600);
  }

  /* ------------------------------------------------------------------------
     1. HYDRATE ALL TEXT & MEDIA FROM INVITATION_CONFIG
     ------------------------------------------------------------------------ */
  function hydrate() {
    document.title = cfg.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", cfg.meta.description);

    // Cover
    if (cfg.cover.emblemText) {
      setText("cover-emblem-deva", cfg.cover.emblemText);
    } else {
      hide($("cover-emblem-deva"));
    }
    if (!cfg.cover.showRingIcon) hide($("cover-ring-icon"));
    setText("cover-title", cfg.cover.title);
    setText("cover-kicker", cfg.cover.kicker);
    setText("cover-pull-prompt", cfg.cover.pullPrompt);
    setText("skip-cover-btn", cfg.cover.skipLabel);
    document.querySelectorAll("[data-monogram]").forEach((el) => {
      el.textContent = cfg.couple.monogram;
    });

    // Hero
    setText("hero-kicker", cfg.hero.kicker);
    setText("hero-p1", cfg.couple.partner1First);
    setText("hero-amp", cfg.couple.ampersand);
    setText("hero-p2", cfg.couple.partner2First);
    setText("hero-divider-label", cfg.hero.dividerLabel);
    setText("hero-date", cfg.hero.dateDisplay);
    setText("hero-time", cfg.hero.timeDisplay);
    setText("hero-venue", cfg.hero.venueShort);
    setText("hero-tagline", cfg.hero.tagline);
    setText("hero-directions-text", cfg.hero.primaryActions.directionsLabel);
    setText("hero-calendar-text", cfg.hero.primaryActions.calendarLabel);
    setText("hero-rsvp-text", cfg.hero.primaryActions.rsvpLabel);
    const dirLink = $("hero-directions-link");
    if (dirLink && cfg.venue.mapUrl) dirLink.href = cfg.venue.mapUrl;

    // Blessing card
    setText("inv-kicker", cfg.invitation.kicker);
    setText("inv-heading", cfg.invitation.heading);
    setText("inv-message", cfg.invitation.message);
    setText("inv-p1-full", cfg.couple.partner1Full);
    setText("inv-p1-parents", cfg.couple.partner1Parents);
    setText("inv-p2-full", cfg.couple.partner2Full);
    setText("inv-p2-parents", cfg.couple.partner2Parents);
    setText("inv-hosts-footer", cfg.invitation.hostsFooter);

    // Scratch card
    if (cfg.features.showScratchCard) {
      setText("scratch-kicker", cfg.scratch.kicker);
      setText("scratch-heading", cfg.scratch.heading);
      setText("scratch-hint", cfg.scratch.hint);
      setText("scratch-reveal-btn", cfg.scratch.revealButtonLabel);
      setText("scratch-revealed-kicker", cfg.scratch.revealedKicker);
      setText("scratch-revealed-date", cfg.scratch.revealedDate);
      setText("scratch-revealed-detail", cfg.scratch.revealedDetail);
      setText("scratch-revealed-note", cfg.scratch.revealedNote);
    } else {
      hide($("sec-scratch"));
    }

    // Story timeline
    if (cfg.features.showStory && cfg.story.milestones?.length) {
      setText("story-kicker", cfg.story.kicker);
      setText("story-heading", cfg.story.heading);
      const wrap = $("story-timeline");
      wrap.innerHTML = "";
      cfg.story.milestones.forEach((m) => {
        const card = document.createElement("article");
        card.className = "story-item";
        card.innerHTML = `
          <div class="story-date"></div>
          <h4 class="story-title"></h4>
          <p class="story-text"></p>
        `;
        card.querySelector(".story-date").textContent = m.date;
        card.querySelector(".story-title").textContent = m.title;
        card.querySelector(".story-text").textContent = m.text;
        wrap.appendChild(card);
      });
    } else {
      hide($("sec-story"));
    }

    // Events
    if (cfg.features.showEvents && cfg.events.items?.length) {
      setText("events-kicker", cfg.events.kicker);
      setText("events-heading", cfg.events.heading);
      const stack = $("events-stack");
      stack.innerHTML = "";
      cfg.events.items.forEach((ev) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "event-card";
        btn.innerHTML = `
          <div class="event-card-top">
            <h4 class="event-name"></h4>
            <span class="event-time-pill"></span>
          </div>
          <p class="event-sub"></p>
          <p class="event-venue-line"></p>
          <span class="event-more">View Details &amp; Calendar →</span>
        `;
        btn.querySelector(".event-name").textContent = ev.name;
        btn.querySelector(".event-time-pill").textContent = ev.time;
        btn.querySelector(".event-sub").textContent = ev.subtitle;
        btn.querySelector(".event-venue-line").textContent = ev.venue;
        btn.addEventListener("click", () => openEventModal(ev));
        stack.appendChild(btn);
      });
    } else {
      hide($("sec-events"));
    }

    // Countdown labels
    setText("cd-kicker", cfg.countdown.kicker);
    setText("cd-heading", cfg.countdown.heading);
    setText("cd-lbl-days", cfg.countdown.labels.days);
    setText("cd-lbl-hours", cfg.countdown.labels.hours);
    setText("cd-lbl-mins", cfg.countdown.labels.minutes);
    setText("cd-lbl-secs", cfg.countdown.labels.seconds);

    // Dress code swatches
    if (cfg.features.showDressCode && cfg.dressCode.swatches?.length) {
      setText("dress-kicker", cfg.dressCode.kicker);
      setText("dress-heading", cfg.dressCode.heading);
      setText("dress-note", cfg.dressCode.note);
      const row = $("swatch-row");
      row.innerHTML = "";
      cfg.dressCode.swatches.forEach((s) => {
        const el = document.createElement("div");
        el.className = "swatch-item";
        el.innerHTML = `<span class="swatch-dot" style="background:${s.hex}"></span><span class="swatch-name"></span>`;
        el.querySelector(".swatch-name").textContent = s.name;
        row.appendChild(el);
      });
    } else {
      hide($("sec-dress"));
    }

    // Venue
    setText("venue-kicker", cfg.venue.kicker);
    setText("venue-heading", cfg.venue.heading);
    $("venue-address").textContent = `${cfg.venue.addressLine1}\n${cfg.venue.addressLine2}`;
    $("venue-address").style.whiteSpace = "pre-line";
    $("venue-map-btn").href = cfg.venue.mapUrl;
    if (cfg.venue.phoneTel) {
      $("venue-phone-btn").href = `tel:${cfg.venue.phoneTel}`;
      $("venue-phone-btn").textContent = `Call ${cfg.venue.phoneDisplay}`;
    } else {
      hide($("venue-phone-btn"));
    }
    setText("venue-note", cfg.venue.note);

    // Gallery (optional)
    if (cfg.features.showGallery && cfg.gallery.items?.length) {
      show($("sec-gallery"));
      setText("gallery-kicker", cfg.gallery.kicker);
      setText("gallery-heading", cfg.gallery.heading);
      const grid = $("gallery-grid");
      grid.innerHTML = "";
      cfg.gallery.items.forEach((item) => {
        const b = document.createElement("div");
        b.className = "gallery-thumb";
        b.innerHTML = `<img src="${item.src}" alt="" loading="lazy" />`;
        b.querySelector("img").alt = item.caption || cfg.couple.monogram;
        grid.appendChild(b);
      });
    }

    // RSVP
    if (cfg.features.showRsvp) {
      setText("rsvp-kicker", cfg.rsvp.kicker);
      setText("rsvp-heading", cfg.rsvp.heading);
      setText("rsvp-subtitle", cfg.rsvp.subtitle);
      setText("pass-title", cfg.rsvp.passTitle);
      const sel = $("rsvp-guests");
      sel.innerHTML = "";
      const maxG = Number(cfg.rsvp.maxGuests || 6);
      for (let i = 1; i <= maxG; i++) {
        const opt = document.createElement("option");
        opt.value = String(i);
        opt.textContent = i === 1 ? "1 Guest" : `${i} Guests`;
        if (String(i) === String(cfg.rsvp.defaultGuests)) opt.selected = true;
        sel.appendChild(opt);
      }
    } else {
      hide($("sec-rsvp"));
    }

    // Wishes
    if (cfg.features.showBlessings) {
      setText("wishes-kicker", cfg.wishes.kicker);
      setText("wishes-heading", cfg.wishes.heading);
      setText("wishes-subtitle", cfg.wishes.subtitle);
      renderWishes();
    } else {
      hide($("sec-wishes"));
    }

    // Closing
    setText("closing-monogram", cfg.couple.monogram);
    setText("closing-kicker", cfg.closing.kicker);
    setText("closing-heading", cfg.closing.heading);
    setText("closing-poem", cfg.closing.poem);
    setText("closing-hashtag", cfg.couple.hashtag || "");
    const credit = $("brand-credit-link");
    if (credit) {
      credit.textContent = cfg.meta.brandCredit;
      credit.href = cfg.meta.brandUrl;
    }
    const shareUrl = `https://wa.me/?text=${encodeURIComponent(
      `${cfg.closing.shareMessage} ${window.location.href}`
    )}`;
    $("share-wa-btn").href = shareUrl;
    $("share-wa-btn").textContent = cfg.closing.shareLabel;

    // Menu header & links
    setText("menu-couple-title", `${cfg.couple.partner1First} & ${cfg.couple.partner2First}`);
    const navItems = [
      ["#sec-home", "Invitation"],
      ["#sec-invitation", "Blessings"],
      cfg.features.showScratchCard ? ["#sec-scratch", "Reveal Date"] : null,
      cfg.features.showStory ? ["#sec-story", "Our Story"] : null,
      cfg.features.showEvents ? ["#sec-events", "Celebrations"] : null,
      ["#sec-venue", "Venue & Maps"],
      cfg.features.showRsvp ? ["#sec-rsvp", "RSVP"] : null,
      cfg.features.showBlessings ? ["#sec-wishes", "Leave a Wish"] : null,
    ].filter(Boolean);

    const drawer = $("drawer-links");
    drawer.innerHTML = "";
    navItems.forEach(([href, label]) => {
      const a = document.createElement("a");
      a.className = "drawer-link";
      a.href = href;
      a.textContent = label;
      a.addEventListener("click", () => hide($("menu-modal")));
      drawer.appendChild(a);
    });
  }

  /* ------------------------------------------------------------------------
     2. SIGNATURE "PULL THE PEARL" + 2.8s CINEMATIC PORTAL ZOOM ENTRANCE
        Supports optional real MP4/WebM via cfg.cover.videoSrc OR built-in
        GPU-accelerated 60 FPS medallion split + camera zoom-through portal!
     ------------------------------------------------------------------------ */
  function initCoverUnlock() {
    const overlay = $("cover-overlay");
    const portalCamera = $("cover-portal-camera");
    const portalCore = $("medallion-portal-core");
    const portalFlash = $("portal-flash");
    const medLeft = $("medallion-left");
    const medRight = $("medallion-right");
    const coverHeader = $("cover-header");
    const coverHint = $("cover-hint-row");
    const coverVideo = $("cover-video");
    const pearlBtn = $("pearl-pull-btn");
    const pearlDangle = $("pearl-dangle");
    const skipBtn = $("skip-cover-btn");
    const replayBtn = $("replay-cover-btn");
    const heroHome = $("sec-home");
    const heroCopy = $("hero-copy");

    let opened = false;
    let dragging = false;
    let startY = 0;
    let movedY = 0;
    let activeTimeline = null;

    const hasVideo = Boolean(cfg.cover.videoSrc && cfg.cover.videoSrc.trim());
    if (hasVideo && coverVideo) {
      coverVideo.src = cfg.cover.videoSrc;
      if (cfg.cover.videoPoster) coverVideo.poster = cfg.cover.videoPoster;
    }

    function finalizeEnter(withScroll = true) {
      overlay.classList.add("is-dismissed");
      document.body.classList.remove("cover-locked");
      document.body.classList.add("past-cover");
      initScrollReveal();
      initParallaxChoreography();
      if (cfg.features.showScratchCard && !scratchReady) {
        initScratch();
      }
      if (withScroll && cfg.features.autoScrollOnEnter) startAutoScroll();
    }

    function playBuiltInCinemaZoom() {
      const hasGsap = typeof window.gsap !== "undefined";
      if (!hasGsap) {
        overlay.classList.add("is-opening");
        setTimeout(() => finalizeEnter(true), 680);
        return;
      }

      if (activeTimeline) activeTimeline.kill();
      const gsap = window.gsap;

      // Fire golden sparkle burst right from the pearl seam!
      const rect = pearlBtn.getBoundingClientRect();
      window.InvCinema?.emitBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 72, 1.25);

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(portalFlash, { opacity: 0 });
        },
      });
      activeTimeline = tl;

      // Phase A (0.0s – 0.55s): Pearl drops away, ruby flares, title softens
      tl.to(pearlBtn, {
        y: 68,
        scale: 0.72,
        opacity: 0,
        duration: 0.48,
        ease: "power2.in",
      }, 0);

      tl.to([coverHeader, coverHint, skipBtn], {
        opacity: 0,
        y: -14,
        duration: 0.45,
        ease: "power2.out",
      }, 0.08);

      // Phase B (0.32s – 1.65s): Medallion splits apart revealing blazing golden portal core
      tl.to(medLeft, {
        xPercent: -78,
        rotation: -16,
        opacity: 0.12,
        duration: 1.28,
        ease: "power3.inOut",
      }, 0.3);

      tl.to(medRight, {
        xPercent: 78,
        rotation: 16,
        opacity: 0.12,
        duration: 1.28,
        ease: "power3.inOut",
      }, 0.3);

      tl.to(portalCore, {
        scale: 2.35,
        opacity: 1,
        duration: 1.35,
        ease: "power2.inOut",
      }, 0.25);

      // Phase C (0.75s – 2.2s): Deep camera FLY-THROUGH ZOOM right into the palace doorway!
      tl.to(portalCamera, {
        scale: 3.15,
        opacity: 0,
        duration: 1.38,
        ease: "power3.in",
      }, 0.72);

      // Golden sunlit lens-flare veil crossfades into the live courtyard
      tl.to(portalFlash, {
        opacity: 0.94,
        scale: 1.12,
        duration: 0.7,
        ease: "power2.in",
      }, 1.28);

      tl.add(() => {
        window.InvCinema?.burstCenter(54, 1.0);
        finalizeEnter(true);
        if (heroHome) {
          gsap.fromTo(heroHome, { scale: 1.16, opacity: 0.45 }, {
            scale: 1,
            opacity: 1,
            duration: 1.15,
            ease: "power3.out",
            clearProps: "transform",
          });
        }
        if (heroCopy) {
          gsap.fromTo(heroCopy.children, { y: 22, opacity: 0 }, {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }
      }, 1.88);

      // Phase D (1.92s – 2.8s): Golden veil dissolves cleanly unveiling the living palace
      tl.to(portalFlash, {
        opacity: 0,
        duration: 0.92,
        ease: "power2.out",
      }, 1.92);
    }

    function playVideoEntrance() {
      show(coverVideo);
      coverVideo.currentTime = 0;
      coverVideo.classList.add("is-playing");
      coverVideo.play().catch(() => {
        hide(coverVideo);
        playBuiltInCinemaZoom();
      });

      const handoff = () => {
        if (window.gsap) {
          window.gsap.to(portalFlash, { opacity: 0.8, duration: 0.4, onComplete: () => {
            finalizeEnter(true);
            window.gsap.to(portalFlash, { opacity: 0, duration: 0.7 });
          }});
        } else {
          finalizeEnter(true);
        }
      };
      coverVideo.onended = handoff;
      skipBtn.onclick = () => {
        try { coverVideo.pause(); } catch {}
        finalizeEnter(true);
      };
    }

    function openInvite(withAudio = true, skipAnim = false) {
      if (opened) return;
      opened = true;

      if (withAudio && cfg.features.enableAudio && window.InvAudio) {
        window.InvAudio.playUnlockChime();
        if (cfg.audio.autoPromptOnOpen && window.InvAudio.play()) {
          updateAudioUI(true);
        }
      }

      if (navigator.vibrate) try { navigator.vibrate([14, 24, 18]); } catch {}

      if (skipAnim) {
        finalizeEnter(true);
        return;
      }

      if (hasVideo && coverVideo) {
        playVideoEntrance();
      } else {
        playBuiltInCinemaZoom();
      }
    }

    pearlBtn.addEventListener("pointerdown", (e) => {
      dragging = true;
      startY = e.clientY;
      movedY = 0;
      pearlDangle.style.animation = "none";
      try { pearlBtn.setPointerCapture(e.pointerId); } catch {}
    });

    pearlBtn.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      movedY = Math.max(0, Math.min(72, e.clientY - startY));
      pearlDangle.style.transform = `translateY(${movedY}px) scale(${1 + movedY / 420})`;
      if (movedY >= 40) {
        dragging = false;
        openInvite(true, false);
      }
    });

    const releasePearl = () => {
      if (!dragging) return;
      dragging = false;
      openInvite(true, false);
    };

    pearlBtn.addEventListener("pointerup", releasePearl);
    pearlBtn.addEventListener("pointercancel", () => {
      dragging = false;
      pearlDangle.style.transform = "";
      pearlDangle.style.animation = "";
    });

    skipBtn.addEventListener("click", () => openInvite(false, true));

    replayBtn.addEventListener("click", () => {
      opened = false;
      movedY = 0;
      if (activeTimeline) {
        activeTimeline.kill();
        activeTimeline = null;
      }
      if (window.gsap) {
        window.gsap.set([portalCamera, medLeft, medRight, portalCore, pearlBtn, coverHeader, coverHint, skipBtn, portalFlash], {
          clearProps: "all",
        });
      }
      pearlDangle.style.transform = "";
      pearlDangle.style.animation = "";
      if (coverVideo) {
        try { coverVideo.pause(); } catch {}
        coverVideo.classList.remove("is-playing");
        hide(coverVideo);
      }
      overlay.classList.remove("is-opening", "is-dismissed");
      document.body.classList.add("cover-locked");
      document.body.classList.remove("past-cover");
      window.scrollTo({ top: 0, behavior: "auto" });
    });
  }

  /* ------------------------------------------------------------------------
     3. AMBIENT SIDE-LANE PETALS & 3-PIECE BUTTERFLIES
     ------------------------------------------------------------------------ */
  function initAmbientDecor() {
    const petalLayer = $("petal-layer");
    if (cfg.features.showPetals && cfg.media.petals?.length) {
      const isWide = window.innerWidth >= 768;
      const total = isWide ? 14 : 8;
      for (let i = 0; i < total; i++) {
        const img = document.createElement("img");
        const isLeft = i % 2 === 0;
        const laneMax = isWide ? 18 : 6;
        const pos = Math.random() * laneMax;
        img.src = cfg.media.petals[i % cfg.media.petals.length];
        img.className = "petal";
        img.alt = "";
        if (isLeft) img.style.left = `${pos}%`;
        else img.style.right = `${pos}%`;
        img.style.setProperty("--size", `${13 + Math.random() * 11}px`);
        img.style.setProperty("--dur", `${11 + Math.random() * 8}s`);
        img.style.setProperty("--delay", `${-Math.random() * 14}s`);
        img.style.setProperty("--sway", `${(isLeft ? -1 : 1) * (4 + Math.random() * 7)}px`);
        img.style.setProperty("--alpha", (0.5 + Math.random() * 0.3).toFixed(2));
        petalLayer.appendChild(img);
      }
    }

    const bfLayer = $("butterfly-layer");
    if (cfg.features.showButterflies && cfg.media.butterfly) {
      ["", "butterfly--2"].forEach((cls) => {
        const bf = document.createElement("div");
        bf.className = `butterfly ${cls}`.trim();
        bf.innerHTML = `
          <img class="bf-part bf-wing-l" src="${cfg.media.butterfly.wingL}" alt="" />
          <img class="bf-part bf-body" src="${cfg.media.butterfly.body}" alt="" />
          <img class="bf-part bf-wing-r" src="${cfg.media.butterfly.wingR}" alt="" />
        `;
        bfLayer.appendChild(bf);
      });
    }

    const motionBtn = $("motion-toggle-btn");
    let paused = false;
    motionBtn.addEventListener("click", () => {
      paused = !paused;
      document.body.classList.toggle("motion-paused", paused);
      window.InvCinema?.setPaused(paused);
      motionBtn.textContent = `Ambient Petals & Motion: ${paused ? "Off" : "On"}`;
    });
  }

  /* ------------------------------------------------------------------------
     4. SCRATCH FOIL, COUNTDOWN, EVENT MODAL & CALENDAR
     ------------------------------------------------------------------------ */
  let scratchReady = false;
  function initScratch() {
    scratchReady = true;
    const canvas = $("scratch-canvas");
    const btn = $("scratch-reveal-btn");
    if (!window.InvScratchFoil) return;
    window.InvScratchFoil.init({
      canvas,
      revealBtn: btn,
      monogram: cfg.couple.monogram,
      label: cfg.scratch.foilLabel,
      onReveal: () => {
        window.InvAudio?.playRevealSparkle();
        window.InvCinema?.burstCenter(58, 1.1);
        showToast("Date revealed! Save it to your calendar.");
      },
    });
  }

  function initCountdown() {
    const target = new Date(cfg.eventTime.startISO).getTime();
    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) {
        hide($("countdown-grid"));
        const arrived = $("cd-arrived");
        arrived.textContent = cfg.countdown.arrivedText;
        show(arrived);
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setText("cd-days", pad(d));
      setText("cd-hours", pad(h));
      setText("cd-mins", pad(m));
      const secEl = $("cd-secs");
      if (secEl) {
        const next = pad(s);
        if (secEl.textContent !== next) {
          secEl.textContent = next;
          secEl.classList.remove("is-ticking");
          void secEl.offsetWidth;
          secEl.classList.add("is-ticking");
        }
      }
    }
    tick();
    setInterval(tick, 1000);
  }

  function openEventModal(ev) {
    setText("modal-ev-date", ev.date);
    setText("modal-ev-name", ev.name);
    setText("modal-ev-time", ev.time);
    setText("modal-ev-desc", ev.description);
    setText("modal-ev-venue", ev.venue);
    setText("modal-ev-attire", ev.attire);

    const calData = {
      title: `${ev.name} — ${cfg.couple.partner1First} & ${cfg.couple.partner2First}`,
      startISO: ev.startISO,
      endISO: ev.endISO,
      description: ev.description,
      location: ev.venue,
      timezone: cfg.eventTime.timezone,
    };
    $("modal-ev-gcal").href = window.InvCalendar.buildGoogleCalendarUrl(calData);
    $("modal-ev-ics").onclick = () => {
      window.InvCalendar.downloadICS([calData], `${cfg.slug}-${ev.id}.ics`);
      showToast("Calendar invite downloaded.");
    };
    show($("event-modal"));
  }

  /* ------------------------------------------------------------------------
     5. RSVP & WISHES (LocalStorage persistence + WhatsApp formatted message)
     ------------------------------------------------------------------------ */
  const RSVP_KEY = `invitivals:${cfg.slug}:rsvp`;
  const WISHES_KEY = `invitivals:${cfg.slug}:wishes`;

  function showPass(data) {
    hide($("rsvp-form"));
    setText("pass-guest-name", data.name);
    setText("pass-meta", `${data.attending} · ${data.guests} ${Number(data.guests) === 1 ? "Guest" : "Guests"}`);
    setText("pass-code", data.code);

    const waBtn = $("pass-wa-btn");
    const waNum = (cfg.rsvp.whatsappNumber || "").replace(/\D/g, "");
    if (waNum) {
      const msg = [
        `RSVP for ${cfg.couple.partner1First} & ${cfg.couple.partner2First} Engagement`,
        `Name: ${data.name}`,
        `Response: ${data.attending}`,
        `Guests: ${data.guests}`,
        data.note ? `Note: ${data.note}` : "",
        `Pass ID: ${data.code}`,
      ].filter(Boolean).join("\n");
      waBtn.href = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
      show(waBtn);
    } else {
      hide(waBtn);
    }
    show($("rsvp-pass"));
  }

  function initRsvp() {
    const form = $("rsvp-form");
    const editBtn = $("pass-edit-btn");
    if (!form) return;

    try {
      const saved = JSON.parse(localStorage.getItem(RSVP_KEY) || "null");
      if (saved && saved.name) showPass(saved);
    } catch {}

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("rsvp-name").value.trim();
      if (!name) {
        showToast("Please enter your name to RSVP.");
        $("rsvp-name").focus();
        return;
      }
      const attending = form.querySelector('input[name="attending"]:checked')?.value || "Yes, joyfully attending";
      const guests = $("rsvp-guests").value;
      const note = $("rsvp-note").value.trim();
      const code = `#${cfg.rsvp.passPrefix}${String(Math.floor(100 + Math.random() * 899))}`;
      const payload = { name, attending, guests, note, code, submittedAt: new Date().toISOString() };

      try { localStorage.setItem(RSVP_KEY, JSON.stringify(payload)); } catch {}

      if (cfg.rsvp.endpointUrl) {
        try {
          await fetch(cfg.rsvp.endpointUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
        } catch {}
      }

      window.InvAudio?.playRevealSparkle();
      window.InvCinema?.burstCenter(66, 1.2);
      showPass(payload);
      showToast("RSVP confirmed! Tap WhatsApp to send directly.");
    });

    editBtn.addEventListener("click", () => {
      hide($("rsvp-pass"));
      show(form);
    });
  }

  function getSavedWishes() {
    try {
      return JSON.parse(localStorage.getItem(WISHES_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function renderWishes() {
    const list = $("wishes-list");
    if (!list) return;
    const all = [...getSavedWishes(), ...(cfg.wishes.seeds || [])];
    list.innerHTML = "";
    all.forEach((w) => {
      const card = document.createElement("article");
      card.className = "wish-item";
      card.innerHTML = `<p class="wish-quote"></p><p class="wish-author"></p>`;
      card.querySelector(".wish-quote").textContent = `“${w.message}”`;
      card.querySelector(".wish-author").textContent = w.time ? `${w.name} · ${w.time}` : w.name;
      list.appendChild(card);
    });
  }

  function initWishes() {
    const form = $("wish-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("wish-name").value.trim();
      const message = $("wish-message").value.trim();
      if (!name || !message) {
        showToast("Please enter both your name and blessing.");
        return;
      }
      const next = [{ name, message, time: "Just now" }, ...getSavedWishes()].slice(0, 30);
      try { localStorage.setItem(WISHES_KEY, JSON.stringify(next)); } catch {}
      form.reset();
      renderWishes();
      showToast("Thank you for your warm blessing!");
    });
  }

  /* ------------------------------------------------------------------------
     6. AUDIO TOGGLE, AUTO-SCROLL, SCROLL REVEAL & CONTROLS
     ------------------------------------------------------------------------ */
  function updateAudioUI(playing) {
    const btn = $("audio-toggle-btn");
    if (!btn) return;
    btn.classList.toggle("is-playing", playing);
    btn.setAttribute("aria-pressed", String(playing));
    btn.setAttribute("aria-label", playing ? "Mute music" : "Play music");
  }

  let autoScrollRAF = null;
  let autoScrolling = false;

  function stopAutoScroll() {
    autoScrolling = false;
    if (autoScrollRAF) cancelAnimationFrame(autoScrollRAF);
    autoScrollRAF = null;
    const btn = $("scroll-toggle-btn");
    if (btn) {
      btn.textContent = "Scroll";
      btn.setAttribute("aria-pressed", "false");
    }
  }

  function startAutoScroll() {
    autoScrolling = true;
    const btn = $("scroll-toggle-btn");
    if (btn) {
      btn.textContent = "Pause";
      btn.setAttribute("aria-pressed", "true");
    }
    const step = () => {
      if (!autoScrolling) return;
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxY - 2) {
        stopAutoScroll();
        return;
      }
      window.scrollBy(0, 0.72);
      autoScrollRAF = requestAnimationFrame(step);
    };
    autoScrollRAF = requestAnimationFrame(step);
  }

  function initScrollReveal() {
    const nodes = document.querySelectorAll(".reveal-on-scroll");
    const revealPassed = () => {
      nodes.forEach((n) => {
        const r = n.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.96) {
          n.classList.add("is-visible");
        }
      });
    };
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
    );
    nodes.forEach((n) => io.observe(n));
    window.addEventListener("scroll", revealPassed, { passive: true });
    revealPassed();
  }

  function initControls() {
    // Hero save-to-calendar button
    $("hero-calendar-btn").addEventListener("click", () => {
      window.InvCalendar.downloadICS([
        {
          title: cfg.eventTime.calendarTitle,
          startISO: cfg.eventTime.startISO,
          endISO: cfg.eventTime.endISO,
          description: cfg.eventTime.calendarDescription,
          location: `${cfg.venue.heading}, ${cfg.venue.addressLine1}, ${cfg.venue.addressLine2}`,
        },
      ]);
      showToast("Saved engagement invite (.ics)!");
    });

    // Copy venue address
    $("venue-copy-btn").addEventListener("click", async () => {
      const full = `${cfg.venue.heading}, ${cfg.venue.addressLine1}, ${cfg.venue.addressLine2}`;
      try {
        await navigator.clipboard.writeText(full);
        showToast("Venue address copied!");
      } catch {
        showToast(full);
      }
    });

    // Audio toggle
    const audioBtn = $("audio-toggle-btn");
    if (!cfg.features.enableAudio) {
      hide(audioBtn);
    } else {
      audioBtn.addEventListener("click", () => {
        const playing = window.InvAudio.toggle();
        updateAudioUI(playing);
      });
    }

    // Auto-scroll toggle
    $("scroll-toggle-btn").addEventListener("click", () => {
      if (autoScrolling) stopAutoScroll();
      else startAutoScroll();
    });
    ["wheel", "touchstart"].forEach((evt) => {
      window.addEventListener(evt, () => {
        if (autoScrolling) stopAutoScroll();
      }, { passive: true });
    });

    // Modals
    $("event-modal-close").addEventListener("click", () => hide($("event-modal")));
    $("event-modal").addEventListener("click", (e) => {
      if (e.target.id === "event-modal") hide($("event-modal"));
    });
    $("menu-open-btn").addEventListener("click", () => show($("menu-modal")));
    $("menu-modal-close").addEventListener("click", () => hide($("menu-modal")));
    $("menu-modal").addEventListener("click", (e) => {
      if (e.target.id === "menu-modal") hide($("menu-modal"));
    });
  }

  /* ------------------------------------------------------------------------
     6B. GSAP SCROLLTRIGGER MULTI-PLANE PARALLAX & SCROLL-DRAWN TIMELINE
     ------------------------------------------------------------------------ */
  let parallaxReady = false;
  function initParallaxChoreography() {
    if (parallaxReady || typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") return;
    parallaxReady = true;
    const gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);

    // Multi-plane parallax depth inside the Hero Courtyard
    const arch = $("hero-arch-frame");
    const heroCopy = $("hero-copy");
    if (arch) {
      gsap.to(arch, {
        yPercent: -14,
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: "#sec-home",
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });
    }
    if (heroCopy) {
      gsap.to(heroCopy, {
        yPercent: 22,
        opacity: 0.55,
        ease: "none",
        scrollTrigger: {
          trigger: "#sec-home",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }

    // Scroll-scrubbed golden pearl thread inside Our Story timeline
    const timeline = $("story-timeline");
    if (timeline) {
      gsap.fromTo(
        timeline,
        { "--timeline-progress": 0.08 },
        {
          "--timeline-progress": 1,
          ease: "none",
          scrollTrigger: {
            trigger: timeline,
            start: "top 80%",
            end: "bottom 65%",
            scrub: 0.4,
          },
        }
      );

      gsap.from(timeline.querySelectorAll(".story-item"), {
        x: (i) => (i % 2 === 0 ? -24 : 24),
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: "power2.out",
        scrollTrigger: {
          trigger: timeline,
          start: "top 82%",
          once: true,
        },
      });
    }

    // Staggered rise on event cards & silk swatches
    const eventsStack = $("events-stack");
    if (eventsStack) {
      gsap.from(eventsStack.querySelectorAll(".event-card"), {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: eventsStack,
          start: "top 84%",
          once: true,
        },
      });
    }

    const swatchRow = $("swatch-row");
    if (swatchRow) {
      gsap.from(swatchRow.querySelectorAll(".swatch-item"), {
        scale: 0.72,
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: swatchRow,
          start: "top 86%",
          once: true,
        },
      });
    }
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  hydrate();
  window.InvCinema?.init($("cinema-canvas"));
  initCoverUnlock();
  initAmbientDecor();
  initCountdown();
  initRsvp();
  initWishes();
  initControls();
})();
