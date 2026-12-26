/* ------------------------------------------------------------------
   Afterglow · Tidelight Reach — procedural WebAudio soundscape
   No audio files: ambient pad, bells and tactile tether feedback are
   synthesised so the game stays tiny and works offline.
------------------------------------------------------------------- */
'use strict';

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.delay = null;
    this.delayWet = null;
    this.muted = false;
    this.started = false;
    this.padOscs = [];
    this.padFilter = null;
    this.padLfo = null;
    this.chordTimer = null;
    this.bellTimer = null;
    this.chordIndex = 0;
    this.tetherOsc = null;
    this.tetherGain = null;
    this.tetherFilter = null;
    this.musicLevel = 0.5;
  }

  ensure() {
    if (this.ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.9;
      this.master.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicLevel;
      this.musicGain.connect(this.master);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.8;
      this.sfxGain.connect(this.master);

      // A soft feedback delay gives bells and chimes a little sky.
      this.delay = this.ctx.createDelay(1.2);
      this.delay.delayTime.value = 0.42;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.26;
      this.delayWet = this.ctx.createGain();
      this.delayWet.gain.value = 0.22;
      this.delay.connect(feedback);
      feedback.connect(this.delay);
      this.delay.connect(this.delayWet);
      this.delayWet.connect(this.master);
      return true;
    } catch {
      this.ctx = null;
      return false;
    }
  }

  async unlock() {
    if (!this.ensure()) return;
    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        /* resume can be rejected before a gesture; next gesture retries */
      }
    }
    if (!this.started) {
      this.started = true;
      this.startAmbient();
    }
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.master && this.ctx) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.9, now, 0.05);
    }
  }

  setPaused(paused) {
    this.musicLevel = paused ? 0.24 : 0.5;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(this.musicLevel, this.ctx.currentTime, 0.25);
    }
  }

  startAmbient() {
    if (!this.ctx || this.padOscs.length) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    this.padFilter = ctx.createBiquadFilter();
    this.padFilter.type = 'lowpass';
    this.padFilter.frequency.value = 620;
    this.padFilter.Q.value = 0.7;
    this.padFilter.connect(this.musicGain);

    const chords = [
      [146.83, 220.0, 329.63], // D
      [130.81, 196.0, 293.66], // C
      [110.0, 164.81, 261.63], // Am
      [123.47, 185.0, 293.66], // Bm
    ];
    const types = ['sine', 'triangle', 'sine'];
    const gains = [0.06, 0.032, 0.026];
    for (let i = 0; i < 3; i++) {
      const osc = ctx.createOscillator();
      osc.type = types[i];
      osc.frequency.value = chords[0][i];
      const g = ctx.createGain();
      g.gain.value = gains[i];
      osc.connect(g);
      g.connect(this.padFilter);
      osc.start(now);
      this.padOscs.push({ osc, gain: g, index: i });
    }

    // Slow filter movement keeps the pad alive.
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 150;
    lfo.connect(lfoGain);
    lfoGain.connect(this.padFilter.frequency);
    lfo.start(now);
    this.padLfo = lfo;

    this.chordTimer = setInterval(() => {
      if (!this.ctx || this.ctx.state !== 'running') return;
      this.chordIndex = (this.chordIndex + 1) % chords.length;
      const chord = chords[this.chordIndex];
      const t = this.ctx.currentTime;
      this.padOscs.forEach((p, i) => {
        p.osc.frequency.setTargetAtTime(chord[i], t, 1.8);
      });
    }, 8000);

    const scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0];
    this.bellTimer = setInterval(() => {
      if (!this.ctx || this.ctx.state !== 'running' || this.muted) return;
      if (Math.random() < 0.28) return;
      const note = scale[Math.floor(Math.random() * scale.length)];
      this.bell(note, 0.028, 3.2);
    }, 2900);
  }

  bell(freq, gain = 0.04, dur = 2.6, when = 0) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(this.musicGain);
    g.connect(this.delay);
    osc.start(t);
    osc.stop(t + dur + 0.1);
  }

  tone(freq, dur = 0.25, type = 'sine', gain = 0.06, when = 0, slideTo = null, dest = null) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(dest || this.sfxGain);
    osc.start(t);
    osc.stop(t + dur + 0.06);
  }

  noise(dur = 0.25, gain = 0.04, freq = 800, q = 0.8, when = 0) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + when;
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq, t);
    filter.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    src.start(t);
    src.stop(t + dur + 0.05);
  }

  click() {
    this.tone(660, 0.06, 'sine', 0.035);
  }

  place(perfect, combo = 0, harmony = false) {
    if (!this.ctx) return;
    if (perfect) {
      const notes = harmony ? [523.25, 659.25, 783.99, 1046.5, 1318.5] : [523.25, 659.25, 783.99];
      notes.forEach((n, i) => {
        this.tone(n, 0.42, 'sine', 0.065, i * 0.055);
        this.tone(n * 2, 0.3, 'triangle', 0.018, i * 0.055);
      });
      if (combo >= 5) this.bell(1567.98, 0.03, 2.2, 0.18);
    } else {
      this.tone(392, 0.24, 'sine', 0.055);
      this.tone(329.63, 0.32, 'sine', 0.035, 0.06);
      this.noise(0.12, 0.018, 900, 0.7);
    }
  }

  miss() {
    this.tone(130, 0.4, 'sawtooth', 0.04, 0, 70);
    this.tone(196, 0.3, 'sine', 0.035, 0.04, 98);
    this.noise(0.3, 0.045, 260, 0.6);
  }

  tetherStart() {
    if (!this.ctx) return;
    this.tetherStop();
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = 170;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 760;
    filter.Q.value = 1.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.032, now + 0.08);
    osc.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    this.tetherOsc = osc;
    this.tetherFilter = filter;
    this.tetherGain = g;
  }

  tetherUpdate(charge) {
    if (!this.ctx || !this.tetherOsc) return;
    const t = this.ctx.currentTime;
    const c = clamp(charge, 0, 1);
    this.tetherOsc.frequency.setTargetAtTime(170 + c * 300, t, 0.04);
    this.tetherFilter.frequency.setTargetAtTime(760 + c * 1300, t, 0.05);
    if (this.tetherGain) this.tetherGain.gain.setTargetAtTime(0.03 + c * 0.024, t, 0.05);
  }

  tetherStop() {
    if (!this.ctx || !this.tetherOsc) return;
    const osc = this.tetherOsc;
    const g = this.tetherGain;
    const t = this.ctx.currentTime;
    try {
      g.gain.cancelScheduledValues(t);
      g.gain.setTargetAtTime(0.0001, t, 0.035);
      osc.stop(t + 0.18);
    } catch {
      /* already stopped */
    }
    this.tetherOsc = null;
    this.tetherGain = null;
    this.tetherFilter = null;
  }

  overload() {
    this.noise(0.34, 0.075, 1400, 0.7);
    this.tone(440, 0.32, 'sawtooth', 0.055, 0, 90);
    this.tone(880, 0.16, 'square', 0.02, 0, 220);
  }

  surge() {
    this.noise(0.9, 0.055, 520, 0.5);
    this.tone(98, 0.9, 'sine', 0.05, 0, 146);
    this.tone(196, 0.7, 'triangle', 0.025, 0.1, 293);
  }

  sector() {
    [392, 523.25, 659.25, 783.99].forEach((n, i) => this.tone(n, 0.5, 'sine', 0.055, i * 0.09));
  }

  win() {
    if (!this.ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    notes.forEach((n, i) => {
      this.tone(n, 0.9, 'sine', 0.075, i * 0.11);
      this.tone(n / 2, 0.8, 'triangle', 0.03, i * 0.11);
    });
    this.tone(130.81, 1.8, 'sine', 0.06, 0.1);
    this.noise(1.4, 0.035, 2600, 0.5, 0.2);
    this.bell(2093, 0.03, 3.2, 0.7);
  }

  lose() {
    [392, 329.63, 261.63, 196].forEach((n, i) => this.tone(n, 0.55, 'sine', 0.055, i * 0.13));
    this.noise(0.5, 0.025, 220, 0.6, 0.1);
  }
}

const audio = new AudioEngine();
