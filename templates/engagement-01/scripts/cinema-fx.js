/**
 * Noor-e-Sagai — 60 FPS Living Cinema Canvas Engine
 * Renders continuous golden-hour sunbeams, drifting bokeh dust motes,
 * rising warm embers, and celebratory sparkle bursts (unlock / scratch / RSVP).
 * Zero external libraries. Pauses cleanly when body.motion-paused is active.
 */
(function (global) {
  let canvas = null;
  let ctx = null;
  let rafId = null;
  let w = 0;
  let h = 0;
  let dpr = 1;
  let paused = false;
  let lastT = 0;

  const motes = [];
  const bursts = [];
  const beams = [];

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function resize() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    motes.length = 0;
    const count = w >= 768 ? 54 : 36;
    for (let i = 0; i < count; i++) {
      const layer = Math.random(); // 0 = far bokeh, 1 = crisp near sparkle
      motes.push({
        x: rand(0, w),
        y: rand(0, h),
        r: layer < 0.3 ? rand(10, 26) : rand(1.4, 3.8),
        vx: rand(-6, 6),
        vy: layer < 0.3 ? rand(-6, -2) : rand(-18, -7),
        alpha: layer < 0.3 ? rand(0.05, 0.13) : rand(0.32, 0.78),
        phase: rand(0, Math.PI * 2),
        speed: rand(1.1, 2.8),
        hue: Math.random() > 0.3 ? "gold" : "blush",
        bokeh: layer < 0.3,
      });
    }

    beams.length = 0;
    for (let i = 0; i < 3; i++) {
      beams.push({
        xRatio: 0.18 + i * 0.32,
        width: rand(70, 140),
        speed: rand(0.18, 0.34),
        phase: rand(0, Math.PI * 2),
        alpha: rand(0.045, 0.085),
      });
    }
  }

  function emitBurst(x, y, count = 48, power = 1) {
    for (let i = 0; i < count; i++) {
      const angle = rand(0, Math.PI * 2);
      const speed = rand(65, 290) * power;
      bursts.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - rand(20, 80),
        r: rand(1.8, 4.8),
        life: 1,
        decay: rand(0.45, 0.95),
        kind: Math.random() > 0.25 ? "spark" : "petal",
        rot: rand(0, Math.PI * 2),
        vrot: rand(-5, 5),
        color:
          Math.random() > 0.35
            ? "#f5d78e"
            : Math.random() > 0.5
            ? "#ffffff"
            : "#f2b2be",
      });
    }
  }

  function drawSunbeams(tSec) {
    beams.forEach((b) => {
      const sway = Math.sin(tSec * b.speed + b.phase) * 90;
      const x = w * b.xRatio + sway;
      const grad = ctx.createLinearGradient(x - 140, 0, x + 220, h * 0.95);
      grad.addColorStop(0, `rgba(255, 240, 200, ${b.alpha})`);
      grad.addColorStop(0.55, `rgba(255, 224, 182, ${b.alpha * 0.45})`);
      grad.addColorStop(1, "rgba(255, 224, 182, 0)");

      ctx.save();
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(x - b.width * 0.45, -20);
      ctx.lineTo(x + b.width * 0.55, -20);
      ctx.lineTo(x + b.width * 1.45 + 160, h + 20);
      ctx.lineTo(x - b.width * 0.15 + 160, h + 20);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  }

  function drawMotes(dt, tSec) {
    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      m.x += (m.vx + Math.sin(tSec * 0.6 + m.phase) * 7) * dt;
      m.y += m.vy * dt;

      if (m.y < -30) {
        m.y = h + 26;
        m.x = rand(0, w);
      }
      if (m.x < -30) m.x = w + 26;
      if (m.x > w + 30) m.x = -26;

      const twinkle = 0.6 + 0.4 * Math.sin(tSec * m.speed + m.phase);
      const a = m.alpha * twinkle;

      if (m.bokeh) {
        const rg = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r);
        if (m.hue === "gold") {
          rg.addColorStop(0, `rgba(255, 232, 174, ${a})`);
          rg.addColorStop(1, "rgba(255, 232, 174, 0)");
        } else {
          rg.addColorStop(0, `rgba(248, 200, 210, ${a})`);
          rg.addColorStop(1, "rgba(248, 200, 210, 0)");
        }
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.save();
        ctx.fillStyle =
          m.hue === "gold"
            ? `rgba(252, 224, 148, ${a})`
            : `rgba(255, 240, 242, ${a})`;
        ctx.shadowColor = "rgba(245, 205, 118, 0.7)";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();

        // Occasional tiny 4-point diamond twinkle
        if (twinkle > 0.9 && m.r > 2.4) {
          const arm = m.r * 2.5;
          ctx.strokeStyle = `rgba(255, 248, 220, ${a * 0.8})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(m.x - arm, m.y);
          ctx.lineTo(m.x + arm, m.y);
          ctx.moveTo(m.x, m.y - arm);
          ctx.lineTo(m.x, m.y + arm);
          ctx.stroke();
        }
        ctx.restore();
      }
    }
  }

  function drawBursts(dt) {
    for (let i = bursts.length - 1; i >= 0; i--) {
      const p = bursts[i];
      p.life -= p.decay * dt;
      if (p.life <= 0) {
        bursts.splice(i, 1);
        continue;
      }
      p.vy += 120 * dt; // gentle gravity
      p.vx *= 0.985;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vrot * dt;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.kind === "petal") {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.9, p.r * 1.05, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.shadowColor = "rgba(255, 220, 140, 0.85)";
        ctx.shadowBlur = 10;
        const s = p.r * 1.8;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s * 0.32, -s * 0.32);
        ctx.lineTo(s, 0);
        ctx.lineTo(s * 0.32, s * 0.32);
        ctx.lineTo(0, s);
        ctx.lineTo(-s * 0.32, s * 0.32);
        ctx.lineTo(-s, 0);
        ctx.lineTo(-s * 0.32, -s * 0.32);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function frame(now) {
    if (!canvas || !ctx) return;
    if (!lastT) lastT = now;
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;

    if (!paused) {
      ctx.clearRect(0, 0, w, h);
      const tSec = now / 1000;
      drawSunbeams(tSec);
      drawMotes(dt, tSec);
      drawBursts(dt);
    }

    rafId = requestAnimationFrame(frame);
  }

  function init(canvasEl) {
    canvas = canvasEl;
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    resize();
    seed();
    window.addEventListener("resize", () => {
      resize();
      seed();
    });
    lastT = 0;
    rafId = requestAnimationFrame(frame);
  }

  function setPaused(val) {
    paused = Boolean(val);
    if (paused && ctx) ctx.clearRect(0, 0, w, h);
  }

  global.InvCinema = {
    init,
    setPaused,
    emitBurst,
    burstCenter: (count = 64, power = 1.15) => emitBurst(w * 0.5, h * 0.46, count, power),
  };
})(window);
