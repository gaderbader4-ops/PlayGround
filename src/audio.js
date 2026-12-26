// Tiny procedural WebAudio soundscape: wind bed, footsteps and tactile block sounds.
import { BLOCKS } from './blocks.js';

export class GameAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.started = false;
    this.noiseBuffer = null;
    this.ambientNodes = [];
  }

  ensure() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return true; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.8;
      this.master.connect(this.ctx.destination);
      const len = Math.floor(this.ctx.sampleRate * 1.2);
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.startAmbient();
      return true;
    } catch { return false; }
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.8, this.ctx.currentTime, 0.05);
  }

  startAmbient() {
    if (this.started || !this.ctx) return;
    this.started = true;
    const c = this.ctx;
    // Wind bed.
    const src = c.createBufferSource();
    src.buffer = this.noiseBuffer; src.loop = true;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 420; bp.Q.value = 0.55;
    const g = c.createGain(); g.gain.value = 0.035;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.07;
    const lfoG = c.createGain(); lfoG.gain.value = 0.018;
    lfo.connect(lfoG); lfoG.connect(g.gain);
    const lfo2 = c.createOscillator(); lfo2.frequency.value = 0.045;
    const lfo2G = c.createGain(); lfo2G.gain.value = 170;
    lfo2.connect(lfo2G); lfo2G.connect(bp.frequency);
    src.connect(bp); bp.connect(g); g.connect(this.master);
    src.start(); lfo.start(); lfo2.start();
    // Warm slow pad.
    const padGain = c.createGain(); padGain.gain.value = 0.016;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420; lp.Q.value = 0.3;
    for (const [freq, det, vol] of [[110, -4, 0.5], [164.81, 3, 0.34], [220, 5, 0.22]]) {
      const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = freq; o.detune.value = det;
      const og = c.createGain(); og.gain.value = vol;
      o.connect(og); og.connect(lp); o.start();
    }
    const padLfo = c.createOscillator(); padLfo.frequency.value = 0.05;
    const padLfoG = c.createGain(); padLfoG.gain.value = 0.008;
    padLfo.connect(padLfoG); padLfoG.connect(padGain.gain); padLfo.start();
    lp.connect(padGain); padGain.connect(this.master);
  }

  noise(dur, vol, type, freq, q, delay = 0, freqEnd = null) {
    if (!this.ctx || this.muted) return;
    const c = this.ctx, t = c.currentTime + delay;
    const src = c.createBufferSource(); src.buffer = this.noiseBuffer;
    src.playbackRate.value = 0.8 + Math.random() * 0.4;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(t, Math.random() * 0.4); src.stop(t + dur + 0.03);
  }

  tone(freq, dur, type, vol, delay = 0, slideTo = null) {
    if (!this.ctx || this.muted) return;
    const c = this.ctx, t = c.currentTime + delay;
    const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master);
    o.start(t); o.stop(t + dur + 0.03);
  }

  uiClick() { this.ensure(); this.tone(640, 0.07, 'sine', 0.05, 0, 880); }

  step(id) {
    const s = (BLOCKS[id] || {}).sound || 'grass';
    if (s === 'grass') this.noise(0.085, 0.055, 'bandpass', 760, 0.8);
    else if (s === 'sand') this.noise(0.09, 0.05, 'highpass', 1400, 0.5);
    else if (s === 'wood') { this.noise(0.07, 0.045, 'bandpass', 380, 1.1); this.tone(120, 0.06, 'sine', 0.035); }
    else if (s === 'glass') { this.noise(0.05, 0.035, 'highpass', 2400, 1.0); this.tone(1350, 0.05, 'sine', 0.018); }
    else { this.noise(0.065, 0.05, 'bandpass', 900, 1.2); this.tone(92, 0.06, 'sine', 0.04, 0, 60); }
  }

  mineTick(id) {
    const s = (BLOCKS[id] || {}).sound || 'stone';
    const base = s === 'grass' ? 620 : s === 'sand' ? 1100 : s === 'wood' ? 380 : s === 'glass' ? 1500 : 840;
    this.noise(0.045, 0.045, s === 'wood' ? 'bandpass' : 'bandpass', base, 1.1);
    this.tone(s === 'glass' ? 900 : s === 'wood' ? 130 : 88, 0.04, 'sine', 0.03, 0, 70);
  }

  breakBlock(id) {
    const blk = BLOCKS[id] || {};
    const s = blk.sound || 'stone';
    const base = s === 'grass' ? 550 : s === 'sand' ? 1000 : s === 'wood' ? 360 : 780;
    this.noise(0.22, 0.16, s === 'grass' ? 'bandpass' : 'lowpass', base, 0.8, 0, base * 0.45);
    this.tone(s === 'wood' ? 170 : s === 'glass' ? 1500 : 105, 0.16, s === 'glass' ? 'triangle' : 'sine', 0.06, 0, 65);
    if (blk.emit) {
      for (let i = 0; i < 4; i++) this.tone(1200 + i * 460, 0.42, 'sine', 0.032, i * 0.045, 1800 + i * 520);
      this.noise(0.3, 0.06, 'highpass', 3200, 0.5);
    }
    if (s === 'glass' && !blk.emit) {
      this.tone(2100, 0.18, 'sine', 0.035, 0.01, 1500);
      this.tone(2900, 0.14, 'sine', 0.02, 0.04);
    }
  }

  placeBlock(id) {
    const s = (BLOCKS[id] || {}).sound || 'stone';
    const base = s === 'wood' ? 300 : s === 'sand' ? 800 : s === 'grass' ? 520 : 680;
    this.noise(0.09, 0.1, 'bandpass', base, 0.9);
    this.tone(s === 'wood' ? 150 : 95, 0.09, 'sine', 0.07, 0, 58);
    if ((BLOCKS[id] || {}).emit) this.tone(1320, 0.28, 'sine', 0.04, 0.01, 1760);
  }

  jump() { this.noise(0.08, 0.035, 'bandpass', 620, 1.0); }

  splash() {
    this.noise(0.32, 0.12, 'lowpass', 1600, 0.6, 0, 280);
    this.noise(0.18, 0.06, 'highpass', 1800, 0.5, 0.02);
  }
}
