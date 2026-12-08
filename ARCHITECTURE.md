# Architecture — Army of Zombies (`ver 0.73`)

This project is a zero-dependency client-side HTML5 Canvas game loaded via classic `<script>` tags in `index.html`. Modules communicate through well-defined `window.*` globals in strict load order.

---

## 1. Script Load Order & Module Responsibilities

Loaded in `index.html`:
1. **`levels.js`** — Static game data & campaign definitions:
   - `window.GAME_WEAPONS`: Weapon specs (`fist`, `crucifix`, `goldcross`, `holywater`, `sword`, `daggers`) with damage, cooldown, speed, and `maxOnScreen`.
   - `window.GAME_LEVELS`: 7 stage definitions (6 main stages + secret Stage VII Abyssal Vault) with platforms, pits, bridges, chests, enemy archetypes, boss configs, `bossArenaX`, `checkpointX`, and `stageLength`.
   - `window.GAME_PROLOGUE` & `window.GAME_CUTSCENES`: Throne-room prologue and per-stage `pre`, `boss`, and `post` dialogue scripts.
   - `window.TRAINING_LEVEL`: Guided cloister stage with step-by-step control prompts (`trainingSteps`).
2. **`audio.js`** — `window.GameAudio`:
   - Procedural Web Audio API synthesizer (`AudioContext`, `masterGain`, `musicGain`, `sfxGain`, pre-built white-noise buffer).
   - Multi-section pipe organ & percussion sequencer (`prologue_heroic`, `prologue_dark`, `title`, `kirk`/`stage1`–`stage7`, `boss`) with automatic browser autoplay-unlock listeners.
   - `sfx` namespace with 30+ multi-layered synthesized sound effects.
3. **`pixel_sprites.js`** — `window.PixelSprites`:
   - Offscreen pixel-art sprite banks (`BANKS`) for Father Johnathan Blackwood, Sister Agnes, enemies (lazy-baked per stage via `preloadStage()`), bosses, and relic weapons.
   - `drawAnimatedJohnathan()`, `drawAnimatedEnemy()`, `drawAnimatedSubBoss()`, and `drawAnimatedBoss()` for frame-animated rendering.
4. **`pixel_backgrounds.js`** — `window.PixelBackgrounds`:
   - Procedural multi-layer parallax environment renderer (`drawStageBackground`, `drawStageForeground`) cached/rendered per camera position.
5. **`sprites.js`** — `window.SpriteRenderer`:
   - High-level canvas drawing facade (`GROUND_Y = 366`).
   - Orchestrates sky/celestial, far/mid/near parallax layers, platforms/pits/bridges, weather, chests, checkpoints, North Gate, player, projectiles, enemies, sub-bosses, bosses, boss hazards, and `drawArcadeHUD`.
6. **`game.js`** — `ArcadeGame` & DOM UI Wiring:
   - Core `requestAnimationFrame` loop (`dt` clamped to `0.035s`), internal logical resolution `800×450` scaled via `resolveRenderScale()` (1×–3× based on Graphics Fidelity option and device).
   - Physics, collision, enemy/boss AI, gamepad polling, comic speech-bubble cutscene renderer, pilgrimage world map renderer, and overlay/PWA service worker bindings.

---

## 2. Screen State Machine (`ArcadeGame.screenMode`)

```
title ──► options / credits / donate ──► title
  │
  ▼ (START GAME)
cutscene ('prologue') ──► playing (Training Cloister)
                            │
                            ▼ (reach North Gate or Skip)
                          map ('start') ──► playing (Stage I..VII)
                                              │
                                      (boss defeated)
                                              ▼
                                      cutscene ('post') ──► map ('end') ──► next stage / victory
```

- **Overlays (`index.html` / `styles.css`)**: `#screen-title`, `#screen-options`, `#screen-credits`, `#screen-donate`, `#screen-victory` sit inside `.cabinet-stage` above `#game-canvas` and are toggled via `onScreenChange(mode)`.
- **Canvas-rendered modes**: `cutscene`, `map`, `playing` (including stage intro walk-in, boss dialogue, pause overlay, stage banner, and `gameOver` screen).
- **Fullscreen**: `toggleFullscreen()` in `game.js` requests fullscreen on `.cabinet-stage` (with vendor-prefixed fallbacks and a `.pseudo-fullscreen` CSS fallback if the browser/iframe blocks the Fullscreen API).

---

## 3. Core Gameplay Systems (`game.js`)

- **Player State (`makeFreshPlayer`)**:
  - Vestment tiers: `'golden'` (3-hit, 1.5× damage, faster fire) → `'iron'` (2-hit) → `'drawers'` (1-hit).
  - Movement: Horizontal run (`235 px/s`), gravity (`1280 px/s²`), variable-height jump + double jump, crouch (`S`/`↓`), one-way platform drop (`S`/`↓` + `Space`).
  - Respawn & Game Over: Losing a life respawns at `checkpointX` (if reached) or `90`. Reaching `0` lives triggers `dyingFinal` → `gameOver = true` with retry support.
- **Combat & Projectiles**:
  - `firePlayerWeapon()` enforces `maxOnScreen` and weapon cooldowns; `sword` and `fist` act as melee attacks anchored to the player, with `sword` also destroying enemy projectiles.
  - `triggerRosarySmite()` clears enemy projectiles and damages visible enemies + active boss when `smiteCharge >= 1`.
- **Input Systems (`bindInputs`, `pollGamepad`, `#touch-controls`)**:
  - **Keyboard:** Standard WASD/Arrows + `Space`/`J`/`Z`/`Q`/`L`/`E` + `Esc` (`F`/`T` while paused).
  - **Gamepad (PS4/PS5 DualShock & DualSense):** Polled every frame across menus, cutscenes, map, pause, and gameplay; supports analog triggers (R2), 360° right-stick aiming, non-standard hat-switch D-pad fallback, and Options-button pause.
  - **Mobile Multi-Touch:** Auto-enabled on touch devices during gameplay/cutscenes with `Touch.identifier` tracking for a virtual 8-way D-pad and action buttons (`ATK`, `JUMP`, `RELIC`, `SMITE`, `PAUSE`, `SKIP`), plus canvas tap-to-continue on prompts.
- **Cutscene & Map Rendering (`renderCutscene`, `renderWorldMap`)**:
  - Live stage-world and throne-room scenes rendered with comic speech/thought bubbles (`drawComicSpeechBubble`) and typewriter reveal.
  - World Map displays Northern England & Scotland pixel cartography with node seals, route beads, and the focused stage's story summary.
- **HUD (`sprites.js:drawArcadeHUD`)**:
  - Top-left: up to 2 equipped weapon slots (`[Q]`), Spirit Smite charge slot (`[E]`), and remaining lives (`♥ ×N`).
  - Top-center: stage title & progress bar to `bossArenaX`.
  - Top-right: 6-digit score & stage countdown timer.
  - Bottom-right: boss health bar when `bossActive` is true.
