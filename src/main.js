import * as THREE from 'three'
import './style.css'
import { createWorld, SPAWN_POINTS } from './game/world/world.js'
import { Player } from './game/player.js'
import { WeaponSystem, WEAPONS } from './game/weapons.js'
import { EnemyManager } from './game/enemies.js'
import { Effects } from './game/effects.js'
import { AudioEngine } from './game/audio.js'

/* ================================================================== */
/*  Helpers                                                            */
/* ================================================================== */

const $ = (id) => document.getElementById(id)
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t) }
const pad2 = (n) => String(n).padStart(2, '0')
const formatNum = (n) => Math.round(n).toLocaleString('en-US')
const formatTime = (s) => `${pad2(Math.floor(s / 60))}:${pad2(Math.floor(s % 60))}`
const setText = (el, text) => { if (el && el.textContent !== text) el.textContent = text }
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()))
const delay = (ms) => new Promise((r) => setTimeout(r, ms))

function storageGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
function storageSet(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* private mode */ }
}

/* ================================================================== */
/*  DOM references                                                     */
/* ================================================================== */

const canvas = $('game-canvas')
const loadingEl = $('loading-screen')
const loadFill = $('load-bar-fill')
const loadStatus = $('load-status')
const menuEl = $('menu')
const hudEl = $('hud')
const pauseEl = $('pause')
const resultEl = $('result')
const mobileControls = $('mobile-controls')
const lockHint = $('lock-hint')
const fxFlash = $('fx-flash')
const fxDamage = $('fx-damage')
const fxLowHealth = $('fx-lowhealth')

const el = {
  hudWave: $('hud-wave'),
  hudEnemies: $('hud-enemies'),
  hudWaveFill: $('hud-wave-fill'),
  hudScore: $('hud-score'),
  hudKills: $('hud-kills'),
  waveBanner: $('wave-banner'),
  wbKicker: document.querySelector('#wave-banner .wb-kicker'),
  wbTitle: $('wb-title'),
  wbSub: $('wb-sub'),
  subtitle: $('subtitle'),
  subtitleSpeaker: $('subtitle-speaker'),
  subtitleText: $('subtitle-text'),
  killfeed: $('killfeed'),
  crosshair: $('crosshair'),
  hitmarker: $('hitmarker'),
  reloadRing: $('reload-ring'),
  reloadRingFg: $('reload-ring-fg'),
  damageArrow: $('damage-arrow'),
  spreadToast: $('spread-toast'),
  healthNum: $('hud-health-num'),
  healthFill: $('hud-health-fill'),
  healthBar: document.querySelector('.health-bar'),
  stanceLabel: $('stance-label'),
  regenLabel: $('regen-label'),
  weaponAr: $('hud-weapon-ar'),
  weaponEn: $('hud-weapon-en'),
  weaponSvgRifle: $('weapon-svg-rifle'),
  weaponSvgPistol: $('weapon-svg-pistol'),
  ammoMag: $('hud-ammo-mag'),
  ammoReserve: $('hud-ammo-reserve'),
  fireMode: $('hud-fire-mode'),
  ammoPips: $('ammo-pips'),
  ammoCount: document.querySelector('.ammo-count'),
  grenades: $('hud-grenades'),
  tGrenadeCount: $('tbtn-grenade-count'),
  pauseSub: $('pause-sub'),
  resultCard: document.querySelector('#result .result-card'),
  resultStamp: $('result-stamp'),
  resultKicker: $('result-kicker'),
  resultTitle: $('result-title'),
  resultDesc: $('result-desc'),
  resultRank: $('result-rank'),
  resultScore: $('result-score'),
  resultKills: $('result-kills'),
  resultHeadshots: $('result-headshots'),
  resultAccuracy: $('result-accuracy'),
  resultWaves: $('result-waves'),
  resultTime: $('result-time'),
  resultBest: $('result-best'),
  menuBestScore: $('menu-best-score'),
  menuBestRank: $('menu-best-rank'),
  settingsModal: $('settings-modal'),
  controlsModal: $('controls-modal'),
  setSens: $('set-sens'),
  setSensVal: $('set-sens-val'),
  setQuality: $('set-quality'),
  setSfx: $('set-sfx'),
  setMusic: $('set-music'),
  joystick: $('joystick'),
  joyKnob: $('joystick-knob'),
  btnGrenade: $('btn-grenade'),
  btnSwitch: $('btn-switch'),
  btnCrouch: $('btn-crouch'),
  btnJump: $('btn-jump'),
  btnReload: $('btn-reload'),
  btnAds: $('btn-ads'),
  btnFire: $('btn-fire'),
}

/* ================================================================== */
/*  Persistent settings & best record                                  */
/* ================================================================== */

const SETTINGS_KEY = 'sandstorm-zero-hour-settings-v1'
const BEST_KEY = 'sandstorm-zero-hour-best-v1'
const QUALITY_PIXEL_CAP = { low: 1, medium: 1.35, high: 2 }

const mobileUa = /Android|iPhone|iPad|iPod|Mobile|Silk|Kindle/i.test(navigator.userAgent || '')
const coarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false
let touchMode = mobileUa || coarsePointer

const defaultSettings = {
  sens: 1,
  quality: touchMode ? 'medium' : 'high',
  sfx: true,
  music: true,
}
const savedSettings = storageGet(SETTINGS_KEY, null)
const settings = { ...defaultSettings }
if (savedSettings && typeof savedSettings === 'object') {
  if (typeof savedSettings.sens === 'number') settings.sens = clamp(savedSettings.sens, 0.3, 2)
  if (['low', 'medium', 'high'].includes(savedSettings.quality)) settings.quality = savedSettings.quality
  if (typeof savedSettings.sfx === 'boolean') settings.sfx = savedSettings.sfx
  if (typeof savedSettings.music === 'boolean') settings.music = savedSettings.music
}

const audio = new AudioEngine()
audio.setSfx(settings.sfx)
audio.setMusic(settings.music)

/* ================================================================== */
/*  Runtime state                                                      */
/* ================================================================== */

let renderer = null
let camera = null
let world = null
let player = null
let weapons = null
let enemies = null
let effects = null

let initialColliders = []
let state = 'loading' // loading | menu | playing | paused | result
let lastTime = performance.now()
let menuTime = 0
let worldTime = 0
let gameTime = 0
let locked = false
let touchFire = false
let mouseFire = false
let mouseAds = false
let touchAds = false
let touchCrouch = false
let crouchToggle = false
let jumpQueued = false
let deathT = 0

const keys = new Set()
const joyVec = { x: 0, y: 0, len: 0 }
const oneShot = { reload: false, grenade: false, switchWeapon: false, weaponSelect: null }

const stats = { score: 0, kills: 0, headshots: 0, shots: 0, hits: 0 }
let wavesCleared = 0
let lastSpawnId = ''
let subTimer = 0
let toastTimer = 0
let bannerTimer = 0
let dmgFlash = 0
let arrowTimer = 0
let pipsSig = ''
let pipEls = []

/* ================================================================== */
/*  Wave definitions                                                   */
/* ================================================================== */

const WAVES = [
  {
    title: 'الموجة الأولى',
    sub: 'استطلاع مسلح — صد الهجوم',
    radio: 'حركة مشاة من البوابة الشمالية. لا تدعهم يقتربون من نقطة العبور.',
    order: ['rifle', 'rifle', 'runner', 'rifle', 'rifle', 'rifle'],
    interval: 1.35,
    maxAlive: 4,
  },
  {
    title: 'الموجة الثانية',
    sub: 'تعزيزات من الأزقة الجانبية',
    radio: 'تعزيزات قادمة من الأزقة الجانبية — راقب الجناحين.',
    order: ['runner', 'rifle', 'runner', 'rifle', 'heavy', 'rifle', 'runner', 'rifle'],
    interval: 1.15,
    maxAlive: 5,
  },
  {
    title: 'الموجة الثالثة',
    sub: 'اندفاع سريع — حافظ على موقعك',
    radio: 'مهاجمون سريعون! حافظ على مسافة آمنة واستخدم التحصينات.',
    order: ['runner', 'runner', 'rifle', 'runner', 'heavy', 'rifle', 'runner', 'rifle', 'rifle', 'heavy'],
    interval: 1.0,
    maxAlive: 6,
  },
  {
    title: 'الموجة الرابعة',
    sub: 'حرس ثقيل يتقدم — استخدم القنابل',
    radio: 'حرس ثقيل يتقدم. استهدف الرؤوس أو استخدم البراميل الحمراء.',
    order: ['rifle', 'heavy', 'runner', 'runner', 'rifle', 'heavy', 'runner', 'rifle', 'rifle', 'runner', 'rifle'],
    interval: 0.92,
    maxAlive: 6,
  },
  {
    title: 'الموجة الأخيرة',
    sub: 'قائد الجحيم الأسود — اقضِ عليه',
    radio: 'القائد يتقدم من البوابة الشمالية مع حرسه. أسقطه مهما كلّف الثمن.',
    order: ['boss', 'rifle', 'runner', 'heavy', 'rifle', 'runner', 'heavy', 'runner', 'rifle', 'rifle'],
    interval: 1.25,
    maxAlive: 6,
  },
]

