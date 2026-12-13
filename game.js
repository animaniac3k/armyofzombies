// ============================================================================
// ARMY OF ZOMBIES: CHRONICLES OF FATHER JOHNATHAN BLACKWOOD
// Live 6-Level Mockup Showcase + Playable 6-Level Parallax Action-Platformer
// ============================================================================

(() => {
  const W = 800;
  const H = 450;
  const GROUND_Y = window.SpriteRenderer.GROUND_Y;

  const GLOW_CACHE = {};
  function getCachedGlowSprite(key, size, stops) {
    if (GLOW_CACHE[key]) return GLOW_CACHE[key];
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const gctx = c.getContext('2d');
    const r = size / 2;
    const g = gctx.createRadialGradient(r, r, Math.max(0.5, r * 0.05), r, r, r);
    for (const [offset, col] of stops) g.addColorStop(offset, col);
    gctx.fillStyle = g;
    gctx.fillRect(0, 0, size, size);
    GLOW_CACHE[key] = c;
    return c;
  }

  /** Return the open chasm rect { x, w } beneath x, accounting for intact/broken bridges, or false if solid. */
  function isOverOpenChasm(lvl, x, pad = 0) {
    if (!lvl || !lvl.pits) return false;
    const hitPit = lvl.pits.find((pit) => x > pit.x + pad && x < pit.x + pit.w - pad);
    if (!hitPit) return false;
    const bridges = lvl.bridges || [];
    const br = bridges.find((b) => x >= b.x - 4 && x <= b.x + b.w + 4);
    if (!br) return hitPit;
    if (br.brokenGap) {
      const gx = br.x + br.brokenGap.offset;
      if (x > gx + pad && x < gx + br.brokenGap.w - pad) {
        return { x: gx, w: br.brokenGap.w };
      }
    }
    return false;
  }

  // --------------------------------------------------------------------------
  // Donation Configuration ("Light a Candle for the Dead")
  // Replace YOUR_HANDLE with your Ko-fi handle (or per-tier Stripe Payment Links)
  // --------------------------------------------------------------------------
  const DONATION_CONFIG = {
    tiers: [
      { id: 'candle', icon: '🕯️', name: 'LIGHT A CANDLE', price: '$3', desc: 'Leave a warm flame on the parish altar.', url: 'https://ko-fi.com/animaniac3k' }
    ],
    custom: {
      id: 'custom',
      icon: '✨',
      name: 'PAY WHAT YOU WANT',
      price: 'ANY AMOUNT',
      badge: 'CHOOSE YOUR GIFT',
      desc: 'Name your own blessing to support new chapters.',
      url: 'https://ko-fi.com/animaniac3k'
    }
  };

  // --------------------------------------------------------------------------
  // Audio Engine Facade (Powered by window.GameAudio)
  // --------------------------------------------------------------------------
  const SFX = window.GameAudio
    ? window.GameAudio.sfx
    : {
        jump: () => {},
        doubleJump: () => {},
        hit: () => {},
        kill: () => {},
        armorBreak: () => {},
        chest: () => {},
        chestTrap: () => {},
        soulCollect: () => {},
        smiteReady: () => {},
        smite: () => {},
        bossSlam: () => {},
        bossDefeat: () => {},
        bellToll: () => {},
        deathMelody: () => {},
        footstep: () => {},
        throwCrucifix: () => {},
        throwHolyWater: () => {},
        holyWaterShatter: () => {},
        throwSword: () => {},
        throwDaggers: () => {},
        zombieGroan: () => {},
        skeletonRattle: () => {},
        crowCaw: () => {},
        batScreech: () => {},
        harpyShriek: () => {},
        gargoyleStone: () => {},
        wispWhisper: () => {},
        houndSnarl: () => {},
        apothecaryThrow: () => {},
        cultCast: () => {},
        musketShot: () => {},
        golemSmash: () => {},
        enemySwordSlash: () => {}
      };

  // --------------------------------------------------------------------------
  // Playable 6-Level Arcade Engine
  // --------------------------------------------------------------------------
  class ArcadeGame {
    constructor(canvas, uiCallbacks) {
      this.canvas = canvas;
      this.options = {
        hero: 'johnathan',
        armor: 'iron',
        weapon: 'fist',
        cutscenes: true,
        quality: 'auto',
        musicStyle: 'hybrid'
      };
      this.renderScale = this.resolveRenderScale(this.options.quality);
      this.canvas.width = W * this.renderScale;
      this.canvas.height = H * this.renderScale;
      this.ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
      this.ui = uiCallbacks;

      this.running = false;
      this.paused = false;
      this.screenMode = 'title'; // 'title' | 'options' | 'credits' | 'cutscene' | 'map' | 'playing'
      this.cutscene = null;
      this.worldMap = null;
      this.completedLevels = new Set();
      this.titleMenuIndex = 0;
      this.titleSecretBuf = '';
      this.godSecretBuf = '';
      this.debugUnlocked = false;
      this.debugGodMode = false;
      this.postCutsceneTimer = 0;
      this.keys = {};
      this.levelIndex = 0;
      this.inTraining = false;
      this.trainingStepIdx = 0;
      this.trainingPhase = 'active'; // 'active' | 'waiting_trigger' | 'done'
      this.trainingPaused = false;
      this.trainingComplete = false;
      this.trainingFadeIn = 0;
      this.score = 0;
      this.lives = 3;
      this.unlockedWeapons = [];
      this.particles = [];
      this.floatingTexts = [];
      this.projectiles = [];
      this.enemies = [];
      this.chests = [];
      this.pickups = [];
      this.groundHazards = [];
      this.subBoss = null;
      this.subBossActive = false;
      this.subBossDefeated = false;
      this.boss = null;
      this.bossActive = false;
      this.bossDialogue = null;
      this.stageIntro = null;
      this.bossIntroSeen = false;
      this.stageCleared = false;
      this.gameOver = false;
      this.dyingTimer = 0;
      this.dyingFinal = false;
      this.bannerTimer = 0;
      this.bannerTitle = '';
      this.screenShakeTimer = 0;
      this.trapFlashTimer = 0;
      this.timeLeft = 390;
      this.elapsed = 0;
      this.lastTs = 0;

      this.prevPadButtons = {};
      this.prevPadMenuDir = 0;
      this.latestPad = { left: false, right: false, up: false, down: false, fire: false, aimAngle: null };
      this.inputMode = 'keyboard'; // 'keyboard' | 'gamepad' | 'touch'
      window.addEventListener('gamepadconnected', () => {
        this.inputMode = 'gamepad';
      });
      this.touchInput = { left: false, right: false, up: false, down: false, fire: false, aimAngle: null };
      this.player = this.makeFreshPlayer('iron');
      this.bindInputs();
    }

    resolveRenderScale(quality = 'auto') {
      const dpr = window.devicePixelRatio || 1;
      const vw = window.innerWidth || 800;
      const vh = window.innerHeight || 600;
      const isMobileLike = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '') || Math.min(vw, vh) < 768;
      if (quality === 'perf') return 1;
      if (quality === 'standard') return 2;
      if (quality === 'high') return Math.min(3, Math.max(2, Math.ceil(dpr)));
      if (isMobileLike) return 1;
      return Math.min(3, Math.max(2, Math.ceil(dpr)));
    }

    setGraphicsQuality(quality) {
      this.options.quality = quality;
      const nextScale = this.resolveRenderScale(quality);
      if (nextScale !== this.renderScale) {
        this.renderScale = nextScale;
        this.canvas.width = W * this.renderScale;
        this.canvas.height = H * this.renderScale;
        this._deathBeamGrad = null;
      }
    }

    makeFreshPlayer(armor = 'iron') {
      return {
        x: 90,
        y: GROUND_Y - 48,
        vx: 0,
        vy: 0,
        w: 24,
        h: 48,
        dir: 1,
        hero: this.options.hero || 'johnathan',
        armor, // 'golden' | 'iron' | 'drawers'
        weapon: 'fist',
        onGround: true,
        jumpsLeft: 2,
        doubleJumped: false,
        crouching: false,
        aim: 'right',
        aimAngle: 0,
        fireCooldown: 0,
        invulnTimer: 0,
        smiteCharge: 1.0,
        smiteTimer: 0,
        moving: false,
        jumpHeld: false,
        dropTimer: 0
      };
    }

    bindInputs() {
      const wakeTitleMusic = () => {
        if (
          (this.screenMode === 'title' || this.screenMode === 'options' || this.screenMode === 'credits') &&
          window.GameAudio
        ) {
          window.GameAudio.startMusic('title', 'title');
        }
      };
      window.addEventListener('pointerdown', wakeTitleMusic);
      window.addEventListener('keydown', (e) => {
        wakeTitleMusic();
        this.inputMode = 'keyboard';
        if (!this.running) return;
        const code = e.code;
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
          e.preventDefault();
        }
        if (!this.keys[code]) {
          this.keys[code] = true;
          this.onKeyDown(code);
        }
        if (e.key && e.key.length === 1 && this.debugUnlocked) {
          this.godSecretBuf = (this.godSecretBuf + e.key.toLowerCase()).slice(-8);
          if (this.screenMode !== 'map' && !this.paused) {
            if (this.godSecretBuf.endsWith('god')) {
              this.godSecretBuf = '';
              this.toggleDebugGodMode();
            } else if (this.godSecretBuf.endsWith('killall')) {
              this.godSecretBuf = '';
              this.debugKillOnScreen(true);
            } else if (this.godSecretBuf.endsWith('kill')) {
              this.godSecretBuf = '';
              this.debugKillOnScreen(false);
            }
          }
        }
        if (this.screenMode === 'title' && e.key && e.key.length === 1) {
          this.titleSecretBuf = (this.titleSecretBuf + e.key.toLowerCase()).slice(-10);
          if (!this.debugUnlocked && this.titleSecretBuf.endsWith('debug')) {
            this.debugUnlocked = true;
            SFX.chest();
            if (this.ui && this.ui.onDebugUnlocked) this.ui.onDebugUnlocked();
          }
        }
      });

      window.addEventListener('keyup', (e) => {
        this.keys[e.code] = false;
        if (e.code === 'Space') {
          this.player.jumpHeld = false;
          if (this.player.vy < -180) {
            this.player.vy *= 0.7; // Variable jump height cut
          }
        }
      });

      const clearInputs = () => {
        this.keys = {};
        this.touchInput.left = false;
        this.touchInput.right = false;
        this.touchInput.up = false;
        this.touchInput.down = false;
        this.touchInput.fire = false;
        this.touchInput.aimAngle = null;
        if (this.player) this.player.jumpHeld = false;
      };
      window.addEventListener('blur', clearInputs);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) clearInputs();
      });

      this.canvas.addEventListener('click', (e) => {
        if (this.screenMode === 'cutscene') {
          this.advanceCutscene();
        } else if (this.screenMode === 'map') {
          if (this.worldMap && this.worldMap.mode === 'debug') {
            const rect = this.canvas.getBoundingClientRect();
            const scale = Math.min(rect.width / W, rect.height / H);
            const drawW = W * scale;
            const drawH = H * scale;
            const offX = rect.left + (rect.width - drawW) / 2;
            const offY = rect.top + (rect.height - drawH) / 2;
            const cx = (e.clientX - offX) / scale;
            const cy = (e.clientY - offY) / scale;
            if (cx >= W - 168 && cx <= W - 22 && cy >= 36 && cy <= 60) {
              this.toggleDebugGodMode();
              return;
            }
            const mapNodes = this.getWorldMapNodes();
            const hitIdx = mapNodes.findIndex((nd) => Math.hypot(cx - nd.x, cy - nd.y) < 34);
            if (hitIdx >= 0) {
              this.worldMap.levelIndex = hitIdx;
              this.advanceWorldMap();
            }
            return;
          }
          this.advanceWorldMap();
        } else if (this.screenMode === 'playing') {
          if (this.waitingForStart) {
            this.waitingForStart = false;
            this.bannerTimer = 0;
          } else if (this.paused) {
            this.setPaused(false);
          } else if (this.stageIntro) {
            this.advanceStageIntro();
          } else if (this.bossDialogue) {
            this.advanceBossDialogue();
          } else if (this.gameOver || this.stageCleared) {
            this.onKeyDown('Enter');
          }
        }
      });
    }

    adaptSpeaker(speaker) {
      if (!speaker || this.options.hero !== 'agnes') return speaker;
      if (speaker === 'FATHER JOHNATHAN') return 'SISTER AGNES';
      if (speaker === 'Father Johnathan') return 'Sister Agnes';
      return speaker;
    }

    adaptHeroText(txt) {
      if (!txt || this.options.hero !== 'agnes') return txt;
      return txt
        .replace(/Father Johnathan Blackwood/g, 'Sister Agnes')
        .replace(/Father Johnathan/g, 'Sister Agnes')
        .replace(/\bJohnathan\b/g, 'Agnes')
        .replace(/\bMy son\b/g, 'My daughter')
        .replace(/\bpriest\b/g, 'sister')
        .replace(/\bboy\b/g, 'girl');
    }

    isModifierKey(code) {
      return (
        code.startsWith('Shift') ||
        code.startsWith('Control') ||
        code.startsWith('Alt') ||
        code.startsWith('Meta') ||
        code === 'CapsLock' ||
        code === 'NumLock' ||
        code === 'ScrollLock'
      );
    }

    onKeyDown(code) {
      if (this.screenMode === 'title') {
        const count = (this.ui && this.ui.getTitleMenuCount ? this.ui.getTitleMenuCount() : 4) || 4;
        if (code === 'ArrowUp' || code === 'KeyW' || code === 'ArrowLeft' || code === 'KeyA') {
          this.titleMenuIndex = (this.titleMenuIndex + count - 1) % count;
          if (this.ui && this.ui.syncTitleMenu) this.ui.syncTitleMenu(this.titleMenuIndex);
          SFX.hit();
        } else if (code === 'ArrowDown' || code === 'KeyS' || code === 'ArrowRight' || code === 'KeyD') {
          this.titleMenuIndex = (this.titleMenuIndex + 1) % count;
          if (this.ui && this.ui.syncTitleMenu) this.ui.syncTitleMenu(this.titleMenuIndex);
          SFX.hit();
        } else if (code === 'Enter' || code === 'Space') {
          if (this.ui && this.ui.activateTitleMenu) this.ui.activateTitleMenu(this.titleMenuIndex);
        }
        return;
      }

      if (this.screenMode === 'options' || this.screenMode === 'credits') {
        if (code === 'Escape') {
          this.showScreen('title');
        }
        return;
      }

      if (this.screenMode === 'donate') {
        if (code === 'Escape') {
          this.showScreen(this.donateReturnMode || 'title');
        }
        return;
      }

      if (this.screenMode === 'victory') {
        if (!this.isModifierKey(code)) {
          this.returnToTitle();
        }
        return;
      }

      if (this.screenMode === 'map') {
        if (this.worldMap && this.worldMap.mode === 'debug') {
          if (code === 'Escape') {
            this.worldMap = null;
            this.showScreen('title');
          } else if (code === 'ArrowLeft' || code === 'KeyA') {
            const cnt = this.getWorldMapNodes().length;
            this.worldMap.levelIndex = (this.worldMap.levelIndex + cnt - 1) % cnt;
            SFX.hit();
          } else if (code === 'ArrowRight' || code === 'KeyD') {
            const cnt = this.getWorldMapNodes().length;
            this.worldMap.levelIndex = (this.worldMap.levelIndex + 1) % cnt;
            SFX.hit();
          } else if (/^Digit[1-7]$/.test(code)) {
            const idx = Number(code.slice(5)) - 1;
            if (idx < this.getWorldMapNodes().length) {
              this.worldMap.levelIndex = idx;
              this.advanceWorldMap();
            }
          } else if (code === 'KeyB') {
            this.advanceWorldMap(true);
          } else if (code === 'KeyM') {
            this.advanceWorldMap('midpoint');
          } else if (code === 'KeyG') {
            this.toggleDebugGodMode();
          } else if (code === 'Enter' || code === 'Space' || code === 'KeyJ' || code === 'KeyZ') {
            this.advanceWorldMap();
          }
          return;
        }
        if (!this.isModifierKey(code)) {
          this.advanceWorldMap();
        }
        return;
      }

      if (this.screenMode === 'cutscene') {
        if (code === 'Escape') {
          this.skipCutscene();
        } else if (!this.isModifierKey(code)) {
          this.advanceCutscene();
        }
        return;
      }

      if (this.screenMode !== 'playing') return;

      if (this.stageIntro) {
        if (code === 'Escape') {
          this.skipStageIntro();
        } else if (!this.isModifierKey(code)) {
          if (this.stageIntro.phase === 'walk_out' && (code === 'ArrowRight' || code === 'KeyD' || code === 'Space' || code === 'KeyJ' || code === 'KeyZ')) {
            this.stageIntro = null;
            this.player.moving = false;
          } else {
            this.advanceStageIntro();
            return;
          }
        } else {
          return;
        }
      }

      if (this.bossDialogue) {
        if (code === 'Escape') {
          this.skipBossDialogue();
        } else if (!this.isModifierKey(code)) {
          this.advanceBossDialogue();
        }
        return;
      }

      if (this.bossCutsceneDelay > 0 && code !== 'Escape') {
        return;
      }

      if (this.inTraining && code === 'Escape') {
        this.inTraining = false;
        SFX.chest();
        this.start(0, false, false, false, true);
        return;
      }

      if (code === 'Escape' && !this.gameOver && !this.stageCleared) {
        this.setPaused(!this.paused);
        return;
      }

      if (this.paused) {
        if (code === 'Enter' || code === 'Space') {
          this.setPaused(false);
        } else if (code === 'KeyT') {
          this.returnToTitle();
        } else if (code === 'KeyF') {
          if (this.ui && this.ui.toggleFullscreen) {
            this.ui.toggleFullscreen();
          }
        } else if (code === 'KeyG' && this.debugUnlocked) {
          this.toggleDebugGodMode();
        }
        return;
      }

      if (this.gameOver || this.stageCleared) {
        if (!this.isModifierKey(code)) {
          if (this.stageCleared) {
            this.returnToTitle();
          } else {
            this.score = 0;
            this.lives = 3;
            const retryArmor = this.options.armor || 'iron';
            const retryWep = this.getStartingWeapon(retryArmor);
            this.unlockedWeapons = retryWep !== 'fist' ? [retryWep] : [];
            this.beginStage(this.levelIndex, false, retryArmor);
            this.setWeapon(retryWep);
          }
        }
        return;
      }

      if (this.waitingForStart) {
        if (!this.isModifierKey(code)) {
          this.waitingForStart = false;
          this.bannerTimer = 0;
        }
        return;
      }

      if (this.inTraining && this.trainingPaused) {
        const lvl = this.getActiveLevel();
        const step = lvl.trainingSteps && lvl.trainingSteps[this.trainingStepIdx];
        if (step) {
          if ((step.id === 'jump' || step.id === 'doublejump') && code === 'Space') {
            this.advanceTrainingStep();
          } else if (step.id === 'shoot_holywater' && (code === 'KeyJ' || code === 'KeyZ')) {
            this.advanceTrainingStep();
            this.firePlayerWeapon();
            return;
          } else if (step.id === 'aim_up' && (code === 'KeyJ' || code === 'KeyZ')) {
            const tch = this.touchInput;
            const touchAimUp = tch && (tch.up || (tch.aimAngle !== null && Math.sin(tch.aimAngle) < -0.25));
            const upHeld = this.keys['ArrowUp'] || this.keys['KeyW'] || (this.latestPad && this.latestPad.up) || touchAimUp;
            if (upHeld) {
              this.player.aim = 'up';
              this.player.aimAngle = -Math.PI / 2;
              this.advanceTrainingStep();
              this.firePlayerWeapon();
            }
            return;
          } else if ((step.id === 'equip_holywater' || step.id === 'equip_crucifix') && (code === 'KeyQ' || code === 'KeyL')) {
            this.cycleWeapon();
            const target = step.id === 'equip_holywater' ? 'holywater' : 'crucifix';
            if (this.player.weapon === target) {
              this.advanceTrainingStep();
            }
            return;
          } else if (step.id === 'smite' && code === 'KeyE') {
            this.advanceTrainingStep(true);
            this.triggerRosarySmite();
            return;
          } else {
            return;
          }
        }
      }

      if (code === 'Space') {
        if (this.player.grabbedBy && this.player.grabbedBy.hp > 0) {
          this.player.grabbedBy.hp -= 0.5;
          SFX.hit();
          this.spawnBurst(this.player.x, GROUND_Y - 10, '#fde047', 5);
          if (this.player.grabbedBy.hp <= 0) {
            this.player.grabbedBy = null;
          }
          return;
        }
        const holdingDown = this.keys['ArrowDown'] || this.keys['KeyS'] || this.padDown;
        if (holdingDown && this.player.onGround && this.player.y + this.player.h < GROUND_Y - 2) {
          // Drop down through one-way platform
          this.player.dropTimer = 0.24;
          this.player.onGround = false;
          this.player.y += 4;
          this.player.vy = 110;
          return;
        }
        if (this.player.onGround) {
          this.player.vy = -515;
          this.player.onGround = false;
          this.player.jumpsLeft = 1;
          this.player.doubleJumped = false;
          this.player.jumpHeld = true;
          SFX.jump();
        } else if (this.player.jumpsLeft > 0) {
          this.player.vy = -465;
          this.player.jumpsLeft = 0;
          this.player.doubleJumped = true;
          this.player.jumpHeld = true;
          this.spawnBurst(this.player.x, this.player.y + 24, '#fde047', 12);
          SFX.doubleJump();
        }
      }

      if (code === 'KeyQ' || code === 'KeyL') {
        this.cycleWeapon();
      }

      if (code === 'KeyE') {
        this.triggerRosarySmite();
      }

      if (code === 'KeyK' && this.debugUnlocked) {
        const shiftHeld = Boolean(this.keys['ShiftLeft'] || this.keys['ShiftRight']);
        this.debugKillOnScreen(shiftHeld);
      }
    }

    cycleWeapon() {
      if (this.unlockedWeapons.length === 0) {
        this.player.weapon = 'fist';
        return;
      }
      if (this.unlockedWeapons.length === 1) {
        this.player.weapon = this.unlockedWeapons[0];
        return;
      }
      const idx = this.unlockedWeapons.indexOf(this.player.weapon);
      this.player.weapon = this.unlockedWeapons[(idx + 1) % this.unlockedWeapons.length];
    }

    setWeapon(weaponId) {
      if (!window.GAME_WEAPONS[weaponId]) return;
      if (weaponId === 'fist') {
        this.unlockedWeapons = [];
        this.player.weapon = 'fist';
        return;
      }
      if (!this.unlockedWeapons.includes(weaponId)) {
        if (this.unlockedWeapons.length < 2) {
          this.unlockedWeapons.push(weaponId);
        } else {
          this.unlockedWeapons[1] = weaponId;
        }
      }
      this.player.weapon = weaponId;
    }

    equipPickedWeapon(weaponId) {
      if (!window.GAME_WEAPONS[weaponId] || weaponId === 'fist') return;
      const p = this.player;
      if (this.unlockedWeapons.includes(weaponId)) {
        p.weapon = weaponId;
        return;
      }
      if (this.unlockedWeapons.length < 2) {
        this.unlockedWeapons.push(weaponId);
      } else {
        const dropKind = p.weapon !== 'fist' && this.unlockedWeapons.includes(p.weapon)
          ? p.weapon
          : this.unlockedWeapons[0];
        const dropIdx = this.unlockedWeapons.indexOf(dropKind);
        if (dropKind && dropKind !== 'fist') {
          this.pickups.push({
            x: Math.max(30, p.x - p.dir * 30),
            y: GROUND_Y - 22,
            kind: dropKind,
            life: 16,
            pickupDelay: 0.9
          });
        }
        if (dropIdx >= 0) {
          this.unlockedWeapons[dropIdx] = weaponId;
        } else {
          this.unlockedWeapons[0] = weaponId;
        }
      }
      p.weapon = weaponId;
    }

    setArmor(armorId) {
      if (['golden', 'iron', 'drawers'].includes(armorId)) {
        this.player.armor = armorId;
      }
    }

    triggerRosarySmite() {
      const p = this.player;
      if (p.smiteCharge < 1) return;
      p.smiteCharge = 0;
      p.smiteTimer = 0.90;
      p.invulnTimer = Math.max(p.invulnTimer, 0.5);
      SFX.smite();
      // Destroy enemy projectiles & damage enemies within half the screen total width (200px left & right)
      const smiteRange = W * 0.25;
      this.projectiles = this.projectiles.filter((pr) => pr.friendly || Math.abs(pr.x - p.x) > smiteRange);
      this.enemies.forEach((en) => {
        if (Math.abs(en.x - p.x) <= smiteRange) {
          en.hp -= 4;
        }
      });
      if (this.subBoss && this.subBossActive && Math.abs(this.subBoss.x - p.x) <= smiteRange + (this.subBoss.width || 60) * 0.4) {
        this.damageSubBoss(4);
      }
      if (this.boss && this.bossActive && Math.abs(this.boss.x - p.x) <= smiteRange + (this.boss.width || 80) * 0.4) {
        this.damageBoss(4);
      }
    }

    getActiveLevel() {
      return this.inTraining && window.TRAINING_LEVEL ? window.TRAINING_LEVEL : window.GAME_LEVELS[this.levelIndex];
    }

    populateStageEnemies(lvl, minSpawnX = 0) {
      const archetypes = lvl.enemies;
      if (this.inTraining && lvl.trainingSpawns) {
        lvl.trainingSpawns.forEach((sp, idx) => {
          if (sp.x < minSpawnX) return;
          const arch = archetypes[sp.archIdx % archetypes.length];
          const isAir = arch.behavior === 'swoop' || arch.behavior === 'homing_wisp';
          const spawnY = sp.y !== undefined ? sp.y : isAir ? 175 : GROUND_Y - arch.height;
          this.enemies.push({
            ...arch,
            x: sp.x,
            y: spawnY,
            baseY: spawnY,
            dir: -1,
            vx: 0,
            vy: 0,
            onGround: !isAir,
            canJumpGaps: false,
            fireTimer: 1.5,
            frame: (idx * 0.25) % 1
          });
        });
        return;
      }

      // Seeded organic encounter clusters + staggered 2-enemy opener + ~40% extra ground cannon fodder
      let seed = (lvl.id * 9173 + 1337) >>> 0;
      const nextRand = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
      };
      const earlyPool = archetypes.filter((a) => a.zone !== 'late');
      const latePool = archetypes.filter((a) => a.zone === 'late');
      const isAirArch = (a) =>
        a.behavior === 'swoop' || a.behavior === 'homing_wisp' || a.behavior === 'diagonal_ring' || a.behavior === 'hover_strafe';
      const isRangedArch = (a) =>
        ['throw_arc', 'lob_fire', 'cult_bolt', 'musket_shot', 'summon', 'hazard_lob', 'hover_strafe'].includes(a.behavior);
      const earlyBase = earlyPool.length ? earlyPool : archetypes;
      const fastGround = earlyBase.filter(
        (a) => !isAirArch(a) && !isRangedArch(a) && a.behavior !== 'golem_smash' && a.behavior !== 'ground_grab'
      );
      const allGroundMelee = earlyBase.filter((a) => !isAirArch(a) && !isRangedArch(a) && a.behavior !== 'ground_grab');
      const airArches = earlyBase.filter(isAirArch);
      const rangedArches = earlyBase.filter(isRangedArch);

      const frontWalker = fastGround[0] || allGroundMelee[0] || earlyBase[0];
      const secondWalker = fastGround[1] || fastGround[0] || allGroundMelee[0] || earlyBase[0];
      const openingFlyer = airArches[0] || earlyBase[earlyBase.length - 1];
      const backlineThreat = rangedArches[0] || allGroundMelee[1] || earlyBase[1 % earlyBase.length];

      // Basic melee cannon-fodder template (keeps ranged/elite pressure unchanged)
      const fodderPool = fastGround.filter((a) => a.behavior !== 'shield_march');
      const baseFodder =
        fodderPool.find((a) => a.behavior !== 'leap') ||
        fodderPool[0] || {
          type: 'grave_zombie',
          name: 'Catacomb Thrall',
          hp: 2,
          speed: 66,
          width: 30,
          height: 46,
          behavior: 'lurch',
          score: 100
        };
      const fodderArch = {
        ...baseFodder,
        hp: Math.min(2, baseFodder.hp || 2),
        speed: Math.min(74, baseFodder.speed || 68),
        behavior: baseFodder.behavior === 'leap' ? 'lurch' : baseFodder.behavior
      };

      // Opening screen shows front walker + crow swooping from right edge; second wave + fodder follow
      const spawnEntries = [
        { x: 435, arch: frontWalker },
        { x: 615, arch: fodderArch, isFodder: true },
        { x: 765, arch: openingFlyer, airY: 215 },
        { x: 890, arch: secondWalker },
        { x: 985, arch: backlineThreat }
      ];

      // Pacing beats across extended stages: Act 1 -> Sub-Boss Midpoint Arena -> Smooth Rebalanced Act 2 -> Quiet Pre-Boss Approach
      const midBreatherStart = Math.max(1300, (lvl.checkpointX || 3600) - 580);
      const midBreatherEnd = (lvl.checkpointX || 3600) + 140;
      const preBossApproachX = lvl.bossCheckpointX ? lvl.bossCheckpointX - 50 : lvl.bossArenaX - 420;
      const pickZoneEnemy = (x) => {
        if (!latePool.length || x < midBreatherStart - 320) {
          return earlyBase[Math.floor(nextRand() * earlyBase.length)];
        }
        let lateChance = 0.3;
        if (x >= midBreatherEnd + 750) lateChance = 0.72;
        else if (x >= midBreatherEnd) lateChance = 0.52;
        const pool = nextRand() < lateChance ? latePool : earlyBase;
        return pool[Math.floor(nextRand() * pool.length)];
      };

      // Organic clusters of 2-3 foes + 1 extra cannon-fodder shambler with midpoint sub-boss & pre-boss quiet stretch
      let cursorX = 1135;
      let lastType = null;
      while (cursorX < preBossApproachX) {
        if (cursorX >= midBreatherStart && cursorX < midBreatherEnd) {
          cursorX = midBreatherEnd;
          continue;
        }
        const packStartX = cursorX;
        const packSize = nextRand() < 0.35 ? 3 : 2;
        for (let k = 0; k < packSize && cursorX < preBossApproachX; k++) {
          let pick = pickZoneEnemy(cursorX);
          if (pick.type === lastType && archetypes.length > 1) {
            pick = pickZoneEnemy(cursorX + 40);
          }
          lastType = pick.type;
          spawnEntries.push({ x: Math.round(cursorX), arch: pick });
          cursorX += 70 + nextRand() * 44;
        }
        // Extra in-pack cannon fodder placed between cluster members
        const fodderX = Math.round(packStartX + 42 + nextRand() * 26);
        if (fodderX < preBossApproachX) {
          spawnEntries.push({ x: fodderX, arch: fodderArch, isFodder: true });
        }
        const gapBase = lvl.id === 1 ? 185 : lvl.id === 2 ? 172 : 160;
        const gap = gapBase + nextRand() * 80;
        // Occasional wandering fodder in wider breathing gaps
        if (nextRand() < 0.35 && cursorX + gap * 0.5 < preBossApproachX - 20) {
          spawnEntries.push({ x: Math.round(cursorX + gap * 0.5), arch: fodderArch, isFodder: true });
        }
        cursorX += gap;
      }

      spawnEntries.forEach((entry, idx) => {
        const arch = entry.arch;
        const isAir = isAirArch(arch);
        let spawnX = entry.x;
        if (!isAir) {
          const openGap = isOverOpenChasm(lvl, spawnX, arch.behavior === 'ground_grab' ? -22 : -14);
          if (openGap) spawnX = openGap.x + openGap.w + 24;
          if (spawnX >= preBossApproachX) return;
        }
        if (spawnX < minSpawnX) return;
        const airY =
          entry.airY !== undefined
            ? entry.airY
            : arch.behavior === 'diagonal_ring' || arch.behavior === 'hover_strafe'
              ? 135 + Math.round(nextRand() * 40)
              : 170 + Math.round(nextRand() * 68);
        const speedJitter = Math.round(arch.speed * (0.93 + nextRand() * 0.18));
        this.enemies.push({
          ...arch,
          speed: speedJitter,
          x: spawnX,
          y: isAir ? airY : GROUND_Y - arch.height,
          baseY: isAir ? airY : GROUND_Y - arch.height,
          dir: -1,
          vx: 0,
          vy: 0,
          onGround: !isAir,
          canJumpGaps:
            !entry.isFodder &&
            !isAir &&
            arch.behavior !== 'golem_smash' &&
            arch.behavior !== 'summon' &&
            arch.behavior !== 'ground_grab' &&
            arch.behavior !== 'hazard_lob' &&
            nextRand() < 0.68,
          fireTimer: 1.0 + nextRand() * 0.9,
          leapCooldown: 0.7 + nextRand() * 0.4,
          patrolTimer: 0,
          telegraphTimer: 0,
          pendingAction: null,
          shieldFlash: 0,
          grabState: arch.behavior === 'ground_grab' ? 'lurking' : undefined,
          grabTimer: 0,
          grabCooldown: 0,
          lungeTimer: 0,
          frame: (idx * 0.25) % 1
        });
      });
    }

    loadLevel(idx, jumpToBoss = false, keepArmor = 'iron') {
      this.levelIndex = idx;
      const lvl = this.getActiveLevel();
      if (window.PixelSprites && window.PixelSprites.preloadStage) {
        window.PixelSprites.preloadStage(lvl);
      }
      const prevWeapon = this.player ? this.player.weapon : 'crucifix';
      this.player = this.makeFreshPlayer(keepArmor);
      this.player.weapon = prevWeapon;
      this.cameraX = 0;
      this.timeLeft = 390;
      this.stageCleared = false;
      this.gameOver = false;
      this.dyingTimer = 0;
      this.dyingFinal = false;
      this.screenShakeTimer = 0;
      this.trapFlashTimer = 0;
      this.groundHazards = [];
      this.subBoss = null;
      this.subBossActive = false;
      this.subBossDefeated = Boolean(jumpToBoss);
      this.boss = null;
      this.bossActive = false;
      this.bossCutsceneDelay = 0;
      this.bossDialogue = null;
      this.stageIntro = null;
      this.bossIntroSeen = Boolean(jumpToBoss);
      this.furthestCheckpointX = jumpToBoss ? (lvl.bossCheckpointX || lvl.checkpointX || 90) : 90;
      this.furthestStageX = 0;
      this.projectiles = [];
      this.particles = [];
      this.floatingTexts = [];
      this.enemies = [];
      this.pickups = [];
      this.platforms = lvl.platforms.map((pl) => ({ ...pl }));
      this.chests = lvl.chests.map((c) => ({ ...c, opened: false, trapped: this.inTraining ? false : Math.random() < 0.2 }));

      if (!jumpToBoss) {
        this.populateStageEnemies(lvl, 0);
      }

      // Initialize Midpoint Sub-Boss & Stage Boss (none in Training stage)
      this.subBoss = this.inTraining || jumpToBoss ? null : this.createSubBossState(lvl);
      this.boss = this.inTraining ? null : this.createBossState(lvl);

      if (jumpToBoss) {
        this.player.x = lvl.bossArenaX - 60;
        this.cameraX = Math.max(0, lvl.bossArenaX - 180);
        this.bossActive = true;
        this.bannerTitle = `Boss Encounter: ${lvl.boss.name}`;
        if (window.GameAudio) {
          window.GameAudio.startMusic('boss', 'combat_boss');
          SFX.bellToll();
        }
      } else {
        this.bannerTitle = `Stage ${lvl.roman}: ${lvl.title}`;
        if (window.GameAudio) {
          window.GameAudio.startMusic(this.inTraining ? 'stage3' : `stage${lvl.id}`, 'omen');
          SFX.bellToll();
        }
      }
      this.bannerTimer = 0;
      this.waitingForStart = true;
      this.stepTimer = 0;
    }

    showScreen(mode) {
      this.screenMode = mode;
      if (this.ui && this.ui.onScreenChange) {
        this.ui.onScreenChange(mode);
      }
      if (mode === 'title' || mode === 'options' || mode === 'credits') {
        this.cutscene = null;
        this.worldMap = null;
        if (mode === 'title' && this.ui && this.ui.syncTitleMenu) {
          this.ui.syncTitleMenu(this.titleMenuIndex);
        }
        if (window.GameAudio) {
          window.GameAudio.startMusic('title', 'title');
        }
        this.ensureLoop();
      }
    }

    setPaused(paused) {
      const next = Boolean(paused);
      if (this.paused === next) return;
      this.paused = next;
      if (window.GameAudio && window.GameAudio.setPaused) {
        window.GameAudio.setPaused(next);
      }
    }

    /** Reset run state cleanly when returning to the title menu. */
    returnToTitle() {
      this.setPaused(false);
      this.score = 0;
      this.lives = 3;
      this.unlockedWeapons = [];
      this.setArmor(this.options.armor || 'iron');
      this.stageCleared = false;
      this.gameOver = false;
      this.showScreen('title');
    }

    /** Default basic weapon for the given armor tier (Holy Water when dressed, Fists in drawers). */
    getBasicWeaponForArmor(armor) {
      return armor === 'drawers' ? 'fist' : 'holywater';
    }

    /** Resolve starting weapon for a fresh run/retry, honoring explicit Options weapon picks. */
    getStartingWeapon(armor) {
      const optWep = this.options.weapon || 'fist';
      return optWep !== 'fist' ? optWep : this.getBasicWeaponForArmor(armor);
    }

    /** Apply single-weapon starting loadout cleanly. */
    applyWeaponKit(weaponId) {
      const wep = weaponId || 'fist';
      this.unlockedWeapons = wep !== 'fist' ? [wep] : [];
      this.setWeapon(wep);
    }

    showWorldMap(mode, levelIdx, onComplete) {
      this.levelIndex = levelIdx;
      this.screenMode = 'map';
      if (this.ui && this.ui.onScreenChange) this.ui.onScreenChange('map');
      this.worldMap = {
        mode, // 'start' | 'end' | 'debug'
        levelIndex: levelIdx,
        onComplete: onComplete || ((selectedIdx, jumpMode = false) => {
          this.inTraining = false;
          const armor = this.options.armor || 'iron';
          const wep = this.getStartingWeapon(armor);
          this.unlockedWeapons = wep !== 'fist' ? [wep] : [];
          this.score = 0;
          this.lives = 3;
          this.beginStage(selectedIdx ?? levelIdx, jumpMode === true, armor);
          this.setWeapon(wep);
          if (jumpMode === 'midpoint') {
            const lvl = this.getActiveLevel();
            const mx = Math.max(200, (lvl.checkpointX || 3600) - 430);
            this.player.x = mx;
            this.cameraX = Math.max(0, mx - 180);
            this.waitingForStart = false;
          }
        })
      };
      this.ensureLoop();
    }

    advanceWorldMap(jumpToBoss = false) {
      const wm = this.worldMap;
      if (!wm) return;
      const done = wm.onComplete;
      const selectedIdx = wm.levelIndex;
      this.worldMap = null;
      SFX.hit();
      done(selectedIdx, jumpToBoss);
    }

    ensureLoop() {
      if (!this.running) {
        this.running = true;
        this.lastTs = performance.now();
        this.rafId = requestAnimationFrame((ts) => this.loop(ts));
      }
    }

    playCutscene(type, levelIdx, onComplete) {
      let beats = null;
      if (type === 'prologue') {
        beats = window.GAME_PROLOGUE || null;
      } else {
        const lvlCut = window.GAME_CUTSCENES && window.GAME_CUTSCENES[levelIdx + 1];
        beats = lvlCut ? lvlCut[type] : null;
      }
      if (!this.options.cutscenes || !beats || !beats.length) {
        onComplete();
        return;
      }
      this.levelIndex = levelIdx;
      const lvl = window.GAME_LEVELS[levelIdx];
      this.screenMode = 'cutscene';
      if (this.ui && this.ui.onScreenChange) this.ui.onScreenChange('cutscene');
      const startCam = beats[0].cameraX || 0;
      this.cutscene = {
        type,
        levelIndex: levelIdx,
        beats,
        beatIndex: 0,
        charIndex: 0,
        timer: 0,
        lightning: 0,
        camX: startCam,
        heroX: type === 'prologue' ? 106 : startCam + (type === 'pre' ? 70 : 250),
        heroDir: 1,
        heroCrouch: false,
        heroMoving: type === 'prologue' || type === 'pre',
        doorClose: 0,
        doorAudioPlayed: false,
        darkMusicStarted: false,
        emeraldShift: 0,
        murdochX: 500,
        murdochReveal: 0,
        fadingOut: false,
        fadeAlpha: 0,
        onComplete
      };
      if (window.GameAudio) {
        const track = type === 'prologue' ? 'prologue_heroic' : type === 'boss' ? 'boss' : `stage${lvl.id}`;
        const scene = type === 'post' ? 'elegy' : type === 'boss' ? 'standoff' : 'omen';
        window.GameAudio.startMusic(track, scene);
        SFX.bellToll();
      }
      this.ensureLoop();
    }

    advanceDialogueState(state, textLength, minGuardSec = 0.45) {
      if (!state || state.timer < minGuardSec) return 'locked';
      if (state.charIndex < textLength) {
        state.charIndex = textLength;
        return 'reveal';
      }
      if (state.beatIndex < state.beats.length - 1) {
        state.beatIndex += 1;
        state.charIndex = 0;
        state.timer = 0;
        return 'next';
      }
      return 'done';
    }

    advanceCutscene() {
      const cs = this.cutscene;
      if (!cs || cs.fadingOut) return;
      const beat = cs.beats[cs.beatIndex];
      const beatText = this.adaptHeroText(beat.text || '');
      const step = this.advanceDialogueState(cs, beatText.length, 0.45);
      if (step === 'locked') return;
      if (step === 'reveal') {
        // Snap actor cleanly to beat pose when fast-revealing typing mid-walk
        if (cs.type === 'prologue') {
          if (cs.beatIndex === 0) {
            cs.heroX = 424;
            cs.heroMoving = false;
            cs.heroCrouch = true;
          }
        }
        return;
      }
      if (step === 'next') {
        if (cs.type === 'prologue') {
          if (cs.beatIndex >= 1 && cs.beatIndex <= 2) {
            cs.heroX = 424;
            cs.heroMoving = false;
            cs.heroCrouch = true;
            cs.heroDir = 1;
          } else if (cs.beatIndex === 3) {
            cs.heroX = 424;
            cs.heroMoving = false;
            cs.heroCrouch = false;
            cs.heroDir = 1;
          } else if (cs.beatIndex === 4) {
            cs.heroCrouch = false;
            cs.heroDir = -1;
            cs.heroMoving = true;
          } else if (cs.beatIndex >= 5) {
            cs.heroX = 106;
            cs.heroMoving = false;
            cs.doorClose = 1;
            if (!cs.doorAudioPlayed && SFX.heavyDoorClose) {
              cs.doorAudioPlayed = true;
              SFX.heavyDoorClose();
            }
          }
        }
        if (cs.type !== 'prologue' && cs.beats[cs.beatIndex].mood === 'confrontation') {
          cs.lightning = 0.35;
          SFX.bellToll();
        } else if (cs.type === 'prologue' && cs.beatIndex >= 6) {
          if (cs.beatIndex >= 7 && !cs.darkMusicStarted && window.GameAudio) {
            cs.darkMusicStarted = true;
            window.GameAudio.startMusic('prologue_dark', 'treachery');
            SFX.bellToll();
          }
        } else if (!(cs.type === 'prologue' && cs.beatIndex === 4)) {
          SFX.hit();
        }
      } else if (cs.type === 'prologue') {
        cs.fadingOut = true;
        cs.fadeAlpha = 0;
      } else {
        const done = cs.onComplete;
        this.cutscene = null;
        done();
      }
    }

    skipCutscene() {
      const cs = this.cutscene;
      if (!cs) return;
      const done = cs.onComplete;
      this.cutscene = null;
      done();
    }

    startBossDialogue(levelIdx, onComplete) {
      const lvlCut = window.GAME_CUTSCENES && window.GAME_CUTSCENES[levelIdx + 1];
      const beats = lvlCut ? lvlCut.boss : null;
      this.bossIntroSeen = true;
      if (!this.options.cutscenes || !beats || !beats.length) {
        onComplete();
        return;
      }
      if (this.player) {
        this.player.vx = 0;
        this.player.moving = false;
        this.player.dir = 1;
      }
      if (this.boss) {
        this.boss.dir = -1;
      }
      this.bossDialogue = {
        levelIndex: levelIdx,
        beats,
        beatIndex: 0,
        charIndex: 0,
        timer: 0,
        lightning: 0,
        onComplete
      };
    }

    advanceBossDialogue() {
      const bd = this.bossDialogue;
      if (!bd) return;
      const beat = bd.beats[bd.beatIndex];
      const beatText = this.adaptHeroText(beat.text);
      const step = this.advanceDialogueState(bd, beatText.length, 0.45);
      if (step === 'locked' || step === 'reveal') return;
      if (step === 'next') {
        if (bd.beats[bd.beatIndex].mood === 'confrontation') {
          bd.lightning = 0.28;
          SFX.bellToll();
        } else {
          SFX.hit();
        }
      } else {
        const done = bd.onComplete;
        this.bossDialogue = null;
        done();
      }
    }

    skipBossDialogue() {
      const bd = this.bossDialogue;
      if (!bd) return;
      const done = bd.onComplete;
      this.bossDialogue = null;
      done();
    }

    advanceStageIntro() {
      const si = this.stageIntro;
      if (!si) return;
      if (si.phase === 'walk_in') {
        this.player.x = 88;
        this.player.moving = false;
        si.phase = 'speak';
        si.timer = 0;
        si.charIndex = 0;
        return;
      }
      if (si.phase !== 'speak') return;
      const beat = si.beats[si.beatIndex];
      const beatText = this.adaptHeroText(beat.text || '');
      const step = this.advanceDialogueState(si, beatText.length, 0.45);
      if (step === 'locked' || step === 'reveal') return;
      if (step === 'next') {
        SFX.hit();
      } else {
        si.phase = 'walk_out';
        si.timer = 0;
      }
    }

    skipStageIntro() {
      const si = this.stageIntro;
      if (!si) return;
      this.stageIntro = null;
      if (this.player) {
        this.player.x = Math.max(96, this.player.x);
        this.player.moving = false;
        this.player.dir = 1;
      }
    }

    renderStageIntro(ctx) {
      const si = this.stageIntro;
      if (!si || si.phase !== 'speak') return;
      const beat = si.beats[si.beatIndex];
      const speaker = this.adaptSpeaker(beat.speaker);
      const fullText = this.adaptHeroText(beat.text || '');
      const visibleText = fullText.slice(0, Math.floor(si.charIndex));
      const isThought = Boolean(beat.thought);
      this.drawComicSpeechBubble(ctx, {
        speaker: isThought ? `${speaker} (THOUGHT)` : speaker,
        speakerColor: isThought ? '#475569' : '#1e3a8a',
        fillColor: isThought ? '#f1f5f9' : '#f8fafc',
        borderColor: isThought ? '#334155' : '#090c14',
        segments: [
          {
            text: fullText,
            typedText: visibleText,
            font: isThought ? 'italic 600 13px "Crimson Pro", Georgia, serif' : '600 13px "Crimson Pro", Georgia, serif',
            color: isThought ? '#1e293b' : '#0f172a'
          }
        ],
        actorScreenX: this.player.x - (this.cameraX || 0),
        anchorY: this.player.y - 34,
        maxWidth: 320,
        minY: 48,
        isThought
      });
      this.drawDialoguePrompt(ctx, si.timer >= 0.45, true);
    }

    drawComicSpeechBubble(ctx, opts) {
      const {
        speaker,
        speakerColor = '#1e3a8a',
        fillColor = '#f8fafc',
        borderColor = '#090c14',
        segments = [],
        actorScreenX = W / 2,
        anchorY = 260,
        maxWidth = 320,
        minY = 52,
        noTail = false,
        isThought = false
      } = opts;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      const padX = 12;
      const lineH = 14.5;
      ctx.font = 'bold 9.5px "Crimson Pro", Georgia, serif';
      const speakerW = ctx.measureText(speaker).width;

      const wrapSegment = (txt, font) => {
        if (!txt) return [];
        ctx.font = font;
        const out = [];
        let cur = '';
        for (const w of txt.split(' ')) {
          const nxt = cur ? `${cur} ${w}` : w;
          if (ctx.measureText(nxt).width > maxWidth - padX * 2) {
            if (cur) out.push(cur);
            cur = w;
          } else {
            cur = nxt;
          }
        }
        if (cur) out.push(cur);
        return out;
      };

      // Measure from full text so typewriter reveal never jitters the bubble box
      let longestLineW = speakerW;
      let totalLines = 0;
      let totalGap = 0;
      const measuredSegments = segments
        .filter((s) => s && s.text)
        .map((s) => {
          const font = s.font || '600 12.5px "Crimson Pro", Georgia, serif';
          const fullLines = wrapSegment(s.text, font);
          const visSrc = s.typedText !== undefined ? s.typedText : s.text;
          const visibleLines = wrapSegment(visSrc, font);
          ctx.font = font;
          for (const ln of fullLines) {
            longestLineW = Math.max(longestLineW, ctx.measureText(ln).width);
          }
          const gapBefore = totalLines > 0 ? (s.gapBefore || 0) : 0;
          totalLines += fullLines.length;
          totalGap += gapBefore;
          return { ...s, font, gapBefore, visibleLines };
        });

      const bw = Math.min(maxWidth, Math.max(120, Math.ceil(longestLineW + padX * 2)));
      const bh = 26 + totalLines * lineH + totalGap;
      const bx = Math.max(12, Math.min(W - bw - 12, Math.round(actorScreenX - bw / 2)));
      const by = Math.max(minY, Math.round(anchorY - bh));

      ctx.fillStyle = fillColor;
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = isThought ? 2.2 : 2.5;

      if (isThought) {
        // Scalloped cloud silhouette for inner thoughts
        const puffs = [];
        const topCount = Math.max(3, Math.round(bw / 26));
        for (let i = 0; i < topCount; i++) {
          const px = bx + 12 + ((bw - 24) * i) / Math.max(1, topCount - 1);
          puffs.push([px, by + 2, 10]);
          puffs.push([px, by + bh - 2, 10]);
        }
        const sideCount = Math.max(2, Math.round(bh / 22));
        for (let i = 0; i < sideCount; i++) {
          const py = by + 11 + ((bh - 22) * i) / Math.max(1, sideCount - 1);
          puffs.push([bx + 3, py, 9]);
          puffs.push([bx + bw - 3, py, 9]);
        }
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 12);
        ctx.stroke();
        for (const [px, py, pr] of puffs) {
          ctx.beginPath();
          ctx.arc(px, py, pr, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 12);
        ctx.fill();
        for (const [px, py, pr] of puffs) {
          ctx.beginPath();
          ctx.arc(px, py, pr, 0, Math.PI * 2);
          ctx.fill();
        }

        if (!noTail) {
          const tailX = Math.max(bx + 18, Math.min(bx + bw - 18, Math.round(actorScreenX)));
          [
            [tailX, by + bh + 6.5, 4.0],
            [tailX - 2, by + bh + 12.5, 2.7],
            [tailX - 4, by + bh + 17.0, 1.7]
          ].forEach(([tx, ty, tr]) => {
            ctx.beginPath();
            ctx.arc(tx, ty, tr, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          });
        }
      } else {
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 11);
        ctx.fill();
        ctx.stroke();

        if (!noTail) {
          const tailX = Math.max(bx + 18, Math.min(bx + bw - 18, Math.round(actorScreenX)));
          ctx.beginPath();
          ctx.moveTo(tailX - 7, by + bh - 1);
          ctx.lineTo(tailX, by + bh + 13);
          ctx.lineTo(tailX + 7, by + bh - 1);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(tailX - 7, by + bh - 3);
          ctx.lineTo(tailX, by + bh + 11);
          ctx.lineTo(tailX + 7, by + bh - 3);
          ctx.closePath();
          ctx.fill();
        }
      }

      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = speakerColor;
      ctx.font = 'bold 9.5px "Crimson Pro", Georgia, serif';
      ctx.fillText(speaker, bx + padX, by + 7);

      let curY = by + 21;
      for (const seg of measuredSegments) {
        curY += seg.gapBefore;
        ctx.fillStyle = seg.color || '#0f172a';
        ctx.font = seg.font;
        for (const ln of seg.visibleLines) {
          ctx.fillText(ln, bx + padX, curY);
          curY += lineH;
        }
      }
      ctx.restore();
    }

    renderBossDialogue(ctx, camX) {
      const bd = this.bossDialogue;
      if (!bd) return;
      const beat = bd.beats[bd.beatIndex];
      const speaker = this.adaptSpeaker(beat.speaker);
      const fullText = this.adaptHeroText(beat.text);
      const visibleText = fullText.slice(0, Math.floor(bd.charIndex));
      const isHero = beat.speaker === 'FATHER JOHNATHAN';
      const isMurdoch = beat.speaker === 'DEACON MURDOCH';
      const isBoss = !isHero && !isMurdoch;
      const murdochX = this.boss ? this.boss.x - 104 : this.player.x + 180;

      ctx.save();
      if (bd.lightning > 0) {
        ctx.fillStyle = `rgba(226, 232, 240, ${Math.min(0.4, bd.lightning)})`;
        ctx.fillRect(0, 0, W, H);
      } else {
        ctx.fillStyle = 'rgba(4, 6, 14, 0.24)';
        ctx.fillRect(0, 0, W, H);
      }
      ctx.restore();

      if (isMurdoch || beat.showMurdoch) {
        this.drawMurdochSprite(ctx, murdochX - camX, GROUND_Y, 1);
      }

      const actorScreenX = isMurdoch
        ? murdochX - camX
        : isBoss && this.boss
          ? this.boss.x - camX
          : this.player.x - camX;
      const anchorY = isMurdoch
        ? GROUND_Y - 76
        : isBoss && this.boss
          ? this.boss.y - 22
          : this.player.y - 34;

      this.drawComicSpeechBubble(ctx, {
        speaker,
        speakerColor: isMurdoch ? '#581c87' : isBoss ? '#991b1b' : '#1e3a8a',
        fillColor: isMurdoch ? '#f3e8ff' : isBoss ? '#fee2e2' : '#f8fafc',
        borderColor: isMurdoch ? '#3b0764' : isBoss && beat.mood === 'confrontation' ? '#7f1d1d' : '#090c14',
        segments: [
          {
            text: fullText,
            typedText: visibleText,
            font: '600 13px "Crimson Pro", Georgia, serif',
            color: '#0f172a'
          }
        ],
        actorScreenX,
        anchorY,
        maxWidth: 330,
        minY: 54
      });

      const unlocked = bd.timer >= 0.45;
      this.drawDialoguePrompt(ctx, unlocked, true);
    }

    drawDialoguePrompt(ctx, unlocked, showSkip = false) {
      const pulse = unlocked ? 0.52 + 0.44 * (0.5 + 0.5 * Math.sin(this.elapsed * 3.4)) : 0.28;
      const continueText = this.inputMode === 'touch'
        ? 'Tap to continue'
        : this.inputMode === 'gamepad'
          ? '[Cross / Triangle] Continue'
          : 'Press any key to continue';
      const hint = showSkip && this.inputMode !== 'touch'
        ? `${continueText}   •   [Esc] Skip`
        : continueText;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.font = '600 11.5px "Crimson Pro", Georgia, serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = `rgba(2, 6, 23, ${(pulse * 0.9).toFixed(3)})`;
      ctx.fillText(hint, W - 17, H - 13);
      ctx.fillStyle = unlocked
        ? `rgba(253, 224, 71, ${pulse.toFixed(3)})`
        : 'rgba(148, 163, 184, 0.45)';
      ctx.fillText(hint, W - 18, H - 14);
      ctx.restore();
    }

    beginStage(levelIdx = 0, jumpToBoss = false, keepArmor = null) {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') {
        document.activeElement.blur();
      }
      this.screenMode = 'playing';
      if (this.ui && this.ui.onScreenChange) this.ui.onScreenChange('playing');
      const armorToUse = keepArmor || (this.player && this.player.armor) || this.options.armor || 'iron';
      this.loadLevel(levelIdx, jumpToBoss, armorToUse);
      if (!jumpToBoss && levelIdx === 0) {
        if (this._keepStartingWeapons) {
          this._keepStartingWeapons = false;
          const optWep = this.options.weapon || 'fist';
          if (optWep !== 'fist') {
            this.setWeapon(optWep);
          } else if (!this.unlockedWeapons.includes(this.player.weapon)) {
            this.player.weapon = this.unlockedWeapons[0] || 'fist';
          }
        } else {
          this._keepStartingWeapons = false;
          this.applyWeaponKit(this.getStartingWeapon(armorToUse));
        }
      }
      this.ensureLoop();
    }

    startTraining() {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') {
        document.activeElement.blur();
      }
      const enterTraining = () => {
        this.inTraining = true;
        this.trainingStepIdx = 0;
        this.trainingPhase = 'active';
        this.trainingPaused = false;
        this.trainingComplete = false;
        this.trainingGateX = null;
        this.completedLevels.clear();
        this.screenMode = 'playing';
        if (this.ui && this.ui.onScreenChange) this.ui.onScreenChange('playing');
        this.loadLevel(0, false, this.options.armor || 'iron');
        this.waitingForStart = false;
        this.bannerTimer = 0;
        this.trainingFadeIn = this.options.cutscenes ? 0.5 : 0;
        // Start with both Holy Water and Crucifix equipped, but holding Fists only
        this.unlockedWeapons = ['holywater', 'crucifix'];
        this.player.weapon = 'fist';
        this.ensureLoop();
      };
      if (this.options.cutscenes && window.GAME_PROLOGUE) {
        this.playCutscene('prologue', 0, enterTraining);
      } else {
        enterTraining();
      }
    }

    checkPausedTrainingInput() {
      const lvl = this.getActiveLevel();
      const step = lvl.trainingSteps && lvl.trainingSteps[this.trainingStepIdx];
      if (!step) {
        this.trainingPaused = false;
        return;
      }
      const pad = this.latestPad || {};
      const tch = this.touchInput || {};
      const up = this.keys['ArrowUp'] || this.keys['KeyW'] || pad.up || tch.up;
      const down = this.keys['ArrowDown'] || this.keys['KeyS'] || pad.down || tch.down;
      const fire = this.keys['KeyJ'] || this.keys['KeyZ'] || pad.fire || tch.fire;

      if (step.id === 'shoot_holywater' && fire) {
        this.advanceTrainingStep();
        this.firePlayerWeapon();
      } else if (step.id === 'aim_up' && up && fire) {
        this.player.aim = 'up';
        this.player.aimAngle = -Math.PI / 2;
        this.advanceTrainingStep();
        this.firePlayerWeapon();
      } else if (step.id === 'kneel' && down) {
        this.player.crouching = true;
        this.advanceTrainingStep();
      }
    }

    activateTrainingStep(step) {
      const lvl = this.getActiveLevel();
      const p = this.player;
      this.trainingPhase = 'active';
      if (step.id === 'smite') p.smiteCharge = 1.0;
      if (step.id === 'equip_holywater' || step.id === 'equip_crucifix') {
        const target = step.id === 'equip_holywater' ? 'holywater' : 'crucifix';
        if (p.weapon === target) {
          this.advanceTrainingStep();
          return;
        }
        if (!this.unlockedWeapons.includes(target)) {
          // Relics were dropped from an earlier hit: keep movement unlocked so player can recover them
          if (!this.pickups.some((pk) => pk.kind === target && Math.abs(pk.x - p.x) < 260)) {
            this.pickups.push({
              x: Math.max(40, Math.min(lvl.stageLength - 60, p.x + 56)),
              y: GROUND_Y - 22,
              kind: target,
              life: 999,
              pickupDelay: 0.25
            });
          }
          this.trainingPaused = false;
          return;
        }
      }
      this.trainingPaused = Boolean(step.pause);
    }

    advanceTrainingStep(silent = false) {
      const lvl = this.getActiveLevel();
      const p = this.player;
      if (!silent) SFX.chest();
      this.trainingPaused = false;
      this.trainingStepIdx += 1;

      if (!lvl.trainingSteps || this.trainingStepIdx >= lvl.trainingSteps.length) {
        this.trainingComplete = true;
        this.trainingPhase = 'done';
        this.trainingGateX = lvl.bossArenaX;
        this.floatingTexts.push({
          x: p.x,
          y: p.y - 18,
          text: 'NORTH GATE OPEN →',
          color: '#fde047',
          life: 2.2
        });
        return;
      }

      const nextStep = lvl.trainingSteps[this.trainingStepIdx];
      if (nextStep.triggerX === null || p.x >= nextStep.triggerX) {
        this.activateTrainingStep(nextStep);
      } else {
        this.trainingPhase = 'waiting_trigger';
        this.trainingPaused = false;
      }
    }

    updateTrainingProgress() {
      const lvl = this.getActiveLevel();
      const p = this.player;
      if (!lvl.trainingSteps || this.trainingStepIdx >= lvl.trainingSteps.length) return;
      const step = lvl.trainingSteps[this.trainingStepIdx];

      if (this.trainingPhase === 'waiting_trigger') {
        if (step.triggerX === null || p.x >= step.triggerX) {
          this.activateTrainingStep(step);
        }
        return;
      }

      if (this.trainingPhase === 'active') {
        if (step.id === 'move' && p.x >= 260) {
          this.advanceTrainingStep();
        } else if ((step.id === 'equip_holywater' || step.id === 'equip_crucifix') && !this.trainingPaused) {
          const target = step.id === 'equip_holywater' ? 'holywater' : 'crucifix';
          if (p.weapon === target) {
            this.advanceTrainingStep();
          } else if (this.unlockedWeapons.includes(target)) {
            this.trainingPaused = Boolean(step.pause);
          }
        }
      }
    }

    enterStageSeamlessly(levelIdx = 0, skipPreCutscene = false) {
      const armorToUse = levelIdx === 0 ? this.options.armor : null;
      this.beginStage(levelIdx, false, armorToUse);
      this.waitingForStart = false;
      this.bannerTimer = 0;
      const lvlCut = window.GAME_CUTSCENES && window.GAME_CUTSCENES[levelIdx + 1];
      const preBeats = lvlCut ? lvlCut.pre : null;
      if (!skipPreCutscene && this.options.cutscenes && preBeats && preBeats.length) {
        this.player.x = -14;
        this.player.dir = 1;
        this.player.moving = true;
        this.stageIntro = {
          levelIndex: levelIdx,
          beats: preBeats,
          beatIndex: 0,
          charIndex: 0,
          timer: 0,
          phase: 'walk_in'
        };
      }
    }

    start(levelIdx = 0, jumpToBoss = false, skipPreCutscene = false, skipStartMap = false, keepWeapons = false) {
      this.inTraining = false;
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') {
        document.activeElement.blur();
      }
      if (levelIdx === 0 && !jumpToBoss) {
        this.completedLevels.clear();
        this._keepStartingWeapons = Boolean(keepWeapons);
        if (!keepWeapons) {
          this.applyWeaponKit(this.getStartingWeapon(this.options.armor || 'iron'));
        }
      }
      if (!jumpToBoss && !skipStartMap) {
        this.showWorldMap('start', levelIdx, () => {
          this.enterStageSeamlessly(levelIdx, skipPreCutscene);
        });
      } else if (!jumpToBoss) {
        this.enterStageSeamlessly(levelIdx, skipPreCutscene);
      } else {
        this.beginStage(levelIdx, true, levelIdx === 0 ? this.options.armor : null);
      }
    }

    stop() {
      this.running = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      if (window.GameAudio) window.GameAudio.stopMusic();
    }

    loop(ts) {
      if (!this.running) return;
      const dt = Math.min(0.035, (ts - this.lastTs) / 1000 || 0.016);
      this.lastTs = ts;
      this.elapsed += dt;

      this.latestPad = this.pollGamepad();
      if (!this.paused) {
        this.update(dt);
        this.syncDynamicMusicScene();
      }
      this.render();
      if (this.ui && this.ui.syncTouchUI) {
        this.ui.syncTouchUI(
          this.screenMode,
          this.player ? this.player.smiteCharge : 0,
          this.paused,
          this.inTraining,
          Boolean(this.bossDialogue || this.stageIntro)
        );
      }
      this.rafId = requestAnimationFrame((nextTs) => this.loop(nextTs));
    }

    spawnBurst(x, y, color, count = 10) {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const spd = 60 + Math.random() * 140;
        this.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 40,
          life: 0.4 + Math.random() * 0.3,
          maxLife: 0.7,
          color,
          size: 3 + Math.random() * 3
        });
      }
    }

    countFriendlyProjectiles(wKey) {
      let count = 0;
      const prs = this.projectiles;
      for (let i = 0; i < prs.length; i++) {
        if (prs[i].friendly && prs[i].weapon === wKey) count++;
      }
      return count;
    }

    countActiveEnemies(flagKey) {
      let count = 0;
      const ens = this.enemies;
      for (let i = 0; i < ens.length; i++) {
        if (ens[i][flagKey] && ens[i].hp > 0) count++;
      }
      return count;
    }

    firePlayerWeapon() {
      const p = this.player;
      const wKey = p.weapon;
      const wSpec = window.GAME_WEAPONS[wKey];
      if (!wSpec || p.fireCooldown > 0) return;
      if (this.countFriendlyProjectiles(wKey) >= wSpec.maxOnScreen) return;

      p.fireCooldown = p.armor === 'golden' ? wSpec.cooldown * 0.8 : wSpec.cooldown;
      const dmgMult = p.armor === 'golden' ? 1.5 : 1;

      const ang = p.aimAngle !== undefined ? p.aimAngle : (p.dir === 1 ? 0 : Math.PI);
      let vx = Math.cos(ang) * wSpec.speed;
      let vy = Math.sin(ang) * wSpec.speed;

      if (wKey === 'holywater') {
        vx = Math.cos(ang) * 320;
        vy = Math.sin(ang) * 320 - 190;
      } else if (wKey === 'crucifix' && Math.abs(Math.sin(ang)) < 0.35) {
        vy -= 55;
      } else if (wKey === 'goldcross' && Math.abs(Math.sin(ang)) < 0.35) {
        vy -= 28;
      }

      // Inherit same-direction hero running velocity so tossed flasks & forward projectiles stay clear of the hero
      const momRatio = wKey === 'holywater' ? 0.85 : (wKey === 'crucifix' || wKey === 'goldcross' || wKey === 'daggers') ? 0.40 : 0;
      const heroBoostX = p.vx !== 0 && Math.cos(ang) * p.vx > 0 ? p.vx * momRatio : 0;
      vx += heroBoostX;

      const isMelee = wKey === 'sword' || wKey === 'fist';
      const isFist = wKey === 'fist';
      const muzzleX = p.x + Math.cos(ang) * (isMelee ? 13 : 16);
      const muzzleY = p.y + (p.crouching ? 29 : 20) + Math.sin(ang) * (isMelee ? 10 : 12);

      this.projectiles.push({
        friendly: true,
        weapon: wKey,
        melee: isMelee,
        x: muzzleX,
        y: muzzleY,
        vx: isMelee ? 0 : vx,
        vy: isMelee ? 0 : vy,
        damage: wSpec.damage * dmgMult,
        life: isFist ? 0.14 : isMelee ? 0.18 : 1.6,
        pierce: isMelee,
        hitIds: isMelee ? new Set() : null,
        rot: ang
      });

      if (wKey === 'daggers') {
        const fanAng = ang - 0.14 * p.dir;
        this.projectiles.push({
          friendly: true,
          weapon: 'daggers',
          x: muzzleX,
          y: muzzleY + 4,
          vx: Math.cos(fanAng) * wSpec.speed * 0.96 + heroBoostX,
          vy: Math.sin(fanAng) * wSpec.speed * 0.96,
          damage: wSpec.damage * dmgMult,
          life: 1.2,
          rot: fanAng
        });
      }

      if (wKey === 'crucifix' || wKey === 'goldcross') SFX.throwCrucifix();
      else if (wKey === 'holywater') SFX.throwHolyWater();
      else if (wKey === 'sword') SFX.throwSword();
      else if (wKey === 'daggers') SFX.throwDaggers();
      else if (wKey === 'fist') SFX.hit();
    }

    getPlayerHurtbox() {
      const p = this.player;
      const top = p.crouching ? p.y + 22 : p.y + 4;
      const bottom = p.y + 46;
      return { left: p.x - 15, right: p.x + 15, top, bottom };
    }

    toggleDebugGodMode() {
      this.debugGodMode = !this.debugGodMode;
      SFX.chest();
      if (this.screenMode === 'playing' && this.player) {
        this.floatingTexts.push({
          x: this.player.x,
          y: this.player.y - 24,
          text: this.debugGodMode ? 'GOD MODE ON' : 'GOD MODE OFF',
          color: this.debugGodMode ? '#34d399' : '#cbd5e1',
          life: 1.5
        });
      }
    }

    debugKillOnScreen(includeBosses = false) {
      if (this.screenMode !== 'playing' || this.paused || this.stageCleared || this.gameOver) return;
      const left = this.cameraX - 40;
      const right = this.cameraX + W + 40;
      let killed = 0;

      this.projectiles = this.projectiles.filter((pr) => pr.friendly || pr.x < left || pr.x > right);
      for (const en of this.enemies) {
        if (en.hp > 0 && en.x >= left && en.x <= right) {
          en.hp = 0;
          killed++;
        }
      }
      if (this.player.grabbedBy && this.player.grabbedBy.hp <= 0) {
        this.player.grabbedBy = null;
      }

      if (includeBosses) {
        if (this.subBoss && this.subBossActive && !this.subBossDefeated) {
          this.damageSubBoss(this.subBoss.hp);
          killed++;
        }
        if (this.boss && this.bossActive && this.boss.hp > 0) {
          this.damageBoss(this.boss.hp);
          killed++;
        }
      }

      SFX.smite();
      if (this.player) {
        this.spawnBurst(this.player.x, this.player.y + 16, '#fde047', 16);
        this.floatingTexts.push({
          x: this.player.x,
          y: this.player.y - 26,
          text: includeBosses ? 'ALL FOES PURGED' : `SCREEN PURGED (${killed})`,
          color: '#fde047',
          life: 1.5
        });
      }
    }

    hurtPlayer() {
      const p = this.player;
      if (this.debugGodMode || p.invulnTimer > 0 || this.stageCleared || this.gameOver || this.dyingTimer > 0) return;
      p.grabbedBy = null;

      if (p.armor === 'golden') {
        p.armor = 'iron';
        p.invulnTimer = 1.6;
        SFX.armorBreak();
        this.spawnBurst(p.x, p.y + 20, '#fbbf24', 18);
      } else if (p.armor === 'iron') {
        // Classic Ghosts 'n Goblins shatter to drawers!
        p.armor = 'drawers';
        p.invulnTimer = 1.6;
        SFX.armorBreak();
        this.spawnBurst(p.x, p.y + 20, '#94a3b8', 22);
        if (this.unlockedWeapons.length > 0 || p.weapon !== 'fist') {
          if (this.inTraining) {
            const lvl = this.getActiveLevel();
            const dropped = this.unlockedWeapons.length > 0 ? [...this.unlockedWeapons] : [p.weapon];
            dropped.forEach((kind, idx) => {
              if (kind && kind !== 'fist') {
                const dropX = Math.max(40, Math.min(lvl.stageLength - 60, p.x + (idx === 0 ? 52 : -44)));
                this.pickups.push({
                  x: dropX,
                  y: GROUND_Y - 22,
                  kind,
                  life: 999,
                  pickupDelay: 0.45
                });
              }
            });
            this.floatingTexts.push({
              x: p.x,
              y: p.y - 22,
              text: 'RELICS DROPPED! RECOVER THEM!',
              color: '#fbbf24',
              life: 2.2
            });
          }
          this.unlockedWeapons = [];
          p.weapon = 'fist';
        }
      } else if (this.inTraining) {
        p.armor = 'iron';
        p.invulnTimer = 1.6;
        SFX.armorBreak();
        this.spawnBurst(p.x, p.y + 20, '#fde047', 16);
      } else {
        this.lives -= 1;
        this.unlockedWeapons = [];
        p.weapon = 'fist';
        if (window.GameAudio) window.GameAudio.stopMusic();
        SFX.armorBreak();
        if (SFX.deathMelody) SFX.deathMelody();
        else SFX.bellToll();
        p.y = Math.min(p.y, GROUND_Y - 40);
        p.vx = 0;
        p.vy = 0;
        p.invulnTimer = 0;
        p.fireCooldown = 0;
        p.doubleJumped = false;
        p.crouching = false;
        p.smiteTimer = 0;
        p.grabbedBy = null;
        this.dyingTimer = 2.15;
        this.dyingFinal = this.lives <= 0;
        this.spawnBurst(p.x, p.y + 16, '#fef08a', 26);
      }
    }

    createSubBossState(lvl) {
      if (!lvl || !lvl.subBoss) return null;
      const sb = lvl.subBoss;
      const spawnX = (lvl.checkpointX || 3600) - 180;
      const isWinged = sb.kind === 'winged_fiend';
      return {
        ...sb,
        hp: sb.maxHp,
        x: spawnX,
        y: isWinged ? GROUND_Y - sb.height - 52 : GROUND_Y - sb.height,
        dir: -1,
        vx: 0,
        vy: 0,
        onGround: !isWinged,
        state: 'idle',
        stateTimer: 0.7,
        action: null,
        lastAction: null,
        hitFlash: 0
      };
    }

    damageSubBoss(amount) {
      if (!this.subBoss || !this.subBossActive || this.subBossDefeated) return;
      const sb = this.subBoss;
      const lvl = this.getActiveLevel();
      sb.hp -= amount;
      sb.hitFlash = 0.12;
      this.spawnBurst(sb.x, sb.y + sb.height * 0.45, sb.colorSecondary || lvl.palette.accentColor, 6);
      if (sb.hp <= 0) {
        sb.hp = 0;
        this.subBossActive = false;
        this.subBossDefeated = true;
        this.score += 1500;
        this.timeLeft += 45;
        SFX.bossDefeat();
        this.spawnBurst(sb.x, sb.y + sb.height * 0.45, '#fde047', 34);
        const rewardKind =
          this.player.armor !== 'golden'
            ? 'health'
            : lvl.id >= 5
              ? 'daggers'
              : lvl.id >= 3
                ? 'sword'
                : 'holywater';
        this.pickups.push({
          x: sb.x,
          y: GROUND_Y - 22,
          kind: rewardKind,
          life: 25
        });
        this.subBoss = null;
      }
    }

    updateGroundHazards(dt) {
      const hzs = this.groundHazards;
      if (!hzs || !hzs.length) return;
      const p = this.player;
      const hb = this.getPlayerHurtbox();
      let write = 0;
      for (let i = 0; i < hzs.length; i++) {
        const hz = hzs[i];
        hz.timer -= dt;
        if (hz.timer > 0) {
          if (
            hz.timer > 0.16 &&
            Math.abs(p.x - hz.x) < hz.w * 0.45 &&
            hb.bottom >= GROUND_Y - 14 &&
            hb.top < GROUND_Y
          ) {
            this.hurtPlayer();
          }
          hzs[write++] = hz;
        }
      }
      hzs.length = write;
    }

    updateSubBoss(dt, lvl) {
      const sb = this.subBoss;
      const p = this.player;
      if (!sb || sb.hp <= 0) return;

      sb.hitFlash = Math.max(0, (sb.hitFlash || 0) - dt);
      const minX = (lvl.checkpointX || 3600) - 540;
      const maxX = (lvl.checkpointX || 3600) + 20;
      const clampX = (x) => Math.max(minX, Math.min(maxX, x));
      const isWinged = sb.kind === 'winged_fiend';

      if (sb.state === 'idle' || sb.state === 'telegraph') {
        if (Math.abs(p.x - sb.x) > 14) sb.dir = p.x < sb.x ? -1 : 1;
      }

      if (sb.state === 'idle') {
        const dist = Math.abs(p.x - sb.x);
        if (dist > (isWinged ? 130 : 84)) {
          sb.x = clampX(sb.x + sb.dir * (isWinged ? 57 : 76) * dt);
        }
        if (isWinged) {
          const hoverY = GROUND_Y - sb.height - 54 + Math.sin(this.elapsed * 2.0) * 12;
          sb.y += (hoverY - sb.y) * Math.min(1, dt * 4.5);
        } else {
          sb.y = GROUND_Y - sb.height;
        }
        sb.stateTimer -= dt;
        if (sb.stateTimer <= 0) {
          const choices = isWinged ? ['dive_swoop', 'fiend_fan'] : ['brute_leap', 'brute_slam'];
          const act = choices.find((c) => c !== sb.lastAction) || choices[0];
          sb.lastAction = act;
          sb.action = act;
          sb.state = 'telegraph';
          sb.stateTimer = isWinged ? 0.58 : 0.46;
          if (isWinged && SFX.gargoyleStone) SFX.gargoyleStone();
          else if (!isWinged && SFX.houndSnarl) SFX.houndSnarl();
        }
      } else if (sb.state === 'telegraph') {
        sb.stateTimer -= dt;
        if (sb.stateTimer <= 0) {
          sb.state = 'active';
          const act = sb.action;
          if (act === 'dive_swoop') {
            SFX.bossSlam();
            const destX = clampX(p.x + sb.dir * 110);
            sb.vx = (destX - sb.x) / 0.82;
            sb.stateTimer = 0.82;
          } else if (act === 'fiend_fan') {
            SFX.cultCast();
            const baseAng = Math.atan2(p.y + 20 - (sb.y + sb.height * 0.45), p.x - sb.x);
            for (let i = -1; i <= 1; i++) {
              this.projectiles.push({
                friendly: false,
                weapon: lvl.id === 3 ? 'enemy_wisp' : 'enemy_hellfire',
                x: sb.x + sb.dir * 18,
                y: sb.y + sb.height * 0.45,
                vx: Math.cos(baseAng + i * 0.24) * 172,
                vy: Math.sin(baseAng + i * 0.24) * 172,
                life: 2.5
              });
            }
            sb.state = 'recover';
            sb.stateTimer = 0.78;
          } else if (act === 'brute_leap') {
            SFX.bossSlam();
            sb.vy = -520;
            sb.vx = Math.max(-290, Math.min(290, (clampX(p.x) - sb.x) * 1.15));
            sb.onGround = false;
            sb.stateTimer = 1.4;
          } else if (act === 'brute_slam') {
            SFX.golemSmash();
            this.screenShakeTimer = Math.max(this.screenShakeTimer, 0.16);
            for (const sDir of [-1, 1]) {
              this.projectiles.push({
                friendly: false,
                weapon: 'enemy_shockwave',
                x: sb.x + sDir * 20,
                y: GROUND_Y - 8,
                vx: sDir * 210,
                vy: 0,
                life: 1.4
              });
            }
            sb.state = 'recover';
            sb.stateTimer = 0.72;
          }
        }
      } else if (sb.state === 'active') {
        sb.stateTimer -= dt;
        if (sb.action === 'dive_swoop') {
          sb.x = clampX(sb.x + sb.vx * dt);
          const perchY = GROUND_Y - sb.height - 4;
          sb.y += (perchY - sb.y) * Math.min(1, dt * 4.5);
          if (sb.stateTimer <= 0) {
            sb.vx = 0;
            sb.y = perchY;
            sb.state = 'recover';
            sb.stateTimer = 1.05; // low perch window for melee players
          }
        } else if (sb.action === 'brute_leap') {
          sb.x = clampX(sb.x + sb.vx * dt);
          sb.vy += 1280 * dt;
          sb.y += sb.vy * dt;
          const floorY = GROUND_Y - sb.height;
          if (sb.y >= floorY) {
            sb.y = floorY;
            sb.vy = 0;
            sb.vx = 0;
            sb.onGround = true;
            SFX.golemSmash();
            this.screenShakeTimer = Math.max(this.screenShakeTimer, 0.18);
            sb.state = 'recover';
            sb.stateTimer = 0.74;
          }
        }
      } else if (sb.state === 'recover') {
        sb.vx *= Math.pow(0.05, dt);
        sb.x = clampX(sb.x + sb.vx * dt);
        if (isWinged && sb.action === 'dive_swoop') {
          const perchY = GROUND_Y - sb.height - 4;
          sb.y += (perchY - sb.y) * Math.min(1, dt * 7);
        }
        sb.stateTimer -= dt;
        if (sb.stateTimer <= 0) {
          sb.state = 'idle';
          sb.stateTimer = 0.55;
        }
      }

      const hb = this.getPlayerHurtbox();
      const dx = Math.abs(sb.x - p.x);
      if (dx < sb.width * 0.42 && sb.y + sb.height > hb.top && sb.y + 14 < hb.bottom) {
        this.hurtPlayer();
      }
    }

    createBossState(lvl) {
      if (!lvl || !lvl.boss) return null;
      return {
        ...lvl.boss,
        hp: lvl.boss.maxHp,
        x: lvl.bossArenaX + 420,
        y: GROUND_Y - lvl.boss.height,
        baseY: GROUND_Y - lvl.boss.height,
        dir: -1,
        phase: 1,
        state: 'idle',
        stateTimer: 0.75,
        action: null,
        lastAction: null,
        actionStep: 0,
        actionCount: 0,
        targetX: lvl.bossArenaX + 200,
        targetY: GROUND_Y - lvl.boss.height,
        vx: 0,
        vy: 0,
        onGround: true,
        hitFlash: 0,
        shielded: false,
        shieldFlash: 0,
        moving: false,
        dripTimer: 0,
        hazards: []
      };
    }

    damageBoss(amount) {
      if (!this.boss || !this.bossActive || this.stageCleared) return;
      const b = this.boss;
      const lvl = window.GAME_LEVELS[this.levelIndex];
      b.hp -= amount;
      b.hitFlash = 0.12;
      this.spawnBurst(b.x, b.y + 35, lvl.palette.accentColor, 6);
      if (b.phase === 1 && b.hp > 0 && b.hp <= b.maxHp * 0.5) {
        b.phase = 2;
        b.shielded = false;
        b.state = 'recover';
        b.stateTimer = 0.55;
        b.action = null;
        b.vx = 0;
        if (lvl.id !== 5 && lvl.id !== 7) {
          b.vy = 0;
          b.y = Math.min(b.y, GROUND_Y - b.height);
          b.onGround = b.y >= GROUND_Y - b.height;
        }
        const phase2Banners = {
          1: 'MARROW-MAW ENRAGED: MIRE FRENZY!',
          2: 'THE PUSTULE-ABBOT ENRAGED: PLAGUE OVERDRIVE!',
          3: 'WAR-WRAITH ENRAGED: BLACKWOOD WRATH!',
          4: 'KRAKEN-MAW ENRAGED: ABYSSAL TEMPEST!',
          5: 'VAELGOR ENRAGED: SPIRE FLAYER!',
          6: 'ABADDON ENRAGED: HELL-GATE BULWARK!',
          7: 'PHASE II: THE OSSUARY SERAPH AWAKENS!'
        };
        this.bannerTitle = phase2Banners[lvl.id] || `${b.name.toUpperCase()} ENRAGED!`;
        this.bannerTimer = 2.4;
        this.screenShakeTimer = Math.max(this.screenShakeTimer, 0.24);
        SFX.bossSlam();
        this.spawnBurst(b.x, b.y + b.height * 0.45, lvl.id === 7 ? '#00e676' : lvl.palette.accentColor, 28);
      }
      if (b.hp <= 0) {
        b.hp = 0;
        b.hazards = [];
        b.shielded = false;
        this.enemies = this.enemies.filter((en) => !en.isBossMinion);
        this.projectiles = this.projectiles.filter((pr) => pr.friendly);
        this.score += 5000;
        this.completedLevels.add(this.levelIndex);
        SFX.bossDefeat();
        this.spawnBurst(b.x, b.y + 40, '#fde047', 45);
        this.postCutsceneTimer = 1.05;
      }
    }

    pollGamepad() {
      const res = { left: false, right: false, up: false, down: false, fire: false, aimAngle: null };
      if (!navigator.getGamepads) return res;
      const pads = navigator.getGamepads();
      let gp = pads && pads[0];
      if (!gp && pads) {
        for (let i = 1; i < pads.length; i++) {
          if (pads[i]) {
            gp = pads[i];
            break;
          }
        }
      }
      if (!gp) return res;

      const lx = gp.axes[0] || 0;
      const ly = gp.axes[1] || 0;
      const rx = gp.axes[2] || 0;
      const ry = gp.axes[3] || 0;
      const btn = (idx) => {
        const b = gp.buttons[idx];
        return Boolean(b && (b.pressed || (typeof b.value === 'number' && b.value > 0.25)));
      };

      // Standard D-pad + non-standard DualShock/DualSense hat-switch fallback (axes[9])
      let dUp = btn(12);
      let dDown = btn(13);
      let dLeft = btn(14);
      let dRight = btn(15);
      if (gp.mapping !== 'standard' && typeof gp.axes[9] === 'number' && gp.axes[9] <= 1.05) {
        const hat = gp.axes[9];
        if (hat >= -1.05 && hat <= 1.05) {
          dUp = hat < -0.7 || hat > 0.7;
          dRight = hat > -0.7 && hat < 0.05;
          dDown = hat > -0.1 && hat < 0.55;
          dLeft = hat > 0.35 && hat < 0.9;
        }
      }

      res.left = lx < -0.35 || dLeft;
      res.right = lx > 0.35 || dRight;
      res.up = ly < -0.35 || dUp;
      res.down = ly > 0.45 || dDown;
      // Square (2) or R2 trigger (7) to attack
      res.fire = btn(2) || btn(7);

      // Right stick gives full 360° analog rotation; otherwise Left stick if pushed past deadzone
      if (Math.hypot(rx, ry) > 0.25) {
        res.aimAngle = Math.atan2(ry, rx);
      } else if (Math.hypot(lx, ly) > 0.35) {
        res.aimAngle = Math.atan2(ly, lx);
      }

      if (
        res.left ||
        res.right ||
        res.up ||
        res.down ||
        res.fire ||
        res.aimAngle !== null ||
        gp.buttons.some((_, i) => btn(i))
      ) {
        this.inputMode = 'gamepad';
      }

      const edge = (idx) => {
        const cur = btn(idx);
        const prev = Boolean(this.prevPadButtons[idx]);
        this.prevPadButtons[idx] = cur;
        return cur && !prev;
      };

      const crossPressed = edge(0);   // PS Cross (✕)
      const circlePressed = edge(1);  // PS Circle (○)
      const squarePressed = edge(2);  // PS Square (□)
      const trianglePressed = edge(3); // PS Triangle (△)
      const r1Pressed = edge(5);      // PS R1
      const r2Pressed = edge(7);      // PS R2
      const sharePressed = edge(8);   // PS Share / Create
      const optionsPressed = edge(9); // PS Options / Start
      const padConfirm = crossPressed || squarePressed || r2Pressed;

      // Menu, Cutscene, Map, Pause & Prompt navigation
      if (this.screenMode === 'title') {
        const menuDir = (res.up || res.left) ? -1 : (res.down || res.right) ? 1 : 0;
        if (menuDir !== 0 && menuDir !== this.prevPadMenuDir) {
          this.onKeyDown(menuDir < 0 ? 'ArrowUp' : 'ArrowDown');
        }
        this.prevPadMenuDir = menuDir;
        if (crossPressed || optionsPressed) this.onKeyDown('Enter');
        return res;
      }
      if (this.screenMode === 'options' || this.screenMode === 'credits' || this.screenMode === 'donate') {
        if (circlePressed || optionsPressed) this.onKeyDown('Escape');
        return res;
      }
      const anyPadBtn = crossPressed || circlePressed || squarePressed || trianglePressed || optionsPressed;
      if (this.screenMode === 'victory') {
        if (anyPadBtn) this.onKeyDown('Enter');
        return res;
      }
      if (this.screenMode === 'map') {
        if (padConfirm || anyPadBtn) this.advanceWorldMap();
        return res;
      }
      if (this.screenMode === 'cutscene') {
        if (circlePressed || optionsPressed) this.skipCutscene();
        else if (padConfirm || trianglePressed) this.advanceCutscene();
        return res;
      }
      if (this.screenMode !== 'playing') return res;

      if (this.stageIntro) {
        if (circlePressed || optionsPressed) this.skipStageIntro();
        else if (padConfirm || trianglePressed) this.advanceStageIntro();
        return res;
      }

      if (this.bossDialogue) {
        if (circlePressed || optionsPressed) this.skipBossDialogue();
        else if (padConfirm || trianglePressed) this.advanceBossDialogue();
        return res;
      }
      if (this.bossCutsceneDelay > 0) {
        if (optionsPressed && !this.gameOver && !this.stageCleared) {
          this.setPaused(!this.paused);
        }
        return res;
      }

      if (optionsPressed && !this.gameOver && !this.stageCleared) {
        this.setPaused(!this.paused);
        return res;
      }
      if (this.paused) {
        if (crossPressed) this.setPaused(false);
        else if (trianglePressed) {
          this.returnToTitle();
        }
        return res;
      }
      if (this.waitingForStart) {
        if (res.fire || anyPadBtn) this.onKeyDown('KeyJ');
        return res;
      }
      if (this.gameOver || this.stageCleared) {
        if (anyPadBtn) this.onKeyDown('Space');
        return res;
      }

      // Gameplay edge-triggered actions (Cross=Jump, Triangle=Smite, R1/Share=Weapon)
      if (crossPressed) this.onKeyDown('Space');
      if (trianglePressed) this.onKeyDown('KeyE');
      if (r1Pressed || sharePressed) this.onKeyDown('KeyQ');

      return res;
    }

    resolveDynamicMusicScene() {
      if (this.screenMode === 'title' || this.screenMode === 'options' || this.screenMode === 'credits' || this.screenMode === 'donate') {
        return 'title';
      }
      if (this.screenMode === 'victory') {
        return 'elegy';
      }
      if (this.screenMode === 'map' && this.worldMap) {
        return this.worldMap.mode === 'end' ? 'elegy' : 'oath';
      }
      if (this.screenMode === 'cutscene' && this.cutscene) {
        const cs = this.cutscene;
        if (cs.type === 'prologue') {
          if (cs.darkMusicStarted || cs.beatIndex >= 7) return 'treachery';
          if (cs.beatIndex === 4) return 'tacet';
          if (cs.beatIndex === 3) return 'oath';
          return 'omen';
        }
        if (cs.type === 'post') return 'elegy';
        if (cs.type === 'boss') return 'standoff';
        return 'omen';
      }
      if (this.postCutsceneTimer > 0 || this.stageCleared) return 'elegy';
      if (this.stageIntro) return 'omen';
      if (this.bossCutsceneDelay > 0 || this.bossDialogue) return 'standoff';
      if (this.bossActive && this.boss) {
        return this.boss.phase >= 2 ? 'combat_boss_enraged' : 'combat_boss';
      }
      if (this.subBossActive && this.subBoss) return 'combat_subboss';
      if (this.inTraining) {
        if (this.trainingStepIdx <= 1) return 'omen';
        if (this.trainingStepIdx <= 4) return 'explore_early';
        return 'explore_mid';
      }
      const lvl = this.getActiveLevel();
      if (!lvl || !this.player || !lvl.bossArenaX) return 'explore_early';
      this.furthestStageX = Math.max(this.furthestStageX || 0, this.player.x);
      const progress = Math.max(0, Math.min(1, this.furthestStageX / lvl.bossArenaX));
      if (progress < 0.14) return 'omen';
      if (progress < 0.38) return 'explore_early';
      if (this.subBossDefeated && progress < 0.58) return 'aftermath';
      if (progress < 0.68) return 'explore_mid';
      if (progress < 0.85) return 'explore_late';
      return 'approach_boss';
    }

    syncDynamicMusicScene() {
      if (!window.GameAudio || !window.GameAudio.setMusicScene) return;
      window.GameAudio.setMusicScene(this.resolveDynamicMusicScene());
    }

    update(dt) {
      if (
        this.screenMode === 'title' ||
        this.screenMode === 'options' ||
        this.screenMode === 'credits' ||
        this.screenMode === 'donate' ||
        this.screenMode === 'victory' ||
        this.screenMode === 'map'
      ) {
        return;
      }

      if (this.screenMode === 'cutscene' && this.cutscene) {
        const cs = this.cutscene;
        if (cs.fadingOut) {
          cs.fadeAlpha = Math.min(1, (cs.fadeAlpha || 0) + dt * 1.25);
          if (cs.fadeAlpha >= 1) {
            const done = cs.onComplete;
            this.cutscene = null;
            done();
          }
          return;
        }
        const beat = cs.beats[cs.beatIndex];
        const beatLen = this.adaptHeroText(beat.text).length;
        cs.timer += dt;
        cs.lightning = Math.max(0, cs.lightning - dt);

        if (cs.type === 'prologue') {
          if (cs.beatIndex === 0) {
            if (cs.heroX < 424) {
              cs.heroX = Math.min(424, cs.heroX + 215 * dt);
              cs.heroMoving = cs.heroX < 424;
              cs.heroCrouch = !cs.heroMoving;
            } else {
              cs.heroMoving = false;
              cs.heroCrouch = true;
            }
          } else if (cs.beatIndex === 4) {
            if (cs.heroX > 106) {
              cs.heroX = Math.max(106, cs.heroX - 220 * dt);
              cs.heroMoving = cs.heroX > 106;
              cs.heroDir = -1;
            } else {
              cs.heroMoving = false;
            }
            if (cs.heroX <= 110 && cs.doorClose < 1) {
              cs.doorClose = Math.min(1, cs.doorClose + dt * 1.65);
              if (cs.doorClose >= 0.35 && !cs.doorAudioPlayed) {
                cs.doorAudioPlayed = true;
                if (SFX.heavyDoorClose) SFX.heavyDoorClose();
                else SFX.hit();
              }
            }
            if (cs.doorClose >= 1 && cs.timer >= 1.55) {
              cs.beatIndex = 5;
              cs.charIndex = 0;
              cs.timer = 0;
            }
          } else if (cs.beatIndex >= 5) {
            if (cs.doorClose < 1) {
              cs.doorClose = Math.min(1, cs.doorClose + dt * 2.4);
            }
            if ((cs.beatIndex === 6 && cs.timer >= 1.5) || cs.beatIndex >= 7) {
              const speed = cs.beatIndex === 6 ? 0.42 : 0.78;
              cs.murdochReveal = Math.min(1, (cs.murdochReveal || 0) + dt * speed);
              const ease = 1 - Math.pow(1 - cs.murdochReveal, 3);
              cs.murdochX = 500 - 42 * ease;
              cs.emeraldShift = Math.min(1, cs.emeraldShift + dt * 0.65);
              if (!cs.darkMusicStarted && window.GameAudio) {
                cs.darkMusicStarted = true;
                window.GameAudio.startMusic('prologue_dark', 'treachery');
                SFX.bellToll();
              }
            }
          }
          const readyToSpeak =
            cs.beatIndex === 0
              ? cs.heroX >= 330
              : cs.beatIndex === 4
                ? false
                : cs.beatIndex === 7
                  ? (cs.murdochReveal || 0) >= 0.65
                  : true;
          if (readyToSpeak && cs.charIndex < beatLen) {
            cs.charIndex = Math.min(beatLen, cs.charIndex + dt * 52);
          }
        } else {
          const targetCam = beat.cameraX || 0;
          cs.camX += (targetCam - cs.camX) * Math.min(1, dt * 4.5);
          const heroTarget = cs.camX + (beat.showBoss ? 210 : 280);
          if (cs.type === 'pre' && cs.beatIndex === 0 && cs.heroX < heroTarget) {
            cs.heroX = Math.min(heroTarget, cs.heroX + 185 * dt);
            cs.heroMoving = cs.heroX < heroTarget;
          } else {
            cs.heroX += (heroTarget - cs.heroX) * Math.min(1, dt * 6);
            cs.heroMoving = Math.abs(heroTarget - cs.heroX) > 6;
          }
          if (cs.charIndex < beatLen) {
            cs.charIndex = Math.min(beatLen, cs.charIndex + dt * 56);
          }
        }
        return;
      }

      if (this.postCutsceneTimer > 0) {
        this.postCutsceneTimer -= dt;
        this.updateParticles(dt);
        if (this.postCutsceneTimer <= 0) {
          const clearedIdx = this.levelIndex;
          const afterMap = () => {
            if (clearedIdx < window.GAME_LEVELS.length - 1) {
              this.start(clearedIdx + 1, false, false, true);
            } else {
              this.stageCleared = true;
              if (window.GameAudio) {
                window.GameAudio.startMusic('title', 'elegy');
              }
              if (this.ui && this.ui.onVictory) this.ui.onVictory(this.score);
              this.showScreen('victory');
            }
          };
          if (this.options.cutscenes) {
            this.playCutscene('post', clearedIdx, () => {
              this.showWorldMap('end', clearedIdx, afterMap);
            });
          } else {
            this.showWorldMap('end', clearedIdx, afterMap);
          }
        }
        return;
      }

      const lvl = this.getActiveLevel();
      const p = this.player;

      if (this.bannerTimer > 0) this.bannerTimer -= dt;
      if (this.trainingFadeIn > 0) this.trainingFadeIn = Math.max(0, this.trainingFadeIn - dt);
      if (this.screenShakeTimer > 0) this.screenShakeTimer = Math.max(0, this.screenShakeTimer - dt);
      if (this.trapFlashTimer > 0) this.trapFlashTimer = Math.max(0, this.trapFlashTimer - dt);

      if (this.dyingTimer > 0) {
        this.dyingTimer -= dt;
        p.y -= 165 * dt;
        p.x += Math.cos(this.elapsed * 6.5) * 95 * dt;
        if (Math.random() < 0.35) {
          this.particles.push({
            x: p.x + (Math.random() - 0.5) * 24,
            y: p.y + 26,
            vx: (Math.random() - 0.5) * 28,
            vy: 25 + Math.random() * 35,
            size: 3,
            color: Math.random() < 0.5 ? '#ffffff' : '#fde047',
            life: 0.55,
            maxLife: 0.55
          });
        }
        this.updateParticles(dt);
        if (this.dyingTimer <= 0) {
          if (this.dyingFinal) {
            this.gameOver = true;
          } else {
            const respawnX = this.inTraining
              ? 90
              : Math.max(90, this.furthestCheckpointX || (p.x >= lvl.checkpointX ? lvl.checkpointX : 90));
            const respawnArmor = this.options.armor || 'iron';
            const basicWep = this.getBasicWeaponForArmor(respawnArmor);
            this.unlockedWeapons = basicWep !== 'fist' ? [basicWep] : [];
            this.timeLeft = 390;
            this.projectiles = [];
            this.groundHazards = [];
            this.pickups = this.pickups.filter((pk) => pk.life > 0);
            this.player = this.makeFreshPlayer(respawnArmor);
            this.player.weapon = basicWep;
            this.player.x = respawnX;
            this.furthestStageX = respawnX;
            this.player.invulnTimer = 2.0;
            this.cameraX = Math.max(0, respawnX - 200);
            this.subBossActive = false;
            this.subBoss = !this.inTraining && !this.subBossDefeated ? this.createSubBossState(lvl) : null;
            this.bossActive = false;
            this.bossCutsceneDelay = 0;
            this.bossDialogue = null;

            // Replenish chests from checkpoint onward (keep weapon chests non-trapped on retry)
            for (const ch of this.chests) {
              if (ch.x >= respawnX - 100) {
                ch.opened = false;
                ch.trapped = ch.reward === 'armor' && !this.inTraining ? Math.random() < 0.15 : false;
              }
            }

            // Respawn enemies ahead of the respawn point so weapons/Smite can be earned again
            if (!this.inTraining) {
              this.enemies = [];
              this.populateStageEnemies(lvl, respawnX > 90 ? respawnX + 220 : 0);
            }

            if (this.boss && !this.inTraining) {
              this.boss = this.createBossState(lvl);
            }
            if (window.GameAudio) {
              window.GameAudio.startMusic(this.inTraining ? 'stage3' : `stage${lvl.id}`, this.resolveDynamicMusicScene());
            }
          }
        }
        return;
      }

      if (this.gameOver || this.stageCleared || this.waitingForStart) {
        this.updateParticles(dt);
        return;
      }

      if (this.inTraining && this.trainingPaused) {
        this.updateParticles(dt);
        this.checkPausedTrainingInput();
        return;
      }

      if (this.stageIntro) {
        const si = this.stageIntro;
        if (si.phase === 'walk_in') {
          p.x = Math.min(88, p.x + 175 * dt);
          p.dir = 1;
          p.vx = 0;
          p.crouching = false;
          p.moving = p.x < 88;
          this.stepTimer = (this.stepTimer || 0) - dt;
          if (this.stepTimer <= 0) {
            this.stepTimer = 0.24;
            SFX.footstep();
          }
          if (p.x >= 88) {
            si.phase = 'speak';
            si.timer = 0;
            si.charIndex = 0;
            p.moving = false;
          }
        } else if (si.phase === 'speak') {
          const beat = si.beats[si.beatIndex];
          const beatLen = this.adaptHeroText(beat.text || '').length;
          si.timer += dt;
          if (si.charIndex < beatLen) {
            si.charIndex = Math.min(beatLen, si.charIndex + dt * 56);
          }
          p.vx = 0;
          p.moving = false;
          p.crouching = false;
          p.dir = 1;
        } else if (si.phase === 'walk_out') {
          p.x = Math.min(138, p.x + 175 * dt);
          p.dir = 1;
          p.vx = 0;
          p.crouching = false;
          p.moving = p.x < 138;
          this.stepTimer = (this.stepTimer || 0) - dt;
          if (this.stepTimer <= 0) {
            this.stepTimer = 0.24;
            SFX.footstep();
          }
          if (p.x >= 138) {
            p.moving = false;
            this.stageIntro = null;
          }
        }
        this.cameraX = 0;
        this.updateParticles(dt);
        return;
      }

      if (this.bossDialogue) {
        const bd = this.bossDialogue;
        const beat = bd.beats[bd.beatIndex];
        const beatLen = this.adaptHeroText(beat.text).length;
        bd.timer += dt;
        bd.lightning = Math.max(0, bd.lightning - dt);
        if (bd.charIndex < beatLen) {
          bd.charIndex = Math.min(beatLen, bd.charIndex + dt * 56);
        }
        p.vx = 0;
        p.moving = false;
        p.crouching = false;
        p.dir = 1;
        const targetCam = Math.max(0, lvl.bossArenaX - 180);
        this.cameraX += (targetCam - this.cameraX) * Math.min(1, dt * 7);
        this.updateParticles(dt);
        return;
      }

      if (!this.inTraining) {
        this.timeLeft = Math.max(0, this.timeLeft - dt);
        if (this.timeLeft <= 0) {
          if (this.debugGodMode) {
            this.timeLeft = 180;
          } else {
            p.invulnTimer = 0;
            this.hurtPlayer();
            this.timeLeft = 60;
          }
        }
      }

      p.fireCooldown = Math.max(0, p.fireCooldown - dt);
      p.invulnTimer = Math.max(0, p.invulnTimer - dt);
      p.smiteTimer = Math.max(0, p.smiteTimer - dt);
      p.dropTimer = Math.max(0, (p.dropTimer || 0) - dt);

      // Movement & Aim (Keyboard + Gamepad/Joypad Stick + Mobile Touch)
      const pad = this.latestPad || { left: false, right: false, up: false, down: false, fire: false, aimAngle: null };
      const tch = this.touchInput || { left: false, right: false, up: false, down: false, fire: false, aimAngle: null };
      const freezeForReveal = this.bossCutsceneDelay > 0;
      this.padDown = !freezeForReveal && (pad.down || tch.down);
      const left = !freezeForReveal && (this.keys['ArrowLeft'] || this.keys['KeyA'] || pad.left || tch.left);
      const right = !freezeForReveal && (this.keys['ArrowRight'] || this.keys['KeyD'] || pad.right || tch.right);
      const up = !freezeForReveal && (this.keys['ArrowUp'] || this.keys['KeyW'] || pad.up || tch.up);
      const down = !freezeForReveal && (this.keys['ArrowDown'] || this.keys['KeyS'] || pad.down || tch.down);
      const fire = !freezeForReveal && (this.keys['KeyJ'] || this.keys['KeyZ'] || pad.fire || tch.fire);
      if (freezeForReveal) p.dir = 1;

      p.crouching = Boolean(down && p.onGround);

      let move = 0;
      if (left) {
        move -= 1;
        p.dir = -1;
      }
      if (right) {
        move += 1;
        p.dir = 1;
      }
      p.moving = !p.crouching && move !== 0;
      if (p.grabbedBy && (p.grabbedBy.hp <= 0 || p.grabbedBy.grabState !== 'grabbing' || Math.abs(p.x - p.grabbedBy.x) > 48)) {
        p.grabbedBy = null;
      }
      if (p.grabbedBy) {
        move = 0;
        p.moving = false;
        p.crouching = false;
        p.vx = 0;
        p.x += (p.grabbedBy.x - p.x) * Math.min(1, dt * 12);
      }
      const speed = p.crouching ? 0 : 235;
      p.vx = move * speed;

      // 360° Joypad / Touch Stick or 8-Way Keyboard Aiming
      const analogAngle = pad.aimAngle !== null ? pad.aimAngle : tch.aimAngle;
      if (analogAngle !== null) {
        p.aimAngle = analogAngle;
        if (Math.abs(Math.cos(p.aimAngle)) > 0.2) {
          p.dir = Math.cos(p.aimAngle) >= 0 ? 1 : -1;
        }
      } else {
        const ax = (right ? 1 : 0) - (left ? 1 : 0);
        const ay = (down ? 1 : 0) - (up ? 1 : 0);
        if (ax !== 0 || ay !== 0) {
          p.aimAngle = Math.atan2(ay, ax);
        } else {
          p.aimAngle = p.dir === 1 ? 0 : Math.PI;
        }
      }
      const sinA = Math.sin(p.aimAngle);
      p.aim = sinA < -0.5 ? 'up' : sinA > 0.5 ? 'down' : 'right';

      if (fire) {
        this.firePlayerWeapon();
      }

      // Gravity & Vertical motion
      const prevY = p.y;
      p.vy += 1280 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      // Clamp to stage bounds (or boss / sub-boss arena lock, or full single-screen training width)
      const minX = this.bossActive
        ? lvl.bossArenaX - 180
        : this.subBossActive
          ? (lvl.checkpointX || 3600) - 580
          : 20;
      const maxX = this.bossActive
        ? lvl.bossArenaX + 580
        : this.subBossActive
          ? (lvl.checkpointX || 3600) + 80
          : this.inTraining && !this.trainingComplete
            ? lvl.stageLength - 30
            : lvl.stageLength;
      p.x = Math.max(minX, Math.min(maxX, p.x));

      // Check pits & chasm bridges
      const overPit = Boolean(isOverOpenChasm(lvl, p.x, 8));
      p.onGround = false;

      // One-way platform landing
      const activePlats = this.platforms || lvl.platforms;
      if (p.vy >= 0 && p.dropTimer <= 0) {
        for (const plat of activePlats) {
          if (
            p.x >= plat.x - 10 &&
            p.x <= plat.x + plat.w + 10 &&
            prevY + p.h <= plat.y + 8 &&
            p.y + p.h >= plat.y
          ) {
            p.y = plat.y - p.h;
            p.vy = 0;
            p.onGround = true;
            p.jumpsLeft = 2;
            p.doubleJumped = false;
            break;
          }
        }
      }

      // Ground landing
      if (!overPit && p.y + p.h >= GROUND_Y) {
        p.y = GROUND_Y - p.h;
        p.vy = 0;
        p.onGround = true;
        p.jumpsLeft = 2;
        p.doubleJumped = false;
      }

      if (p.y > H + 40) {
        if (this.debugGodMode) {
          const hitPit =
            isOverOpenChasm(lvl, p.x, -12) ||
            (lvl.pits || []).find((pt) => p.x >= pt.x - 10 && p.x <= pt.x + pt.w + 10);
          if (hitPit) {
            const leftEdge = Math.max(40, hitPit.x - 24);
            const rightEdge = Math.min(lvl.stageLength - 40, hitPit.x + hitPit.w + 24);
            const pickRight = Math.abs(p.x - rightEdge) <= Math.abs(p.x - leftEdge);
            const primary = pickRight ? rightEdge : leftEdge;
            const fallback = pickRight ? leftEdge : rightEdge;
            p.x = !isOverOpenChasm(lvl, primary, 10) ? primary : fallback;
          }
          p.y = GROUND_Y - p.h - 14;
          p.vy = -240;
          p.jumpsLeft = 2;
          p.doubleJumped = false;
        } else {
          p.armor = 'drawers';
          p.invulnTimer = 0;
          this.unlockedWeapons = [];
          p.weapon = 'fist';
          this.hurtPlayer();
        }
      }

      // Chests
      for (const ch of this.chests) {
        if (!ch.opened && Math.abs(p.x - ch.x) < 34 && Math.abs(p.y + p.h - ch.y) < 42) {
          ch.opened = true;
          if (ch.trapped) {
            if (SFX.chestTrap) SFX.chestTrap();
            else SFX.zombieGroan();
            this.screenShakeTimer = 0.24;
            this.trapFlashTimer = 0.28;
            this.spawnBurst(ch.x, ch.y - 16, '#ef4444', 16);
            this.spawnBurst(ch.x, ch.y - 20, '#a855f7', 12);
            this.hurtPlayer();
          } else {
            SFX.chest();
            this.score += 500;
            this.spawnBurst(ch.x, ch.y - 14, '#fbbf24', 16);
            if (Math.random() < 0.05) {
              this.equipPickedWeapon('crucifix');
            } else if (lvl.id >= 5 && Math.random() < 0.06) {
              this.equipPickedWeapon('daggers');
            } else if (lvl.id >= 3 && Math.random() < 0.06) {
              this.equipPickedWeapon('goldcross');
            } else if (lvl.id >= 3 && Math.random() < 0.06) {
              this.equipPickedWeapon('sword');
            } else if (ch.reward === 'armor') {
              p.armor = p.armor === 'drawers' ? 'iron' : 'golden';
            } else {
              let reward = ch.reward;
              if (reward === 'daggers' && lvl.id < 5) reward = lvl.id >= 3 ? 'sword' : 'holywater';
              else if ((reward === 'sword' || reward === 'goldcross') && lvl.id < 3) reward = 'crucifix';
              this.equipPickedWeapon(reward);
            }
          }
        }
      }

      // Pickups (Health Relics, Wind-Blown Smite Lights & Weapon Power-Ups)
      const pks = this.pickups;
      let pkWrite = 0;
      for (let i = 0; i < pks.length; i++) {
        const pk = pks[i];
        pk.life -= dt;
        if (pk.pickupDelay > 0) pk.pickupDelay = Math.max(0, pk.pickupDelay - dt);
        if (pk.life <= 0) continue;
        if (pk.kind === 'smite') {
          pk.windPhase = (pk.windPhase || 0) + dt;
          const gustX = Math.sin(pk.windPhase * (pk.windFreqA || 2.1)) * (pk.windAmp || 28)
            + Math.cos(pk.windPhase * (pk.windFreqB || 4.3) + 1.1) * ((pk.windAmp || 28) * 0.55)
            + Math.sin(pk.windPhase * 0.9 + pk.x * 0.02) * 14;
          const gustY = Math.sin(pk.windPhase * 3.4) * 10 - Math.abs(Math.cos(pk.windPhase * 1.3)) * 5;
          pk.x += ((pk.vx || 0) + gustX) * dt;
          pk.y += ((pk.vy || -30) + gustY) * dt;
          if (pk.y < -28) continue;
        }
        if ((pk.pickupDelay <= 0 || pk.pickupDelay === undefined) && Math.abs(p.x - pk.x) < 25 && Math.abs(p.y + p.h * 0.5 - pk.y) < 29) {
          if (pk.kind === 'health') {
            SFX.chest();
            if (p.armor === 'drawers') p.armor = 'iron';
            else if (p.armor === 'iron') p.armor = 'golden';
            else this.score += 250;
            this.spawnBurst(pk.x, pk.y, '#34d399', 14);
          } else if (pk.kind === 'smite') {
            const prev = p.smiteCharge || 0;
            const next = prev + 1 / 12;
            p.smiteCharge = next >= 0.999 ? 1 : +next.toFixed(5);
            if (prev < 1 && p.smiteCharge >= 1) {
              if (SFX.smiteReady) SFX.smiteReady();
              else SFX.chest();
            } else {
              if (SFX.soulCollect) SFX.soulCollect(p.smiteCharge);
              else SFX.chest();
            }
            if (prev >= 1) this.score += 150;
            this.spawnBurst(pk.x, pk.y, '#fde047', 12);
          } else {
            SFX.chest();
            this.equipPickedWeapon(pk.kind);
            this.score += pk.kind === 'daggers' ? 300 : 200;
            this.spawnBurst(pk.x, pk.y, pk.kind === 'daggers' ? '#f472b6' : pk.kind === 'goldcross' ? '#e2e8f0' : '#fbbf24', 16);
          }
          continue;
        }
        pks[pkWrite++] = pk;
      }
      pks.length = pkWrite;

      // Story-driven Training Progression
      if (this.inTraining && lvl.trainingSteps) {
        this.updateTrainingProgress();
      }

      // Trigger Boss Fight (or complete Training Forest once hero steps inside the arched North Gate)
      const gateX = this.trainingGateX || lvl.bossArenaX;
      if (this.inTraining && this.trainingComplete && p.x >= gateX + 2) {
        this.inTraining = false;
        SFX.chest();
        this.start(0, false, false, false, true);
        return;
      }
      // Trigger Midpoint Sub-Boss Guardian
      if (!this.inTraining && !this.bossActive && this.subBoss && !this.subBossActive && !this.subBossDefeated && p.x >= (lvl.checkpointX || 3600) - 460) {
        this.subBossActive = true;
        p.grabbedBy = null;
        this.enemies = this.enemies.filter((en) => en.x < (lvl.checkpointX || 3600) - 580 || en.x > (lvl.checkpointX || 3600) + 140);
        SFX.bellToll(220);
      }

      if (!this.inTraining && !this.bossActive) {
        if (lvl.checkpointX && p.x >= lvl.checkpointX && (this.furthestCheckpointX || 90) < lvl.checkpointX) {
          this.furthestCheckpointX = lvl.checkpointX;
          SFX.bellToll(392);
          this.spawnBurst(lvl.checkpointX, GROUND_Y - 28, '#34d399', 16);
        }
        if (lvl.bossCheckpointX && p.x >= lvl.bossCheckpointX && (this.furthestCheckpointX || 90) < lvl.bossCheckpointX) {
          this.furthestCheckpointX = lvl.bossCheckpointX;
          SFX.bellToll(440);
          this.spawnBurst(lvl.bossCheckpointX, GROUND_Y - 28, '#fde047', 18);
        }
      }
      if (!this.inTraining && !this.bossActive && p.x >= lvl.bossArenaX) {
        this.bossActive = true;
        p.grabbedBy = null;
        this.enemies = this.enemies.filter((en) => en.isBossMinion);
        this.projectiles = this.projectiles.filter((pr) => pr.friendly);
        if (window.GameAudio) {
          window.GameAudio.startMusic('boss', (this.options.cutscenes && !this.bossIntroSeen) ? 'standoff' : 'combat_boss');
          SFX.bellToll();
        }
        if (this.options.cutscenes && !this.bossIntroSeen) {
          this.bossCutsceneDelay = 0.85;
          p.vx = 0;
          p.moving = false;
          p.dir = 1;
        } else {
          this.screenMode = 'playing';
          this.waitingForStart = false;
          this.bannerTimer = 0;
          if (this.ui && this.ui.onScreenChange) this.ui.onScreenChange('playing');
        }
      }

      if (this.bossCutsceneDelay > 0) {
        this.bossCutsceneDelay -= dt;
        if (this.bossCutsceneDelay <= 0) {
          this.bossCutsceneDelay = 0;
          const startBossBattle = () => {
            this.screenMode = 'playing';
            this.waitingForStart = false;
            this.bannerTimer = 0;
            if (this.ui && this.ui.onScreenChange) this.ui.onScreenChange('playing');
          };
          this.startBossDialogue(this.levelIndex, startBossBattle);
        }
      }

      // Ground footsteps audio while running
      if (p.onGround && p.moving && !p.crouching) {
        this.stepTimer = (this.stepTimer || 0) - dt;
        if (this.stepTimer <= 0) {
          this.stepTimer = 0.24;
          SFX.footstep();
        }
      }

      // Smooth Camera Follow
      const targetCam = this.bossActive
        ? Math.max(0, lvl.bossArenaX - 180)
        : this.subBossActive
          ? Math.max(0, (lvl.checkpointX || 3600) - 610)
          : Math.max(0, Math.min(lvl.stageLength - W, p.x - W * 0.34));
      this.cameraX += (targetCam - this.cameraX) * Math.min(1, dt * 7);

      // Update Projectiles
      this.updateProjectiles(dt);

      // Update Ground Hazards
      this.updateGroundHazards(dt);

      // Update Enemies
      this.updateEnemies(dt);

      // Update Midpoint Sub-Boss
      if (this.subBossActive && this.subBoss) {
        this.updateSubBoss(dt, lvl);
      }

      // Update Boss (pause AI during the 1s boss reveal before cutscene)
      if (this.bossActive && this.boss && this.bossCutsceneDelay <= 0) {
        this.updateBoss(dt, lvl);
      }

      // Update Particles
      this.updateParticles(dt);
    }

    updateProjectiles(dt) {
      const prs = this.projectiles;
      const lvl = this.getActiveLevel();
      const hb = this.getPlayerHurtbox();
      // Pass 1: integrate motion, spawn holy fire, and apply sword deflection
      for (let i = 0; i < prs.length; i++) {
        const pr = prs[i];
        if (pr.destroyed) continue;
        pr.life -= dt;
        if (pr.life <= 0) {
          pr.destroyed = true;
          continue;
        }
        if (pr.weapon === 'holywater') {
          pr.vy += 900 * dt;
          pr.x += pr.vx * dt;
          pr.y += pr.vy * dt;
          if (pr.y >= GROUND_Y - 6 && !isOverOpenChasm(lvl, pr.x, 0)) {
            SFX.holyWaterShatter();
            pr.destroyed = true;
            prs.push({
              friendly: true,
              weapon: 'holyfire',
              x: pr.x,
              y: GROUND_Y - 12,
              vx: 0,
              vy: 0,
              damage: 1.5,
              life: 1.4,
              pierce: true,
              hitTimers: new Map()
            });
            continue;
          }
        } else if ((pr.weapon === 'sword' || pr.weapon === 'fist') && pr.melee) {
          const p = this.player;
          const ang = pr.rot || 0;
          pr.x = p.x + Math.cos(ang) * 6;
          pr.y = p.y + (p.crouching ? 27 : 20) + Math.sin(ang) * 4;
          if (pr.weapon === 'sword') {
            const sx = pr.x + Math.cos(ang) * 18;
            const sy = pr.y + Math.sin(ang) * 18;
            for (let j = 0; j < prs.length; j++) {
              const other = prs[j];
              if (!other.friendly && !other.destroyed && Math.hypot(other.x - sx, other.y - sy) < 38) {
                other.destroyed = true;
                other.life = 0;
              }
            }
          }
        } else {
          if (pr.gravity !== undefined) {
            pr.vy += pr.gravity * dt;
          } else if (pr.weapon === 'enemy_bone' || pr.weapon === 'enemy_cleaver') {
            pr.vy += 580 * dt;
          } else if (pr.weapon === 'crucifix' || pr.weapon === 'goldcross') {
            pr.vy += (pr.weapon === 'goldcross' ? 58 : 240) * dt;
          }
          pr.x += pr.vx * dt;
          pr.y += pr.vy * dt;
          if (
            (pr.weapon === 'crucifix' || pr.weapon === 'goldcross') &&
            pr.y >= GROUND_Y - 4 &&
            !isOverOpenChasm(lvl, pr.x, 0)
          ) {
            pr.destroyed = true;
            this.spawnBurst(pr.x, GROUND_Y - 4, pr.weapon === 'goldcross' ? '#e2e8f0' : '#90e0ef', 5);
            continue;
          }
          if (!pr.friendly && pr.y >= GROUND_Y - 6 && !isOverOpenChasm(lvl, pr.x, 0)) {
            if (pr.splitOnGround) {
              pr.destroyed = true;
              SFX.kill('bone');
              this.spawnBurst(pr.x, GROUND_Y - 6, '#cbd5e1', 10);
              for (const sDir of [-1, 1]) {
                prs.push({
                  friendly: false,
                  weapon: 'enemy_bone',
                  x: pr.x + sDir * 8,
                  y: GROUND_Y - 12,
                  vx: sDir * 190,
                  vy: -185,
                  gravity: 540,
                  life: 1.25
                });
              }
              continue;
            }
            if (pr.spawnFirePool && this.boss && this.boss.hazards) {
              pr.destroyed = true;
              SFX.holyWaterShatter();
              this.spawnBurst(pr.x, GROUND_Y - 8, '#ff8f00', 14);
              this.boss.hazards.push({
                kind: 'fire_pool',
                x: Math.max(lvl.bossArenaX - 150, Math.min(lvl.bossArenaX + 550, pr.x)),
                w: 58,
                timer: 3.1,
                maxTimer: 3.1
              });
              continue;
            }
            if (pr.spawnSmallFirePool) {
              pr.destroyed = true;
              SFX.holyWaterShatter();
              this.spawnBurst(pr.x, GROUND_Y - 6, '#f59e0b', 10);
              this.groundHazards.push({
                kind: 'fire_pool',
                x: pr.x,
                w: 44,
                timer: 1.9,
                maxTimer: 1.9
              });
              continue;
            }
          }
        }

        if (!pr.melee && (pr.x < this.cameraX - 40 || pr.x > this.cameraX + W + 40 || pr.y < -40 || pr.y > H + 40)) {
          pr.destroyed = true;
        }
      }

      // Pass 2: collisions and in-place compaction
      let writeIdx = 0;
      for (let i = 0; i < prs.length; i++) {
        const pr = prs[i];
        if (pr.destroyed) continue;

        if (pr.friendly) {
          let hitSomething = false;
          const hitPad = pr.melee ? 16 : 0;
          for (const en of this.enemies) {
            const onHitCooldown = pr.hitTimers && this.elapsed < (pr.hitTimers.get(en) || 0);
            if (
              en.hp > 0 &&
              !(en.behavior === 'ground_grab' && en.grabState === 'lurking') &&
              !onHitCooldown &&
              (!pr.hitIds || !pr.hitIds.has(en)) &&
              Math.abs(pr.x - en.x) < en.width * 0.7 + hitPad &&
              Math.abs(pr.y - (en.y + en.height * 0.5)) < en.height * 0.65 + hitPad
            ) {
              if (pr.hitIds) pr.hitIds.add(en);
              if (pr.hitTimers) pr.hitTimers.set(en, this.elapsed + 0.28);
              const hitFromFront = (en.dir < 0 && pr.x < en.x + 6) || (en.dir > 0 && pr.x > en.x - 6);
              const blockedByShield =
                en.behavior === 'shield_march' &&
                hitFromFront &&
                !pr.melee &&
                pr.weapon !== 'holywater' &&
                pr.weapon !== 'holyfire';
              if (blockedByShield) {
                en.shieldFlash = 0.22;
                SFX.hit();
                this.spawnBurst(pr.x, pr.y, '#fde047', 6);
                hitSomething = true;
                break;
              }
              en.hp -= pr.weapon === 'sword' ? Math.max(pr.damage, en.hp) : pr.damage;
              if (en === this.player.grabbedBy && en.hp <= 0) {
                this.player.grabbedBy = null;
              }
              SFX.hit();
              this.spawnBurst(pr.x, pr.y, '#90e0ef', 5);
              if (!pr.pierce) {
                hitSomething = true;
                break;
              }
            }
          }
          if (!hitSomething && this.subBossActive && this.subBoss && this.subBoss.hp > 0) {
            const sb = this.subBoss;
            const onSbCooldown = pr.hitTimers && this.elapsed < (pr.hitTimers.get('subBoss') || 0);
            if (
              !onSbCooldown &&
              (!pr.hitIds || !pr.hitIds.has('subBoss')) &&
              Math.abs(pr.x - sb.x) < sb.width * 0.55 + hitPad &&
              Math.abs(pr.y - (sb.y + sb.height * 0.5)) < sb.height * 0.58 + hitPad
            ) {
              if (pr.hitIds) pr.hitIds.add('subBoss');
              if (pr.hitTimers) pr.hitTimers.set('subBoss', this.elapsed + 0.28);
              this.damageSubBoss(pr.damage);
              SFX.hit();
              if (!pr.pierce) hitSomething = true;
            }
          }
          if (!hitSomething && this.bossActive && this.boss && this.boss.hp > 0) {
            const b = this.boss;
            const onBossCooldown = pr.hitTimers && this.elapsed < (pr.hitTimers.get('boss') || 0);
            if (
              !onBossCooldown &&
              (!pr.hitIds || !pr.hitIds.has('boss')) &&
              Math.abs(pr.x - b.x) < b.width * 0.55 + hitPad &&
              Math.abs(pr.y - (b.y + b.height * 0.5)) < b.height * 0.58 + hitPad
            ) {
              if (pr.hitIds) pr.hitIds.add('boss');
              if (pr.hitTimers) pr.hitTimers.set('boss', this.elapsed + 0.28);
              const hitFromFront = (b.dir < 0 && pr.x < b.x + 8) || (b.dir > 0 && pr.x > b.x - 8);
              const blockedByShield =
                b.shielded &&
                hitFromFront &&
                !pr.melee &&
                pr.weapon !== 'holywater' &&
                pr.weapon !== 'holyfire';
              if (blockedByShield) {
                b.shieldFlash = 0.22;
                SFX.hit();
                this.spawnBurst(pr.x, pr.y, '#fde047', 8);
                if (!pr.pierce) hitSomething = true;
              } else {
                this.damageBoss(pr.damage);
                SFX.hit();
                if (!pr.pierce) hitSomething = true;
              }
            }
          }
          if (hitSomething) continue;
        } else {
          if (pr.x >= hb.left - 3 && pr.x <= hb.right + 3 && pr.y >= hb.top - 3 && pr.y <= hb.bottom + 3) {
            this.hurtPlayer();
            continue;
          }
        }

        prs[writeIdx++] = pr;
      }
      prs.length = writeIdx;
    }

    updateEnemies(dt) {
      const p = this.player;
      const lvl = this.getActiveLevel();
      const maxEnemyProj = lvl.id <= 2 ? 3 : lvl.id <= 4 ? 4 : 5;
      let enemyProjCount = 0;
      for (let i = 0; i < this.projectiles.length; i++) {
        if (!this.projectiles[i].friendly && !this.projectiles[i].destroyed) enemyProjCount++;
      }
      const moveGround = (en, dx) => {
        if (!en.onGround) {
          en.x += (en.vx ? en.vx * dt : dx * 1.35);
          return;
        }
        const nx = en.x + dx;
        const gap = isOverOpenChasm(lvl, nx, -6);
        if (!gap) {
          en.x = nx;
        } else if (en.canJumpGaps && Math.abs(p.x - en.x) < 420 && gap.w <= 96) {
          en.vy = -465;
          en.vx = en.dir * Math.max(en.speed * 1.45, 145);
          en.onGround = false;
          en.x += en.dir * 8;
        } else {
          en.patrolTimer = 0.85;
          en.dir = -en.dir;
        }
      };
      const spawnedMinions = [];
      for (const en of this.enemies) {
        if (en.hp <= 0) continue;
        const dist = p.x - en.x;
        const onScreen = en.x >= this.cameraX - 60 && en.x <= this.cameraX + 860;
        if (Math.abs(dist) > 640 && !onScreen) continue;

        if (en.shieldFlash > 0) en.shieldFlash = Math.max(0, en.shieldFlash - dt);
        if (en.attackPoseTimer > 0) en.attackPoseTimer = Math.max(0, en.attackPoseTimer - dt);
        if (en.leapCooldown > 0) en.leapCooldown = Math.max(0, en.leapCooldown - dt);

        if (en.behavior === 'ground_grab') {
          if (en.grabCooldown > 0) en.grabCooldown = Math.max(0, en.grabCooldown - dt);
          if (en.grabState === 'lurking') {
            if (en.grabCooldown <= 0 && Math.abs(dist) < 135) {
              en.grabState = 'warn';
              en.grabTimer = 0.48;
            }
          } else if (en.grabState === 'warn') {
            en.grabTimer -= dt;
            if (en.grabTimer <= 0) {
              if (!this.debugGodMode && Math.abs(p.x - en.x) < 34 && p.y + p.h >= GROUND_Y - 22 && !p.grabbedBy && p.invulnTimer <= 0) {
                en.grabState = 'grabbing';
                en.grabTimer = 2.4;
                p.grabbedBy = en;
                SFX.zombieGroan();
                this.spawnBurst(en.x, GROUND_Y - 8, '#94a3b8', 8);
              } else {
                en.grabState = 'lurking';
                en.grabCooldown = 1.6;
              }
            }
          } else if (en.grabState === 'grabbing') {
            en.grabTimer -= dt;
            if (en.grabTimer <= 0 || p.grabbedBy !== en) {
              if (en.grabTimer <= 0 && p.grabbedBy === en) {
                this.hurtPlayer();
              }
              if (p.grabbedBy === en) p.grabbedBy = null;
              en.grabState = 'lurking';
              en.grabCooldown = 2.4;
            }
          }
          continue;
        }

        if (en.patrolTimer > 0) {
          en.patrolTimer = Math.max(0, en.patrolTimer - dt);
        } else if (Math.abs(dist) > 20 && en.onGround !== false && !(en.telegraphTimer > 0)) {
          en.dir = dist > 0 ? 1 : -1;
        }
        en.fireTimer -= dt;

        // Handle active wind-up telegraph before executing signature move
        if (en.telegraphTimer > 0) {
          en.telegraphTimer -= dt;
          if (en.telegraphTimer <= 0) {
            en.telegraphTimer = 0;
            const act = en.pendingAction;
            en.pendingAction = null;
            if (act === 'leap') {
              en.vy = -360;
              en.vx = en.dir * 225;
              en.onGround = false;
              en.leapCooldown = 2.0;
              if (SFX.houndSnarl) SFX.houndSnarl();
            } else if (act === 'sword_slash') {
              en.attackPoseTimer = 0.26;
              if (SFX.enemySwordSlash) SFX.enemySwordSlash();
              moveGround(en, en.dir * 8);
              const hb = this.getPlayerHurtbox();
              const dx = (p.x - en.x) * en.dir;
              if (dx >= -6 && dx <= 52 && hb.bottom > en.y + 4 && hb.top < en.y + en.height) {
                this.hurtPlayer();
              }
            } else if (act === 'musket_shot' && enemyProjCount < maxEnemyProj) {
              if (SFX.musketShot) SFX.musketShot();
              enemyProjCount++;
              this.projectiles.push({
                friendly: false,
                weapon: 'enemy_musket',
                x: en.x + en.dir * 12,
                y: en.y + 16,
                vx: en.dir * 310,
                vy: 0,
                life: 2.0
              });
            } else if (act === 'golem_smash') {
              if (SFX.golemSmash) SFX.golemSmash();
              this.screenShakeTimer = Math.max(this.screenShakeTimer, 0.14);
              for (const sDir of [-1, 1]) {
                enemyProjCount++;
                this.projectiles.push({
                  friendly: false,
                  weapon: 'enemy_shockwave',
                  x: en.x + sDir * 18,
                  y: GROUND_Y - 8,
                  vx: sDir * 185,
                  vy: 0,
                  life: 1.35
                });
              }
            } else if (act === 'hover_bolt' && enemyProjCount < maxEnemyProj) {
              if (SFX.cultCast) SFX.cultCast();
              const baseAng = Math.atan2((p.y + 20) - (en.y + 18), p.x - en.x);
              for (const off of [-0.16, 0.16]) {
                enemyProjCount++;
                this.projectiles.push({
                  friendly: false,
                  weapon: 'enemy_wisp',
                  x: en.x,
                  y: en.y + 18,
                  vx: Math.cos(baseAng + off) * 215,
                  vy: Math.sin(baseAng + off) * 215,
                  life: 2.2
                });
              }
            } else if (act === 'hazard_lob' && enemyProjCount < maxEnemyProj) {
              if (SFX.apothecaryThrow) SFX.apothecaryThrow();
              enemyProjCount++;
              this.projectiles.push({
                friendly: false,
                weapon: 'enemy_lantern',
                x: en.x + en.dir * 12,
                y: en.y + 14,
                vx: en.dir * Math.max(135, Math.min(260, Math.abs(dist) * 0.9)),
                vy: -250,
                gravity: 620,
                spawnSmallFirePool: true,
                life: 2.2
              });
            } else if (act === 'lunge_charge') {
              if (SFX.houndSnarl) SFX.houndSnarl();
              en.attackPoseTimer = 0.35;
              en.lungeTimer = 0.45;
              en.vx = en.dir * Math.max(235, en.speed * 2.35);
            } else if (act === 'summon') {
              const activeThralls = this.countActiveEnemies('isSummoned') + spawnedMinions.length;
              if (activeThralls < 2) {
                let sx = Math.max(40, Math.min(lvl.bossArenaX - 60, en.x + en.dir * 48));
                if (isOverOpenChasm(lvl, sx, -14)) sx = en.x;
                if (!isOverOpenChasm(lvl, sx, -14)) {
                  SFX.zombieGroan();
                  this.spawnBurst(sx, GROUND_Y - 24, '#00e676', 12);
                  spawnedMinions.push({
                    type: 'grave_zombie',
                    name: 'Risen Thrall',
                    hp: 1,
                    speed: 62,
                    width: 30,
                    height: 46,
                    behavior: 'lurch',
                    score: 50,
                    x: sx,
                    y: GROUND_Y - 46,
                    baseY: GROUND_Y - 46,
                    dir: en.dir,
                    vx: 0,
                    vy: 0,
                    onGround: true,
                    canJumpGaps: false,
                    fireTimer: 2,
                    isSummoned: true,
                    noDrop: true,
                    frame: 0
                  });
                }
              }
            }
          }
          // Skip normal movement during wind-up telegraph
          const hb = this.getPlayerHurtbox();
          if (Math.abs(en.x - p.x) < 22 && en.y + en.height > hb.top && en.y < hb.bottom) {
            this.hurtPlayer();
          }
          continue;
        }

        if (en.behavior === 'swoop' || en.behavior === 'homing_wisp' || en.behavior === 'diagonal_ring' || en.behavior === 'hover_strafe') {
          const flyMult = en.behavior === 'diagonal_ring' || en.behavior === 'hover_strafe' ? 0.48 : 0.65;
          en.x += en.dir * en.speed * flyMult * dt;
          en.y = en.baseY + Math.sin(this.elapsed * 3.5 + en.frame * 8) * (en.behavior === 'diagonal_ring' || en.behavior === 'hover_strafe' ? 18 : 32);
          if (en.behavior === 'swoop' && !en.voiced && Math.abs(dist) < 350) {
            en.voiced = true;
            if (en.type === 'crypt_bat') SFX.batScreech();
            else if (en.type === 'sea_harpy') SFX.harpyShriek();
            else if (en.type === 'roof_gargoyle') SFX.gargoyleStone();
            else SFX.crowCaw();
          } else if (en.behavior === 'homing_wisp' && !en.voiced && Math.abs(dist) < 310) {
            en.voiced = true;
            if (SFX.wispWhisper) SFX.wispWhisper();
          } else if (en.behavior === 'hover_strafe' && en.fireTimer <= 0 && Math.abs(dist) < 360 && enemyProjCount < maxEnemyProj) {
            en.fireTimer = 2.45;
            en.telegraphTimer = 0.42;
            en.pendingAction = 'hover_bolt';
          } else if (en.behavior === 'diagonal_ring' && en.fireTimer <= 0 && Math.abs(dist) < 380 && enemyProjCount < maxEnemyProj) {
            en.fireTimer = 2.25;
            if (SFX.cultCast) SFX.cultCast();
            const aimAng = Math.atan2((p.y + 20) - (en.y + 18), p.x - en.x);
            enemyProjCount++;
            this.projectiles.push({
              friendly: false,
              weapon: 'enemy_lantern',
              x: en.x,
              y: en.y + 18,
              vx: Math.cos(aimAng) * 195,
              vy: Math.sin(aimAng) * 195,
              life: 2.3
            });
          }
        } else {
          // Subtle one-time proximity groan for ground corpses/crawlers
          if (
            !en.voiced &&
            Math.abs(dist) < 285 &&
            (en.type === 'grave_zombie' ||
              en.type === 'frenzied_villager' ||
              en.type === 'village_woman' ||
              en.type === 'drowned_pikeman' ||
              en.type === 'kelpie_crawler')
          ) {
            en.voiced = true;
            if (Math.random() < 0.55) SFX.zombieGroan();
          }
          // Vertical gravity for gap-jumping / leaping ground enemies
          if (!en.onGround) {
            en.vy += 1280 * dt;
            en.y += en.vy * dt;
            const groundTop = GROUND_Y - en.height;
            const overPit = Boolean(isOverOpenChasm(lvl, en.x, -4));
            if (!overPit && en.y >= groundTop) {
              en.y = groundTop;
              en.vy = 0;
              en.vx = 0;
              en.onGround = true;
            } else if (en.y > 460) {
              en.fellInPit = true;
            }
          }
          if (en.behavior === 'throw_arc' || en.behavior === 'lob_fire' || en.behavior === 'cult_bolt') {
            moveGround(en, en.dir * en.speed * 0.35 * dt);
            if (en.fireTimer <= 0 && Math.abs(dist) < 400 && enemyProjCount < maxEnemyProj) {
              en.fireTimer = 1.45;
              const projType =
                en.behavior === 'throw_arc'
                  ? 'enemy_bone'
                  : en.behavior === 'lob_fire'
                    ? 'enemy_cleaver'
                    : 'enemy_wisp';
              if (en.behavior === 'throw_arc') SFX.skeletonRattle();
              else if (en.behavior === 'lob_fire') SFX.apothecaryThrow();
              else SFX.cultCast();
              enemyProjCount++;
              this.projectiles.push({
                friendly: false,
                weapon: projType,
                x: en.x,
                y: en.y + 14,
                vx: en.dir * 205,
                vy: en.behavior === 'throw_arc' || en.behavior === 'lob_fire' ? -240 : 0,
                life: 2.2
              });
            }
          } else if (en.behavior === 'musket_shot') {
            moveGround(en, en.dir * en.speed * 0.35 * dt);
            if (en.fireTimer <= 0 && Math.abs(dist) < 410 && enemyProjCount < maxEnemyProj) {
              en.fireTimer = 2.3;
              en.telegraphTimer = 0.42;
              en.pendingAction = 'musket_shot';
            }
          } else if (en.behavior === 'leap') {
            if (en.onGround && Math.abs(dist) < 235 && en.leapCooldown <= 0) {
              en.telegraphTimer = 0.32;
              en.pendingAction = 'leap';
            } else {
              moveGround(en, en.dir * en.speed * dt);
            }
          } else if (en.behavior === 'golem_smash') {
            if (en.onGround && Math.abs(dist) < 195 && en.fireTimer <= 0 && enemyProjCount < maxEnemyProj) {
              en.fireTimer = 2.8;
              en.telegraphTimer = 0.48;
              en.pendingAction = 'golem_smash';
            } else {
              moveGround(en, en.dir * en.speed * dt);
            }
          } else if (en.behavior === 'summon') {
            if (Math.abs(dist) > 250) {
              moveGround(en, en.dir * en.speed * dt);
            } else if (en.fireTimer <= 0 && Math.abs(dist) < 380) {
              en.fireTimer = 5.5;
              en.telegraphTimer = 0.55;
              en.pendingAction = 'summon';
            }
          } else if (en.behavior === 'shield_march') {
            if (
              en.onGround &&
              Math.abs(dist) < 62 &&
              Math.abs((en.y + en.height * 0.5) - (p.y + 24)) < 50 &&
              en.fireTimer <= 0
            ) {
              if (Math.random() < 0.5) {
                en.fireTimer = 1.9;
                en.telegraphTimer = 0.28;
                en.pendingAction = 'sword_slash';
              } else {
                en.fireTimer = 1.1;
                moveGround(en, en.dir * en.speed * dt);
              }
            } else {
              moveGround(en, en.dir * en.speed * dt);
            }
          } else if (en.behavior === 'hazard_lob') {
            moveGround(en, en.dir * en.speed * 0.45 * dt);
            if (en.fireTimer <= 0 && Math.abs(dist) < 380 && enemyProjCount < maxEnemyProj) {
              en.fireTimer = 2.6;
              en.telegraphTimer = 0.42;
              en.pendingAction = 'hazard_lob';
            }
          } else if (en.behavior === 'lunge_charge') {
            if (en.lungeTimer > 0) {
              en.lungeTimer -= dt;
              moveGround(en, (en.vx || en.dir * en.speed * 2.2) * dt);
            } else if (en.onGround && Math.abs(dist) < 210 && en.fireTimer <= 0) {
              en.fireTimer = 2.4;
              en.telegraphTimer = 0.44;
              en.pendingAction = 'lunge_charge';
            } else {
              moveGround(en, en.dir * en.speed * 0.72 * dt);
            }
          } else if (en.behavior === 'sprint') {
            const sprintMult = Math.abs(dist) < 250 ? 1.25 : 0.9;
            moveGround(en, en.dir * en.speed * sprintMult * dt);
          } else {
            moveGround(en, en.dir * en.speed * dt);
          }
        }

        // Player collision (respects crouching hurtbox)
        const hb = this.getPlayerHurtbox();
        if (
          Math.abs(en.x - p.x) < 22 &&
          en.y + en.height > hb.top &&
          en.y < hb.bottom
        ) {
          this.hurtPlayer();
        }
      }
      if (spawnedMinions.length > 0) {
        this.enemies.push(...spawnedMinions);
      }

      // Score dead enemies, prune escaped offscreen flyers & spawn drops (in-place compaction)
      const ens = this.enemies;
      const minFlyerX = Math.max(-80, this.cameraX - 180);
      let enWrite = 0;
      for (let i = 0; i < ens.length; i++) {
        const en = ens[i];
        if (en.fellInPit) continue;
        const isFlyer = en.behavior === 'swoop' || en.behavior === 'homing_wisp' || en.behavior === 'diagonal_ring' || en.behavior === 'hover_strafe';
        if (isFlyer && en.hp > 0 && en.x < minFlyerX) continue;
        if (en.hp <= 0) {
          this.score += en.score;
          const killKind =
            en.type === 'roof_gargoyle'
              ? 'stone'
              : en.type === 'crypt_skeleton' || en.type === 'skeletal_prelate' || en.type === 'bone_golem' || en.type === 'necro_acolyte' || en.behavior === 'ground_grab'
                ? 'bone'
                : en.type === 'bog_wisp' || en.type === 'lantern_wraith' || en.type === 'wraith_deacon' || en.type === 'plague_cultist' || en.type === 'fallen_priest'
                  ? 'spectral'
                  : 'flesh';
          SFX.kill(killKind);
          this.spawnBurst(en.x, en.y + 20, '#ef4444', 12);
          const isBirdOrBat =
            en.type === 'night_crow' ||
            en.type === 'crypt_bat' ||
            en.type === 'sea_harpy' ||
            en.type === 'roof_gargoyle';
          const isFlyingEnemy =
            isBirdOrBat ||
            en.behavior === 'swoop' ||
            en.behavior === 'homing_wisp' ||
            en.behavior === 'diagonal_ring' ||
            en.behavior === 'hover_strafe';
          const dropY = isFlyingEnemy
            ? Math.min(GROUND_Y - 56, Math.max(195, en.y + 8))
            : GROUND_Y - 22;
          let dropped = false;
          if (isBirdOrBat && Math.random() < 0.3) {
            this.pickups.push({
              x: en.x,
              y: dropY,
              kind: 'health',
              life: 12
            });
            dropped = true;
          } else if (!isBirdOrBat && !en.noDrop) {
            const roll = Math.random();
            if (roll < 0.08) {
              this.pickups.push({ x: en.x, y: dropY, kind: 'crucifix', life: 12 });
              dropped = true;
            } else if (lvl.id >= 5 && roll < 0.14) {
              this.pickups.push({ x: en.x, y: dropY, kind: 'daggers', life: 12 });
              dropped = true;
            } else if (roll < 0.20) {
              this.pickups.push({ x: en.x, y: dropY, kind: 'holywater', life: 12 });
              dropped = true;
            } else if (lvl.id >= 3 && roll < 0.25) {
              this.pickups.push({ x: en.x, y: dropY, kind: 'sword', life: 12 });
              dropped = true;
            } else if (lvl.id >= 3 && roll < 0.30) {
              this.pickups.push({ x: en.x, y: dropY, kind: 'goldcross', life: 12 });
              dropped = true;
            }
          }
          if (!dropped && !en.noDrop && Math.random() < 0.5) {
            const smiteY = Math.min(GROUND_Y - 18, Math.max(150, en.y + (en.height ? en.height * 0.35 : 10)));
            this.pickups.push({
              x: en.x + (Math.random() - 0.5) * 14,
              y: smiteY,
              kind: 'smite',
              life: 16,
              vy: -(24 + Math.random() * 16),
              vx: (Math.random() - 0.5) * 26,
              windPhase: Math.random() * Math.PI * 2,
              windFreqA: 1.7 + Math.random() * 1.4,
              windFreqB: 3.1 + Math.random() * 2.1,
              windAmp: 22 + Math.random() * 22
            });
          }
          continue;
        }
        ens[enWrite++] = en;
      }
      ens.length = enWrite;
    }

    clampBossX(lvl, x) {
      return Math.max(lvl.bossArenaX - 130, Math.min(lvl.bossArenaX + 530, x));
    }

    spawnBossHazardPillar(b, lvl, x, style, delay, w = 36, h = 130) {
      if (!b.hazards) b.hazards = [];
      b.hazards.push({
        kind: 'pillar_warn',
        style,
        x: this.clampBossX(lvl, x),
        w,
        h,
        timer: delay,
        maxTimer: delay
      });
    }

    spawnBossMinion(lvl, archIdx, x, y, hpOverride = 1) {
      const activeMinions = this.countActiveEnemies('isBossMinion');
      if (activeMinions >= 2 || !lvl.enemies || !lvl.enemies.length) return false;
      const arch = lvl.enemies[archIdx % lvl.enemies.length];
      const isAir = arch.behavior === 'swoop' || arch.behavior === 'homing_wisp' || arch.behavior === 'diagonal_ring';
      const sx = this.clampBossX(lvl, x);
      const sy = y !== undefined ? y : isAir ? GROUND_Y - 125 : GROUND_Y - arch.height;
      this.spawnBurst(sx, sy + arch.height * 0.5, lvl.palette.accentColor, 12);
      this.enemies.push({
        ...arch,
        hp: hpOverride,
        x: sx,
        y: sy,
        baseY: sy,
        dir: this.player.x < sx ? -1 : 1,
        vx: 0,
        vy: 0,
        onGround: !isAir,
        canJumpGaps: false,
        fireTimer: 1.5,
        isBossMinion: true,
        isSummoned: true,
        noDrop: true,
        frame: Math.random()
      });
      return true;
    }

    updateBossHazards(dt, b, lvl) {
      const hzs = b.hazards;
      if (!hzs || !hzs.length) return;
      const p = this.player;
      const hb = this.getPlayerHurtbox();
      let write = 0;
      for (let i = 0; i < hzs.length; i++) {
        const hz = hzs[i];
        hz.timer -= dt;
        if (hz.kind === 'pillar_warn') {
          if (hz.timer <= 0) {
            const eruptDur = hz.style === 'lightning' ? 0.34 : 0.48;
            if (hz.style === 'lightning') SFX.musketShot();
            else SFX.golemSmash();
            this.screenShakeTimer = Math.max(this.screenShakeTimer, 0.12);
            const burstColor =
              hz.style === 'thorn' ? '#69f0ae' : hz.style === 'lightning' ? '#80d8ff' : '#00e676';
            this.spawnBurst(hz.x, GROUND_Y - 16, burstColor, 14);
            hzs[write++] = {
              kind: 'pillar_erupt',
              style: hz.style,
              x: hz.x,
              w: hz.w,
              h: hz.h,
              timer: eruptDur,
              maxTimer: eruptDur
            };
          } else {
            hzs[write++] = hz;
          }
        } else if (hz.kind === 'pillar_erupt') {
          if (hz.timer > 0) {
            if (
              hz.timer > 0.06 &&
              Math.abs(p.x - hz.x) < hz.w * 0.48 &&
              hb.bottom > GROUND_Y - hz.h &&
              hb.top < GROUND_Y
            ) {
              this.hurtPlayer();
            }
            hzs[write++] = hz;
          }
        } else if (hz.kind === 'fire_pool') {
          if (hz.timer > 0) {
            if (
              hz.timer > 0.18 &&
              Math.abs(p.x - hz.x) < hz.w * 0.46 &&
              hb.bottom >= GROUND_Y - 14 &&
              hb.top < GROUND_Y
            ) {
              this.hurtPlayer();
            }
            hzs[write++] = hz;
          }
        }
      }
      hzs.length = write;
    }

    chooseBossAction(b, p, lvl) {
      const dist = Math.abs(p.x - b.x);
      const id = lvl.id;
      const activeMinions = this.countActiveEnemies('isBossMinion');
      let pool = [];
      if (id === 1) {
        pool = dist < 190
          ? ['spade_sweep', 'spade_sweep', 'graveyard_leap', 'gravestone_heave']
          : ['gravestone_heave', 'gravestone_heave', 'graveyard_leap', 'spade_sweep'];
      } else if (id === 2) {
        pool = dist < 210
          ? ['pyre_cleaver', 'bull_charge', 'bull_charge', 'fire_pitch']
          : ['fire_pitch', 'fire_pitch', 'bull_charge', 'pyre_cleaver'];
      } else if (id === 3) {
        pool = ['antler_charge', 'thorn_eruption', 'thorn_eruption'];
        if (activeMinions < 2) pool.push('wisp_swarm', 'wisp_swarm');
        if (dist < 190) pool.push('antler_charge');
      } else if (id === 4) {
        pool = dist < 200
          ? ['flintlock_spread', 'flintlock_spread', 'cavalry_gallop', 'storm_lightning']
          : ['cavalry_gallop', 'storm_lightning', 'storm_lightning', 'flintlock_spread'];
      } else if (id === 5) {
        pool = dist < 185
          ? ['sonic_ring', 'sonic_ring', 'dive_swoop', 'slate_hail']
          : ['dive_swoop', 'dive_swoop', 'slate_hail', 'sonic_ring'];
      } else if (id === 6) {
        pool = dist < 165
          ? ['mace_cleave', 'mace_cleave', 'mace_cleave', 'cross_iron']
          : ['cross_iron', 'bell_charge', 'bell_charge', 'mace_cleave'];
      } else {
        if (b.phase >= 2) {
          pool = ['seraph_warp', 'seraph_barrage', 'hellfire_pillars', 'seraph_barrage'];
        } else {
          pool = ['skull_fan', 'hellfire_pillars', 'hellfire_pillars'];
          if (activeMinions < 2) pool.push('raise_thralls');
        }
      }
      const filtered = pool.filter((act) => act !== b.lastAction);
      const choices = filtered.length ? filtered : pool;
      return choices[Math.floor(Math.random() * choices.length)];
    }

    beginBossTelegraph(b, p, lvl, action) {
      b.state = 'telegraph';
      b.action = action;
      b.lastAction = action;
      b.actionStep = 0;
      b.actionCount = 0;
      b.vx = 0;
      b.targetX = p.x;
      b.targetY = p.y;
      if (Math.abs(p.x - b.x) > 12) b.dir = p.x < b.x ? -1 : 1;

      const p2 = b.phase >= 2;
      const spdMult = p2 ? 0.84 : 1.0;

      // Stage 6 shield rules: raised during bell_charge, dropped during mace_cleave & cross_iron
      if (lvl.id === 6) {
        b.shielded = action === 'bell_charge';
      } else {
        b.shielded = false;
      }

      const durations = {
        spade_sweep: 0.42,
        gravestone_heave: 0.46,
        graveyard_leap: 0.48,
        pyre_cleaver: 0.42,
        fire_pitch: 0.46,
        bull_charge: 0.56,
        antler_charge: 0.48,
        thorn_eruption: 0.46,
        wisp_swarm: 0.44,
        cavalry_gallop: 0.54,
        storm_lightning: 0.48,
        flintlock_spread: 0.42,
        dive_swoop: 0.48,
        sonic_ring: 0.46,
        slate_hail: 0.45,
        mace_cleave: 0.5,
        cross_iron: 0.42,
        bell_charge: 0.54,
        skull_fan: 0.44,
        hellfire_pillars: 0.48,
        raise_thralls: 0.48,
        seraph_warp: 0.36,
        seraph_barrage: 0.42
      };
      b.stateTimer = (durations[action] || 0.46) * spdMult;

      if (action === 'bull_charge' || action === 'antler_charge') {
        if (SFX.houndSnarl) SFX.houndSnarl();
      } else if (action === 'dive_swoop' || action === 'sonic_ring' || action === 'slate_hail') {
        if (SFX.gargoyleStone) SFX.gargoyleStone();
      } else if (action === 'thorn_eruption' || action === 'storm_lightning' || action === 'hellfire_pillars' || action === 'raise_thralls' || action === 'wisp_swarm') {
        if (SFX.cultCast) SFX.cultCast();
      } else if (action === 'cavalry_gallop' || action === 'bell_charge' || action === 'graveyard_leap') {
        SFX.bellToll(164.81);
      }
    }

    executeBossAction(b, p, lvl) {
      const act = b.action;
      const p2 = b.phase >= 2;
      b.state = 'active';
      b.actionStep = 0;

      if (act === 'spade_sweep') {
        SFX.bossSlam();
        b.vx = b.dir * (p2 ? 360 : 310);
        b.stateTimer = 0.48;
      } else if (act === 'gravestone_heave') {
        SFX.bossSlam();
        const stones = p2 ? 2 : 1;
        for (let i = 0; i < stones; i++) {
          this.projectiles.push({
            friendly: false,
            weapon: 'enemy_bone',
            x: b.x + b.dir * 24,
            y: b.y + 26,
            vx: b.dir * (215 + i * 95),
            vy: -315 - i * 55,
            gravity: 580,
            splitOnGround: true,
            life: 2.6
          });
        }
        b.state = 'recover';
        b.stateTimer = p2 ? 0.46 : 0.6;
      } else if (act === 'graveyard_leap') {
        SFX.bossSlam();
        const dx = this.clampBossX(lvl, p.x) - b.x;
        b.vy = -590;
        b.vx = Math.max(-340, Math.min(340, dx * 1.12));
        b.onGround = false;
        b.stateTimer = 1.6;
      } else if (act === 'pyre_cleaver') {
        SFX.bossSlam();
        const count = p2 ? 3 : 2;
        for (let i = 0; i < count; i++) {
          this.projectiles.push({
            friendly: false,
            weapon: 'enemy_cleaver',
            x: b.x + b.dir * 22,
            y: b.y + 34,
            vx: b.dir * (240 + i * 55),
            vy: -205 - i * 80,
            gravity: 580,
            life: 2.4
          });
        }
        b.state = 'recover';
        b.stateTimer = p2 ? 0.44 : 0.56;
      } else if (act === 'fire_pitch') {
        if (SFX.apothecaryThrow) SFX.apothecaryThrow();
        const flasks = p2 ? 3 : 2;
        for (let i = 0; i < flasks; i++) {
          const offset = flasks === 2 ? (i === 0 ? -45 : 65) : (i - 1) * 95;
          const aimX = this.clampBossX(lvl, p.x + offset);
          const flightT = 0.72 + i * 0.1;
          this.projectiles.push({
            friendly: false,
            weapon: 'enemy_lantern',
            x: b.x + b.dir * 20,
            y: b.y + 28,
            vx: (aimX - b.x) / flightT,
            vy: -255 - i * 35,
            gravity: 680,
            spawnFirePool: true,
            life: 2.2
          });
        }
        b.state = 'recover';
        b.stateTimer = p2 ? 0.45 : 0.56;
      } else if (act === 'bull_charge') {
        SFX.bossSlam();
        b.vx = b.dir * (p2 ? 430 : 385);
        b.stateTimer = 0.76;
        b.actionCount = 0;
      } else if (act === 'antler_charge') {
        SFX.bossSlam();
        this.screenShakeTimer = Math.max(this.screenShakeTimer, 0.14);
        b.vx = b.dir * (p2 ? 380 : 340);
        b.stateTimer = 0.66;
      } else if (act === 'thorn_eruption') {
        const count = p2 ? 4 : 3;
        const spread = p2 ? 84 : 92;
        const startOffset = -((count - 1) * spread) * 0.5;
        for (let i = 0; i < count; i++) {
          this.spawnBossHazardPillar(b, lvl, p.x + startOffset + i * spread, 'thorn', 0.68 + (p2 ? i * 0.1 : 0), 36, 122);
        }
        b.state = 'recover';
        b.stateTimer = p2 ? 0.5 : 0.64;
      } else if (act === 'wisp_swarm') {
        this.spawnBossMinion(lvl, 2, b.x + b.dir * 52, GROUND_Y - 120, 1);
        if (p2) {
          this.spawnBossMinion(lvl, 2, b.x - b.dir * 52, GROUND_Y - 145, 1);
        }
        const ang = Math.atan2(p.y + 20 - (b.y + 36), p.x - b.x);
        this.projectiles.push({
          friendly: false,
          weapon: 'enemy_wisp',
          x: b.x + b.dir * 20,
          y: b.y + 36,
          vx: Math.cos(ang) * 235,
          vy: Math.sin(ang) * 235,
          life: 2.3
        });
        b.state = 'recover';
        b.stateTimer = p2 ? 0.48 : 0.6;
      } else if (act === 'cavalry_gallop') {
        SFX.bossSlam();
        b.vx = b.dir * (p2 ? 450 : 410);
        b.stateTimer = 0.85;
        b.actionCount = p2 ? 1 : 0;
      } else if (act === 'storm_lightning') {
        const bolts = p2 ? 3 : 2;
        for (let i = 0; i < bolts; i++) {
          const bx = bolts === 2 ? p.x + (i === 0 ? -45 : 75) : p.x + (i - 1) * 105;
          this.spawnBossHazardPillar(b, lvl, bx, 'lightning', 0.68 + i * 0.12, 32, 340);
        }
        b.state = 'recover';
        b.stateTimer = p2 ? 0.44 : 0.58;
      } else if (act === 'flintlock_spread') {
        if (SFX.musketShot) SFX.musketShot();
        const shots = p2 ? 4 : 3;
        const baseAng = Math.atan2(p.y + 20 - (b.y + 38), p.x - b.x);
        for (let i = 0; i < shots; i++) {
          const spread = (i - (shots - 1) * 0.5) * 0.2;
          this.projectiles.push({
            friendly: false,
            weapon: 'enemy_musket',
            x: b.x + b.dir * 26,
            y: b.y + 38,
            vx: Math.cos(baseAng + spread) * 335,
            vy: Math.sin(baseAng + spread) * 335,
            life: 2.1
          });
        }
        b.state = 'recover';
        b.stateTimer = p2 ? 0.46 : 0.58;
      } else if (act === 'dive_swoop') {
        SFX.bossSlam();
        const destX = this.clampBossX(lvl, p.x + b.dir * 135);
        b.targetX = destX;
        b.targetY = GROUND_Y - b.height - 4;
        b.vx = (destX - b.x) / 0.64;
        b.stateTimer = 0.64;
      } else if (act === 'sonic_ring') {
        SFX.bellToll(196);
        const count = p2 ? 8 : 6;
        for (let i = 0; i < count; i++) {
          const ang = (Math.PI * 2 * i) / count;
          this.projectiles.push({
            friendly: false,
            weapon: 'enemy_sonic',
            x: b.x,
            y: b.y + b.height * 0.45,
            vx: Math.cos(ang) * 235,
            vy: Math.sin(ang) * 235,
            life: 2.2
          });
        }
        b.state = 'recover';
        b.stateTimer = p2 ? 0.48 : 0.62;
      } else if (act === 'slate_hail') {
        b.stateTimer = 0.62;
        b.actionCount = p2 ? 6 : 4;
        b.actionStep = 0;
        b.vx = b.dir * 165;
      } else if (act === 'mace_cleave') {
        b.shielded = false;
        SFX.bossSlam();
        this.screenShakeTimer = Math.max(this.screenShakeTimer, 0.18);
        b.vx = b.dir * 190;
        const dirs = p2 ? [-1, 1] : [b.dir];
        for (const sDir of dirs) {
          this.projectiles.push({
            friendly: false,
            weapon: 'enemy_shockwave',
            x: b.x + sDir * 24,
            y: GROUND_Y - 8,
            vx: sDir * 245,
            vy: 0,
            life: 1.6
          });
        }
        b.state = 'recover';
        b.stateTimer = p2 ? 0.58 : 0.75;
      } else if (act === 'cross_iron') {
        b.shielded = false;
        SFX.bossSlam();
        const blades = p2 ? 3 : 2;
        for (let i = 0; i < blades; i++) {
          this.projectiles.push({
            friendly: false,
            weapon: 'enemy_cleaver',
            x: b.x + b.dir * 22,
            y: b.y + 34 + i * 10,
            vx: b.dir * (265 + i * 45),
            vy: -135 - i * 85,
            gravity: 480,
            life: 2.3
          });
        }
        b.state = 'recover';
        b.stateTimer = p2 ? 0.42 : 0.54;
      } else if (act === 'bell_charge') {
        b.shielded = true;
        SFX.bossSlam();
        b.vx = b.dir * (p2 ? 395 : 355);
        b.stateTimer = 0.68;
      } else if (act === 'skull_fan') {
        SFX.bossSlam();
        const baseAng = Math.atan2(p.y + 20 - (b.y + 44), p.x - b.x);
        const count = 4;
        for (let i = 0; i < count; i++) {
          const ang = baseAng + (i - 1.5) * 0.22;
          this.projectiles.push({
            friendly: false,
            weapon: i % 2 === 0 ? 'enemy_hellfire' : 'enemy_lantern',
            x: b.x + b.dir * 24,
            y: b.y + 44,
            vx: Math.cos(ang) * 265,
            vy: Math.sin(ang) * 265,
            life: 2.4
          });
        }
        b.state = 'recover';
        b.stateTimer = 0.54;
      } else if (act === 'hellfire_pillars') {
        const pillars = p2 ? 5 : 3;
        if (p2) {
          const startX = lvl.bossArenaX - 60;
          const stepX = 115;
          for (let i = 0; i < pillars; i++) {
            this.spawnBossHazardPillar(b, lvl, startX + i * stepX, 'hellfire', 0.62 + i * 0.14, 38, 172);
          }
        } else {
          for (let i = 0; i < pillars; i++) {
            this.spawnBossHazardPillar(b, lvl, p.x + (i - 1) * 95, 'hellfire', 0.72, 36, 165);
          }
        }
        b.state = 'recover';
        b.stateTimer = p2 ? 0.5 : 0.62;
      } else if (act === 'raise_thralls') {
        this.spawnBossMinion(lvl, 4, b.x - b.dir * 55, GROUND_Y - 118, 1);
        const ang = Math.atan2(p.y + 20 - (b.y + 44), p.x - b.x);
        this.projectiles.push({
          friendly: false,
          weapon: 'enemy_hellfire',
          x: b.x + b.dir * 24,
          y: b.y + 44,
          vx: Math.cos(ang) * 255,
          vy: Math.sin(ang) * 255,
          life: 2.4
        });
        b.state = 'recover';
        b.stateTimer = 0.62;
      } else if (act === 'seraph_warp') {
        const anchors = [lvl.bossArenaX - 65, lvl.bossArenaX + 200, lvl.bossArenaX + 465];
        let pick = anchors[Math.floor(Math.random() * anchors.length)];
        if (Math.abs(pick - b.x) < 90) pick = anchors[(anchors.indexOf(pick) + 1) % anchors.length];
        this.spawnBurst(b.x, b.y + b.height * 0.5, '#00e676', 18);
        b.x = pick;
        b.y = GROUND_Y - b.height - (Math.abs(pick - (lvl.bossArenaX + 200)) < 20 ? 55 : 10);
        b.dir = p.x < b.x ? -1 : 1;
        this.spawnBurst(b.x, b.y + b.height * 0.5, '#00e676', 20);
        SFX.bossSlam();
        const baseAng = Math.atan2(p.y + 20 - (b.y + 44), p.x - b.x);
        for (let i = -1; i <= 1; i++) {
          this.projectiles.push({
            friendly: false,
            weapon: 'enemy_hellfire',
            x: b.x + b.dir * 24,
            y: b.y + 44,
            vx: Math.cos(baseAng + i * 0.24) * 270,
            vy: Math.sin(baseAng + i * 0.24) * 270,
            life: 2.3
          });
        }
        b.state = 'recover';
        b.stateTimer = 0.56;
      } else if (act === 'seraph_barrage') {
        b.stateTimer = 0.44;
        b.actionStep = 0;
        b.targetY = GROUND_Y - b.height - 10;
      }
    }

    updateBossActive(dt, b, p, lvl) {
      const act = b.action;
      const p2 = b.phase >= 2;
      b.stateTimer -= dt;

      if (act === 'graveyard_leap') {
        b.x = this.clampBossX(lvl, b.x + b.vx * dt);
        b.vy += 1280 * dt;
        b.y += b.vy * dt;
        const floorY = GROUND_Y - b.height;
        if (b.y >= floorY) {
          b.y = floorY;
          b.vy = 0;
          b.vx = 0;
          b.onGround = true;
          SFX.bossSlam();
          this.screenShakeTimer = Math.max(this.screenShakeTimer, 0.22);
          this.spawnBurst(b.x, GROUND_Y - 8, '#cbd5e1', 16);
          for (const sDir of [-1, 1]) {
            this.projectiles.push({
              friendly: false,
              weapon: 'enemy_shockwave',
              x: b.x + sDir * 24,
              y: GROUND_Y - 8,
              vx: sDir * (p2 ? 245 : 210),
              vy: 0,
              life: 1.5
            });
          }
          b.state = 'recover';
          b.stateTimer = p2 ? 0.5 : 0.68;
        }
        return;
      }

      if (act === 'bull_charge') {
        b.x = this.clampBossX(lvl, b.x + b.vx * dt);
        if (p2 && b.actionCount < 2 && b.stateTimer < (b.actionCount === 0 ? 0.52 : 0.26)) {
          b.actionCount += 1;
          if (!b.hazards) b.hazards = [];
          b.hazards.push({ kind: 'fire_pool', x: b.x, w: 46, timer: 2.3, maxTimer: 2.3 });
        }
        const hitWall = (b.dir < 0 && b.x <= lvl.bossArenaX - 126) || (b.dir > 0 && b.x >= lvl.bossArenaX + 526);
        if (hitWall || b.stateTimer <= 0) {
          if (hitWall) {
            SFX.bossSlam();
            this.screenShakeTimer = Math.max(this.screenShakeTimer, 0.14);
          }
          b.vx = 0;
          b.state = 'recover';
          b.stateTimer = p2 ? 0.58 : 0.76;
        }
        return;
      }

      if (act === 'antler_charge') {
        b.x = this.clampBossX(lvl, b.x + b.vx * dt);
        const hitWall = (b.dir < 0 && b.x <= lvl.bossArenaX - 126) || (b.dir > 0 && b.x >= lvl.bossArenaX + 526);
        if (hitWall || b.stateTimer <= 0) {
          b.vx = 0;
          if (p2) {
            SFX.golemSmash();
            this.projectiles.push({
              friendly: false,
              weapon: 'enemy_shockwave',
              x: b.x + b.dir * 22,
              y: GROUND_Y - 8,
              vx: b.dir * 225,
              vy: 0,
              life: 1.4
            });
          }
          b.state = 'recover';
          b.stateTimer = p2 ? 0.52 : 0.66;
        }
        return;
      }

      if (act === 'cavalry_gallop') {
        b.x = this.clampBossX(lvl, b.x + b.vx * dt);
        const hitWall = (b.dir < 0 && b.x <= lvl.bossArenaX - 124) || (b.dir > 0 && b.x >= lvl.bossArenaX + 524);
        if (hitWall || b.stateTimer <= 0) {
          if (b.actionCount > 0) {
            b.actionCount -= 1;
            b.dir = p.x < b.x ? -1 : -b.dir;
            b.vx = b.dir * 450;
            b.stateTimer = 0.72;
            SFX.bossSlam();
          } else {
            b.vx = 0;
            b.state = 'recover';
            b.stateTimer = p2 ? 0.54 : 0.68;
          }
        }
        return;
      }

      if (act === 'dive_swoop') {
        b.x = this.clampBossX(lvl, b.x + b.vx * dt);
        const perchY = GROUND_Y - b.height - 4;
        b.y += (perchY - b.y) * Math.min(1, dt * 6.5);
        if (b.stateTimer <= 0) {
          b.vx = 0;
          b.y = perchY;
          b.state = 'recover';
          b.stateTimer = p2 ? 0.68 : 0.88;
        }
        return;
      }

      if (act === 'slate_hail') {
        b.x = this.clampBossX(lvl, b.x + b.vx * dt);
        const total = b.actionCount || 4;
        const progress = Math.max(0, 1 - b.stateTimer / 0.62);
        const needed = Math.min(total, Math.floor(progress * total) + 1);
        while (b.actionStep < needed) {
          const i = b.actionStep++;
          const dropX = this.clampBossX(lvl, p.x + (i - (total - 1) * 0.5) * 72);
          this.projectiles.push({
            friendly: false,
            weapon: 'enemy_cleaver',
            x: dropX,
            y: 55,
            vx: (i % 2 === 0 ? -1 : 1) * 32,
            vy: 155,
            gravity: 340,
            life: 2.1
          });
        }
        if (b.stateTimer <= 0) {
          b.vx = 0;
          b.state = 'recover';
          b.stateTimer = p2 ? 0.45 : 0.56;
        }
        return;
      }

      if (act === 'seraph_barrage') {
        const lowY = GROUND_Y - b.height - 10;
        b.y += (lowY - b.y) * Math.min(1, dt * 7);
        if (b.actionStep === 0 && b.stateTimer <= 0.36) {
          b.actionStep = 1;
          SFX.cultCast();
          const ang = Math.atan2(p.y + 20 - (b.y + 44), p.x - b.x);
          for (let i = -1; i <= 1; i++) {
            this.projectiles.push({
              friendly: false,
              weapon: 'enemy_hellfire',
              x: b.x + b.dir * 22,
              y: b.y + 44,
              vx: Math.cos(ang + i * 0.25) * 280,
              vy: Math.sin(ang + i * 0.25) * 280,
              life: 2.2
            });
          }
        } else if (b.actionStep === 1 && b.stateTimer <= 0.14) {
          b.actionStep = 2;
          SFX.cultCast();
          const ang = Math.atan2(p.y + 20 - (b.y + 44), p.x - b.x);
          for (const off of [-0.14, 0.14]) {
            this.projectiles.push({
              friendly: false,
              weapon: 'enemy_lantern',
              x: b.x + b.dir * 22,
              y: b.y + 44,
              vx: Math.cos(ang + off) * 255,
              vy: Math.sin(ang + off) * 255,
              life: 2.2
            });
          }
        }
        if (b.stateTimer <= 0) {
          b.state = 'recover';
          b.stateTimer = 0.64;
        }
        return;
      }

      // Default horizontal dash/sweep active handling (spade_sweep, bell_charge)
      b.x = this.clampBossX(lvl, b.x + b.vx * dt);
      if (b.stateTimer <= 0) {
        b.vx = 0;
        b.shielded = false;
        b.state = 'recover';
        b.stateTimer = act === 'bell_charge' ? (p2 ? 0.56 : 0.72) : (p2 ? 0.42 : 0.54);
      }
    }

    updateBoss(dt, lvl) {
      const b = this.boss;
      const p = this.player;
      if (!b || b.hp <= 0) return;

      b.hitFlash = Math.max(0, (b.hitFlash || 0) - dt);
      b.shieldFlash = Math.max(0, (b.shieldFlash || 0) - dt);
      this.updateBossHazards(dt, b, lvl);

      const isFlyer = lvl.id === 5 || (lvl.id === 7 && b.phase >= 2);
      if (b.state === 'idle' || b.state === 'telegraph') {
        if (Math.abs(p.x - b.x) > 16) {
          b.dir = p.x < b.x ? -1 : 1;
        }
      }

      if (b.state === 'idle') {
        b.shielded = lvl.id === 6;
        const dist = Math.abs(p.x - b.x);
        const moveSpd = lvl.id === 6 ? 78 : lvl.id === 4 ? 82 : lvl.id === 5 ? 64 : 66;
        const shouldMove = dist > (lvl.id === 5 ? 140 : 88);
        b.moving = shouldMove;
        if (shouldMove) {
          b.x = this.clampBossX(lvl, b.x + b.dir * moveSpd * dt);
        }
        if (isFlyer) {
          const hoverY = GROUND_Y - b.height - (lvl.id === 5 ? 66 : 44) + Math.sin(this.elapsed * 2.6) * 18;
          b.y += (hoverY - b.y) * Math.min(1, dt * 5.5);
        } else {
          b.y = GROUND_Y - b.height;
        }
        b.stateTimer -= dt;
        if (b.stateTimer <= 0) {
          const nextAction = this.chooseBossAction(b, p, lvl);
          this.beginBossTelegraph(b, p, lvl, nextAction);
        }
      } else if (b.state === 'telegraph') {
        b.moving = false;
        b.stateTimer -= dt;
        if (isFlyer && b.action !== 'seraph_barrage') {
          const hoverY = GROUND_Y - b.height - (lvl.id === 5 ? 66 : 44);
          b.y += (hoverY - b.y) * Math.min(1, dt * 6);
        }
        if (b.stateTimer <= 0) {
          this.executeBossAction(b, p, lvl);
        }
      } else if (b.state === 'active') {
        this.updateBossActive(dt, b, p, lvl);
        b.moving = Math.abs(b.vx || 0) > 12 || !b.onGround;
      } else if (b.state === 'recover') {
        b.shielded = false;
        b.vx *= Math.pow(0.05, dt);
        b.x = this.clampBossX(lvl, b.x + b.vx * dt);
        b.moving = Math.abs(b.vx || 0) > 12;
        if (!isFlyer) {
          if (b.y < GROUND_Y - b.height) {
            b.vy += 1280 * dt;
            b.y = Math.min(GROUND_Y - b.height, b.y + b.vy * dt);
          } else {
            b.y = GROUND_Y - b.height;
            b.vy = 0;
          }
        } else if (lvl.id === 5 && b.action === 'dive_swoop') {
          // Stay perched low during dive_swoop recovery so melee players can punish
          const perchY = GROUND_Y - b.height - 4;
          b.y += (perchY - b.y) * Math.min(1, dt * 8);
        } else if (lvl.id === 7 && b.phase >= 2 && b.action === 'seraph_barrage') {
          const lowY = GROUND_Y - b.height - 10;
          b.y += (lowY - b.y) * Math.min(1, dt * 6);
        }
        b.stateTimer -= dt;
        if (b.stateTimer <= 0) {
          b.state = 'idle';
          b.stateTimer = b.phase >= 2 ? 0.36 : 0.56;
          if (lvl.id === 6) b.shielded = true;
        }
      }

      // Level 1 Marrow-Maw drips live ectoplasmic slime onto the ground as it stalks
      if (lvl.id === 1 && this.particles.length < 180) {
        b.dripTimer = (b.dripTimer || 0) - dt;
        if (b.dripTimer <= 0) {
          b.dripTimer = b.moving ? 0.16 : 0.28;
          const isBright = Math.random() > 0.45;
          this.particles.push({
            x: b.x + (Math.random() - 0.5) * 44,
            y: b.y + 50 + Math.random() * 34,
            vx: (b.vx || 0) * 0.15 + (Math.random() - 0.5) * 10,
            vy: 32 + Math.random() * 24,
            gravity: 340,
            w: 2,
            h: 4,
            size: 2,
            splatOnGround: true,
            splatW: 5 + Math.floor(Math.random() * 4),
            color: isBright ? '#2dd4bf' : '#14b8a6',
            life: 0.9,
            maxLife: 0.9
          });
        }
      }

      // Boss body collision with Johnathan (2-tier torso/head hurtbox so single-jump stays unsafe while accurate double-jumps clear)
      const hb = this.getPlayerHurtbox();
      const dx = Math.abs(b.x - p.x);
      const hitTorso = dx < b.width * 0.44 && b.y + b.height > hb.top && b.y + 32 < hb.bottom;
      const hitHead = dx < b.width * 0.25 && b.y + 32 >= hb.top && b.y < hb.bottom;
      if (hitTorso || hitHead) {
        this.hurtPlayer();
      }
    }

    updateParticles(dt) {
      const pts = this.particles;
      let pWrite = 0;
      for (let i = 0; i < pts.length; i++) {
        const pt = pts[i];
        pt.life -= dt;
        if (pt.life <= 0) continue;
        if (pt.splatOnGround) {
          if (!pt.splatted) {
            pt.x += pt.vx * dt;
            pt.y += pt.vy * dt;
            pt.vy += (pt.gravity || 400) * dt;
            if (pt.y >= GROUND_Y - 2) {
              pt.y = GROUND_Y - 2;
              pt.vx = 0;
              pt.vy = 0;
              pt.splatted = true;
              pt.life = Math.min(pt.life, 0.72);
              pt.maxLife = 0.72;
              pt.w = pt.splatW || 6;
              pt.h = 2;
            }
          }
        } else {
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.vy += 400 * dt;
        }
        pts[pWrite++] = pt;
      }
      pts.length = pWrite;

      const fts = this.floatingTexts;
      let fWrite = 0;
      for (let i = 0; i < fts.length; i++) {
        const ft = fts[i];
        ft.life -= dt;
        if (ft.life <= 0) continue;
        ft.y -= 28 * dt;
        fts[fWrite++] = ft;
      }
      fts.length = fWrite;
    }

    renderTitleBackdrop(ctx) {
      const lvl = window.GAME_LEVELS[0];
      const t = this.elapsed;
      const cycle = 11.5;
      const p = (t % cycle) / cycle;

      // Option 2 Attract Mode: hero runs Stage 1 (0..1160px), leaps pit at x=730..802, and slays zombies on solid ground
      const heroX = 120 + p * 1040;
      const camX = Math.round(Math.max(0, heroX - 210));
      let heroY = GROUND_Y - 48;
      let jumping = false;
      let doubleJumped = false;
      let heroVy = 0;

      if (heroX >= 690 && heroX <= 835) {
        jumping = true;
        const jp = (heroX - 690) / 145;
        doubleJumped = jp > 0.45;
        heroVy = jp < 0.5 ? -180 : 120;
        heroY -= Math.sin(jp * Math.PI) * 96;
      }

      const throwingFirst = p >= 0.22 && p <= 0.24;
      const throwingSecond = p >= 0.70 && p <= 0.72;
      const isThrowing = !jumping && (throwingFirst || throwingSecond);

      if (!this._titleMock) {
        const z1Arch = lvl.enemies[0];
        const z2Arch = lvl.enemies[1] || z1Arch;
        const crowArch = lvl.enemies.find((e) => e.behavior === 'swoop') || lvl.enemies[lvl.enemies.length - 1];
        this._titleMock = {
          z1: { ...z1Arch, x: 0, y: GROUND_Y - z1Arch.height, dir: -1, frame: 0.1 },
          z2: { ...z2Arch, x: 0, y: GROUND_Y - z2Arch.height, dir: -1, frame: 0.45 },
          crow: crowArch ? { ...crowArch, x: 0, y: 148, dir: -1, frame: 0.25 } : null,
          proj: { weapon: 'crucifix', x: 0, y: GROUND_Y - 28, vx: 240, vy: 0 },
          hero: {
            x: 0,
            y: 0,
            dir: 1,
            vy: 0,
            onGround: true,
            doubleJumped: false,
            hero: 'johnathan',
            armor: 'iron',
            weapon: 'crucifix',
            fireCooldown: 0,
            state: 'walk',
            aim: 'right',
            moving: true
          }
        };
      }
      const tm = this._titleMock;

      window.SpriteRenderer.drawParallaxBackground(ctx, W, H, camX, lvl, t, lvl.platforms, lvl.pits);
      ctx.save();
      ctx.translate(-camX, 0);

      // Encounter 1 & 2: zombies stay strictly on solid ground (left or right of the x=730..802 pit)
      if (p < 0.288) {
        tm.z1.x = 650 - p * 340;
        window.SpriteRenderer.drawEnemy(ctx, tm.z1, 1, t);
      } else if (p < 0.34) {
        const sp = (p - 0.288) / 0.052;
        ctx.fillStyle = '#90e0ef';
        ctx.globalAlpha = 1 - sp;
        for (let i = 0; i < 6; i++) {
          const ang = (Math.PI * 2 * i) / 6;
          ctx.fillRect(552 + Math.cos(ang) * sp * 22, GROUND_Y - 24 + Math.sin(ang) * sp * 22, 3, 3);
        }
        ctx.globalAlpha = 1;
      }

      if (p >= 0.54 && p < 0.765) {
        tm.z2.x = 1120 - (p - 0.54) * cycle * 30;
        window.SpriteRenderer.drawEnemy(ctx, tm.z2, 1, t);
      } else if (p >= 0.765 && p < 0.82) {
        const sp = (p - 0.765) / 0.055;
        ctx.fillStyle = '#90e0ef';
        ctx.globalAlpha = 1 - sp;
        for (let i = 0; i < 6; i++) {
          const ang = (Math.PI * 2 * i) / 6;
          ctx.fillRect(1042 + Math.cos(ang) * sp * 22, GROUND_Y - 24 + Math.sin(ang) * sp * 22, 3, 3);
        }
        ctx.globalAlpha = 1;
      }

      // Swooping night crow across the moonlit sky
      if (tm.crow) {
        tm.crow.x = camX + 840 - ((t * 78) % 980);
        tm.crow.y = 148 + Math.sin(t * 3.4) * 20;
        window.SpriteRenderer.drawEnemy(ctx, tm.crow, 1, t);
      }

      // Spinning crucifix throws anchored to launch position so they cleanly intercept each zombie
      if (p >= 0.22 && p < 0.288) {
        const dtProj = (p - 0.22) * cycle;
        const launchX = 120 + 0.22 * 1040 + 16;
        tm.proj.x = launchX + dtProj * 240;
        window.SpriteRenderer.drawProjectile(ctx, tm.proj, t);
      } else if (p >= 0.70 && p < 0.765) {
        const dtProj = (p - 0.70) * cycle;
        const launchX = 120 + 0.70 * 1040 + 16;
        tm.proj.x = launchX + dtProj * 240;
        window.SpriteRenderer.drawProjectile(ctx, tm.proj, t);
      }

      tm.hero.x = heroX;
      tm.hero.y = heroY;
      tm.hero.vy = heroVy;
      tm.hero.onGround = !jumping;
      tm.hero.doubleJumped = doubleJumped;
      tm.hero.hero = this.options.hero || 'johnathan';
      tm.hero.armor = this.options.armor || 'iron';
      tm.hero.fireCooldown = isThrowing ? 0.16 : 0;
      tm.hero.state = doubleJumped ? 'doublejump' : jumping ? 'jump' : isThrowing ? 'attack' : 'walk';
      tm.hero.moving = !jumping;
      window.SpriteRenderer.drawJohnathan(ctx, tm.hero, t);

      ctx.restore();
      window.SpriteRenderer.drawForegroundWeather(ctx, W, H, camX, lvl, t);

      // Gentle crossfade veil at attract-loop wrap so restarting at x=120 feels seamless
      const seamFade = p < 0.04 ? 1 - p / 0.04 : p > 0.96 ? (p - 0.96) / 0.04 : 0;
      if (seamFade > 0.01) {
        ctx.save();
        ctx.fillStyle = `rgba(4, 6, 14, ${(seamFade * 0.85).toFixed(3)})`;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      }
    }

    drawMurdochSprite(ctx, mx, my, alpha = 1) {
      if (alpha <= 0.01) return;
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = Math.min(1, alpha);
      // 16-bit Deacon Murdoch (draped violet clerical robe, cowl, glowing emerald eyes & silver collar)
      // Outer dark silhouette
      ctx.fillStyle = '#07040f';
      ctx.fillRect(mx - 13, my - 39, 26, 39);
      ctx.fillRect(mx - 11, my - 49, 22, 13);
      ctx.fillRect(mx - 7, my - 55, 14, 7);
      // Draped robe folds
      ctx.fillStyle = '#2e1065';
      ctx.fillRect(mx - 12, my - 38, 24, 38);
      ctx.fillStyle = '#4c1d95';
      ctx.fillRect(mx - 10, my - 37, 16, 37);
      ctx.fillStyle = '#7e22ce';
      ctx.fillRect(mx - 8, my - 36, 5, 34);
      ctx.fillRect(mx - 1, my - 34, 4, 32);
      // Hooded cowl & dark visage
      ctx.fillStyle = '#3b0764';
      ctx.fillRect(mx - 10, my - 48, 20, 12);
      ctx.fillStyle = '#6b21a8';
      ctx.fillRect(mx - 9, my - 48, 13, 3);
      ctx.fillRect(mx - 6, my - 54, 12, 6);
      ctx.fillStyle = '#9333ea';
      ctx.fillRect(mx - 5, my - 54, 8, 2);
      // Shadowed face & glowing emerald eyes
      ctx.fillStyle = '#050810';
      ctx.fillRect(mx - 5, my - 44, 11, 10);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(mx, my - 41, 3, 2);
      ctx.fillRect(mx + 5, my - 41, 3, 2);
      ctx.fillStyle = '#a7f3d0';
      ctx.fillRect(mx, my - 41, 1, 1);
      ctx.fillRect(mx + 5, my - 41, 1, 1);
      // Silver clerical collar & gold cross pin
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(mx - 6, my - 33, 12, 3);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(mx - 5, my - 33, 10, 2);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(mx, my - 29, 2, 6);
      ctx.fillRect(mx - 2, my - 27, 6, 2);
      ctx.restore();
    }

    getThroneRoomAssets() {
      if (this._throneAssets) return this._throneAssets;

      const hash = (x, y) => {
        const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
        return n - Math.floor(n);
      };
      const mk = (w, h) => {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const g = c.getContext('2d');
        g.imageSmoothingEnabled = false;
        return { c, g };
      };
      const paintAshlar = (g, x, y, w, h, cols, seed = 1, stoneH = 20, stoneW = 38) => {
        g.fillStyle = cols.mortar;
        g.fillRect(x, y, w, h);
        const rows = Math.ceil(h / stoneH);
        for (let r = 0; r < rows; r++) {
          const sy = y + r * stoneH;
          const sh = Math.min(stoneH - 1, y + h - sy);
          const off = (r % 2) * Math.floor(stoneW / 2);
          for (let lx = -off; lx < w; lx += stoneW) {
            const sx = Math.max(x, x + lx);
            const sw = Math.min(x + w, x + lx + stoneW - 1) - sx;
            if (sw <= 1 || sh <= 1) continue;
            const n = hash(r * 13 + seed, lx * 0.25);
            g.fillStyle = n > 0.72 ? cols.light : n > 0.3 ? cols.mid : cols.dark;
            g.fillRect(sx, sy, sw, sh);
            if (n > 0.45) {
              g.fillStyle = cols.rim;
              g.fillRect(sx, sy, sw, 1);
            }
          }
        }
      };

      const buildSceneCanvas = (corrupt) => {
        const { c, g } = mk(W, H);
        const floorY = GROUND_Y;
        const wallPal = corrupt
          ? { mortar: '#020907', dark: '#051510', mid: '#092219', light: '#0f3024', rim: '#164534' }
          : { mortar: '#06050d', dark: '#0f0c1a', mid: '#171329', light: '#211c3a', rim: '#2e274f' };
        const trimDark = corrupt ? '#03100b' : '#0a0814';
        const trimMid = corrupt ? '#103326' : '#262040';
        const trimHi = corrupt ? '#1f5742' : '#43386b';
        const goldD = corrupt ? '#064e3b' : '#78350f';
        const goldM = corrupt ? '#10b981' : '#d97706';
        const goldH = corrupt ? '#6ee7b7' : '#fde047';

        // 1. Clean Faceted Polygonal Cathedral Sanctuary Nave & Blind Gothic Dado Arcading
        paintAshlar(g, 0, 0, W, floorY, wallPal, 7, 20, 40);
        g.fillStyle = trimDark;
        g.fillRect(0, floorY - 62, W, 62);
        g.fillStyle = trimMid;
        g.fillRect(0, floorY - 62, W, 4);
        g.fillStyle = trimHi;
        g.fillRect(0, floorY - 62, W, 1);
        for (let dx = 10; dx < W; dx += 28) {
          g.fillStyle = wallPal.dark;
          g.beginPath();
          g.moveTo(dx, floorY - 10);
          g.lineTo(dx, floorY - 44);
          g.lineTo(dx + 9, floorY - 54);
          g.lineTo(dx + 18, floorY - 44);
          g.lineTo(dx + 18, floorY - 10);
          g.closePath();
          g.fill();
          g.fillStyle = trimMid;
          g.beginPath();
          g.moveTo(dx + 2, floorY - 10);
          g.lineTo(dx + 2, floorY - 43);
          g.lineTo(dx + 9, floorY - 50);
          g.lineTo(dx + 16, floorY - 43);
          g.lineTo(dx + 16, floorY - 10);
          g.closePath();
          g.fill();
        }

        // 2. Clean Polygonal Ribbed Gothic Vaulted Ceiling & Keystones
        g.fillStyle = trimDark;
        g.fillRect(0, 0, W, 32);
        g.fillStyle = trimMid;
        g.fillRect(0, 30, W, 4);
        g.fillStyle = trimHi;
        g.fillRect(0, 30, W, 1);

        const pillarXs = [36, 178, 380, 548, 744];
        for (let i = 0; i < pillarXs.length - 1; i++) {
          const xA = pillarXs[i] + 14;
          const xB = pillarXs[i + 1] + 10;
          const mid = Math.round((xA + xB) / 2);
          g.fillStyle = trimDark;
          g.beginPath();
          g.moveTo(xA, 28);
          g.lineTo(xB, 28);
          g.lineTo(xB, 72);
          g.lineTo(mid, 34);
          g.lineTo(xA, 72);
          g.closePath();
          g.fill();
          g.fillStyle = trimMid;
          g.beginPath();
          g.moveTo(xA, 28);
          g.lineTo(xB, 28);
          g.lineTo(xB, 64);
          g.lineTo(mid, 31);
          g.lineTo(xA, 64);
          g.closePath();
          g.fill();
          g.strokeStyle = trimHi;
          g.lineWidth = 2;
          g.beginPath();
          g.moveTo(xA, 64);
          g.lineTo(mid, 31);
          g.lineTo(xB, 64);
          g.stroke();

          // Carved gilded polygonal vault boss / keystone
          g.fillStyle = goldD;
          g.beginPath();
          g.moveTo(mid, 22);
          g.lineTo(mid + 7, 30);
          g.lineTo(mid, 38);
          g.lineTo(mid - 7, 30);
          g.closePath();
          g.fill();
          g.fillStyle = goldM;
          g.fillRect(mid - 4, 26, 8, 8);
          g.fillStyle = goldH;
          g.fillRect(mid - 1, 26, 2, 8);
          g.fillRect(mid - 3, 29, 6, 2);
        }

        // 3. Clean Geometric Faceted Stained-Glass Lancet Windows
        const drawLancet16 = (wx, wy) => {
          // Pointed stone jamb polygon & splayed hood-mould
          g.fillStyle = trimDark;
          g.beginPath();
          g.moveTo(wx - 8, wy + 144);
          g.lineTo(wx - 8, wy - 8);
          g.lineTo(wx + 24, wy - 38);
          g.lineTo(wx + 56, wy - 8);
          g.lineTo(wx + 56, wy + 144);
          g.closePath();
          g.fill();
          g.strokeStyle = trimHi;
          g.lineWidth = 2;
          g.beginPath();
          g.moveTo(wx - 7, wy + 144);
          g.lineTo(wx - 7, wy - 8);
          g.lineTo(wx + 24, wy - 37);
          g.stroke();

          const panes = corrupt
            ? ['#064e3b', '#047857', '#10b981', '#059669']
            : ['#1e3a8a', '#991b1b', '#d97706', '#2563eb'];
          const paneHi = corrupt ? '#6ee7b7' : '#fef08a';
          g.fillStyle = '#04070d';
          g.beginPath();
          g.moveTo(wx - 2, wy + 138);
          g.lineTo(wx - 2, wy - 2);
          g.lineTo(wx + 24, wy - 26);
          g.lineTo(wx + 50, wy - 2);
          g.lineTo(wx + 50, wy + 138);
          g.closePath();
          g.fill();

          // Faceted glass panes inside pointed arch
          for (let py = 0; py < 126; py += 16) {
            for (let px = 0; px < 48; px += 12) {
              const idx = ((px / 12 + py / 16) | 0) % panes.length;
              g.fillStyle = panes[idx];
              g.fillRect(wx + px + 1, wy + py + 1, 10, 14);
              g.fillStyle = paneHi;
              g.globalAlpha = 0.24;
              g.beginPath();
              g.moveTo(wx + px + 1, wy + py + 1);
              g.lineTo(wx + px + 10, wy + py + 1);
              g.lineTo(wx + px + 1, wy + py + 10);
              g.closePath();
              g.fill();
              g.globalAlpha = 1;
            }
          }
          // Geometric rose tracery medallion & lead mullions
          g.fillStyle = goldM;
          g.beginPath();
          g.arc(wx + 24, wy - 10, 9, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = paneHi;
          g.beginPath();
          g.arc(wx + 24, wy - 10, 5, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = '#070a12';
          g.fillRect(wx + 22, wy - 22, 4, 158);
          g.fillRect(wx - 2, wy + 54, 52, 3);
          g.fillRect(wx - 2, wy + 104, 52, 3);
        };
        drawLancet16(212, 74);
        drawLancet16(302, 74);

        // 4. Clean Faceted Gothic Columns with Carved Capitals & Plinths
        pillarXs.forEach((px) => {
          g.fillStyle = trimDark;
          g.fillRect(px, 0, 26, floorY);
          g.fillStyle = wallPal.mid;
          g.fillRect(px + 2, 0, 22, floorY);
          // Clean faceted vertical shadow/highlight bands
          g.fillStyle = trimHi;
          g.fillRect(px + 3, 0, 4, floorY);
          g.fillStyle = wallPal.light;
          g.fillRect(px + 9, 0, 5, floorY);
          g.fillStyle = wallPal.dark;
          g.fillRect(px + 16, 0, 8, floorY);
          // Beveled gothic capital & stepped plinth
          g.fillStyle = trimDark;
          g.fillRect(px - 5, 32, 36, 14);
          g.fillRect(px - 6, floorY - 18, 38, 18);
          g.fillStyle = trimMid;
          g.fillRect(px - 4, 34, 34, 9);
          g.fillRect(px - 5, floorY - 16, 36, 14);
          g.fillStyle = trimHi;
          g.fillRect(px - 4, 34, 34, 2);
          g.fillRect(px - 5, floorY - 16, 36, 2);
          g.fillStyle = goldM;
          g.fillRect(px + 2, 43, 22, 2);
        });

        // 5. Crisp Polygonal Draped Sanctuary Banners (Scottish Saltire & Cross Banners)
        const drawBanner16 = (bx, by, bw, bh, kind) => {
          const fD = kind === 'scottish' ? (corrupt ? '#052420' : '#172554') : (corrupt ? '#03291e' : '#581212');
          const fM = kind === 'scottish' ? (corrupt ? '#0a3d35' : '#1d4ed8') : (corrupt ? '#064e3b' : '#991b1b');
          const fL = kind === 'scottish' ? (corrupt ? '#115e52' : '#3b82f6') : (corrupt ? '#047857' : '#dc2626');
          // Chains & gilded crossbar with faceted finials
          g.fillStyle = '#334155';
          g.fillRect(bx + 4, by - 14, 2, 14);
          g.fillRect(bx + bw - 6, by - 14, 2, 14);
          g.fillStyle = goldD;
          g.fillRect(bx - 5, by - 3, bw + 10, 4);
          g.fillStyle = goldH;
          g.fillRect(bx - 5, by - 3, bw + 10, 1);
          g.fillRect(bx - 7, by - 4, 4, 6);
          g.fillRect(bx + bw + 3, by - 4, 4, 6);

          // Crisp swallowtail polygonal cloth banner with flat-shaded vertical pleats
          const midX = bx + bw * 0.5;
          g.fillStyle = fM;
          g.beginPath();
          g.moveTo(bx, by + 1);
          g.lineTo(bx + bw, by + 1);
          g.lineTo(bx + bw, by + bh);
          g.lineTo(midX, by + bh - 12);
          g.lineTo(bx, by + bh);
          g.closePath();
          g.fill();

          // Clean angled fold highlights & shadows
          g.fillStyle = fL;
          g.fillRect(bx + 3, by + 2, Math.floor(bw * 0.24), bh - 6);
          g.fillStyle = fD;
          g.fillRect(bx + bw - Math.floor(bw * 0.28), by + 2, Math.floor(bw * 0.24), bh - 6);

          if (kind === 'scottish') {
            const saltCol = corrupt ? '#99f6e4' : '#f8fafc';
            const saltSh = corrupt ? '#5eead4' : '#cbd5e1';
            const pad = 5;
            const yBot = by + bh - 22;
            g.strokeStyle = saltSh;
            g.lineWidth = 5;
            g.beginPath();
            g.moveTo(bx + pad + 1, by + 11);
            g.lineTo(bx + bw - pad + 1, yBot + 1);
            g.moveTo(bx + bw - pad + 1, by + 11);
            g.lineTo(bx + pad + 1, yBot + 1);
            g.stroke();
            g.strokeStyle = saltCol;
            g.lineWidth = 4;
            g.beginPath();
            g.moveTo(bx + pad, by + 10);
            g.lineTo(bx + bw - pad, yBot);
            g.moveTo(bx + bw - pad, by + 10);
            g.lineTo(bx + pad, yBot);
            g.stroke();
          } else {
            const cx = Math.round(midX);
            g.fillStyle = goldD;
            g.fillRect(cx - 2, by + 17, 5, bh - 46);
            g.fillRect(cx - Math.floor(bw * 0.32), by + 29, Math.floor(bw * 0.64), 5);
            g.fillStyle = goldH;
            g.fillRect(cx - 1, by + 17, 3, bh - 47);
            g.fillRect(cx - Math.floor(bw * 0.32), by + 29, Math.floor(bw * 0.64) - 1, 3);
          }

          g.fillStyle = goldM;
          g.fillRect(bx, by + 1, 2, bh - 2);
          g.fillRect(bx + bw - 2, by + 1, 2, bh - 2);
          g.fillRect(bx, by + 1, bw, 2);
        };
        drawBanner16(414, 48, 42, 114, 'scottish');
        drawBanner16(580, 48, 32, 100, 'cross');
        drawBanner16(700, 48, 32, 100, 'cross');

        // 6. Left Sanctuary Oak Portal (Beveled Polygonal Stone Archway) & Crypt Alcove
        const doorX = 68;
        const doorW = 88;
        const doorTop = floorY - 168;
        paintAshlar(g, doorX - 14, doorTop - 22, doorW + 28, 190, { mortar: trimDark, dark: trimMid, mid: trimMid, light: trimHi, rim: trimHi }, 21, 18, 26);
        g.fillStyle = '#090d16';
        g.fillRect(doorX, doorTop, doorW, 168);
        g.fillStyle = '#1e293b';
        g.fillRect(doorX + 6, doorTop + 6, doorW - 12, 162);
        g.fillStyle = '#334155';
        g.fillRect(doorX + 14, doorTop + 20, doorW - 28, 148);
        g.fillStyle = '#475569';
        g.fillRect(doorX + 14, doorTop + 132, doorW - 28, 36);
        g.fillStyle = '#361402';
        g.fillRect(doorX, doorTop, 7, 168);
        g.fillRect(doorX + doorW - 7, doorTop, 7, 168);
        g.fillStyle = '#6b2e0a';
        g.fillRect(doorX + 5, doorTop, 2, 168);
        g.fillRect(doorX + doorW - 7, doorTop, 2, 168);

        // Pointed Gothic Crypt Alcove beside the altar dais
        g.fillStyle = trimDark;
        g.beginPath();
        g.moveTo(462, floorY);
        g.lineTo(462, floorY - 118);
        g.lineTo(502, floorY - 144);
        g.lineTo(542, floorY - 118);
        g.lineTo(542, floorY);
        g.closePath();
        g.fill();
        g.fillStyle = '#030806';
        g.beginPath();
        g.moveTo(470, floorY);
        g.lineTo(470, floorY - 114);
        g.lineTo(502, floorY - 135);
        g.lineTo(534, floorY - 114);
        g.lineTo(534, floorY);
        g.closePath();
        g.fill();
        g.strokeStyle = trimHi;
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(468, floorY);
        g.lineTo(468, floorY - 116);
        g.lineTo(502, floorY - 138);
        g.stroke();

        // 7. Clean Polygonal Cathedral Flagstones & Ceremonial Runner Carpet
        paintAshlar(g, 0, floorY, W, H - floorY, { mortar: '#05070e', dark: corrupt ? '#061711' : '#101524', mid: corrupt ? '#0b261c' : '#182036', light: corrupt ? '#12382b' : '#232e4a', rim: corrupt ? '#1f5744' : '#394970' }, 31, 18, 40);
        g.fillStyle = corrupt ? '#0b3828' : '#7f1d1d';
        g.fillRect(72, floorY + 2, 650, 15);
        g.fillStyle = corrupt ? '#114f38' : '#991b1b';
        g.fillRect(72, floorY + 4, 650, 11);
        g.fillStyle = goldM;
        g.fillRect(72, floorY + 2, 650, 2);
        g.fillRect(72, floorY + 15, 650, 2);

        // 8. 4-Step Beveled Stone Altar Dais & Clean Faceted Gothic High Throne at tx = 656
        const tx = 656;
        for (let s = 0; s < 4; s++) {
          const halfW = 76 - s * 11;
          const sx = tx - halfW;
          const sw = halfW * 2;
          const sy = floorY - (s + 1) * 10;
          g.fillStyle = wallPal.dark;
          g.fillRect(sx, sy, sw, 10);
          g.fillStyle = trimMid;
          g.fillRect(sx + 1, sy + 1, sw - 2, 8);
          g.fillStyle = trimHi;
          g.fillRect(sx, sy, sw, 2);
          g.fillStyle = corrupt ? '#0b3828' : '#991b1b';
          g.fillRect(tx - 18, sy + 2, 36, 8);
          g.fillStyle = goldM;
          g.fillRect(tx - 18, sy + 2, 36, 1);
        }

        const ty = floorY - 40;
        g.fillStyle = '#09070f';
        g.fillRect(tx - 34, ty - 116, 68, 116);
        g.fillStyle = trimMid;
        g.fillRect(tx - 31, ty - 114, 62, 114);
        g.fillStyle = corrupt ? '#053b2b' : '#7f1d1d';
        g.fillRect(tx - 22, ty - 104, 44, 92);
        g.fillStyle = corrupt ? '#096348' : '#991b1b';
        g.fillRect(tx - 16, ty - 98, 32, 76);
        // Clean faceted diamond tufting across throne cushion
        g.fillStyle = goldD;
        for (let qy = ty - 92; qy < ty - 34; qy += 14) {
          for (let qx = tx - 10; qx <= tx + 10; qx += 10) {
            g.beginPath();
            g.moveTo(qx + 1, qy - 2);
            g.lineTo(qx + 3, qy);
            g.lineTo(qx + 1, qy + 2);
            g.lineTo(qx - 1, qy);
            g.closePath();
            g.fill();
          }
        }
        // Flanking spires & triangular gothic finials
        g.fillStyle = trimMid;
        g.fillRect(tx - 36, ty - 122, 12, 122);
        g.fillRect(tx + 24, ty - 122, 12, 122);
        g.fillStyle = trimHi;
        g.fillRect(tx - 35, ty - 122, 3, 122);
        g.fillRect(tx + 25, ty - 122, 3, 122);
        [tx - 30, tx + 30].forEach((fx) => {
          g.fillStyle = trimHi;
          g.beginPath();
          g.moveTo(fx - 5, ty - 122);
          g.lineTo(fx, ty - 135);
          g.lineTo(fx + 5, ty - 122);
          g.closePath();
          g.fill();
          g.fillStyle = goldH;
          g.fillRect(fx - 1, ty - 140, 2, 7);
        });
        // Pointed gothic canopy arch crest & central cabochon
        g.fillStyle = trimMid;
        g.beginPath();
        g.moveTo(tx - 24, ty - 108);
        g.lineTo(tx - 24, ty - 120);
        g.lineTo(tx, ty - 138);
        g.lineTo(tx + 24, ty - 120);
        g.lineTo(tx + 24, ty - 108);
        g.closePath();
        g.fill();
        g.fillStyle = goldM;
        g.fillRect(tx - 22, ty - 118, 44, 2);
        g.fillStyle = goldH;
        g.fillRect(tx - 1, ty - 134, 2, 12);
        g.fillRect(tx - 6, ty - 129, 12, 3);
        g.fillStyle = corrupt ? '#34d399' : '#38bdf8';
        g.fillRect(tx - 2, ty - 123, 4, 4);
        // Gilded armrests
        g.fillStyle = goldD;
        g.fillRect(tx - 35, ty - 34, 13, 9);
        g.fillRect(tx + 22, ty - 34, 13, 9);
        g.fillStyle = goldH;
        g.fillRect(tx - 36, ty - 35, 14, 3);
        g.fillRect(tx + 22, ty - 35, 14, 3);

        return c;
      };

      const buildMalachiSprite = (corrupt, blink) => {
        const { c, g } = mk(110, 140);
        const mx = 55;
        const my = 132;
        const eyeCol = corrupt ? '#34d399' : '#0f172a';
        const jewelCol = corrupt ? '#34d399' : '#ef4444';

        // Crimson-and-Gold Layered Cope & White Pleated Alb
        g.fillStyle = '#07040b';
        g.fillRect(mx - 22, my - 58, 44, 58);
        g.fillStyle = '#7f1d1d';
        g.fillRect(mx - 21, my - 56, 42, 54);
        g.fillStyle = '#b91c1c';
        g.fillRect(mx - 17, my - 54, 34, 48);
        g.fillStyle = '#dc2626';
        g.fillRect(mx - 14, my - 52, 8, 42);
        g.fillStyle = '#e2e8f0';
        g.fillRect(mx - 8, my - 54, 16, 49);
        g.fillStyle = '#ffffff';
        g.fillRect(mx - 5, my - 53, 10, 47);

        // Ermine-trimmed crimson mozzetta capelet + shoulder highlight
        g.fillStyle = '#991b1b';
        g.fillRect(mx - 20, my - 58, 40, 14);
        g.fillStyle = '#dc2626';
        g.fillRect(mx - 18, my - 57, 36, 4);
        g.fillStyle = '#f8fafc';
        g.fillRect(mx - 20, my - 45, 40, 3);
        g.fillStyle = '#0f172a';
        for (let ex = -16; ex <= 16; ex += 6) g.fillRect(mx + ex, my - 44, 2, 2);

        // Embroidered golden orphreys + hem filigree
        g.fillStyle = '#b45309';
        g.fillRect(mx - 10, my - 54, 4, 48);
        g.fillRect(mx + 6, my - 54, 4, 48);
        g.fillStyle = '#fbbf24';
        g.fillRect(mx - 9, my - 54, 2, 48);
        g.fillRect(mx + 7, my - 54, 2, 48);
        g.fillStyle = '#fde047';
        g.fillRect(mx - 21, my - 6, 42, 4);

        // Jewelled pectoral cross & collar morse
        g.fillStyle = '#fbbf24';
        g.fillRect(mx - 1, my - 44, 2, 11);
        g.fillRect(mx - 4, my - 41, 8, 2);
        g.fillStyle = jewelCol;
        g.fillRect(mx - 1, my - 41, 2, 2);
        g.fillStyle = '#fde047';
        g.fillRect(mx - 4, my - 56, 8, 5);
        g.fillStyle = jewelCol;
        g.fillRect(mx - 1, my - 55, 2, 3);

        // Shaded noble face, silver eyebrows & layered beard
        g.fillStyle = '#f4a978';
        g.fillRect(mx - 8, my - 73, 16, 15);
        g.fillStyle = '#fed7aa';
        g.fillRect(mx - 6, my - 72, 12, 13);
        g.fillStyle = '#cbd5e1';
        g.fillRect(mx - 8, my - 62, 16, 12);
        g.fillStyle = '#f8fafc';
        g.fillRect(mx - 6, my - 61, 12, 10);
        g.fillStyle = '#e2e8f0';
        g.fillRect(mx - 6, my - 71, 4, 2);
        g.fillRect(mx + 2, my - 71, 4, 2);
        if (blink) {
          g.fillStyle = '#92400e';
          g.fillRect(mx - 5, my - 66, 3, 1);
          g.fillRect(mx + 2, my - 66, 3, 1);
        } else {
          g.fillStyle = eyeCol;
          g.fillRect(mx - 5, my - 68, 3, 3);
          g.fillRect(mx + 2, my - 68, 3, 3);
          if (corrupt) {
            g.fillStyle = '#ffffff';
            g.fillRect(mx - 4, my - 67, 1, 1);
            g.fillRect(mx + 3, my - 67, 1, 1);
          }
        }

        // Tall Ornate Mitre with filigree & crimson lappets
        g.fillStyle = '#450a0a';
        g.fillRect(mx - 10, my - 88, 20, 15);
        g.fillRect(mx - 7, my - 97, 14, 10);
        g.fillRect(mx - 3, my - 103, 6, 6);
        g.fillStyle = '#991b1b';
        g.fillRect(mx - 9, my - 87, 18, 13);
        g.fillRect(mx - 6, my - 96, 12, 9);
        g.fillStyle = '#fbbf24';
        g.fillRect(mx - 10, my - 77, 20, 3);
        g.fillRect(mx - 1, my - 102, 2, 25);
        g.fillRect(mx - 6, my - 88, 12, 3);
        g.fillStyle = '#fef08a';
        g.fillRect(mx - 9, my - 77, 18, 1);
        g.fillStyle = jewelCol;
        g.fillRect(mx - 1, my - 88, 2, 3);
        g.fillStyle = '#b91c1c';
        g.fillRect(mx - 11, my - 72, 3, 13);
        g.fillRect(mx + 8, my - 72, 3, 13);
        g.fillStyle = '#fbbf24';
        g.fillRect(mx - 11, my - 60, 3, 2);
        g.fillRect(mx + 8, my - 60, 3, 2);

        return { c, mx, my };
      };

      this._throneAssets = {
        baseBg: buildSceneCanvas(false),
        corruptBg: buildSceneCanvas(true),
        malachiBase: buildMalachiSprite(false, false),
        malachiBlink: buildMalachiSprite(false, true),
        malachiCorrupt: buildMalachiSprite(true, false),
        malachiCorruptBlink: buildMalachiSprite(true, true)
      };
      return this._throneAssets;
    }

    renderThroneRoomScene(ctx, cs) {
      const floorY = GROUND_Y;
      const emerald = Math.max(0, Math.min(1, cs.emeraldShift || 0));
      const t = this.elapsed;
      const flicker = Math.floor(t * 9) % 4;
      const fShift = flicker % 2 === 0 ? -1 : 1;

      const mixHex = (a, b, k) => {
        if (k <= 0) return a;
        if (k >= 1) return b;
        const pa = parseInt(a.slice(1), 16);
        const pb = parseInt(b.slice(1), 16);
        const r = Math.round(((pa >> 16) & 255) + (((pb >> 16) & 255) - ((pa >> 16) & 255)) * k);
        const g = Math.round(((pa >> 8) & 255) + (((pb >> 8) & 255) - ((pa >> 8) & 255)) * k);
        const bl = Math.round((pa & 255) + ((pb & 255) - (pa & 255)) * k);
        return `rgb(${r},${g},${bl})`;
      };

      const warmGlow = getCachedGlowSprite('prologueWarm', 48, [
        [0, 'rgba(253, 224, 71, 1)'],
        [0.45, 'rgba(249, 115, 22, 0.48)'],
        [1, 'rgba(249, 115, 22, 0)']
      ]);
      const emeraldGlow = getCachedGlowSprite('prologueEmerald', 48, [
        [0, 'rgba(110, 231, 183, 1)'],
        [0.45, 'rgba(16, 185, 129, 0.48)'],
        [1, 'rgba(16, 185, 129, 0)']
      ]);
      const drawCircularGlow = (gx, gy, baseR, seed, emeraldRatio, intensity = 1) => {
        const wave =
          Math.sin(t * (5.6 + (seed % 5) * 0.65) + seed * 1.9) * 0.55 +
          Math.cos(t * (8.9 + (seed % 3) * 0.95) + seed * 3.1) * 0.45;
        const glowR = baseR + wave * 2.2;
        const glowA = (0.20 + wave * 0.03) * intensity;
        if (emeraldRatio < 0.99) {
          ctx.globalAlpha = glowA * (1 - emeraldRatio);
          ctx.drawImage(warmGlow, gx - glowR, gy - glowR, glowR * 2, glowR * 2);
        }
        if (emeraldRatio > 0.01) {
          ctx.globalAlpha = glowA * emeraldRatio;
          ctx.drawImage(emeraldGlow, gx - glowR, gy - glowR, glowR * 2, glowR * 2);
        }
        ctx.globalAlpha = 1;
      };

      const drawWallTorch = (tx, ty, seed = 1) => {
        drawCircularGlow(tx, ty - 8, 22, seed, emerald, 1);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(tx - 2, ty, 4, 14);
        ctx.fillStyle = '#334155';
        ctx.fillRect(tx - 6, ty - 3, 12, 4);
        ctx.fillStyle = '#64748b';
        ctx.fillRect(tx - 5, ty - 3, 10, 1);
        ctx.fillStyle = mixHex('#dc2626', '#059669', emerald);
        ctx.fillRect(tx - 4, ty - 11 - (flicker & 1), 8, 8);
        ctx.fillStyle = mixHex('#f97316', '#10b981', emerald);
        ctx.fillRect(tx - 3, ty - 13 - (flicker & 1), 6, 7);
        ctx.fillStyle = mixHex('#fde047', '#6ee7b7', emerald);
        ctx.fillRect(tx - 2 + fShift, ty - 15, 4, 6);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(tx - 1, ty - 11, 2, 3);
      };

      const drawChandelier = (cx, cy, seed) => {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(cx - 1, 0, 2, cy - 4);
        ctx.fillStyle = mixHex('#78350f', '#064e3b', emerald);
        ctx.fillRect(cx - 24, cy, 48, 4);
        ctx.fillStyle = mixHex('#d97706', '#10b981', emerald);
        ctx.fillRect(cx - 24, cy, 48, 2);
        ctx.fillRect(cx - 5, cy - 6, 10, 11);
        [-19, 0, 19].forEach((ox, idx) => {
          const lx = cx + ox;
          drawCircularGlow(lx, cy - 9, 14, seed + idx * 3, emerald, 0.78);
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(lx - 1, cy - 6, 3, 6);
          ctx.fillStyle = mixHex('#f59e0b', '#10b981', emerald);
          ctx.fillRect(lx - 2, cy - 10 - ((flicker + idx) & 1), 4, 4);
          ctx.fillStyle = mixHex('#fef08a', '#a7f3d0', emerald);
          ctx.fillRect(lx - 1, cy - 11 - ((flicker + idx) & 1), 2, 4);
        });
      };

      const assets = this.getThroneRoomAssets();
      ctx.save();
      ctx.imageSmoothingEnabled = false;

      // Blit pre-baked 16-bit Cathedral Sanctuary + smooth emerald betrayal transition
      ctx.drawImage(assets.baseBg, 0, 0);
      if (emerald > 0.01) {
        ctx.globalAlpha = emerald;
        ctx.drawImage(assets.corruptBg, 0, 0);
        ctx.globalAlpha = 1;
      }

      // Live flickering wall torches, wrought chandeliers & dais candelabra
      drawChandelier(281, 48, 11);
      drawChandelier(502, 48, 29);
      drawWallTorch(190, 206, 3);
      drawWallTorch(538, 206, 7);

      const tx = 656;
      const ty = floorY - 40;
      [tx - 70, tx + 70].forEach((cx, idx) => {
        const cy = floorY - 10;
        drawCircularGlow(cx, cy - 36, 15, 19 + idx * 5, emerald, 0.82);
        ctx.fillStyle = mixHex('#78350f', '#064e3b', emerald);
        ctx.fillRect(cx - 5, cy - 3, 11, 3);
        ctx.fillRect(cx - 1, cy - 26, 3, 24);
        ctx.fillStyle = mixHex('#fbbf24', '#34d399', emerald);
        ctx.fillRect(cx - 5, cy - 26, 11, 2);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(cx - 1, cy - 33, 3, 7);
        ctx.fillStyle = mixHex('#fde047', '#6ee7b7', emerald);
        ctx.fillRect(cx - 1, cy - 37 - ((flicker + idx) & 1), 3, 4);
      });

      // Pre-baked 16-bit Archbishop Malachi (crossfades smoothly into corrupted emerald gaze)
      const blink = (t % 3.4) > 3.24;
      const mBase = blink ? assets.malachiBlink : assets.malachiBase;
      const mCorr = blink ? assets.malachiCorruptBlink : assets.malachiCorrupt;
      ctx.drawImage(mBase.c, tx - mBase.mx, ty - mBase.my);
      if (emerald > 0.01) {
        ctx.globalAlpha = emerald;
        ctx.drawImage(mCorr.c, tx - mCorr.mx, ty - mCorr.my);
        ctx.globalAlpha = 1;
      }

      // Animated Gilded Archbishop Crozier Staff & Crimson-Sealed Scroll
      const staffLift = cs.beatIndex >= 6 ? Math.round(-8 * Math.min(1, cs.timer * 2.5)) : 0;
      const sx = tx + 24;
      ctx.fillStyle = '#78350f';
      ctx.fillRect(sx, ty - 84 + staffLift, 3, 82 - staffLift);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(sx + 1, ty - 84 + staffLift, 2, 82 - staffLift);
      ctx.fillRect(sx - 5, ty - 96 + staffLift, 11, 3);
      ctx.fillRect(sx - 7, ty - 93 + staffLift, 3, 9);
      ctx.fillRect(sx + 4, ty - 93 + staffLift, 3, 9);
      ctx.fillRect(sx - 4, ty - 85 + staffLift, 6, 3);
      ctx.fillStyle = mixHex('#38bdf8', '#34d399', emerald);
      ctx.fillRect(sx - 2, ty - 91 + staffLift, 4, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(sx - 1, ty - 90 + staffLift, 1, 1);

      if (cs.beatIndex <= 2) {
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(tx - 35, ty - 48, 18, 12);
        ctx.fillStyle = '#d97706';
        ctx.fillRect(tx - 35, ty - 48, 18, 2);
        ctx.fillStyle = '#b45309';
        ctx.fillRect(tx - 35, ty - 38, 18, 2);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(tx - 29, ty - 44, 6, 5);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(tx - 27, ty - 43, 2, 3);
      }

      // 16-bit Hooded Deacon Murdoch emerging out of crypt alcove
      if (cs.beatIndex >= 6 && (cs.murdochReveal || 0) > 0.01) {
        const rev = Math.max(0, Math.min(1, cs.murdochReveal || 0));
        this.drawMurdochSprite(ctx, Math.round(cs.murdochX || 458), floorY, rev * 1.25);
      }

      // Hero entering / exiting cathedral portal
      const showHero = cs.beatIndex < 4 || (cs.beatIndex === 4 && cs.heroX > 106);
      if (showHero) {
        let heroAlpha = 1;
        if ((cs.beatIndex === 0 || cs.beatIndex === 4) && cs.heroX < 138) {
          heroAlpha = Math.max(0, Math.min(1, (cs.heroX - 106) / 32));
        }
        if (heroAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = heroAlpha;
          window.SpriteRenderer.drawJohnathan(
            ctx,
            {
              x: cs.heroX,
              y: floorY - 48,
              dir: cs.heroDir || 1,
              hero: this.options.hero || 'johnathan',
              armor: (this.player && this.player.armor) || this.options.armor || 'iron',
              state: cs.heroCrouch ? 'crouch' : cs.heroMoving ? 'walk' : 'idle',
              crouching: Boolean(cs.heroCrouch),
              aim: 'right',
              moving: Boolean(cs.heroMoving)
            },
            this.elapsed
          );
          ctx.restore();
        }
      }

      // 16-bit Studded Oak Doors swinging closed
      const doorX = 68;
      const doorW = 88;
      const doorTop = floorY - 168;
      if ((cs.doorClose || 0) > 0.01) {
        const panelW = Math.round((doorW / 2) * Math.min(1, cs.doorClose || 0));
        ctx.fillStyle = '#361402';
        ctx.fillRect(doorX, doorTop, panelW, 168);
        ctx.fillRect(doorX + doorW - panelW, doorTop, panelW, 168);
        ctx.fillStyle = '#5c2808';
        ctx.fillRect(doorX + 2, doorTop + 4, Math.max(0, panelW - 5), 160);
        ctx.fillRect(doorX + doorW - panelW + 3, doorTop + 4, Math.max(0, panelW - 5), 160);
        // Wrought iron door straps
        if (panelW > 12) {
          ctx.fillStyle = '#0f172a';
          [doorTop + 34, doorTop + 126].forEach((sy) => {
            ctx.fillRect(doorX, sy, panelW, 5);
            ctx.fillRect(doorX + doorW - panelW, sy, panelW, 5);
          });
        }
        ctx.fillStyle = '#78350f';
        ctx.fillRect(doorX + Math.max(0, panelW - 3), doorTop, Math.min(3, panelW), 168);
        ctx.fillRect(doorX + doorW - panelW, doorTop, Math.min(3, panelW), 168);
        if (cs.doorClose > 0.7) {
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(doorX + doorW / 2 - 7, doorTop + 80, 4, 8);
          ctx.fillRect(doorX + doorW / 2 + 3, doorTop + 80, 4, 8);
        }
      }

      if (emerald > 0) {
        ctx.fillStyle = `rgba(6, 78, 59, ${(emerald * 0.20).toFixed(3)})`;
        ctx.fillRect(0, 0, W, H);
      }
      if (cs.lightning > 0) {
        ctx.fillStyle = `rgba(226, 232, 240, ${Math.min(0.4, cs.lightning)})`;
        ctx.fillRect(0, 0, W, H);
      }
      ctx.restore();
    }

    renderCutscene(ctx) {
      const cs = this.cutscene;
      if (!cs) return;
      const isPrologue = cs.type === 'prologue';
      const lvl = window.GAME_LEVELS[cs.levelIndex];
      const b = cs.beats[cs.beatIndex];
      const isThought = Boolean(b.thought);
      const isSilent = Boolean(b.silent);
      const beatSpeaker = this.adaptSpeaker(b.speaker);
      const beatText = this.adaptHeroText(b.text || '');
      const visibleText = beatText.slice(0, Math.floor(cs.charIndex));
      const isMalachi = b.speaker === 'ARCHBISHOP MALACHI';
      const isMurdoch = b.speaker === 'DEACON MURDOCH';

      let actorScreenX = W / 2;
      let anchorY = 160;
      let fillColor = '#f8fafc';
      let speakerColor = '#1e3a8a';
      let borderColor = '#090c14';

      if (isPrologue) {
        this.renderThroneRoomScene(ctx, cs);
        if (isMalachi) {
          actorScreenX = 656;
          anchorY = GROUND_Y - 178;
          if (b.mood === 'confrontation') {
            fillColor = '#fee2e2';
            speakerColor = '#991b1b';
            borderColor = '#7f1d1d';
          } else {
            fillColor = '#fef3c7';
            speakerColor = '#78350f';
          }
        } else if (isMurdoch) {
          actorScreenX = cs.murdochX || 458;
          anchorY = GROUND_Y - 76;
          fillColor = '#f3e8ff';
          speakerColor = '#581c87';
          borderColor = '#3b0764';
        } else if (!isSilent) {
          actorScreenX = cs.heroX;
          anchorY = GROUND_Y - (cs.heroCrouch ? 68 : 82);
        }
      } else {
        // Live Full-Screen Stage Cutscene (matching in-world Boss Dialogue presentation)
        const camX = cs.camX || 0;
        window.SpriteRenderer.drawParallaxBackground(ctx, W, H, camX, lvl, this.elapsed, lvl.platforms);

        ctx.save();
        ctx.translate(-camX, 0);
        const heroDrawX = cs.heroX || camX + 240;
        window.SpriteRenderer.drawJohnathan(
          ctx,
          {
            x: heroDrawX,
            y: GROUND_Y - 48,
            dir: 1,
            hero: this.options.hero || 'johnathan',
            armor: (this.player && this.player.armor) || this.options.armor || 'iron',
            state: b.mood === 'victory' ? 'smite' : cs.heroMoving ? 'walk' : 'idle',
            aim: b.mood === 'confrontation' ? 'up' : 'right',
            moving: Boolean(cs.heroMoving),
            smiteTimer: b.mood === 'victory' ? 0.35 : 0
          },
          this.elapsed
        );
        if (b.showBoss) {
          const bossX = camX + 585;
          if (b.bossDefeated) {
            ctx.save();
            ctx.translate(bossX, GROUND_Y - 14);
            ctx.rotate(Math.PI / 2);
            ctx.globalAlpha = 0.72;
            window.SpriteRenderer.drawBoss(
              ctx,
              { ...lvl.boss, x: 0, y: -lvl.boss.height * 0.5, dir: -1, phase: lvl.id === 7 ? 2 : 1 },
              lvl.id,
              this.elapsed
            );
            ctx.restore();
          } else {
            window.SpriteRenderer.drawBoss(
              ctx,
              { ...lvl.boss, x: bossX, y: GROUND_Y - lvl.boss.height, dir: -1, phase: lvl.id === 7 ? 2 : 1 },
              lvl.id,
              this.elapsed
            );
          }
        }
        const murdochWorldX = camX + 515;
        if (isMurdoch || b.showMurdoch) {
          this.drawMurdochSprite(ctx, Math.round(murdochWorldX), GROUND_Y, 1);
        }
        if (b.sealDrop) {
          const sx = Math.round(heroDrawX + 54);
          const sy = GROUND_Y - 12 + Math.round(Math.sin(this.elapsed * 4) * 2);
          ctx.fillStyle = '#060911';
          ctx.fillRect(sx - 10, sy - 9, 20, 18);
          ctx.fillStyle = '#7f1d1d';
          ctx.fillRect(sx - 8, sy - 7, 16, 14);
          ctx.fillStyle = '#b91c1c';
          ctx.fillRect(sx - 6, sy - 6, 12, 11);
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(sx - 5, sy - 5, 5, 5);
          ctx.fillStyle = '#b45309';
          ctx.fillRect(sx - 8, sy + 7, 16, 2);
          ctx.fillStyle = '#fde047';
          ctx.fillRect(sx - 1, sy - 4, 2, 8);
          ctx.fillRect(sx - 4, sy - 1, 8, 2);
          ctx.fillStyle = '#fef9c3';
          ctx.fillRect(sx - 1, sy - 3, 1, 2);
        } else if (b.sealShattered) {
          const sx = Math.round(heroDrawX + 54);
          ctx.fillStyle = '#7f1d1d';
          ctx.fillRect(sx - 11, GROUND_Y - 4, 6, 4);
          ctx.fillRect(sx + 5, GROUND_Y - 5, 6, 5);
          ctx.fillStyle = '#dc2626';
          ctx.fillRect(sx - 10, GROUND_Y - 4, 4, 2);
          ctx.fillRect(sx - 2, GROUND_Y - 3, 4, 3);
          ctx.fillRect(sx + 6, GROUND_Y - 5, 4, 3);
          ctx.fillStyle = '#fde047';
          ctx.fillRect(sx - 7, GROUND_Y - 7, 2, 2);
          ctx.fillRect(sx + 4, GROUND_Y - 8, 2, 2);
        }
        ctx.restore();

        window.SpriteRenderer.drawForegroundWeather(ctx, W, H, camX, lvl, this.elapsed);

        if (cs.lightning > 0) {
          ctx.save();
          ctx.fillStyle = `rgba(226, 232, 240, ${Math.min(0.4, cs.lightning)})`;
          ctx.fillRect(0, 0, W, H);
          ctx.restore();
        }

        if (isMurdoch) {
          actorScreenX = murdochWorldX - camX;
          anchorY = GROUND_Y - 76;
          fillColor = '#f3e8ff';
          speakerColor = '#581c87';
          borderColor = '#3b0764';
        } else if (b.showBoss && b.speaker !== 'FATHER JOHNATHAN') {
          actorScreenX = 585;
          anchorY = b.bossDefeated ? GROUND_Y - 68 : GROUND_Y - (lvl.boss ? lvl.boss.height : 108) - 18;
          fillColor = '#fee2e2';
          speakerColor = '#991b1b';
          borderColor = '#7f1d1d';
        } else {
          actorScreenX = (cs.heroX || camX + 240) - camX;
          anchorY = GROUND_Y - 82;
          if (isThought) {
            fillColor = '#f1f5f9';
            speakerColor = '#475569';
            borderColor = '#334155';
          }
        }
      }

      // Sleek non-intrusive Stage label at top-left (omitted on intro story screens)
      if (!isPrologue) {
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.font = 'bold 13px "Crimson Pro", Georgia, serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        const titleText = `Stage ${lvl.roman}: ${lvl.title}`;
        ctx.fillStyle = 'rgba(2, 6, 23, 0.85)';
        ctx.fillText(titleText, 19, 15);
        ctx.fillStyle = lvl.palette.accentColor;
        ctx.fillText(titleText, 18, 14);
        ctx.restore();
      }

      // In-world comic speech or thought bubble (suppressed during silent transitions)
      const shouldShowBubble =
        !isSilent &&
        (visibleText.length > 0 || !isPrologue || (cs.beatIndex !== 0 && cs.beatIndex !== 7) || cs.charIndex > 0);
      if (shouldShowBubble) {
        this.drawComicSpeechBubble(ctx, {
          speaker: isThought ? `${beatSpeaker} (THOUGHT)` : beatSpeaker,
          speakerColor,
          fillColor,
          borderColor,
          segments: [
            {
              text: beatText,
              typedText: visibleText,
              font: isThought ? 'italic 600 13px "Crimson Pro", Georgia, serif' : '600 13px "Crimson Pro", Georgia, serif',
              color: isThought ? '#1e293b' : '#0f172a'
            }
          ],
          actorScreenX,
          anchorY,
          maxWidth: isThought ? 330 : 300,
          minY: isPrologue ? 16 : 46,
          noTail: false,
          isThought
        });
      }

      if (!isSilent) {
        this.drawDialoguePrompt(ctx, cs.timer >= 0.45, true);
      }

      if ((cs.fadeAlpha || 0) > 0) {
        ctx.save();
        ctx.fillStyle = `rgba(3, 5, 10, ${Math.min(1, cs.fadeAlpha).toFixed(3)})`;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      }
    }

    getWorldMapNodes() {
      const base = [
        { x: 546, y: 352, label: "St. Cuthbert's Kirk", jSide: 1 },
        { x: 462, y: 312, label: 'Crossmoor', jSide: -1 },
        { x: 364, y: 248, label: 'Blackwood', jSide: -1 },
        { x: 444, y: 164, label: 'Firth Viaduct', jSide: -1 },
        { x: 506, y: 204, label: 'Old Town', jSide: -1 },
        { x: 568, y: 184, label: 'St. Giles Gates', jSide: 1 }
      ];
      const secretUnlocked =
        this.completedLevels.has(5) ||
        (this.worldMap && (this.worldMap.levelIndex >= 6 || this.worldMap.mode === 'debug'));
      if (secretUnlocked) {
        base.push({ x: 576, y: 249, label: 'Abyssal Vault', secret: true, jSide: 1 });
      }
      return base;
    }

    renderWorldMap(ctx) {
      const wm = this.worldMap;
      if (!wm) return;
      const levels = window.GAME_LEVELS;
      const nodes = this.getWorldMapNodes();

      if (!this._mapStaticCanvas) {
        // Version 1: Crisp 8-to-16-bit Pixel Atlas styled as a 17th-century book plate
        // Terrain rasterized on a 400x225 grid (2x2 screen pixels = 4x finer than before)
        // with crisp 1x1 pixel details and antique folio margins on an 800x450 static canvas.
        const GW = 400;
        const GH = 225;
        const terrainCanvas = document.createElement('canvas');
        terrainCanvas.width = GW;
        terrainCanvas.height = GH;
        const mctx = terrainCanvas.getContext('2d');
        mctx.imageSmoothingEnabled = false;

        const pxM = (x, y, col) => {
          mctx.fillStyle = col;
          mctx.fillRect(Math.round(x), Math.round(y), 1, 1);
        };

        // 1. Midnight Sea Backdrop
        mctx.fillStyle = '#061128';
        mctx.fillRect(0, 0, GW, GH);

        // 2. Refined Northern England & Southern/Central Scotland + Islands
        const coastPts = [
          // Lancashire -> Cumbria -> Solway Firth
          [318, 386], [322, 374], [306, 368], [300, 356], [282, 344],
          [278, 328], [292, 314], [332, 304], [312, 296], [274, 304],
          // Galloway -> Ayrshire -> Firth of Clyde -> Kintyre
          [246, 312], [224, 310], [216, 296], [224, 278], [232, 254],
          [234, 228], [244, 208], [262, 198], [246, 186], [230, 198],
          [212, 224], [198, 232], [194, 212], [204, 184],
          // West Highlands -> Loch Linnhe -> Ardnamurchan -> Wester Ross -> Cape Wrath -> Caithness
          [212, 156], [228, 140], [204, 130], [194, 118], [208, 102],
          [204, 86],  [222, 70],  [248, 52],  [284, 54],  [324, 48],
          [368, 52],  [398, 58],
          // Moray Firth -> Buchan/Aberdeenshire -> Firth of Tay
          [378, 82],  [398, 92],  [448, 84],  [498, 78],  [544, 80],
          [556, 98],  [548, 116], [526, 126], [492, 132], [546, 136],
          // Fife -> Firth of Forth -> Lothian -> St Abbs -> Berwick -> Northumberland -> Durham
          [568, 146], [552, 156], [492, 158], [434, 162], [478, 174],
          [554, 172], [598, 182], [618, 206], [620, 244], [616, 286],
          [622, 314], [620, 342], [624, 364], [618, 386]
        ];
        const islands = [
          [[204, 346], [216, 338], [222, 350], [212, 368], [198, 360]], // Isle of Man
          [[210, 214], [222, 212], [224, 232], [212, 238], [206, 226]], // Arran
          [[170, 174], [186, 166], [190, 188], [178, 194], [174, 186], [166, 186]], // Islay
          [[188, 148], [196, 144], [194, 166], [186, 164]],             // Jura
          [[166, 128], [186, 120], [196, 134], [186, 142], [172, 138]], // Mull
          [[154, 86],  [172, 72],  [186, 78],  [184, 96],  [194, 104], [174, 108], [160, 98]], // Skye
          [[626, 294], [636, 295], [634, 303], [625, 301]],             // Holy Island (Lindisfarne)
          [[580, 158], [589, 158], [587, 164], [579, 162]]              // Isle of May
        ];
        const pointInPoly = (x, y, poly) => {
          let inside = false;
          for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
            const xi = poly[i][0];
            const yi = poly[i][1];
            const xj = poly[j][0];
            const yj = poly[j][1];
            const intersect = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi;
            if (intersect) inside = !inside;
          }
          return inside;
        };

        const landMask = new Uint8Array(GW * GH);
        for (let gy = 0; gy < GH; gy++) {
          const wy = gy * 2 + 1;
          if (wy >= 384) continue;
          for (let gx = 0; gx < GW; gx++) {
            const wx = gx * 2 + 1;
            if (pointInPoly(wx, wy, coastPts) || islands.some((isl) => pointInPoly(wx, wy, isl))) {
              landMask[gy * GW + gx] = 1;
            }
          }
        }
        const isLand = (gx, gy) => gx >= 0 && gx < GW && gy >= 0 && gy < GH && landMask[gy * GW + gx] > 0;
        const isSouthCutoff = (gy) => gy >= 191;

        // 3-step bathymetric coastal contours & organic dithered biomes
        for (let gy = 0; gy < GH; gy++) {
          for (let gx = 0; gx < GW; gx++) {
            if (landMask[gy * GW + gx] === 0) {
              if (isSouthCutoff(gy)) continue;
              const d1 = isLand(gx - 1, gy) || isLand(gx + 1, gy) || isLand(gx, gy - 1) || isLand(gx, gy + 1);
              if (d1) {
                pxM(gx, gy, '#133970');
              } else {
                const d2 =
                  isLand(gx - 2, gy) || isLand(gx + 2, gy) || isLand(gx, gy - 2) || isLand(gx, gy + 2) ||
                  isLand(gx - 1, gy - 1) || isLand(gx + 1, gy - 1) || isLand(gx - 1, gy + 1) || isLand(gx + 1, gy + 1);
                if (d2) {
                  pxM(gx, gy, '#0c2752');
                } else {
                  const d3 =
                    isLand(gx - 4, gy) || isLand(gx + 4, gy) || isLand(gx, gy - 4) || isLand(gx, gy + 4) ||
                    isLand(gx - 3, gy - 2) || isLand(gx + 3, gy - 2) || isLand(gx - 3, gy + 2) || isLand(gx + 3, gy + 2);
                  if (d3) pxM(gx, gy, '#081b3b');
                }
              }
              continue;
            }

            const isEdge =
              !isLand(gx - 1, gy) ||
              !isLand(gx + 1, gy) ||
              !isLand(gx, gy - 1) ||
              (!isLand(gx, gy + 1) && !isSouthCutoff(gy + 1));
            if (isEdge) {
              pxM(gx, gy, '#050811');
              continue;
            }

            const nwRim = !isLand(gx - 2, gy) || !isLand(gx, gy - 2);
            const seShade = !isLand(gx + 2, gy) || (!isLand(gx, gy + 2) && !isSouthCutoff(gy + 2));
            const deepInland =
              isLand(gx - 5, gy) && isLand(gx + 5, gy) && isLand(gx, gy - 5) && (isLand(gx, gy + 5) || isSouthCutoff(gy + 5));
            const hash = (((gx * 73856093) ^ (gy * 19349663)) >>> 0) % 37;
            const dither = (gx + gy) % 2 === 0;
            const borderCurveY = 148 - (gx - 160) * 0.08 + Math.sin(gx * 0.09) * 3.5;
            const highlandCurveY = 74 + Math.sin(gx * 0.07) * 4;
            const north = (gy + (dither ? 3 : -3)) < borderCurveY;
            const highland = (gy + (dither ? 4 : -4)) < highlandCurveY && gx < 228;

            if (nwRim) {
              pxM(gx, gy, north ? '#355c4f' : '#34583c');
            } else if (seShade) {
              pxM(gx, gy, north ? '#152622' : '#16281a');
            } else if (highland) {
              pxM(gx, gy, hash < 5 ? '#352a45' : hash < 14 ? '#273a3b' : '#213334');
            } else if (north) {
              if (hash < 3) pxM(gx, gy, '#342742');
              else if (deepInland) pxM(gx, gy, hash < 9 ? '#253f38' : '#203731');
              else pxM(gx, gy, '#1c302b');
            } else if (deepInland) {
              pxM(gx, gy, hash < 8 ? '#27432d' : '#213927');
            } else {
              pxM(gx, gy, hash < 7 ? '#223826' : '#1b2e20');
            }
          }
        }

        // Organic Meandering Rivers on the 400x225 pixel grid (sinusoidal splines tapering to sea)
        const drawMeanderingRiver = (waypoints, phase, amp) => {
          const pts = [];
          for (let i = 0; i < waypoints.length - 1; i++) {
            const p0 = waypoints[Math.max(0, i - 1)];
            const p1 = waypoints[i];
            const p2 = waypoints[i + 1];
            const p3 = waypoints[Math.min(waypoints.length - 1, i + 2)];
            const segSteps = 22;
            for (let s = 0; s < segSteps; s++) {
              const t = s / segSteps;
              const t2 = t * t;
              const t3 = t2 * t;
              const bx = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
              const by = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
              pts.push([bx, by]);
            }
          }
          pts.push(waypoints[waypoints.length - 1]);

          const total = pts.length;
          for (let i = 0; i < total; i++) {
            const prog = i / Math.max(1, total - 1);
            const prev = pts[Math.max(0, i - 1)];
            const next = pts[Math.min(total - 1, i + 1)];
            const tx = next[0] - prev[0];
            const ty = next[1] - prev[1];
            const len = Math.hypot(tx, ty) || 1;
            const nx = -ty / len;
            const ny = tx / len;
            const wiggle = Math.sin(prog * Math.PI * 5.5 + phase) * amp * Math.sin(prog * Math.PI);
            const rx = Math.round(pts[i][0] + nx * wiggle);
            const ry = Math.round(pts[i][1] + ny * wiggle);
            if (!isLand(rx, ry)) continue;

            // Darken river bank slightly for crisp cartographic contrast
            pxM(rx, ry + 1, '#0d2638');
            pxM(rx, ry, prog > 0.45 ? '#38bdf8' : '#2563eb');
            if (prog > 0.62 && isLand(rx, ry - 1)) {
              pxM(rx, ry - 1, '#1d4ed8');
            }
          }
        };

        // River Tyne (Northumbria — meanders north of St. Cuthbert's Kirk & south of Northumberland label)
        drawMeanderingRiver([[205, 171], [230, 169], [254, 166], [280, 160], [309, 162]], 0.4, 2.0);
        // River Tweed (Scottish Borders -> Berwick, cleanly south of Abyssal Vault label)
        drawMeanderingRiver([[214, 136], [238, 143], [262, 141], [286, 146], [308, 144]], 1.7, 2.2);
        // River Forth (winding Links of Forth -> Firth of Forth)
        drawMeanderingRiver([[168, 74], [186, 79], [201, 75], [212, 81], [220, 80]], 0.9, 1.8);
        // River Clyde (winding NW -> Firth of Clyde)
        drawMeanderingRiver([[172, 108], [159, 99], [145, 102], [131, 98]], 2.1, 1.9);
        // River Tay (Highlands -> Firth of Tay)
        drawMeanderingRiver([[192, 57], [212, 62], [231, 58], [247, 65]], 1.1, 1.7);

        // Organic Loch Lomond & Loch Ness silhouettes (no flat rectangles)
        [
          [131, 73], [132, 74], [131, 75], [132, 76], [133, 77], [132, 78], [133, 79], [132, 80], [131, 81], [132, 82]
        ].forEach(([lx, ly], idx) => {
          pxM(lx - 1, ly, '#0d2638');
          pxM(lx, ly, idx % 3 === 1 ? '#38bdf8' : '#1d4ed8');
          if (idx > 4) pxM(lx + 1, ly, '#2563eb');
        });
        [
          [165, 39], [167, 39], [169, 38], [171, 38], [173, 37], [175, 37]
        ].forEach(([lx, ly], idx) => {
          pxM(lx, ly + 1, '#0d2638');
          pxM(lx, ly, idx % 2 === 0 ? '#38bdf8' : '#1d4ed8');
          pxM(lx + 1, ly, '#2563eb');
        });

        // Quiet ocean wave chevrons
        const drawWave = (wx, wy) => {
          pxM(wx, wy + 1, '#174082');
          pxM(wx + 1, wy, '#2563eb');
          pxM(wx + 2, wy, '#174082');
          pxM(wx + 3, wy + 1, '#174082');
          pxM(wx + 4, wy + 1, '#2563eb');
          pxM(wx + 5, wy, '#174082');
        };
        [
          [24, 152], [44, 118], [344, 58], [326, 154], [298, 42], [72, 174], [358, 102]
        ].forEach(([wx, wy]) => drawWave(wx, wy));

        // Now assemble crisp 800x450 static book-map canvas
        const bgCanvas = document.createElement('canvas');
        bgCanvas.width = W;
        bgCanvas.height = H;
        const bctx = bgCanvas.getContext('2d');
        bctx.imageSmoothingEnabled = false;
        bctx.drawImage(terrainCanvas, 0, 0, W, H);

        // Subtle 17th-century cartographic latitude/longitude hairlines over sea & land
        bctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
        for (let x = 160; x < W; x += 160) {
          for (let y = 44; y < 382; y += 12) bctx.fillRect(x, y, 1, 3);
        }
        for (let y = 96; y < 382; y += 96) {
          for (let x = 24; x < W - 24; x += 12) bctx.fillRect(x, y, 3, 1);
        }

        // England–Scotland Border (warm antique-gold dashed Cheviot–Solway border)
        const borderPts = [[332, 304], [386, 296], [438, 288], [496, 288], [552, 288], [616, 284]];
        let bAcc = 0;
        for (let i = 0; i < borderPts.length - 1; i++) {
          const x0 = borderPts[i][0];
          const y0 = borderPts[i][1];
          const x1 = borderPts[i + 1][0];
          const y1 = borderPts[i + 1][1];
          const steps = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0)));
          for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            const bx = Math.round(x0 + (x1 - x0) * t);
            const by = Math.round(y0 + (y1 - y0) * t);
            if (bAcc % 9 < 4) {
              bctx.fillStyle = '#050811';
              bctx.fillRect(bx, by + 1, 2, 2);
              bctx.fillStyle = '#eab308';
              bctx.fillRect(bx, by, 2, 2);
            }
            bAcc++;
          }
        }

        // 16-bit Mountain Peaks (Cheviots, Pennines, Southern Uplands, Grampians)
        const drawPeak16 = (cx, cy, size = 1) => {
          bctx.save();
          bctx.translate(Math.round(cx), Math.round(cy));
          const pw = Math.round(13 * size);
          const ph = Math.round(9 * size);
          bctx.fillStyle = '#060911';
          for (let r = 0; r <= ph; r++) {
            const rw = Math.max(2, Math.round((r / ph) * pw));
            bctx.fillRect(-rw - 1, r - ph, rw * 2 + 2, 1);
          }
          bctx.fillStyle = '#3b4a5e';
          for (let r = 1; r < ph; r++) {
            const rw = Math.max(1, Math.round((r / ph) * pw));
            bctx.fillRect(0, r - ph, rw, 1);
          }
          bctx.fillStyle = '#64748b';
          for (let r = 1; r < ph; r++) {
            const rw = Math.max(1, Math.round((r / ph) * pw));
            bctx.fillRect(-rw, r - ph, rw, 1);
          }
          bctx.fillStyle = '#94a3b8';
          for (let r = 1; r < Math.ceil(ph * 0.65); r++) {
            const rw = Math.max(1, Math.round((r / ph) * (pw * 0.45)));
            bctx.fillRect(-rw, r - ph, rw, 1);
          }
          bctx.fillStyle = '#cbd5e1';
          bctx.fillRect(-2, -ph + 1, 3, 2);
          bctx.fillRect(-1, -ph, 2, 1);
          bctx.restore();
        };
        [
          [332, 330, 1.0], [350, 338, 0.85],
          [410, 316, 1.0], [426, 324, 0.85],
          [414, 268, 0.95], [434, 264, 0.85],
          [314, 224, 1.0], [332, 218, 0.85],
          [296, 134, 1.1], [320, 126, 1.0], [354, 118, 1.15], [382, 102, 1.0], [282, 82, 1.05], [326, 72, 1.1]
        ].forEach(([mx, my, sc]) => drawPeak16(mx, my, sc));

        // 16-bit Pine Clusters
        const drawPine16 = (cx, cy) => {
          const x = Math.round(cx);
          const y = Math.round(cy);
          bctx.fillStyle = '#04120c';
          bctx.fillRect(x - 1, y - 10, 2, 2);
          bctx.fillStyle = '#16a34a';
          bctx.fillRect(x - 1, y - 9, 2, 2);
          bctx.fillStyle = '#15803d';
          bctx.fillRect(x - 3, y - 7, 6, 3);
          bctx.fillStyle = '#166534';
          bctx.fillRect(x - 4, y - 4, 8, 3);
          bctx.fillStyle = '#451a03';
          bctx.fillRect(x - 1, y - 1, 2, 2);
        };
        [
          [324, 252], [332, 256], [394, 254], [402, 258],
          [496, 356], [504, 360],
          [276, 174], [286, 178], [396, 140], [406, 142], [456, 108], [466, 112]
        ].forEach(([tx, ty]) => drawPine16(tx, ty));

        // High-Resolution 16-Bit Engraved Compass Rose (Top-Left at 64, 104)
        bctx.save();
        bctx.translate(64, 104);
        const R = 25;
        bctx.fillStyle = '#040814';
        bctx.beginPath();
        bctx.arc(0, 0, R + 3, 0, Math.PI * 2);
        bctx.fill();

        bctx.strokeStyle = '#b45309';
        bctx.lineWidth = 2;
        bctx.beginPath();
        bctx.arc(0, 0, R, 0, Math.PI * 2);
        bctx.stroke();

        bctx.strokeStyle = '#fbbf24';
        bctx.lineWidth = 1;
        bctx.beginPath();
        bctx.arc(0, 0, R - 4, 0, Math.PI * 2);
        bctx.stroke();

        for (let a = 0; a < 16; a++) {
          const ang = (a * Math.PI) / 8;
          const r0 = a % 4 === 0 ? R - 5.5 : a % 2 === 0 ? R - 4 : R - 2.5;
          bctx.strokeStyle = a % 2 === 0 ? '#fde047' : '#78350f';
          bctx.lineWidth = 1;
          bctx.beginPath();
          bctx.moveTo(Math.cos(ang) * r0, Math.sin(ang) * r0);
          bctx.lineTo(Math.cos(ang) * (R - 0.5), Math.sin(ang) * (R - 0.5));
          bctx.stroke();
        }

        // Secondary diagonal compass points
        const diagLen = 17;
        for (let i = 0; i < 4; i++) {
          bctx.save();
          bctx.rotate(Math.PI / 4 + (i * Math.PI) / 2);
          bctx.fillStyle = '#fbbf24';
          bctx.beginPath();
          bctx.moveTo(0, -diagLen);
          bctx.lineTo(0, 0);
          bctx.lineTo(-3.2, -3.2);
          bctx.closePath();
          bctx.fill();
          bctx.fillStyle = '#92400e';
          bctx.beginPath();
          bctx.moveTo(0, -diagLen);
          bctx.lineTo(3.2, -3.2);
          bctx.lineTo(0, 0);
          bctx.closePath();
          bctx.fill();
          bctx.restore();
        }

        // Primary cardinal faceted needles
        const cardLen = 28;
        for (let i = 0; i < 4; i++) {
          bctx.save();
          bctx.rotate((i * Math.PI) / 2);
          bctx.fillStyle = i === 0 ? '#fef08a' : '#fde047';
          bctx.beginPath();
          bctx.moveTo(0, -cardLen);
          bctx.lineTo(0, 0);
          bctx.lineTo(-4.8, -4.8);
          bctx.closePath();
          bctx.fill();
          bctx.fillStyle = '#b45309';
          bctx.beginPath();
          bctx.moveTo(0, -cardLen);
          bctx.lineTo(4.8, -4.8);
          bctx.lineTo(0, 0);
          bctx.closePath();
          bctx.fill();
          bctx.strokeStyle = '#040814';
          bctx.lineWidth = 0.7;
          bctx.beginPath();
          bctx.moveTo(0, -cardLen);
          bctx.lineTo(4.8, -4.8);
          bctx.lineTo(0, 0);
          bctx.lineTo(-4.8, -4.8);
          bctx.closePath();
          bctx.stroke();
          bctx.restore();
        }

        // Center brass boss & jewel highlight
        bctx.fillStyle = '#040814';
        bctx.beginPath();
        bctx.arc(0, 0, 4.5, 0, Math.PI * 2);
        bctx.fill();
        bctx.fillStyle = '#fde047';
        bctx.beginPath();
        bctx.arc(0, 0, 3.2, 0, Math.PI * 2);
        bctx.fill();
        bctx.fillStyle = '#ffffff';
        bctx.fillRect(-1.5, -1.5, 1.5, 1.5);

        bctx.font = 'bold 12px "IM Fell English", "Crimson Pro", Georgia, serif';
        bctx.textAlign = 'center';
        bctx.textBaseline = 'middle';
        bctx.fillStyle = '#020617';
        bctx.fillText('N', 1, -cardLen - 8);
        bctx.fillStyle = '#fde047';
        bctx.fillText('N', 0, -cardLen - 9);
        bctx.restore();

        // 16-bit Sea Dragon in the North Sea (x=676, y=312)
        bctx.save();
        bctx.translate(676, 312);
        const dp = (dx, dy, dw, dh, col) => {
          bctx.fillStyle = col;
          bctx.fillRect(dx * 2, dy * 2, dw * 2, dh * 2);
        };
        bctx.fillStyle = '#1d4ed8';
        bctx.fillRect(-4, 6, 66, 2);
        bctx.fillStyle = '#38bdf8';
        bctx.fillRect(0, 4, 56, 2);
        dp(1, -6, 7, 9, '#060911');
        dp(-2, -5, 5, 4, '#060911');
        dp(9, -3, 8, 6, '#060911');
        dp(18, -4, 7, 7, '#060911');
        dp(25, -7, 4, 10, '#060911');
        dp(2, -5, 5, 7, '#065f46');
        dp(-1, -4, 4, 3, '#047857');
        bctx.fillStyle = '#cbd5e1';
        bctx.fillRect(6, -14, 2, 4);
        bctx.fillRect(10, -14, 2, 4);
        bctx.fillStyle = '#fde047';
        bctx.fillRect(2, -6, 2, 2);
        bctx.fillStyle = '#fb923c';
        bctx.fillRect(-5, -6, 3, 2);
        bctx.fillRect(-7, -8, 2, 1);
        dp(10, -2, 6, 4, '#047857');
        dp(19, -3, 5, 5, '#047857');
        dp(11, -2, 4, 1, '#10b981');
        dp(20, -3, 3, 1, '#10b981');
        dp(5, -2, 1, 2, '#ef4444');
        dp(12, -4, 2, 1, '#ef4444');
        dp(20, -5, 2, 1, '#ef4444');
        dp(26, -5, 2, 7, '#065f46');
        dp(27, -7, 2, 2, '#10b981');
        dp(25, -6, 1, 2, '#ef4444');
        bctx.restore();

        // Clean Outer Gold Frame, Corner Studs & Chronicle Footer Separator
        bctx.fillStyle = '#040917';
        bctx.fillRect(0, 388, W, H - 388);
        bctx.fillStyle = '#ca8a04';
        bctx.fillRect(6, 387, W - 12, 2);
        bctx.fillStyle = '#1e293b';
        bctx.fillRect(6, 390, W - 12, 1);
        bctx.strokeStyle = '#ca8a04';
        bctx.lineWidth = 2;
        bctx.strokeRect(5, 5, W - 10, H - 10);
        [[7, 7], [W - 13, 7], [7, 381], [W - 13, 381]].forEach(([sx, sy]) => {
          bctx.fillStyle = '#fbbf24';
          bctx.fillRect(sx, sy, 6, 6);
          bctx.fillStyle = '#fef08a';
          bctx.fillRect(sx + 2, sy + 2, 2, 2);
        });

        this._mapStaticCanvas = bgCanvas;
      }

      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(this._mapStaticCanvas, 0, 0, W, H);
      ctx.restore();

      // 17th-Century Cartography Labels (engraved wide-tracked capitals for land, italic for seas)
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const drawGeoLabel = (txt, gx, gy, col, isSea = false) => {
        ctx.font = isSea
          ? 'italic 10px "IM Fell English", "Crimson Pro", Georgia, serif'
          : 'bold 9.5px "IM Fell English SC", "Cinzel", Georgia, serif';
        ctx.fillStyle = '#020617';
        ctx.fillText(txt, gx + 1, gy + 1);
        ctx.fillStyle = col;
        ctx.fillText(txt, gx, gy);
      };
      drawGeoLabel('N O R T H U M B E R L A N D', 558, 304, 'rgba(203, 213, 225, 0.78)');
      drawGeoLabel('C U M B R I A', 360, 354, 'rgba(203, 213, 225, 0.78)');
      drawGeoLabel('B O R D E R S', 442, 248, 'rgba(203, 213, 225, 0.78)');
      drawGeoLabel('F I F E', 524, 146, 'rgba(203, 213, 225, 0.78)');
      drawGeoLabel('H I G H L A N D S', 318, 104, 'rgba(203, 213, 225, 0.78)');
      drawGeoLabel('Solway Firth', 256, 326, 'rgba(125, 211, 252, 0.84)', true);
      drawGeoLabel('Firth of Forth', 642, 152, 'rgba(125, 211, 252, 0.84)', true);
      drawGeoLabel('North Sea', 706, 238, 'rgba(125, 211, 252, 0.84)', true);
      drawGeoLabel('Irish Sea', 124, 336, 'rgba(125, 211, 252, 0.84)', true);
      ctx.restore();

      // Header Typography (17th-century book serif in sentence case)
      ctx.save();
      ctx.font = 'bold 21px "IM Fell English", "Crimson Pro", Georgia, serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      const curLvl = levels[wm.levelIndex];
      const nextIdx = wm.levelIndex + 1;
      const focusLvl = wm.mode === 'end' && levels[nextIdx] ? levels[nextIdx] : curLvl;
      const isDebug = wm.mode === 'debug';
      const mapTitle = isDebug ? 'Debug map — select any stage' : 'Pilgrimage map';
      ctx.fillStyle = '#020617';
      ctx.fillText(mapTitle, 25, 25);
      ctx.fillStyle = '#fde047';
      ctx.fillText(mapTitle, 24, 24);

      const mapHint = isDebug ? '[←/→, 1–7, Click] Launch  •  [M] Mid  •  [B] Boss  •  [G] God  •  [Esc] Title' : 'Press any key to continue';
      ctx.textAlign = 'right';
      ctx.font = '600 11.5px "IM Fell English", "Crimson Pro", Georgia, serif';
      ctx.fillStyle = '#020617';
      ctx.fillText(mapHint, W - 23, 24);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(mapHint, W - 24, 23);
      if (isDebug) {
        const bx = W - 166;
        const by = 38;
        const bw = 142;
        const bh = 21;
        ctx.fillStyle = this.debugGodMode ? 'rgba(6, 78, 59, 0.92)' : 'rgba(15, 23, 42, 0.88)';
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeStyle = this.debugGodMode ? '#34d399' : '#64748b';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(bx + 0.5, by + 0.5, bw - 1, bh - 1);
        ctx.textAlign = 'center';
        ctx.font = 'bold 11px "IM Fell English", "Crimson Pro", Georgia, serif';
        ctx.fillStyle = this.debugGodMode ? '#6ee7b7' : '#cbd5e1';
        ctx.fillText(`[G] GOD MODE: ${this.debugGodMode ? 'ON' : 'OFF'}`, bx + bw / 2, by + bh / 2 + 1);
      }
      ctx.restore();

      // 16-Bit Bowed Pilgrimage Trail (cleanly stepped beads, zero 90-degree corner clumps)
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      for (let i = 0; i < nodes.length - 1; i++) {
        const a = nodes[i];
        const b = nodes[i + 1];
        const legDone = this.completedLevels.has(i) && (this.completedLevels.has(i + 1) || i + 1 <= nextIdx);
        const legActive = i === wm.levelIndex && wm.mode === 'end';
        const blinkOn = Math.floor(this.elapsed * 4) % 2 === 0;
        const pipCol = legDone ? '#fbbf24' : legActive ? (blinkOn ? '#38bdf8' : '#7dd3fc') : '#64748b';

        const mx = (a.x + b.x) * 0.5;
        const my = (a.y + b.y) * 0.5;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const bendSign = i === 5 ? -1 : i % 2 === 0 ? 1 : -1;
        const bend = bendSign * Math.min(18, len * 0.18);
        const cx = mx - (dy / len) * bend;
        const cy = my + (dx / len) * bend;

        const steps = Math.max(4, Math.floor(len / 10));
        for (let s = 1; s < steps; s++) {
          const t = s / steps;
          const omt = 1 - t;
          const pxX = Math.round(omt * omt * a.x + 2 * omt * t * cx + t * t * b.x);
          const pxY = Math.round(omt * omt * a.y + 2 * omt * t * cy + t * t * b.y);
          if (Math.hypot(pxX - a.x, pxY - a.y) < 15 || Math.hypot(pxX - b.x, pxY - b.y) < 15) continue;
          ctx.fillStyle = '#020617';
          ctx.fillRect(pxX - 2, pxY - 2, 5, 5);
          ctx.fillStyle = pipCol;
          ctx.fillRect(pxX - 2, pxY - 2, 4, 4);
        }
      }

      // Higher-Resolution 16-Bit Pixel-Art Story Landmarks (crisp 1px bevels, arches & silhouettes)
      const drawLandmark = (idx, x, y) => {
        ctx.save();
        ctx.translate(Math.round(x), Math.round(y));
        const p = (x1, y1, w1, h1, col) => {
          ctx.fillStyle = col;
          ctx.fillRect(x1, y1, w1, h1);
        };
        if (idx === 0) {
          // I: St. Cuthbert's Kirk (gabled nave, tapered slate spire, rose window, golden cross, Celtic wheel cross)
          p(-12, -11, 24, 10, '#060911');
          p(-11, -10, 22, 8, '#334155');
          p(-11, -10, 8, 8, '#475569');
          // Pitched nave gable & roof eaves
          p(-12, -12, 24, 2, '#1e293b');
          p(-9, -14, 18, 2, '#334155');
          // Tapered belfry & spire
          p(-5, -20, 10, 8, '#060911');
          p(-4, -19, 8, 7, '#475569');
          p(-4, -19, 3, 7, '#64748b');
          p(-3, -24, 6, 5, '#475569');
          p(-2, -27, 4, 3, '#64748b');
          p(-1, -29, 2, 2, '#94a3b8');
          // Golden cross finial
          p(-1, -34, 2, 6, '#fde047');
          p(-3, -32, 6, 2, '#fde047');
          // Glowing cyan rose window & gothic door
          p(-3, -10, 6, 5, '#083344');
          p(-2, -9, 4, 3, '#06b6d4');
          p(-1, -9, 2, 3, '#67e8f9');
          p(-2, -8, 4, 1, '#cffafe');
          p(5, -8, 3, 6, '#0f172a');
          p(6, -7, 1, 5, '#1e293b');
          // Tilted Celtic wheel cross in churchyard
          p(14, -14, 2, 12, '#64748b');
          p(14, -14, 1, 12, '#cbd5e1');
          p(12, -12, 6, 2, '#94a3b8');
          p(13, -13, 4, 4, 'rgba(148,163,184,0.35)');
        } else if (idx === 1) {
          // II: Blazing Crossmoor Tudor cottage (steep gable, timber framing, firelit panes, dynamic flames & smoke)
          p(-13, -12, 26, 11, '#060911');
          p(-12, -11, 24, 9, '#78350f');
          p(-12, -11, 9, 9, '#92400e');
          // Timber beams
          p(-12, -11, 24, 1, '#291206');
          p(-12, -6, 24, 1, '#291206');
          p(-1, -11, 2, 9, '#291206');
          // Steep stepped pitched roof + chimney
          p(-14, -14, 28, 3, '#7f1d1d');
          p(-12, -16, 24, 2, '#991b1b');
          p(-9, -18, 18, 2, '#b91c1c');
          p(-6, -20, 12, 2, '#dc2626');
          p(-3, -21, 6, 1, '#ef4444');
          p(6, -22, 3, 5, '#475569');
          // Multi-pane glowing windows
          p(-9, -10, 6, 4, '#451a03');
          p(-8, -9, 4, 2, '#fb923c');
          p(-7, -9, 2, 2, '#fef08a');
          p(3, -10, 6, 4, '#451a03');
          p(4, -9, 4, 2, '#f97316');
          p(5, -9, 2, 2, '#fde047');
          // Flickering flames & rising smoke
          const fShift = Math.floor(this.elapsed * 6) % 2;
          p(-4, -24 - fShift, 7, 4, '#dc2626');
          p(-3, -26 + fShift, 5, 4, '#f97316');
          p(-2, -28 - fShift, 3, 3, '#fde047');
          p(-1, -29 - fShift, 1, 2, '#fef9c3');
          p(2, -32 - fShift, 3, 2, 'rgba(148,163,184,0.55)');
          p(5, -35 - fShift, 3, 2, 'rgba(148,163,184,0.35)');
        } else if (idx === 2) {
          // III: Blackwood ancient pines + carved glowing emerald rune monolith
          // Tapered multi-bough pine 1
          p(-14, -4, 9, 2, '#064e3b');
          p(-13, -7, 7, 3, '#14532d');
          p(-12, -10, 5, 3, '#15803d');
          p(-11, -13, 3, 3, '#16a34a');
          p(-10, -15, 1, 2, '#22c55e');
          p(-10, -2, 1, 2, '#451a03');
          // Tapered multi-bough pine 2
          p(-6, -3, 11, 2, '#064e3b');
          p(-5, -6, 9, 3, '#065f46');
          p(-4, -10, 7, 4, '#15803d');
          p(-3, -14, 5, 4, '#16a34a');
          p(-2, -17, 3, 3, '#22c55e');
          p(-1, -19, 1, 2, '#4ade80');
          p(-1, -1, 2, 2, '#451a03');
          // Beveled standing rune monolith
          p(6, -22, 10, 21, '#060911');
          p(7, -21, 8, 19, '#334155');
          p(7, -21, 5, 19, '#475569');
          p(7, -21, 2, 19, '#64748b');
          p(8, -22, 6, 1, '#94a3b8');
          // Glowing emerald rune carving
          p(10, -18, 2, 12, '#00e676');
          p(8, -15, 6, 2, '#69f0ae');
          p(9, -11, 4, 1, '#a7f3d0');
        } else if (idx === 3) {
          // IV: Storm-lashed Firth Viaduct (true curved stone arches, coping parapet, storm cloud & lightning)
          p(-14, -27, 22, 4, '#0f172a');
          p(-11, -30, 15, 3, '#1e293b');
          p(-8, -31, 9, 2, '#334155');
          // Viaduct deck & coping stone
          p(-17, -15, 34, 5, '#060911');
          p(-16, -14, 32, 3, '#475569');
          p(-16, -14, 32, 1, '#cbd5e1');
          // Stone piers & true curved arch cutouts
          const piers = [-15, -6, 3, 12];
          piers.forEach((pxP) => {
            p(pxP, -11, 4, 10, '#060911');
            p(pxP + 1, -11, 2, 10, '#475569');
            p(pxP + 1, -11, 1, 10, '#64748b');
          });
          [-11, -2, 7].forEach((ax) => {
            p(ax, -11, 5, 2, '#334155');
            p(ax, -9, 1, 2, '#1e293b');
            p(ax + 4, -9, 1, 2, '#1e293b');
          });
          // Firth waves at pier bases
          p(-17, -2, 34, 1, '#38bdf8');
          p(-15, -1, 30, 1, '#1d4ed8');
          // Crisp forked lightning bolt
          p(3, -27, 2, 4, '#e0f2fe');
          p(1, -23, 3, 2, '#bae6fd');
          p(2, -21, 2, 4, '#7dd3fc');
          p(0, -17, 2, 3, '#38bdf8');
        } else if (idx === 4) {
          // V: Old Town battlements + shaded cratered Blood Moon
          ctx.fillStyle = 'rgba(220, 38, 38, 0.28)';
          ctx.beginPath();
          ctx.arc(9, -22, 9.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#b91c1c';
          ctx.beginPath();
          ctx.arc(9, -22, 6.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ef4444';
          bctxArcSafe(ctx, 7.5, -23.5, 4);
          p(9, -21, 2, 2, '#991b1b');
          p(6, -24, 1, 1, '#fca5a5');
          // Edinburgh Tolbooth & Castle battlements
          p(-14, -14, 26, 13, '#060911');
          p(-13, -13, 24, 11, '#4c0519');
          p(-13, -13, 9, 11, '#6b1028');
          p(-13, -14, 24, 1, '#9f1239');
          // Crenellations + watchtower turret
          p(-13, -17, 3, 3, '#881337');
          p(-8, -17, 3, 3, '#881337');
          p(-3, -17, 3, 3, '#881337');
          p(2, -17, 4, 3, '#881337');
          p(8, -17, 3, 3, '#881337');
          p(-10, -21, 5, 4, '#6b1028');
          p(-9, -24, 3, 3, '#9f1239');
          p(-8, -26, 1, 2, '#fda4af');
          // Pointed crimson lancet windows
          p(-10, -10, 3, 5, '#f43f5e');
          p(-9, -11, 1, 1, '#fda4af');
          p(-2, -10, 3, 5, '#fb7185');
          p(-1, -11, 1, 1, '#fecdd3');
          p(5, -10, 3, 5, '#f43f5e');
        } else if (idx === 5) {
          // VI: St. Giles Cathedral (Iconic Scottish Crown Steeple + gothic lancets + golden finial)
          p(-13, -13, 26, 12, '#060911');
          p(-12, -12, 24, 10, '#334155');
          p(-12, -12, 10, 10, '#475569');
          // Flanking gothic buttresses + pinnacles
          p(-12, -19, 4, 7, '#475569');
          p(-11, -23, 2, 4, '#94a3b8');
          p(-10, -25, 1, 2, '#cbd5e1');
          p(8, -19, 4, 7, '#334155');
          p(9, -23, 2, 4, '#64748b');
          p(9, -25, 1, 2, '#94a3b8');
          // Central lantern tower & Scottish open crown flying arches
          p(-5, -21, 10, 9, '#475569');
          p(-4, -21, 4, 9, '#64748b');
          p(-5, -24, 2, 3, '#94a3b8');
          p(3, -24, 2, 3, '#94a3b8');
          p(-3, -26, 6, 2, '#cbd5e1');
          p(-1, -28, 2, 3, '#e2e8f0');
          // Golden crown-spire cross
          p(-1, -33, 2, 6, '#fde047');
          p(-3, -31, 6, 2, '#fde047');
          // Glowing amber stained-glass lancet & arched doorway
          p(-2, -11, 4, 7, '#b45309');
          p(-1, -18, 2, 8, '#fbbf24');
          p(-1, -17, 2, 3, '#fef08a');
          p(-8, -9, 2, 4, '#f59e0b');
          p(6, -9, 2, 4, '#f59e0b');
        } else {
          // VII (Hidden): Cracked Abyssal Ossuary Crypt beneath St. Giles
          const riftGlow = getCachedGlowSprite('mapRift', 36, [
            [0, 'rgba(0, 230, 118, 0.48)'],
            [1, 'rgba(0, 230, 118, 0)']
          ]);
          ctx.drawImage(riftGlow, -18, -28, 36, 36);
          p(-12, -15, 24, 14, '#060911');
          p(-11, -14, 22, 12, '#1e293b');
          p(-11, -14, 8, 12, '#334155');
          p(-9, -16, 18, 2, '#064e3b');
          // Skull keystone
          p(-3, -18, 6, 5, '#cbd5e1');
          p(-2, -17, 4, 3, '#e2e8f0');
          p(-2, -16, 1, 1, '#060911');
          p(1, -16, 1, 1, '#060911');
          p(-1, -14, 2, 1, '#060911');
          // Glowing emerald chasm archway
          p(-4, -10, 8, 8, '#059669');
          p(-3, -11, 6, 9, '#00e676');
          p(-2, -9, 4, 6, '#a7f3d0');
          p(-15, -4, 4, 1, '#00e676');
          p(11, -5, 4, 1, '#00e676');
        }
        ctx.restore();
      };

      const bctxArcSafe = (c, ax, ay, ar) => {
        c.beginPath();
        c.arc(ax, ay, ar, 0, Math.PI * 2);
        c.fill();
      };

      const drawSanctumSeal = (cx, cy, isCompleted, isCurrent, isNext, shouldFlash, label, isSecret = false) => {
        const x = Math.round(cx);
        const y = Math.round(cy);
        if (shouldFlash && Math.floor(this.elapsed * 3) % 2 === 0) {
          const glowKey = isSecret ? 'mapGlowSecret' : isNext ? 'mapGlowNext' : 'mapGlowCur';
          const glowCol = isSecret
            ? 'rgba(0, 230, 118, 0.36)'
            : isNext
              ? 'rgba(56, 189, 248, 0.34)'
              : 'rgba(253, 224, 71, 0.36)';
          const haloSprite = getCachedGlowSprite(glowKey, 40, [
            [0, glowCol],
            [1, 'rgba(0,0,0,0)']
          ]);
          ctx.drawImage(haloSprite, x - 20, y - 20, 40, 40);
        }

        const outerCol = '#050811';
        const rimCol = isSecret
          ? '#34d399'
          : isCompleted ? '#34d399' : isCurrent ? '#fde047' : isNext ? '#7dd3fc' : '#64748b';
        const faceCol = isSecret
          ? '#064e3b'
          : isCompleted ? '#065f46' : isCurrent ? '#991b1b' : isNext ? '#0369a1' : '#1e293b';
        const hiCol = isSecret
          ? '#00e676'
          : isCompleted ? '#6ee7b7' : isCurrent ? '#dc2626' : isNext ? '#38bdf8' : '#334155';

        // 12-lobe scalloped 16-bit wax seal perimeter
        ctx.fillStyle = outerCol;
        for (let a = 0; a < 12; a++) {
          const ang = (a * Math.PI) / 6;
          bctxArcSafe(ctx, x + Math.cos(ang) * 11, y + Math.sin(ang) * 11, 2.7);
        }
        bctxArcSafe(ctx, x, y, 12.6);

        ctx.fillStyle = rimCol;
        for (let a = 0; a < 12; a++) {
          const ang = (a * Math.PI) / 6;
          bctxArcSafe(ctx, x + Math.cos(ang) * 9.8, y + Math.sin(ang) * 9.8, 1.8);
        }
        bctxArcSafe(ctx, x, y, 10.6);

        // Recessed inner groove + cached radial wax face
        ctx.fillStyle = outerCol;
        bctxArcSafe(ctx, x, y, 8.9);

        const waxKey = `wax_${hiCol}_${faceCol}`;
        const waxSprite = getCachedGlowSprite(waxKey, 20, [
          [0, hiCol],
          [1, faceCol]
        ]);
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, 8.2, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(waxSprite, x - 11, y - 11, 22, 22);
        ctx.restore();

        // Crisp curved specular wax bevel
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(x, y, 6.8, Math.PI * 1.08, Math.PI * 1.62);
        ctx.stroke();

        if (isCompleted) {
          ctx.strokeStyle = '#022c22';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(x - 6.5, y - 6.5);
          ctx.lineTo(x - 3, y - 3);
          ctx.moveTo(x + 3.5, y + 3.5);
          ctx.lineTo(x + 6.5, y + 6.5);
          ctx.stroke();
        }

        ctx.font = 'bold 10px "IM Fell English SC", "Cinzel", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#020617';
        ctx.fillText(label, x + 0.7, y + 1.2);
        ctx.fillStyle = isCompleted ? '#fde047' : '#f8fafc';
        ctx.fillText(label, x, y + 0.5);
      };

      nodes.forEach((nd, i) => {
        const isCompleted = this.completedLevels.has(i);
        const isCurrent = i === wm.levelIndex;
        const isNext = i === nextIdx && wm.mode === 'end';
        const shouldFlash = wm.mode === 'end' ? isNext : isCurrent;

        drawLandmark(i, nd.x, nd.y - 12);
        drawSanctumSeal(nd.x, nd.y, isCompleted, isCurrent, isNext, shouldFlash, isCompleted ? '✓' : levels[i].roman, Boolean(nd.secret));

        // 17th-century book map node label with crisp shadow
        ctx.font = 'bold 10.5px "IM Fell English", "Crimson Pro", Georgia, serif';
        ctx.fillStyle = '#020617';
        ctx.fillText(nd.label, nd.x + 1, nd.y + 22);
        ctx.fillStyle = isCurrent || isNext ? '#fde047' : nd.secret ? '#6ee7b7' : isCompleted ? '#6ee7b7' : '#e2e8f0';
        ctx.fillText(nd.label, nd.x, nd.y + 21);

        if (isCurrent) {
          const targetNode = nodes[Math.min(i + 1, nodes.length - 1)];
          const lookDir = i === nodes.length - 1 ? -1 : (targetNode.x >= nd.x ? 1 : -1);
          const jx = nd.x + (nd.jSide || (lookDir > 0 ? -1 : 1)) * 38;
          ctx.save();
          ctx.translate(jx, nd.y - 26);
          ctx.scale(0.84, 0.84);
          window.SpriteRenderer.drawJohnathan(
            ctx,
            {
              x: 0,
              y: 0,
              dir: lookDir,
              hero: this.options.hero || 'johnathan',
              armor: (this.player && this.player.armor) || this.options.armor || 'iron',
              state: 'idle',
              aim: lookDir > 0 ? 'right' : 'left',
              moving: false
            },
            0
          );
          ctx.restore();
        }
      });
      ctx.restore();

      // Complete Story Sentence Cleanly in Lower 17th-Century Chronicle Footer
      ctx.save();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = 'italic 14px "IM Fell English", "Crimson Pro", Georgia, serif';
      const loreKey = `${focusLvl.id}|${this.options.hero || 'johnathan'}`;
      if (!this._mapLoreCache || this._mapLoreCache.key !== loreKey) {
        const rawStory = this.adaptHeroText((focusLvl.story || '').trim());
        const maskedStory = rawStory.replace(/\b(St|Mr|Mrs|Dr|Rev|Fr)\.\s/g, '$1.\u00A0');
        const firstSentence = maskedStory.split('. ')[0].replace(/\u00A0/g, ' ').trim();
        const loreLine = firstSentence.endsWith('.') ? firstSentence : `${firstSentence}.`;
        const maxLoreW = W - 56;
        let line1 = loreLine;
        let line2 = '';
        if (ctx.measureText(loreLine).width > maxLoreW) {
          const words = loreLine.split(' ');
          line1 = '';
          for (const w of words) {
            const cand = line1 ? `${line1} ${w}` : w;
            if (!line2 && ctx.measureText(cand).width <= maxLoreW) line1 = cand;
            else line2 = line2 ? `${line2} ${w}` : w;
          }
        }
        this._mapLoreCache = { key: loreKey, line1, line2 };
      }
      const { line1, line2 } = this._mapLoreCache;
      if (!line2) {
        ctx.fillStyle = '#020617';
        ctx.fillText(line1, 29, 419);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(line1, 28, 418);
      } else {
        ctx.fillStyle = '#020617';
        ctx.fillText(line1, 29, 409);
        ctx.fillText(line2, 29, 427);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(line1, 28, 408);
        ctx.fillText(line2, 28, 426);
      }
      ctx.restore();
    }

    render() {
      const ctx = this.ctx;
      const sc = this.renderScale || 2;
      ctx.setTransform(sc, 0, 0, sc, 0, 0);
      if (
        this.screenMode === 'title' ||
        this.screenMode === 'options' ||
        this.screenMode === 'credits' ||
        this.screenMode === 'donate' ||
        this.screenMode === 'victory'
      ) {
        this.renderTitleBackdrop(ctx);
        return;
      }
      if (this.screenMode === 'map' && this.worldMap) {
        this.renderWorldMap(ctx);
        return;
      }
      if (this.screenMode === 'cutscene' && this.cutscene) {
        this.renderCutscene(ctx);
        return;
      }
      const lvl = this.getActiveLevel();
      const camX = Math.round(this.cameraX || 0);
      const shakeX = this.screenShakeTimer > 0 ? Math.round((Math.random() - 0.5) * 7) : 0;
      const shakeY = this.screenShakeTimer > 0 ? Math.round((Math.random() - 0.5) * 5) : 0;
      ctx.save();
      if (shakeX || shakeY) ctx.translate(shakeX, shakeY);

      window.SpriteRenderer.drawParallaxBackground(ctx, W, H, camX, lvl, this.elapsed, this.platforms || lvl.platforms);

      ctx.save();
      ctx.translate(-camX, 0);

      if (!this.inTraining && window.SpriteRenderer.drawCheckpointMarker) {
        if (lvl.checkpointX && lvl.checkpointX > camX - 50 && lvl.checkpointX < camX + W + 50) {
          window.SpriteRenderer.drawCheckpointMarker(
            ctx,
            lvl.checkpointX,
            (this.furthestCheckpointX || 90) >= lvl.checkpointX,
            this.elapsed,
            false,
            lvl.id
          );
        }
        if (lvl.bossCheckpointX && lvl.bossCheckpointX > camX - 50 && lvl.bossCheckpointX < camX + W + 50) {
          window.SpriteRenderer.drawCheckpointMarker(
            ctx,
            lvl.bossCheckpointX,
            (this.furthestCheckpointX || 90) >= lvl.bossCheckpointX,
            this.elapsed,
            true,
            lvl.id
          );
        }
      }

      for (const ch of this.chests) {
        if (ch.x < camX - 60 || ch.x > camX + W + 60) continue;
        window.SpriteRenderer.drawChest(ctx, ch.x, ch.y, ch.opened, this.elapsed, ch.trapped, lvl.isTraining ? 1 : lvl.id);
      }

      for (const pk of this.pickups) {
        if (pk.x < camX - 48 || pk.x > camX + W + 48) continue;
        const bob = pk.kind === 'smite' ? 0 : Math.sin(this.elapsed * 6) * 3;
        ctx.save();
        ctx.translate(pk.x, pk.y + bob);
        if (pk.kind === 'health') {
          ctx.imageSmoothingEnabled = false;
          ctx.fillStyle = 'rgba(52, 211, 153, 0.28)';
          ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill();
          // 16-bit gilded chalice with emerald elixir
          ctx.fillStyle = '#060911';
          ctx.fillRect(-7, -8, 14, 8);
          ctx.fillRect(-3, 0, 6, 6);
          ctx.fillRect(-6, 5, 12, 4);
          ctx.fillStyle = '#b45309';
          ctx.fillRect(-6, -7, 12, 6);
          ctx.fillRect(-2, -1, 4, 6);
          ctx.fillRect(-5, 6, 10, 2);
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(-5, -7, 8, 5);
          ctx.fillRect(-1, -1, 2, 6);
          ctx.fillRect(-4, 6, 6, 1);
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(-5, -7, 3, 3);
          ctx.fillStyle = '#10b981';
          ctx.fillRect(-4, -6, 8, 3);
          ctx.fillStyle = '#6ee7b7';
          ctx.fillRect(-3, -6, 4, 2);
        } else if (pk.kind === 'smite') {
          const ph = pk.windPhase || pk.x * 0.1;
          const t = this.elapsed;
          const flicker = 0.65 + 0.35 * Math.sin(t * 17 + ph) * Math.cos(t * 8.5 - ph);
          const haloR = 13 + flicker * 6;
          ctx.imageSmoothingEnabled = true;
          const g = ctx.createRadialGradient(0, 0, 1, 0, 0, haloR);
          g.addColorStop(0, `rgba(254, 249, 195, ${(0.88 * flicker).toFixed(3)})`);
          g.addColorStop(0.35, `rgba(253, 224, 71, ${(0.48 * flicker).toFixed(3)})`);
          g.addColorStop(0.72, `rgba(245, 158, 11, ${(0.18 * flicker).toFixed(3)})`);
          g.addColorStop(1, 'rgba(245, 158, 11, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(0, 0, haloR, 0, Math.PI * 2);
          ctx.fill();
          // Smooth bright flickering wisp core & trailing wind sparks
          ctx.fillStyle = `rgba(255, 255, 255, ${(0.88 * flicker).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(0, 0, 2.2 + flicker * 1.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(254, 240, 138, ${(0.76 * flicker).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(Math.sin(t * 9 + ph) * 3, 5.5, 1.15, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(Math.cos(t * 11 - ph) * 4, 8.5 + Math.sin(t * 7) * 2, 0.9, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = pk.kind === 'daggers' ? 'rgba(244, 114, 182, 0.32)' : pk.kind === 'goldcross' ? 'rgba(226, 232, 240, 0.32)' : 'rgba(251, 191, 36, 0.28)';
          ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill();
          if (window.PixelSprites && window.PixelSprites.BANKS.weapons[pk.kind]) {
            ctx.drawImage(window.PixelSprites.BANKS.weapons[pk.kind], -10, -10, 20, 20);
          }
        }
        ctx.restore();
      }

      if (this.floatingTexts.length) {
        ctx.font = 'bold 12px "Crimson Pro", Georgia, serif';
        ctx.textAlign = 'center';
        for (const ft of this.floatingTexts) {
          if (ft.x < camX - 140 || ft.x > camX + W + 140) continue;
          ctx.globalAlpha = Math.max(0, Math.min(1, ft.life));
          ctx.fillStyle = '#020617';
          ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
          ctx.fillStyle = ft.color;
          ctx.fillText(ft.text, ft.x, ft.y);
        }
        ctx.globalAlpha = 1;
        ctx.textAlign = 'left';
      }

      if (this.groundHazards && this.groundHazards.length && window.SpriteRenderer.drawBossHazards) {
        window.SpriteRenderer.drawBossHazards(ctx, this.groundHazards, this.elapsed);
      }

      for (const en of this.enemies) {
        if (en.x < camX - 110 || en.x > camX + W + 110) continue;
        window.SpriteRenderer.drawEnemy(ctx, en, lvl.id, this.elapsed);
      }

      if (this.subBoss && this.subBoss.hp > 0 && this.subBoss.x > camX - 120 && this.subBoss.x < camX + W + 120) {
        if (window.SpriteRenderer.drawSubBoss) {
          window.SpriteRenderer.drawSubBoss(ctx, this.subBoss, lvl.id, this.elapsed);
        }
      }

      if (this.boss && this.boss.hp > 0) {
        if (this.boss.hazards && this.boss.hazards.length && window.SpriteRenderer.drawBossHazards) {
          window.SpriteRenderer.drawBossHazards(ctx, this.boss.hazards, this.elapsed);
        }
        window.SpriteRenderer.drawBoss(ctx, this.boss, lvl.id, this.elapsed);
        if (this.bossCutsceneDelay > 0) {
          ctx.save();
          ctx.imageSmoothingEnabled = true;
          const bobY = Math.sin(this.elapsed * 16) * 3;
          ctx.font = 'bold 18px "Crimson Pro", Georgia, serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = '#090c14';
          ctx.fillText('!', this.boss.x + 1.5, this.boss.y - 16 + bobY);
          ctx.fillStyle = '#ef4444';
          ctx.fillText('!', this.boss.x, this.boss.y - 17 + bobY);
          ctx.restore();
        }
      }

      for (const pr of this.projectiles) {
        if (pr.x < camX - 60 || pr.x > camX + W + 60) continue;
        window.SpriteRenderer.drawProjectile(ctx, pr, this.elapsed);
      }

      const trainingGateX = this.inTraining && this.trainingComplete ? (this.trainingGateX || lvl.bossArenaX) : null;
      const showGate = trainingGateX !== null && trainingGateX - camX > -80 && trainingGateX - camX < W + 80;
      const inGateThreshold = trainingGateX !== null && this.player.x >= trainingGateX - 18;

      if (this.dyingTimer > 0) {
        // Heavenly Light Beam & Comical Swaying Ascent with Shoulder-Attached Angel Wings
        ctx.save();
        if (!this._deathBeamGrad) {
          const g = ctx.createLinearGradient(0, 0, 0, H);
          g.addColorStop(0, 'rgba(254, 249, 195, 0.34)');
          g.addColorStop(1, 'rgba(253, 224, 71, 0.04)');
          this._deathBeamGrad = g;
        }
        ctx.fillStyle = this._deathBeamGrad;
        ctx.fillRect(this.player.x - 36, 0, 72, H);

        const lean = Math.sin(this.elapsed * 6.5) * 0.26;
        const flap = Math.sin(this.elapsed * 18) * 0.48;
        ctx.save();
        ctx.translate(this.player.x, this.player.y + 26);
        ctx.rotate(lean);

        // Attached shoulder wings (drawn behind Johnathan)
        for (const side of [-1, 1]) {
          ctx.save();
          ctx.translate(side * 4, -5);
          ctx.scale(side, 1);
          ctx.rotate(-0.28 + flap);
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.moveTo(-2, 2);
          ctx.quadraticCurveTo(18, -22, 42, -10);
          ctx.quadraticCurveTo(35, -2, 30, 1);
          ctx.quadraticCurveTo(33, 6, 23, 8);
          ctx.quadraticCurveTo(22, 13, 12, 12);
          ctx.quadraticCurveTo(5, 13, -2, 8);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#fef9c3';
          ctx.beginPath();
          ctx.moveTo(0, 3);
          ctx.quadraticCurveTo(14, -10, 28, -4);
          ctx.quadraticCurveTo(16, 4, 0, 6);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();
        }

        // Comically waving & leaning Johnathan centered on shoulder pivot
        const wavePose = Math.floor(this.elapsed * 7) % 2 === 0 ? 'jump' : 'throw';
        const p = this.player;
        const origX = p.x;
        const origY = p.y;
        const origState = p.state;
        const origOnGround = p.onGround;
        const origCd = p.fireCooldown;
        const origInvuln = p.invulnTimer;
        p.x = 0;
        p.y = -26;
        p.state = wavePose;
        p.onGround = false;
        p.fireCooldown = 0;
        p.invulnTimer = 0;
        window.SpriteRenderer.drawJohnathan(ctx, p, this.elapsed);
        p.x = origX;
        p.y = origY;
        p.state = origState;
        p.onGround = origOnGround;
        p.fireCooldown = origCd;
        p.invulnTimer = origInvuln;

        // Floating Golden Halo above tilted head
        const haloBob = Math.sin(this.elapsed * 10) * 1.5;
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, -33 + haloBob, 11, 3.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        ctx.restore();
      } else {
        if (showGate) {
          window.SpriteRenderer.drawNorthGate(ctx, trainingGateX, this.elapsed, 'back');
        }
        const gateFade =
          trainingGateX !== null && this.player.x >= trainingGateX - 18
            ? Math.max(0.06, 1 - (this.player.x - (trainingGateX - 18)) / 22)
            : 1;
        ctx.save();
        ctx.globalAlpha = gateFade;
        window.SpriteRenderer.drawJohnathan(ctx, this.player, this.elapsed);
        ctx.restore();
      }

      // Directional Aim Reticle (shows 360° / 8-way projectile rotation)
      if (!this.gameOver && !this.stageCleared && this.dyingTimer <= 0 && !inGateThreshold) {
        const ang = this.player.aimAngle !== undefined ? this.player.aimAngle : (this.player.dir === 1 ? 0 : Math.PI);
        const rx = this.player.x + Math.cos(ang) * 32;
        const ry = this.player.y + (this.player.crouching ? 28 : 18) + Math.sin(ang) * 32;
        ctx.save();
        ctx.translate(rx, ry);
        ctx.rotate(ang);
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.8)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-4, -3);
        ctx.lineTo(4, 0);
        ctx.lineTo(-4, 3);
        ctx.stroke();
        ctx.restore();
      }

      for (const pt of this.particles) {
        if (pt.x < camX - 30 || pt.x > camX + W + 30) continue;
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillRect(pt.x, pt.y, pt.w || pt.size, pt.h || pt.size);
      }
      ctx.globalAlpha = 1;

      if (showGate) {
        window.SpriteRenderer.drawNorthGate(ctx, trainingGateX, this.elapsed, 'front');
      }

      ctx.restore();

      window.SpriteRenderer.drawForegroundWeather(ctx, W, H, camX, lvl, this.elapsed);
      ctx.restore();

      if (this.trapFlashTimer > 0) {
        ctx.save();
        ctx.fillStyle = `rgba(220, 38, 38, ${Math.min(0.4, this.trapFlashTimer * 1.4)})`;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      }

      const progress = Math.min(1, this.player.x / lvl.bossArenaX);
      const cpRatio = !this.inTraining && lvl.checkpointX ? Math.min(1, lvl.checkpointX / lvl.bossArenaX) : null;
      const bossCpRatio = !this.inTraining && lvl.bossCheckpointX ? Math.min(1, lvl.bossCheckpointX / lvl.bossArenaX) : null;
      window.SpriteRenderer.drawArcadeHUD(
        ctx,
        W,
        H,
        {
          armor: this.player.armor,
          lives: this.lives,
          score: this.score,
          weapon: this.player.weapon,
          weapons: this.unlockedWeapons,
          timeLeft: Math.ceil(this.timeLeft),
          smiteCharge: this.player.smiteCharge,
          time: this.elapsed,
          progress,
          cpRatio,
          cpLit: (this.furthestCheckpointX || 90) >= (lvl.checkpointX || 999999),
          bossCpRatio,
          bossCpLit: (this.furthestCheckpointX || 90) >= (lvl.bossCheckpointX || 999999),
          bossName: this.bossActive && this.boss ? lvl.boss.name : this.subBossActive && this.subBoss ? `${this.subBoss.name} (Guardian)` : null,
          bossHpRatio: this.bossActive && this.boss ? this.boss.hp / this.boss.maxHp : this.subBossActive && this.subBoss ? this.subBoss.hp / this.subBoss.maxHp : null,
          godMode: Boolean(this.debugGodMode)
        },
        lvl
      );

      // Training Cloister Flashing Skip Prompt & Story/Control Speech Bubble
      if (this.inTraining) {
        if (!this.paused && this.inputMode !== 'touch' && Math.floor(this.elapsed * 2.2) % 2 === 0) {
          ctx.save();
          ctx.imageSmoothingEnabled = true;
          ctx.textAlign = 'center';
          ctx.font = 'bold 11px "Crimson Pro", Georgia, serif';
          const skipLbl = this.inputMode === 'gamepad' ? '[OPTIONS / ESC] SKIP TRAINING' : '[ESC] SKIP TRAINING';
          ctx.fillStyle = 'rgba(2, 6, 23, 0.9)';
          ctx.fillText(skipLbl, W / 2 + 1, 55);
          ctx.fillStyle = 'rgba(253, 224, 71, 0.92)';
          ctx.fillText(skipLbl, W / 2, 54);
          ctx.restore();
        }
        const step = lvl.trainingSteps && lvl.trainingSteps[this.trainingStepIdx];
        const showBubble = this.trainingPhase === 'active';
        if (step && showBubble && this.dyingTimer <= 0) {
          if (this.trainingPaused) {
            ctx.save();
            ctx.fillStyle = 'rgba(4, 10, 18, 0.36)';
            ctx.fillRect(0, 0, W, H);
            ctx.restore();
          }
          const spk = this.adaptSpeaker(step.speaker);
          const bSpeaker = this.trainingPaused ? `${spk}  •  PAUSED` : spk;
          const missingTarget =
            (step.id === 'equip_holywater' && !this.unlockedWeapons.includes('holywater')) ||
            (step.id === 'equip_crucifix' && !this.unlockedWeapons.includes('crucifix'));
          const instrText = missingTarget
            ? 'Armor shattered and scattered your relics! Pick up the glowing relic nearby.'
            : this.inputMode === 'gamepad'
              ? step.padText || step.text
              : this.inputMode === 'touch'
                ? step.touchText || step.text
                : step.text;
          this.drawComicSpeechBubble(ctx, {
            speaker: bSpeaker,
            speakerColor: this.trainingPaused ? '#92400e' : '#1e3a8a',
            fillColor: this.trainingPaused ? '#fef08a' : '#f8fafc',
            segments: [
              {
                text: instrText,
                font: 'bold 12.5px "Crimson Pro", Georgia, serif',
                color: '#0f172a'
              }
            ],
            actorScreenX: this.player.x - camX,
            anchorY: this.player.y - 28,
            maxWidth: 320,
            minY: 48
          });
        }
      }

      if (this.stageIntro && this.stageIntro.phase === 'speak' && this.dyingTimer <= 0) {
        this.renderStageIntro(ctx);
      }

      if (this.bossDialogue && this.dyingTimer <= 0) {
        this.renderBossDialogue(ctx, camX);
      }

      if (this.paused) {
        ctx.fillStyle = 'rgba(4, 6, 14, 0.8)';
        ctx.fillRect(190, 145, 420, 130);
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(190, 145, 420, 130);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 20px "Crimson Pro", Georgia, serif';
        ctx.fillText('GAME PAUSED', W / 2, 178);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '600 14px "Crimson Pro", Georgia, serif';
        ctx.fillText('[ENTER] RESUME   •   [F] FULLSCREEN   •   [T] TITLE SCREEN', W / 2, 222);
        if (this.debugUnlocked) {
          ctx.font = 'bold 12.5px "Crimson Pro", Georgia, serif';
          ctx.fillStyle = this.debugGodMode ? '#34d399' : '#94a3b8';
          ctx.fillText(`[G] GOD MODE: ${this.debugGodMode ? 'ON' : 'OFF'}   •   [K / SHIFT+K] KILL SCREEN / BOSS`, W / 2, 248);
        }
        ctx.textAlign = 'left';
      }

      // Stage Banner (centered prompt at stage start; mid-stage banners keep bannerTitle)
      if (this.waitingForStart || this.bannerTimer > 0) {
        ctx.imageSmoothingEnabled = true;
        ctx.save();
        ctx.textAlign = 'center';
        if (this.bannerTimer > 0 && !this.waitingForStart && this.bannerTitle) {
          ctx.font = 'bold 24px "Crimson Pro", Georgia, serif';
          ctx.fillStyle = '#020617';
          ctx.fillText(this.bannerTitle, W / 2 + 1.5, 175.5);
          ctx.fillStyle = '#fde047';
          ctx.fillText(this.bannerTitle, W / 2, 174);
        }
        if (this.waitingForStart) {
          ctx.globalAlpha = 0.6 + 0.4 * Math.sin(this.elapsed * 4.5);
          const startMsg = this.bossActive ? 'Press any key to fight!' : 'Press any key to begin';
          ctx.font = 'bold 17px "Crimson Pro", Georgia, serif';
          ctx.fillStyle = '#020617';
          ctx.fillText(startMsg, W / 2 + 1.5, 199.5);
          ctx.fillStyle = '#fde047';
          ctx.fillText(startMsg, W / 2, 198);
        }
        ctx.restore();
        ctx.textAlign = 'left';
      }

      if (this.gameOver) {
        ctx.imageSmoothingEnabled = true;
        ctx.save();
        ctx.textAlign = 'center';
        const endTitle = this.options.hero === 'agnes' ? 'Sister Agnes Has Fallen' : 'Father Johnathan Has Fallen';
        ctx.font = 'bold 22px "Crimson Pro", Georgia, serif';
        ctx.fillStyle = '#020617';
        ctx.fillText(endTitle, W / 2 + 1.5, 169.5);
        ctx.fillStyle = '#fb7185';
        ctx.fillText(endTitle, W / 2, 168);

        const endSub = 'Press any key to retry';
        ctx.font = '600 16px "Crimson Pro", Georgia, serif';
        ctx.fillStyle = '#020617';
        ctx.fillText(endSub, W / 2 + 1, 216);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillText(endSub, W / 2, 215);
        ctx.restore();
        ctx.textAlign = 'left';
      }

      if (this.trainingFadeIn > 0) {
        ctx.save();
        ctx.fillStyle = `rgba(3, 5, 10, ${Math.min(1, this.trainingFadeIn / 0.5).toFixed(3)})`;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      }
    }
  }

  // --------------------------------------------------------------------------
  // UI Wiring: Release Arcade Cabinet, Title Menu, Options & Credits
  // --------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    const playCanvas = document.getElementById('game-canvas');
    const screenTitle = document.getElementById('screen-title');
    const screenOptions = document.getElementById('screen-options');
    const screenCredits = document.getElementById('screen-credits');
    const screenDonate = document.getElementById('screen-donate');
    const screenVictory = document.getElementById('screen-victory');

    const btnTitleStart = document.getElementById('btn-title-start');
    const btnTitleOptions = document.getElementById('btn-title-options');
    const btnTitleCredits = document.getElementById('btn-title-credits');
    const btnTitleDonate = document.getElementById('btn-title-donate');
    const btnTitleDebug = document.getElementById('btn-title-debug');
    const getTitleButtons = () =>
      [btnTitleStart, btnTitleOptions, btnTitleCredits, btnTitleDonate, btnTitleDebug].filter(
        (b) => b && !b.classList.contains('hidden')
      );

    const donateTiersGrid = document.getElementById('donate-tiers-grid');
    const btnDonateCustom = document.getElementById('btn-donate-custom');
    const donateNotice = document.getElementById('donate-notice');
    const btnDonateBack = document.getElementById('btn-donate-back');
    const victoryScoreEl = document.getElementById('victory-score');
    const btnVictoryDonate = document.getElementById('btn-victory-donate');
    const btnVictoryTitle = document.getElementById('btn-victory-title');

    const cabinetStage = document.querySelector('.cabinet-stage');
    const getFullscreenElement = () =>
      document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || null;

    const isFullscreenActive = () =>
      Boolean(getFullscreenElement() || (cabinetStage && cabinetStage.classList.contains('pseudo-fullscreen')));

    const toggleFullscreen = () => {
      if (!cabinetStage) return;
      const fsEl = getFullscreenElement();
      if (!fsEl && !cabinetStage.classList.contains('pseudo-fullscreen')) {
        const req =
          cabinetStage.requestFullscreen ||
          cabinetStage.webkitRequestFullscreen ||
          cabinetStage.mozRequestFullScreen ||
          cabinetStage.msRequestFullscreen;
        if (req && document.fullscreenEnabled !== false) {
          try {
            const p = req.call(cabinetStage);
            if (p && typeof p.catch === 'function') {
              p.catch(() => {
                cabinetStage.classList.add('pseudo-fullscreen');
              });
            }
          } catch (_) {
            cabinetStage.classList.add('pseudo-fullscreen');
          }
        } else {
          cabinetStage.classList.add('pseudo-fullscreen');
        }
      } else {
        cabinetStage.classList.remove('pseudo-fullscreen');
        if (fsEl) {
          const exit =
            document.exitFullscreen ||
            document.webkitExitFullscreen ||
            document.mozCancelFullScreen ||
            document.msExitFullscreen;
          if (exit) {
            try {
              const p = exit.call(document);
              if (p && typeof p.catch === 'function') p.catch(() => {});
            } catch (_) {}
          }
        }
      }
    };

    const touchControls = document.getElementById('touch-controls');
    const touchStickZone = document.getElementById('touch-stick-zone');
    const touchStickBase = document.getElementById('touch-stick-base');
    const touchStickKnob = document.getElementById('touch-stick-knob');
    const touchBtnPause = document.getElementById('touch-btn-pause');
    const touchBtnSkip = document.getElementById('touch-btn-skip');
    const touchBtnJump = document.getElementById('touch-btn-jump');
    const touchBtnAttack = document.getElementById('touch-btn-attack');
    const touchBtnWeapon = document.getElementById('touch-btn-weapon');
    const touchBtnSmite = document.getElementById('touch-btn-smite');
    let touchUsed = false;
    const touchActionsEl = touchControls ? touchControls.querySelector('.touch-actions') : null;
    let lastTouchUiKey = '';

    const game = new ArcadeGame(playCanvas, {
      toggleFullscreen,
      syncTouchUI: (mode, smiteCharge, paused, inTraining, inBossDialogue) => {
        if (!touchControls) return;
        const smiteReady = (smiteCharge || 0) >= 1;
        const showTouch = touchUsed && game.inputMode === 'touch';
        const key = `${showTouch ? 1 : 0}|${mode}|${paused ? 1 : 0}|${inTraining ? 1 : 0}|${inBossDialogue ? 1 : 0}|${smiteReady ? 1 : 0}`;
        if (key === lastTouchUiKey) return;
        lastTouchUiKey = key;
        const showGameplayControls = showTouch && mode === 'playing' && !paused && !inBossDialogue;
        const showSkip = showTouch && (mode === 'cutscene' || (mode === 'playing' && !paused && (inTraining || inBossDialogue)));
        if (cabinetStage) cabinetStage.classList.toggle('touch-active', showGameplayControls);
        touchControls.classList.toggle('hidden', !showGameplayControls && !showSkip);
        if (touchStickZone) touchStickZone.classList.toggle('hidden', !showGameplayControls);
        if (touchActionsEl) touchActionsEl.classList.toggle('hidden', !showGameplayControls);
        if (touchBtnPause) touchBtnPause.classList.toggle('hidden', !showGameplayControls);
        if (touchBtnSkip) touchBtnSkip.classList.toggle('hidden', !showSkip);
        if (touchBtnSmite) touchBtnSmite.classList.toggle('smite-ready', smiteReady);
      },
      onVictory: (finalScore) => {
        if (victoryScoreEl) {
          victoryScoreEl.textContent = `FINAL SCORE: ${String(finalScore || 0).padStart(6, '0')}`;
        }
      },
      onScreenChange: (mode) => {
        if (screenTitle) screenTitle.classList.toggle('hidden', mode !== 'title');
        if (screenOptions) screenOptions.classList.toggle('hidden', mode !== 'options');
        if (screenCredits) screenCredits.classList.toggle('hidden', mode !== 'credits');
        if (screenDonate) screenDonate.classList.toggle('hidden', mode !== 'donate');
        if (screenVictory) screenVictory.classList.toggle('hidden', mode !== 'victory');
        if (mode === 'donate' && donateNotice) donateNotice.classList.add('hidden');
      },
      getTitleMenuCount: () => getTitleButtons().length,
      syncTitleMenu: (selIdx) => {
        getTitleButtons().forEach((btn, i) => {
          btn.classList.toggle('selected', i === selIdx);
        });
      },
      activateTitleMenu: (selIdx) => {
        const btn = getTitleButtons()[selIdx];
        if (btn) btn.click();
      },
      onDebugUnlocked: () => {
        if (btnTitleDebug) btnTitleDebug.classList.remove('hidden');
      }
    });

    // Multi-Touch Virtual Stick & Action Buttons
    if (touchControls) {
      window.addEventListener('touchstart', () => {
        touchUsed = true;
        game.inputMode = 'touch';
      }, { passive: true });

      let stickTouchId = null;
      const maxStickRadius = 48;
      let stickCenter = null;

      const refreshStickCenter = () => {
        if (!touchStickBase) return;
        const rect = touchStickBase.getBoundingClientRect();
        stickCenter = { cx: rect.left + rect.width / 2, cy: rect.top + rect.height / 2 };
      };
      window.addEventListener('resize', () => {
        stickCenter = null;
        if (game.options.quality === 'auto' || game.options.quality === 'high') {
          game.setGraphicsQuality(game.options.quality);
        }
      });

      const updateStickFromTouch = (touch) => {
        if (!touchStickBase || !touchStickKnob) return;
        if (!stickCenter) refreshStickCenter();
        const dx = touch.clientX - stickCenter.cx;
        const dy = touch.clientY - stickCenter.cy;
        const dist = Math.hypot(dx, dy);
        if (dist < 11) {
          touchStickKnob.style.transform = 'translate(0px, 0px)';
          game.touchInput.left = false;
          game.touchInput.right = false;
          game.touchInput.up = false;
          game.touchInput.down = false;
          game.touchInput.aimAngle = null;
          return;
        }
        // Quantize on-screen pad into 8 crisp digital D-pad directions (45° sectors)
        const sector = Math.round(Math.atan2(dy, dx) / (Math.PI / 4));
        const snappedAng = sector * (Math.PI / 4);
        const ux = Math.round(Math.cos(snappedAng));
        const uy = Math.round(Math.sin(snappedAng));
        const kx = Math.cos(snappedAng) * maxStickRadius;
        const ky = Math.sin(snappedAng) * maxStickRadius;
        touchStickKnob.style.transform = `translate(${kx}px, ${ky}px)`;

        game.touchInput.left = ux < 0;
        game.touchInput.right = ux > 0;
        game.touchInput.up = uy < 0;
        game.touchInput.down = uy > 0;
        game.touchInput.aimAngle = snappedAng;
      };

      const resetStick = () => {
        stickTouchId = null;
        stickCenter = null;
        if (touchStickKnob) touchStickKnob.style.transform = 'translate(0px, 0px)';
        game.touchInput.left = false;
        game.touchInput.right = false;
        game.touchInput.up = false;
        game.touchInput.down = false;
        game.touchInput.aimAngle = null;
      };

      if (touchStickZone) {
        touchStickZone.addEventListener('touchstart', (e) => {
          e.preventDefault();
          if (stickTouchId === null && e.changedTouches.length > 0) {
            const t = e.changedTouches[0];
            stickTouchId = t.identifier;
            refreshStickCenter();
            updateStickFromTouch(t);
          }
        }, { passive: false });

        touchStickZone.addEventListener('touchmove', (e) => {
          e.preventDefault();
          for (const t of e.changedTouches) {
            if (t.identifier === stickTouchId) {
              updateStickFromTouch(t);
              break;
            }
          }
        }, { passive: false });

        const onStickEnd = (e) => {
          for (const t of e.changedTouches) {
            if (t.identifier === stickTouchId) {
              resetStick();
              break;
            }
          }
        };
        touchStickZone.addEventListener('touchend', onStickEnd, { passive: true });
        touchStickZone.addEventListener('touchcancel', onStickEnd, { passive: true });
      }

      const bindTouchBtn = (el, onPress, onRelease) => {
        if (!el) return;
        let activeId = null;
        el.addEventListener('touchstart', (e) => {
          e.preventDefault();
          if (activeId === null && e.changedTouches.length > 0) {
            activeId = e.changedTouches[0].identifier;
            el.classList.add('active');
            onPress();
          }
        }, { passive: false });
        const endHandler = (e) => {
          for (const t of e.changedTouches) {
            if (t.identifier === activeId) {
              activeId = null;
              el.classList.remove('active');
              if (onRelease) onRelease();
              break;
            }
          }
        };
        el.addEventListener('touchend', endHandler, { passive: true });
        el.addEventListener('touchcancel', endHandler, { passive: true });
      };

      bindTouchBtn(touchBtnJump, () => game.onKeyDown('Space'), () => {
        game.player.jumpHeld = false;
        if (game.player.vy < -180) game.player.vy *= 0.55;
      });
      bindTouchBtn(touchBtnAttack, () => {
        if (game.screenMode === 'playing' && game.waitingForStart) {
          game.waitingForStart = false;
          game.bannerTimer = 0;
          return;
        }
        game.touchInput.fire = true;
        game.onKeyDown('KeyJ');
      }, () => { game.touchInput.fire = false; });
      bindTouchBtn(touchBtnWeapon, () => game.onKeyDown('KeyQ'));
      bindTouchBtn(touchBtnSmite, () => game.onKeyDown('KeyE'));
      bindTouchBtn(touchBtnPause, () => {
        if (game.screenMode === 'playing' && !game.gameOver && !game.stageCleared) {
          game.setPaused(!game.paused);
        }
      });
      bindTouchBtn(touchBtnSkip, () => {
        if (game.screenMode === 'cutscene') game.skipCutscene();
        else if (game.screenMode === 'playing' && game.stageIntro) game.skipStageIntro();
        else if (game.screenMode === 'playing' && game.bossDialogue) game.skipBossDialogue();
        else if (game.screenMode === 'playing' && game.inTraining) {
          game.inTraining = false;
          SFX.chest();
          game.start(0, false, false, false, true);
        }
      });
    }

    const btnOptionsBack = document.getElementById('btn-options-back');
    const btnCreditsBack = document.getElementById('btn-credits-back');

    if (btnTitleStart) {
      btnTitleStart.addEventListener('click', () => {
        if (touchUsed && !isFullscreenActive()) {
          toggleFullscreen();
        }
        game.score = 0;
        game.lives = 3;
        game.startTraining();
      });
    }
    if (btnTitleOptions) {
      btnTitleOptions.addEventListener('click', () => game.showScreen('options'));
    }
    if (btnTitleCredits) {
      btnTitleCredits.addEventListener('click', () => game.showScreen('credits'));
    }
    if (btnOptionsBack) {
      btnOptionsBack.addEventListener('click', () => game.showScreen('title'));
    }
    if (btnCreditsBack) {
      btnCreditsBack.addEventListener('click', () => game.showScreen('title'));
    }

    const openDonationLink = (tier) => {
      if (!tier || !tier.url || tier.url.includes('YOUR_HANDLE')) {
        if (donateNotice) {
          donateNotice.textContent = `Candle offering (${tier ? tier.price : ''}) is ready — add your Ko-fi handle or Stripe Payment Links in DONATION_CONFIG in game.js.`;
          donateNotice.classList.remove('hidden');
        }
        return;
      }
      if (donateNotice) donateNotice.classList.add('hidden');
      window.open(tier.url, '_blank', 'noopener,noreferrer');
    };

    if (donateTiersGrid) {
      donateTiersGrid.innerHTML = '';
      DONATION_CONFIG.tiers.forEach((tier) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `donate-tier-btn${tier.badge ? ' popular' : ''}`;
        btn.innerHTML = `
          ${tier.badge ? `<span class="donate-badge">${tier.badge}</span>` : ''}
          <div class="donate-tier-info">
            <div class="donate-tier-head">
              <span><span class="candle-flicker candle-glow">${tier.icon}</span> ${tier.name}</span>
            </div>
            <span class="donate-tier-desc">${tier.desc}</span>
          </div>
          <span class="donate-tier-price">${tier.price}</span>
        `;
        btn.addEventListener('click', () => openDonationLink(tier));
        donateTiersGrid.appendChild(btn);
      });
    }
    if (btnDonateCustom) {
      const c = DONATION_CONFIG.custom;
      btnDonateCustom.innerHTML = `
        <span class="donate-shine" aria-hidden="true"></span>
        ${c.badge ? `<span class="donate-badge">${c.badge}</span>` : ''}
        <div class="donate-tier-info">
          <div class="donate-tier-head"><span><span class="sparkle-twinkle">${c.icon}</span> ${c.name}</span></div>
          <span class="donate-tier-desc">${c.desc}</span>
        </div>
        <span class="donate-tier-price">${c.price} <span class="donate-arrow">→</span></span>
      `;
      btnDonateCustom.addEventListener('click', () => openDonationLink(c));
    }
    if (btnTitleDonate) {
      btnTitleDonate.addEventListener('click', () => {
        game.donateReturnMode = 'title';
        game.showScreen('donate');
      });
    }
    if (btnTitleDebug) {
      btnTitleDebug.addEventListener('click', () => {
        game.showWorldMap('debug', 0, null);
      });
    }
    if (btnDonateBack) {
      btnDonateBack.addEventListener('click', () => game.showScreen(game.donateReturnMode || 'title'));
    }
    if (btnVictoryDonate) {
      btnVictoryDonate.addEventListener('click', () => {
        game.donateReturnMode = 'victory';
        game.showScreen('donate');
      });
    }
    if (btnVictoryTitle) {
      btnVictoryTitle.addEventListener('click', () => {
        game.returnToTitle();
      });
    }

    [btnTitleStart, btnTitleOptions, btnTitleCredits, btnTitleDonate, btnTitleDebug]
      .filter(Boolean)
      .forEach((btn) => {
        btn.addEventListener('mouseenter', () => {
          const vis = getTitleButtons();
          const idx = vis.indexOf(btn);
          if (idx >= 0) {
            game.titleMenuIndex = idx;
            vis.forEach((b, j) => b.classList.toggle('selected', j === idx));
          }
        });
      });

    // Options Screen Controls
    const optMusic = document.getElementById('opt-music');
    const optMusicStyle = document.getElementById('opt-music-style');
    const optSfx = document.getElementById('opt-sfx');
    const optHero = document.getElementById('opt-hero');
    const optArmor = document.getElementById('opt-armor');

    if (optHero) {
      const heroCycle = [
        { id: 'johnathan', label: 'Father Johnathan' },
        { id: 'agnes', label: 'Sister Agnes' }
      ];
      let hIdx = 0;
      optHero.addEventListener('click', () => {
        hIdx = (hIdx + 1) % heroCycle.length;
        game.options.hero = heroCycle[hIdx].id;
        if (game.player) game.player.hero = game.options.hero;
        optHero.textContent = heroCycle[hIdx].label;
      });
    }

    if (optMusic) {
      optMusic.addEventListener('click', () => {
        if (!window.GameAudio) return;
        const on = window.GameAudio.toggleMusic();
        optMusic.textContent = on ? 'ON' : 'OFF';
        optMusic.classList.toggle('active', on);
      });
    }
    if (optMusicStyle) {
      const styleLabels = {
        hybrid: 'Cinematic Mix',
        flute: 'Medieval Flute',
        '8bit': '8-Bit Organ'
      };
      const syncMusicStyleBtn = (style) => {
        const key = styleLabels[style] ? style : 'hybrid';
        optMusicStyle.textContent = styleLabels[key];
        optMusicStyle.classList.toggle('active', key !== '8bit');
      };
      if (window.GameAudio && window.GameAudio.getMusicStyle) {
        syncMusicStyleBtn(window.GameAudio.getMusicStyle());
      }
      optMusicStyle.addEventListener('click', () => {
        if (!window.GameAudio || !window.GameAudio.toggleMusicStyle) return;
        const nextStyle = window.GameAudio.toggleMusicStyle();
        game.options.musicStyle = nextStyle;
        syncMusicStyleBtn(nextStyle);
      });
    }
    if (optSfx) {
      optSfx.addEventListener('click', () => {
        if (!window.GameAudio) return;
        const on = window.GameAudio.toggleSfx();
        optSfx.textContent = on ? 'ON' : 'OFF';
        optSfx.classList.toggle('active', on);
      });
    }
    if (optArmor) {
      const armorCycle = [
        { id: 'iron', label: 'Iron Templar (2-Hit)' },
        { id: 'golden', label: 'Golden Archangel (3-Hit)' },
        { id: 'drawers', label: 'Drawers (1-Hit)' }
      ];
      let aIdx = 0;
      optArmor.addEventListener('click', () => {
        aIdx = (aIdx + 1) % armorCycle.length;
        game.options.armor = armorCycle[aIdx].id;
        game.setArmor(game.options.armor);
        optArmor.textContent = armorCycle[aIdx].label;
      });
    }
    const optQuality = document.getElementById('opt-quality');
    if (optQuality) {
      const qualityCycle = [
        { id: 'auto', label: () => `Auto (${game.resolveRenderScale('auto')}×)` },
        { id: 'perf', label: () => 'Performance (1×)' },
        { id: 'standard', label: () => 'Standard (2×)' },
        { id: 'high', label: () => `High (${game.resolveRenderScale('high')}× Crisp)` }
      ];
      let qIdx = 0;
      optQuality.textContent = qualityCycle[0].label();
      optQuality.addEventListener('click', () => {
        qIdx = (qIdx + 1) % qualityCycle.length;
        const choice = qualityCycle[qIdx];
        game.setGraphicsQuality(choice.id);
        optQuality.textContent = choice.label();
      });
    }

    // Register PWA Service Worker for installable fullscreen & offline play
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    // Boot directly onto the Title Screen
    game.showScreen('title');
  });
})();
