/**
 * Tactile Brushed Antique-Gold Foil Scratch Card
 */
(function (global) {
  function initScratchFoil(opts = {}) {
    const canvas = opts.canvas;
    const revealBtn = opts.revealBtn;
    const monogram = opts.monogram || "A & V";
    const label = opts.label || "SCRATCH TO REVEAL";
    const onReveal = opts.onReveal || (() => {});
    if (!canvas) return null;

    let revealed = false;
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(260, Math.round(rect.width) || 340);
    const h = Math.max(150, Math.round(rect.height) || 184);
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");

    // Multi-stop brushed champagne-gold foil
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#b08336");
    grad.addColorStop(0.24, "#efd69d");
    grad.addColorStop(0.48, "#c89b49");
    grad.addColorStop(0.72, "#f8e8c3");
    grad.addColorStop(0.9, "#be9142");
    grad.addColorStop(1, "#986d26");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Brushed metallic sheen lines
    ctx.strokeStyle = "rgba(255, 252, 240, 0.28)";
    ctx.lineWidth = 1.4;
    for (let x = -h; x < w + h; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h * 0.52, h);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(89, 58, 17, 0.08)";
    for (let i = 0; i < 160; i++) {
      ctx.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 6, 1);
    }

    // Inner double gilded border
    ctx.strokeStyle = "rgba(22, 78, 60, 0.34)";
    ctx.lineWidth = 1;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(15, 15, w - 30, h - 30);
    ctx.setLineDash([]);

    // Embossed seal stamp
    ctx.fillStyle = "#164e3c";
    ctx.font = '600 12px "Cinzel", Georgia, serif';
    ctx.textAlign = "center";
    ctx.fillText(label, w / 2, h / 2 - 6);
    ctx.font = 'italic 22px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(monogram, w / 2, h / 2 + 24);

    let down = false;
    let strokes = 0;

    function revealAll() {
      if (revealed) return;
      revealed = true;
      canvas.classList.add("is-revealed");
      if (revealBtn) revealBtn.setAttribute("hidden", "");
      if (navigator.vibrate) try { navigator.vibrate([16, 28, 16]); } catch {}
      onReveal();
    }

    function scratchAt(cx, cy) {
      if (revealed) return;
      const r = canvas.getBoundingClientRect();
      const x = ((cx - r.left) / r.width) * w;
      const y = ((cy - r.top) / r.height) * h;
      ctx.globalCompositeOperation = "destination-out";
      const rg = ctx.createRadialGradient(x, y, 10, x, y, 30);
      rg.addColorStop(0, "rgba(0,0,0,1)");
      rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(x, y, 30, 0, Math.PI * 2);
      ctx.fill();

      strokes++;
      if (strokes % 8 === 0) {
        const d = ctx.getImageData(0, 0, w, h).data;
        let cleared = 0;
        for (let i = 3; i < d.length; i += 32) {
          if (d[i] < 40) cleared++;
        }
        if (cleared / (d.length / 32) > 0.34) revealAll();
      }
    }

    canvas.addEventListener("pointerdown", (e) => {
      down = true;
      try { canvas.setPointerCapture(e.pointerId); } catch {}
      scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (down) scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointerup", () => { down = false; });
    canvas.addEventListener("pointercancel", () => { down = false; });
    if (revealBtn) revealBtn.addEventListener("click", revealAll);

    return { reveal: revealAll };
  }

  global.InvScratchFoil = { init: initScratchFoil };
})(window);