const WAVE_CLEAR_LINES = [
  'أحسنت. موجتهم انكسرت… لكن هناك المزيد.',
  'الجناحان آمنان مؤقتاً. أعد التلقيم واستعد.',
  'ثلاث موجات صمدتها. لا تتراخَ الآن.',
  'تبقّت الموجة الأخيرة — القائد قادم.',
]

const waveState = {
  phase: 'idle', // idle | intro | combat | cleared | victory
  index: 0,
  queue: [],
  total: 0,
  spawnTimer: 0,
  breakT: 0,
  maxAlive: 4,
}

/* ================================================================== */
/*  Renderer / camera bootstrap                                        */
/* ================================================================== */

function applyViewportClasses() {
  document.body.classList.toggle('is-mobile', touchMode)
  document.body.classList.toggle('landscape', window.innerWidth >= window.innerHeight)
  document.body.classList.toggle('portrait', window.innerWidth < window.innerHeight)
}

function applySize() {
  if (!renderer) return
  const w = Math.max(1, window.innerWidth)
  const h = Math.max(1, window.innerHeight)
  renderer.setSize(w, h, false)
  if (camera) {
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  if (weapons?.vm?.camera) {
    weapons.vm.camera.aspect = w / h
    weapons.vm.camera.updateProjectionMatrix()
  }
  document.body.classList.toggle('landscape', w >= h)
  document.body.classList.toggle('portrait', w < h)
}

function applyQuality() {
  if (!renderer) return
  const cap = QUALITY_PIXEL_CAP[settings.quality] || 2
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap))
  if (world) world.applyQuality(settings.quality)
  applySize()
}

function loadBest() {
  const b = storageGet(BEST_KEY, null)
  if (!b || typeof b.score !== 'number') return null
  return b
}

function refreshMenuBest() {
  const best = loadBest()
  if (best && best.score > 0) {
    el.menuBestScore.textContent = formatNum(best.score)
    const bits = [`أعلى تقدير: ${best.rank}`, `${formatNum(best.kills || 0)} قتلة`]
    if (best.victory) bits.push('مهمة مكتملة')
    el.menuBestRank.textContent = bits.join(' · ')
  } else {
    el.menuBestScore.textContent = '—'
    el.menuBestRank.textContent = 'لم تُنفَّذ أي مهمة بعد'
  }
}

function syncSettingsUI() {
  if (!el.setSens) return
  el.setSens.value = String(settings.sens)
  el.setSensVal.textContent = Number(settings.sens).toFixed(2)
  const pct = ((settings.sens - 0.3) / 1.7) * 100
  el.setSens.style.setProperty('--fill', `${pct.toFixed(1)}%`)
  el.setQuality.querySelectorAll('button').forEach((b) => {
    b.classList.toggle('active', b.dataset.q === settings.quality)
  })
  el.setSfx.classList.toggle('on', settings.sfx)
  el.setSfx.setAttribute('aria-checked', String(settings.sfx))
  el.setMusic.classList.toggle('on', settings.music)
  el.setMusic.setAttribute('aria-checked', String(settings.music))
}

function saveSettings() {
  storageSet(SETTINGS_KEY, settings)
}

function applyAudioSettings() {
  audio.setSfx(settings.sfx)
  audio.setMusic(settings.music)
  audio.setPaused(state === 'paused')
}

/* ================================================================== */
/*  State / screens                                                    */
/* ================================================================== */

function syncMobileControls() {
  const show = touchMode && state === 'playing'
  mobileControls.classList.toggle('hidden', !show)
  mobileControls.setAttribute('aria-hidden', String(!show))
}

function updateLockHint() {
  const show = state === 'playing' && !touchMode && !locked
  lockHint.classList.toggle('show', show)
}

function setState(next) {
  state = next
  menuEl.classList.toggle('hidden', state !== 'menu')
  hudEl.classList.toggle('hidden', !(state === 'playing' || state === 'paused'))
  pauseEl.classList.toggle('hidden', state !== 'paused')
  resultEl.classList.toggle('hidden', state !== 'result')
  document.body.dataset.state = state
  syncMobileControls()
  updateLockHint()
}

function flashScreen(alpha = 1, dur = 0.55) {
  fxFlash.style.transition = 'none'
  fxFlash.style.opacity = String(alpha)
  void fxFlash.offsetWidth
  fxFlash.style.transition = `opacity ${dur}s ease`
  fxFlash.style.opacity = '0'
}

function showBanner({ num = null, kicker = null, title, sub, clear = false, danger = false }) {
  if (num != null) {
    el.wbKicker.innerHTML = `WAVE <span id="wb-num">${pad2(num)}</span> / ${pad2(WAVES.length)}`
  } else if (kicker) {
    el.wbKicker.textContent = kicker
  }
  el.wbTitle.textContent = title
  el.wbSub.textContent = sub || ''
  el.waveBanner.classList.remove('show', 'clear', 'danger')
  void el.waveBanner.offsetWidth
  el.waveBanner.classList.add('show')
  el.waveBanner.classList.toggle('clear', clear)
  el.waveBanner.classList.toggle('danger', danger)
  clearTimeout(bannerTimer)
  bannerTimer = setTimeout(() => el.waveBanner.classList.remove('show'), 4100)
}

function say(speaker, text, ms = 4400) {
  setText(el.subtitleSpeaker, speaker)
  setText(el.subtitleText, text)
  el.subtitle.classList.add('show')
  clearTimeout(subTimer)
  subTimer = setTimeout(() => el.subtitle.classList.remove('show'), ms)
}

function toast(text, ms = 1500) {
  el.spreadToast.textContent = text
  el.spreadToast.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => el.spreadToast.classList.remove('show'), ms)
}

function openModal(id) {
  closeAllModals()
  const m = $(id)
  if (!m) return
  m.classList.remove('hidden')
  audio.uiClick()
}

function closeModal(id) {
  const m = $(id)
  if (!m) return
  m.classList.add('hidden')
}

function closeAllModals() {
  el.settingsModal.classList.add('hidden')
  el.controlsModal.classList.add('hidden')
}

/* ================================================================== */
/*  Audio unlock                                                       */
/* ================================================================== */

let audioArmed = false
function armAudio() {
  if (audioArmed) return
  audioArmed = true
  audio.init().then(() => {
    applyAudioSettings()
  })
}
window.addEventListener('pointerdown', armAudio, { once: true, capture: true })
window.addEventListener('keydown', armAudio, { once: true, capture: true })

/* ================================================================== */
/*  Input                                                              */
/* ================================================================== */

function releaseInputs() {
  keys.clear()
  mouseFire = false
  mouseAds = false
  touchFire = false
  jumpQueued = false
  oneShot.reload = false
  oneShot.grenade = false
  oneShot.switchWeapon = false
  oneShot.weaponSelect = null
  joyVec.x = 0
  joyVec.y = 0
  joyVec.len = 0
  el.joyKnob.style.transform = ''
  el.joystick.classList.remove('active')
  el.btnFire.classList.remove('pressed')
  lookId = null
}

function resetTouchControls() {
  touchAds = false
  touchCrouch = false
  crouchToggle = false
  el.btnAds.classList.remove('on')
  el.btnCrouch.classList.remove('on')
  el.btnFire.classList.remove('pressed')
}

function requestLock() {
  if (touchMode || state !== 'playing') return
  if (document.pointerLockElement === canvas) return
  try {
    const p = canvas.requestPointerLock()
    if (p && typeof p.catch === 'function') p.catch(() => {})
  } catch { /* ignore */ }
}

function exitLock() {
  if (document.pointerLockElement === canvas) {
    try {
      const p = document.exitPointerLock()
      if (p && typeof p.catch === 'function') p.catch(() => {})
    } catch { /* ignore */ }
  }
}

function enableTouchMode() {
  if (touchMode) return
  touchMode = true
  document.body.classList.add('is-mobile')
  releaseInputs()
  syncMobileControls()
  updateLockHint()
  exitLock()
}

document.addEventListener('pointerlockchange', () => {
  locked = document.pointerLockElement === canvas
  updateLockHint()
  if (!locked) {
    mouseFire = false
    mouseAds = false
    if (state === 'playing' && !touchMode) pauseGame()
  }
})

document.addEventListener('mousemove', (e) => {
  if (!locked || state !== 'playing' || !player) return
  player.look(e.movementX || 0, e.movementY || 0, settings.sens)
})

document.addEventListener('mousedown', (e) => {
  if (!locked || state !== 'playing') return
  if (e.button === 0) mouseFire = true
  else if (e.button === 2) mouseAds = true
})

document.addEventListener('mouseup', (e) => {
  if (e.button === 0) mouseFire = false
  else if (e.button === 2) mouseAds = false
})

document.addEventListener('contextmenu', (e) => e.preventDefault())

/* ---------------- keyboard ---------------- */

const GAME_KEYS = new Set([
  'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyR', 'KeyG', 'KeyQ', 'KeyC', 'KeyP',
  'Space', 'ShiftLeft', 'ShiftRight', 'ControlLeft', 'ControlRight',
  'Digit1', 'Digit2', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
])

