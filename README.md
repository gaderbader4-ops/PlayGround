# Afterglow · Tidelight Reach

A quiet, complete stacking game above the clouds. The lantern city has gone dark: stack 24 drifting floors, steady the swaying spire, and relight the Lantern Crown with Mote at your side.

## Play

No build step or external assets are needed — fonts and sound are generated or bundled locally.

```bash
python3 -m http.server 3002
# open http://localhost:3002
```

## Controls

- **Hold** on the sky, the tether button, or `Space` — pull the drifting floor toward the mooring ring and slow it.
- **Release** — set the floor.
- `P` / `Esc` — pause or resume. `M` — sound on/off.

## New level & challenge

- **Tidelight Reach** — 24 floors across three sectors, each with its own palette and growing sway:
  **Driftglass Shallows** (1–8), **Aurora Narrows** (9–16), **The Lantern Crown** (17–24).
- Three sparks per run; a dropped floor costs one. Perfect centre drops keep full width and build a combo; four in a row trigger **Harmony ×2**. Wide floors can win back a little width.
- Every sixth floor a **Tide Surge** reverses and quickens the drift for 2.2 seconds.

## New mechanic: Resonance Tether

Hold to slow the floor to a crawl while pulling it toward the mooring ring. Charge builds over 1.55 seconds; past 74% the line strains, and holding to 100% **snaps the line** (no spark lost, but the tether locks out for 1.35 seconds and the floor surges ahead). Release to set the floor; the tether then recharges for 0.95 seconds.

## Files & finish notes

- `index.html`, `styles.css` — responsive shell, HUD, modals, touch-safe mobile/landscape layouts.
- `js/core.js` — constants, sector palettes, layout, persistence and game state.
- `js/audio.js` — procedural Web Audio ambience and effects (no audio files).
- `js/render-bg.js`, `js/render-tower.js` — canvas sky, aurora, clouds, tower, Mote, tether and beacon rendering.
- `game.js` — game loop, tether physics, scoring, input, HUD sync and screen flow.

**Assumptions:** desktop, tablet and phone browsers with Canvas 2D and `requestAnimationFrame`; progress is stored locally under `afterglow-tidelight-v1`. Audio starts on the first user gesture, as browsers require. Layout reserves the bottom quarter of the viewport so the spire stays above the HUD, including short landscape phones. Screenshots for visual checks are saved in `screenshots/` as JPEGs (≤1280px wide, git-ignored).

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Created using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/gaderbader4-ops/PlayGround)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/gaderbader4-ops/PlayGround)

- 🎮 [Open the project](https://go.ondev.store/gaderbader4-ops/PlayGround).
- ✨ [Remix this project](https://go.ondev.store/gaderbader4-ops/PlayGround?remix=1).
- 💻 [Explore the source](https://github.com/gaderbader4-ops/PlayGround).
- 🛠️ [Check build runs](https://github.com/gaderbader4-ops/PlayGround/actions).
- 🐛 [Report an issue](https://github.com/gaderbader4-ops/PlayGround/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/gaderbader4-ops).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
<!-- omgithub:readme:end -->
