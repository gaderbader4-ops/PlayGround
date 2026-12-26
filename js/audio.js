// 100% procedural Web Audio: engine note, countdown beeps, impacts and a synthwave loop.
// No audio files to download, so the mobile game stays tiny and instant-loading.
const midi = n => 440 * Math.pow(2, (n - 69) / 12);

export class GameAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.musicOn = true;
    this.sfxOn = true;
    this.volume = 0.85;
    this.engineOn = false;
    this._step = 0;
    this._nextNote = 0;
    this._timer = null;
    this._noise = null;
    this._lastImpact = 0;
  }

  init() {
    if (this.ctx) { this.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      const ctx = this.ctx = new AC();
      this.master = ctx.createGain();
      this.master.gain.value = this.enabled ? this.volume : 0;
      this.master.connect(ctx.destination);

      this.sfxBus = ctx.createGain();
      this.sfxBus.gain.value = this.sfxOn ? 1 : 0;
      this.sfxBus.connect(this.master);

      this.musicBus = ctx.createGain();
      this.musicBus.gain.value = this.musicOn ? 1 : 0;
      this.musicBus.connect(this.master);

      // Shared white-noise buffer.
      const len = ctx.sampleRate * 1.0;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this._noise = buf;

      // Engine chain: saw + square through a low-pass, then gentle gain.
      this.engGain = ctx.createGain();
      this.engGain.gain.value = 0.0001;
      this.engFilter = ctx.createBiquadFilter();
      this.engFilter.type = 'lowpass';
      this.engFilter.frequency.value = 500;
      this.engFilter.Q.value = 1.2;
      this.engOsc1 = ctx.createOscillator(); this.engOsc1.type = 'sawtooth';
      this.engOsc2 = ctx.createOscillator(); this.engOsc2.type = 'square';
      this.engOsc3 = ctx.createOscillator(); this.engOsc3.type = 'triangle';
      this.engGain2 = ctx.createGain(); this.engGain2.gain.value = 0.35;
      this.engGain3 = ctx.createGain(); this.engGain3.gain.value = 0.6;
      this.engOsc1.connect(this.engFilter);
      this.engOsc2.connect(this.engGain2); this.engGain2.connect(this.engFilter);
      this.engOsc3.connect(this.engGain3); this.engGain3.connect(this.engFilter);
      this.engFilter.connect(this.engGain);
      this.engGain.connect(this.sfxBus);
      this.engOsc1.frequency.value = 55;
      this.engOsc2.frequency.value = 27.5;
      this.engOsc3.frequency.value = 55;
      const now = ctx.currentTime;
      this.engOsc1.start(now); this.engOsc2.start(now); this.engOsc3.start(now);

      // Tyre / wind noise loop (gain driven from the game loop).
      this.noiseSrc = ctx.createBufferSource();
      this.noiseSrc.buffer = buf; this.noiseSrc.loop = true;
      this.noiseFilter = ctx.createBiquadFilter();
      this.noiseFilter.type = 'bandpass'; this.noiseFilter.frequency.value = 1400; this.noiseFilter.Q.value = 0.7;
      this.tireGain = ctx.createGain(); this.tireGain.gain.value = 0.0001;
      this.noiseSrc.connect(this.noiseFilter); this.noiseFilter.connect(this.tireGain);
      this.tireGain.connect(this.sfxBus);
      this.noiseSrc.start(now);

      this._nextNote = now + 0.12;
      this._timer = setInterval(() => this._scheduleMusic(), 45);
      this.resume();
    } catch (e) {
      this.ctx = null;
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  setEnabled(on) {
    this.enabled = on;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(on ? this.volume : 0, this.ctx.currentTime, 0.05);
  }
  setMusic(on) {
    this.musicOn = on;
    if (this.musicBus && this.ctx) this.musicBus.gain.setTargetAtTime(on ? 1 : 0, this.ctx.currentTime, 0.05);
  }
  setSfx(on) {
    this.sfxOn = on;
    if (this.sfxBus && this.ctx) this.sfxBus.gain.setTargetAtTime(on ? 1 : 0, this.ctx.currentTime, 0.04);
  }

  // Continuous engine/tyre update called every frame.
  setEngine({ active, ratio = 0, throttle = 0, nitro = false, offroad = false, slip = 0, speed = 0 }) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const g = Math.max(0, ratio) * 5.2;
    const gear = Math.min(5, Math.floor(g));
    const inGear = g - gear;
    const freq = 48 + gear * 9 + inGear * 118 + throttle * 12 + (nitro ? 22 : 0);
    const targetGain = active ? 0.016 + throttle * 0.036 + Math.max(0, ratio) * 0.022 : 0.0001;
    this.engOsc1.frequency.setTargetAtTime(freq, t, 0.045);
    this.engOsc2.frequency.setTargetAtTime(freq * 0.5, t, 0.045);
    this.engOsc3.frequency.setTargetAtTime(freq * 0.75, t, 0.05);
    this.engFilter.frequency.setTargetAtTime(320 + ratio * 2000 + throttle * 900 + (nitro ? 800 : 0), t, 0.06);
    this.engGain.gain.setTargetAtTime(targetGain, t, 0.07);
    const tire = active ? Math.min(0.11, slip * 0.11 + (offroad ? Math.min(0.05, speed * 0.0016) : 0)) : 0.0001;
    this.tireGain.gain.setTargetAtTime(tire, t, 0.06);
    this.noiseFilter.frequency.setTargetAtTime(offroad ? 650 : 1500 + slip * 1400, t, 0.08);
  }

  _tone({ type = 'sine', freq = 440, t = 0, dur = 0.15, gain = 0.1, bus = null, slideTo = null, attack = 0.005, release = null }) {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.setValueAtTime(gain, t + Math.max(attack, dur - (release ?? 0.04)));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(bus || this.sfxBus);
    osc.start(t); osc.stop(t + dur + 0.02);
  }

  _noiseHit({ t = 0, dur = 0.15, gain = 0.1, freq = 1800, q = 0.8, type = 'bandpass', bus = null }) {
    if (!this.ctx || !this._noise) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource(); src.buffer = this._noise;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(bus || this.sfxBus);
    src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.02);
  }

  // ---- Music (4-bar synthwave loop in A minor). -------------------------------------------
  _scheduleMusic() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    if (ctx.state !== 'running') { this._nextNote = Math.max(this._nextNote, ctx.currentTime + 0.08); return; }
    if (this._nextNote < ctx.currentTime - 0.2) this._nextNote = ctx.currentTime + 0.05;
    const stepDur = 60 / 112 / 4;
    let guard = 0;
    while (this._nextNote < ctx.currentTime + 0.16 && guard++ < 8) {
      const step = this._step;
      const bar = Math.floor(step / 16) % 4;
      const s = step % 16;
      const t = this._nextNote;
      const chords = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
      const roots = [45, 41, 36, 43];
      const arpSets = [[69, 72, 76, 72], [65, 69, 72, 69], [64, 67, 72, 67], [67, 71, 74, 71]];
      const bus = this.musicBus;
      // Kick on every beat, quieter pickup before the bar turns.
      if (s % 4 === 0) {
        this._tone({ type: 'sine', freq: 120, slideTo: 42, t, dur: 0.2, gain: 0.22, bus });
      }
      if (s === 10 || (s === 14 && bar === 3)) this._tone({ type: 'sine', freq: 95, slideTo: 40, t, dur: 0.14, gain: 0.11, bus });
      // Snare on 2 & 4.
      if (s === 4 || s === 12) this._noiseHit({ t, dur: 0.14, gain: 0.075, freq: 1700, q: 0.6, bus });
      // Hats on off-beats.
      if (s % 2 === 1) this._noiseHit({ t, dur: 0.035, gain: 0.022, freq: 7800, q: 0.8, type: 'highpass', bus });
      // Bass: driving 8th-note pulse, octave jump at the end of every second bar.
      if (s % 2 === 0) {
        const n = roots[bar] + ((s === 14 && bar % 2 === 1) ? 12 : 0);
        this._tone({ type: 'sawtooth', freq: midi(n), t, dur: stepDur * 1.75, gain: 0.065, bus, attack: 0.012 });
        this._tone({ type: 'triangle', freq: midi(n - 12), t, dur: stepDur * 1.8, gain: 0.09, bus, attack: 0.012 });
      }
      // Arpeggio: 16th-note plucks with stereo-ish octave shimmer.
      const arp = arpSets[bar];
      const an = arp[s % 4] + (s >= 8 && s % 8 < 4 ? 12 : 0);
      this._tone({ type: 'square', freq: midi(an), t, dur: stepDur * 1.25, gain: 0.026, bus, attack: 0.006 });
      if (s % 4 === 2) this._tone({ type: 'triangle', freq: midi(an + 12), t, dur: stepDur * 1.6, gain: 0.02, bus, attack: 0.008 });
      // Pad chord at the start of each bar.
      if (s === 0) {
        for (const n of chords[bar]) {
          this._tone({ type: 'triangle', freq: midi(n), t, dur: stepDur * 16, gain: 0.028, bus, attack: 0.25, release: 0.6 });
          this._tone({ type: 'sawtooth', freq: midi(n) * 1.004, t, dur: stepDur * 16, gain: 0.009, bus, attack: 0.4, release: 0.6 });
        }
      }
      this._nextNote += stepDur;
      this._step++;
    }
  }

  // ---- SFX --------------------------------------------------------------------------------
  click() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this._tone({ type: 'triangle', freq: 720, slideTo: 980, t, dur: 0.07, gain: 0.05 });
  }
  countdown(isGo) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    if (isGo) {
      this._tone({ type: 'square', freq: 880, t, dur: 0.5, gain: 0.09 });
      this._tone({ type: 'square', freq: 1320, t: t + 0.02, dur: 0.55, gain: 0.05 });
    } else {
      this._tone({ type: 'square', freq: 440, t, dur: 0.16, gain: 0.085 });
      this._tone({ type: 'triangle', freq: 220, t, dur: 0.18, gain: 0.05 });
    }
  }
  nitro() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const ctx = this.ctx;
    const src = ctx.createBufferSource(); src.buffer = this._noise;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.3;
    f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(3600, t + 0.45);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.13, t + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
    src.connect(f); f.connect(g); g.connect(this.sfxBus);
    src.start(t); src.stop(t + 0.65);
    this._tone({ type: 'sawtooth', freq: 180, slideTo: 620, t, dur: 0.4, gain: 0.05 });
  }
  impact(strength = 1) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    if (t - this._lastImpact < 0.18) return;
    this._lastImpact = t;
    const s = Math.min(1, Math.max(0.25, strength));
    this._tone({ type: 'sine', freq: 95, slideTo: 38, t, dur: 0.24, gain: 0.2 * s });
    this._noiseHit({ t, dur: 0.17, gain: 0.12 * s, freq: 420, q: 0.7, type: 'lowpass' });
  }
  splash() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this._noiseHit({ t, dur: 0.55, gain: 0.16, freq: 1500, q: 0.4, type: 'bandpass' });
    this._tone({ type: 'sine', freq: 220, slideTo: 80, t, dur: 0.35, gain: 0.08 });
  }
  whoosh() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this._noiseHit({ t, dur: 0.3, gain: 0.06, freq: 1000, q: 0.8, type: 'bandpass' });
  }
  finish(win = true) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const notes = win ? [72, 76, 79, 84, 88, 91] : [69, 72, 76, 72, 74, 79];
    notes.forEach((n, i) => {
      this._tone({ type: 'square', freq: midi(n), t: t + i * 0.11, dur: 0.28, gain: 0.065 });
      this._tone({ type: 'triangle', freq: midi(n - 12), t: t + i * 0.11, dur: 0.32, gain: 0.085 });
    });
    if (win) {
      this._tone({ type: 'sawtooth', freq: midi(60), t, dur: 1.1, gain: 0.045, attack: 0.04 });
      this._tone({ type: 'sawtooth', freq: midi(64), t, dur: 1.1, gain: 0.04, attack: 0.04 });
      this._tone({ type: 'sawtooth', freq: midi(67), t, dur: 1.1, gain: 0.04, attack: 0.04 });
      this._tone({ type: 'sawtooth', freq: midi(72), t, dur: 1.1, gain: 0.04, attack: 0.04 });
    }
  }
  checkpoint(final = false) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this._tone({ type: 'triangle', freq: final ? 880 : 660, t, dur: 0.12, gain: 0.07 });
    this._tone({ type: 'triangle', freq: final ? 1320 : 990, t: t + 0.07, dur: 0.2, gain: 0.06 });
  }
  bonus() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this._tone({ type: 'square', freq: 740, t, dur: 0.11, gain: 0.05 });
    this._tone({ type: 'square', freq: 1108, t: t + 0.08, dur: 0.18, gain: 0.05 });
  }
}
