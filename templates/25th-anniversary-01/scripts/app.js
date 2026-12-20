/**
 * =========================================================================
 *  MOONLIT PLATINUM v2 — PHYSICAL 5-PLANE ORCHESTRATOR
 *  GSAP ScrollTrigger parallax + pinned 3D medallion + mechanical scroll +
 *  hanging garland + illustrated event modals + chime lanterns + butterfly wishes
 * =========================================================================
 */
(function () {
  const cfg = window.INVITATION_CONFIG;
  if (!cfg) return;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (m) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[m]));
  const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  const setSrc = (id, src) => { const el = document.getElementById(id); if (el && src) el.src = src; };
  // Full cinematic choreography active by default; users can pause anytime via Menu -> Ambient Petals & Motion
  const reduced = false;

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2800);
  }

  // -------------------------------------------------------------------------
  // 1. HYDRATE THEME, CONTINUOUS BORDERS, PAPER TEXTURE & MEDIA
  // -------------------------------------------------------------------------
  document.title = cfg.meta.siteTitle;
  const m = cfg.media;

  if (cfg.theme) {
    const st = document.documentElement.style;
    Object.entries({
      sapphireDeep: "--sapphire-deep", sapphireMid: "--sapphire-mid",
      silver: "--silver", silverBright: "--silver-bright", pearl: "--pearl",
      moonlight: "--moonlight", candleWhisper: "--candle-whisper",
      fontDisplay: "--font-display", fontScript: "--font-script", fontSerif: "--font-serif",
    }).forEach(([k, v]) => { if (cfg.theme[k]) st.setProperty(v, cfg.theme[k]); });
  }

  // Continuous unbroken vertical border ribbons & blind-embossed cotton paper!
  $("#margin-rib-l").style.backgroundImage = `url("${m.borderRibbon}")`;
  $("#margin-rib-r").style.backgroundImage = `url("${m.borderRibbon}")`;
  $$(".paper-world").forEach((el) => { el.style.backgroundImage = `url("${m.paperEmbossed}")`; });
  $("#reply-card").style.backgroundImage = `url("${m.paperEmbossed}")`;
  $("#wish-composer").style.backgroundImage = `url("${m.paperEmbossed}")`;
  $("#event-modal-sheet").style.backgroundImage = `url("${m.paperEmbossed}")`;

  // Doors & Opener
  $("#opener-door-l").style.backgroundImage = `url("${m.doorLeft}")`;
  $("#opener-door-r").style.backgroundImage = `url("${m.doorRight}")`;
  setSrc("opener-curtain-l", m.curtainLeft);
  setSrc("opener-curtain-r", m.curtainRight);
  setSrc("opener-chandelier", m.chandelier);
  setSrc("opener-swag", m.floralSwag);
  setSrc("opener-seal-img", m.waxSeal);

  // Hero (Screen 2)
  setSrc("bg-hero", m.sceneHero);
  setSrc("hero-arch-cutout", m.marbleArch);
  setSrc("hero-jhumar-l", m.jhumar);
  setSrc("hero-jhumar-r", m.jhumar);
  setSrc("hero-chand-l", m.chandelier);
  setSrc("hero-chand-r", m.chandelier);
  setSrc("hero-dof-l", m.orchidSpray);
  setSrc("hero-dof-r", m.orchidSpray);

  // Ballroom (Screen 3)
  setSrc("bg-ballroom", m.sceneBallroom);
  setSrc("ballroom-lantern-l", m.lantern);
  setSrc("ballroom-lantern-r", m.lantern);

  // Mechanical Scroll (Screen 4)
  setSrc("scroll-jhumar-l", m.jhumar);
  setSrc("scroll-jhumar-r", m.jhumar);
  setSrc("scroll-sheet-img", m.scrollFull);
  setSrc("scroll-foot-img", m.scrollFoot);
  setSrc("scroll-seal-img", m.waxSeal);
  setSrc("scroll-dof-l", m.orchidSpray);
  setSrc("scroll-dof-r", m.orchidSpray);

  // Journey, Events, Venue, Scrapbook, RSVP, Finale
  setSrc("bg-garden", m.sceneGarden);
  setSrc("bg-gala", m.sceneGala);
  setSrc("ev-chand-l", m.chandelier);
  setSrc("ev-chand-r", m.chandelier);
  setSrc("venue-vista-img", m.sceneVenue);
  $$(".chime-lantern-img").forEach((img) => { img.src = m.lantern; });
  $$(".arch-crown-img").forEach((img) => { img.src = m.floralDividerTop; });
  setSrc("gallery-floral-div", m.floralDividerBottom);
  setSrc("rsvp-drape-l", m.curtainLeft);
  setSrc("rsvp-drape-r", m.curtainRight);
  setSrc("rsvp-sconce-l", m.lantern);
  setSrc("rsvp-sconce-r", m.lantern);
  setSrc("reply-seal-img", m.waxSeal);
  setSrc("fc-seal-img", m.waxSeal);
  setSrc("bg-finale", m.sceneFinale);
  setSrc("finale-seal-img", m.waxSeal);
  setSrc("finale-dof-l", m.orchidSpray);
  setSrc("finale-dof-r", m.orchidSpray);

  // -------------------------------------------------------------------------
  // 2. HYDRATE COPY
  // -------------------------------------------------------------------------
  setText("opener-eyebrow", cfg.opener.topLabel);
  setText("opener-heading", cfg.opener.heading);
  setText("opener-sub", cfg.opener.subHeading);
  setText("seal-num", cfg.opener.sealNumber);
  setText("seal-mono", cfg.opener.sealMonogram);
  $("#opener-cta span").textContent = cfg.opener.ctaLabel;
  setText("opener-hint", cfg.opener.hintText);

  setText("hero-crest", `${cfg.couple.eyebrow} · ${cfg.couple.anniversaryNumber}`);
  setText("hero-names-sr", `${cfg.couple.person1} ${cfg.couple.ampersand} ${cfg.couple.person2} ${cfg.couple.familyName}`);
  setText("hero-n1", cfg.couple.person1);
  setText("hero-amp", cfg.couple.ampersand);
  setText("hero-n2", cfg.couple.person2);
  setText("hero-family", cfg.couple.familyName);
  setText("hero-date", `${cfg.couple.displayDay}, ${cfg.couple.displayDate}`);
  setText("hero-city", `${cfg.couple.city} · ${cfg.couple.yearRange}`);

  setText("jubilee-eyebrow", cfg.jubilee.eyebrow);
  setText("jubilee-title", cfg.jubilee.title);
  setText("coin-back-num", cfg.couple.anniversaryNumber);
  setText("coin-back-label", cfg.jubilee.backLabel);
  setText("coin-years", cfg.couple.yearRange);
  setText("coin-front-year", cfg.jubilee.frontYear);
  setText("coin-front-label", cfg.jubilee.frontLabel);
  setText("coin-mono", cfg.couple.monogram);
  setText("coin-hint", cfg.jubilee.coinHint);
  setText("jubilee-quote", `“${cfg.jubilee.poeticLine}”`);
  setText("jubilee-sub", cfg.jubilee.subNote);
  $("#jubilee-stats").innerHTML = cfg.jubilee.stats
    .map((s) => `<div class="ledger-cell"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join("");

  // Scroll Proclamation
  setText("inv-eyebrow", cfg.invitation.eyebrow);
  setText("inv-invocation", cfg.invitation.invocation);
  setText("inv-host-lead", cfg.invitation.hostLead);
  setText("inv-hosts", cfg.invitation.hosts);
  setText("inv-message", cfg.invitation.message);
  setText("inv-names", `${cfg.couple.person1} ${cfg.couple.ampersand} ${cfg.couple.person2}`);
  setText("inv-range", `${cfg.couple.startYear} · ${cfg.couple.endYear}`);
  setText("scratch-day", cfg.invitation.dayLabel);
  setText("scratch-date", cfg.invitation.dateLarge);
  setText("scratch-time", cfg.invitation.timeCityLine);
  $("#reveal-date-btn span").textContent = cfg.invitation.revealButtonLabel;

  const mainCal = {
    title: cfg.invitation.calendarTitle,
    startISO: cfg.couple.eventDateISO,
    endISO: cfg.couple.eventEndISO,
    description: cfg.invitation.calendarDescription,
    location: cfg.invitation.calendarLocation,
    timezone: cfg.couple.timezone,
  };
  $("#gcal-main-btn").href = window.MoonlitCalendar.buildGoogleCalendarUrl(mainCal);
  $("#ics-main-btn").addEventListener("click", () => {
    window.MoonlitCalendar.downloadICS([mainCal], "silver-jubilee-25th.ics");
    showToast("Calendar invite (.ics) downloaded");
  });

  // Hanging Garland Memories (Screen 5)
  setText("journey-eyebrow", cfg.journey.eyebrow);
  setText("journey-title", cfg.journey.title);
  setText("journey-subtitle", cfg.journey.subtitle);
  const gTrack = $("#garland-track");
  gTrack.innerHTML = cfg.journey.milestones
    .map((it, i) => `
      <figure class="hanging-frame" data-jidx="${i}" style="background-image:url('${esc(m.paperEmbossed)}');--base-rot:${(i % 2 === 0 ? -2.2 : 1.9)}deg;--sway-dur:${(6.4 + (i % 3) * 0.9)}s;--sway-del:${(-i * 0.8)}s">
        <span class="hanging-frame__year">${esc(it.year)}</span>
        <img class="hanging-frame__img" src="${esc(it.image)}" alt="${esc(it.imageAlt)}" loading="lazy" />
        <span class="hanging-frame__loc">${esc(it.location)}</span>
        <h3 class="hanging-frame__title">${esc(it.title)}</h3>
        <p class="hanging-frame__note">${esc(it.note)}</p>
        <img class="hanging-frame__sprig" src="${esc(m.floralBouquet)}" alt="" aria-hidden="true" loading="lazy" />
      </figure>`).join("");
  $("#garland-prev").addEventListener("click", () => gTrack.scrollBy({ left: -320, behavior: "smooth" }));
  $("#garland-next").addEventListener("click", () => gTrack.scrollBy({ left: 320, behavior: "smooth" }));

  // 4 Bespoke Event Folios + Full-Screen Illustrated Modal (Screen 6)
  setText("events-eyebrow", cfg.events.eyebrow);
  setText("events-title", cfg.events.title);
  setText("events-subtitle", cfg.events.subtitle);
  const fStack = $("#folios-stack");
  fStack.innerHTML = cfg.events.items
    .map((ev, i) => `
      <button type="button" class="folio-card folio-card--${esc(ev.mood || "pearl")}" data-ev-idx="${i}" aria-label="Open full illustrated programme for ${esc(ev.name)}">
        <img class="folio-card__thumb" src="${esc(ev.image)}" alt="${esc(ev.name)}" loading="lazy" />
        <span class="folio-card__chapter">${esc(ev.chapter)}</span>
        <h3 class="folio-card__name">${esc(ev.name)}</h3>
        <p class="folio-card__when">${esc(ev.date)} · ${esc(ev.time)}</p>
        <p class="folio-card__where">${esc(ev.venue)}</p>
        <span class="folio-card__cta">Open Folio ›</span>
      </button>`).join("");

  const eModal = $("#event-modal"), gfOverlay = $("#gf-overlay");
  let activeEvent = null, folioCloseTimer = null;
  function openEventModal(idx) {
    activeEvent = cfg.events.items[idx];
    if (!activeEvent) return;
    clearTimeout(folioCloseTimer);
    $("#em-img").src = activeEvent.image;
    $("#em-img").alt = activeEvent.name;
    setText("em-chapter", activeEvent.chapter);
    setText("em-title", activeEvent.name);
    setText("fc-chapter", activeEvent.chapter);
    setText("fc-title", activeEvent.name);
    gfOverlay.classList.toggle("gf-overlay--sapphire", activeEvent.mood === "sapphire");
    setText("em-desc", `“${activeEvent.description}”`);
    setText("em-when", `${activeEvent.date} · ${activeEvent.time}`);
    setText("em-where", activeEvent.venue);
    setText("em-attire", `Attire: ${activeEvent.attire}`);
    setText("em-attire-note", activeEvent.attireNote || "");
    $("#em-map").href = activeEvent.mapUrl;
    $("#em-gcal").href = window.MoonlitCalendar.buildGoogleCalendarUrl({
      title: `${activeEvent.name} — ${cfg.couple.person1} & ${cfg.couple.person2} 25th`,
      startISO: activeEvent.startISO,
      endISO: activeEvent.endISO,
      description: activeEvent.description,
      location: activeEvent.address,
      timezone: cfg.couple.timezone,
    });
    eModal.classList.remove("is-unfolded");
    eModal.classList.add("is-open");
    eModal.setAttribute("aria-hidden", "false");
    audio.playPaperRustle(0.55);
    // Double-frame reflow then part both symmetric gatefold flaps smoothly!
    requestAnimationFrame(() => requestAnimationFrame(() => {
      eModal.classList.add("is-unfolded");
    }));
  }
  function closeEventModal() {
    if (!eModal.classList.contains("is-open")) return;
    eModal.classList.remove("is-unfolded");
    audio.playPaperRustle(0.4);
    clearTimeout(folioCloseTimer);
    folioCloseTimer = setTimeout(() => {
      eModal.classList.remove("is-open");
      eModal.setAttribute("aria-hidden", "true");
    }, 520);
  }
  $$("[data-ev-idx]", fStack).forEach((b) => b.addEventListener("click", () => openEventModal(Number(b.dataset.evIdx))));
  $("#em-back").addEventListener("click", closeEventModal);
  eModal.addEventListener("click", (e) => { if (e.target === eModal) closeEventModal(); });
  $("#em-ics").addEventListener("click", () => {
    if (!activeEvent) return;
    window.MoonlitCalendar.downloadICS([{
      title: activeEvent.name, startISO: activeEvent.startISO, endISO: activeEvent.endISO,
      description: activeEvent.description, location: activeEvent.address, timezone: cfg.couple.timezone,
    }], `${activeEvent.id}.ics`);
    showToast(`${activeEvent.name} saved to calendar`);
  });

  // Venue Details & Silk Ribbon Swatches (Screen 7)
  setText("venue-eyebrow", cfg.venue.eyebrow);
  setText("venue-title", cfg.venue.title);
  setText("venue-tagline", cfg.venue.tagline);
  setText("venue-addr-1", cfg.venue.addressLine1);
  setText("venue-addr-2", cfg.venue.addressLine2);
  setText("venue-landmark", cfg.venue.landmark);
  $("#venue-map-btn").href = cfg.venue.mapUrl;
  const vCall = $("#venue-call-btn");
  vCall.href = `tel:${cfg.venue.phone}`;
  vCall.innerHTML = `<svg class="btn-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 19a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9Z"/></svg><span>${esc(cfg.venue.phoneDisplay)}</span>`;

  setText("dress-code-title", cfg.venue.dressCodeTitle);
  const ribBox = $("#ribbon-swatches"), ribTip = $("#ribbon-tip");
  ribBox.innerHTML = cfg.venue.swatches
    .map((s, i) => `
      <button type="button" class="silk-ribbon ${i === 1 ? "is-selected" : ""}" data-sw="${i}" aria-label="${esc(s.name)} silk swatch">
        <span class="silk-ribbon__tail" style="background:${esc(s.color)}" aria-hidden="true"></span>
        <span class="silk-ribbon__name">${esc(s.name)}</span>
      </button>`).join("");
  const setRibTip = (idx) => { const s = cfg.venue.swatches[idx]; ribTip.textContent = `${s.name} — ${s.tip}`; };
  setRibTip(1);
  $$(".silk-ribbon", ribBox).forEach((b) => b.addEventListener("click", () => {
    $$(".silk-ribbon", ribBox).forEach((x) => x.classList.remove("is-selected"));
    b.classList.add("is-selected");
    setRibTip(Number(b.dataset.sw));
    audio.playSoftTick();
  }));

  // Finale text & twinkling stars (Screen 10)
  setText("closing-eyebrow", cfg.closing.eyebrow);
  setText("closing-heading", cfg.closing.heading);
  setText("closing-message", cfg.closing.message);
  setText("closing-signoff", cfg.closing.signOff);
  setText("finale-num", cfg.couple.anniversaryNumber);
  setText("finale-mono", cfg.couple.monogram);
  setText("reply-seal-num", cfg.couple.anniversaryNumber);
  setText("reply-seal-mono", cfg.couple.monogram);
  setText("fc-num", cfg.couple.anniversaryNumber);
  setText("fc-mono", cfg.couple.monogram);
  $("#studio-credit").href = cfg.brand.studioUrl;
  $("#studio-credit").textContent = cfg.brand.creditLabel;
  $("#stars-layer").innerHTML = Array.from({ length: 48 }, () =>
    `<span class="star-dot" style="left:${(Math.random()*100).toFixed(1)}%;top:${(Math.random()*58).toFixed(1)}%;width:${(1.5+Math.random()*2.8).toFixed(1)}px;height:${(1.5+Math.random()*2.8).toFixed(1)}px;--dur:${(2.5+Math.random()*3.8).toFixed(2)}s;--del:${(-Math.random()*5).toFixed(2)}s"></span>`
  ).join("");

  // -------------------------------------------------------------------------
  // 3. ENGINES: AUDIO, PARTICLES, BUTTERFLIES, AUTO-SCROLL, PAUSE MOTION
  // -------------------------------------------------------------------------
  const audio = new window.MoonlitAudio(cfg.audio, cfg.features);
  const particles = new window.SilverParticles($("#ambient-canvas"), {
    enabled: cfg.features.particles !== false,
    sprites: m.petalSprites,
  });
  const butterflies = new window.SilverButterflies($("#butterfly-layer"), {
    body: m.butterflyBody, wingLeft: m.butterflyWingL, wingRight: m.butterflyWingR,
  }, cfg.features.butterflies !== false);
  const autoScroll = cfg.features.autoScroll !== false
    ? new window.MoonlitAutoScroll($("#autoscroll-btn"), { circumference: 138.2, onToast: showToast }) : null;
  if (autoScroll) autoScroll.startLoop();

  const musicBtn = $("#music-btn");
  const syncMusic = (on) => {
    musicBtn?.classList.toggle("is-playing", on);
    musicBtn?.setAttribute("aria-pressed", String(on));
    const offIco = musicBtn?.querySelector(".ico-sound-off");
    const onIco = musicBtn?.querySelector(".ico-sound-on");
    if (offIco) on ? offIco.setAttribute("hidden", "") : offIco.removeAttribute("hidden");
    if (onIco) on ? onIco.removeAttribute("hidden") : onIco.setAttribute("hidden", "");
    const lbl = musicBtn?.querySelector(".fab-label");
    if (lbl) lbl.textContent = on ? "Mute" : "Sound";
  };
  musicBtn?.addEventListener("click", async () => {
    const ok = await audio.toggle(); syncMusic(ok);
    showToast(ok ? "Moonlit soundtrack playing" : "Soundtrack muted");
  });

  const motionBtn = $("#motion-btn"), motionLabel = $("#motion-label");
  let motionPaused = false;
  motionBtn?.addEventListener("click", () => {
    motionPaused = !motionPaused;
    document.body.classList.toggle("motion-paused", motionPaused);
    motionBtn.classList.toggle("is-paused", motionPaused);
    motionBtn.setAttribute("aria-pressed", String(motionPaused));
    if (motionLabel) motionLabel.textContent = motionPaused ? "Ambient Petals & Motion: Off" : "Ambient Petals & Motion: On";
    showToast(motionPaused ? "Ambient petals & animations paused" : "Ambient petals & animations resumed");
  });

  // -------------------------------------------------------------------------
  // 4. INTERACTIVE CHIME LANTERNS (SCREEN 7)
  // -------------------------------------------------------------------------
  $$(".chime-lantern").forEach((lan, i) => {
    lan.addEventListener("click", (e) => {
      const freq = Number(lan.dataset.freq || 587.33);
      audio.playChimeNote(freq);
      lan.classList.remove("is-ringing");
      void lan.offsetWidth;
      lan.classList.add("is-ringing");
      const r = lan.getBoundingClientRect();
      particles.burst((r.left + r.width / 2) / window.innerWidth, (r.top + r.height * 0.55) / window.innerHeight, 26);
      showToast(`Chime lantern ${i + 1} rung ✨`);
    });
  });

  // -------------------------------------------------------------------------
  // 5. CONTINUOUS DOORWAY → HERO HANDOFF (SCREEN 1 → 2)
  // -------------------------------------------------------------------------
  const opener = $("#opener"), floatingBar = $("#floating-bar");
  let busy = false, autoEnterTimer = null;
  function enterInvitation() {
    if (busy || opener.classList.contains("is-opened")) return;
    busy = true;
    clearTimeout(autoEnterTimer);
    audio.playDoorOpen();
    opener.classList.add("is-sealing");
    particles.burst(0.5, 0.52, 68);
    setTimeout(() => {
      opener.classList.add("is-opened");
      opener.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-locked");
      document.body.classList.add("is-entered");
      // Short-lived lush white rose petal cascade shower as you walk into the room!
      particles.showerFromTop(34);
      // Trigger calligraphic ink-mask wipe + sparkle tip!
      $$(".ink-write").forEach((el) => el.classList.add("is-writing"));
      floatingBar.classList.add("is-active");
      butterflies.releaseOpening();
      butterflies.startAmbient(12000);
      audio.start().then(syncMusic);
      if (window.ScrollTrigger) setTimeout(() => window.ScrollTrigger.refresh(), 950);
      // Automatically engage paid cinematic auto-scroll right after the room-dolly entrance completes!
      if (autoScroll && cfg.features.autoScrollOnEnter !== false) {
        autoEnterTimer = setTimeout(() => {
          if (!opener.classList.contains("is-opened") || document.body.classList.contains("is-locked")) return;
          autoScroll.start(true);
          showToast("Auto-scroll playing · tap Pause or scroll anytime");
        }, 2600);
      }
      busy = false;
    }, 320);
  }
  $("#seal-btn").addEventListener("click", enterInvitation);
  $("#opener-cta").addEventListener("click", enterInvitation);
  $("#replay-btn").addEventListener("click", () => {
    clearTimeout(autoEnterTimer);
    if (autoScroll) autoScroll.stop(false);
    const h = document.documentElement;
    h.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    h.style.scrollBehavior = "";
    opener.classList.add("is-resetting");
    opener.classList.remove("is-opened", "is-sealing");
    opener.removeAttribute("aria-hidden");
    void opener.offsetWidth;
    opener.classList.remove("is-resetting");
    $$(".ink-write").forEach((el) => el.classList.remove("is-writing"));
    document.body.classList.add("is-locked");
    document.body.classList.remove("is-entered");
    floatingBar.classList.remove("is-active");
  });

  // -------------------------------------------------------------------------
  // 6. TAP-TO-UNROLL & REPLAYABLE ROYAL SCROLL (SCREEN 4) + DPR SCRATCH FOIL
  // -------------------------------------------------------------------------
  const royalScroll = $("#royal-scroll"), scrollReplayBtn = $("#scroll-replay-btn");
  let scrollOpened = false, scratchCtrl = null;
  function initOrRepaintScratch() {
    if (!scratchCtrl) {
      scratchCtrl = window.SilverScratch.init({
        canvas: $("#scratch-canvas"),
        revealBtn: $("#reveal-date-btn"),
        label: cfg.invitation.scratchTitle.toUpperCase(),
        monogram: `${cfg.couple.monogram} · ${cfg.couple.anniversaryNumber}`,
        onScratch: () => audio.playScratchWhisper(),
        onReveal: () => {
          particles.burst(0.5, 0.5, 48);
          audio.playChime();
          showToast("Date revealed!");
        },
      });
    } else {
      scratchCtrl.repaint();
    }
  }
  function unrollScroll() {
    if (scrollOpened) return;
    scrollOpened = true;
    royalScroll.classList.add("is-unrolled");
    if (scrollReplayBtn) scrollReplayBtn.hidden = false;
    audio.playPaperRustle(0.68);
    audio.playChimeNote(880);
    particles.showerFromTop(18);
    setTimeout(initOrRepaintScratch, 720);
  }
  function rollUpScroll() {
    scrollOpened = false;
    royalScroll.classList.remove("is-unrolled");
    if (scrollReplayBtn) scrollReplayBtn.hidden = true;
    if (scratchCtrl) scratchCtrl.reset();
    audio.playPaperRustle(0.45);
    showToast("Scroll rolled up — tap seal to replay!");
  }
  // 100% user tap-triggered (NO auto-unroll on scroll!)
  $("#scroll-unroll-btn").addEventListener("click", unrollScroll);
  $("#scroll-cue-btn")?.addEventListener("click", unrollScroll);
  scrollReplayBtn?.addEventListener("click", rollUpScroll);

  // -------------------------------------------------------------------------
  // 7. GSAP 3.15.1 SCROLLTRIGGER — 5-PLANE DEPTH + 3D MEDALLION ROTATION
  // -------------------------------------------------------------------------
  const medallion = $("#medallion-coin");
  let coinFlipped = false;
  medallion.addEventListener("click", () => {
    coinFlipped = !coinFlipped;
    if (window.gsap) {
      window.gsap.to(medallion, { rotateY: coinFlipped ? 180 : 0, duration: 1.05, ease: "power3.inOut" });
    } else {
      medallion.style.transform = `rotateY(${coinFlipped ? 180 : 0}deg)`;
    }
    audio.playCoinClink();
    particles.burst(0.5, 0.45, 24);
  });

  if (!reduced && window.gsap && window.ScrollTrigger) {
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    // 5-plane continuous parallax across every element with data-depth
    $$("[data-depth]").forEach((el) => {
      const d = parseFloat(el.dataset.depth || "0.12");
      const shift = Math.round(d * 210);
      gsap.fromTo(el, { y: -shift * 0.45 }, {
        y: shift * 0.45, ease: "none",
        scrollTrigger: { trigger: el.closest(".stage-scene") || el, start: "top bottom", end: "bottom top", scrub: true },
      });
    });

    // Dynamic 3D rotation of Sterling Silver Medallion driven directly by scroll!
    gsap.fromTo(medallion, { rotateY: -165, rotateZ: -6 }, {
      rotateY: 0, rotateZ: 0, ease: "none",
      scrollTrigger: { trigger: "#jubilee", start: "top 80%", end: "center 48%", scrub: 0.6 },
    });

    // Subtle parallax drift on asymmetrical scrapbook prints
    $$(".scrap-print").forEach((card, i) => {
      const amt = i % 2 === 0 ? -18 : 22;
      gsap.fromTo(card, { y: amt }, {
        y: -amt, ease: "none",
        scrollTrigger: { trigger: "#scrapbook-collage", start: "top bottom", end: "bottom top", scrub: true },
      });
    });

    // Varied per-scene ScrollTrigger choreography (NOT generic fade-ups!)
    gsap.from(".ledger-cell", {
      y: 26, opacity: 0, duration: 0.72, stagger: 0.1, ease: "power3.out", clearProps: "transform",
      scrollTrigger: { trigger: "#jubilee-stats", start: "top 86%", once: true },
    });
    gsap.from(".folio-card", {
      rotate: (i) => (i % 2 === 0 ? -5 : 5), y: 42, scale: 0.94, opacity: 0, duration: 0.82, stagger: 0.12, ease: "power3.out", clearProps: "transform",
      scrollTrigger: { trigger: "#folios-stack", start: "top 84%", once: true },
    });
    gsap.from(".chime-lantern", {
      y: -58, opacity: 0, duration: 0.95, stagger: 0.12, ease: "elastic.out(1, 0.58)", clearProps: "transform",
      scrollTrigger: { trigger: "#venue", start: "top 75%", once: true },
    });
    gsap.from(".pearl-arch", {
      y: 34, scale: 0.9, opacity: 0, duration: 0.78, stagger: 0.09, ease: "back.out(1.4)", clearProps: "transform",
      scrollTrigger: { trigger: "#pearl-countdown", start: "top 84%", once: true },
    });
    gsap.from("#reply-card", {
      y: 44, rotateX: 8, transformPerspective: 1000, opacity: 0, duration: 0.9, ease: "power3.out", clearProps: "transform",
      scrollTrigger: { trigger: "#rsvp", start: "top 78%", once: true },
    });
    gsap.from(".note-slip", {
      y: 28, opacity: 0, duration: 0.72, stagger: 0.12, ease: "power2.out", clearProps: "transform",
      scrollTrigger: { trigger: "#wish-ribbon", start: "top 86%", once: true },
    });
  }

  // -------------------------------------------------------------------------
  // 8. PEARL-BEADED COUNTDOWN ARCHES & SCRAPBOOK COLLAGE + LIGHTBOX (SCREEN 8)
  // -------------------------------------------------------------------------
  if (cfg.features.countdown !== false) {
    const target = new Date(cfg.couple.eventDateISO).getTime();
    const els = { d: $("#cd-days"), h: $("#cd-hours"), m: $("#cd-mins"), s: $("#cd-secs") };
    const prev = {};
    const paint = (k, v) => {
      const s = String(v).padStart(2, "0");
      if (els[k] && prev[k] !== s) {
        els[k].textContent = s; els[k].classList.remove("is-ticking"); void els[k].offsetWidth; els[k].classList.add("is-ticking"); prev[k] = s;
      }
    };
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        $("#pearl-countdown").hidden = true;
        const msg = $("#countdown-live-msg"); msg.textContent = cfg.countdown.celebrationMessage; msg.hidden = false; return;
      }
      paint("d", Math.floor(diff / 86400000));
      paint("h", Math.floor((diff % 86400000) / 3600000));
      paint("m", Math.floor((diff % 3600000) / 60000));
      paint("s", Math.floor((diff % 60000) / 1000));
    };
    tick(); setInterval(tick, 1000);
  }

  const gItems = cfg.gallery.items || [];
  setText("gallery-eyebrow", cfg.gallery.eyebrow);
  setText("gallery-title", cfg.gallery.title);
  setText("gallery-subtitle", cfg.gallery.subtitle);
  const col = $("#scrapbook-collage");
  col.innerHTML = gItems.map((it, i) => `
    <figure class="scrap-print scrap-${i}" data-lb="${i}" tabindex="0" role="button" aria-label="View ${esc(it.caption)} full screen">
      <img src="${esc(it.src)}" alt="${esc(it.alt)}" loading="lazy" />
      <figcaption>${esc(it.caption)} · ${esc(it.year)}</figcaption>
      ${i === 0 ? `<img class="scrap-sprig" src="${esc(m.floralBouquet)}" alt="" aria-hidden="true" loading="lazy" />` : ""}
    </figure>`).join("");

  const lb = $("#lightbox"), lbImg = $("#lb-img"), lbCap = $("#lb-cap");
  let lbIdx = 0;
  function showLb(i) {
    lbIdx = (i + gItems.length) % gItems.length;
    const it = gItems[lbIdx];
    lbImg.src = it.src; lbImg.alt = it.alt;
    lbCap.textContent = it.year && !it.caption.includes(it.year) ? `${it.caption} · ${it.year}` : it.caption;
  }
  function openLb(i) { showLb(i); lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); }
  function closeLb() { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); }
  $$("[data-lb]", col).forEach((el) => {
    el.addEventListener("click", () => openLb(Number(el.dataset.lb)));
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(Number(el.dataset.lb)); } });
  });
  $$(".hanging-frame", gTrack).forEach((el) => {
    el.addEventListener("click", () => {
      const idx = gItems.findIndex((x) => x.src === cfg.journey.milestones[Number(el.dataset.jidx)]?.image);
      openLb(idx >= 0 ? idx : 0);
    });
  });
  $("#lb-close").addEventListener("click", closeLb);
  $("#lb-prev").addEventListener("click", () => showLb(lbIdx - 1));
  $("#lb-next").addEventListener("click", () => showLb(lbIdx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeLb(); closeEventModal(); closeDrawer(); }
    if (lb.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") showLb(lbIdx - 1);
      if (e.key === "ArrowRight") showLb(lbIdx + 1);
    }
  });

  // -------------------------------------------------------------------------
  // 9. COTTON-RAG REPLY CARD → SERRATED PLATINUM ADMISSION TICKET (SCREEN 9)
  // -------------------------------------------------------------------------
  setText("rsvp-eyebrow", cfg.rsvp.eyebrow);
  setText("rsvp-title", cfg.rsvp.title);
  setText("rsvp-subtitle", cfg.rsvp.subtitle);
  const hasRsvpUrl = Boolean(cfg.rsvp.endpointUrl && cfg.rsvp.endpointUrl.trim());
  setText("rsvp-backend-note", hasRsvpUrl
    ? "Your reply will be delivered securely to the hosts."
    : "Preview mode: No server endpoint configured. Submitting issues a local platinum admission ticket and prepares your WhatsApp RSVP.");

  let att = "attending", guests = 2;
  const selEv = new Set(cfg.events.items.map((e) => e.name));
  const selDiet = new Set(["Vegetarian"]);
  $$("[data-att]").forEach((b) => b.addEventListener("click", () => {
    $$("[data-att]").forEach((x) => x.classList.remove("is-active")); b.classList.add("is-active"); att = b.dataset.att;
  }));
  $("#guest-dec").addEventListener("click", () => { guests = Math.max(1, guests - 1); $("#guest-val").textContent = guests; });
  $("#guest-inc").addEventListener("click", () => { guests = Math.min(cfg.rsvp.maxGuests || 8, guests + 1); $("#guest-val").textContent = guests; });
  $("#rsvp-events").innerHTML = cfg.events.items.map((ev) => `<button type="button" class="wax-tab is-active" data-ev="${esc(ev.name)}">${esc(ev.name)}</button>`).join("");
  $$("[data-ev]").forEach((b) => b.addEventListener("click", () => { b.classList.toggle("is-active"); selEv.has(b.dataset.ev) ? selEv.delete(b.dataset.ev) : selEv.add(b.dataset.ev); }));
  $("#rsvp-dietary").innerHTML = cfg.rsvp.dietaryOptions.map((d, i) => `<button type="button" class="wax-tab ${i===0?"is-active":""}" data-diet="${esc(d)}">${esc(d)}</button>`).join("");
  $$("[data-diet]").forEach((b) => b.addEventListener("click", () => { b.classList.toggle("is-active"); selDiet.has(b.dataset.diet) ? selDiet.delete(b.dataset.diet) : selDiet.add(b.dataset.diet); }));

  const rForm = $("#rsvp-form"), rConf = $("#rsvp-confirm");
  rForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("#rsvp-name").value.trim();
    if (!name) { $("#rsvp-name-err").textContent = "Please enter your full name."; $("#rsvp-name").focus(); return; }
    $("#rsvp-name-err").textContent = "";
    let saved = false;
    let statusMsg = "Local ticket issued — tap Send on WhatsApp below to deliver your RSVP to the hosts.";
    const payload = {
      name, phone: $("#rsvp-phone").value.trim(), attendance: att,
      guests: att === "attending" ? guests : 0,
      events: att === "attending" ? [...selEv] : [],
      dietary: att === "attending" ? [...selDiet] : [],
      message: $("#rsvp-note").value.trim(),
    };
    if (hasRsvpUrl) {
      try {
        const res = await fetch(cfg.rsvp.endpointUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        if (!res.ok) throw new Error();
        saved = true; statusMsg = "RSVP received by the hosts. You may also share a WhatsApp copy below.";
      } catch {
        statusMsg = "Could not reach the configured endpoint. Ticket shown locally — please tap Send on WhatsApp.";
      }
    }
    setText("pass-code", `#SJ25-${Math.floor(100 + Math.random() * 899)}`);
    setText("pass-name", name);
    setText("pass-meta", att === "attending" ? `Attending · ${guests} Guest${guests>1?"s":""}` : "Sending Warm Wishes from Afar");
    setText("pass-events", payload.events.length ? `Gatherings: ${payload.events.join(", ")}` : "");
    setText("pass-diet", payload.dietary.length ? `Dietary: ${payload.dietary.join(", ")}` : "");
    setText("pass-status-note", statusMsg);
    $("#pass-stamp").innerHTML = att === "attending" ? `<span>${saved?"Received":"Preview"}</span><strong>${esc(cfg.couple.anniversaryNumber)}th</strong><span>2027</span>` : `<span>Warm</span><strong>Wishes</strong><span>2027</span>`;
    const waDigits = String(cfg.rsvp.whatsappNumber || "").replace(/\D/g, "");
    const waMsg = `RSVP — ${cfg.couple.person1} & ${cfg.couple.person2} 25th Silver Jubilee\nName: ${name}\nResponse: ${att==="attending"?`Attending (${guests} guests)`:"Sending warm wishes"}${payload.events.length?`\nEvents: ${payload.events.join(", ")}`:""}${payload.message?`\nNote: ${payload.message}`:""}`;
    $("#rsvp-wa-btn").href = `https://wa.me/${waDigits}?text=${encodeURIComponent(waMsg)}`;
    rForm.hidden = true; rConf.hidden = false;
    particles.burst(0.5, 0.55, 54); audio.playWaxStamp();
    showToast(saved ? "RSVP received!" : "Platinum ticket issued!");
  });
  $("#rsvp-edit-btn").addEventListener("click", () => { rConf.hidden = true; rForm.hidden = false; });

  // -------------------------------------------------------------------------
  // 10. WAX-SEALED WISHES RIBBON + BUTTERFLY RELEASE (SCREEN 10)
  // -------------------------------------------------------------------------
  setText("wishes-eyebrow", cfg.wishes.eyebrow);
  setText("wishes-title", cfg.wishes.title);
  setText("wishes-subtitle", cfg.wishes.subtitle);
  const hasWishUrl = Boolean(cfg.wishes.endpointUrl && cfg.wishes.endpointUrl.trim());
  setText("wish-backend-note", hasWishUrl
    ? "Your blessing will be pinned to the couple's guestbook."
    : "Sample wishes shown. New notes save locally in this browser until a backend endpoint is configured.");
  const loadW = () => { try { const r = localStorage.getItem(cfg.wishes.storageKey); if (r) return JSON.parse(r); } catch {} return cfg.wishes.initial || []; };
  const paintW = () => {
    $("#wish-ribbon").innerHTML = loadW().map((w, i) => `
      <article class="note-slip" style="background-image:url('${esc(m.paperEmbossed)}');--note-rot:${(i%3===0?-2:i%3===1?1.8:-0.8)}deg">
        <p class="note-slip__msg">“${esc(w.message)}”</p>
        <div class="note-slip__by">${esc(w.name)}</div>
        <div class="note-slip__rel">${esc(w.relation || "Guest")} · ${esc(w.date || "")}</div>
      </article>`).join("");
  };
  paintW();
  $("#wish-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const nm = $("#wish-name").value.trim(), rel = $("#wish-rel").value.trim(), msg = $("#wish-msg").value.trim();
    if (!nm || !msg) { $("#wish-err").textContent = "Please add your name and blessing."; return; }
    $("#wish-err").textContent = "";
    const entry = { name: nm, relation: rel || "Warm Guest", message: msg, date: new Date().toLocaleDateString("en-GB", { month: "short", year: "numeric" }) };
    if (hasWishUrl) { try { await fetch(cfg.wishes.endpointUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(entry) }); } catch {} }
    try { localStorage.setItem(cfg.wishes.storageKey, JSON.stringify([entry, ...loadW()].slice(0, 18))); } catch {}
    $("#wish-form").reset(); paintW();
    // Release an ice-silver butterfly carrying the blessing upward!
    butterflies._spawn({ startX: 50, startY: 78, endX: 92, endY: 6, size: 52, duration: 4800 });
    audio.playChimeNote(1046.5);
    showToast("A butterfly carried your wish upward");
  });

  // Share, Copy Link, Chapter Drawer
  const shareUrl = cfg.meta.shareUrl || window.location.href;
  $("#share-wa-btn").href = `https://wa.me/?text=${encodeURIComponent(`Join us to celebrate the 25th Silver Jubilee of ${cfg.couple.person1} & ${cfg.couple.person2} (${cfg.couple.yearRange}) — ${cfg.couple.displayDay}, ${cfg.couple.displayDate}.\n${shareUrl}`)}`;
  $("#copy-link-btn").addEventListener("click", async () => { try { await navigator.clipboard.writeText(shareUrl); showToast("Invitation link copied"); } catch { showToast("Copy the address bar to share"); } });

  const drawer = $("#chapter-drawer");
  const openDrawer = () => { drawer.classList.add("is-open"); drawer.setAttribute("aria-hidden", "false"); };
  const closeDrawer = () => { drawer.classList.remove("is-open"); drawer.setAttribute("aria-hidden", "true"); };
  // Keep continuous side filigree ribbons hidden on Hero so marble arch breathes cleanly
  const syncRibbons = () => {
    document.body.classList.toggle("past-hero", window.scrollY > window.innerHeight * 0.48);
  };
  window.addEventListener("scroll", syncRibbons, { passive: true });
  syncRibbons();

  $("#menu-btn").addEventListener("click", openDrawer);
  $("#drawer-close").addEventListener("click", closeDrawer);
  drawer.addEventListener("click", (e) => { if (e.target === drawer) closeDrawer(); });
  $$(".chapter-link", drawer).forEach((a) => a.addEventListener("click", closeDrawer));

  // Gentle silk click sound + luminous tap ripple across interactive stationery controls
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".stationery-btn, .silk-ribbon, .wax-tab, .fab-pill, .sq-btn, .chapter-link");
    if (!btn) return;
    if (btn.id !== "seal-btn" && btn.id !== "opener-cta" && btn.id !== "music-btn") {
      audio.playButtonClick();
    }
    if (!document.body.classList.contains("motion-paused") && e.clientX && e.clientY) {
      const glow = document.createElement("span");
      glow.className = "tap-glow";
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
      document.body.appendChild(glow);
      glow.addEventListener("animationend", () => glow.remove(), { once: true });
    }
  });
})();
