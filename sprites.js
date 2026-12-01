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

  function drawChest(ctx, x, y, opened, t, trapped = false) {
    ctx.save();
    ctx.translate(x, y);
    if (!opened) {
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
      // Uniform golden shimmer so trap chests look identical until opened
      ctx.globalAlpha = 0.32 + 0.28 * Math.sin(t * 5);
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(0, -16, 22, 0, Math.PI * 2);
      ctx.fill();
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

  let _northGateSprite = null;
  let _northGateBack = null;
  function getNorthGateSprites() {
    if (_northGateSprite && _northGateBack) return { front: _northGateSprite, back: _northGateBack };
    // 58x74 native pixel-art medieval stone gatehouse (drawn 2x => 116x148, bottom at GROUND_Y + 8)
    const c = document.createElement('canvas');
    c.width = 58;
    c.height = 74;
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;

    const px = (x, y, col) => {
      g.fillStyle = col;
      g.fillRect(x, y, 1, 1);
    };
    const rect = (x, y, w, h, col) => {
      g.fillStyle = col;
      g.fillRect(x, y, w, h);
    };

    // Dark outer silhouette & crenellated battlements (4 merlons)
    rect(4, 2, 10, 8, '#060911');
    rect(18, 2, 10, 8, '#060911');
    rect(30, 2, 10, 8, '#060911');
    rect(44, 2, 10, 8, '#060911');
    rect(4, 8, 50, 62, '#060911');
    // Flared stone plinth at bottom (covers ground lip cleanly to GROUND_Y + 8)
    rect(1, 66, 56, 8, '#060911');

    // Battlement merlons & parapet coping
    [5, 19, 31, 45].forEach((mx) => {
      rect(mx, 3, 8, 6, '#334155');
      rect(mx, 3, 8, 1, '#94a3b8');
      rect(mx, 4, 7, 1, '#64748b');
      rect(mx + 6, 4, 2, 5, '#1e293b');
    });
    rect(5, 9, 48, 5, '#475569');
    rect(5, 9, 48, 1, '#94a3b8');
    rect(5, 13, 48, 1, '#1e293b');

    // Main ashlar stone facade
    rect(6, 14, 46, 53, '#334155');
    rect(6, 14, 4, 53, '#475569');
    rect(48, 14, 4, 53, '#1e293b');

    // Stone brick mortar lines & weathered blocks
    for (let by = 18; by < 66; by += 6) {
      rect(6, by, 46, 1, '#1e293b');
      const offset = ((by / 6) % 2) * 5;
      for (let bx = 10 + offset; bx < 48; bx += 10) {
        rect(bx, by - 5, 1, 5, '#1e293b');
        px(bx + 1, by - 4, '#475569');
      }
    }

    // Flared medieval plinth base
    rect(2, 67, 54, 6, '#1e293b');
    rect(2, 67, 54, 1, '#64748b');
    rect(4, 68, 50, 4, '#334155');
    rect(3, 72, 52, 1, '#0f172a');

    // Separate back layer for dark arched doorway interior (drawn behind the hero!)
    const bc = document.createElement('canvas');
    bc.width = 58;
    bc.height = 74;
    const bg = bc.getContext('2d');
    bg.imageSmoothingEnabled = false;
    const punchOpening = (ctx2, col) => {
      ctx2.fillStyle = col;
      ctx2.fillRect(18, 31, 22, 40);
      ctx2.fillRect(16, 29, 26, 2);
      ctx2.fillRect(16, 25, 26, 4);
      ctx2.fillRect(17, 22, 24, 3);
      ctx2.fillRect(20, 20, 18, 2);
      ctx2.fillRect(24, 19, 10, 1);
    };
    punchOpening(bg, '#050911');
    bg.fillStyle = 'rgba(253, 224, 71, 0.08)';
    bg.fillRect(21, 30, 16, 38);

    // Clear the central doorway opening on the front stone frame so the hero enters inside cleanly
    g.save();
    g.globalCompositeOperation = 'destination-out';
    punchOpening(g, '#000000');
    g.restore();

    // Stone voussoir arch ring around the pointed doorway
    rect(12, 29, 2, 40, '#64748b');
    rect(44, 29, 2, 40, '#475569');
    rect(13, 25, 2, 4, '#64748b');
    rect(43, 25, 2, 4, '#475569');
    rect(15, 22, 2, 3, '#94a3b8');
    rect(41, 22, 2, 3, '#475569');
    rect(17, 20, 3, 2, '#94a3b8');
    rect(38, 20, 3, 2, '#64748b');
    rect(20, 18, 4, 2, '#94a3b8');
    rect(34, 18, 4, 2, '#64748b');
    // Keystone with consecrated cross sigil
    rect(26, 16, 6, 4, '#94a3b8');
    rect(27, 17, 4, 2, '#cbd5e1');
    px(28, 12, '#fde047');
    rect(27, 13, 3, 1, '#fde047');
    px(28, 14, '#fde047');

    // Raised iron portcullis grate tucked inside top of arch
    for (let pxX = 16; pxX <= 41; pxX += 4) {
      rect(pxX, 22, 1, 9, '#475569');
      px(pxX, 31, '#94a3b8');
    }
    rect(15, 25, 28, 1, '#64748b');
    rect(14, 29, 30, 1, '#475569');

    // Iron-studded oak gate wings swung open against inner piers
    rect(14, 32, 4, 37, '#451a03');
    rect(17, 32, 1, 37, '#78350f');
    rect(40, 32, 4, 37, '#451a03');
    rect(40, 32, 1, 37, '#78350f');
    [36, 48, 60].forEach((hy) => {
      rect(14, hy, 4, 2, '#94a3b8');
      rect(40, hy, 4, 2, '#94a3b8');
    });

    // Subtle forest moss & ivy accents matching Cheviot Blackwood
    [[6, 14], [7, 15], [8, 14], [49, 15], [50, 14], [10, 66], [46, 66], [19, 9], [35, 9]].forEach(([mx, my]) => {
      rect(mx, my, 3, 2, '#065f46');
      px(mx + 1, my, '#10b981');
    });

    // Wrought-iron torch brackets on left & right stone piers
    [9, 47].forEach((tx) => {
      rect(tx, 39, 2, 5, '#0f172a');
      rect(tx - 1, 38, 4, 2, '#475569');
    });

    _northGateSprite = c;
    _northGateBack = bc;
    return { front: _northGateSprite, back: _northGateBack };
  }

  function drawNorthGate(ctx, x, t = 0, layer = 'full') {
    const { front, back } = getNorthGateSprites();
    const scale = 2;
    const drawW = front.width * scale;   // 116px
    const drawH = front.height * scale;  // 148px
    const left = Math.round(x - drawW / 2);
    const top = Math.round(GROUND_Y + 8 - drawH); // Bottom sits at GROUND_Y + 8

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (layer === 'back' || layer === 'full') {
      ctx.drawImage(back, left, top, drawW, drawH);
    }
    if (layer === 'front' || layer === 'full') {
      ctx.drawImage(front, left, top, drawW, drawH);

      // Animated medieval sconce flames on both stone piers
      const flicker = Math.floor(t * 10) % 2;
      [-38, 38].forEach((ox, idx) => {
        const fx = Math.round(x + ox);
        const fy = top + 72;
        ctx.fillStyle = 'rgba(251, 146, 60, 0.22)';
        ctx.fillRect(fx - 8, fy - 10, 16, 16);
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(fx - 3, fy - 4 - ((flicker + idx) % 2), 6, 6);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(fx - 2, fy - 6 + ((flicker + idx) % 2), 4, 5);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(fx - 1, fy - 3, 2, 3);
      });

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
    if (wKey === 'fist' || (player.fireCooldown || 0) > 0) {
      return;
    }
    const isCrouching = player.crouching || player.state === 'crouch';
    const dir = player.dir || 1;
    const aim = player.aim || 'right';
    const bob = player.moving ? Math.sin(t * 14) * 1.5 : 0;

    let handX = player.x + dir * 13;
    let handY = player.y + (isCrouching ? 29 : 20) + bob;
    let rot = dir === 1 ? 0 : Math.PI;

    if (aim === 'up') {
      handX = player.x + dir * 6;
      handY = player.y + (isCrouching ? 14 : 6) + bob;
      rot = -Math.PI / 2;
    } else if (aim === 'down') {
      handX = player.x + dir * 12;
      handY = player.y + (isCrouching ? 33 : 25) + bob;
      rot = dir === 1 ? 0.35 : Math.PI - 0.35;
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
    if (player.invulnTimer > 0 && Math.floor(t * 20) % 2 === 0) {
      ctx.globalAlpha *= 0.45;
    }

    // Rosary Smite radial burst: soft faded sacred aura + widening faded concentric rings
    if (player.smiteTimer > 0 || player.state === 'smite') {
      const prog = player.smiteTimer > 0
        ? Math.max(0, Math.min(1, 1 - player.smiteTimer / 0.45))
        : 0.42 + 0.14 * Math.sin(t * 4);
      const fade = player.smiteTimer > 0 ? Math.max(0.15, 1 - prog * 0.72) : 0.75;
      ctx.save();
      ctx.translate(player.x, player.y + 22);

      const auraR = 165 + prog * 115;
      const auraGrad = ctx.createRadialGradient(0, 0, 12, 0, 0, auraR);
      auraGrad.addColorStop(0, `rgba(254, 240, 138, ${(0.14 * fade).toFixed(3)})`);
      auraGrad.addColorStop(0.5, `rgba(253, 224, 71, ${(0.065 * fade).toFixed(3)})`);
      auraGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(0, 0, auraR, 0, Math.PI * 2);
      ctx.fill();

      const rings = [
        [44 + prog * 95, 2.0, 0.26],
        [92 + prog * 125, 1.5, 0.16],
        [152 + prog * 145, 1.1, 0.085],
        [222 + prog * 155, 0.85, 0.04]
      ];
      for (const [rad, lw, baseAlpha] of rings) {
        ctx.strokeStyle = `rgba(253, 224, 71, ${(baseAlpha * fade).toFixed(3)})`;
        ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.arc(0, 0, rad, 0, Math.PI * 2);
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

  function drawBoss(ctx, boss, levelId, t) {
    if (window.PixelSprites && window.PixelSprites.drawAnimatedBoss(ctx, boss, levelId, t)) {
      return;
    }
    ctx.save();
    ctx.translate(boss.x, boss.y);
    ctx.fillStyle = boss.colorPrimary || '#334155';
    ctx.fillRect(-Math.round((boss.width || 80) / 2), 0, boss.width || 80, boss.height || 100);
    ctx.fillStyle = boss.colorSecondary || '#4dd0e1';
    ctx.fillRect((boss.dir || -1) * 12, 16, 8, 6);
    ctx.restore();
  }

  function drawShieldIcon(ctx, x, y, fill, border, active) {
    ctx.save();
    ctx.fillStyle = active ? fill : '#111827';
    ctx.strokeStyle = active ? border : '#334155';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 12, y);
    ctx.lineTo(x + 12, y + 8);
    ctx.lineTo(x + 6, y + 14);
    ctx.lineTo(x, y + 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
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

    // Circular Saint's Reliquary Gem Smite Medallion next to Weapon Slots
    const smiteCharge = Math.max(0, Math.min(1, hud.smiteCharge ?? 1));
    const smiteReady = smiteCharge >= 1;
    const rx = 84;
    const ry = 23;
    const rr = 12;

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.fillStyle = 'rgba(8, 12, 24, 0.85)';
    ctx.beginPath();
    ctx.arc(rx, ry, rr, 0, Math.PI * 2);
    ctx.fill();

    if (smiteCharge > 0) {
      const endAng = -Math.PI / 2 + Math.PI * 2 * smiteCharge;
      ctx.fillStyle = smiteReady ? 'rgba(253, 224, 71, 0.56)' : 'rgba(180, 83, 9, 0.40)';
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.arc(rx, ry, rr - 1, -Math.PI / 2, endAng);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = smiteReady ? '#fde047' : '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rx, ry, rr, -Math.PI / 2, endAng);
      ctx.stroke();
    }

    ctx.strokeStyle = smiteReady ? '#fde047' : 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(rx, ry, rr, 0, Math.PI * 2);
    ctx.stroke();

    // Ornate Reliquary Filigree Prongs & Faceted Crimson Saint's Gem (Zero Cross)
    const prongCol = smiteReady ? '#fef08a' : '#ca8a04';
    ctx.fillStyle = prongCol;
    ctx.fillRect(rx - 1, ry - 8, 2, 2);
    ctx.fillRect(rx - 1, ry + 6, 2, 2);
    ctx.fillRect(rx - 8, ry - 1, 2, 2);
    ctx.fillRect(rx + 6, ry - 1, 2, 2);

    ctx.fillStyle = smiteReady ? '#b91c1c' : '#7f1d1d';
    ctx.strokeStyle = smiteReady ? '#fef08a' : '#d97706';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rx - 3, ry - 6);
    ctx.lineTo(rx + 3, ry - 6);
    ctx.lineTo(rx + 6, ry - 3);
    ctx.lineTo(rx + 6, ry + 3);
    ctx.lineTo(rx + 3, ry + 6);
    ctx.lineTo(rx - 3, ry + 6);
    ctx.lineTo(rx - 6, ry + 3);
    ctx.lineTo(rx - 6, ry - 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner crystal facet & top-left highlight gleam
    ctx.fillStyle = smiteReady ? '#ef4444' : '#991b1b';
    ctx.beginPath();
    ctx.moveTo(rx - 2, ry - 4);
    ctx.lineTo(rx + 2, ry - 4);
    ctx.lineTo(rx + 4, ry - 2);
    ctx.lineTo(rx + 4, ry + 2);
    ctx.lineTo(rx + 2, ry + 4);
    ctx.lineTo(rx - 2, ry + 4);
    ctx.lineTo(rx - 4, ry + 2);
    ctx.lineTo(rx - 4, ry - 2);
    ctx.closePath();
    ctx.fill();

    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = smiteReady ? '#fca5a5' : '#dc2626';
    ctx.fillRect(rx - 3, ry - 3, 3, 3);
    ctx.fillStyle = smiteReady ? '#ffffff' : '#fecaca';
    ctx.fillRect(rx - 2, ry - 2, 2, 2);

    ctx.imageSmoothingEnabled = true;
    ctx.font = 'bold 8px "Crimson Pro", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#020617';
    ctx.fillText('[E]', rx + 1, 38);
    ctx.fillStyle = smiteReady ? '#fde047' : 'rgba(148, 163, 184, 0.55)';
    ctx.fillText('[E]', rx, 37);
    ctx.textAlign = 'left';
    ctx.restore();

    const armor = hud.armor || 'iron';
    drawShieldIcon(ctx, 108, 15, '#fb7185', '#fecdd3', true);
    drawShieldIcon(ctx, 125, 15, '#60a5fa', '#dbeafe', armor === 'iron' || armor === 'golden');
    drawShieldIcon(ctx, 142, 15, '#fbbf24', '#fef08a', armor === 'golden');

    ctx.imageSmoothingEnabled = true;
    const livesTxt = `×${hud.lives ?? 3}`;
    ctx.font = 'bold 12px "Crimson Pro", Georgia, serif';
    ctx.fillStyle = '#020617';
    ctx.fillText(livesTxt, 162, 17);
    ctx.fillStyle = '#fde047';
    ctx.fillText(livesTxt, 161, 16);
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

  function drawArcadeHUD(ctx, w, h, hud, level) {
    const sc = Math.max(1, Math.min(3, (ctx.getTransform && ctx.getTransform().a) || 1));
    const slots = Array.isArray(hud.weapons) && hud.weapons.length > 0 ? hud.weapons.slice(0, 2) : ['fist'];
    const smiteCharge = Math.max(0, Math.min(1, hud.smiteCharge ?? 1));
    const smiteReady = smiteCharge >= 1;
    const smiteKey = smiteReady ? 'R' : Math.round(smiteCharge * 48);
    const progPx = Math.round(152 * Math.max(0, Math.min(1, hud.progress ?? 0.5)));
    const key = `${w}|${sc}|${level.roman}:${level.id}|${hud.weapon || 'fist'}|${slots.join(',')}|${hud.armor || 'iron'}|${hud.lives ?? 3}|${smiteKey}|${hud.showProgress !== false}|${progPx}|${hud.score || 0}|${hud.timeLeft ?? 180}`;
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
      const bossLabel = level.boss.name;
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
    drawNorthGate,
    drawJohnathan,
    drawProjectile,
    drawEnemy,
    drawBoss,
    drawArcadeHUD
  };
})();
