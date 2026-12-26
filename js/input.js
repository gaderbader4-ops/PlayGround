// Keyboard + multi-touch + optional tilt input. Touch buttons are pointer-driven so
// several fingers (steer + throttle + nitro) work at the same time on phones and tablets.
import { clamp, damp } from './utils.js';

export function createInput({ onAction } = {}) {
  const keys = new Set();
  const touch = new Map(); // action -> Set(pointerId)
  const state = { left: false, right: false, throttle: false, brake: false, handbrake: false, nitro: false };
  const buttons = new Map();
  const touchCapable = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || navigator.maxTouchPoints > 0 || 'ontouchstart' in window;
  let tiltEnabled = false;
  let tiltListening = false;
  let tiltCenter = null;
  let tiltValue = 0;
  let lastRawTilt = 0;

  function refresh() {
    const has = a => (touch.get(a) && touch.get(a).size > 0) || false;
    state.left = keys.has('ArrowLeft') || keys.has('KeyA') || has('left');
    state.right = keys.has('ArrowRight') || keys.has('KeyD') || has('right');
    state.throttle = keys.has('ArrowUp') || keys.has('KeyW') || has('throttle');
    state.brake = keys.has('ArrowDown') || keys.has('KeyS') || has('brake');
    state.handbrake = keys.has('Space') || has('handbrake');
    state.nitro = keys.has('ShiftLeft') || keys.has('ShiftRight') || keys.has('KeyN') || has('nitro');
    for (const [action, el] of buttons) {
      const on = state[action] || false;
      el.classList.toggle('is-down', on);
    }
  }

  // ---- Keyboard -------------------------------------------------------------------------
  window.addEventListener('keydown', e => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    if (e.repeat) return;
    if (e.code === 'Escape' || e.code === 'KeyP') { onAction && onAction('pause'); return; }
    if (e.code === 'KeyR') { onAction && onAction('reset'); return; }
    if (e.code === 'KeyM') { onAction && onAction('mute'); return; }
    if (e.code === 'KeyC') { onAction && onAction('camera'); return; }
    keys.add(e.code);
    refresh();
  });
  window.addEventListener('keyup', e => {
    keys.delete(e.code);
    refresh();
  });

  // ---- Touch buttons --------------------------------------------------------------------
  function bindButton(el) {
    const action = el.dataset.action;
    if (!buttons.has(action)) buttons.set(action, el);
    const pids = touch.get(action) || new Set();
    touch.set(action, pids);
    const down = e => {
      e.preventDefault();
      pids.add(e.pointerId);
      try { el.setPointerCapture(e.pointerId); } catch {}
      el.classList.add('is-down');
      refresh();
    };
    const up = e => {
      pids.delete(e.pointerId);
      refresh();
    };
    el.addEventListener('pointerdown', down, { passive: false });
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('lostpointercapture', up);
    el.addEventListener('contextmenu', e => e.preventDefault());
  }
  document.querySelectorAll('[data-action]').forEach(bindButton);

  function clearTouches() {
    for (const set of touch.values()) set.clear();
    for (const el of buttons.values()) el.classList.remove('is-down');
    refresh();
  }
  window.addEventListener('blur', () => { keys.clear(); clearTouches(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { keys.clear(); clearTouches(); } });
  window.addEventListener('contextmenu', e => {
    if (e.target && e.target.closest && e.target.closest('#app')) e.preventDefault();
  });

  // ---- Optional tilt steering -----------------------------------------------------------
  function readTilt(e) {
    if (e.gamma === null && e.beta === null) return null;
    const angle = (screen.orientation && typeof screen.orientation.angle === 'number')
      ? screen.orientation.angle : (window.orientation || 0);
    const a = Math.abs(angle);
    if (a === 90) return angle === 90 ? (e.beta || 0) : -(e.beta || 0);
    return e.gamma || 0;
  }
  function onOrientation(e) {
    if (!tiltEnabled) return;
    const v = readTilt(e);
    if (v === null) return;
    if (tiltCenter === null) tiltCenter = v;
    lastRawTilt = v;
    // 20 degrees of tilt gives full lock; small dead-zone filters hand tremor.
    let d = v - tiltCenter;
    if (Math.abs(d) < 2.2) d = 0;
    tiltValue = clamp(d / 19, -1, 1);
  }
  function listenTilt() {
    if (tiltListening) return;
    tiltListening = true;
    window.addEventListener('deviceorientation', onOrientation);
  }
  async function requestTilt() {
    if (typeof DeviceOrientationEvent === 'undefined') return false;
    try {
      if (typeof DeviceOrientationEvent.requestPermission === 'function') {
        const res = await DeviceOrientationEvent.requestPermission();
        if (res !== 'granted') return false;
      }
    } catch { return false; }
    listenTilt();
    return true;
  }
  function setTiltEnabled(on) {
    tiltEnabled = !!on;
    if (tiltEnabled) {
      tiltCenter = null; tiltValue = 0;
      listenTilt();
    } else {
      tiltCenter = null; tiltValue = 0;
    }
  }
  function calibrateTilt() { tiltCenter = lastRawTilt || null; tiltValue = 0; }

  // Called each frame so the tilt signal is smooth.
  function updateTilt(dt, enabled) {
    if (!enabled) { tiltValue = damp(tiltValue, 0, 8, dt); return; }
    // applied steer is returned in readSteer()
  }
  function readSteer() {
    let s = 0;
    if (state.left) s -= 1;
    if (state.right) s += 1;
    if (s === 0 && tiltEnabled) s = tiltValue;
    return clamp(s, -1, 1);
  }

  refresh();
  return {
    state, touchCapable, buttons,
    readSteer,
    setTiltEnabled, requestTilt, calibrateTilt, updateTilt,
    get tiltEnabled() { return tiltEnabled; },
    get tiltValue() { return tiltValue; },
    clearTouches
  };
}
