import './style.css';
import * as THREE from 'three';
import { CAR_CATALOG, STORAGE_KEY, formatTime } from './config.js';
import { Track } from './track.js';
import { World } from './world.js';
import { AudioEngine } from './audio.js';
import { ParticlePool } from './particles.js';
import { Game } from './game.js';

const DEFAULT_SAVE = {
  credits: 0,
  carId: 'falcon',
  colorIndex: 0,
  bestCircuit: null,
  bestTimeAttack: null,
  collected: [],
  muted: false,
};

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SAVE, collected: [] };
    const parsed = JSON.parse(raw);
    const merged = { ...DEFAULT_SAVE, ...parsed, collected: Array.isArray(parsed.collected) ? parsed.collected : [] };
    if (!CAR_CATALOG.some((c) => c.id === merged.carId)) merged.carId = 'falcon';
    const spec = CAR_CATALOG.find((c) => c.id === merged.carId);
    merged.colorIndex = Math.abs(Number(merged.colorIndex) || 0) % spec.colors.length;
    merged.credits = Math.max(0, Number(merged.credits) || 0);
    return merged;
  } catch {
    return { ...DEFAULT_SAVE, collected: [] };
  }
}

const save = loadSave();
function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch {
    // Storage can be unavailable in private mode; the game still works in memory.
  }
}

const $ = (id) => document.getElementById(id);
const bestText = (v) => (v && isFinite(v) ? formatTime(v) : '--:--.--');

const carSvg = (color) => `
  <svg viewBox="0 0 120 54" aria-hidden="true">
    <path d="M7 36c0-5 3-8 8-9l10-12c2-3 5-4 8-4h30c4 0 7 2 9 5l8 11 20 3c5 1 8 4 8 8v5h-9a9 9 0 0 0-18 0H35a9 9 0 0 0-18 0H7v-7z" fill="${color}" stroke="rgba(255,255,255,.4)" stroke-width="1.5"/>
    <path d="M32 16h18v10H24l8-10zm22 0h14l7 10H54V16z" fill="rgba(10,15,25,.78)"/>
    <circle cx="26" cy="41" r="7" fill="#11131a" stroke="#cfd4dc" stroke-width="2"/>
    <circle cx="74" cy="41" r="7" fill="#11131a" stroke="#cfd4dc" stroke-width="2"/>
  </svg>`;

