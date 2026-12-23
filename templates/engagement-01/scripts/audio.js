/**
 * Local Procedural Web Audio Engine — Zero external MP3/WAV dependency!
 * Plays a gentle, romantic Indian-inspired Raag Yaman music-box/santoor arpeggio
 * plus tactile foley chimes for "Pull the pearl" unlock and scratch reveal.
 */
(function (global) {
  let ctx = null;
  let master = null;
  let isPlaying = false;
  let loopTimer = null;
  let stepIndex = 0;

  // Soft Raag Yaman / F-Lydian inspired dreamy notes (Hz)
  const MELODY = [
    349.23, 440.0, 523.25, 659.25, 587.33, 493.88, 523.25, 440.0,
    392.0, 493.88, 587.33, 739.99, 659.25, 587.33, 493.88, 392.0,
    349.23, 440.0, 523.25, 659.25, 783.99, 659.25, 523.25, 440.0,
    329.63, 392.0, 493.88, 659.25, 587.33, 493.88, 440.0, 349.23,
  ];
  const BASS = [174.61, 196.0, 174.61, 164.81];

  function ensureContext() {
    if (!ctx) {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      const targetVol = (global.INVITATION_CONFIG?.audio?.volume ?? 0.22);
      master.gain.setValueAtTime(targetVol, ctx.currentTime);
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playPluck(freq, duration = 2.2, gainPeak = 0.26, harmonic = true) {
    if (!ctx || !master) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainPeak, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(g);
    g.connect(master);
    osc.start(now);
    osc.stop(now + duration + 0.05);

    if (harmonic) {
      const over = ctx.createOscillator();
      const og = ctx.createGain();
      over.type = "sine";
      over.frequency.setValueAtTime(freq * 2, now);
      og.gain.setValueAtTime(0.0001, now);
      og.gain.linearRampToValueAtTime(gainPeak * 0.28, now + 0.02);
      og.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.72);
      over.connect(og);
      og.connect(master);
      over.start(now);
      over.stop(now + duration + 0.05);
    }
  }

  function scheduleNote() {
    if (!isPlaying || !ctx) return;
    const freq = MELODY[stepIndex % MELODY.length];
    playPluck(freq, 2.1, 0.22, true);

    if (stepIndex % 8 === 0) {
      const bassFreq = BASS[Math.floor(stepIndex / 8) % BASS.length];
      playPluck(bassFreq, 3.8, 0.16, false);
    }
    stepIndex++;
    loopTimer = setTimeout(scheduleNote, 620);
  }

  function play() {
    if (!ensureContext()) return false;
    if (isPlaying) return true;
    isPlaying = true;
    scheduleNote();
    return true;
  }

  function pause() {
    isPlaying = false;
    if (loopTimer) {
      clearTimeout(loopTimer);
      loopTimer = null;
    }
  }

  function toggle() {
    if (isPlaying) {
      pause();
      return false;
    }
    return play();
  }

  function playUnlockChime() {
    if (!ensureContext()) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, idx) => {
      setTimeout(() => playPluck(f, 2.4, 0.24, true), idx * 95);
    });
  }

  function playRevealSparkle() {
    if (!ensureContext()) return;
    const notes = [659.25, 783.99, 987.77, 1318.5];
    notes.forEach((f, idx) => {
      setTimeout(() => playPluck(f, 1.4, 0.18, false), idx * 60);
    });
  }

  global.InvAudio = {
    play,
    pause,
    toggle,
    isPlaying: () => isPlaying,
    playUnlockChime,
    playRevealSparkle,
  };
})(window);
