# Architecture — Army of Zombies (`ver 0.14`)

This project is a zero-dependency client-side HTML5 Canvas game loaded via classic `<script>` tags in `index.html`. Modules communicate through well-defined `window.*` globals in strict load order.

---

## 1. Script Load Order & Module Responsibilities

Loaded in `index.html`:
1. **`levels.js`** — Static game data & campaign definitions:
   - `window.GAME_WEAPONS`: Weapon specs (`crucifix`, `holywater`, `sword`, `daggers`) with damage, cooldown, speed, and `maxOnScreen`.
   - `window.GAME_LEVELS`: 6 stage definitions (palettes, sky/celestial configs, platforms, pits, chests, enemy archetypes, boss configs, `bossArenaX`, `checkpointX`, `stageLength`).
   - `window.GAME_CUTSCENES`: Pre-stage and post-stage multi-panel comic cutscene scripts per level.
   - `window.TRAINING_LEVEL`: Guided cloister stage with 10 atomic step-by-step control/story prompts (`trainingSteps`).
2. **`audio.js`** — `window.GameAudio`:
   - Procedural Web Audio API synthesizer (`AudioContext`, `masterGain`, `musicGain`, `sfxGain`, pre-built white-noise buffer).
   - Multi-section pipe organ & percussion sequencer (`title`, `kirk`/`stage1`–`stage6`, `boss`) with automatic browser autoplay-unlock listeners.
   - `sfx` namespace with 18+ multi-layered synthesized sound effects.
3. **`pixel_sprites.js`** — `window.PixelSprites`:
   - Offscreen pixel-art sprite banks (`BANKS`) for Father Johnathan Blackwood, enemies (`grave_zombie`, `crypt_skeleton`, `night_crow`, `fallen_priest`, `risen_knight`, `crypt_bat`, `village_woman`, etc.), bosses, and relic weapons.
   - `drawAnimatedEnemy()` for frame-animated enemy rendering.
4. **`pixel_backgrounds.js`** — `window.PixelBackgrounds`:
   - Procedural multi-layer parallax environment renderer (`drawStage1Background`, `drawStage1Foreground`, etc.) cached/rendered per camera position.
5. **`sprites.js`** — `window.SpriteRenderer`:
   - High-level canvas drawing facade (`GROUND_Y = 392`).
   - Orchestrates sky/celestial, far/mid/near parallax layers, platforms/pits, weather, chests, player, projectiles, enemies, bosses, and the boxless `drawArcadeHUD`.
6. **`game.js`** — `ArcadeGame` & DOM UI Wiring:
   - Core `requestAnimationFrame` loop (`dt` clamped to `0.035s`), internal logical resolution `800×450` scaled by `renderScale = Math.max(3, Math.ceil(devicePixelRatio || 2))`.
   - Physics, collision, enemy/boss AI, gamepad polling, comic cutscene renderer, pilgrimage world map renderer, and fullscreen/overlay DOM bindings.

---

## 2. Screen State Machine (`ArcadeGame.screenMode`)

```
title ──► options / credits ──► title
  │
  ▼ (START GAME)
playing (Training Cloister)
  │
  ▼ (reach North Gate)
cutscene ('pre') ──► map ('start') ──► playing (Stage I..VI)
                                            │
                                    (boss defeated)
                                            ▼
                                    cutscene ('post') ──► map ('end') ──► next stage / victory
```

- **Overlays (`index.html` / `styles.css`)**: `#screen-title`, `#screen-options`, `#screen-credits` sit inside `.cabinet-stage` above `#game-canvas` and are toggled via `onScreenChange(mode)`.
- **Canvas-rendered modes**: `cutscene`, `map`, `playing` (including pause overlay, stage banner, and `stageCleared` / `gameOver` modals).
- **Fullscreen**: `toggleFullscreen()` in `game.js` requests fullscreen on `.cabinet-stage` (with vendor-prefixed fallbacks and a `.pseudo-fullscreen` CSS fallback if the browser/iframe blocks the Fullscreen API).

---

## 3. Core Gameplay Systems (`game.js`)

- **Player State (`makeFreshPlayer`)**:
  - Vestment tiers: `'golden'` (3-hit, 1.5× damage, faster fire) → `'iron'` (2-hit) → `'drawers'` (1-hit).
  - Movement: Horizontal run (`235 px/s`), gravity (`1280 px/s²`), variable-height jump + double jump, one-way platform drop (`S`/`↓` + `Space`), dodge roll with invulnerability frames.
  - Respawn & Game Over: Losing a life respawns at `checkpointX` (if reached) or `90`, preserving the current weapon. Reaching `0` lives triggers `dyingFinal` → `gameOver = true` with retry support.
- **Combat & Projectiles**:
  - `firePlayerWeapon()` enforces `maxOnScreen` and weapon cooldowns; `sword` acts as a melee arc anchored to the player that also destroys enemy projectiles.
  - `triggerRosarySmite()` clears enemy projectiles and damages visible enemies + active boss when `smiteCharge >= 1`.
- **Input Systems (`bindInputs`, `pollGamepad`, `#touch-controls`)**:
  - **Keyboard:** Standard WASD/Arrows + `Space`/`J`/`K`/`Q`/`E` + `Esc`/`F`.
  - **Gamepad (PS4/PS5 DualShock & DualSense):** Polled every frame across menus, cutscenes, map, pause, and gameplay; supports analog triggers (L2/R2), 360° right-stick aiming, non-standard hat-switch D-pad fallback, and Options-button pause.
  - **Mobile Multi-Touch:** Auto-enabled on touch devices during gameplay/cutscenes with `Touch.identifier` tracking for a virtual analog thumbstick and action buttons (`ATK`, `JUMP`, `DODGE`, `RELIC`, `SMITE`, `PAUSE`, `SKIP`), plus canvas tap-to-continue on prompts.
- **Cutscene & Map Rendering (`renderCutscene`, `renderWorldMap`)**:
  - Cutscenes vary panel framing (`wide`, `hero_closeup`, `boss_closeup`, `defeat_closeup`) based on speaker and defeat state.
  - World Map condenses stage lore lines cleanly to fit the cartography footer.
- **HUD (`sprites.js:drawArcadeHUD`)**:
  - Top-left: active weapon icon, 3 vestment shield pips, remaining lives (`×N`), and Rosary Smite charge bar.
  - Top-center: stage title & progress bar to `bossArenaX`.
  - Top-right: 6-digit score & stage countdown timer.
  - Bottom-right: boss health bar when `bossActive` is true.