async function boot() {
  // Make sure canvas textures use the real display fonts.
  try {
    await Promise.all([
      document.fonts.load('900 78px "Racing Sans One"', 'HORIZON RUSH'),
      document.fonts.load('900 62px Cairo', 'أفق السرعة مهرجان الطرق المفتوحة'),
      document.fonts.load('700 30px Cairo', 'المركز اللفة'),
    ]);
    await document.fonts.ready;
  } catch {
    // Font loading failure is non-fatal.
  }

  const canvas = $('scene');
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
    alpha: false,
  });
  const isMobile = window.innerWidth < 900;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.75 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 1800);
  camera.position.set(18, 9, 84);

  const track = new Track(scene, renderer.capabilities.getMaxAnisotropy());
  const world = new World(scene, renderer, track, save.collected);
  const smoke = new ParticlePool(scene, { max: 220, additive: false });
  const sparks = new ParticlePool(scene, { max: 180, additive: true });
  const audio = new AudioEngine();
  audio.muted = !!save.muted;

  // ------------------------------------------------------------------ UI refs
  const hud = $('hud');
  const menu = $('menu');
  const garage = $('garage');
  const pauseEl = $('pause');
  const resultsEl = $('results');
  const loading = $('loading');
  const countdownEl = $('countdown');
  const toastEl = $('toast');
  const confettiEl = $('confetti');
  const menuCredits = $('menu-credits');
  const menuCarName = $('menu-car-name');
  const menuBestCircuit = $('menu-best-circuit');
  const menuBestTime = $('menu-best-time');
  const soundBtn = $('sound-btn');
  const pauseSoundLabel = $('pause-sound-label');
  const garageCards = $('garage-cards');
  const garageSwatches = $('garage-swatches');
  const garageStats = $('garage-stats');
  const garageName = $('garage-name');
  const garageTag = $('garage-tag');
  const garageLatin = $('garage-latin');
  const garageDesc = $('garage-desc');

  let paused = false;
  let countdownTimer = null;
  let toastTimer = null;
  let confettiTimer = null;
  let garageOriginal = { carId: save.carId, colorIndex: save.colorIndex };
  let garageSelection = { carId: save.carId, colorIndex: save.colorIndex };

  // ------------------------------------------------------------------ helpers
  function updateMenuUI() {
    const spec = CAR_CATALOG.find((c) => c.id === save.carId) || CAR_CATALOG[0];
    menuCredits.textContent = save.credits.toLocaleString('en-US');
    menuCarName.textContent = `${spec.name} • ${spec.tag}`;
    menuBestCircuit.textContent = bestText(save.bestCircuit);
    menuBestTime.textContent = bestText(save.bestTimeAttack);
    soundBtn.classList.toggle('muted', !!save.muted);
    pauseSoundLabel.textContent = save.muted ? 'مكتوم' : 'مفعّل';
  }

  function ensureAudio() {
    audio.init();
    audio.setMuted(!!save.muted);
    audio.startMusic();
  }

  function showCountdown(text, final) {
    countdownEl.textContent = text;
    countdownEl.classList.remove('show', 'go');
    // Force a reflow so the pop animation restarts for every number.
    void countdownEl.offsetWidth;
    countdownEl.classList.add('show');
    if (final) countdownEl.classList.add('go');
    clearTimeout(countdownTimer);
    countdownTimer = setTimeout(() => {
      countdownEl.classList.remove('show', 'go');
    }, final ? 920 : 840);
  }

  function showToast(text, type = 'info') {
    toastEl.textContent = text;
    toastEl.className = `toast show ${type}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2500);
  }

  function launchConfetti() {
    confettiEl.innerHTML = '';
    const colors = ['#ff7a1a', '#ffd166', '#35e6ff', '#ff3b8d', '#b6ff3b', '#9b5de5', '#ffffff'];
    for (let i = 0; i < 72; i++) {
      const p = document.createElement('i');
      p.style.left = `${Math.random() * 100}%`;
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = `${2.2 + Math.random() * 2.2}s`;
      p.style.animationDelay = `${Math.random() * 0.8}s`;
      p.style.setProperty('--drift', `${Math.random() * 260 - 130}px`);
      p.style.width = `${6 + Math.random() * 7}px`;
      p.style.height = `${10 + Math.random() * 10}px`;
      confettiEl.appendChild(p);
    }
    clearTimeout(confettiTimer);
    confettiTimer = setTimeout(() => {
      confettiEl.innerHTML = '';
    }, 5400);
  }

  // ------------------------------------------------------------------ callbacks
  const callbacks = {
    onStateChange(state) {
      const inGame = state === 'countdown' || state === 'racing' || state === 'finished';
      hud.classList.toggle('hidden', !inGame);
      menu.classList.toggle('hidden', state !== 'menu');
      if (state === 'menu') {
        garage.classList.add('hidden');
        pauseEl.classList.add('hidden');
        resultsEl.classList.add('hidden');
      }
      if (inGame) garage.classList.add('hidden');
      if (state === 'countdown' || state === 'racing') {
        pauseEl.classList.add('hidden');
        resultsEl.classList.add('hidden');
      }
      game?.resize();
    },
    onCountdown: showCountdown,
    onToast: showToast,
    onLap(lapNum, bestLap, lapTime, isBest) {
      showToast(`لفة ${lapNum}: ${formatTime(lapTime)}${isBest ? ' — أفضل لفة!' : ''}`, 'lap');
      audio.blip(880, 0.12, 'triangle', 0.08);
    },
    onCollect(amount, count, total, id) {
      save.credits += amount;
      if (!save.collected.includes(id)) save.collected.push(id);
      persist();
      updateMenuUI();
    },
    onFinish(results) {
      let newRecord = false;
      if (results.mode === 'circuit') {
        if (!save.bestCircuit || results.totalTime < save.bestCircuit) {
          save.bestCircuit = results.totalTime;
          newRecord = true;
        }
      } else if (results.mode === 'timeattack') {
        if (!save.bestTimeAttack || results.totalTime < save.bestTimeAttack) {
          save.bestTimeAttack = results.totalTime;
          newRecord = true;
        }
      }
      save.credits += results.reward;
      persist();
      updateMenuUI();
      populateResults(results, newRecord);
      resultsEl.classList.remove('hidden');
      const celebrate =
        results.mode === 'circuit'
          ? results.position <= 3
          : results.medal === 'gold' || results.medal === 'silver';
      if (celebrate) launchConfetti();
      audio.click();
    },
    onPauseRequest() {
      togglePause();
    },
    onUserGesture() {
      ensureAudio();
    },
  };

  const game = new Game({
    scene,
    camera,
    renderer,
    track,
    world,
    audio,
    smoke,
    sparks,
    save,
    callbacks,
  });

  // Show the main menu once the scene and UI are ready.
  callbacks.onStateChange('menu');

  // ------------------------------------------------------------------ results UI
  function populateResults(results, newRecord) {
    const isCircuit = results.mode === 'circuit';
    $('results-mode').textContent = isCircuit ? 'سباق الحلبة' : 'تحدي الزمن';
    $('results-title').textContent = results.title;
    const sub = $('results-sub');
    if (isCircuit) {
      sub.textContent =
        results.position === 1
          ? 'سيطرت على حلبة المهرجان من البداية إلى النهاية. أسطورة!'
          : results.position <= 3
            ? 'وصولك إلى منصة التتويج يمنحك مكافأة إضافية. أحسنت!'
            : 'أكملت السباق! جرّب خطاً أسرع واستخدم النيترو في المستقيمات.';
    } else {
      sub.textContent =
        results.medal === 'gold'
          ? 'زمن استثنائي! أنت سيد حلبة المهرجان.'
          : results.medal === 'silver'
            ? 'أداء رائع! تفصلك ثوانٍ قليلة عن الذهب.'
            : results.medal === 'bronze'
              ? 'جيد! يمكنك تحسين زمنك بالانجراف في المنعطفات.'
              : 'أكملت التحدي! أعد المحاولة لتحقيق ميدالية.';
    }

    const medalEl = $('results-medal');
    const placeLabel = $('results-place-label');
    const placeValue = $('results-place-value');
    const placeTotal = $('results-place-total');
    medalEl.className = 'medal';
    if (isCircuit) {
      const pos = results.position;
      medalEl.textContent = pos === 1 ? '🏆' : pos === 2 ? '🥈' : pos === 3 ? '🥉' : '🏁';
      if (pos === 2) medalEl.classList.add('silver');
      if (pos === 3) medalEl.classList.add('bronze');
      if (pos > 3) medalEl.classList.add('none');
      placeLabel.textContent = 'المركز';
      placeValue.textContent = String(pos);
      placeTotal.textContent = `/${results.totalRivals + 1}`;
    } else {
      const medal = results.medal;
      medalEl.textContent = medal === 'gold' ? '🥇' : medal === 'silver' ? '🥈' : medal === 'bronze' ? '🥉' : '🏁';
      if (medal === 'silver') medalEl.classList.add('silver');
      if (medal === 'bronze') medalEl.classList.add('bronze');
      if (medal === 'none') medalEl.classList.add('none');
      placeLabel.textContent = 'النتيجة';
      placeValue.textContent =
        medal === 'gold' ? 'ذهبية' : medal === 'silver' ? 'فضية' : medal === 'bronze' ? 'برونزية' : 'إتمام';
      placeTotal.textContent = '';
    }
    $('results-reward').textContent = `+${results.reward}`;
    $('results-total').textContent = formatTime(results.totalTime);
    $('results-best').textContent = results.bestLap < Infinity ? formatTime(results.bestLap) : '--:--.--';
    $('results-top-speed').textContent = `${results.topSpeed} كم/س`;
    $('results-drift').textContent = results.driftScore.toLocaleString('en-US');
    $('results-record').classList.toggle('hidden', !newRecord);
  }

  // ------------------------------------------------------------------ garage UI
  function renderGarage() {
    const spec = CAR_CATALOG.find((c) => c.id === garageSelection.carId) || CAR_CATALOG[0];
    const color = spec.colors[garageSelection.colorIndex % spec.colors.length] || spec.colors[0];

    garageCards.innerHTML = CAR_CATALOG.map((c) => {
      const selected = c.id === garageSelection.carId;
      const paint = selected ? c.colors[garageSelection.colorIndex % c.colors.length] : c.colors[0];
      return `
        <button class="car-card ${selected ? 'selected' : ''}" data-car="${c.id}" type="button">
          <span class="car-card-icon">${carSvg(paint)}</span>
          <strong>${c.name}</strong>
          <small>${c.latin}</small>
          <span class="tag">${c.tag}</span>
        </button>`;
    }).join('');
    garageCards.querySelectorAll('.car-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.car;
        if (id === garageSelection.carId) return;
        garageSelection = { carId: id, colorIndex: 0 };
        game.applyGarageSelection(garageSelection.carId, garageSelection.colorIndex);
        renderGarage();
        audio.click();
      });
    });

    garageSwatches.innerHTML = spec.colors.map((hex, i) => {
      const selected = i === garageSelection.colorIndex % spec.colors.length;
      return `<button class="swatch ${selected ? 'selected' : ''}" type="button" data-color="${i}" style="background:${hex}" aria-label="لون ${i + 1}"></button>`;
    }).join('');
    garageSwatches.querySelectorAll('.swatch').forEach((btn) => {
      btn.addEventListener('click', () => {
        garageSelection.colorIndex = Number(btn.dataset.color);
        game.applyGarageSelection(garageSelection.carId, garageSelection.colorIndex);
        renderGarage();
        audio.click();
      });
    });

    garageName.textContent = spec.name;
    garageTag.textContent = spec.tag;
    garageLatin.textContent = spec.latin;
    garageDesc.textContent = spec.desc;

    const statDefs = [
      ['السرعة القصوى', spec.stats.speed],
      ['التسارع', spec.stats.accel],
      ['التحكم', spec.stats.handling],
      ['الطرق الوعرة', spec.stats.offroad],
    ];
    garageStats.innerHTML = statDefs
      .map(
        ([label, value]) => `
        <div class="stat-row">
          <div class="stat-head"><span>${label}</span><strong>${value}</strong></div>
          <div class="stat-bar"><div class="stat-fill" style="width:${value}%"></div></div>
        </div>`
      )
      .join('');
    // Keep the swatch preview in sync with the 3D showcase.
    garageCards.dataset.color = color;
  }

  function openGarage() {
    garageOriginal = { carId: save.carId, colorIndex: save.colorIndex };
    garageSelection = { carId: save.carId, colorIndex: save.colorIndex };
    game.state = 'garage';
    renderGarage();
    menu.classList.add('hidden');
    garage.classList.remove('hidden');
    audio.click();
  }

  function closeGarage(confirm) {
    if (confirm) {
      save.carId = garageSelection.carId;
      save.colorIndex = garageSelection.colorIndex;
      persist();
    } else {
      save.carId = garageOriginal.carId;
      save.colorIndex = garageOriginal.colorIndex;
      game.applyGarageSelection(save.carId, save.colorIndex);
    }
    garage.classList.add('hidden');
    menu.classList.remove('hidden');
    game.state = 'menu';
    updateMenuUI();
    audio.click();
  }

  // ------------------------------------------------------------------ flow
  function startGame(mode) {
    paused = false;
    pauseEl.classList.add('hidden');
    resultsEl.classList.add('hidden');
    garage.classList.add('hidden');
    ensureAudio();
    game.startMode(mode);
    game.resize();
    audio.click();
  }

  function togglePause(force) {
    if (!game || !['racing', 'countdown', 'finished'].includes(game.state)) return;
    if (!resultsEl.classList.contains('hidden')) return;
    paused = force !== undefined ? force : !paused;
    game.setPaused(paused);
    pauseEl.classList.toggle('hidden', !paused);
    pauseSoundLabel.textContent = save.muted ? 'مكتوم' : 'مفعّل';
    audio.click();
  }

  function exitToMenu() {
    paused = false;
    game.setPaused(false);
    pauseEl.classList.add('hidden');
    resultsEl.classList.add('hidden');
    game.returnToMenu();
    updateMenuUI();
    audio.click();
  }

  function restartMode() {
    paused = false;
    game.setPaused(false);
    pauseEl.classList.add('hidden');
    resultsEl.classList.add('hidden');
    ensureAudio();
    game.startMode(game.mode);
    game.resize();
    audio.click();
  }

  function toggleMute() {
    save.muted = !save.muted;
    audio.init();
    audio.setMuted(!!save.muted);
    audio.startMusic();
    persist();
    updateMenuUI();
    audio.click();
  }

  // ------------------------------------------------------------------ listeners
  $('btn-race').addEventListener('click', () => startGame('circuit'));
  $('btn-time').addEventListener('click', () => startGame('timeattack'));
  $('btn-free').addEventListener('click', () => startGame('free'));
  $('btn-garage').addEventListener('click', openGarage);
  $('garage-close').addEventListener('click', () => closeGarage(false));
  $('garage-confirm').addEventListener('click', () => closeGarage(true));
  $('pause-btn').addEventListener('click', () => togglePause());
  $('reset-btn').addEventListener('click', () => game.resetCar());
  $('pause-resume').addEventListener('click', () => togglePause(false));
  $('pause-restart').addEventListener('click', restartMode);
  $('pause-menu').addEventListener('click', exitToMenu);
  $('pause-sound').addEventListener('click', toggleMute);
  $('results-again').addEventListener('click', restartMode);
  $('results-menu').addEventListener('click', exitToMenu);
  soundBtn.addEventListener('click', toggleMute);

  window.addEventListener('pointerdown', ensureAudio, { once: true });
  window.addEventListener('keydown', ensureAudio, { once: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && game && ['racing', 'countdown'].includes(game.state) && !paused) {
      togglePause(true);
    }
  });

  // Prevent iOS pinch / double-tap zoom gestures.
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('dblclick', (e) => e.preventDefault());

  // ------------------------------------------------------------------ resize
  function onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 900 ? 1.75 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    game.resize();
    const scale = renderer.domElement.height * 0.5;
    smoke.setScale(scale);
    sparks.setScale(scale);
  }
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', () => setTimeout(onResize, 250));

  // ------------------------------------------------------------------ boot
  updateMenuUI();
  onResize();
  game.enterMenuCamera(true);

  let last = performance.now();
  let firstFrame = true;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const time = now / 1000;
    if (!paused) game.update(dt, time);
    renderer.render(scene, camera);
    if (firstFrame) {
      firstFrame = false;
      loading.classList.add('done');
      setTimeout(() => loading.remove(), 700);
    }
  }
  requestAnimationFrame(frame);

  // Debug / test hook (harmless in production, useful for automated checks).
  window.__HORIZON__ = { game, save, audio, renderer, scene, camera, track, world };
}

boot().catch((err) => {
  console.error(err);
  const loading = document.getElementById('loading');
  if (loading) {
    loading.innerHTML = `<div class="loading-inner"><div class="loading-logo"><span class="brand-mark big">HR</span><div><strong>HORIZON RUSH</strong><small>أفق السرعة</small></div></div><p>تعذّر تشغيل اللعبة. حدّث المتصفح أو فعّل WebGL ثم أعد المحاولة.</p></div>`;
  }
});