window.addEventListener('keydown', (e) => {
  if (state === 'playing') {
    if (GAME_KEYS.has(e.code)) e.preventDefault()
    if (e.repeat) return
    keys.add(e.code)
    switch (e.code) {
      case 'Space': jumpQueued = true; break
      case 'KeyR': oneShot.reload = true; break
      case 'Digit1': oneShot.weaponSelect = 'rifle'; break
      case 'Digit2': oneShot.weaponSelect = 'pistol'; break
      case 'KeyQ': oneShot.switchWeapon = true; break
      case 'KeyG': oneShot.grenade = true; break
      case 'KeyC':
        crouchToggle = !crouchToggle
        audio.footstep(false)
        break
      case 'Escape':
      case 'KeyP':
        pauseGame()
        break
      default: break
    }
    return
  }
  if (e.code === 'Escape') {
    if (!el.settingsModal.classList.contains('hidden')) { closeModal('settings-modal'); return }
    if (!el.controlsModal.classList.contains('hidden')) { closeModal('controls-modal'); return }
    if (state === 'paused') resumeGame()
  }
})

window.addEventListener('keyup', (e) => {
  keys.delete(e.code)
})

window.addEventListener('blur', () => {
  mouseFire = false
  mouseAds = false
  touchFire = false
  if (state === 'playing' && !touchMode) pauseGame()
})

document.addEventListener('visibilitychange', () => {
  if (document.hidden && state === 'playing') pauseGame()
})

/* ---------------- touch look on canvas ---------------- */

let lookId = null
let lookX = 0
let lookY = 0
const TOUCH_LOOK_SCALE = 1.45

canvas.addEventListener('pointerdown', (e) => {
  if (state !== 'playing' || !player) return
  if (e.pointerType === 'touch') {
    enableTouchMode()
    if (lookId === null) {
      lookId = e.pointerId
      lookX = e.clientX
      lookY = e.clientY
      try { canvas.setPointerCapture(e.pointerId) } catch { /* ignore */ }
    }
    e.preventDefault()
  } else if (e.pointerType === 'mouse') {
    requestLock()
  }
})

canvas.addEventListener('pointermove', (e) => {
  if (e.pointerId !== lookId || state !== 'playing' || !player) return
  const dx = e.clientX - lookX
  const dy = e.clientY - lookY
  lookX = e.clientX
  lookY = e.clientY
  player.look(dx * TOUCH_LOOK_SCALE, dy * TOUCH_LOOK_SCALE, settings.sens * 0.92)
})

function endLook(e) {
  if (e.pointerId === lookId) lookId = null
}
canvas.addEventListener('pointerup', endLook)
canvas.addEventListener('pointercancel', endLook)
canvas.addEventListener('lostpointercapture', endLook)
canvas.addEventListener('click', () => {
  if (state === 'playing' && !touchMode) requestLock()
  else if (state === 'playing' && !locked) lockHint.classList.remove('show')
})

/* ---------------- virtual joystick ---------------- */

let joyId = null
let joyCx = 0
let joyCy = 0
let joyRadius = 40

