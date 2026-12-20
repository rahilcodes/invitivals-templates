/**
 * Moonlit Platinum v3 — DPR-Sharp Brushed Sterling-Silver Foil Scratch Card
 * Fixes bitmap aspect-ratio stretching (uses exact live CSS box size * DPR)
 * and supports clean reset() so guests can replay the scroll anytime.
 */
(function (global) {
  function initSilverScratch(opts = {}) {
    const canvas = opts.canvas;
    const revealBtn = opts.revealBtn;
    const label = opts.label || "BRUSH TO REVEAL";
    const monogram = opts.monogram || "A & R · 25";
    const onReveal = opts.onReveal || (() => {});
    const onScratch = opts.onScratch || (() => {});
    if (!canvas) return null;

    let revealed = false;
    let w = 268;
    let h = 92;
    const ctx = canvas.getContext("2d");

    function paintFoil() {
      const rect = (canvas.parentElement || canvas).getBoundingClientRect();
      w = Math.max(180, Math.round(rect.width) || 268);
      h = Math.max(58, Math.round(rect.height) || 92);
      const dpr = Math.min(global.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";

      // Multi-stop brushed platinum/silver foil surface
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#7c8ca2");
      g.addColorStop(0.2, "#eaf1fa");
      g.addColorStop(0.42, "#b5c2d4");
      g.addColorStop(0.68, "#f7faff");
      g.addColorStop(0.86, "#a4b3c7");
      g.addColorStop(1, "#708097");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Brushed metallic grain & diagonal sheen lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.34)";
      ctx.lineWidth = 1;
      for (let x = -h; x < w + h; x += 12) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + h * 0.56, h);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(18, 34, 62, 0.08)";
      for (let i = 0; i < 160; i++) {
        ctx.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 5, 1);
      }

      // Inner double engraved hairline border scaled to live box height
      const pad = Math.min(8, Math.round(h * 0.1));
      ctx.strokeStyle = "rgba(16, 32, 58, 0.38)";
      ctx.lineWidth = 1;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
      ctx.setLineDash([3, 3]);
      ctx.strokeRect(pad + 4, pad + 4, w - (pad + 4) * 2, h - (pad + 4) * 2);
      ctx.setLineDash([]);

      // Crisp proportional center typography (zero distortion!)
      const titlePx = Math.max(9, Math.min(12, Math.round(h * 0.135)));
      const monoPx = Math.max(13, Math.min(19, Math.round(h * 0.22)));
      ctx.fillStyle = "#10203a";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `600 ${titlePx}px "Cinzel", Georgia, serif`;
      ctx.fillText(label, w / 2, h / 2 - Math.round(h * 0.12));
      ctx.font = `italic ${monoPx}px "Cormorant Garamond", Georgia, serif`;
      ctx.fillText(monogram, w / 2, h / 2 + Math.round(h * 0.16));
    }

    function revealAll() {
      if (revealed) return;
      revealed = true;
      canvas.classList.add("is-revealed");
      if (revealBtn) { revealBtn.hidden = true; revealBtn.style.display = "none"; }
      if (navigator.vibrate) try { navigator.vibrate([16, 26, 16]); } catch {}
      onReveal();
    }

    function resetFoil() {
      revealed = false;
      canvas.classList.remove("is-revealed");
      if (revealBtn) { revealBtn.hidden = false; revealBtn.style.display = ""; }
      paintFoil();
    }

    function scratch(cx, cy) {
      if (revealed) return;
      onScratch();
      const r = canvas.getBoundingClientRect();
      const x = ((cx - r.left) / r.width) * w;
      const y = ((cy - r.top) / r.height) * h;
      const brushR = Math.max(18, Math.min(30, h * 0.36));
      ctx.globalCompositeOperation = "destination-out";
      const rg = ctx.createRadialGradient(x, y, brushR * 0.32, x, y, brushR);
      rg.addColorStop(0, "rgba(0,0,0,1)");
      rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(x, y, brushR, 0, Math.PI * 2);
      ctx.fill();

      strokes++;
      if (strokes % 7 === 0) {
        const d = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let cleared = 0;
        for (let i = 3; i < d.length; i += 64) if (d[i] < 40) cleared++;
        if (cleared / (d.length / 64) > 0.32) revealAll();
      }
    }

    let down = false;
    let strokes = 0;
    paintFoil();

    if (!canvas.dataset.boundScratch) {
      canvas.dataset.boundScratch = "1";
      canvas.addEventListener("pointerdown", (e) => {
        down = true;
        try { canvas.setPointerCapture(e.pointerId); } catch {}
        scratch(e.clientX, e.clientY);
      });
      canvas.addEventListener("pointermove", (e) => { if (down) scratch(e.clientX, e.clientY); });
      canvas.addEventListener("pointerup", () => (down = false));
      canvas.addEventListener("pointercancel", () => (down = false));
      if (revealBtn) revealBtn.addEventListener("click", revealAll);
      global.addEventListener("resize", () => { if (!revealed) paintFoil(); }, { passive: true });
    }

    return { reveal: revealAll, reset: resetFoil, repaint: paintFoil };
  }

  global.SilverScratch = { init: initSilverScratch };
})(window);