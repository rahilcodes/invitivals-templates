/**
 * Moonlit Platinum — Articulated 3-Piece Ice-Silver Butterfly Flock
 * Separate body + left wing + right wing flapping with real perspective across full viewport.
 */
(function (global) {
  class SilverButterflies {
    constructor(layerEl, assets = {}, enabled = true) {
      this.layer = layerEl;
      this.bodySrc = assets.body || "";
      this.wingLSrc = assets.wingLeft || "";
      this.wingRSrc = assets.wingRight || "";
      this.reduced = false; // Motion is controlled via explicit in-app drawer toggle (`body.motion-paused`)
      this.enabled = enabled && !this.reduced && Boolean(this.layer && this.bodySrc);
    }

    _spawn(opts = {}) {
      if (!this.enabled) return;
      const size = opts.size || 38 + Math.random() * 20;
      const flap = opts.flap || 0.22 + Math.random() * 0.1;
      const duration = opts.duration || 5600 + Math.random() * 2600;

      const el = document.createElement("div");
      el.className = "silver-butterfly";
      el.style.setProperty("--bf-size", `${size}px`);
      el.style.setProperty("--bf-flap", `${flap}s`);
      el.innerHTML = `
        <img class="silver-butterfly__wl" src="${this.wingLSrc}" alt="" aria-hidden="true" />
        <img class="silver-butterfly__wr" src="${this.wingRSrc}" alt="" aria-hidden="true" />
        <img src="${this.bodySrc}" alt="" aria-hidden="true" />
      `;
      this.layer.appendChild(el);

      const sx = opts.startX ?? -8;
      const sy = opts.startY ?? 52 + Math.random() * 28;
      const ex = opts.endX ?? 108;
      const ey = opts.endY ?? 10 + Math.random() * 28;
      const cx = (sx + ex) / 2 + (Math.random() - 0.5) * 36;
      const cy = Math.min(sy, ey) - 18 - Math.random() * 20;

      const t0 = performance.now() + (opts.delay || 0);
      const step = (now) => {
        if (now < t0) {
          el.style.opacity = "0";
          requestAnimationFrame(step);
          return;
        }
        const u = Math.min(1, (now - t0) / duration);
        const inv = 1 - u;
        const x = inv * inv * sx + 2 * inv * u * cx + u * u * ex;
        const y = inv * inv * sy + 2 * inv * u * cy + u * u * ey + Math.sin(u * Math.PI * 6) * 2.4;
        const dx = 2 * inv * (cx - sx) + 2 * u * (ex - cx);
        const dy = 2 * inv * (cy - sy) + 2 * u * (ey - cy);
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        const fade = u < 0.12 ? u / 0.12 : u > 0.85 ? (1 - u) / 0.15 : 1;

        el.style.opacity = String(fade);
        el.style.left = `${x}%`;
        el.style.top = `${y}%`;
        el.style.transform = `translate(-50%, -50%) rotate(${angle.toFixed(1)}deg)`;
        if (u < 1) requestAnimationFrame(step);
        else el.remove();
      };
      requestAnimationFrame(step);
    }

    releaseOpening() {
      this._spawn({ startX: -6, startY: 56, endX: 108, endY: 16, size: 54, duration: 5400, delay: 180 });
      this._spawn({ startX: 106, startY: 64, endX: -8, endY: 22, size: 44, duration: 6000, delay: 560 });
      this._spawn({ startX: 20, startY: 104, endX: 88, endY: -8, size: 38, duration: 6500, delay: 1020 });
    }

    startAmbient(intervalMs = 13000) {
      if (!this.enabled) return;
      setInterval(() => {
        if (document.hidden || document.body.classList.contains("is-locked") || document.body.classList.contains("motion-paused")) return;
        const left = Math.random() > 0.48;
        this._spawn({
          startX: left ? -8 : 108,
          startY: 34 + Math.random() * 44,
          endX: left ? 108 : -8,
          endY: 8 + Math.random() * 34,
          size: 34 + Math.random() * 16,
          duration: 6200 + Math.random() * 2200,
        });
      }, intervalMs);
    }
  }

  global.SilverButterflies = SilverButterflies;
})(window);
