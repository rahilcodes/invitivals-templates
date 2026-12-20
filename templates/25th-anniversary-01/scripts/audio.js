/**
 * =========================================================================
 *  MOONLIT PLATINUM v4 — CINEMATIC FOLEY & DUAL-CHANNEL AUDIO ENGINE
 *  100% local Web Audio procedural foley + looping felt-piano/celesta WAV:
 *   - Palace door opening sequence (wax snap + wooden creak/whoosh + chime)
 *   - Soft linen paper rustle (Scroll unroll/roll-up & Event Folio gatefold)
 *   - Silver coin clink (3D medallion flip)
 *   - Wax-stamp thud + harmonic chord (RSVP Platinum Ticket)
 *   - Silk tactile button tap & delicate foil scratch whisper
 * =========================================================================
 */
(function (global) {
  class MoonlitAudio {
    constructor(cfg = {}, features = {}) {
      this.musicEnabled = features.music !== false && cfg.enabled !== false;
      this.sfxEnabled = features.soundEffects !== false;
      this.muted = false;
      this.chimeSrc = cfg.chimeSrc || "";
      this.musicSrc = cfg.src || "";
      this.targetVolume = Number(cfg.volume ?? 0.44);
      this.playing = false;
      this.musicEl = null;
      this.chimeEl = null;
      this.fadeTimer = null;
      this.ctx = null;
      this.noiseBuf = null;
      this.lastScratchAt = 0;
      this.available = true;

      if (this.chimeSrc && this.sfxEnabled) {
        this.chimeEl = new Audio(this.chimeSrc);
        this.chimeEl.volume = 0.62;
        this.chimeEl.preload = "auto";
      }
      if (this.musicSrc && this.musicEnabled) {
        this.musicEl = new Audio(this.musicSrc);
        this.musicEl.loop = true;
        this.musicEl.volume = 0;
        this.musicEl.preload = "metadata";
        this.musicEl.addEventListener("error", () => { this.available = false; });
      }
    }

    _ac() {
      if (!this.sfxEnabled || this.muted) return null;
      try {
        const AC = global.AudioContext || global.webkitAudioContext;
        if (!AC) return null;
        if (!this.ctx) this.ctx = new AC();
        if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
        if (!this.noiseBuf && this.ctx) {
          const len = this.ctx.sampleRate * 1.6;
          this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
          const data = this.noiseBuf.getChannelData(0);
          for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        }
        return this.ctx;
      } catch {
        return null;
      }
    }

    /** Multi-stage palace door opening: wax-seal snap → timber creak/whoosh → chime */
    playDoorOpen() {
      if (!this.sfxEnabled || this.muted) return;
      const ctx = this._ac();
      if (ctx && this.noiseBuf) {
        const now = ctx.currentTime;
        // 1) Crisp wax-seal crack/snap
        const crack = ctx.createBufferSource();
        crack.buffer = this.noiseBuf;
        const cFilter = ctx.createBiquadFilter();
        cFilter.type = "bandpass"; cFilter.frequency.value = 1850; cFilter.Q.value = 2.6;
        const cGain = ctx.createGain();
        cGain.gain.setValueAtTime(0.0001, now);
        cGain.gain.exponentialRampToValueAtTime(0.14, now + 0.008);
        cGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
        crack.connect(cFilter).connect(cGain).connect(ctx.destination);
        crack.start(now); crack.stop(now + 0.14);

        // 2) Heavy palace door swing whoosh + warm airy sweep
        const whoosh = ctx.createBufferSource();
        whoosh.buffer = this.noiseBuf;
        const wFilter = ctx.createBiquadFilter();
        wFilter.type = "lowpass";
        wFilter.frequency.setValueAtTime(160, now + 0.18);
        wFilter.frequency.exponentialRampToValueAtTime(640, now + 0.72);
        wFilter.frequency.exponentialRampToValueAtTime(190, now + 1.48);
        const wGain = ctx.createGain();
        wGain.gain.setValueAtTime(0.0001, now + 0.18);
        wGain.gain.exponentialRampToValueAtTime(0.12, now + 0.62);
        wGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);
        whoosh.connect(wFilter).connect(wGain).connect(ctx.destination);
        whoosh.start(now + 0.16); whoosh.stop(now + 1.6);

        // 3) Subtle warm timber hinge resonance
        const creak = ctx.createOscillator();
        const crGain = ctx.createGain();
        creak.type = "triangle";
        creak.frequency.setValueAtTime(112, now + 0.24);
        creak.frequency.linearRampToValueAtTime(84, now + 0.92);
        crGain.gain.setValueAtTime(0.0001, now + 0.24);
        crGain.gain.exponentialRampToValueAtTime(0.045, now + 0.36);
        crGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.0);
        creak.connect(crGain).connect(ctx.destination);
        creak.start(now + 0.22); creak.stop(now + 1.05);
      }
      // 4) Ceremonial silver chime blooms slightly after the crack
      setTimeout(() => this.playChime(), 120);
    }

    /** Soft linen paper-rustle foley for Scroll unroll & Event Folio gatefold */
    playPaperRustle(duration = 0.42) {
      const ctx = this._ac();
      if (!ctx || !this.noiseBuf) return;
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(1200, now);
      bp.frequency.exponentialRampToValueAtTime(2400, now + duration * 0.55);
      bp.frequency.exponentialRampToValueAtTime(980, now + duration);
      bp.Q.value = 1.1;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.068, now + duration * 0.28);
      g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      src.connect(bp).connect(g).connect(ctx.destination);
      src.start(now); src.stop(now + duration + 0.04);
    }

    /** Delicate silver coin clink on 3D medallion flip */
    playCoinClink() {
      const ctx = this._ac();
      if (!ctx) return;
      const now = ctx.currentTime;
      [2120, 3440, 4880].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = f;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(i === 0 ? 0.042 : 0.018, now + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.55 - i * 0.12);
        osc.connect(g).connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.6);
      });
    }

    /** Deep warm wax-stamp thud + silver harmonic confirm on RSVP Ticket */
    playWaxStamp() {
      const ctx = this._ac();
      if (ctx) {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.16, now + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        osc.connect(g).connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.26);
      }
      setTimeout(() => this.playChime(), 90);
    }

    /** Ultra-soft silk button tap click (tasteful, never loud/harsh) */
    playButtonClick() {
      const ctx = this._ac();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(640, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.04);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.024, now + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      osc.connect(g).connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.09);
    }

    /** Subtle throttled foil-brush whisper while scratching */
    playScratchWhisper() {
      const nowMs = performance.now();
      if (nowMs - this.lastScratchAt < 65) return;
      this.lastScratchAt = nowMs;
      const ctx = this._ac();
      if (!ctx || !this.noiseBuf) return;
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass"; hp.frequency.value = 3200;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.022, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      src.connect(hp).connect(g).connect(ctx.destination);
      src.start(now, Math.random() * 0.8, 0.07);
    }

    playChime() {
      if (!this.sfxEnabled || this.muted) return;
      if (this.chimeEl) {
        try {
          this.chimeEl.currentTime = 0;
          this.chimeEl.play().catch(() => this._synthCrystalChime());
          return;
        } catch {}
      }
      this._synthCrystalChime();
    }

    playChimeNote(freq = 587.33) {
      const ctx = this._ac();
      if (!ctx) return;
      const now = ctx.currentTime + 0.01;
      [1, 2.002, 4.006].forEach((mult, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq * mult;
        const peak = idx === 0 ? 0.08 : idx === 1 ? 0.028 : 0.012;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(peak, now + 0.018);
        g.gain.exponentialRampToValueAtTime(0.0001, now + (idx === 0 ? 2.4 : 1.1));
        osc.connect(g).connect(ctx.destination);
        osc.start(now); osc.stop(now + 2.5);
      });
    }

    playSoftTick() {
      const ctx = this._ac();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1180, now);
      osc.frequency.exponentialRampToValueAtTime(1568, now + 0.09);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.03, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
      osc.connect(g).connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.36);
    }

    _synthCrystalChime() {
      const ctx = this._ac();
      if (!ctx) return;
      const now = ctx.currentTime + 0.02;
      [587.33, 739.99, 880.0, 1174.66, 1318.51, 1479.98].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, now + i * 0.09);
        g.gain.exponentialRampToValueAtTime(0.055, now + i * 0.09 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 2.2);
        osc.connect(g).connect(ctx.destination);
        osc.start(now + i * 0.09); osc.stop(now + i * 0.09 + 2.3);
      });
    }

    _fadeTo(target, ms = 1300) {
      if (!this.musicEl) return;
      clearInterval(this.fadeTimer);
      const start = this.musicEl.volume;
      const steps = 22;
      let n = 0;
      this.fadeTimer = setInterval(() => {
        n++;
        const v = start + ((target - start) * n) / steps;
        this.musicEl.volume = Math.max(0, Math.min(1, v));
        if (n >= steps) {
          clearInterval(this.fadeTimer);
          if (target === 0 && !this.playing) this.musicEl.pause();
        }
      }, ms / steps);
    }

    async start() {
      this.muted = false;
      if (!this.musicEnabled || !this.musicEl || !this.available) return false;
      try {
        await this.musicEl.play();
        this.playing = true;
        this._fadeTo(this.targetVolume, 1600);
        return true;
      } catch {
        this.playing = false;
        return false;
      }
    }

    pause() {
      this.playing = false;
      this.muted = true;
      if (this.musicEl) this._fadeTo(0, 420);
    }

    async toggle() {
      if (this.playing) {
        this.pause();
        return false;
      }
      return await this.start();
    }
  }

  global.MoonlitAudio = MoonlitAudio;
})(window);
