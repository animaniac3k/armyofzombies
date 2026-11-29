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
      ctx.fillStyle = wKey === 'holywater' ? '#38bdf8' : wKey === 'sword' ? '#e2e8f0' : wKey === 'daggers' ? '#f472b6' : '#fde047';
      ctx.fillRect(-3, -6, 6, 12);
    }
    ctx.restore();
  }

  function drawJohnathan(ctx, player, t) {
    if (player.invulnTimer > 0 && Math.floor(t * 20) % 2 === 0) {
      ctx.globalAlpha = 0.45;
    }

    // Rosary Smite radial burst
    if (player.smiteTimer > 0 || player.state === 'smite') {
      ctx.save();
      ctx.translate(player.x, player.y);
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 3;
      ctx.globalAlpha = 0.75;
      ctx.beginPath();
      ctx.arc(0, 22, 48 + Math.sin(t * 15) * 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (window.PixelSprites && window.PixelSprites.drawAnimatedJohnathan(ctx, player, t)) {
      drawHeldWeapon(ctx, player, t);
      ctx.globalAlpha = 1;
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
      ctx.fillStyle = armor === 'golden' ? '#b45309' : '#1e293b';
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
      ctx.fillStyle = '#0f172a';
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
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-11, 13, 22, 25);
      // Silver Templar breastplate & cross
      ctx.fillStyle = '#94a3b8';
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

    // Young Priest Head & Hair
    ctx.fillStyle = '#fed7aa';
    ctx.fillRect(-7, -2, 14, 13);
    ctx.fillStyle = '#3f2312';
    ctx.fillRect(-8, -5, 16, 6);
    ctx.fillRect(-8, -2, 4, 7);
    // Determined eyes
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(2, 2, 3, 3);

    // Attack arm
    ctx.fillStyle = armor === 'golden' ? '#fbbf24' : armor === 'iron' ? '#64748b' : '#fed7aa';
    if (player.aim === 'up') {
      ctx.fillRect(2, -10, 5, 18);
    } else if (player.aim === 'down') {
      ctx.fillRect(6, 18, 10, 5);
    } else {
      ctx.fillRect(4, 15, 13, 5);
    }

    ctx.restore();
    drawHeldWeapon(ctx, player, t);
    ctx.globalAlpha = 1;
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
      } else if (proj.weapon === 'crucifix' || proj.weapon === 'holywater' || proj.weapon === 'enemy_bone') {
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

    if (proj.weapon === 'crucifix') {
      ctx.rotate((proj.rot || t * 14));
      ctx.fillStyle = '#90e0ef';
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
    } else if (proj.weapon === 'enemy_slash') {
      const dir = proj.dir || (proj.vx >= 0 ? 1 : -1);
      ctx.scale(dir, 1);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(-4, 0, 14, -0.95, 0.95);
      ctx.stroke();
      ctx.strokeStyle = '#69f0ae';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(-2, 0, 15, -0.75, 0.75);
      ctx.stroke();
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
    ctx.scale(e.dir || -1, 1);

    const bob = Math.sin(t * 8 + (e.frame || 0) * 10) * 2;
    const type = e.type;

    if (type === 'grave_zombie' || type === 'frenzied_villager' || type === 'drowned_pikeman') {
      const coat = type === 'grave_zombie' ? '#475569' : type === 'frenzied_villager' ? '#9a3412' : '#1e3a8a';
      const skin = type === 'drowned_pikeman' ? '#67e8f9' : '#84cc16';
      ctx.fillStyle = coat;
      ctx.fillRect(-11, 12 + bob, 22, 34);
      ctx.fillStyle = skin;
      ctx.fillRect(-8, -2 + bob, 16, 14);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(2, 2 + bob, 3, 3);
      // Outstretched arms / weapon
      ctx.fillStyle = skin;
      ctx.fillRect(8, 14 + bob, 12, 4);
      if (type === 'frenzied_villager') {
        // Pitchfork
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(14, 4 + bob, 16, 2);
        ctx.fillRect(26, -2 + bob, 6, 12);
      } else if (type === 'drowned_pikeman') {
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(10, 8 + bob, 24, 3);
      }
    } else if (type === 'crypt_skeleton' || type === 'skeletal_prelate') {
      ctx.fillStyle = type === 'skeletal_prelate' ? '#581c87' : '#e7e5e4';
      ctx.fillRect(-8, 14 + bob, 16, 28);
      ctx.fillStyle = '#f5f5f4';
      ctx.beginPath();
      ctx.arc(0, 4 + bob, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(2, 1 + bob, 4, 4);
      if (type === 'skeletal_prelate') {
        // Corrupt bishop miter
        ctx.fillStyle = '#a855f7';
        ctx.beginPath();
        ctx.moveTo(-8, -2 + bob);
        ctx.lineTo(0, -18 + bob);
        ctx.lineTo(8, -2 + bob);
        ctx.closePath();
        ctx.fill();
      }
    } else if (type === 'night_crow' || type === 'sea_harpy' || type === 'roof_gargoyle') {
      const wing = Math.sin(t * 15) * 10;
      ctx.fillStyle = type === 'night_crow' ? '#0f172a' : type === 'sea_harpy' ? '#0284c7' : '#4c1d95';
      ctx.beginPath();
      ctx.moveTo(-16, 6);
      ctx.lineTo(0, -8 + wing);
      ctx.lineTo(16, 6);
      ctx.lineTo(0, 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(6, 2, 4, 3);
    } else if (type === 'plague_hound' || type === 'briar_stalker') {
      ctx.fillStyle = type === 'plague_hound' ? '#7c2d12' : '#14532d';
      ctx.fillRect(-16, 8 + bob, 32, 14);
      ctx.fillRect(8, 2 + bob, 12, 10);
      ctx.fillStyle = '#fb923c';
      ctx.fillRect(14, 4 + bob, 4, 3);
      ctx.fillStyle = '#451a03';
      ctx.fillRect(-14, 22, 5, 10);
      ctx.fillRect(8, 22, 5, 10);
    } else if (type === 'apothecary_bomber' || type === 'dragoon_musketeer' || type === 'plague_cultist') {
      // Hooded / Plague beak silhouettes
      ctx.fillStyle = type === 'apothecary_bomber' ? '#92400e' : type === 'dragoon_musketeer' ? '#1e40af' : '#881337';
      ctx.fillRect(-11, 10 + bob, 22, 36);
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(0, 2 + bob, 9, 0, Math.PI * 2);
      ctx.fill();
      // Plague doctor beak or tri-corn hat
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(4, 0 + bob);
      ctx.lineTo(18, 5 + bob);
      ctx.lineTo(4, 7 + bob);
      ctx.closePath();
      ctx.fill();
    } else if (type === 'moss_clansman' || type === 'royal_halberdier') {
      ctx.fillStyle = type === 'moss_clansman' ? '#166534' : '#9f1239';
      ctx.fillRect(-12, 10 + bob, 24, 38);
      ctx.fillStyle = '#a3e635';
      ctx.fillRect(-7, -2 + bob, 14, 12);
      // Targe shield / Halberd
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.arc(10, 24 + bob, 11, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'bog_wisp' || type === 'wraith_deacon') {
      ctx.fillStyle = type === 'bog_wisp' ? '#69f0ae' : '#34d399';
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.arc(0, 12 + bob * 2, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 12 + bob * 2, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    } else if (type === 'bone_golem') {
      ctx.fillStyle = '#d6d3d1';
      ctx.fillRect(-18, -4 + bob, 36, 64);
      ctx.fillStyle = '#00e676';
      ctx.fillRect(-8, 8 + bob, 16, 10);
      ctx.fillStyle = '#a8a29e';
      ctx.fillRect(14, 6 + bob, 12, 34);
    }

    ctx.restore();
  }

  function drawBoss(ctx, boss, levelId, t) {
    if (window.PixelSprites && window.PixelSprites.drawAnimatedBoss(ctx, boss, levelId, t)) {
      return;
    }

    ctx.save();
    ctx.translate(boss.x, boss.y);
    const dir = boss.dir || -1;
    ctx.scale(dir, 1);

    const pulse = Math.sin(t * 4) * 4;

    if (levelId === 1) {
      // 1. ANGUS THE RISEN SEXTON (12-ft Gravedigger Goliath with iron gate pauldron & cracked church bell)
      ctx.fillStyle = '#334155';
      ctx.fillRect(-26, 22, 52, 76);
      // Iron cemetery gate shoulder guard
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3;
      ctx.strokeRect(-32, 14, 24, 34);
      ctx.beginPath();
      ctx.moveTo(-24, 14);
      ctx.lineTo(-24, 48);
      ctx.moveTo(-16, 14);
      ctx.lineTo(-16, 48);
      ctx.stroke();
      // Gaunt skull head & slouch hat
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-14, -4, 28, 24);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-20, -10, 40, 8);
      ctx.fillStyle = '#4dd0e1';
      ctx.fillRect(2, 4, 6, 5);
      // Cracked bronze church bell on chain!
      const swing = Math.sin(t * 5) * 14;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(22, 34);
      ctx.lineTo(52, 52 + swing);
      ctx.stroke();
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.moveTo(38, 44 + swing);
      ctx.lineTo(66, 44 + swing);
      ctx.lineTo(74, 72 + swing);
      ctx.lineTo(30, 72 + swing);
      ctx.closePath();
      ctx.fill();
    } else if (levelId === 2) {
      // 2. MASTER HALDANE, THE BUTCHER OF CROSSMOOR
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(-30, 18, 60, 78);
      // Stained butcher apron
      ctx.fillStyle = '#fef2f2';
      ctx.fillRect(-22, 26, 44, 58);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-14, 38, 26, 14);
      // Monstrous horned butcher head
      ctx.fillStyle = '#fca5a5';
      ctx.fillRect(-16, -6, 32, 24);
      ctx.fillStyle = '#ff8f00';
      ctx.fillRect(4, 2, 6, 5);
      // Giant meat cleaver
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(24, 6 + pulse, 34, 20);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(16, 18 + pulse, 10, 12);
    } else if (levelId === 3) {
      // 3. MORHOLT, THE ANTLERED WICKER-STAG
      ctx.strokeStyle = '#3f6212';
      ctx.lineWidth = 6;
      // Wicker ribcage & root legs
      ctx.fillStyle = '#365314';
      ctx.beginPath();
      ctx.ellipse(0, 48, 32, 42, 0, 0, Math.PI * 2);
      ctx.fill();
      // Glowing emerald ley-core inside wicker ribs
      ctx.fillStyle = '#69f0ae';
      ctx.beginPath();
      ctx.arc(0, 46, 14 + Math.sin(t * 6) * 3, 0, Math.PI * 2);
      ctx.fill();
      // Stag skull & towering antlers
      ctx.fillStyle = '#f5f5f4';
      ctx.beginPath();
      ctx.moveTo(-14, -4);
      ctx.lineTo(20, 4);
      ctx.lineTo(-10, 18);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#e7e5e4';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-6, -4);
      ctx.lineTo(-24, -36);
      ctx.lineTo(-40, -44);
      ctx.moveTo(-18, -24);
      ctx.lineTo(-2, -38);
      ctx.stroke();
    } else if (levelId === 4) {
      // 4. LORD HEPBURN, THE DROWNED DRAGOON (atop skeletal warhorse)
      // Skeletal warhorse body
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(-38, 48 + pulse * 0.5, 76, 26);
      ctx.fillRect(22, 24 + pulse * 0.5, 18, 28);
      ctx.fillRect(26, 20 + pulse * 0.5, 24, 14); // Horse skull
      ctx.fillRect(-34, 72, 8, 30);
      ctx.fillRect(26, 72, 8, 30);
      // Armored Cuirassier rider
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(-14, 10, 28, 40);
      ctx.fillStyle = '#93c5fd';
      ctx.fillRect(-10, -8, 20, 18);
      // Storm-Lance charged with electricity
      ctx.strokeStyle = '#80d8ff';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-12, 26);
      ctx.lineTo(64, 16);
      ctx.stroke();
    } else if (levelId === 5) {
      // 5. VAELGOR, THE TOLBOOTH GARGOYLE & RED BAILIFF
      const wingFlap = Math.sin(t * 7) * 18;
      // Stone gargoyle wings
      ctx.fillStyle = '#581c87';
      ctx.beginPath();
      ctx.moveTo(-8, 28);
      ctx.lineTo(-56, -12 + wingFlap);
      ctx.lineTo(-42, 46);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(8, 28);
      ctx.lineTo(54, -12 + wingFlap);
      ctx.lineTo(42, 46);
      ctx.closePath();
      ctx.fill();
      // Gargoyle torso + Red Bailiff rider
      ctx.fillStyle = '#475569';
      ctx.fillRect(-22, 22, 44, 58);
      ctx.fillStyle = '#be123c';
      ctx.fillRect(-14, -4, 28, 30);
      ctx.fillStyle = '#ff4081';
      ctx.fillRect(4, 10, 6, 5);
    } else if (levelId === 6) {
      // 6. ARCHBISHOP MALACHI SINCLAIR (Phase 1 Corrupt Pontiff -> Phase 2 6-Winged Ossuary Seraph)
      if ((boss.phase || 1) >= 2) {
        // 6-Winged Ossuary Seraph aura
        for (let w = 0; w < 3; w++) {
          const ang = (w - 1) * 0.42 + Math.sin(t * 5 + w) * 0.1;
          ctx.save();
          ctx.rotate(ang);
          ctx.fillStyle = 'rgba(0, 230, 118, 0.28)';
          ctx.beginPath();
          ctx.ellipse(-46, 18 + w * 14, 42, 12, -0.25, 0, Math.PI * 2);
          ctx.ellipse(46, 18 + w * 14, 42, 12, 0.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      // Floating skull halo
      for (let s = 0; s < 5; s++) {
        const a = t * 2 + (s * Math.PI * 2) / 5;
        ctx.fillStyle = '#e7e5e4';
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 44, 18 + Math.sin(a) * 26, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      // Archbishop crimson-violet robes
      ctx.fillStyle = '#581c87';
      ctx.beginPath();
      ctx.moveTo(-26, 104 + pulse);
      ctx.lineTo(-18, 12 + pulse);
      ctx.lineTo(18, 12 + pulse);
      ctx.lineTo(26, 104 + pulse);
      ctx.closePath();
      ctx.fill();
      // Gold corrupted stole & Bishop Miter
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(-5, 16 + pulse, 10, 76);
      ctx.beginPath();
      ctx.moveTo(-14, 4 + pulse);
      ctx.lineTo(0, -24 + pulse);
      ctx.lineTo(14, 4 + pulse);
      ctx.closePath();
      ctx.fill();
      // Eldritch Crozier Staff
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(26, 98 + pulse);
      ctx.lineTo(26, -8 + pulse);
      ctx.arc(34, -8 + pulse, 8, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = '#00e676';
      ctx.beginPath();
      ctx.arc(34, -8 + pulse, 6, 0, Math.PI * 2);
      ctx.fill();
    }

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

  function drawArcadeHUD(ctx, w, h, hud, level) {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.textBaseline = 'top';

    // Top-Left: 2 Carried Weapon Slots + Vestment Shield Pips + Compact Smite Gauge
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
    if (slots.length > 1) {
      ctx.imageSmoothingEnabled = true;
      ctx.font = 'bold 8px "Crimson Pro", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#020617';
      ctx.fillText('[Q]', 41, 38);
      ctx.fillStyle = 'rgba(226, 232, 240, 0.72)';
      ctx.fillText('[Q]', 40, 37);
      ctx.textAlign = 'left';
      ctx.imageSmoothingEnabled = false;
    }

    // 3 Vestment Crest Pips (Heart/Drawers, Iron Templar, Golden Archangel)
    const armor = hud.armor || 'iron';
    drawShieldIcon(ctx, 76, 12, '#fb7185', '#fecdd3', true); // Base vitality
    drawShieldIcon(ctx, 93, 12, '#60a5fa', '#dbeafe', armor === 'iron' || armor === 'golden');
    drawShieldIcon(ctx, 110, 12, '#fbbf24', '#fef08a', armor === 'golden');

    // Remaining Lives Counter
    ctx.imageSmoothingEnabled = true;
    const livesTxt = `×${hud.lives ?? 3}`;
    ctx.font = 'bold 12px "Crimson Pro", Georgia, serif';
    ctx.fillStyle = '#020617';
    ctx.fillText(livesTxt, 131, 14);
    ctx.fillStyle = '#fde047';
    ctx.fillText(livesTxt, 130, 13);
    ctx.imageSmoothingEnabled = false;

    // Compact Rosary Smite Bar with Cross Emblem
    ctx.fillStyle = '#fde047';
    ctx.fillRect(77, 31, 2, 8);
    ctx.fillRect(75, 33, 6, 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
    ctx.fillRect(86, 33, 108, 4);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(86, 33, Math.round(108 * Math.min(1, hud.smiteCharge ?? 1)), 4);

    // Top-Center: Compact Stage Title & Progress Line
    if (hud.showProgress !== false) {
      const cx = Math.round(w / 2);
      const stageTxt = `Stage ${level.roman}: ${level.title}`;
      ctx.imageSmoothingEnabled = true;
      ctx.font = 'bold 10.5px "Crimson Pro", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#020617';
      ctx.fillText(stageTxt, cx + 1, 12, 410);
      ctx.fillStyle = level.palette.accentColor;
      ctx.fillText(stageTxt, cx, 11, 410);
      ctx.textAlign = 'left';

      const barX = cx - 76;
      const barY = 29;
      const barW = 152;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.fillRect(barX, barY, barW, 3);
      const pct = Math.max(0, Math.min(1, hud.progress ?? 0.5));
      ctx.fillStyle = level.palette.accentColor;
      ctx.fillRect(barX, barY, Math.round(barW * pct), 3);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(barX + Math.round(barW * pct) - 2, barY - 3, 5, 9);
      // Red Boss Skull node
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(barX + barW - 3, barY - 3, 6, 6);
    }

    // Top-Right: Boxless Numeric Score & Hourglass Timer
    ctx.imageSmoothingEnabled = true;
    const scoreTxt = String(hud.score || 0).padStart(6, '0');
    ctx.font = 'bold 15px "Crimson Pro", Georgia, serif';
    ctx.fillStyle = '#020617';
    ctx.fillText(scoreTxt, w - 137, 14);
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(scoreTxt, w - 138, 13);

    // Small Pixel Hourglass + Time Digits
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

    // Bottom-Right: Sleek Compact Boss Health Bar
    if (hud.bossHpRatio !== undefined && hud.bossHpRatio !== null) {
      const bx = w - 238;
      const by = h - 30;
      ctx.fillStyle = 'rgba(4, 7, 16, 0.94)';
      ctx.fillRect(bx - 8, by - 14, 232, 32);
      ctx.strokeStyle = '#475569';
      ctx.strokeRect(bx - 7.5, by - 13.5, 231, 31);

      ctx.imageSmoothingEnabled = true;
      const bossLabel = level.boss.name;
      ctx.font = 'bold 10px "Crimson Pro", Georgia, serif';
      ctx.fillStyle = '#020617';
      ctx.fillText(bossLabel, bx + 1, by - 10, 216);
      ctx.fillStyle = '#fca5a5';
      ctx.fillText(bossLabel, bx, by - 11, 216);

      ctx.fillStyle = '#1e293b';
      ctx.fillRect(bx, by + 4, 216, 8);
      ctx.fillStyle = level.palette.accentColor;
      ctx.fillRect(bx, by + 4, Math.max(0, Math.round(216 * hud.bossHpRatio)), 8);
    }

    ctx.restore();
  }

  return {
    GROUND_Y,
    drawParallaxBackground,
    drawForegroundWeather,
    drawChest,
    drawJohnathan,
    drawProjectile,
    drawEnemy,
    drawBoss,
    drawArcadeHUD
  };
})();
