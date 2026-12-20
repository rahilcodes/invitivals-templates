/**
 * Moonlit Platinum — DPR-Smooth Film Auto-Scroll with SVG Progress Ring
 */
(function (global) {
  class FilmAutoScroll {
    constructor(btn, opts = {}) {
      this.btn = btn;
      this.ringFill = btn ? btn.querySelector(".auto-ring__fill") : null;
      this.circumference = Number(opts.circumference || 144.5);
      this.secondsPerScreen = Number(opts.secondsPerScreen || 11.5);
      this.idleResumeMs = Number(opts.idleResumeMs || 2800);
      this.onToast = opts.onToast || (() => {});
      this.enabled = false;
      this.touching = false;
      this.holdUntil = 0;
      this.pos = 0;
      this.ramp = 0;
      this.lastTime = 0;
      this.beat = 0;
      this.frameDts = [];
      this.rafId = null;
      this.reduced = false; // Explicit user tap on Scroll always works unless paused via drawer toggle
      this._bind();
    }

    _maxY() { return Math.max(0, document.documentElement.scrollHeight - global.innerHeight); }
    _isBlocked() {
      if (document.hidden || document.body.classList.contains("is-locked")) return true;
      const a = document.activeElement;
      if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return true;
      if (document.querySelector(".lightbox.is-open, .chapter-drawer.is-open, .event-modal.is-open")) return true;
      return false;
    }
    _paintRing() {
      if (!this.ringFill) return;
      const m = this._maxY();
      const p = m > 0 ? Math.max(0, Math.min(1, global.scrollY / m)) : 0;
      this.ringFill.setAttribute("stroke-dashoffset", (this.circumference * (1 - p)).toFixed(2));
    }
    _syncBtn() {
      if (!this.btn) return;
      this.btn.classList.toggle("is-autoscrolling", this.enabled);
      this.btn.setAttribute("aria-pressed", String(this.enabled));
      this.btn.setAttribute("aria-label", this.enabled ? "Pause auto-scroll" : "Auto-scroll invitation");
      const lbl = this.btn.querySelector(".fab-label");
      if (lbl) lbl.textContent = this.enabled ? "Pause" : "Scroll";
      const playIco = this.btn.querySelector(".ico-play");
      const pauseIco = this.btn.querySelector(".ico-pause");
      if (playIco) this.enabled ? playIco.setAttribute("hidden", "") : playIco.removeAttribute("hidden");
      if (pauseIco) this.enabled ? pauseIco.removeAttribute("hidden") : pauseIco.setAttribute("hidden", "");
    }
    _bind() {
      if (this.btn) this.btn.addEventListener("click", () => this.toggle());
      const hold = (e) => {
        if (this.btn && e && e.target && this.btn.contains(e.target)) return;
        this.holdUntil = performance.now() + this.idleResumeMs;
      };
      global.addEventListener("touchstart", (e) => {
        if (this.btn && this.btn.contains(e.target)) return;
        this.touching = true;
      }, { passive: true, capture: true });
      global.addEventListener("touchend", () => {
        this.touching = false;
        this.holdUntil = performance.now() + this.idleResumeMs;
      }, { passive: true, capture: true });
      ["wheel", "mousedown", "keydown"].forEach((ev) =>
        global.addEventListener(ev, hold, { passive: true, capture: true })
      );
      global.addEventListener("scroll", () => this._paintRing(), { passive: true });
    }
    _tick(now) {
      this.rafId = requestAnimationFrame((t) => this._tick(t));
      const dt = this.lastTime ? now - this.lastTime : 16.7;
      this.lastTime = now;
      if (dt > 0 && dt < 1500) {
        this.frameDts.push(dt);
        if (this.frameDts.length > 24) this.frameDts.shift();
      }
      this._paintRing();
      if (!this.enabled || this.touching || now < this.holdUntil || this._isBlocked()) {
        this.ramp = 0; this.beat = 0; return;
      }
      const m = this._maxY();
      if (m <= 0) return;
      if (Math.abs(global.scrollY - this.pos) > 3) this.pos = global.scrollY;
      if (this.pos >= m - 1) { this.stop(true); return; }
      const sorted = this.frameDts.slice().sort((a, b) => a - b);
      const frame = sorted.length ? sorted[sorted.length >> 1] : 16.7;
      const unit = 1 / (global.devicePixelRatio || 1);
      this.ramp = Math.min(1, this.ramp + dt / 1200);
      const ease = 0.28 + 0.72 * this.ramp * this.ramp * (3 - 2 * this.ramp);
      const perFrame = (global.innerHeight / this.secondsPerScreen) * (frame / 1000) / unit * ease;
      let step = 0;
      if (perFrame >= 1) step = Math.round(perFrame);
      else {
        this.beat++;
        if (this.beat >= Math.max(1, Math.round(1 / perFrame))) { this.beat = 0; step = 1; }
      }
      if (!step) return;
      this.pos = Math.min(m, this.pos + step * unit);
      global.scrollTo(0, this.pos);
    }
    startLoop() { if (!this.rafId) this.rafId = requestAnimationFrame((t) => this._tick(t)); }
    start(silent = false) {
      if (this.reduced) { this.onToast("Auto-scroll paused for reduced motion"); return; }
      this.pos = global.scrollY; this.ramp = 0; this.holdUntil = 0; this.enabled = true;
      this._syncBtn(); this.startLoop();
      if (!silent) this.onToast("Cinematic auto-scroll on · scroll anytime to pause");
    }
    stop(end = false) { this.enabled = false; this._syncBtn(); if (end) this.onToast("End of invitation"); }
    toggle() { this.enabled ? (this.stop(), this.onToast("Auto-scroll paused")) : this.start(); }
  }

  global.MoonlitAutoScroll = FilmAutoScroll;
})(window);
