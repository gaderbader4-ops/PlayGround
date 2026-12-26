/* ==========================================================================
   VICE 6 — Procedural Audio: synthwave radio, engine, siren & SFX (no assets)
   ========================================================================== */

const NOTE = (m) => 440 * Math.pow(2, (m - 69) / 12);

export const STATIONS = [
  { id: 'neon', name: 'NEON FM 98.6', tag: 'سينثويف', color: '#ff5aa5', bpm: 108 },
  { id: 'wave', name: 'VICE WAVE 104.2', tag: 'ريترو بوب', color: '#38e8ff', bpm: 98 },
  { id: 'lofi', name: 'SUNSET LO-FI 92.1', tag: 'لو-فاي', color: '#ffd166', bpm: 82 },
  { id: 'off', name: 'الراديو مغلق', tag: 'صمت المدينة', color: '#8b86a6', bpm: 0 },
];

const CHORDS = {
  neon: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]],
  wave: [[48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60]],
  lofi: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]],
};
const BASS = { neon: [45, 41, 36, 43], wave: [36, 43, 45, 41], lofi: [41, 40, 38, 36] };

export class AudioEngine {
  constructor() {
    this.ctx = null; this.started = false;
    this.sfxOn = true; this.musicOn = true;
    this.station = 0; this.step = 0; this.nextTime = 0;
    this._timer = null; this.noiseBuf = null;
    this.engine = null; this.siren = null;
  }

  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      const c = this.ctx;
      this.master = c.createGain(); this.master.gain.value = 0.86; this.master.connect(c.destination);
      this.sfxBus = c.createGain(); this.sfxBus.gain.value = this.sfxOn ? 1 : 0; this.sfxBus.connect(this.master);
      this.musicBus = c.createGain(); this.musicBus.gain.value = this.musicOn ? 0.62 : 0; this.musicBus.connect(this.master);
      this.noiseBuf = this._makeNoise(1.2);
      this._buildEngine();
      this._buildSiren();
      this.started = true;
      this.nextTime = c.currentTime + 0.1; this.step = 0;
      this._timer = setInterval(() => this._schedule(), 55);
    } catch (e) { console.warn('Audio init failed', e); }
  }

  unlock() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  setSfx(on) {
    this.sfxOn = !!on;
    if (this.sfxBus) this.sfxBus.gain.setTargetAtTime(on ? 1 : 0, this.ctx.currentTime, 0.03);
    if (!on && this.engine) this.engine.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
  }
  setMusic(on) {
    this.musicOn = !!on;
    if (!this.ctx) return;
    this.musicBus.gain.setTargetAtTime(on ? 0.62 : 0, this.ctx.currentTime, 0.08);
    if (on) { this.nextTime = this.ctx.currentTime + 0.08; this.step = 0; }
  }
  setStation(i) {
    this.station = ((i % STATIONS.length) + STATIONS.length) % STATIONS.length;
    if (this.ctx) { this.nextTime = this.ctx.currentTime + 0.08; this.step = 0; }
    return STATIONS[this.station];
  }
  nextStation() { return this.setStation(this.station + 1); }
  get stationInfo() { return STATIONS[this.station]; }
  get playing() { return this.station !== 3 && this.musicOn && this.started; }

  _makeNoise(sec) {
    const c = this.ctx, len = Math.floor(c.sampleRate * sec), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  _buildEngine() {
    const c = this.ctx;
    const o1 = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
    o1.type = 'sawtooth'; o2.type = 'square'; o1.frequency.value = 45; o2.frequency.value = 22.5;
    f.type = 'lowpass'; f.frequency.value = 260; f.Q.value = 2.5; g.gain.value = 0;
    o1.connect(f); o2.connect(f); f.connect(g); g.connect(this.sfxBus);
    o1.start(); o2.start();
    this.engine = { o1, o2, f, g };
  }
  setEngine(active, ratio = 0, throttle = 0) {
    if (!this.ctx || !this.engine) return;
    const t = this.ctx.currentTime, e = this.engine;
    const vol = active && this.sfxOn ? 0.055 + ratio * 0.05 : 0;
    e.g.gain.setTargetAtTime(vol, t, 0.09);
    if (active) {
      const base = 46 + ratio * 128 + Math.abs(throttle) * 10;
      e.o1.frequency.setTargetAtTime(base, t, 0.07);
      e.o2.frequency.setTargetAtTime(base * 0.5, t, 0.07);
      e.f.frequency.setTargetAtTime(240 + ratio * 760 + Math.abs(throttle) * 160, t, 0.09);
    }
  }

  _buildSiren() {
    const c = this.ctx;
    const o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
    o.type = 'sawtooth'; o.frequency.value = 720; f.type = 'lowpass'; f.frequency.value = 1700; g.gain.value = 0;
    o.connect(f); f.connect(g); g.connect(this.sfxBus); o.start();
    this.siren = { o, g };
  }
  setSiren(active, closeness = 1) {
    if (!this.ctx || !this.siren) return;
    const t = this.ctx.currentTime, s = this.siren;
    s.g.gain.setTargetAtTime(active && this.sfxOn ? 0.028 * Math.max(0.2, Math.min(1, closeness)) : 0, t, 0.12);
    if (active) {
      const phase = Math.floor(t / 0.34) % 2;
      s.o.frequency.setTargetAtTime(phase ? 940 : 690, t, 0.04);
    }
  }

  /* ---------------------------- SFX ---------------------------------- */
  sfx(name, vol = 1) {
    if (!this.ctx || !this.sfxOn) return;
    const c = this.ctx, t = c.currentTime;
    switch (name) {
      case 'click': this._tone(t, 0.045, 'triangle', 0.07 * vol, 760, 1080); break;
      case 'ui': this._tone(t, 0.06, 'sine', 0.08 * vol, 520, 700); break;
      case 'pistol': this._noise(t, 0.1, 0.34 * vol, 'highpass', 900, 0.7); this._tone(t, 0.09, 'square', 0.2 * vol, 190, 70); break;
      case 'smg': this._noise(t, 0.055, 0.23 * vol, 'highpass', 1600, 0.8); this._tone(t, 0.05, 'square', 0.14 * vol, 230, 110); break;
      case 'shotgun': this._noise(t, 0.26, 0.5 * vol, 'lowpass', 1500, 0.6); this._tone(t, 0.2, 'sine', 0.36 * vol, 100, 38); break;
      case 'enemyShot': this._noise(t, 0.07, 0.12 * vol, 'bandpass', 1200, 0.8); this._tone(t, 0.07, 'square', 0.07 * vol, 210, 90); break;
      case 'empty': this._tone(t, 0.035, 'square', 0.05 * vol, 820, 600); break;
      case 'reload': this._tone(t, 0.05, 'square', 0.05 * vol, 340, 240); this._tone(t + 0.16, 0.05, 'square', 0.06 * vol, 280, 420); break;
      case 'hit': this._noise(t, 0.05, 0.16 * vol, 'bandpass', 700, 1.2); this._tone(t, 0.06, 'sine', 0.1 * vol, 180, 80); break;
      case 'hitWall': this._noise(t, 0.045, 0.1 * vol, 'highpass', 2200, 0.6); break;
      case 'hitCar': this._noise(t, 0.06, 0.16 * vol, 'bandpass', 420, 1.4); this._tone(t, 0.05, 'square', 0.06 * vol, 150, 90); break;
      case 'crash': this._noise(t, 0.18, 0.38 * vol, 'bandpass', 320, 0.7); this._tone(t, 0.14, 'sine', 0.28 * vol, 110, 42); break;
      case 'explosion': this._noise(t, 0.75, 0.62 * vol, 'lowpass', 1500, 0.5, 110); this._tone(t, 0.55, 'sine', 0.55 * vol, 78, 24); this._noise(t, 0.3, 0.2 * vol, 'highpass', 1800, 0.6); break;
      case 'cash': [0, 0.06, 0.12].forEach((d, i) => this._tone(t + d, 0.09, 'triangle', 0.08 * vol, [880, 1175, 1568][i], [1100, 1400, 1760][i])); break;
      case 'pickup': this._tone(t, 0.09, 'sine', 0.09 * vol, 620, 980); this._tone(t + 0.07, 0.11, 'sine', 0.08 * vol, 980, 1320); break;
      case 'heal': [523, 659, 784, 1046].forEach((f, i) => this._tone(t + i * 0.07, 0.16, 'sine', 0.075 * vol, f, f)); break;
      case 'mission': [523, 659, 784, 1046, 1318].forEach((f, i) => { this._tone(t + i * 0.1, 0.28, 'triangle', 0.11 * vol, f, f, this.sfxBus, 0.02); this._tone(t + i * 0.1, 0.26, 'sine', 0.06 * vol, f * 2, f * 2, this.sfxBus); }); break;
      case 'fail': this._tone(t, 0.45, 'sawtooth', 0.11 * vol, 290, 130); this._tone(t + 0.2, 0.6, 'sawtooth', 0.09 * vol, 210, 80); break;
      case 'wanted': this._tone(t, 0.15, 'square', 0.075 * vol, 760, 760); this._tone(t + 0.17, 0.2, 'square', 0.075 * vol, 560, 560); break;
      case 'evade': [523, 784, 1046].forEach((f, i) => this._tone(t + i * 0.09, 0.22, 'triangle', 0.08 * vol, f, f)); break;
      case 'enter': this._tone(t, 0.08, 'square', 0.07 * vol, 180, 100); this._noise(t + 0.02, 0.1, 0.1 * vol, 'lowpass', 700, 0.7); break;
      case 'horn': this._tone(t, 0.22, 'square', 0.08 * vol, 415, 415, this.sfxBus, 0.01, 0.02); this._tone(t, 0.22, 'square', 0.06 * vol, 523, 523, this.sfxBus, 0.01, 0.02); break;
      case 'splash': this._noise(t, 0.3, 0.25 * vol, 'lowpass', 900, 0.6, 300); break;
      case 'thud': this._tone(t, 0.12, 'sine', 0.25 * vol, 120, 55); this._noise(t, 0.08, 0.16 * vol, 'lowpass', 400, 0.7); break;
      case 'garage': this._noise(t, 0.35, 0.14 * vol, 'bandpass', 1900, 0.8, 500); this._tone(t + 0.05, 0.3, 'sawtooth', 0.05 * vol, 320, 680); break;
      case 'star': this._tone(t, 0.22, 'triangle', 0.08 * vol, 1320, 1980); break;
      default: break;
    }
  }

  _tone(t, dur, type, gain, f0, f1, dest, attack = 0.008, release = 0.04) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(Math.max(20, f0), t);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + release);
    o.connect(g); g.connect(dest || this.sfxBus);
    o.start(t); o.stop(t + dur + release + 0.02);
  }

  _noise(t, dur, gain, type, freq, q = 0.8, sweepTo = 0, dest) {
    const c = this.ctx, src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    src.buffer = this.noiseBuf; src.loop = true;
    f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(Math.max(40, sweepTo), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.03);
    src.connect(f); f.connect(g); g.connect(dest || this.sfxBus);
    const off = Math.random() * 0.5;
    src.start(t, off, dur + 0.08); src.stop(t + dur + 0.1);
  }

  /* --------------------------- MUSIC -------------------------------- */
  _schedule() {
    if (!this.ctx || !this.started) return;
    const c = this.ctx;
    if (!this.musicOn || this.station === 3 || c.state !== 'running') return;
    if (this.nextTime < c.currentTime - 0.25) { this.nextTime = c.currentTime + 0.06; }
    let guard = 0;
    while (this.nextTime < c.currentTime + 0.2 && guard++ < 8) {
      const st = STATIONS[this.station];
      this._musicStep(st, this.step, this.nextTime);
      this.step = (this.step + 1) % 64;
      this.nextTime += 60 / st.bpm / 4;
    }
  }

  _musicStep(st, step, t) {
    const bar = Math.floor(step / 16) % 4, s = step % 16;
    const id = st.id, bus = this.musicBus;
    const chord = CHORDS[id][bar], root = BASS[id][bar];
    const barLen = (60 / st.bpm) * 4;

    if (s === 0) {
      // Warm pad per bar
      chord.forEach((m, i) => {
        const f = NOTE(m + (id === 'lofi' ? 0 : 0));
        if (id === 'lofi') this._pad(f, t, barLen * 0.95, 0.055, 'sine', 600, bus);
        else this._pad(f, t, barLen * 0.9, 0.03, 'sawtooth', id === 'neon' ? 950 : 1400, bus, 0.28);
      });
    }

    if (id === 'neon') {
      // driving 8th bass
      if (s % 2 === 0) {
        const b = s === 14 ? root + 12 : root + (s % 4 === 2 ? 0 : 0);
        this._bass(NOTE(b - 12), t, 0.2, 0.105, 'sawtooth', 520, bus);
      }
      // arpeggio 16ths with accent
      const arp = [0, 1, 2, 1, 2, 0, 1, 2, 0, 2, 1, 2, 0, 1, 2, 1];
      const n = chord[arp[s] % chord.length] + 24 + (s % 8 >= 6 ? 12 : 0);
      if (s % 2 === 0 || s % 4 === 3) this._pluck(NOTE(n), t, 0.15, 0.038, 'square', 2100, bus);
      // drums
      if (s === 0 || s === 4 || s === 8 || s === 12) this._kick(t, 0.42, bus);
      if (s === 4 || s === 12) this._snare(t, 0.14, bus);
      if (s % 2 === 1) this._hat(t, 0.035, bus);
      if (s === 7 || s === 15) this._hat(t, 0.05, bus, 0.09);
      if (s === 0) this._noise(t, 0.22, 0.08, 'highpass', 4500, 0.5, 0, bus);
    } else if (id === 'wave') {
      // bouncy octave bass + bright chords
      if (s % 2 === 0) this._bass(NOTE(root - 12 + (s % 4 === 2 ? 12 : 0)), t, 0.17, 0.095, 'triangle', 800, bus);
      if (s === 0 || s === 6 || s === 10) chord.forEach((m, i) => this._pluck(NOTE(m + 12), t + i * 0.004, 0.24, 0.04, 'triangle', 2600, bus));
      if (s % 4 === 2) this._pluck(NOTE(chord[(s / 2) % chord.length] + 24), t, 0.12, 0.04, 'square', 2400, bus);
      if (s === 0 || s === 8) this._kick(t, 0.36, bus);
      if (s === 4 || s === 12) this._snare(t, 0.13, bus);
      if (s % 2 === 0) this._hat(t, 0.03, bus);
      if (s === 3 || s === 11) this._noise(t, 0.05, 0.035, 'highpass', 5200, 0.5, 0, bus);
    } else {
      // sunset lo-fi: lazy keys, soft drums, vinyl hiss
      const keys = [0, 2, 1, 2, 3, 2, 1, 0];
      if (s % 2 === 0) this._pluck(NOTE(chord[keys[(s / 2) % keys.length] % chord.length] + 12), t, 0.42, 0.04, 'sine', 1500, bus);
      if (s === 0 || s === 8) this._bass(NOTE(root - 12), t, 0.7, 0.075, 'triangle', 500, bus);
      if (s === 0 || s === 10) this._kick(t, 0.25, bus);
      if (s === 4 || s === 12) this._noise(t, 0.07, 0.055, 'bandpass', 1100, 0.8, 0, bus);
      if (s % 2 === 0) this._hat(t, 0.018, bus, 0.04);
      if (s === 0) this._noise(t, barLen * 0.98, 0.012, 'highpass', 6000, 0.4, 0, bus);
      if (s === 8) this._pad(NOTE(chord[0] + 24), t, barLen * 0.4, 0.02, 'sine', 1800, bus);
    }
  }

  _pad(f, t, dur, gain, type, cutoff, bus, detune = 0) {
    const c = this.ctx, o = c.createOscillator(), o2 = detune ? c.createOscillator() : null, f1 = c.createBiquadFilter(), g = c.createGain();
    o.type = type; o.frequency.value = f;
    if (detune) { o2.type = type; o2.frequency.value = f; o2.detune.value = detune * 100; }
    f1.type = 'lowpass'; f1.frequency.value = cutoff;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.18);
    g.gain.setValueAtTime(gain, t + Math.max(0.2, dur - 0.25));
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(f1); if (o2) o2.connect(f1); f1.connect(g); g.connect(bus);
    o.start(t); if (o2) o2.start(t); o.stop(t + dur + 0.05); if (o2) o2.stop(t + dur + 0.05);
  }

  _bass(f, t, dur, gain, type, cutoff, bus) {
    const c = this.ctx, o = c.createOscillator(), fl = c.createBiquadFilter(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    fl.type = 'lowpass'; fl.frequency.setValueAtTime(cutoff, t); fl.frequency.exponentialRampToValueAtTime(Math.max(120, cutoff * 0.45), t + dur); fl.Q.value = 2;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.08);
    o.connect(fl); fl.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.1);
  }

  _pluck(f, t, dur, gain, type, cutoff, bus) {
    const c = this.ctx, o = c.createOscillator(), fl = c.createBiquadFilter(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    fl.type = 'lowpass'; fl.frequency.setValueAtTime(cutoff, t); fl.frequency.exponentialRampToValueAtTime(Math.max(300, cutoff * 0.3), t + dur); fl.Q.value = 1.5;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.12);
    o.connect(fl); fl.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.14);
  }

  _kick(t, gain, bus) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(155, t); o.frequency.exponentialRampToValueAtTime(44, t + 0.13);
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.22);
  }

  _snare(t, gain, bus) {
    this._noise(t, 0.13, gain, 'highpass', 1400, 0.6, 0, bus);
    this._tone(t, 0.07, 'triangle', gain * 0.7, 190, 110, bus);
  }

  _hat(t, gain, bus, dur = 0.045) { this._noise(t, dur, gain, 'highpass', 7500, 0.5, 0, bus); }
}
