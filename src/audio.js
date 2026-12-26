// Fully procedural audio: engine, wind, tyres, nitro, UI blips and a synth radio loop.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.muted = false;
    this.musicTimer = null;
    this.step = 0;
    this.nextNoteTime = 0;
    this.musicOn = false;
    this.bpm = 112;
    this.chords = [
      { root: 55.0, bass: 55.0, notes: [220.0, 261.63, 329.63, 440.0] }, // Am
      { root: 43.65, bass: 43.65, notes: [174.61, 220.0, 261.63, 349.23] }, // F
      { root: 65.41, bass: 65.41, notes: [261.63, 329.63, 392.0, 523.25] }, // C
      { root: 49.0, bass: 49.0, notes: [196.0, 246.94, 293.66, 392.0] }, // G
    ];
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      const ctx = new AC();
      this.ctx = ctx;
      this.master = ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.9;
      this.master.connect(ctx.destination);

      this.musicBus = ctx.createGain();
      this.musicBus.gain.value = 0.24;
      this.musicBus.connect(this.master);
      this.sfxBus = ctx.createGain();
      this.sfxBus.gain.value = 0.8;
      this.sfxBus.connect(this.master);

      // White noise buffer shared by wind / tyres / percussion.
      const len = Math.floor(ctx.sampleRate * 2);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;

      // Engine: two detuned oscillators through a low-pass.
      this.engineGain = ctx.createGain();
      this.engineGain.gain.value = 0;
      this.engineFilter = ctx.createBiquadFilter();
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 500;
      this.engineFilter.Q.value = 2.5;
      this.engineFilter.connect(this.engineGain);
      this.engineGain.connect(this.master);

      this.osc1 = ctx.createOscillator();
      this.osc1.type = 'sawtooth';
      this.osc1.frequency.value = 60;
      this.osc2 = ctx.createOscillator();
      this.osc2.type = 'square';
      this.osc2.frequency.value = 30;
      const g2 = ctx.createGain();
      g2.gain.value = 0.45;
      this.osc1.connect(this.engineFilter);
      this.osc2.connect(g2);
      g2.connect(this.engineFilter);
      this.osc1.start();
      this.osc2.start();

      const makeNoise = (type, freq, q) => {
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = type;
        filter.frequency.value = freq;
        filter.Q.value = q;
        const gain = ctx.createGain();
        gain.gain.value = 0;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.master);
        src.start();
        return { src, filter, gain };
      };
      this.wind = makeNoise('bandpass', 650, 0.7);
      this.skid = makeNoise('bandpass', 1900, 2.8);
      this.nitroNoise = makeNoise('highpass', 1300, 0.8);

      this.ready = true;
    } catch (err) {
      console.warn('Audio init failed', err);
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.9, this.ctx.currentTime, 0.04);
    }
  }

  updateEngine({ rpm = 0, throttle = 0, speedRatio = 0, drifting = false, nitro = false, active = true }) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const freq = 46 + rpm * 168;
    this.osc1.frequency.setTargetAtTime(freq, t, 0.035);
    this.osc2.frequency.setTargetAtTime(freq * 0.5, t, 0.035);
    this.engineFilter.frequency.setTargetAtTime(320 + rpm * 1900 + throttle * 700, t, 0.05);
    const eg = active ? 0.03 + throttle * 0.05 + rpm * 0.025 : 0;
    this.engineGain.gain.setTargetAtTime(eg, t, 0.06);
    this.wind.gain.gain.setTargetAtTime(active ? speedRatio * speedRatio * 0.16 : 0, t, 0.12);
    this.wind.filter.frequency.setTargetAtTime(500 + speedRatio * 900, t, 0.15);
    this.skid.gain.gain.setTargetAtTime(active && drifting ? 0.13 : 0, t, 0.05);
    this.nitroNoise.gain.gain.setTargetAtTime(active && nitro ? 0.12 : 0, t, 0.06);
  }

  blip(freq = 660, dur = 0.08, type = 'sine', gain = 0.12, when = 0) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(this.sfxBus);
    o.start(t);
    o.stop(t + dur + 0.03);
  }

  click() {
    this.blip(520, 0.06, 'triangle', 0.09);
    this.blip(780, 0.07, 'sine', 0.06, 0.035);
  }

  countdownBeep(final = false) {
    this.blip(final ? 880 : 440, final ? 0.5 : 0.16, 'square', final ? 0.11 : 0.08);
  }

  collect() {
    this.blip(660, 0.12, 'triangle', 0.1);
    this.blip(880, 0.12, 'triangle', 0.1, 0.08);
    this.blip(1320, 0.22, 'sine', 0.1, 0.16);
  }

  crash() {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(120, t);
    o.frequency.exponentialRampToValueAtTime(38, t + 0.22);
    g.gain.setValueAtTime(0.22, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    o.connect(g);
    g.connect(this.sfxBus);
    o.start(t);
    o.stop(t + 0.3);
  }

  nitroBurst() {
    this.blip(220, 0.3, 'sawtooth', 0.07);
    this.blip(440, 0.35, 'triangle', 0.07, 0.05);
  }

  // --- Radio loop -----------------------------------------------------------
  startMusic() {
    if (!this.ready || this.musicOn) return;
    this.musicOn = true;
    this.step = 0;
    this.nextNoteTime = this.ctx.currentTime + 0.12;
    this.musicTimer = setInterval(() => this.scheduleMusic(), 90);
  }

  stopMusic() {
    this.musicOn = false;
    if (this.musicTimer) clearInterval(this.musicTimer);
    this.musicTimer = null;
  }

  scheduleMusic() {
    if (!this.ready || !this.musicOn) return;
    const stepDur = 60 / this.bpm / 4;
    while (this.nextNoteTime < this.ctx.currentTime + 0.22) {
      this.playStep(this.step, this.nextNoteTime, stepDur);
      this.nextNoteTime += stepDur;
      this.step = (this.step + 1) % 64;
    }
  }

  playStep(step, t, stepDur) {
    const bar = Math.floor(step / 16) % 4;
    const s = step % 16;
    const chord = this.chords[bar];
    const ctx = this.ctx;

    // Kick.
    if (s === 0 || s === 4 || s === 8 || s === 12) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(155, t);
      o.frequency.exponentialRampToValueAtTime(44, t + 0.12);
      g.gain.setValueAtTime(0.5, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      o.connect(g);
      g.connect(this.musicBus);
      o.start(t);
      o.stop(t + 0.22);
    }
    // Clap / snare.
    if (s === 4 || s === 12) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = 1600;
      f.Q.value = 1.1;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.22, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      src.connect(f);
      f.connect(g);
      g.connect(this.musicBus);
      src.start(t);
      src.stop(t + 0.16);
    }
    // Hi-hat.
    if (s % 2 === 0) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const f = ctx.createBiquadFilter();
      f.type = 'highpass';
      f.frequency.value = 7200;
      const g = ctx.createGain();
      const accent = s % 4 === 2 ? 0.1 : 0.045;
      g.gain.setValueAtTime(accent, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
      src.connect(f);
      f.connect(g);
      g.connect(this.musicBus);
      src.start(t);
      src.stop(t + 0.06);
    }
    // Bass line.
    const bassSteps = [0, 3, 6, 8, 11, 14];
    if (bassSteps.includes(s)) {
      const octave = s === 11 ? 2 : 1;
      const o = ctx.createOscillator();
      const f = ctx.createBiquadFilter();
      const g = ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.value = chord.bass * octave;
      f.type = 'lowpass';
      f.frequency.value = 380;
      f.Q.value = 3;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.24, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + stepDur * 2.6);
      o.connect(f);
      f.connect(g);
      g.connect(this.musicBus);
      o.start(t);
      o.stop(t + stepDur * 3);
    }
    // Plucked arpeggio.
    const arpPattern = [0, 1, 2, 3, 2, 1, 2, 3, 0, 2, 1, 3, 2, 3, 1, 2];
    if (s % 2 === 0 || s === 7 || s === 15) {
      const note = chord.notes[arpPattern[s]];
      const o = ctx.createOscillator();
      const f = ctx.createBiquadFilter();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.value = note * 2;
      f.type = 'lowpass';
      f.frequency.value = 2400;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.075, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0008, t + stepDur * 2.2);
      o.connect(f);
      f.connect(g);
      g.connect(this.musicBus);
      o.start(t);
      o.stop(t + stepDur * 2.5);
    }
    // Warm pad at the start of each bar.
    if (s === 0) {
      for (const note of chord.notes) {
        for (const detune of [-5, 5]) {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = 'sawtooth';
          o.frequency.value = note;
          o.detune.value = detune;
          const f = ctx.createBiquadFilter();
          f.type = 'lowpass';
          f.frequency.value = 900;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.022, t + 0.35);
          g.gain.linearRampToValueAtTime(0.0001, t + stepDur * 16);
          o.connect(f);
          f.connect(g);
          g.connect(this.musicBus);
          o.start(t);
          o.stop(t + stepDur * 16 + 0.1);
        }
      }
    }
  }
}
