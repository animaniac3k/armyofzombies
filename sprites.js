// ============================================================================
// ARMY OF ZOMBIES: CHRONICLES OF FATHER JOHNATHAN BLACKWOOD
// Procedural Gothic Pixel/Vector Canvas Renderer (5-Layer Parallax, Sprites, Bosses, HUD)
// ============================================================================

window.SpriteRenderer = (() => {
  const GROUND_Y = 366;

  const GRAD_CACHE = new WeakMap();
  function getCachedGrad(ctx, key, factory) {
    let map = GRAD_CACHE.get(ctx);
    if (!map) {
      map = new Map();
      GRAD_CACHE.set(ctx, map);
    }
    let grad = map.get(key);
    if (!grad) {
      grad = factory(ctx);
      map.set(key, grad);
    }
    return grad;
  }

  function drawForegroundWeather(ctx, w, h, camX, level, t) {
    if (window.PixelBackgrounds && window.PixelBackgrounds.drawStageForeground) {
      window.PixelBackgrounds.drawStageForeground(ctx, w, h, camX, level, t);
    }
  }

  function drawParallaxBackground(ctx, w, h, camX, level, t, platformsOverride, pitsOverride) {
    if (window.PixelBackgrounds && window.PixelBackgrounds.drawStageBackground) {
      window.PixelBackgrounds.drawStageBackground(ctx, w, h, camX, level, t, platformsOverride, pitsOverride);
      return;
    }
    const p = level.palette;
    ctx.fillStyle = p.skyBottom || '#0f172a';
    ctx.fillRect(0, 0, w, GROUND_Y);
    ctx.fillStyle = p.groundFill || '#020617';
    ctx.fillRect(0, GROUND_Y, w, h - GROUND_Y);
  }

  const CHEST16_CACHE = {};
  function getChest16Sprite(variant) {
    if (CHEST16_CACHE[variant]) return CHEST16_CACHE[variant];
    const c = document.createElement('canvas');
    c.width = 40;
    c.height = 40;
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    const r = (x, y, w, h, col) => {
      g.fillStyle = col;
      g.fillRect(x, y, w, h);
    };

    if (variant === 'trapped') {
      // Dark mimic chest with jagged bone fangs & glowing red eyes
      r(3, 15, 34, 24, '#09040f');
      r(4, 16, 32, 22, '#2e1065');
      r(5, 17, 30, 19, '#4c0519');
      r(2, 4, 36, 11, '#09040f');
      r(3, 5, 34, 9, '#7f1d1d');
      r(4, 5, 32, 3, '#ef4444');
      // Maw & glowing eyes
      r(6, 15, 28, 12, '#040208');
      r(12, 18, 4, 4, '#ef4444');
      r(24, 18, 4, 4, '#ef4444');
      r(13, 19, 2, 2, '#fef08a');
      r(25, 19, 2, 2, '#fef08a');
      // Fangs
      for (let fx = 7; fx <= 29; fx += 5) {
        r(fx, 14, 3, 4, '#f8fafc');
        r(fx + 1, 24, 3, 4, '#e2e8f0');
      }
      // Iron corner bands
      r(4, 16, 3, 22, '#475569');
      r(33, 16, 3, 22, '#475569');
    } else if (variant === 'opened') {
      // Opened oak & brass relic chest
      r(3, 16, 34, 23, '#060911');
      r(4, 17, 32, 21, '#451a03');
      r(5, 18, 30, 18, '#78350f');
      for (let px = 6; px <= 30; px += 6) r(px, 19, 1, 16, '#451a03');
      // Open lid recessed behind
      r(3, 9, 34, 8, '#060911');
      r(4, 10, 32, 6, '#291003');
      r(5, 11, 30, 3, '#92400e');
      // Brass trim & iron straps
      r(4, 17, 3, 21, '#b45309');
      r(33, 17, 3, 21, '#b45309');
      r(4, 17, 32, 2, '#fbbf24');
      r(17, 17, 6, 6, '#d97706');
    } else {
      // Closed 16-bit iron-bound oak relic chest with gold cross clasp & beveled highlights
      r(2, 11, 36, 28, '#060911');
      // Domed oak lid
      r(3, 12, 34, 9, '#78350f');
      r(4, 12, 32, 4, '#b45309');
      r(5, 12, 30, 2, '#d97706');
      // Body planks
      r(4, 21, 32, 17, '#5c280a');
      r(5, 22, 30, 14, '#78350f');
      for (let py = 25; py <= 33; py += 4) r(5, py, 30, 1, '#451a03');
      // Wrought-iron/gold straps & rivets
      r(6, 12, 4, 26, '#b45309');
      r(7, 12, 2, 26, '#fbbf24');
      r(30, 12, 4, 26, '#b45309');
      r(31, 12, 2, 26, '#fbbf24');
      r(4, 20, 32, 2, '#fbbf24');
      r(4, 36, 32, 2, '#92400e');
      // Central sanctified gold cross clasp
      r(17, 14, 6, 14, '#b45309');
      r(18, 15, 4, 12, '#fde047');
      r(14, 18, 12, 5, '#b45309');
      r(15, 19, 10, 3, '#fde047');
      r(19, 16, 2, 4, '#ffffff');
    }

    CHEST16_CACHE[variant] = c;
    return c;
  }

  function drawChest(ctx, x, y, opened, t, trapped = false, levelId = 0) {
    ctx.save();
    ctx.translate(x, y);
    if (levelId === 1) {
      ctx.imageSmoothingEnabled = false;
      if (!opened) {
        const chestGlow = getGlowSprite('chestGlow', 64, [
          [0, 'rgba(254, 240, 138, 0.78)'],
          [0.45, 'rgba(253, 224, 71, 0.50)'],
          [0.72, 'rgba(250, 204, 21, 0.22)'],
          [1, 'rgba(250, 204, 21, 0)']
        ]);
        const pulse = Math.sin(t * 5);
        ctx.globalAlpha = 0.62 + 0.32 * pulse;
        ctx.drawImage(chestGlow, -32, -46, 64, 64);
        ctx.globalAlpha = 1;
      }
      const sprite = getChest16Sprite(trapped ? 'trapped' : opened ? 'opened' : 'closed');
      ctx.drawImage(sprite, -20, -39, 40, 40);
      ctx.restore();
      return;
    }
    if (!opened) {
      // Uniform golden halo around chest (balanced between soft gradient & clear visibility)
      const chestGlow = getGlowSprite('chestGlow', 64, [
        [0, 'rgba(254, 240, 138, 0.78)'],
        [0.45, 'rgba(253, 224, 71, 0.50)'],
        [0.72, 'rgba(250, 204, 21, 0.22)'],
        [1, 'rgba(250, 204, 21, 0)']
      ]);
      const pulse = Math.sin(t * 5);
      ctx.globalAlpha = 0.62 + 0.32 * pulse;
      ctx.drawImage(chestGlow, -32, -46, 64, 64);
      ctx.globalAlpha = 1;

      // Chest base
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-16, -22, 32, 22);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.strokeRect(-16, -22, 32, 22);
      ctx.fillStyle = '#92400e';
      ctx.fillRect(-17, -28, 34, 8);
      ctx.strokeRect(-17, -28, 34, 8);
      // Cross clasp
      ctx.fillStyle = '#fde047';
      ctx.fillRect(-3, -24, 6, 12);
      ctx.fillRect(-6, -20, 12, 4);
      // Subtle soft shimmer over front so chest catches the golden light
      ctx.globalAlpha = 0.16 + 0.12 * pulse;
      ctx.drawImage(chestGlow, -22, -37, 44, 44);
      ctx.globalAlpha = 1;
    } else if (trapped) {
      // Sprung mimic trap: charred crimson-violet jaws + bone fangs + glowing red eyes
      ctx.fillStyle = '#2e1065';
      ctx.fillRect(-16, -22, 32, 22);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.strokeRect(-16, -22, 32, 22);
      // Open jaw lid tilted back
      ctx.fillStyle = '#4c0519';
      ctx.fillRect(-17, -34, 34, 9);
      ctx.strokeRect(-17, -34, 34, 9);
      // Dark maw & glowing mimic eyes
      ctx.fillStyle = '#09040f';
      ctx.fillRect(-13, -24, 26, 10);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-7, -21, 4, 4);
      ctx.fillRect(3, -21, 4, 4);
      // Jagged bone fangs along upper & lower jaw
      ctx.fillStyle = '#f8fafc';
      for (let fx = -12; fx <= 8; fx += 6) {
        ctx.beginPath();
        ctx.moveTo(fx, -25);
        ctx.lineTo(fx + 2, -19);
        ctx.lineTo(fx + 4, -25);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(fx + 1, -13);
        ctx.lineTo(fx + 3, -18);
        ctx.lineTo(fx + 5, -13);
        ctx.fill();
      }
    } else {
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-16, -22, 32, 22);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.strokeRect(-16, -22, 32, 22);
      ctx.fillStyle = '#451a03';
      ctx.fillRect(-16, -26, 32, 6);
    }
    ctx.restore();
  }

  let _northGateBack = null;
  let _northGateRightFront = null;

  function getNorthGateSprites() {
    if (_northGateBack && _northGateRightFront) {
      return { back: _northGateBack, front: _northGateRightFront };
    }
    // 96x128 native 16-bit ashlar stone gatehouse matching Stage I Borderland Kirk & Mausoleum stonework
    const GW = 96;
    const GH = 128;
    const mk = () => {
      const c = document.createElement('canvas');
      c.width = GW;
      c.height = GH;
      const g = c.getContext('2d');
      g.imageSmoothingEnabled = false;
      return {
        c,
        g,
        rect: (x, y, w, h, col) => {
          g.fillStyle = col;
          g.fillRect(x, y, w, h);
        }
      };
    };

    const paintStoneWall = (h, x, y, w, hPx, seed = 1) => {
      const rows = Math.ceil(hPx / 10);
      h.rect(x, y, w, hPx, '#040812');
      for (let r = 0; r < rows; r++) {
        const sy = y + r * 10;
        const sh = Math.min(9, y + hPx - sy);
        const off = (r % 2) * 9;
        for (let lx = -off; lx < w; lx += 18) {
          const sx = Math.max(x, x + lx);
          const sw = Math.min(x + w, x + lx + 17) - sx;
          if (sw <= 1 || sh <= 1) continue;
          const t = ((r * 7 + lx + seed) & 7);
          h.rect(sx, sy, sw, sh, t >= 6 ? '#1e3357' : t >= 2 ? '#122038' : '#0b1424');
          h.rect(sx, sy, sw, 1, '#355587');
          h.rect(sx, sy + sh - 1, sw, 1, '#040812');
        }
      }
    };

    // Back layer: symmetrical 16-bit ashlar gatehouse & pointed gothic portal (rendered BEHIND hero)
    const b = mk();
    // Stepped merlon silhouette outline
    [8, 40, 72].forEach((mx) => b.rect(mx - 1, 4, 18, 16, '#040812'));
    b.rect(8, 16, 80, 102, '#040812');
    b.rect(4, 114, 88, 14, '#040812');

    // Main stone gatehouse & battlements
    paintStoneWall(b, 10, 18, 76, 98, 5);
    [9, 41, 73].forEach((mx, idx) => {
      paintStoneWall(b, mx, 6, 14, 13, 17 + idx);
      b.rect(mx - 1, 5, 16, 3, '#355587');
      b.rect(mx, 5, 14, 1, '#5b87c4');
    });
    // Beveled stone cornice & plinth
    b.rect(8, 16, 80, 5, '#1e3357');
    b.rect(8, 16, 80, 2, '#4770ab');
    b.rect(6, 114, 84, 11, '#122038');
    b.rect(6, 114, 84, 3, '#2d4c7a');
    b.rect(6, 114, 84, 1, '#547cb8');

    // Hanging emerald moss tufts matching Stage I brickwork
    [12, 76].forEach((mx) => {
      b.rect(mx, 21, 8, 3, '#059669');
      b.rect(mx + 2, 24, 4, 2, '#10b981');
    });
    b.rect(8, 112, 10, 3, '#047857');
    b.rect(78, 112, 10, 3, '#047857');

    // Pointed Gothic portal arch centered at x = 48 (w = 36, rows from y = 38..124)
    b.rect(30, 52, 36, 72, '#020408');
    for (let ay = 0; ay < 16; ay++) {
      const half = Math.max(2, Math.round(18 * Math.pow(ay / 16, 0.72)));
      b.rect(48 - half, 36 + ay, half * 2, 2, '#020408');
      b.rect(48 - half - 2, 36 + ay, 2, 2, '#2d4c7a');
      b.rect(48 + half, 36 + ay, 2, 2, '#122038');
    }
    b.rect(28, 52, 2, 64, '#2d4c7a');
    b.rect(66, 52, 2, 64, '#0f1c30');
    // Raised wrought-iron portcullis spikes peeking beneath keystone
    [34, 40, 46, 52, 58, 62].forEach((px) => {
      b.rect(px, 46, 2, 10, '#1e293b');
      b.rect(px, 55, 2, 2, '#64748b');
    });
    // Silver cross relief sigil set into keystone above arch
    b.rect(46, 23, 4, 11, '#94a3b8');
    b.rect(47, 23, 2, 10, '#ffffff');
    b.rect(42, 27, 12, 3, '#e2e8f0');
    b.rect(47, 27, 2, 2, '#ffffff');
    // Iron brazier sconce brackets (left & right pier)
    [18, 74].forEach((bx) => {
      b.rect(bx, 68, 5, 8, '#0f172a');
      b.rect(bx - 2, 66, 9, 3, '#334155');
      b.rect(bx - 1, 66, 7, 1, '#64748b');
    });

    // Front layer: right stone pier (x >= 66) so hero passes behind the pier into the black arch
    const f = mk();
    f.rect(71, 4, 18, 16, '#040812');
    f.rect(66, 16, 22, 102, '#040812');
    f.rect(66, 114, 26, 14, '#040812');
    paintStoneWall(f, 67, 18, 19, 98, 11);
    paintStoneWall(f, 73, 6, 14, 13, 19);
    f.rect(72, 5, 16, 3, '#355587');
    f.rect(73, 5, 14, 1, '#5b87c4');
    f.rect(66, 16, 22, 5, '#1e3357');
    f.rect(66, 16, 22, 2, '#4770ab');
    f.rect(66, 52, 2, 64, '#0f1c30');
    f.rect(76, 21, 8, 3, '#059669');
    f.rect(66, 114, 24, 11, '#122038');
    f.rect(66, 114, 24, 3, '#2d4c7a');
    f.rect(74, 68, 5, 8, '#0f172a');
    f.rect(72, 66, 9, 3, '#334155');
    f.rect(73, 66, 7, 1, '#64748b');

    _northGateBack = b.c;
    _northGateRightFront = f.c;
    return { back: _northGateBack, front: _northGateRightFront };
  }

  const GLOW_SPRITES = {};
  function getGlowSprite(key, size, stops) {
    if (GLOW_SPRITES[key]) return GLOW_SPRITES[key];
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const gctx = c.getContext('2d');
    const r = size / 2;
    const g = gctx.createRadialGradient(r, r, Math.max(0.5, r * 0.06), r, r, r);
    for (const [offset, col] of stops) g.addColorStop(offset, col);
    gctx.fillStyle = g;
    gctx.fillRect(0, 0, size, size);
    GLOW_SPRITES[key] = c;
    return c;
  }

  function drawGateTorch(ctx, fx, fy, flicker, idx, t = 0) {
    const wave =
      Math.sin(t * (5.8 + idx * 1.3) + idx * 2.4) * 0.55 +
      Math.cos(t * 9.2 + idx * 3.7) * 0.45;
    const glowR = 15 + wave * 1.8;
    const glowA = 0.21 + wave * 0.03;
    const sprite = getGlowSprite('torchWarm', 36, [
      [0, 'rgba(253, 224, 71, 1)'],
      [0.45, 'rgba(249, 115, 22, 0.48)'],
      [1, 'rgba(249, 115, 22, 0)']
    ]);
    const prevAlpha = ctx.globalAlpha;
    ctx.globalAlpha = prevAlpha * glowA;
    ctx.drawImage(sprite, fx - glowR, fy - 3 - glowR, glowR * 2, glowR * 2);
    ctx.globalAlpha = prevAlpha;
    ctx.fillStyle = '#ea580c';
    ctx.fillRect(fx - 2, fy - 4 - ((flicker + idx) % 2), 5, 5);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(fx - 1, fy - 5 + ((flicker + idx) % 2), 3, 4);
  }

  function drawNorthGate(ctx, x, t = 0, layer = 'full') {
    const { back, front } = getNorthGateSprites();
    const scale = 1;
    const drawW = back.width * scale;   // 96px
    const drawH = back.height * scale;  // 128px
    const left = Math.round(x - drawW / 2);
    const top = Math.round(GROUND_Y + 8 - drawH);
    const flicker = Math.floor(t * 10) % 2;

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (layer === 'back' || layer === 'full') {
      ctx.drawImage(back, left, top, drawW, drawH);
      drawGateTorch(ctx, Math.round(x - 28), top + 64, flicker, 0, t);
    }
    if (layer === 'front' || layer === 'full') {
      ctx.drawImage(front, left, top, drawW, drawH);
      drawGateTorch(ctx, Math.round(x + 28), top + 64, flicker, 1, t);

      ctx.imageSmoothingEnabled = true;
      ctx.font = 'bold 10px "Crimson Pro", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#020617';
      ctx.fillText('NORTH GATE →', x + 1, top - 7);
      ctx.fillStyle = '#fde047';
      ctx.fillText('NORTH GATE →', x, top - 8);
    }
    ctx.restore();
  }

  function drawHeldWeapon(ctx, player, t) {
    const wKey = player.weapon || 'fist';
    if (wKey === 'fist' || (player.fireCooldown || 0) > 0 || player.state === 'ascend' || player.invulnTimer > 1.38) {
      return;
    }
    const isCrouching = player.crouching || player.state === 'crouch';
    const dir = player.dir || 1;
    const aim = player.aim || 'right';
    const bob = player.moving ? Math.sin(t * 14) * 1.5 : Math.sin(t * 3.8) * 0.5;

    let handX = player.x + dir * (isCrouching ? 12 : 11);
    let handY = player.y + (isCrouching ? 29 : 19) + bob;

    if (aim === 'up') {
      handX = player.x + dir * 6;
      handY = player.y + (isCrouching ? 14 : 6) + bob;
    } else if (aim === 'down') {
      handX = player.x + dir * 12;
      handY = player.y + (isCrouching ? 33 : 25) + bob;
    }

    ctx.save();
    ctx.translate(handX, handY);
    if (dir < 0 && aim !== 'up') {
      ctx.scale(-1, 1);
      ctx.rotate(aim === 'down' ? 0.35 : 0);
    } else if (aim === 'up') {
      ctx.rotate(-0.2 * dir);
    } else {
      ctx.rotate(aim === 'down' ? 0.35 : 0);
    }

    if (window.PixelSprites && window.PixelSprites.BANKS.weapons[wKey]) {
      ctx.imageSmoothingEnabled = false;
      const icon = window.PixelSprites.BANKS.weapons[wKey];
      if (wKey === 'sword') {
        ctx.rotate(-0.45);
        ctx.drawImage(icon, -6, -16, 22, 22);
      } else if (wKey === 'daggers') {
        ctx.rotate(0.2);
        ctx.drawImage(icon, -6, -9, 16, 16);
      } else {
        ctx.drawImage(icon, -7, -8, 15, 15);
      }
    } else {
      ctx.fillStyle = wKey === 'holywater' ? '#38bdf8' : (wKey === 'sword' || wKey === 'goldcross') ? '#e2e8f0' : wKey === 'daggers' ? '#f472b6' : wKey === 'crucifix' ? '#90e0ef' : '#fde047';
      ctx.fillRect(-3, -6, 6, 12);
    }
    ctx.restore();
  }

  function drawJohnathan(ctx, player, t) {
    ctx.save();
    if (player.state !== 'ascend' && player.invulnTimer > 0 && Math.floor(t * 14) % 2 === 0) {
      ctx.globalAlpha *= 0.58;
    }

    // Sanctuary Bell Smite: smooth, delicate semi-transparent sound waves & subtle wash up to 200px left & right
    if (player.smiteTimer > 0 || player.state === 'smite') {
      const prog = player.smiteTimer > 0
        ? Math.max(0, Math.min(1, 1 - player.smiteTimer / 0.90))
        : 0.45;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.lineCap = 'round';
      ctx.translate(player.x, player.y + 22);
      const maxR = 200;

      // Subtle atmospheric golden radial wash fading smoothly outward
      const washR = 36 + (1 - Math.pow(1 - prog, 2)) * (maxR - 36);
      const washSprite = getGlowSprite('smiteWaveWash', 128, [
        [0, 'rgba(254, 240, 138, 0.16)'],
        [0.55, 'rgba(253, 224, 71, 0.08)'],
        [1, 'rgba(253, 224, 71, 0)']
      ]);
      ctx.globalAlpha = Math.max(0, 1 - prog) * 0.9;
      ctx.drawImage(washSprite, -washR, -washR, washR * 2, washR * 2);

      // Three sleek, thin anti-aliased wave arcs easing smoothly outward
      const waves = [
        { start: 0.0, span: 0.68, color: 'rgba(254, 240, 138, 0.52)', width: 2.0 },
        { start: 0.16, span: 0.68, color: 'rgba(253, 224, 71, 0.44)', width: 1.6 },
        { start: 0.32, span: 0.68, color: 'rgba(255, 255, 255, 0.38)', width: 1.3 }
      ];
      for (const wv of waves) {
        if (prog < wv.start || prog > wv.start + wv.span) continue;
        const wp = (prog - wv.start) / wv.span;
        const ease = 1 - Math.pow(1 - wp, 2);
        const r = 16 + ease * (maxR - 16);
        ctx.globalAlpha = Math.pow(Math.max(0, 1 - wp), 1.35);
        ctx.strokeStyle = wv.color;
        ctx.lineWidth = Math.max(0.8, wv.width * (1 - wp * 0.4));
        ctx.beginPath();
        ctx.arc(0, 0, r, -0.85, 0.85);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, r, Math.PI - 0.85, Math.PI + 0.85);
        ctx.stroke();
      }
      if (prog < 0.32) {
        const rp = prog / 0.32;
        const ringR = 16 + (1 - Math.pow(1 - rp, 2)) * 46;
        ctx.globalAlpha = Math.pow(1 - rp, 1.4) * 0.36;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(0, 0, ringR, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    if (window.PixelSprites && window.PixelSprites.drawAnimatedJohnathan(ctx, player, t)) {
      drawHeldWeapon(ctx, player, t);
      ctx.restore();
      return;
    }

    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.scale(player.dir, 1);

    const armor = player.armor || 'iron'; // 'golden' | 'iron' | 'drawers'
    const isCrouching = player.crouching || player.state === 'crouch';
    const legSwing = Math.sin(t * 14) * (player.moving ? 6 : 0);

    // Double Jump "Leap of Faith" luminous wings
    if (player.doubleJumped || player.state === 'doublejump') {
      ctx.save();
      ctx.fillStyle = 'rgba(250, 204, 21, 0.72)';
      ctx.beginPath();
      ctx.moveTo(-6, 16);
      ctx.quadraticCurveTo(-38, -8, -42, 18);
      ctx.quadraticCurveTo(-22, 24, -6, 26);
      ctx.fill();
      ctx.restore();
    }

    // Flowing clerical cloak/cassock cape
    if (armor !== 'drawers') {
      ctx.fillStyle = armor === 'golden' ? '#b45309' : player.hero === 'agnes' ? '#3f4551' : '#1e293b';
      ctx.beginPath();
      ctx.moveTo(-4, 12);
      ctx.lineTo(-20 - Math.sin(t * 10) * 4, 42);
      ctx.lineTo(-4, 44);
      ctx.closePath();
      ctx.fill();
    }

    if (isCrouching) {
      ctx.translate(0, 12);
    }

    // Legs / Drawers
    if (armor === 'drawers') {
      // Classic Ghosts 'n Goblins white linen priestly drawers with red cross stitch!
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-10, 26, 20, 12);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-4, 29, 8, 2);
      ctx.fillRect(-1, 27, 2, 7);
      // Bare legs
      ctx.fillStyle = '#fed7aa';
      ctx.fillRect(-8 + legSwing * 0.5, 38, 5, 10);
      ctx.fillRect(3 - legSwing * 0.5, 38, 5, 10);
    } else {
      // Boots & Cassock hem
      ctx.fillStyle = player.hero === 'agnes' && armor === 'iron' ? '#2b3038' : '#0f172a';
      ctx.fillRect(-9 + legSwing * 0.5, 36, 7, 12);
      ctx.fillRect(2 - legSwing * 0.5, 36, 7, 12);
    }

    // Torso / Vestments
    if (armor === 'golden') {
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-11, 13, 22, 25);
      ctx.fillStyle = '#d97706';
      ctx.fillRect(-11, 13, 22, 5);
      ctx.fillRect(-3, 18, 6, 18); // Gold stole
      // Golden halo behind head
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.8)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 3, 13, 0, Math.PI * 2);
      ctx.stroke();
    } else if (armor === 'iron') {
      ctx.fillStyle = player.hero === 'agnes' ? '#3f4551' : '#1e293b';
      ctx.fillRect(-11, 13, 22, 25);
      // Silver Templar breastplate & cross
      ctx.fillStyle = player.hero === 'agnes' ? '#4c5361' : '#94a3b8';
      ctx.fillRect(-9, 15, 18, 12);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(-2, 16, 4, 10);
      ctx.fillRect(-5, 19, 10, 3);
    } else {
      // Bare-chested with rosary beads over white clerical collar
      ctx.fillStyle = '#fed7aa';
      ctx.fillRect(-9, 14, 18, 14);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-6, 12, 12, 3);
    }

    // White Clerical Collar (for armored forms)
    if (armor !== 'drawers') {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-6, 11, 12, 4);
    }

    // Hero Head & Hair / Wimple
    if (player.hero === 'agnes') {
      if (armor === 'drawers') {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-13, 0, 8, 22);
        ctx.fillStyle = '#fed7aa';
        ctx.fillRect(-7, -2, 14, 13);
        ctx.fillStyle = '#451a03';
        ctx.fillRect(-8, -5, 16, 6);
        ctx.fillRect(-14, -2, 7, 9);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(-8, -1, 2, 6);
      } else {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-8, -3, 15, 15);
        ctx.fillStyle = armor === 'golden' ? '#b45309' : '#2b3038';
        ctx.fillRect(-9, -6, 16, 5);
        ctx.fillRect(-12, -2, 6, 18);
        ctx.fillStyle = '#fed7aa';
        ctx.fillRect(-3, 0, 9, 10);
      }
    } else {
      ctx.fillStyle = '#fed7aa';
      ctx.fillRect(-7, -2, 14, 13);
      ctx.fillStyle = '#3f2312';
      ctx.fillRect(-8, -5, 16, 6);
      ctx.fillRect(-8, -2, 4, 7);
    }
    // Determined eyes
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(2, 2, 3, 3);

    // Attack arm
    ctx.fillStyle = armor === 'golden' ? '#fbbf24' : armor === 'iron' ? (player.hero === 'agnes' ? '#4c5361' : '#64748b') : '#fed7aa';
    if (player.aim === 'up') {
      ctx.fillRect(2, -10, 5, 18);
    } else if (player.aim === 'down') {
      ctx.fillRect(6, 18, 10, 5);
    } else {
      ctx.fillRect(4, 15, 13, 5);
    }

    ctx.restore();
    drawHeldWeapon(ctx, player, t);
    ctx.restore();
  }

  function drawProjectile(ctx, proj, t) {
    if (proj.weapon === 'fist' && proj.melee) {
      const ang = proj.rot || 0;
      const prog = Math.max(0, Math.min(1, 1 - (proj.life / 0.14)));
      const reach = 10 + Math.sin(prog * Math.PI) * 14;
      ctx.save();
      ctx.translate(proj.x, proj.y);
      ctx.rotate(ang);
      // Extended punching fist + golden blessed knuckle burst (visible in all directions including up & down)
      if (Math.abs(Math.sin(ang)) > 0.35) {
        ctx.fillStyle = '#111827';
        ctx.fillRect(0, -2, reach - 3, 4);
        ctx.fillStyle = '#fed7aa';
        ctx.fillRect(reach - 4, -3, 6, 6);
        ctx.fillStyle = '#fdba74';
        ctx.fillRect(reach, -2, 2, 4);
      }
      ctx.strokeStyle = `rgba(253, 224, 71, ${0.75 * (1 - prog * 0.5)})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(reach - 1, 0, 8 + prog * 5, -0.75, 0.75);
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (proj.weapon === 'sword' && proj.melee) {
      // Melee broadsword swing anchored directly at Johnathan's hand
      ctx.save();
      ctx.translate(proj.x, proj.y);
      ctx.rotate(proj.rot || 0);
      const prog = Math.max(0, Math.min(1, 1 - (proj.life / 0.18)));
      const sweep = -1.0 + prog * 2.0;

      ctx.strokeStyle = `rgba(226, 232, 240, ${0.55 * (1 - prog * 0.5)})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 30, -1.0, sweep);
      ctx.stroke();

      ctx.rotate(sweep);

      const icon = window.PixelSprites && window.PixelSprites.BANKS.weapons[proj.weapon];
      if (icon) {
        ctx.imageSmoothingEnabled = false;
        ctx.save();
        ctx.translate(2, 0);
        ctx.rotate(Math.PI / 4);
        const sz = 32;
        ctx.drawImage(icon, -5, -sz + 6, sz, sz);
        ctx.restore();
      } else {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-4, -3, 30, 6);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(-6, -8, 4, 16);
      }
      ctx.restore();
      return;
    }

    if (window.PixelSprites && window.PixelSprites.BANKS.weapons[proj.weapon]) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.translate(proj.x, proj.y);
      const spinDir = (proj.vx || 0) < 0 ? -1 : 1;
      if (proj.weapon === 'sword') {
        ctx.rotate(t * 18 * spinDir);
      } else if (proj.weapon === 'crucifix' || proj.weapon === 'goldcross' || proj.weapon === 'holywater' || proj.weapon === 'enemy_bone') {
        ctx.rotate(t * 14 * spinDir);
      } else if (proj.weapon === 'daggers') {
        ctx.rotate((proj.rot !== undefined ? proj.rot : Math.atan2(proj.vy || 0, proj.vx || 1)) + Math.PI / 4);
      }
      const icon = window.PixelSprites.BANKS.weapons[proj.weapon];
      ctx.drawImage(icon, -12, -12, 24, 24);
      ctx.restore();
      return;
    }

    ctx.save();
    ctx.translate(proj.x, proj.y);

    if (proj.weapon === 'crucifix' || proj.weapon === 'goldcross') {
      ctx.rotate((proj.rot || t * 14));
      ctx.fillStyle = proj.weapon === 'goldcross' ? '#e2e8f0' : '#90e0ef';
      ctx.fillRect(-3, -12, 6, 24);
      ctx.fillRect(-9, -6, 18, 5);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-3, -12, 6, 24);
    } else if (proj.weapon === 'holywater') {
      ctx.rotate(proj.rot || t * 8);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(0, 2, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(-3, -9, 6, 6);
    } else if (proj.weapon === 'holyfire') {
      const flameH = 22 + Math.sin(t * 20) * 6;
      const grad = getCachedGrad(ctx, 'proj:holyfire', (c) => {
        const g = c.createLinearGradient(0, 10, 0, -28);
        g.addColorStop(0, '#0284c7');
        g.addColorStop(0.5, '#38bdf8');
        g.addColorStop(1, '#e0f2fe');
        return g;
      });
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(-22, 10);
      ctx.quadraticCurveTo(-10, -flameH, 0, 2);
      ctx.quadraticCurveTo(10, -flameH * 1.15, 22, 10);
      ctx.closePath();
      ctx.fill();
    } else if (proj.weapon === 'sword') {
      ctx.rotate(t * 18);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(-2, -14, 4, 22);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(-7, 6, 14, 3);
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(-2, 9, 4, 5);
    } else if (proj.weapon === 'daggers') {
      ctx.rotate(proj.rot || Math.atan2(proj.vy || 0, proj.vx || 1));
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(-10, -3);
      ctx.lineTo(12, 0);
      ctx.lineTo(-10, 3);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#f472b6';
      ctx.fillRect(-13, -4, 4, 8);
    } else if (proj.weapon === 'enemy_bone') {
      ctx.rotate(t * 10);
      ctx.fillStyle = '#e7e5e4';
      ctx.fillRect(-8, -2, 16, 4);
      ctx.beginPath();
      ctx.arc(-8, 0, 3.5, 0, Math.PI * 2);
      ctx.arc(8, 0, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (proj.weapon === 'enemy_cleaver') {
      ctx.rotate(t * 12);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-12, -8, 22, 12);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(2, -8, 8, 5);
    } else if (proj.weapon === 'enemy_wisp' || proj.weapon === 'enemy_hellfire') {
      ctx.fillStyle = proj.weapon === 'enemy_wisp' ? '#69f0ae' : '#00e676';
      ctx.beginPath();
      ctx.arc(0, 0, 9 + Math.sin(t * 16) * 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (proj.weapon === 'enemy_sonic') {
      ctx.strokeStyle = '#ff4081';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 12 + Math.sin(t * 18) * 3, 0, Math.PI * 2);
      ctx.stroke();
    } else if (proj.weapon === 'enemy_musket') {
      ctx.fillStyle = 'rgba(251, 146, 60, 0.45)';
      ctx.fillRect(-12, -2.5, 10, 5);
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-1, -1, 1.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (proj.weapon === 'enemy_lantern') {
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 7 + Math.sin(t * 16) * 1.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (proj.weapon === 'enemy_shockwave') {
      ctx.fillStyle = '#a855f7';
      ctx.beginPath();
      ctx.moveTo(-10, 8);
      ctx.lineTo(0, -10);
      ctx.lineTo(10, 8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#00e676';
      ctx.fillRect(-6, 3, 12, 5);
    } else {
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawEnemy(ctx, e, levelId, t) {
    const drewPixel = window.PixelSprites && window.PixelSprites.drawAnimatedEnemy(ctx, e, t);
    if (drewPixel) {
      // Visual tells: metallic spark on shield block & telegraph glint before pounce/shot/slam
      if (e.shieldFlash > 0) {
        const sx = e.x + (e.dir || -1) * 14;
        const sy = e.y + (e.height || 48) * 0.48;
        ctx.save();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(sx, sy, 9, -0.9, 0.9);
        ctx.stroke();
        ctx.restore();
      }
      if (e.attackPoseTimer > 0 && e.behavior === 'shield_march') {
        const dir = e.dir || -1;
        ctx.save();
        ctx.translate(e.x + dir * 20, e.y + 20);
        ctx.scale(dir, 1);
        ctx.globalAlpha = Math.min(1, e.attackPoseTimer * 4.2);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(-4, 0, 15, -0.95, 0.95);
        ctx.stroke();
        ctx.strokeStyle = '#69f0ae';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(-2, 0, 16, -0.75, 0.75);
        ctx.stroke();
        ctx.restore();
      }
      if (e.behavior === 'ground_grab' && e.grabState === 'warn') {
        ctx.save();
        ctx.fillStyle = '#fb7185';
        ctx.globalAlpha = 0.45 + 0.35 * Math.sin(t * 28);
        ctx.fillRect(e.x - 8, GROUND_Y - 2, 16, 2);
        ctx.restore();
      } else if (e.behavior === 'ground_grab' && e.grabState === 'grabbing') {
        ctx.save();
        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = 0.45 + 0.35 * Math.sin(t * 24);
        ctx.beginPath();
        ctx.arc(e.x, GROUND_Y - 14, 13 + Math.sin(t * 18) * 2, Math.PI, 0);
        ctx.stroke();
        ctx.restore();
      }
      if (e.telegraphTimer > 0) {
        ctx.save();
        ctx.fillStyle = e.behavior === 'musket_shot' ? '#fde047' : e.behavior === 'summon' ? '#00e676' : '#fb7185';
        ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 28);
        ctx.beginPath();
        ctx.arc(e.x + (e.dir || -1) * 10, e.y + 8, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      return;
    }

    ctx.save();
    ctx.translate(e.x, e.y);
    ctx.fillStyle = '#475569';
    ctx.fillRect(-Math.round((e.width || 30) / 2), 0, e.width || 30, e.height || 46);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect((e.dir || -1) * 4, 8, 4, 4);
    ctx.restore();
  }

  function drawCheckpointMarker(ctx, x, lit, t, isSanctuary = false, levelId = 0) {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (levelId === 1) {
      // 16-bit carved gothic stone lantern waystone / shrine
      const px = Math.round(x);
      // Stepped ashlar plinth
      ctx.fillStyle = '#060c17';
      ctx.fillRect(px - 10, GROUND_Y - 8, 20, 8);
      ctx.fillStyle = '#1d324f';
      ctx.fillRect(px - 9, GROUND_Y - 7, 18, 6);
      ctx.fillStyle = '#4f78b0';
      ctx.fillRect(px - 9, GROUND_Y - 7, 18, 2);

      // Carved stone pillar shaft
      ctx.fillStyle = '#060c17';
      ctx.fillRect(px - 7, GROUND_Y - 30, 14, 22);
      ctx.fillStyle = '#15253d';
      ctx.fillRect(px - 6, GROUND_Y - 29, 12, 20);
      ctx.fillStyle = '#2d4b75';
      ctx.fillRect(px - 5, GROUND_Y - 28, 3, 18);
      // Cross relief on pillar
      ctx.fillStyle = '#4f78b0';
      ctx.fillRect(px - 1, GROUND_Y - 25, 2, 10);
      ctx.fillRect(px - 4, GROUND_Y - 22, 8, 2);

      // Lantern hood & iron cage
      ctx.fillStyle = '#060c17';
      ctx.fillRect(px - 8, GROUND_Y - 33, 16, 4);
      ctx.fillRect(px - 6, GROUND_Y - 43, 12, 10);
      ctx.fillRect(px - 8, GROUND_Y - 46, 16, 3);
      ctx.fillRect(px - 4, GROUND_Y - 49, 8, 3);
      ctx.fillStyle = '#335482';
      ctx.fillRect(px - 8, GROUND_Y - 33, 16, 1);
      ctx.fillRect(px - 7, GROUND_Y - 46, 14, 1);

      if (lit) {
        const pulse = 0.72 + 0.28 * Math.sin(t * 10);
        const aura = getGlowSprite(
          isSanctuary ? 'cpWarm16' : 'cpEmerald16',
          40,
          isSanctuary
            ? [[0, 'rgba(254, 240, 138, 0.9)'], [0.45, 'rgba(251, 191, 36, 0.42)'], [1, 'rgba(251, 191, 36, 0)']]
            : [[0, 'rgba(110, 231, 183, 0.9)'], [0.45, 'rgba(20, 184, 166, 0.42)'], [1, 'rgba(20, 184, 166, 0)']]
        );
        ctx.globalAlpha = 0.55 + 0.25 * pulse;
        ctx.drawImage(aura, px - 20, GROUND_Y - 58, 40, 40);
        ctx.globalAlpha = 1;
        ctx.fillStyle = isSanctuary ? '#f59e0b' : '#10b981';
        ctx.fillRect(px - 4, GROUND_Y - 41, 8, 7);
        ctx.fillStyle = isSanctuary ? '#fde047' : '#5eead4';
        ctx.fillRect(px - 2, GROUND_Y - 40, 4, 5);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(px - 1, GROUND_Y - 39, 2, 3);
      } else {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(px - 4, GROUND_Y - 41, 8, 7);
        ctx.fillStyle = '#475569';
        ctx.fillRect(px - 2, GROUND_Y - 39, 2, 4);
      }
      ctx.restore();
      return;
    }
    // Gothic stone waystone / brazier post at checkpoint
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x - 7, GROUND_Y - 28, 14, 28);
    ctx.fillStyle = '#334155';
    ctx.fillRect(x - 5, GROUND_Y - 26, 10, 24);
    ctx.fillStyle = '#475569';
    ctx.fillRect(x - 8, GROUND_Y - 6, 16, 6);
    ctx.fillRect(x - 7, GROUND_Y - 29, 14, 3);
    // Tiny cross / lantern housing
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x - 4, GROUND_Y - 38, 8, 9);
    if (lit) {
      const pulse = 0.72 + 0.28 * Math.sin(t * 10);
      const col = isSanctuary ? '#fde047' : '#34d399';
      ctx.fillStyle = isSanctuary ? 'rgba(253, 224, 71, 0.22)' : 'rgba(52, 211, 153, 0.22)';
      ctx.beginPath();
      ctx.arc(x, GROUND_Y - 34, 13 + pulse * 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = col;
      ctx.fillRect(x - 2, GROUND_Y - 36, 4, 5);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x - 1, GROUND_Y - 35, 2, 3);
    } else {
      ctx.fillStyle = '#64748b';
      ctx.fillRect(x - 1, GROUND_Y - 36, 2, 5);
    }
    ctx.restore();
  }

  function drawSubBoss(ctx, sb, levelId, t) {
    const bw = sb.width || 60;
    const bh = sb.height || 72;
    const jitterX = sb.hitFlash > 0 ? Math.round(Math.sin(t * 75) * 2) : 0;
    const origX = sb.x;
    if (jitterX) sb.x = origX + jitterX;
    const drewPixel = window.PixelSprites && window.PixelSprites.drawAnimatedSubBoss(ctx, sb, levelId, t);
    sb.x = origX;
    if (!drewPixel) {
      ctx.save();
      ctx.translate(sb.x + jitterX, sb.y);
      ctx.fillStyle = sb.colorPrimary || '#312e81';
      ctx.fillRect(-Math.round(bw / 2), 0, bw, bh);
      ctx.restore();
    }
    if (!drewPixel && sb.hitFlash > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(0.4, sb.hitFlash * 3.2);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(sb.x + jitterX, sb.y + bh * 0.5, bw * 0.42, bh * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    if (sb.state === 'telegraph') {
      ctx.save();
      ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 30);
      ctx.strokeStyle = sb.colorSecondary || '#fde047';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sb.x + (sb.dir || -1) * 12, sb.y + 18, 9 + Math.sin(t * 22) * 2.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawBossHazards(ctx, hazards, t) {
    if (!hazards || !hazards.length) return;
    for (let i = 0; i < hazards.length; i++) {
      const hz = hazards[i];
      ctx.save();
      if (hz.kind === 'fire_pool') {
        const fade = Math.min(1, hz.timer / 0.45);
        ctx.globalAlpha = fade * 0.9;
        const half = hz.w * 0.5;
        ctx.fillStyle = 'rgba(234, 88, 12, 0.45)';
        ctx.fillRect(hz.x - half, GROUND_Y - 6, hz.w, 6);
        for (let f = -2; f <= 2; f++) {
          const fx = hz.x + f * (hz.w * 0.18);
          const fh = 14 + Math.sin(t * 18 + f * 1.7) * 5;
          ctx.fillStyle = f % 2 === 0 ? '#f97316' : '#fbbf24';
          ctx.beginPath();
          ctx.moveTo(fx - 7, GROUND_Y);
          ctx.quadraticCurveTo(fx, GROUND_Y - fh, fx + 7, GROUND_Y);
          ctx.fill();
        }
      } else if (hz.kind === 'pillar_warn') {
        const pct = 1 - Math.max(0, hz.timer / (hz.maxTimer || 0.7));
        const col = hz.style === 'thorn' ? '#69f0ae' : hz.style === 'lightning' ? '#80d8ff' : '#00e676';
        ctx.globalAlpha = 0.35 + pct * 0.55;
        ctx.fillStyle = col;
        ctx.fillRect(hz.x - hz.w * 0.5, GROUND_Y - 5, hz.w, 5);
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(hz.x - hz.w * 0.45, GROUND_Y - 2);
        ctx.lineTo(hz.x + hz.w * 0.45, GROUND_Y - 2);
        ctx.stroke();
        if (hz.style === 'lightning' || hz.style === 'hellfire') {
          ctx.globalAlpha = 0.12 + pct * 0.25;
          ctx.fillRect(hz.x - 2, GROUND_Y - hz.h, 4, hz.h);
        }
      } else if (hz.kind === 'pillar_erupt') {
        const fade = Math.min(1, hz.timer / 0.14);
        ctx.globalAlpha = fade;
        if (hz.style === 'thorn') {
          ctx.fillStyle = '#14532d';
          ctx.beginPath();
          ctx.moveTo(hz.x - hz.w * 0.48, GROUND_Y);
          ctx.lineTo(hz.x - 4, GROUND_Y - hz.h);
          ctx.lineTo(hz.x + hz.w * 0.48, GROUND_Y);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#69f0ae';
          ctx.beginPath();
          ctx.moveTo(hz.x - hz.w * 0.22, GROUND_Y);
          ctx.lineTo(hz.x, GROUND_Y - hz.h * 0.92);
          ctx.lineTo(hz.x + hz.w * 0.22, GROUND_Y);
          ctx.closePath();
          ctx.fill();
        } else if (hz.style === 'lightning') {
          ctx.fillStyle = 'rgba(128, 216, 255, 0.35)';
          ctx.fillRect(hz.x - hz.w * 0.5, GROUND_Y - hz.h, hz.w, hz.h);
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(hz.x, GROUND_Y - hz.h);
          for (let seg = 1; seg <= 6; seg++) {
            const sy = GROUND_Y - hz.h + (hz.h * seg) / 6;
            const jx = seg === 6 ? 0 : Math.sin(t * 60 + seg * 3) * 8;
            ctx.lineTo(hz.x + jx, sy);
          }
          ctx.stroke();
        } else {
          ctx.fillStyle = 'rgba(0, 230, 118, 0.38)';
          ctx.fillRect(hz.x - hz.w * 0.5, GROUND_Y - hz.h, hz.w, hz.h);
          ctx.fillStyle = '#00e676';
          ctx.fillRect(hz.x - hz.w * 0.28, GROUND_Y - hz.h * 0.94, hz.w * 0.56, hz.h * 0.94);
          ctx.fillStyle = '#dcfce7';
          ctx.fillRect(hz.x - 4, GROUND_Y - hz.h * 0.85, 8, hz.h * 0.85);
        }
      }
      ctx.restore();
    }
  }

  function drawBoss(ctx, boss, levelId, t) {
    const dir = boss.dir || -1;
    const bw = boss.width || 80;
    const bh = boss.height || 100;
    const jitterX = boss.hitFlash > 0 ? Math.round(Math.sin(t * 75) * 2.5) : 0;

    if (boss.phase >= 2) {
      ctx.save();
      ctx.globalAlpha = 0.16 + 0.08 * Math.sin(t * 9);
      ctx.fillStyle = boss.colorSecondary || '#ef4444';
      ctx.beginPath();
      ctx.ellipse(boss.x + jitterX, boss.y + bh * 0.52, bw * 0.62, bh * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const origX = boss.x;
    if (jitterX) boss.x = origX + jitterX;
    const drewPixel = window.PixelSprites && window.PixelSprites.drawAnimatedBoss(ctx, boss, levelId, t);
    boss.x = origX;
    if (!drewPixel) {
      ctx.save();
      ctx.translate(boss.x + jitterX, boss.y);
      ctx.fillStyle = boss.colorPrimary || '#334155';
      ctx.fillRect(-Math.round(bw / 2), 0, bw, bh);
      ctx.fillStyle = boss.colorSecondary || '#4dd0e1';
      ctx.fillRect(dir * 12, 16, 8, 6);
      ctx.restore();
    }

    if (!drewPixel && boss.hitFlash > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(0.4, boss.hitFlash * 3.2);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(boss.x + jitterX, boss.y + bh * 0.5, bw * 0.44, bh * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (boss.shielded) {
      ctx.save();
      const sx = boss.x + dir * (bw * 0.42);
      const sy = boss.y + bh * 0.48;
      ctx.strokeStyle = boss.shieldFlash > 0 ? '#fef08a' : '#fbbf24';
      ctx.lineWidth = boss.shieldFlash > 0 ? 4.5 : 3;
      ctx.globalAlpha = boss.shieldFlash > 0 ? 0.95 : 0.72;
      ctx.beginPath();
      if (dir > 0) ctx.arc(sx - 6, sy, 26, -1.1, 1.1);
      else ctx.arc(sx + 6, sy, 26, Math.PI - 1.1, Math.PI + 1.1);
      ctx.stroke();
      ctx.restore();
    }

    if (boss.state === 'telegraph') {
      ctx.save();
      const pulse = 0.55 + 0.45 * Math.sin(t * 32);
      const col = boss.colorSecondary || '#fde047';
      ctx.globalAlpha = pulse;
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(boss.x + dir * 16, boss.y + 22, 11 + Math.sin(t * 24) * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(boss.x + dir * 16, boss.y + 22, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (boss.state === 'recover' && (boss.stateTimer || 0) > 0.12) {
      ctx.save();
      ctx.fillStyle = 'rgba(253, 224, 71, 0.78)';
      for (let s = 0; s < 3; s++) {
        const ang = t * 6 + (s * Math.PI * 2) / 3;
        const rx = boss.x + Math.cos(ang) * 18;
        const ry = boss.y - 6 + Math.sin(ang) * 4;
        ctx.fillRect(rx - 1.5, ry - 1.5, 3, 3);
      }
      ctx.restore();
    }
  }

  function drawHeartIcon(ctx, x, y) {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    // Crisp 13x12 crimson pixel heart for extra lives counter
    ctx.fillStyle = '#020617';
    ctx.fillRect(x + 1, y, 4, 1);
    ctx.fillRect(x + 8, y, 4, 1);
    ctx.fillRect(x, y + 1, 13, 5);
    ctx.fillRect(x + 1, y + 6, 11, 2);
    ctx.fillRect(x + 3, y + 8, 7, 2);
    ctx.fillRect(x + 5, y + 10, 3, 2);

    ctx.fillStyle = '#e11d48';
    ctx.fillRect(x + 2, y + 1, 3, 1);
    ctx.fillRect(x + 8, y + 1, 3, 1);
    ctx.fillRect(x + 1, y + 2, 11, 4);
    ctx.fillRect(x + 2, y + 6, 9, 2);
    ctx.fillRect(x + 4, y + 8, 5, 2);
    ctx.fillRect(x + 6, y + 10, 1, 1);

    ctx.fillStyle = '#fb7185';
    ctx.fillRect(x + 2, y + 2, 3, 2);
    ctx.fillRect(x + 2, y + 4, 2, 1);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 2, y + 2, 1, 1);
    ctx.restore();
  }

  const HUD_CACHE = { key: '', canvas: null };

  function renderHudTopBar(ctx, w, hud, level) {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.textBaseline = 'top';

    const wKey = hud.weapon || 'fist';
    const slots = Array.isArray(hud.weapons) && hud.weapons.length > 0 ? hud.weapons.slice(0, 2) : ['fist'];
    const weaponBanks = window.PixelSprites && window.PixelSprites.BANKS.weapons;
    for (let s = 0; s < 2; s++) {
      const sx = 14 + s * 28;
      const sy = 11;
      const sw = 24;
      const slotWep = slots[s] || null;
      const isActive = slotWep && slotWep === wKey;
      ctx.fillStyle = isActive ? 'rgba(15, 23, 42, 0.85)' : 'rgba(8, 12, 24, 0.55)';
      ctx.fillRect(sx, sy, sw, sw);
      ctx.strokeStyle = isActive ? '#fde047' : 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = isActive ? 1.5 : 1;
      ctx.strokeRect(sx + 0.5, sy + 0.5, sw - 1, sw - 1);
      if (slotWep && weaponBanks && weaponBanks[slotWep]) {
        ctx.globalAlpha = isActive ? 1 : 0.62;
        ctx.drawImage(weaponBanks[slotWep], sx + 2, sy + 2, 20, 20);
        ctx.globalAlpha = 1;
      }
    }
    ctx.imageSmoothingEnabled = true;
    ctx.font = 'bold 8px "Crimson Pro", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#020617';
    ctx.fillText('[Q]', 41, 38);
    ctx.fillStyle = slots.length > 1 ? 'rgba(226, 232, 240, 0.85)' : 'rgba(148, 163, 184, 0.45)';
    ctx.fillText('[Q]', 40, 37);
    ctx.textAlign = 'left';
    ctx.imageSmoothingEnabled = false;

    // Uncluttered Lives Counter: Crimson Heart × N
    drawHeartIcon(ctx, 110, 17);

    ctx.imageSmoothingEnabled = true;
    const livesTxt = `×${hud.lives ?? 3}`;
    ctx.font = 'bold 13px "Crimson Pro", Georgia, serif';
    ctx.fillStyle = '#020617';
    ctx.fillText(livesTxt, 128, 17);
    ctx.fillStyle = '#fde047';
    ctx.fillText(livesTxt, 127, 16);
    if (hud.godMode) {
      ctx.fillStyle = 'rgba(6, 78, 59, 0.9)';
      ctx.fillRect(110, 32, 34, 12);
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 1;
      ctx.strokeRect(110.5, 32.5, 33, 11);
      ctx.font = 'bold 8.5px "Crimson Pro", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#6ee7b7';
      ctx.fillText('GOD', 127, 33.5);
      ctx.textAlign = 'left';
    }
    ctx.imageSmoothingEnabled = false;

    if (hud.showProgress !== false) {
      const cx = Math.round(w / 2);
      const stageTxt = `Stage ${level.roman}: ${level.title}`;
      ctx.imageSmoothingEnabled = true;
      ctx.font = 'bold 14px "Crimson Pro", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#020617';
      ctx.fillText(stageTxt, cx + 1, 10, 410);
      ctx.fillStyle = level.palette.accentColor;
      ctx.fillText(stageTxt, cx, 9, 410);
      ctx.textAlign = 'left';

      const barX = cx - 76;
      const barY = 33;
      const barW = 152;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.fillRect(barX, barY, barW, 3);
      const pct = Math.max(0, Math.min(1, hud.progress ?? 0.5));
      ctx.fillStyle = level.palette.accentColor;
      ctx.fillRect(barX, barY, Math.round(barW * pct), 3);
      if (hud.cpRatio !== null && hud.cpRatio !== undefined) {
        const cxTick = barX + Math.round(barW * hud.cpRatio);
        ctx.fillStyle = hud.cpLit ? '#34d399' : '#94a3b8';
        ctx.fillRect(cxTick - 1, barY - 2, 2, 7);
      }
      if (hud.bossCpRatio !== null && hud.bossCpRatio !== undefined) {
        const bcxTick = barX + Math.round(barW * hud.bossCpRatio);
        ctx.fillStyle = hud.bossCpLit ? '#fde047' : '#94a3b8';
        ctx.fillRect(bcxTick - 1, barY - 2, 2, 7);
      }
      ctx.fillStyle = '#fde047';
      ctx.fillRect(barX + Math.round(barW * pct) - 2, barY - 3, 5, 9);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(barX + barW - 3, barY - 3, 6, 6);
    }

    ctx.imageSmoothingEnabled = true;
    const scoreTxt = String(hud.score || 0).padStart(6, '0');
    ctx.font = 'bold 15px "Crimson Pro", Georgia, serif';
    ctx.fillStyle = '#020617';
    ctx.fillText(scoreTxt, w - 137, 14);
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(scoreTxt, w - 138, 13);

    const tx = w - 66;
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(tx, 15, 7, 2);
    ctx.fillRect(tx + 1, 17, 5, 2);
    ctx.fillRect(tx + 3, 19, 1, 2);
    ctx.fillRect(tx + 1, 21, 5, 2);
    ctx.fillRect(tx, 23, 7, 2);
    const timeTxt = String(hud.timeLeft ?? 180).padStart(3, '0');
    ctx.fillStyle = '#020617';
    ctx.fillText(timeTxt, w - 51, 15);
    ctx.fillStyle = '#93c5fd';
    ctx.fillText(timeTxt, w - 52, 14);
    ctx.restore();
  }

  // Square Pixel-Art Spirit Smite Relic Slot (matches weapon slot fidelity, shine when ready)
  function drawSmiteMedallion(ctx, hud, t) {
    const smiteCharge = Math.max(0, Math.min(1, hud.smiteCharge ?? 1));
    const smiteReady = smiteCharge >= 1;
    const x0 = 72;
    const y0 = 11;
    const sw = 24;
    const rx = x0 + 12;

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.textBaseline = 'top';

    // Square slot background matching weapon slots
    ctx.fillStyle = smiteReady ? 'rgba(15, 23, 42, 0.90)' : 'rgba(8, 12, 24, 0.65)';
    ctx.fillRect(x0, y0, sw, sw);

    // Rising yellowish pixel charge fill matching collectable souls
    const fillH = Math.round(22 * smiteCharge);
    if (fillH > 0) {
      ctx.fillStyle = smiteReady ? 'rgba(250, 204, 21, 0.28)' : 'rgba(250, 204, 21, 0.22)';
      ctx.fillRect(x0 + 1, y0 + 23 - fillH, 22, fillH);
      if (!smiteReady) {
        ctx.fillStyle = '#fde047';
        ctx.fillRect(x0 + 1, y0 + 23 - fillH, 22, 1);
      }
    }

    // Crisp 1px slot border (pulses pale gold when ready)
    const borderCol = smiteReady
      ? (Math.sin(t * 5) > 0 ? '#fef08a' : '#fde047')
      : 'rgba(148, 163, 184, 0.42)';
    ctx.fillStyle = borderCol;
    ctx.fillRect(x0, y0, sw, 1);
    ctx.fillRect(x0, y0 + sw - 1, sw, 1);
    ctx.fillRect(x0, y0, 1, sw);
    ctx.fillRect(x0 + sw - 1, y0, 1, sw);

    // Sanctuary Bronze-Gold Church Bell (Gold Top Loop, Flared Skirt & Gold Clapper Rope)
    const outline = '#060911';
    const goldDark = smiteReady ? '#b45309' : '#78350f';
    const goldMid = smiteReady ? '#facc15' : '#ca8a04';
    const goldLight = smiteReady ? '#fef08a' : '#fde047';
    const spec = smiteReady ? '#ffffff' : '#fef9c3';
    const swing = smiteReady ? (Math.sin(t * 6.5) > 0.25 ? 1 : Math.sin(t * 6.5) < -0.25 ? -1 : 0) : 0;

    // 1px dark outer bell silhouette (crown loop from Option B + flared Option A bell + clapper rope)
    ctx.fillStyle = outline;
    ctx.fillRect(x0 + 10, y0 + 2, 4, 3);
    ctx.fillRect(x0 + 8, y0 + 5, 8, 2);
    ctx.fillRect(x0 + 7, y0 + 7, 10, 6);
    ctx.fillRect(x0 + 6, y0 + 12, 12, 3);
    ctx.fillRect(x0 + 4, y0 + 15, 16, 4);
    ctx.fillRect(x0 + 10 + swing, y0 + 18, 4, 4);

    // Gold crown loop at top
    ctx.fillStyle = goldMid;
    ctx.fillRect(x0 + 11, y0 + 3, 2, 2);
    ctx.fillStyle = spec;
    ctx.fillRect(x0 + 11, y0 + 3, 1, 1);

    // Bronze-gold bell body (shadow base -> mid gold -> left specular rib)
    ctx.fillStyle = goldDark;
    ctx.fillRect(x0 + 9, y0 + 6, 6, 2);
    ctx.fillRect(x0 + 8, y0 + 8, 8, 5);
    ctx.fillRect(x0 + 7, y0 + 13, 10, 3);
    ctx.fillRect(x0 + 5, y0 + 16, 14, 2);

    ctx.fillStyle = goldMid;
    ctx.fillRect(x0 + 9, y0 + 6, 5, 2);
    ctx.fillRect(x0 + 8, y0 + 8, 6, 5);
    ctx.fillRect(x0 + 7, y0 + 13, 8, 3);
    ctx.fillRect(x0 + 5, y0 + 16, 12, 2);

    // Bright vertical highlight rib & top shoulder shine
    ctx.fillStyle = goldLight;
    ctx.fillRect(x0 + 9, y0 + 6, 2, 10);
    ctx.fillRect(x0 + 8, y0 + 13, 2, 3);
    ctx.fillRect(x0 + 6, y0 + 16, 4, 2);
    ctx.fillStyle = spec;
    ctx.fillRect(x0 + 9, y0 + 7, 1, 5);
    ctx.fillRect(x0 + 6, y0 + 16, 2, 1);

    // Decorative sound-bow rim groove
    ctx.fillStyle = goldDark;
    ctx.fillRect(x0 + 6, y0 + 15, 12, 1);

    // Gold clapper & hanging rope beneath the mouth
    ctx.fillStyle = goldMid;
    ctx.fillRect(x0 + 11 + swing, y0 + 18, 2, 3);
    ctx.fillStyle = goldLight;
    ctx.fillRect(x0 + 11 + swing, y0 + 18, 2, 2);
    ctx.fillStyle = spec;
    ctx.fillRect(x0 + 11 + swing, y0 + 18, 1, 1);

    // Ready-state pixel diagonal shine sweep & corner twinkle
    if (smiteReady) {
      const cycle = (t * 0.85) % 2.2;
      if (cycle < 1.0) {
        const band = Math.floor(cycle * 30) - 6;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.50)';
        for (let py = 1; py < sw - 1; py++) {
          const sx = Math.max(1, band - py);
          const ex = Math.min(sw - 2, band + 3 - py);
          if (ex >= sx) {
            ctx.fillRect(x0 + sx, y0 + py, ex - sx + 1, 1);
          }
        }
      }

      const phase = Math.floor(t * 5) % 4;
      if (phase === 0 || phase === 1) {
        const sx = x0 + 19;
        const sy = y0 + 3;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(sx, sy, 2, 2);
        if (phase === 0) {
          ctx.fillStyle = '#fef9c3';
          ctx.fillRect(sx, sy - 2, 2, 6);
          ctx.fillRect(sx - 2, sy, 6, 2);
        }
      }
    }

    ctx.imageSmoothingEnabled = true;
    ctx.font = 'bold 8px "Crimson Pro", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#020617';
    ctx.fillText('[E]', rx + 1, 38);
    ctx.fillStyle = smiteReady ? '#fde047' : 'rgba(148, 163, 184, 0.55)';
    ctx.fillText('[E]', rx, 37);
    ctx.textAlign = 'left';
    ctx.restore();
  }

  function drawArcadeHUD(ctx, w, h, hud, level) {
    const sc = Math.max(1, Math.min(3, (ctx.getTransform && ctx.getTransform().a) || 1));
    const slots = Array.isArray(hud.weapons) && hud.weapons.length > 0 ? hud.weapons.slice(0, 2) : ['fist'];
    const progPx = Math.round(152 * Math.max(0, Math.min(1, hud.progress ?? 0.5)));
    const key = `${w}|${sc}|${level.roman}:${level.id}|${hud.weapon || 'fist'}|${slots.join(',')}|${hud.lives ?? 3}|${hud.godMode ? 1 : 0}|${hud.showProgress !== false}|${progPx}|${hud.cpRatio ?? ''}|${hud.cpLit ? 1 : 0}|${hud.bossCpRatio ?? ''}|${hud.bossCpLit ? 1 : 0}|${hud.score || 0}|${hud.timeLeft ?? 180}`;
    const cw = Math.round(w * sc);
    const ch = Math.round(50 * sc);
    if (!HUD_CACHE.canvas || HUD_CACHE.canvas.width !== cw || HUD_CACHE.canvas.height !== ch) {
      HUD_CACHE.canvas = document.createElement('canvas');
      HUD_CACHE.canvas.width = cw;
      HUD_CACHE.canvas.height = ch;
      HUD_CACHE.key = '';
    }
    if (HUD_CACHE.key !== key) {
      HUD_CACHE.key = key;
      const hctx = HUD_CACHE.canvas.getContext('2d');
      hctx.setTransform(sc, 0, 0, sc, 0, 0);
      hctx.clearRect(0, 0, w, 50);
      renderHudTopBar(hctx, w, hud, level);
    }
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(HUD_CACHE.canvas, 0, 0, w, 50);
    drawSmiteMedallion(ctx, hud, hud.time ?? performance.now() * 0.001);

    // Bottom-Right: Framed Compact Boss Health Plate
    if (hud.bossHpRatio !== undefined && hud.bossHpRatio !== null) {
      const bx = w - 242;
      const by = h - 32;
      ctx.fillStyle = 'rgba(12, 19, 36, 0.94)';
      ctx.fillRect(bx - 10, by - 16, 238, 36);
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx - 9.25, by - 15.25, 236.5, 34.5);

      ctx.imageSmoothingEnabled = true;
      ctx.textBaseline = 'top';
      const bossLabel = hud.bossName || level.boss.name;
      ctx.font = 'bold 10.5px "Crimson Pro", Georgia, serif';
      ctx.fillStyle = '#020617';
      ctx.fillText(bossLabel, bx + 1, by - 11, 218);
      ctx.fillStyle = '#fca5a5';
      ctx.fillText(bossLabel, bx, by - 12, 218);

      ctx.fillStyle = '#1e293b';
      ctx.fillRect(bx, by + 4, 218, 8);
      ctx.fillStyle = level.palette.accentColor;
      ctx.fillRect(bx, by + 4, Math.max(0, Math.round(218 * hud.bossHpRatio)), 8);
    }

    ctx.restore();
  }

  return {
    GROUND_Y,
    drawParallaxBackground,
    drawForegroundWeather,
    drawChest,
    drawCheckpointMarker,
    drawNorthGate,
    drawJohnathan,
    drawProjectile,
    drawEnemy,
    drawSubBoss,
    drawBoss,
    drawBossHazards,
    drawArcadeHUD
  };
})();
