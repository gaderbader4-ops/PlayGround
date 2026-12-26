/* Ligne Morte Arcade — procedural WebAudio sound + tiny synth soundtrack (no assets). */
(() => {
  'use strict';

  const BASS = [55, 55, 65.41, 55, 49, 49, 58.27, 55, 55, 55, 73.42, 65.41, 49, 49, 43.65, 49];
  const ARP = [0, 0, 0, 440, 0, 523.25, 0, 0, 0, 0, 659.25, 0, 523.25, 0, 440, 392];

  const Sound = {
    ctx: null,
    master: null,
    sfxBus: null,
    musicBus: null,
    muted: false,
    musicTimer: null,
    musicStep: 0,
    nextTime: 0,
    stepDur: 0.2679,
    noiseBuf: null,

    init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : 0.72;
        this.master.connect(this.ctx.destination);
        this.sfxBus = this.ctx.createGain();
        this.sfxBus.gain.value = 0.9;
        this.sfxBus.connect(this.master);
        this.musicBus = this.ctx.createGain();
        this.musicBus.gain.value = 0.62;
        this.musicBus.connect(this.master);

        const len = Math.floor(this.ctx.sampleRate * 0.8);
        const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        this.noiseBuf = buf;
      } catch (err) {
        this.ctx = null;
      }
    },

    resume() {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    },

    setMuted(muted) {
      this.muted = !!muted;
      if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(this.muted ? 0 : 0.72, this.ctx.currentTime, 0.025);
      }
    },

    tone(freq, dur, opt = {}) {
      if (!this.ctx) return;
      const { type = 'square', vol = 0.1, slideTo = null, when = 0, attack = 0.006, bus = 'sfx' } = opt;
      const t0 = this.ctx.currentTime + when;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, freq), t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(bus === 'music' ? this.musicBus : this.sfxBus);
      osc.start(t0);
      osc.stop(t0 + dur + 0.04);
    },

    noise(dur, opt = {}) {
      if (!this.ctx || !this.noiseBuf) return;
      const { vol = 0.15, when = 0, type = 'bandpass', freq = 1200, slideTo = null, q = 0.8, bus = 'sfx' } = opt;
      const t0 = this.ctx.currentTime + when;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      src.loop = true;
      const filter = this.ctx.createBiquadFilter();
      filter.type = type;
      filter.frequency.setValueAtTime(freq, t0);
      if (slideTo) filter.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
      filter.Q.value = q;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(bus === 'music' ? this.musicBus : this.sfxBus);
      src.start(t0);
      src.stop(t0 + dur + 0.04);
    },

    /* ── Music ───────────────────────────────────────────── */
    startMusic() {
      if (!this.ctx || this.musicTimer) return;
      this.musicStep = 0;
      this.nextTime = this.ctx.currentTime + 0.08;
      this.musicTimer = setInterval(() => this.scheduleMusic(), 40);
    },

    stopMusic() {
      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
    },

    scheduleMusic() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      if (this.nextTime < now - 0.25) this.nextTime = now + 0.06;
      while (this.nextTime < now + 0.18) {
        const s = this.musicStep % 16;
        const when = Math.max(0, this.nextTime - now);
        const sd = this.stepDur;
        const bass = BASS[s];
        if (bass) this.tone(bass, sd * 0.88, { type: 'triangle', vol: 0.15, when, bus: 'music', attack: 0.012 });
        if (s % 4 === 0) this.tone(96, 0.13, { type: 'sine', vol: 0.2, slideTo: 42, when, bus: 'music' });
        if (s % 2 === 1) this.noise(0.035, { vol: 0.02, when, type: 'highpass', freq: 6200, bus: 'music' });
        const arp = ARP[s];
        if (arp) this.tone(arp, sd * 0.8, { type: 'square', vol: 0.028, when, bus: 'music' });
        this.nextTime += sd;
        this.musicStep++;
      }
    },

    /* ── SFX ─────────────────────────────────────────────── */
    start() {
      this.tone(220, 0.12, { type: 'triangle', vol: 0.12, slideTo: 440 });
      this.tone(660, 0.2, { type: 'triangle', vol: 0.09, when: 0.1, slideTo: 990 });
    },
    turn() {
      this.tone(640, 0.035, { type: 'square', vol: 0.035, slideTo: 420 });
    },
    cell() {
      [660, 880, 1320].forEach((f, i) => this.tone(f, 0.16, { type: 'triangle', vol: 0.12, when: i * 0.055 }));
      this.tone(1760, 0.2, { type: 'sine', vol: 0.045, when: 0.12 });
    },
    pulse() {
      this.tone(150, 0.5, { type: 'sine', vol: 0.34, slideTo: 38 });
      this.noise(0.38, { vol: 0.17, type: 'bandpass', freq: 1500, q: 0.7, slideTo: 280 });
      this.tone(920, 0.22, { type: 'square', vol: 0.05, slideTo: 180 });
    },
    deny() {
      this.tone(160, 0.14, { type: 'sawtooth', vol: 0.07, slideTo: 88 });
    },
    droneKill() {
      this.noise(0.28, { vol: 0.2, type: 'bandpass', freq: 950, q: 0.5, slideTo: 190 });
      this.tone(185, 0.24, { type: 'sawtooth', vol: 0.1, slideTo: 58 });
    },
    gate() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.28, { type: 'triangle', vol: 0.11, when: i * 0.075 }));
      this.tone(1568, 0.5, { type: 'sine', vol: 0.045, when: 0.3 });
    },
    blackout() {
      this.tone(220, 0.5, { type: 'sawtooth', vol: 0.085, slideTo: 68 });
      this.tone(330, 0.24, { type: 'square', vol: 0.045, when: 0.26, slideTo: 170 });
    },
    beep() {
      this.tone(880, 0.07, { type: 'square', vol: 0.045 });
      this.tone(880, 0.07, { type: 'square', vol: 0.035, when: 0.11 });
    },
    win() {
      [440, 523.25, 659.25, 880, 1046.5, 1318.5].forEach((f, i) => this.tone(f, 0.32, { type: 'triangle', vol: 0.13, when: i * 0.085 }));
      [440, 659.25, 880].forEach((f) => this.tone(f, 1.1, { type: 'sine', vol: 0.065, when: 0.52 }));
    },
    death() {
      this.tone(320, 0.7, { type: 'sawtooth', vol: 0.18, slideTo: 42 });
      this.noise(0.45, { vol: 0.22, type: 'lowpass', freq: 1800, slideTo: 120 });
      this.tone(110, 0.5, { type: 'sine', vol: 0.2, slideTo: 35, when: 0.05 });
    },
  };

  window.LMSound = Sound;
})();
