/**
 * =========================================================================
 *  MOONLIT PLATINUM v5 — SIDE-LANE BOTANICAL PETALS & SHORT SEAL BURSTS
 *  - Infinite ambient loop: real curled white rose petals strictly confined
 *    to LEFT & RIGHT side margins so center names, medallion, scroll & folios
 *    stay 100% spotless and dust-free! (Butterflies roam freely everywhere.)
 *  - One-shot interaction bursts: fade out cleanly in ~1.0–1.5 seconds.
 * =========================================================================
 */
(function (global) {
  class SilverParticles {
    constructor(canvas, opts = {}) {
      this.canvas = canvas;
      this.ctx = canvas ? canvas.getContext("2d") : null;
      this.reduced = false;
      this.w = 0;
      this.h = 0;
      this.items = [];
      this.bursts = [];
      this.sprites = [];
      this.rafId = null;
      this.enabled = opts.enabled !== false;
      this.spriteUrls = opts.sprites || [
        "./assets/decor/petal-1.webp",
        "./assets/decor/petal-2.webp",
        "./assets/decor/petal-3.webp",
        "./assets/decor/petal-4.webp",
        "./assets/decor/petal-5.webp",
      ];

      if (this.canvas && this.ctx && this.enabled) {
        this._resize();
        global.addEventListener("resize", () => this._resize(), { passive: true });
        this._loadSprites();
        // Sparse, unmistakable curled rose petals drifting strictly down the two side lanes
        this._seed(opts.count || (global.innerWidth > 768 ? 16 : 10));
        this.rafId = requestAnimationFrame(() => this._tick());
      }
    }

    _loadSprites() {
      this.sprites = this.spriteUrls.map((src) => {
        const img = new Image();
        img.decoding = "async";
        img.src = src;
        return img;
      });
    }

    _resize() {
      const dpr = Math.min(global.devicePixelRatio || 1, 2);
      this.w = global.innerWidth;
      this.h = global.innerHeight;
      this.canvas.width = Math.floor(this.w * dpr);
      this.canvas.height = Math.floor(this.h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    _laneBounds(side) {
      const ratio = this.w < 768 ? 0.16 : 0.21;
      return side === 0
        ? [12, Math.max(24, this.w * ratio)]
        : [Math.min(this.w - 24, this.w * (1 - ratio)), this.w - 12];
    }

    _makeSidePetal(idx) {
      const side = idx % 2; // 0 = left lane, 1 = right lane
      const [minX, maxX] = this._laneBounds(side);
      const isNear = idx % 5 === 0;
      const depth = isNear ? 1.15 : 0.72 + Math.random() * 0.36;
      return {
        side,
        near: isNear,
        spriteIdx: idx % Math.max(1, this.spriteUrls.length),
        x: minX + Math.random() * (maxX - minX),
        y: Math.random() * this.h,
        depth,
        // Larger, unmistakably botanical curled rose petals (ZERO dust-sized flecks!)
        size: isNear ? 28 + Math.random() * 10 : 20 + Math.random() * 10,
        vx: (-0.18 + Math.random() * 0.36) * depth,
        vy: (0.48 + Math.random() * 0.48) * depth,
        rot: Math.random() * Math.PI * 2,
        vr: (-0.018 + Math.random() * 0.036) * depth,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.012 + Math.random() * 0.012,
        swayAmp: 0.45 * depth,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: 0.02 + Math.random() * 0.026,
        alpha: isNear ? 0.56 + Math.random() * 0.18 : 0.66 + Math.random() * 0.22,
      };
    }

    _seed(count) {
      this.items = Array.from({ length: count }, (_, i) => this._makeSidePetal(i));
    }

    /** Short-lived floral shower strictly cascading down left & right arches (clears in ~1.5s) */
    showerFromTop(count = 20) {
      if (!this.ctx || !this.enabled) return;
      const total = this.w < 768 ? Math.round(count * 0.65) : count;
      for (let i = 0; i < total; i++) {
        const side = i % 2;
        const [minX, maxX] = this._laneBounds(side);
        const depth = 0.78 + Math.random() * 0.55;
        this.bursts.push({
          kind: "petalSprite",
          spriteIdx: i % Math.max(1, this.spriteUrls.length),
          x: minX + Math.random() * (maxX - minX),
          y: -24 - Math.random() * (this.h * 0.32),
          vx: (side === 0 ? 0.35 : -0.35) * Math.random(),
          vy: (2.2 + Math.random() * 2.4) * depth,
          g: 0.024,
          size: 20 + Math.random() * 14,
          rot: Math.random() * Math.PI * 2,
          vr: (-0.05 + Math.random() * 0.1) * depth,
          swayPhase: Math.random() * Math.PI * 2,
          flipPhase: Math.random() * Math.PI * 2,
          life: 1,
          decay: 0.011 + Math.random() * 0.005, // Gone cleanly in ~1.3–1.6s!
        });
      }
    }

    /** Crisp 1.0–1.5s radial seal-break / chime / ticket burst (NO lingering dots!) */
    burst(nx = 0.5, ny = 0.5, count = 48) {
      if (!this.ctx || !this.enabled) return;
      const ox = this.w * nx;
      const oy = this.h * ny;
      const palette = ["#ffffff", "#dce8ff", "#c4cfdd", "#f2f6fc", "#a8bad4", "#f7ead0"];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.34;
        const speed = 2.4 + Math.random() * 7.2;
        const isPetal = i % 3 === 0;
        this.bursts.push({
          kind: isPetal ? "petalSprite" : "star",
          spriteIdx: i % Math.max(1, this.spriteUrls.length),
          x: ox,
          y: oy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.6,
          g: isPetal ? 0.05 : 0.085,
          size: isPetal ? 18 + Math.random() * 12 : 2.6 + Math.random() * 3.0,
          rot: Math.random() * Math.PI * 2,
          vr: -0.1 + Math.random() * 0.2,
          swayPhase: Math.random() * Math.PI * 2,
          flipPhase: Math.random() * Math.PI * 2,
          color: palette[i % palette.length],
          life: 1,
          decay: isPetal ? 0.014 + Math.random() * 0.006 : 0.018 + Math.random() * 0.010, // Vanishes cleanly inside 1.0–1.5s!
        });
      }
    }

    _drawStar(ctx, r) {
      ctx.beginPath();
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * r * 1.45, Math.sin(a) * r * 1.45);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * r * 0.36, Math.sin(a + Math.PI / 4) * r * 0.36);
      }
      ctx.closePath();
      ctx.fill();
    }

    _drawPetalSprite(ctx, spriteIdx, size, rot, flipPhase, alpha, isNear) {
      const img = this.sprites[spriteIdx];
      if (!img || !img.complete || !img.naturalWidth) return;
      const aspect = img.naturalHeight / img.naturalWidth;
      const w = size;
      const h = size * aspect;
      const scaleX = 0.52 + 0.48 * Math.abs(Math.cos(flipPhase));
      const scaleY = 0.78 + 0.22 * Math.abs(Math.sin(flipPhase * 0.7));
      ctx.rotate(rot);
      ctx.scale(scaleX, scaleY);
      ctx.globalAlpha = alpha;
      ctx.shadowColor = isNear ? "rgba(18, 34, 62, 0.28)" : "rgba(18, 34, 62, 0.22)";
      ctx.shadowBlur = isNear ? 12 : 6;
      ctx.shadowOffsetY = isNear ? 4 : 2;
      ctx.drawImage(img, -w / 2, -h / 2, w, h);
    }

    _tick() {
      this.rafId = requestAnimationFrame(() => this._tick());
      if (document.hidden || document.body.classList.contains("motion-paused")) return;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      // Continuous loop: side-lane curled rose petals ONLY (center reading lane stays 100% clear!)
      for (const p of this.items) {
        const [minX, maxX] = this._laneBounds(p.side);
        p.swayPhase += p.swaySpeed;
        p.flipPhase += p.flipSpeed;
        p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp;
        p.y += p.vy;
        p.rot += p.vr;

        if (p.x < minX) { p.x = minX; p.vx = Math.abs(p.vx); }
        if (p.x > maxX) { p.x = maxX; p.vx = -Math.abs(p.vx); }
        if (p.y > this.h + 48) { p.y = -34; p.x = minX + Math.random() * (maxX - minX); }

        ctx.save();
        ctx.translate(p.x, p.y);
        this._drawPetalSprite(ctx, p.spriteIdx, p.size, p.rot, p.flipPhase, p.alpha, p.near);
        ctx.restore();
      }

      // Temporary one-shot bursts & side showers (vanish inside ~1.0–1.6s!)
      for (let i = this.bursts.length - 1; i >= 0; i--) {
        const b = this.bursts[i];
        b.vy += b.g;
        b.vx *= b.kind === "petalSprite" ? 0.992 : 0.975;
        b.swayPhase = (b.swayPhase || 0) + 0.04;
        b.flipPhase = (b.flipPhase || 0) + 0.055;
        b.x += b.vx + (b.kind === "petalSprite" ? Math.sin(b.swayPhase) * 0.5 : 0);
        b.y += b.vy;
        b.rot += b.vr;
        b.life -= b.decay;
        if (b.life <= 0 || b.y > this.h + 70) { this.bursts.splice(i, 1); continue; }

        ctx.save();
        ctx.translate(b.x, b.y);
        if (b.kind === "petalSprite") {
          this._drawPetalSprite(ctx, b.spriteIdx, b.size, b.rot, b.flipPhase, Math.max(0, Math.min(0.92, b.life * 1.1)), false);
        } else {
          ctx.rotate(b.rot);
          ctx.globalAlpha = Math.max(0, b.life);
          ctx.fillStyle = b.color;
          ctx.shadowColor = "rgba(180, 210, 255, 0.85)";
          ctx.shadowBlur = 7;
          this._drawStar(ctx, b.size);
        }
        ctx.restore();
      }
    }
  }

  global.SilverParticles = SilverParticles;
})(window);
