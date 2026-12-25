/**
 * Fully synthesized WebAudio soundscape: weapons, impacts, radio chatter,
 * desert wind and a low cinematic drone. No audio files to download.
 */
export class AudioEngine {
  constructor() {
    this.ctx = null
    this.ready = false
    this.sfxOn = true
    this.musicOn = true
    this.paused = false
    this._lastStep = 0
    this._ambTimer = null
    this._windGain = null
    this._droneGain = null
  }

  async init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') await this.ctx.resume().catch(() => {})
      return
    }
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    try {
      this.ctx = new AC()
    } catch {
      return
    }
    const ctx = this.ctx
    if (ctx.state === 'suspended') await ctx.resume().catch(() => {})

    this.master = ctx.createGain()
    this.master.gain.value = 0.85
    this.compressor = ctx.createDynamicsCompressor()
    this.compressor.threshold.value = -16
    this.compressor.knee.value = 18
    this.compressor.ratio.value = 5
    this.compressor.attack.value = 0.003
    this.compressor.release.value = 0.22
    this.master.connect(this.compressor)
    this.compressor.connect(ctx.destination)

    this.sfxGain = ctx.createGain()
    this.sfxGain.gain.value = this.sfxOn ? 1 : 0
    this.sfxGain.connect(this.master)

    this.musicGain = ctx.createGain()
    this.musicGain.gain.value = this.musicOn ? 1 : 0
    this.musicGain.connect(this.master)

    // Reverb send for open desert slap-back
    this.convolver = ctx.createConvolver()
    this.convolver.buffer = this._makeImpulse(2.4, 2.8)
    this.reverbGain = ctx.createGain()
    this.reverbGain.gain.value = 0.52
    this.convolver.connect(this.reverbGain)
    this.reverbGain.connect(this.master)
    this.reverbSend = ctx.createGain()
    this.reverbSend.gain.value = 0.3
    this.reverbSend.connect(this.convolver)

    this.noiseBuffer = this._makeNoise(2.5)
    this.ready = true
    this._startAmbient()
    this._scheduleAmbientEvents()
  }

  _makeNoise(seconds) {
    const ctx = this.ctx
    const len = Math.floor(ctx.sampleRate * seconds)
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const d = buf.getChannelData(0)
    let last = 0
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1
      last = (last + 0.02 * white) / 1.02
      d[i] = white * 0.72 + last * 2.6
    }
    return buf
  }

  _makeImpulse(seconds, decay) {
    const ctx = this.ctx
    const rate = ctx.sampleRate
    const len = Math.floor(rate * seconds)
    const buf = ctx.createBuffer(2, len, rate)
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch)
      for (let i = 0; i < len; i++) {
        const t = i / len
        const early = i < rate * 0.08 && Math.random() < 0.004 ? (Math.random() * 2 - 1) * 0.9 : 0
        d[i] = ((Math.random() * 2 - 1) * 0.55 + early) * Math.pow(1 - t, decay)
      }
    }
    return buf
  }

  _startAmbient() {
    const ctx = this.ctx
    // --- Wind bed ---
    const wind = ctx.createBufferSource()
    wind.buffer = this.noiseBuffer
    wind.loop = true
    const windFilter = ctx.createBiquadFilter()
    windFilter.type = 'bandpass'
    windFilter.frequency.value = 340
    windFilter.Q.value = 0.55
    const windGain = ctx.createGain()
    windGain.gain.value = 0.085
    wind.connect(windFilter).connect(windGain).connect(this.musicGain)
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.09
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 0.045
    lfo.connect(lfoGain).connect(windGain.gain)
    lfo.start()
    const lfo2 = ctx.createOscillator()
    lfo2.frequency.value = 0.053
    const lfo2Gain = ctx.createGain()
    lfo2Gain.gain.value = 130
    lfo2.connect(lfo2Gain).connect(windFilter.frequency)
    lfo2.start()

    const hiss = ctx.createBufferSource()
    hiss.buffer = this.noiseBuffer
    hiss.loop = true
    const hp = ctx.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 2400
    const hissGain = ctx.createGain()
    hissGain.gain.value = 0.017
    hiss.connect(hp).connect(hissGain).connect(this.musicGain)
    hiss.start()
    this._windGain = windGain

    // --- Ominous low drone ---
    const droneGain = ctx.createGain()
    droneGain.gain.value = 0.075
    const droneFilter = ctx.createBiquadFilter()
    droneFilter.type = 'lowpass'
    droneFilter.frequency.value = 170
    droneFilter.Q.value = 1.2
    droneFilter.connect(droneGain).connect(this.musicGain)
    const specs = [
      [43.65, 'sine', 0.5],
      [65.41, 'triangle', 0.24],
      [87.31, 'sine', 0.16],
      [130.81, 'sawtooth', 0.045],
    ]
    for (const [f, type, g] of specs) {
      const o = ctx.createOscillator()
      o.type = type
      o.frequency.value = f
      const og = ctx.createGain()
      og.gain.value = g
      o.connect(og).connect(droneFilter)
      o.start()
    }
    const dl = ctx.createOscillator()
    dl.frequency.value = 0.06
    const dlg = ctx.createGain()
    dlg.gain.value = 55
    dl.connect(dlg).connect(droneFilter.frequency)
    dl.start()
    this._droneGain = droneGain
    this._droneFilter = droneFilter
  }

  _scheduleAmbientEvents() {
    const tick = () => {
      if (this.ctx && this.ctx.state === 'running' && !this.paused) {
        const roll = Math.random()
        if (roll < 0.5) this.distantArtillery()
        else if (roll < 0.8) this.distantBurst()
        else this.radioStatic(0.18, 0.035)
      }
      this._ambTimer = window.setTimeout(tick, 4200 + Math.random() * 5200)
    }
    this._ambTimer = window.setTimeout(tick, 3200)
  }

  setPaused(v) {
    this.paused = v
    if (!this.ctx) return
    const t = this.ctx.currentTime
    if (this.musicGain) this.musicGain.gain.setTargetAtTime(v ? 0.28 : this.musicOn ? 1 : 0, t, 0.12)
    if (this.sfxGain) this.sfxGain.gain.setTargetAtTime(v ? 0.0 : this.sfxOn ? 1 : 0, t, 0.05)
  }

  setSfx(on) {
    this.sfxOn = on
    if (this.sfxGain) this.sfxGain.gain.setTargetAtTime(this.paused ? 0 : on ? 1 : 0, this.ctx.currentTime, 0.04)
  }

  setMusic(on) {
    this.musicOn = on
    if (this.musicGain) {
      const target = this.paused ? (on ? 0.28 : 0) : on ? 1 : 0
      this.musicGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.12)
    }
  }

  suspend() { if (this.ctx && this.ctx.state === 'running') this.ctx.suspend().catch(() => {}) }
  resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}) }

  // ---------------- low-level helpers ----------------
  _noise(t, dur, peak, { type = 'highpass', freq = 800, q = 0.7, pan = 0, dest = null, rev = 0, rate = 1, attack = 0.002, curve = 2.2 } = {}) {
    const ctx = this.ctx
    const src = ctx.createBufferSource()
    src.buffer = this.noiseBuffer
    src.playbackRate.value = rate
    const f = ctx.createBiquadFilter()
    f.type = type
    f.frequency.value = freq
    f.Q.value = q
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + dur * curve)
    src.connect(f).connect(g)
    let out = g
    if (pan && ctx.createStereoPanner) {
      const p = ctx.createStereoPanner()
      p.pan.value = pan
      g.connect(p)
      out = p
    }
    out.connect(dest || this.sfxGain)
    if (rev > 0) {
      const rg = ctx.createGain()
      rg.gain.value = rev
      out.connect(rg).connect(this.reverbSend)
    }
    src.start(t, Math.random() * 1.6, dur * curve + attack + 0.04)
    return { src, f, g }
  }

  _tone(t, { f0 = 440, f1 = f0, dur = 0.1, peak = 0.3, type = 'sine', pan = 0, rev = 0, attack = 0.004, curve = 2, dest = null } = {}) {
    const ctx = this.ctx
    const o = ctx.createOscillator()
    o.type = type
    o.frequency.setValueAtTime(f0, t)
    o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur * curve)
    o.connect(g)
    let out = g
    if (pan && ctx.createStereoPanner) {
      const p = ctx.createStereoPanner()
      p.pan.value = pan
      g.connect(p)
      out = p
    }
    out.connect(dest || this.sfxGain)
    if (rev > 0) {
      const rg = ctx.createGain()
      rg.gain.value = rev
      out.connect(rg).connect(this.reverbSend)
    }
    o.start(t)
    o.stop(t + dur * curve + 0.05)
    return { o, g }
  }

  _ok() { return this.ready && this.ctx && this.ctx.state === 'running' }

  // ---------------- weapons ----------------
  gunshot(kind = 'rifle', { dist = 0, pan = 0, enemy = false } = {}) {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime + 0.002
    const atten = enemy ? Math.max(0.12, 1 / (1 + dist * 0.085)) : 1
    const vol = (enemy ? 0.62 : 0.92) * atten
    const rifle = kind === 'rifle'
    const pistol = kind === 'pistol'
    const lp = enemy ? 5200 : 8200
    // crack
    this._noise(t, rifle ? 0.13 : 0.075, 0.95 * vol, { type: 'bandpass', freq: rifle ? 2600 : 3100, q: 0.55, pan, rev: enemy ? 0.28 : 0.22, attack: 0.001, curve: 1.8 })
    this._noise(t, rifle ? 0.06 : 0.04, 0.85 * vol, { type: 'highpass', freq: rifle ? 1600 : 2200, q: 0.6, pan, attack: 0.0005, curve: 1.6 })
    // mid body
    this._noise(t + 0.004, rifle ? 0.2 : 0.11, 0.6 * vol, { type: 'lowpass', freq: lp, q: 0.8, pan, rev: 0.2, attack: 0.001, curve: 2.0 })
    // chest thump
    this._tone(t, { f0: rifle ? 185 : 230, f1: rifle ? 46 : 74, dur: rifle ? 0.15 : 0.085, peak: rifle ? 0.95 * vol : 0.72 * vol, type: 'sine', pan, curve: 1.8, attack: 0.001 })
    // mechanical action tick
    if (!enemy) {
      this._noise(t + (rifle ? 0.045 : 0.03), 0.03, 0.22, { type: 'bandpass', freq: 3600, q: 2.2, pan: 0, curve: 1.5 })
      this._tone(t + (rifle ? 0.048 : 0.032), { f0: 1500, f1: 720, dur: 0.028, peak: 0.07, type: 'square', curve: 2.2 })
    }
    // tail slap
    this._noise(t + 0.02, 0.42, 0.2 * vol, { type: 'lowpass', freq: enemy ? 700 : 1100, q: 0.6, pan, rev: 0.55, attack: 0.015, curve: 1.4, rate: 0.6 })
  }

  dryFire() {
    if (!this._ok()) return
    const t = this.ctx.currentTime
    this._noise(t, 0.025, 0.22, { type: 'highpass', freq: 2600, q: 2, curve: 1.5 })
    this._tone(t, { f0: 900, f1: 420, dur: 0.03, peak: 0.08, type: 'square', curve: 2 })
  }

  reload(stage, speed = 1) {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime
    if (stage === 'start') {
      this._noise(t + 0.05, 0.08, 0.2, { type: 'bandpass', freq: 1800, q: 1.2, dest: this.sfxGain })
      this._tone(t + 0.12, { f0: 520, f1: 240, dur: 0.05, peak: 0.08, type: 'square', curve: 1.8 })
    } else if (stage === 'magOut') {
      this._noise(t, 0.06, 0.3, { type: 'bandpass', freq: 1200, q: 1.5, rev: 0.1 })
      this._tone(t, { f0: 340, f1: 160, dur: 0.07, peak: 0.1, type: 'triangle' })
    } else if (stage === 'magIn') {
      this._noise(t, 0.045, 0.4, { type: 'bandpass', freq: 1900, q: 2.5, rev: 0.12 })
      this._tone(t, { f0: 260, f1: 130, dur: 0.06, peak: 0.16, type: 'square' })
      this._noise(t + 0.07, 0.035, 0.3, { type: 'highpass', freq: 3000, q: 1.5, rev: 0.1 })
    } else if (stage === 'bolt') {
      this._noise(t, 0.055, 0.42, { type: 'bandpass', freq: 2400, q: 2.2, rev: 0.15 })
      this._tone(t + 0.05, { f0: 720, f1: 380, dur: 0.045, peak: 0.18, type: 'square' })
      this._noise(t + 0.1, 0.05, 0.36, { type: 'bandpass', freq: 1700, q: 2, rev: 0.12 })
    } else if (stage === 'done') {
      this._noise(t, 0.035, 0.16, { type: 'highpass', freq: 3200, q: 2 })
    }
  }

  weaponSwitch() {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime
    this._noise(t, 0.16, 0.13, { type: 'bandpass', freq: 900, q: 0.8, attack: 0.04, curve: 1.6 })
    this._noise(t + 0.27, 0.05, 0.25, { type: 'bandpass', freq: 2300, q: 2, rev: 0.1 })
    this._tone(t + 0.3, { f0: 620, f1: 300, dur: 0.04, peak: 0.08, type: 'square' })
  }

  grenadeThrow() {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime
    this._noise(t, 0.18, 0.16, { type: 'bandpass', freq: 700, q: 0.7, attack: 0.03, curve: 1.7 })
    this._tone(t + 0.05, { f0: 180, f1: 80, dur: 0.09, peak: 0.12, type: 'triangle' })
    // pin ping
    this._tone(t + 0.1, { f0: 2800, f1: 2000, dur: 0.09, peak: 0.06, type: 'sine', curve: 2.5 })
  }

  grenadeBounce() {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime
    this._tone(t, { f0: 480, f1: 260, dur: 0.045, peak: 0.08, type: 'triangle', curve: 2 })
    this._noise(t, 0.03, 0.1, { type: 'bandpass', freq: 1900, q: 2, curve: 1.6 })
  }

  explosion({ dist = 0, pan = 0, power = 1 } = {}) {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime + 0.004
    const atten = Math.max(0.18, 1 / (1 + dist * 0.055))
    const v = power * atten
    // initial crack
    this._noise(t, 0.12, 1.0 * v, { type: 'highpass', freq: 900, q: 0.5, pan, rev: 0.5, attack: 0.001, curve: 1.8 })
    // body lowpass sweep
    const body = this._noise(t, 1.15, 0.95 * v, { type: 'lowpass', freq: 1500, q: 0.8, pan, rev: 0.75, attack: 0.003, curve: 1.6, rate: 0.72 })
    body.f.frequency.setValueAtTime(1600, t)
    body.f.frequency.exponentialRampToValueAtTime(90, t + 0.9)
    // sub boom
    this._tone(t, { f0: 92, f1: 24, dur: 0.85, peak: 1.15 * v, type: 'sine', pan, curve: 1.6, rev: 0.3, attack: 0.002 })
    this._tone(t + 0.02, { f0: 160, f1: 38, dur: 0.25, peak: 0.6 * v, type: 'triangle', pan, curve: 1.8 })
    // debris crackle
    for (let i = 0; i < 8; i++) {
      const dt = 0.15 + Math.random() * 0.65
      this._noise(t + dt, 0.04 + Math.random() * 0.05, (0.12 + Math.random() * 0.14) * v, { type: 'bandpass', freq: 1400 + Math.random() * 2600, q: 1.4, pan: pan + (Math.random() - 0.5) * 0.5, rev: 0.2, curve: 1.6 })
    }
  }

  bulletWhiz(pan = 0) {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime
    const w = this._noise(t, 0.09, 0.22, { type: 'bandpass', freq: 3600, q: 3.2, pan, attack: 0.03, curve: 1.4, rev: 0.15 })
    w.f.frequency.setValueAtTime(4800, t)
    w.f.frequency.exponentialRampToValueAtTime(1300, t + 0.12)
  }

  impact(kind = 'dust', dist = 0, pan = 0) {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime
    const v = Math.max(0.08, 1 / (1 + dist * 0.12))
    if (kind === 'metal') {
      this._tone(t, { f0: 1700 + Math.random() * 900, f1: 600 + Math.random() * 300, dur: 0.12, peak: 0.12 * v, type: 'triangle', pan, curve: 2.2, rev: 0.25 })
      this._noise(t, 0.035, 0.2 * v, { type: 'highpass', freq: 3500, q: 1.2, pan, curve: 1.5 })
    } else if (kind === 'flesh') {
      this._noise(t, 0.06, 0.2 * v, { type: 'lowpass', freq: 700, q: 1, pan, curve: 1.6 })
    } else {
      this._noise(t, 0.06, 0.16 * v, { type: 'bandpass', freq: 800, q: 0.8, pan, curve: 1.5, rev: 0.12 })
    }
  }

  // ---------------- feedback ----------------
  hitmarker(head = false, kill = false) {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime
    this._tone(t, { f0: head ? 2000 : 1350, f1: head ? 2700 : 1500, dur: 0.035, peak: 0.16, type: 'square', curve: 2.2, attack: 0.001 })
    if (head) this._tone(t + 0.045, { f0: 2500, f1: 3200, dur: 0.045, peak: 0.12, type: 'square', curve: 2.2, attack: 0.001 })
    if (kill) {
      this._tone(t + 0.055, { f0: 620, f1: 240, dur: 0.11, peak: 0.26, type: 'triangle', curve: 1.9 })
      this._noise(t + 0.055, 0.12, 0.2, { type: 'bandpass', freq: 500, q: 0.9, curve: 1.7, rev: 0.25 })
    }
  }

  hurt() {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime
    this._tone(t, { f0: 120, f1: 48, dur: 0.2, peak: 0.45, type: 'sine', curve: 1.8 })
    this._noise(t, 0.13, 0.28, { type: 'lowpass', freq: 480, q: 0.8, curve: 1.6 })
    this._noise(t + 0.02, 0.06, 0.1, { type: 'bandpass', freq: 2200, q: 2.5, curve: 1.8 })
  }

  heartbeat() {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime
    this._tone(t, { f0: 58, f1: 40, dur: 0.14, peak: 0.34, type: 'sine', curve: 1.8 })
    this._tone(t + 0.19, { f0: 52, f1: 36, dur: 0.16, peak: 0.24, type: 'sine', curve: 1.8 })
  }

  footstep(sprint = false) {
    if (!this._ok() || !this.sfxOn) return
    const now = this.ctx.currentTime
    if (now - this._lastStep < 0.18) return
    this._lastStep = now
    const v = sprint ? 0.14 : 0.085
    this._noise(now, 0.075, v, { type: 'lowpass', freq: 300 + Math.random() * 130, q: 0.9, attack: 0.004, curve: 1.8 })
    this._noise(now + 0.018, 0.05, v * 0.4, { type: 'bandpass', freq: 1500 + Math.random() * 500, q: 0.8, attack: 0.004, curve: 1.5 })
  }

  land() {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime
    this._noise(t, 0.11, 0.24, { type: 'lowpass', freq: 260, q: 0.8, curve: 1.8 })
    this._tone(t, { f0: 95, f1: 45, dur: 0.1, peak: 0.2, type: 'sine' })
  }

  pickup() {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime
    this._tone(t, { f0: 660, f1: 720, dur: 0.07, peak: 0.12, type: 'triangle', curve: 2.2 })
    this._tone(t + 0.08, { f0: 880, f1: 1040, dur: 0.11, peak: 0.12, type: 'triangle', curve: 2.2 })
    this._noise(t, 0.06, 0.13, { type: 'bandpass', freq: 1600, q: 1.6, curve: 1.6 })
  }

  radioStatic(dur = 0.16, peak = 0.08) {
    if (!this._ok()) return
    const t = this.ctx.currentTime
    this._noise(t, dur, peak, { type: 'bandpass', freq: 2300, q: 0.9, curve: 1.4, attack: 0.005 })
  }

  distantArtillery() {
    if (!this._ok()) return
    const t = this.ctx.currentTime + Math.random() * 0.5
    const pan = (Math.random() - 0.5) * 1.4
    this._tone(t, { f0: 72, f1: 26, dur: 1.1, peak: 0.2 + Math.random() * 0.12, type: 'sine', pan, curve: 1.7, rev: 0.6, attack: 0.02 })
    this._noise(t, 1.4, 0.22, { type: 'lowpass', freq: 190, q: 0.7, pan, rev: 0.75, attack: 0.03, curve: 1.5, rate: 0.55 })
  }

  distantBurst() {
    if (!this._ok()) return
    const t = this.ctx.currentTime
    for (let i = 0; i < 4; i++) {
      this._noise(t + i * 0.09 + Math.random() * 0.03, 0.09, 0.06, { type: 'bandpass', freq: 1300 + Math.random() * 800, q: 0.8, pan: (Math.random() - 0.5) * 1.2, rev: 0.6, curve: 1.4, rate: 0.65 })
    }
  }

  waveStart(wave = 1) {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime
    this._noise(t, 0.25, 0.13, { type: 'bandpass', freq: 2100, q: 0.8, curve: 1.3, attack: 0.01 })
    this._tone(t + 0.16, { f0: 880, f1: 880, dur: 0.08, peak: 0.11, type: 'square', curve: 1.8, rev: 0.15 })
    this._tone(t + 0.27, { f0: 1175, f1: 1175, dur: 0.12, peak: 0.11, type: 'square', curve: 1.8, rev: 0.15 })
    this._tone(t + 0.5, { f0: 73, f1: 62, dur: 1.5, peak: 0.26, type: 'sine', rev: 0.5, attack: 0.08, curve: 1.5 })
    this._tone(t + 0.5, { f0: 110, f1: 96, dur: 1.3, peak: 0.13, type: 'triangle', rev: 0.4, attack: 0.06, curve: 1.5 })
    if (wave >= 4) this._tone(t + 0.85, { f0: 55, f1: 48, dur: 1.6, peak: 0.3, type: 'sine', rev: 0.45, attack: 0.05, curve: 1.5 })
  }

  waveClear() {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime
    this._noise(t, 0.2, 0.09, { type: 'bandpass', freq: 2000, q: 0.8, attack: 0.01, curve: 1.3 })
    const notes = [523.25, 659.25, 783.99, 1046.5]
    notes.forEach((f, i) => {
      this._tone(t + 0.14 + i * 0.1, { f0: f, f1: f, dur: 0.28, peak: 0.08, type: 'triangle', curve: 2.2, rev: 0.3, attack: 0.01 })
    })
  }

  victory() {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime
    const chords = [
      [130.81, 196.0, 261.63],
      [146.83, 220.0, 293.66],
      [174.61, 261.63, 349.23],
      [196.0, 293.66, 392.0],
    ]
    chords.forEach((ch, i) => {
      ch.forEach((f) => this._tone(t + i * 0.42, { f0: f, f1: f, dur: 1.8, peak: 0.07, type: 'triangle', attack: 0.12, curve: 1.4, rev: 0.45 }))
    })
    this._tone(t, { f0: 65.4, f1: 65.4, dur: 2.6, peak: 0.2, type: 'sine', attack: 0.1, rev: 0.5, curve: 1.3 })
  }

  defeat() {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime
    ;[110, 98, 82.4, 65.4].forEach((f, i) => {
      this._tone(t + i * 0.36, { f0: f, f1: f * 0.94, dur: 1.3, peak: 0.18, type: 'sawtooth', attack: 0.05, curve: 1.5, rev: 0.4 })
      this._tone(t + i * 0.36, { f0: f / 2, f1: f / 2, dur: 1.4, peak: 0.22, type: 'sine', attack: 0.04, curve: 1.4, rev: 0.3 })
    })
    this._noise(t, 1.7, 0.22, { type: 'lowpass', freq: 220, q: 0.7, attack: 0.12, curve: 1.2, rev: 0.5, rate: 0.5 })
  }

  uiClick() {
    if (!this._ok()) return
    const t = this.ctx.currentTime
    this._tone(t, { f0: 620, f1: 840, dur: 0.035, peak: 0.06, type: 'triangle', curve: 2 })
  }

  radioBeep() {
    if (!this._ok() || !this.sfxOn) return
    const t = this.ctx.currentTime
    this._tone(t, { f0: 1040, f1: 1040, dur: 0.06, peak: 0.07, type: 'square', curve: 1.8 })
    this._tone(t + 0.09, { f0: 780, f1: 780, dur: 0.08, peak: 0.06, type: 'square', curve: 1.8 })
  }
}