function updateJoystick(clientX, clientY) {
  let dx = clientX - joyCx
  let dy = clientY - joyCy
  const len = Math.hypot(dx, dy)
  if (len > joyRadius) {
    dx = (dx / len) * joyRadius
    dy = (dy / len) * joyRadius
  }
  el.joyKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`
  joyVec.x = dx / joyRadius
  joyVec.y = dy / joyRadius
  joyVec.len = Math.min(1, Math.hypot(joyVec.x, joyVec.y))
}

function resetJoystick() {
  joyId = null
  joyVec.x = 0
  joyVec.y = 0
  joyVec.len = 0
  el.joyKnob.style.transform = ''
  el.joystick.classList.remove('active')
}

el.joystick.addEventListener('pointerdown', (e) => {
  if (state !== 'playing') return
  e.preventDefault()
  e.stopPropagation()
  joyId = e.pointerId
  const r = el.joystick.getBoundingClientRect()
  joyCx = r.left + r.width / 2
  joyCy = r.top + r.height / 2
  joyRadius = r.width * 0.36
  el.joystick.classList.add('active')
  try { el.joystick.setPointerCapture(e.pointerId) } catch { /* ignore */ }
  updateJoystick(e.clientX, e.clientY)
})
el.joystick.addEventListener('pointermove', (e) => {
  if (e.pointerId !== joyId) return
  e.preventDefault()
  updateJoystick(e.clientX, e.clientY)
})
for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  el.joystick.addEventListener(ev, (e) => {
    if (e.pointerId === joyId) resetJoystick()
  })
}

/* ---------------- touch buttons ---------------- */

function bindHoldButton(node, onDown, onUp) {
  const release = (e) => {
    node.classList.remove('pressed')
    if (onUp) onUp(e)
  }
  node.addEventListener('pointerdown', (e) => {
    if (state !== 'playing') return
    e.preventDefault()
    e.stopPropagation()
    try { node.setPointerCapture(e.pointerId) } catch { /* ignore */ }
    node.classList.add('pressed')
    if (onDown) onDown(e)
  })
  node.addEventListener('pointerup', release)
  node.addEventListener('pointercancel', release)
  node.addEventListener('lostpointercapture', release)
}

bindHoldButton(el.btnFire, () => { touchFire = true }, () => { touchFire = false })
bindHoldButton(el.btnReload, () => { oneShot.reload = true })
bindHoldButton(el.btnSwitch, () => { oneShot.switchWeapon = true })
bindHoldButton(el.btnGrenade, () => { oneShot.grenade = true })
bindHoldButton(el.btnJump, () => { jumpQueued = true })

el.btnAds.addEventListener('pointerdown', (e) => {
  if (state !== 'playing') return
  e.preventDefault()
  e.stopPropagation()
  touchAds = !touchAds
  el.btnAds.classList.toggle('on', touchAds)
  audio.uiClick()
})
el.btnCrouch.addEventListener('pointerdown', (e) => {
  if (state !== 'playing') return
  e.preventDefault()
  e.stopPropagation()
  touchCrouch = !touchCrouch
  el.btnCrouch.classList.toggle('on', touchCrouch)
  audio.footstep(false)
})

/* ================================================================== */
/*  Menu / overlay / modal wiring                                      */
/* ================================================================== */

$('btn-start').addEventListener('click', () => { audio.uiClick(); startGame() })
$('btn-controls').addEventListener('click', () => openModal('controls-modal'))
$('btn-settings').addEventListener('click', () => openModal('settings-modal'))
$('btn-pause').addEventListener('click', () => pauseGame())
$('btn-resume').addEventListener('click', () => { audio.uiClick(); resumeGame() })
$('btn-pause-settings').addEventListener('click', () => openModal('settings-modal'))
$('btn-restart').addEventListener('click', () => { audio.uiClick(); startGame() })
$('btn-exit').addEventListener('click', () => { audio.uiClick(); toMenu() })
$('btn-again').addEventListener('click', () => { audio.uiClick(); startGame() })
$('btn-result-menu').addEventListener('click', () => { audio.uiClick(); toMenu() })

document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => closeModal(btn.dataset.close))
})
for (const modal of [el.settingsModal, el.controlsModal]) {
  modal.addEventListener('pointerdown', (e) => {
    if (e.target === modal) modal.classList.add('hidden')
  })
}

document.querySelectorAll('.modal .segmented button, .modal .switch').forEach((b) => {
  b.addEventListener('click', () => audio.uiClick())
})

/* ---------------- settings controls ---------------- */

el.setSens.addEventListener('input', () => {
  settings.sens = clamp(parseFloat(el.setSens.value) || 1, 0.3, 2)
  syncSettingsUI()
  saveSettings()
})

el.setQuality.querySelectorAll('button').forEach((btn) => {
  btn.addEventListener('click', () => {
    const q = btn.dataset.q
    if (!['low', 'medium', 'high'].includes(q)) return
    settings.quality = q
    syncSettingsUI()
    applyQuality()
    saveSettings()
  })
})

el.setSfx.addEventListener('click', () => {
  settings.sfx = !settings.sfx
  syncSettingsUI()
  applyAudioSettings()
  saveSettings()
})

el.setMusic.addEventListener('click', () => {
  settings.music = !settings.music
  syncSettingsUI()
  applyAudioSettings()
  saveSettings()
})

/* ================================================================== */
/*  Gameplay flow                                                      */
/* ================================================================== */

function resetArena() {
  for (const rec of world.explosives) {
    rec.alive = true
    rec.hp = 40
    rec.group.visible = true
  }
  world.colliders.length = 0
  for (const c of initialColliders) world.colliders.push(c)
}

function resetHudState() {
  dmgFlash = 0
  arrowTimer = 0
  fxDamage.style.setProperty('--damage', '0')
  fxLowHealth.classList.remove('active')
  el.damageArrow.style.opacity = '0'
  el.waveBanner.classList.remove('show', 'clear', 'danger')
  el.subtitle.classList.remove('show')
  el.killfeed.innerHTML = ''
  el.spreadToast.classList.remove('show')
  el.hitmarker.classList.remove('show', 'head', 'kill')
  el.reloadRing.classList.remove('show')
  el.crosshair.classList.remove('enemy', 'ads')
  el.healthBar.classList.remove('low')
  el.regenLabel.classList.remove('warn')
}

function updateScoreHud() {
  setText(el.hudScore, formatNum(stats.score))
  setText(el.hudKills, String(stats.kills))
}

function updateAmmoUI() {
  if (!weapons) return
  const def = weapons.def
  const a = weapons.curAmmo
  setText(el.ammoMag, String(a.mag))
  setText(el.ammoReserve, String(a.reserve))
  setText(el.weaponAr, def.nameAr)
  setText(el.weaponEn, def.nameEn)
  setText(el.fireMode, def.modeAr)
  el.weaponSvgRifle.classList.toggle('hidden', def.id !== 'rifle')
  el.weaponSvgPistol.classList.toggle('hidden', def.id !== 'pistol')
  setText(el.grenades, String(weapons.grenades))
  setText(el.tGrenadeCount, String(weapons.grenades))
  const sig = `${def.id}:${def.magSize}`
  if (sig !== pipsSig) {
    pipsSig = sig
    el.ammoPips.innerHTML = ''
    pipEls = []
    for (let i = 0; i < def.magSize; i++) {
      const pip = document.createElement('i')
      el.ammoPips.appendChild(pip)
      pipEls.push(pip)
    }
  }
  for (let i = 0; i < pipEls.length; i++) pipEls[i].classList.toggle('spent', i >= a.mag)
  el.ammoCount.classList.toggle('low', a.mag <= Math.max(2, Math.ceil(def.magSize * 0.2)))
}

function startGame() {
  if (!world) return
  closeAllModals()
  releaseInputs()
  resetTouchControls()
  resetArena()
  effects.reset()
  enemies.reset()
  clearGrenades()
  pendingExplosions.length = 0

  stats.score = 0
  stats.kills = 0
  stats.headshots = 0
  stats.shots = 0
  stats.hits = 0
  gameTime = 0
  deathT = 0
  wavesCleared = 0
  lastSpawnId = ''

  player.reset()
  weapons.reset()
  resetHudState()
  updateScoreHud()
  updateAmmoUI()

  // reset wave machine before showing the HUD
  waveState.phase = 'idle'
  waveState.index = 0
  waveState.queue = []
  waveState.total = 0
  waveState.spawnTimer = 0
  waveState.breakT = 0

  setState('playing')
  audioArmed = true
  audio.init().then(() => {
    applyAudioSettings()
    if (state === 'playing') audio.setPaused(false)
  })
  audio.setPaused(false)

  lastTime = performance.now()
  flashScreen(0.9, 0.65)
  beginWave(0)
  requestLock()
}

function pauseGame() {
  if (state !== 'playing') return
  releaseInputs()
  setState('paused')
  el.pauseSub.textContent = `الموجة ${Math.min(WAVES.length, waveState.index + 1)} / ${WAVES.length} · النقاط ${formatNum(stats.score)}`
  audio.setPaused(true)
  exitLock()
}

function resumeGame() {
  if (state !== 'paused') return
  closeAllModals()
  resetTouchControls()
  setState('playing')
  audio.setPaused(false)
  lastTime = performance.now()
  requestLock()
}

function toMenu() {
  if (!world) return
  releaseInputs()
  resetTouchControls()
  closeAllModals()
  resetArena()
  effects.reset()
  enemies.reset()
  clearGrenades()
  pendingExplosions.length = 0
  player.reset()
  weapons.reset()
  resetHudState()
  waveState.phase = 'idle'
  waveState.queue = []
  waveState.total = 0
  setState('menu')
  exitLock()
  audio.setPaused(false)
  menuTime = 0
  camera.fov = 56
  camera.updateProjectionMatrix()
  updateMenuCamera(0)
  refreshMenuBest()
  flashScreen(0.75, 0.5)
}

function computeRank(victory) {
  const s = stats.score
  if (victory) {
    if (s >= 9200) return 'S'
    if (s >= 7400) return 'A'
    if (s >= 5200) return 'B'
    return 'C'
  }
  if (s >= 4500) return 'B'
  if (s >= 2500) return 'C'
  return 'D'
}

function populateResult(victory) {
  const rank = computeRank(victory)
  const accuracy = stats.shots > 0 ? Math.round((stats.hits / stats.shots) * 100) : 0
  const waves = victory ? WAVES.length : wavesCleared
  el.resultCard.classList.toggle('defeat', !victory)
  el.resultStamp.textContent = victory ? 'تمت المهمة' : 'فشلت المهمة'
  el.resultKicker.textContent = victory ? 'تقرير العمليات · المهمة 01' : 'تقرير العمليات · خسارة ميدانية'
  el.resultTitle.textContent = victory ? 'صمدتَ حتى الفجر' : 'سقط خط الدفاع'
  el.resultDesc.textContent = victory
    ? 'تم تأمين نقطة العبور «الأمل». غادرت آخر موجات الميليشيا الميدان، وبقي العلم مرفوعاً فوق تل الرمل.'
    : `سقطتَ في الموجة ${Math.min(WAVES.length, waveState.index + 1)} من ${WAVES.length}. الميليشيا تزحف نحو نقطة العبور… أعد التلقيم وحاول مرة أخرى.`
  el.resultRank.textContent = rank
  el.resultScore.textContent = formatNum(stats.score)
  el.resultKills.textContent = formatNum(stats.kills)
  el.resultHeadshots.textContent = formatNum(stats.headshots)
  el.resultAccuracy.textContent = `${accuracy}%`
  el.resultWaves.textContent = `${waves} / ${WAVES.length}`
  el.resultTime.textContent = formatTime(gameTime)

  const prev = loadBest()
  const isNew = !prev || stats.score > prev.score
  if (isNew) {
    storageSet(BEST_KEY, {
      score: Math.round(stats.score),
      rank,
      kills: stats.kills,
      victory,
      time: Math.round(gameTime),
    })
  }
  const best = loadBest()
  el.resultBest.classList.toggle('new', isNew)
  el.resultBest.textContent = isNew
    ? `أفضل نتيجة شخصية: ${formatNum(best.score)} — رقم قياسي جديد!`
    : `أفضل نتيجة شخصية: ${formatNum(best.score)} (${best.rank})`
}

function endGame(victory) {
  if (state !== 'playing') return
  if (victory) stats.score += 1500 + Math.round(player.health) * 10
  updateScoreHud()
  releaseInputs()
  resetTouchControls()
  populateResult(victory)
  setState('result')
  exitLock()
  if (victory) audio.victory()
  else audio.defeat()
}

/* ================================================================== */
/*  Wave machine                                                       */
/* ================================================================== */

function chooseSpawn(type) {
  const all = world.spawnPoints || SPAWN_POINTS
  let pool
  if (type === 'boss' || type === 'heavy') pool = all.filter((s) => s.id.startsWith('north'))
  else if (type === 'runner') pool = all.filter((s) => !s.id.startsWith('north'))
  else pool = all.slice()
  if (pool.length > 1) {
    const filtered = pool.filter((s) => s.id !== lastSpawnId)
    if (filtered.length) pool = filtered
  }
  let total = 0
  for (const s of pool) total += s.weight || 1
  let r = Math.random() * total
  for (const s of pool) {
    r -= s.weight || 1
    if (r <= 0) return s
  }
  return pool[pool.length - 1] || all[0]
}

function beginWave(index) {
  const w = WAVES[index]
  if (!w) return
  waveState.index = index
  waveState.phase = 'intro'
  waveState.breakT = index === 0 ? 2.6 : 2.0
  waveState.queue = w.order.slice()
  waveState.total = w.order.length
  waveState.spawnTimer = 0
  waveState.maxAlive = w.maxAlive
  showBanner({
    num: index + 1,
    title: w.title,
    sub: w.sub,
    danger: index === WAVES.length - 1,
  })
  audio.waveStart(index + 1)
  say('القيادة', w.radio, 5200)
}

function completeWave() {
  wavesCleared = waveState.index + 1
  const bonus = 250 + waveState.index * 75
  stats.score += bonus
  updateScoreHud()

  if (wavesCleared >= WAVES.length) {
    waveState.phase = 'victory'
    waveState.breakT = 2.2
    showBanner({
      kicker: 'MISSION COMPLETE',
      title: 'تم صد الهجوم',
      sub: 'نقطة العبور «الأمل» آمنة',
      clear: true,
    })
    audio.waveClear()
    say('القيادة', 'الميدان آمن! أحسنت يا «ظل» — عودة سالمة.', 4600)
    return
  }

  waveState.phase = 'cleared'
  waveState.breakT = 4.7
  const nextIndex = waveState.index + 1
  showBanner({
    kicker: 'WAVE CLEARED',
    title: 'تم صد الموجة',
    sub: `استعد — ${WAVES[nextIndex].title} قادمة`,
    clear: true,
  })
  audio.waveClear()
  say('القيادة', WAVE_CLEAR_LINES[waveState.index] || WAVE_CLEAR_LINES[0], 4000)
}

function updateWaves(dt) {
  if (waveState.phase === 'idle' || waveState.phase === 'victory') {
    if (waveState.phase === 'victory') {
      waveState.breakT -= dt
      if (waveState.breakT <= 0) endGame(true)
    }
    return
  }

  if (waveState.phase === 'intro') {
    waveState.breakT -= dt
    if (waveState.breakT <= 0) {
      waveState.phase = 'combat'
      waveState.spawnTimer = 0.15
    }
    return
  }

  if (waveState.phase === 'cleared') {
    waveState.breakT -= dt
    if (waveState.breakT <= 0) beginWave(waveState.index + 1)
    return
  }

  // combat
  waveState.spawnTimer -= dt
  const alive = enemies.aliveCount
  if (waveState.queue.length > 0 && alive < waveState.maxAlive && waveState.spawnTimer <= 0) {
    const type = waveState.queue.shift()
    const sp = chooseSpawn(type)
    lastSpawnId = sp.id
    const enemy = enemies.spawn(type, sp)
    const w = WAVES[waveState.index]
    waveState.spawnTimer = w.interval * (0.82 + Math.random() * 0.36)
    effects.dustImpact(sp.x, 0.2, sp.z, 0, 1, 0, 0x9c8a71)
    if (type === 'boss') {
      say('القيادة', 'إنه قائد «الجحيم الأسود»! أسقطه مهما كلّف الثمن.', 5200)
      player.addShake(0.28)
      toast('القائد — هدف عالي القيمة', 2200)
      void enemy
    }
  }

  if (waveState.queue.length === 0 && enemies.aliveCount === 0) {
    completeWave()
  }
}

/* ================================================================== */
/*  Combat: shooting, barrels, grenades                                */
/* ================================================================== */

const raycaster = new THREE.Raycaster()
const _normal = new THREE.Vector3()
const _fallbackNormal = new THREE.Vector3(0, 1, 0)
const _tmpDir = new THREE.Vector3()
const _grenadeVec = new THREE.Vector3()
const grenades = []
const pendingExplosions = []

const grenadeMat = new THREE.MeshStandardMaterial({ color: 0x3d4a33, roughness: 0.55, metalness: 0.45 })
const grenadeGeo = new THREE.SphereGeometry(0.078, 10, 8)

function panFor(x, z) {
  const dx = x - player.pos.x
  const dz = z - player.pos.z
  const d = Math.hypot(dx, dz) || 1
  const rx = Math.cos(player.yaw)
  const rz = -Math.sin(player.yaw)
  return clamp(((dx * rx + dz * rz) / d) * 0.85, -0.9, 0.9)
}

function dist2D(x, z) {
  return Math.hypot(x - player.pos.x, z - player.pos.z)
}

function raySphere(origin, dir, cx, cy, cz, r) {
  const ox = origin.x - cx
  const oy = origin.y - cy
  const oz = origin.z - cz
  const b = ox * dir.x + oy * dir.y + oz * dir.z
  const c = ox * ox + oy * oy + oz * oz - r * r
  const disc = b * b - c
  if (disc < 0) return -1
  const sq = Math.sqrt(disc)
  const t1 = -b - sq
  if (t1 >= 0) return t1
  const t2 = -b + sq
  return t2 >= 0 ? t2 : -1
}

function hitmarkerFx(head, kill) {
  el.hitmarker.classList.remove('show', 'head', 'kill')
  void el.hitmarker.offsetWidth
  el.hitmarker.classList.toggle('head', !!head)
  el.hitmarker.classList.toggle('kill', !!kill)
  el.hitmarker.classList.add('show')
}

function handleKill(enemy, opts = {}) {
  stats.kills++
  const head = opts.zone === 'head'
  if (head) stats.headshots++
  stats.score += enemy.cfg.score + (head ? 50 : 0)
  updateScoreHud()

  let weaponLabel = 'M4A1'
  let sourceClass = ''
  if (opts.source === 'barrel') { weaponLabel = 'برميل متفجر'; sourceClass = 'boom' }
  else if (opts.source === 'grenade') { weaponLabel = 'قنبلة يدوية'; sourceClass = 'boom' }
  else if (WEAPONS[opts.source]) weaponLabel = WEAPONS[opts.source].short

  const item = document.createElement('div')
  item.className = `kf-item${head ? ' head' : ''}`
  if (sourceClass) item.classList.add(sourceClass)
  const actor = document.createElement('span')
  actor.className = 'kf-actor'
  actor.textContent = 'فارس'
  const icon = document.createElement('span')
  icon.className = 'kf-icon'
  icon.textContent = head ? '◎' : '✕'
  const weapon = document.createElement('span')
  weapon.className = 'kf-weapon'
  weapon.textContent = weaponLabel
  const victim = document.createElement('span')
  victim.className = 'kf-victim'
  victim.textContent = enemy.cfg.name
  item.append(actor, icon, weapon, victim)
  el.killfeed.prepend(item)
  while (el.killfeed.children.length > 5) el.killfeed.removeChild(el.killfeed.lastChild)
  setTimeout(() => {
    item.classList.add('leave')
    setTimeout(() => item.remove(), 420)
  }, 4200)

  if (enemy.typeKey === 'boss') {
    audio.radioBeep()
    say('القيادة', 'القائد سقط! الميليشيا تتراجع — أنهِ ما بقي!', 4400)
    player.addShake(0.5)
  }
}

function handleShot(def, origin, dir, fwd, right, muzzle) {
  void right
  stats.shots++
  raycaster.set(origin, dir)
  raycaster.far = def.range
  const worldHits = raycaster.intersectObjects(world.shootables, false)
  const worldHit = worldHits.length ? worldHits[0] : null
  const worldT = worldHit ? worldHit.distance : def.range

  const enemyHit = enemies.raycast(origin, dir, Math.min(def.range, worldT))
  const enemyT = enemyHit ? enemyHit.t : Infinity

  let exRec = null
  let exT = Infinity
  for (const rec of world.explosives) {
    if (!rec.alive) continue
    const t = raySphere(origin, dir, rec.x, rec.y, rec.z, 0.47)
    if (t >= 0 && t < exT && t < worldT) { exT = t; exRec = rec }
  }

  let endPoint
  if (exRec && exT < enemyT) {
    endPoint = origin.clone().addScaledVector(dir, exT)
    effects.sparks(endPoint.x, endPoint.y, endPoint.z, -dir.x, -dir.y, -dir.z, 6, 0xffc477)
    audio.impact('metal', dist2D(endPoint.x, endPoint.z), panFor(endPoint.x, endPoint.z))
    exRec.hp -= def.damage
    hitmarkerFx(false, false)
    if (exRec.hp <= 0) explodeBarrel(exRec, def.id)
  } else if (enemyHit && enemyT <= worldT) {
    endPoint = enemyHit.point.clone()
    const zone = enemyHit.zone
    const amount = def.damage * (zone === 'head' ? def.headMult : zone === 'legs' ? 0.82 : 1)
    const res = enemyHit.enemy.takeDamage(amount, { zone, source: def.id })
    stats.hits++
    effects.bloodBurst(endPoint.x, endPoint.y, endPoint.z, -dir.x, -dir.y, -dir.z,
      zone === 'head' || enemyHit.enemy.typeKey === 'heavy' || !!res?.killed)
    audio.impact('flesh', 0, 0)
    if (res) {
      hitmarkerFx(zone === 'head', res.killed)
      audio.hitmarker(zone === 'head', res.killed)
    }
  } else if (worldHit) {
    endPoint = worldHit.point.clone()
    if (worldHit.face) _normal.copy(worldHit.face.normal).transformDirection(worldHit.object.matrixWorld)
    else _normal.copy(_fallbackNormal)
    if (_normal.dot(dir) > 0) _normal.multiplyScalar(-1)
    const onGround = !!worldHit.object.userData.isGround
    effects.bulletHole(endPoint.x, endPoint.y, endPoint.z, _normal.x, _normal.y, _normal.z, def.id === 'rifle' ? 1 : 0.9)
    effects.dustImpact(endPoint.x, endPoint.y, endPoint.z, _normal.x, _normal.y, _normal.z, onGround ? 0xb29a7b : 0xa6917a)
    if (Math.random() < 0.35) {
      effects.sparks(endPoint.x, endPoint.y, endPoint.z, _normal.x, _normal.y, _normal.z, 3, 0xffc477)
    }
    audio.impact('dust', dist2D(endPoint.x, endPoint.z), panFor(endPoint.x, endPoint.z))
  } else {
    endPoint = origin.clone().addScaledVector(dir, def.range * 0.55)
  }

  effects.tracer(muzzle, endPoint, 0xffd08a, 0.06, 0.8)
  effects.muzzleSmoke(muzzle.x, muzzle.y, muzzle.z, fwd.x, fwd.z)
  effects.flash(muzzle.x, muzzle.y, muzzle.z, 0xffa550, 55, 0.06, 9)
}

function explodeBarrel(rec, source = 'barrel') {
  if (!rec.alive) return
  rec.alive = false
  rec.group.visible = false
  const ci = world.colliders.findIndex((c) => c.type === 'barrel' && Math.abs(c.x - rec.x) < 0.06 && Math.abs(c.z - rec.z) < 0.06)
  if (ci >= 0) world.colliders.splice(ci, 1)

  const d = dist2D(rec.x, rec.z)
  effects.explosion(rec.x, rec.y, rec.z, { power: 1.15, radius: rec.dmgRadius + 0.8 })
  audio.explosion({ dist: d, pan: panFor(rec.x, rec.z), power: 1.2 })
  player.addShake(0.9 * clamp(1 - d / 22, 0, 1))
  enemies.damageInRadius(rec.x, rec.z, rec.dmgRadius, rec.damage, source)

  for (const other of world.explosives) {
    if (!other.alive || other === rec) continue
    if (Math.hypot(other.x - rec.x, other.z - rec.z) <= 5.6) {
      pendingExplosions.push({ rec: other, t: 0.17 + Math.random() * 0.08, source: 'chain' })
    }
  }
  if (player.alive && d < rec.dmgRadius * 0.72) {
    player.damage(46 * (1 - d / (rec.dmgRadius * 0.72)), rec.x, rec.z)
  }
}

function updatePendingExplosions(dt) {
  for (let i = pendingExplosions.length - 1; i >= 0; i--) {
    const pe = pendingExplosions[i]
    pe.t -= dt
    if (pe.t <= 0) {
      pendingExplosions.splice(i, 1)
      explodeBarrel(pe.rec, pe.source)
    }
  }
}

function clearGrenades() {
  for (const g of grenades) world.scene.remove(g.mesh)
  grenades.length = 0
}

function spawnGrenade(origin, dir) {
  const mesh = new THREE.Mesh(grenadeGeo, grenadeMat)
  mesh.castShadow = true
  const pos = origin.clone().addScaledVector(dir, 0.5)
  pos.y -= 0.14
  mesh.position.copy(pos)
  world.scene.add(mesh)
  grenades.push({
    mesh,
    pos,
    vel: dir.clone().multiplyScalar(15.2),
    fuse: 2.15,
    bounceCd: 0,
    spin: new THREE.Vector3((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 14),
  })
}

function explodeGrenade(g, index) {
  world.scene.remove(g.mesh)
  if (index != null) grenades.splice(index, 1)
  const x = g.pos.x
  const z = g.pos.z
  const y = Math.max(0.28, g.pos.y)
  const d = dist2D(x, z)
  effects.explosion(x, y, z, { power: 1.35, radius: 7.4 })
  audio.explosion({ dist: d, pan: panFor(x, z), power: 1.3 })
  player.addShake(1.0 * clamp(1 - d / 24, 0, 1))
  dmgFlash = Math.max(dmgFlash, 0.3 * clamp(1 - d / 12, 0, 1))
  enemies.damageInRadius(x, z, 7.0, 245, 'grenade')

  for (const rec of world.explosives) {
    if (!rec.alive) continue
    if (Math.hypot(rec.x - x, rec.z - z) <= 5.8) {
      pendingExplosions.push({ rec, t: 0.14 + Math.random() * 0.08, source: 'chain' })
    }
  }
  if (player.alive && d < 5.0) {
    player.damage(36 * (1 - d / 5.0), x, z)
  }
}

function updateGrenades(dt) {
  for (let i = grenades.length - 1; i >= 0; i--) {
    const g = grenades[i]
    g.fuse -= dt
    g.bounceCd = Math.max(0, g.bounceCd - dt)
    g.vel.y -= 15.5 * dt

    const nx = g.pos.x + g.vel.x * dt
    const nz = g.pos.z + g.vel.z * dt
    _grenadeVec.set(nx, 0, nz)
    world.resolveCircle(_grenadeVec, 0.16)
    const hitX = Math.abs(_grenadeVec.x - nx) > 0.0005
    const hitZ = Math.abs(_grenadeVec.z - nz) > 0.0005
    if (hitX) g.vel.x *= -0.42
    if (hitZ) g.vel.z *= -0.42
    if ((hitX || hitZ) && g.bounceCd <= 0) {
      audio.grenadeBounce()
      g.bounceCd = 0.12
    }
    g.pos.x = _grenadeVec.x
    g.pos.z = _grenadeVec.z
    g.pos.y += g.vel.y * dt

    if (g.pos.y < 0.085) {
      g.pos.y = 0.085
      if (g.vel.y < -1.3 && g.bounceCd <= 0) {
        audio.grenadeBounce()
        g.bounceCd = 0.1
      }
      g.vel.y = Math.abs(g.vel.y) * 0.36
      if (g.vel.y < 0.65) g.vel.y = 0
      g.vel.x *= 0.62
      g.vel.z *= 0.62
    }

    g.mesh.position.copy(g.pos)
    g.mesh.rotation.x += g.spin.x * dt
    g.mesh.rotation.y += g.spin.y * dt
    g.mesh.rotation.z += g.spin.z * dt

    if (g.fuse <= 0) explodeGrenade(g, i)
  }
}

/* ------------------------------------------------------------------ */
/*  Player / weapon / pickup hooks                                     */
/* ------------------------------------------------------------------ */

function onPlayerDamage(amount, fromX, fromZ) {
  dmgFlash = Math.min(1, dmgFlash + 0.22 + amount * 0.022)
  if (fromX != null && fromZ != null) {
    const dx = fromX - player.pos.x
    const dz = fromZ - player.pos.z
    const fx = -Math.sin(player.yaw)
    const fz = -Math.cos(player.yaw)
    const rx = Math.cos(player.yaw)
    const rz = -Math.sin(player.yaw)
    const forward = dx * fx + dz * fz
    const right = dx * rx + dz * rz
    const deg = Math.atan2(right, forward) * 180 / Math.PI
    el.damageArrow.style.setProperty('--deg', `${deg.toFixed(1)}deg`)
  }
  arrowTimer = 1.15
  el.damageArrow.style.opacity = '1'
}

function onPlayerDeath() {
  deathT = 1.7
  touchFire = false
  mouseFire = false
  el.btnFire.classList.remove('pressed')
  fxLowHealth.classList.remove('active')
  say('القيادة', 'فارس؟! فارس، أجب! … فقدنا الإشارة.', 2200)
}

function collectPickup(type) {
  if (!player.alive) return false
  if (type === 'ammo') {
    const got = weapons.addAmmo(45, 22)
    if (got) { toast('ذخيرة إضافية — مخزن معاد تعبئته', 1500); return true }
    return false
  }
  if (type === 'med') {
    if (player.health >= player.maxHealth - 0.5) return false
    player.heal(38)
    toast('حقيبة إسعاف — +38 صحة', 1500)
    return true
  }
  if (type === 'grenade') {
    if (!weapons.addGrenade()) return false
    toast('قنبلة يدوية إضافية', 1400)
    return true
  }
  return false
}

function onWeaponSwitch(def) {
  if (!weapons) return
  updateAmmoUI()
  el.subtitle.classList.remove('show') // avoid stale hits
  void def
  el.crosshair.classList.remove('ads')
}

/* ================================================================== */
/*  Menu cinematic camera                                              */
/* ================================================================== */

function updateMenuCamera() {
  const t = menuTime
  const x = 3.3 + Math.sin(t * 0.085) * 0.8
  const y = 2.72 + Math.sin(t * 0.13) * 0.1
  const z = 15.5 + Math.cos(t * 0.07) * 0.3
  camera.position.set(x, y, z)
  camera.lookAt(-3.5 + Math.sin(t * 0.06) * 0.9, 2.35, -11.5)
}

/* ================================================================== */
/*  Per-frame update                                                   */
/* ================================================================== */

function updatePlaying(dt) {
  gameTime += dt
  worldTime += dt

  // ---------------- build input snapshot ----------------
  const kx = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0)
  const kz = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0)
  const crouch = player.alive && (crouchToggle || keys.has('ControlLeft') || keys.has('ControlRight') || touchCrouch)
  const sprint = keys.has('ShiftLeft') || keys.has('ShiftRight') || joyVec.len > 0.86
  const input = {
    moveX: clamp(kx + joyVec.x, -1, 1),
    moveZ: clamp(kz - joyVec.y, -1, 1),
    sprint,
    crouch,
    jump: jumpQueued && player.alive,
    ads: ((mouseAds || touchAds) && player.alive) || false,
    fire: ((mouseFire || touchFire) && player.alive) || false,
    reloadPressed: oneShot.reload,
    grenadePressed: oneShot.grenade,
    switchPressed: oneShot.switchWeapon,
    weaponSelect: oneShot.weaponSelect,
  }
  jumpQueued = false
  oneShot.reload = false
  oneShot.grenade = false
  oneShot.switchWeapon = false
  oneShot.weaponSelect = null

  player.update(dt, input, weapons.adsT)
  weapons.update(dt, input)

  enemies.update(dt, player, camera)
  updateGrenades(dt)
  updatePendingExplosions(dt)
  updateWaves(dt)

  effects.update(dt)
  world.update(dt, worldTime, effects)

  updateFeedback(dt)
  updateHUD()
  drawCompass()
  drawMinimap()

  if (state === 'playing' && !player.alive) {
    deathT -= dt
    if (deathT <= 0) endGame(false)
  }
}

function updateFeedback(dt) {
  // damage overlay
  if (dmgFlash > 0.002) {
    dmgFlash = Math.max(0, dmgFlash - dt * 1.55)
    fxDamage.style.setProperty('--damage', clamp(dmgFlash, 0, 1).toFixed(3))
  } else if (dmgFlash !== 0) {
    dmgFlash = 0
    fxDamage.style.setProperty('--damage', '0')
  }

  // directional damage arrow
  if (arrowTimer > 0) {
    arrowTimer -= dt
    if (arrowTimer <= 0) el.damageArrow.style.opacity = '0'
    else el.damageArrow.style.opacity = String(clamp(arrowTimer / 0.45, 0, 1).toFixed(2))
  }

  // crosshair
  const spread = weapons.spreadDeg
  const gap = clamp(4 + spread * 7.2, 4, 38)
  el.crosshair.style.setProperty('--gap', `${gap.toFixed(1)}px`)
  const adsHide = weapons.adsT > 0.6 || weapons.phase === 'switching' || !player.alive
  el.crosshair.classList.toggle('ads', adsHide)
  if (!adsHide) {
    camera.getWorldDirection(_tmpDir)
    const aim = enemies.raycast(camera.position, _tmpDir, 70)
    el.crosshair.classList.toggle('enemy', !!aim)
  }

  // reload ring
  const reloading = weapons.phase === 'reloading'
  el.reloadRing.classList.toggle('show', reloading)
  if (reloading) {
    const p = clamp(weapons.reloadT / weapons.reloadDur, 0, 1)
    el.reloadRingFg.style.strokeDashoffset = (169.65 * (1 - p)).toFixed(1)
  }

  // low health vignette
  fxLowHealth.classList.toggle('active', player.alive && player.health < 34)
}

function updateHUD() {
  const hp = Math.max(0, Math.round(player.health))
  if (el.healthNum.textContent !== String(hp)) {
    el.healthNum.textContent = String(hp)
    el.healthFill.style.width = `${clamp(player.health, 0, 100).toFixed(1)}%`
    el.healthBar.classList.toggle('low', hp < 34)
    el.regenLabel.classList.toggle('warn', hp < 34)
    el.healthNum.style.color = hp < 34 ? 'var(--red)' : ''
  }
  setText(el.stanceLabel, player.crouching ? 'منخفض' : player.sprinting ? 'ركض' : 'واقف')
  setText(el.regenLabel, hp < 34 ? 'حرجة — ابحث عن تغطية' : player.regening ? 'الدرع الحيوي يتجدد' : 'الدرع الحيوي مستقر')

  // wave HUD
  const waveNum = Math.min(WAVES.length, waveState.index + 1)
  setText(el.hudWave, String(waveNum))
  const remaining = waveState.phase === 'cleared' || waveState.phase === 'victory' || waveState.phase === 'idle'
    ? 0
    : waveState.queue.length + enemies.aliveCount
  setText(el.hudEnemies, String(remaining))
  let progress = 0
  if (waveState.phase === 'cleared' || waveState.phase === 'victory') progress = 100
  else if (waveState.total > 0) progress = clamp((waveState.total - remaining) / waveState.total, 0, 1) * 100
  el.hudWaveFill.style.width = `${progress.toFixed(1)}%`
}

/* ================================================================== */
/*  Compass                                                            */
/* ================================================================== */

const compassCv = $('compass')
const compassCtx = compassCv.getContext('2d')
const CARDINALS = ['N', 'E', 'S', 'W']
const INTERCARDINALS = ['NE', 'SE', 'SW', 'NW']

function drawCompass() {
  const ctx = compassCtx
  const W = compassCv.width
  const H = compassCv.height
  const cx = W / 2
  ctx.clearRect(0, 0, W, H)
  const heading = (((-player.yaw * 180 / Math.PI) % 360) + 360) % 360
  const ppd = 4
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  const start = Math.floor((heading - 70) / 5) * 5
  for (let d = start; d <= heading + 70; d += 5) {
    const dd = ((d % 360) + 360) % 360
    const x = cx + (d - heading) * ppd
    const edge = clamp((1 - Math.abs(x - cx) / (W / 2)) * 2.4, 0, 1)
    if (edge <= 0.02) continue
    const major = dd % 15 === 0
    const cardinal = dd % 90 === 0
    const inter = dd % 45 === 0 && !cardinal
    ctx.globalAlpha = edge * (cardinal ? 1 : major ? 0.9 : 0.5)
    ctx.strokeStyle = cardinal ? '#ffcf8c' : '#f4ecdf'
    ctx.lineWidth = cardinal ? 2 : 1.1
    ctx.beginPath()
    ctx.moveTo(x, H - 3)
    ctx.lineTo(x, H - (major ? 17 : 9))
    ctx.stroke()
    if (cardinal) {
      ctx.fillStyle = '#ffb347'
      ctx.font = '700 21px Rajdhani, Cairo, sans-serif'
      ctx.fillText(CARDINALS[dd / 90], x, 21)
    } else if (inter) {
      ctx.fillStyle = 'rgba(244,236,223,0.82)'
      ctx.font = '700 12px Rajdhani, Cairo, sans-serif'
      ctx.fillText(INTERCARDINALS[((dd - 45) / 90 + 4) % 4], x, 24)
    } else if (major) {
      ctx.fillStyle = 'rgba(244,236,223,0.55)'
      ctx.font = '600 11px Rajdhani, sans-serif'
      ctx.fillText(String(dd).padStart(3, '0'), x, 28)
    }
  }

  // hostile markers
  ctx.globalAlpha = 1
  if (enemies) {
    for (const e of enemies.enemies) {
      if (e.state !== 'active' || e.removed) continue
      const dx = e.pos.x - player.pos.x
      const dz = e.pos.z - player.pos.z
      let rel = Math.atan2(dx, -dz) * 180 / Math.PI - heading
      rel = ((rel + 540) % 360) - 180
      if (Math.abs(rel) > 63) continue
      const x = cx + rel * ppd
      const boss = e.typeKey === 'boss'
      ctx.fillStyle = boss ? '#ff3d26' : 'rgba(255,96,64,0.92)'
      ctx.beginPath()
      ctx.arc(x, H - 8, boss ? 4.4 : 3, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // centre notch
  ctx.globalAlpha = 1
  ctx.fillStyle = '#ffb347'
  ctx.beginPath()
  ctx.moveTo(cx, H - 2)
  ctx.lineTo(cx - 4, H - 10)
  ctx.lineTo(cx + 4, H - 10)
  ctx.closePath()
  ctx.fill()
}

/* ================================================================== */
/*  Minimap                                                            */
/* ================================================================== */

const minimapCv = $('minimap')
const minimapCtx = minimapCv.getContext('2d')
const MAP_CENTER_X = 0
const MAP_CENTER_Z = -4
const MAP_HALF = 25.5

function drawMinimap() {
  const ctx = minimapCtx
  const W = minimapCv.width
  const H = minimapCv.height
  const cx = W / 2
  const cy = H / 2
  const s = W / (MAP_HALF * 2)
  const X = (x) => cx + (x - MAP_CENTER_X) * s
  const Y = (z) => cy + (z - MAP_CENTER_Z) * s

  ctx.clearRect(0, 0, W, H)
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, cx - 2, 0, Math.PI * 2)
  ctx.clip()

  // backdrop
  const bg = ctx.createRadialGradient(cx, cy * 0.86, 16, cx, cy, cx * 1.1)
  bg.addColorStop(0, '#1c1f16')
  bg.addColorStop(1, '#090b08')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // grid
  ctx.strokeStyle = 'rgba(255,179,71,0.07)'
  ctx.lineWidth = 1
  ctx.beginPath()
  for (let v = -24; v <= 24; v += 8) {
    ctx.moveTo(X(v), 0); ctx.lineTo(X(v), H)
    ctx.moveTo(0, Y(v - 4)); ctx.lineTo(W, Y(v - 4))
  }
  ctx.stroke()

  // building footprints
  for (const c of world.colliders) {
    if (c.h < 2.2) continue
    if (Math.abs(c.x) > 27 || c.z < -36 || c.z > 26) continue
    ctx.save()
    ctx.translate(X(c.x), Y(c.z))
    ctx.rotate(-c.rot)
    ctx.fillStyle = 'rgba(130,113,88,0.36)'
    ctx.strokeStyle = 'rgba(212,187,146,0.24)'
    ctx.lineWidth = 1
    ctx.fillRect(-c.hw * s, -c.hd * s, c.w * s, c.d * s)
    ctx.strokeRect(-c.hw * s, -c.hd * s, c.w * s, c.d * s)
    ctx.restore()
  }

  // playable bounds
  const b = world.bounds
  ctx.strokeStyle = 'rgba(255,179,71,0.24)'
  ctx.lineWidth = 1.5
  ctx.setLineDash([6, 5])
  ctx.strokeRect(X(b.minX), Y(b.minZ), (b.maxX - b.minX) * s, (b.maxZ - b.minZ) * s)
  ctx.setLineDash([])

  // explosive barrels
  for (const rec of world.explosives) {
    if (!rec.alive) continue
    const x = X(rec.x)
    const y = Y(rec.z)
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(Math.PI / 4)
    ctx.fillStyle = 'rgba(255,92,58,0.9)'
    ctx.fillRect(-3.2, -3.2, 6.4, 6.4)
    ctx.restore()
  }

  // pickups
  if (enemies) {
    for (const p of enemies.pickups) {
      const x = X(p.x)
      const y = Y(p.z)
      const pulse = 0.75 + 0.25 * Math.sin(worldTime * 6 + p.phase)
      ctx.fillStyle = p.type === 'med' ? '#7dffa8' : p.type === 'ammo' ? '#ffc76a' : '#ff9a55'
      ctx.globalAlpha = p.life < 5 ? pulse : 0.95
      ctx.beginPath()
      ctx.arc(x, y, 4.2, 0, Math.PI * 2)
      ctx.fill()
      ctx.globalAlpha = 1
      ctx.strokeStyle = 'rgba(0,0,0,0.45)'
      ctx.lineWidth = 1.5
      ctx.stroke()
    }
  }

  // hostiles
  if (enemies) {
    for (const e of enemies.enemies) {
      if (e.state !== 'active' || e.removed) continue
      const x = X(e.pos.x)
      const y = Y(e.pos.z)
      const boss = e.typeKey === 'boss'
      const heavy = e.typeKey === 'heavy'
      const r = boss ? 8 : heavy ? 6.3 : 4.8
      ctx.fillStyle = boss ? '#ff4a2c' : '#ff6a45'
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(20,6,3,0.8)'
      ctx.lineWidth = 2
      ctx.stroke()
      if (boss || heavy) {
        ctx.strokeStyle = boss ? 'rgba(255,74,44,0.65)' : 'rgba(255,140,90,0.5)'
        ctx.lineWidth = boss ? 2.2 : 1.5
        const ring = r + 4 + Math.sin(worldTime * 5 + e.id) * 1.6
        ctx.beginPath()
        ctx.arc(x, y, ring, 0, Math.PI * 2)
        ctx.stroke()
      }
    }
  }

  // player view cone + arrow
  const px = X(player.pos.x)
  const py = Y(player.pos.z)
  ctx.save()
  ctx.translate(px, py)
  ctx.rotate(-player.yaw)
  const cone = ctx.createRadialGradient(0, 0, 2, 0, 0, 104)
  cone.addColorStop(0, 'rgba(255,179,71,0.36)')
  cone.addColorStop(1, 'rgba(255,179,71,0)')
  ctx.fillStyle = cone
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.arc(0, 0, 104, -Math.PI / 2 - 0.58, -Math.PI / 2 + 0.58)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#ffb347'
  ctx.strokeStyle = '#140e07'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(0, -11)
  ctx.lineTo(8, 9)
  ctx.lineTo(0, 4.5)
  ctx.lineTo(-8, 9)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.restore()

  // inner vignette ring
  const ring = ctx.createRadialGradient(cx, cy, cx * 0.62, cx, cy, cx)
  ring.addColorStop(0, 'rgba(0,0,0,0)')
  ring.addColorStop(1, 'rgba(0,0,0,0.55)')
  ctx.fillStyle = ring
  ctx.fillRect(0, 0, W, H)

  ctx.restore()
}

/* ================================================================== */
/*  Render loop                                                        */
/* ================================================================== */

function frame(now) {
  requestAnimationFrame(frame)
  const dt = Math.min(0.05, Math.max(0.0001, (now - lastTime) / 1000))
  lastTime = now

  if (!world || !renderer || !camera) return

  if (state === 'playing') {
    updatePlaying(dt)
  } else if (state === 'menu') {
    menuTime += dt
    worldTime += dt
    updateMenuCamera(dt)
    world.update(dt, worldTime, effects)
    effects.update(dt)
  } else if (state === 'result') {
    worldTime += dt
    world.update(dt, worldTime, effects)
    effects.update(dt)
  }

  renderer.render(world.scene, camera)
  if (weapons && (state === 'playing' || state === 'paused') && player.alive) {
    weapons.render(renderer)
  }
}

/* ================================================================== */
/*  Loading & boot                                                     */
/* ================================================================== */

function setProgress(p, text) {
  const pct = clamp(p, 0, 1)
  loadFill.style.width = `${(pct * 100).toFixed(1)}%`
  if (text) loadStatus.textContent = text
}

async function boot() {
  applyViewportClasses()
  syncSettingsUI()
  refreshMenuBest()

  camera = new THREE.PerspectiveCamera(56, window.innerWidth / Math.max(1, window.innerHeight), 0.06, 700)
  camera.rotation.order = 'YXZ'

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
    })
  } catch (err) {
    console.error(err)
    loadStatus.textContent = 'تعذّر تشغيل الرسوميات ثلاثية الأبعاد على هذا الجهاز.'
    return
  }
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.08
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.setClearColor(0x1a1510, 1)

  window.addEventListener('resize', applySize)
  window.addEventListener('orientationchange', () => setTimeout(applySize, 160))

  try {
    setProgress(0.03, 'جارٍ تجهيز ساحة العمليات…')
    await nextFrame()

    world = await createWorld(renderer, (p) => {
      const prog = 0.04 + p * 0.82
      let text = 'جارٍ تحميل المواد والأنسجة…'
      if (p > 0.3) text = 'جارٍ بناء بلدة تل الرمل…'
      if (p > 0.6) text = 'جارٍ نصب المباني والتحصينات…'
      if (p > 0.86) text = 'جارٍ تجهيز الأسلحة والمؤثرات…'
      setProgress(prog, text)
    })
    initialColliders = world.colliders.slice()
    world.update.camera = camera

    setProgress(0.9, 'جارٍ تجهيز المؤثرات الصوتية…')
    await nextFrame()

    effects = new Effects(world.scene, world.mat)
    audio.setSfx(settings.sfx)
    audio.setMusic(settings.music)

    player = new Player(camera, world, audio, {
      onDamage: onPlayerDamage,
      onDeath: onPlayerDeath,
      onStanceChange: () => {},
    })

    weapons = new WeaponSystem({
      camera,
      player,
      audio,
      mat: world.mat,
      env: world.scene.environment,
      hooks: {
        onShot: handleShot,
        onThrowGrenade: spawnGrenade,
        onAmmoChange: updateAmmoUI,
        onWeaponSwitch: onWeaponSwitch,
      },
    })

    enemies = new EnemyManager(world.scene, world, audio, effects, {
      collectPickup,
    })
    enemies.onEnemyKilled = handleKill

    player.reset()
    weapons.reset()
    updateAmmoUI()
    updateScoreHud()
    applyQuality()
    syncSettingsUI()

    setProgress(0.97, 'جارٍ معايرة الإضاءة والسماء…')
    await nextFrame()

    menuTime = 0
    updateMenuCamera(0)
    world.update(0.016, 0, effects)
    effects.update(0)

    setProgress(1, 'اكتمل التجهيز — جاهز للتنفيذ')
    await nextFrame()
    await delay(320)

    loadingEl.classList.add('fade')
    setState('menu')
    applyViewportClasses()
    refreshMenuBest()
    flashScreen(0.6, 0.8)
    setTimeout(() => loadingEl.classList.add('hidden'), 650)
    lastTime = performance.now()
    requestAnimationFrame(frame)
  } catch (err) {
    console.error('[Sandstorm] boot failed', err)
    loadStatus.textContent = 'تعذّر تجهيز الميدان — أعد تحميل الصفحة.'
  }
}

/* Debug / automation hook (used by the local validation tooling) */
window.__sandstorm = {
  get state() { return state },
  get player() { return player },
  get weapons() { return weapons },
  get enemies() { return enemies },
  get world() { return world },
  get stats() { return stats },
  get wave() { return waveState },
  get camera() { return camera },
  get touchMode() { return touchMode },
  start: () => startGame(),
  pause: () => pauseGame(),
  resume: () => resumeGame(),
  menu: () => toMenu(),
  explodeNearest: () => {
    if (!world || !player) return
    let best = null, bd = Infinity
    for (const rec of world.explosives) {
      if (!rec.alive) continue
      const d = Math.hypot(rec.x - player.pos.x, rec.z - player.pos.z)
      if (d < bd) { bd = d; best = rec }
    }
    if (best) explodeBarrel(best, 'barrel')
  },
  grant: (n = 1) => {
    if (!enemies) return
    for (let i = 0; i < n; i++) enemies.spawnPickup(i % 2 ? 'med' : 'ammo', player.pos.x + 0.5 - i * 0.6, player.pos.z - 1.2)
  },
  /** Advance the active simulation deterministically (used by validation tooling). */
  step: (seconds = 1 / 60) => {
    if (!world || !player || !weapons || !enemies || !effects) return null
    if (state !== 'playing') return { steps: 0, state, phase: waveState.phase, enemies: enemies.aliveCount }
    let remaining = clamp(Number(seconds) || 0, 0, 600)
    let steps = 0
    while (remaining > 1e-6 && state === 'playing') {
      const dt = Math.min(0.05, remaining)
      updatePlaying(dt)
      remaining -= dt
      steps++
    }
    return { steps, state, phase: waveState.phase, waveIndex: waveState.index, remaining: waveState.queue.length + enemies.aliveCount, enemies: enemies.aliveCount, health: Math.round(player.health) }
  },
}

boot()
