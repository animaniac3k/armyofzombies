// ============================================================================
// ARMY OF ZOMBIES: CHRONICLES OF FATHER JOHNATHAN BLACKWOOD
// Procedural Gothic Pixel/Vector Canvas Renderer (5-Layer Parallax, Sprites, Bosses, HUD)
// ============================================================================

window.SpriteRenderer = (() => {
  const GROUND_Y = 366;

  function mod(n, m) {
    return ((n % m) + m) % m;
  }

  function drawSkyAndCelestial(ctx, w, h, camX, level, t) {
    const p = level.palette;
    const grad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
    grad.addColorStop(0, p.skyTop);
    grad.addColorStop(1, p.skyBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle stars (not in deep catacombs)
    if (level.id !== 6) {
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      for (let i = 0; i < 36; i++) {
        const sx = mod(i * 97 - camX * 0.03, w);
        const sy = 22 + ((i * 53) % 165);
        const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i));
        ctx.globalAlpha = twinkle * (level.id === 2 ? 0.35 : 0.7);
        ctx.fillRect(sx, sy, (i % 3 === 0 ? 2 : 1), (i % 3 === 0 ? 2 : 1));
      }
      ctx.globalAlpha = 1;
    }

    const celX = mod(w * 0.74 - camX * 0.05, w + 160) - 80;
    const celY = 92;

    if (p.moonType === 'full_pale') {
      const glow = ctx.createRadialGradient(celX, celY, 12, celX, celY, 95);
      glow.addColorStop(0, 'rgba(219, 234, 254, 0.95)');
      glow.addColorStop(0.4, 'rgba(77, 208, 225, 0.25)');
      glow.addColorStop(1, 'rgba(77, 208, 225, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(celX, celY, 95, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.arc(celX, celY, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.beginPath();
      ctx.arc(celX - 10, celY - 6, 8, 0, Math.PI * 2);
      ctx.arc(celX + 12, celY + 8, 6, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.moonType === 'smoke_sun') {
      const glow = ctx.createRadialGradient(celX, celY + 25, 10, celX, celY + 25, 125);
      glow.addColorStop(0, 'rgba(255, 143, 0, 0.65)');
      glow.addColorStop(0.5, 'rgba(239, 68, 68, 0.28)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(celX, celY + 25, 125, 0, Math.PI * 2);
      ctx.fill();

      // Smoke bands
      ctx.fillStyle = 'rgba(20, 6, 6, 0.48)';
      for (let i = 0; i < 4; i++) {
        const rx = mod(i * 260 - camX * 0.08 + t * 14, w + 260) - 130;
        ctx.beginPath();
        ctx.ellipse(rx, 80 + i * 28, 130, 22, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (p.moonType === 'aurora') {
      for (let band = 0; band < 3; band++) {
        ctx.beginPath();
        ctx.moveTo(0, 70 + band * 24);
        for (let x = 0; x <= w; x += 40) {
          const y = 65 + band * 25 + Math.sin(x * 0.012 + t * 1.4 + band) * 20;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, 0);
        ctx.lineTo(0, 0);
        ctx.closePath();
        ctx.fillStyle = band === 0 ? 'rgba(105, 240, 174, 0.14)' : 'rgba(52, 211, 153, 0.09)';
        ctx.fill();
      }
      ctx.fillStyle = '#d1fae5';
      ctx.beginPath();
      ctx.arc(celX, 78, 22, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.moonType === 'storm_lightning') {
      // Storm clouds
      ctx.fillStyle = 'rgba(10, 20, 42, 0.72)';
      for (let i = 0; i < 6; i++) {
        const cx = mod(i * 180 - camX * 0.06 + t * 10, w + 180) - 90;
        ctx.beginPath();
        ctx.arc(cx, 54 + (i % 2) * 18, 62, 0, Math.PI * 2);
        ctx.fill();
      }
      // Periodic forked lightning bolt
      const flashCycle = mod(t, 4.2);
      if (flashCycle < 0.35 || (flashCycle > 1.8 && flashCycle < 1.98)) {
        ctx.fillStyle = 'rgba(186, 230, 253, 0.22)';
        ctx.fillRect(0, 0, w, GROUND_Y);
        ctx.strokeStyle = '#e0f2fe';
        ctx.lineWidth = 3;
        ctx.beginPath();
        const lx = mod(w * 0.62 - camX * 0.05, w);
        ctx.moveTo(lx, 18);
        ctx.lineTo(lx - 18, 72);
        ctx.lineTo(lx + 10, 108);
        ctx.lineTo(lx - 14, 178);
        ctx.stroke();
      }
    } else if (p.moonType === 'blood_moon') {
      const glow = ctx.createRadialGradient(celX, celY + 12, 24, celX, celY + 12, 130);
      glow.addColorStop(0, 'rgba(255, 64, 129, 0.92)');
      glow.addColorStop(0.5, 'rgba(190, 18, 60, 0.32)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(celX, celY + 12, 130, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.arc(celX, celY + 12, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#9f1239';
      ctx.beginPath();
      ctx.arc(celX - 14, celY + 4, 14, 0, Math.PI * 2);
      ctx.arc(celX + 18, celY + 24, 10, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.moonType === 'catacomb_rift') {
      // Ribbed underground cavern vault + emerald necromantic rift
      ctx.fillStyle = '#05020a';
      ctx.fillRect(0, 0, w, 58);
      for (let i = 0; i < 6; i++) {
        const rx = mod(i * 180 - camX * 0.06, w + 180) - 90;
        ctx.strokeStyle = '#2d1254';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(rx, 88, 92, Math.PI, 0);
        ctx.stroke();
      }
      // Eldritch vertical rift glow
      const beamX = w * 0.72;
      const beamGrad = ctx.createLinearGradient(beamX - 45, 0, beamX + 45, 0);
      beamGrad.addColorStop(0, 'rgba(0, 230, 118, 0)');
      beamGrad.addColorStop(0.5, 'rgba(0, 230, 118, 0.34)');
      beamGrad.addColorStop(1, 'rgba(0, 230, 118, 0)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(beamX - 45, 0, 90, GROUND_Y);
    }
  }

  function drawFarLayer(ctx, w, h, camX, level, t) {
    const p = level.palette;
    const parallax = camX * 0.15;
    ctx.fillStyle = p.farColor;

    if (level.id === 1) {
      // Rolling Cheviot hills + Old Kirk with glowing rose window
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      for (let x = 0; x <= w; x += 20) {
        const y = 260 - Math.sin((x + parallax) * 0.008) * 32 - Math.cos((x + parallax) * 0.02) * 14;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, GROUND_Y);
      ctx.closePath();
      ctx.fill();

      // Big old border Kirk silhouette
      const kirkX = mod(540 - parallax, w + 320) - 160;
      ctx.fillStyle = '#0d182b';
      ctx.fillRect(kirkX - 70, 165, 140, 165);
      ctx.fillRect(kirkX - 28, 102, 56, 70); // Belfry tower
      // Spire
      ctx.beginPath();
      ctx.moveTo(kirkX - 32, 104);
      ctx.lineTo(kirkX, 52);
      ctx.lineTo(kirkX + 32, 104);
      ctx.closePath();
      ctx.fill();
      // Glowing stained glass rose window
      ctx.fillStyle = 'rgba(77, 208, 225, 0.65)';
      ctx.beginPath();
      ctx.arc(kirkX, 200, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0d182b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(kirkX - 20, 200);
      ctx.lineTo(kirkX + 20, 200);
      ctx.moveTo(kirkX, 180);
      ctx.lineTo(kirkX, 220);
      ctx.stroke();
    } else if (level.id === 2) {
      // Distant blazing ridge + burning windmill + village belltower
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      for (let x = 0; x <= w; x += 24) {
        ctx.lineTo(x, 265 - Math.sin((x + parallax) * 0.01) * 20);
      }
      ctx.lineTo(w, GROUND_Y);
      ctx.closePath();
      ctx.fill();

      const millX = mod(420 - parallax, w + 280) - 140;
      ctx.fillStyle = '#290c06';
      ctx.beginPath();
      ctx.moveTo(millX - 28, 290);
      ctx.lineTo(millX - 16, 155);
      ctx.lineTo(millX + 16, 155);
      ctx.lineTo(millX + 28, 290);
      ctx.closePath();
      ctx.fill();
      // Spinning burning windmill blades
      ctx.save();
      ctx.translate(millX, 170);
      ctx.rotate(t * 0.45);
      ctx.strokeStyle = '#fb923c';
      ctx.lineWidth = 4;
      for (let b = 0; b < 4; b++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -54);
        ctx.stroke();
      }
      ctx.restore();
    } else if (level.id === 3) {
      // Jagged Highland mountains & distant loch glow
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      for (let x = 0; x <= w; x += 30) {
        const y = 215 - Math.abs(Math.sin((x + parallax) * 0.009)) * 75;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, GROUND_Y);
      ctx.closePath();
      ctx.fill();
    } else if (level.id === 4) {
      // Crashing North Sea waves + wrecked galleon silhouette + Arthur's Seat
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      for (let x = 0; x <= w; x += 28) {
        ctx.lineTo(x, 240 - Math.sin((x + parallax) * 0.007) * 42);
      }
      ctx.lineTo(w, GROUND_Y);
      ctx.closePath();
      ctx.fill();

      // Wrecked galleon masts tilting in the Firth
      const shipX = mod(250 - parallax, w + 320) - 120;
      ctx.save();
      ctx.translate(shipX, 278);
      ctx.rotate(-0.22);
      ctx.fillStyle = '#081529';
      ctx.fillRect(-48, 0, 96, 26);
      ctx.fillRect(-6, -86, 6, 86);
      ctx.fillRect(-32, -62, 58, 4);
      ctx.restore();

      // Animated crashing waves
      ctx.fillStyle = '#0e294a';
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      for (let x = 0; x <= w; x += 20) {
        const wy = 294 + Math.sin(x * 0.05 + t * 3.5) * 10;
        ctx.lineTo(x, wy);
      }
      ctx.lineTo(w, GROUND_Y);
      ctx.closePath();
      ctx.fill();
    } else if (level.id === 5) {
      // Edinburgh Castle Rock & St. Giles Crown Spire shooting emerald necromantic beam
      const castleX = mod(240 - parallax, w + 420) - 180;
      ctx.fillStyle = '#220612';
      ctx.beginPath();
      ctx.moveTo(castleX - 110, GROUND_Y);
      ctx.lineTo(castleX - 80, 192);
      ctx.lineTo(castleX + 70, 182);
      ctx.lineTo(castleX + 115, GROUND_Y);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(castleX - 55, 138, 110, 50);
      ctx.fillRect(castleX - 42, 112, 22, 28);
      ctx.fillRect(castleX + 18, 116, 24, 28);

      // St. Giles Cathedral Crown Spire shooting beam into Blood Moon sky
      const spireX = mod(560 - parallax, w + 420) - 120;
      ctx.fillStyle = '#2a0716';
      ctx.fillRect(spireX - 36, 175, 72, 160);
      ctx.beginPath();
      ctx.moveTo(spireX - 24, 175);
      ctx.lineTo(spireX, 98);
      ctx.lineTo(spireX + 24, 175);
      ctx.closePath();
      ctx.fill();

      const beamGrad = ctx.createLinearGradient(spireX - 18, 0, spireX + 18, 0);
      beamGrad.addColorStop(0, 'rgba(0, 230, 118, 0)');
      beamGrad.addColorStop(0.5, 'rgba(0, 230, 118, 0.55)');
      beamGrad.addColorStop(1, 'rgba(0, 230, 118, 0)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(spireX - 18, 0, 36, 110);
    } else if (level.id === 6) {
      // Subterranean catacomb colonnade + glowing green river of souls
      for (let i = 0; i < 7; i++) {
        const ax = mod(i * 155 - parallax, w + 155) - 75;
        ctx.fillStyle = p.farColor;
        ctx.fillRect(ax - 16, 65, 32, 260);
        ctx.beginPath();
        ctx.arc(ax + 77, 130, 62, Math.PI, 0);
        ctx.strokeStyle = p.farColor;
        ctx.lineWidth = 18;
        ctx.stroke();
      }
      // Glowing soul river
      const riverGrad = ctx.createLinearGradient(0, 310, 0, GROUND_Y);
      riverGrad.addColorStop(0, 'rgba(0, 230, 118, 0.08)');
      riverGrad.addColorStop(1, 'rgba(0, 230, 118, 0.42)');
      ctx.fillStyle = riverGrad;
      ctx.fillRect(0, 310, w, GROUND_Y - 310);
    }
  }

  function drawMidLayer(ctx, w, h, camX, level, t) {
    const p = level.palette;
    const parallax = camX * 0.35;

    if (level.id === 1) {
      // Ruined abbey walls, gothic lancet arches & twisted yew trees
      for (let i = 0; i < 5; i++) {
        const rx = mod(i * 220 - parallax, w + 220) - 110;
        ctx.fillStyle = p.midColor;
        ctx.fillRect(rx, 210, 72, 156);
        ctx.fillStyle = p.skyBottom;
        ctx.beginPath();
        ctx.arc(rx + 36, 250, 20, Math.PI, 0);
        ctx.fill();
        ctx.fillRect(rx + 16, 250, 40, 65);
        // Gnarled yew tree beside ruin
        ctx.fillStyle = '#0f1c30';
        ctx.fillRect(rx + 115, 228, 16, 138);
        ctx.beginPath();
        ctx.arc(rx + 123, 216, 36, 0, Math.PI * 2);
        ctx.arc(rx + 102, 228, 24, 0, Math.PI * 2);
        ctx.arc(rx + 144, 228, 24, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (level.id === 2) {
      // Flaming Tudor / stone village cottages
      for (let i = 0; i < 5; i++) {
        const cx = mod(i * 210 - parallax, w + 210) - 105;
        ctx.fillStyle = p.midColor;
        ctx.fillRect(cx, 222, 118, 144);
        // Gable roof
        ctx.beginPath();
        ctx.moveTo(cx - 10, 222);
        ctx.lineTo(cx + 59, 162);
        ctx.lineTo(cx + 128, 222);
        ctx.closePath();
        ctx.fill();
        // Glowing burning windows
        ctx.fillStyle = `rgba(255, ${140 + Math.floor(Math.sin(t * 8 + i) * 40)}, 20, 0.9)`;
        ctx.fillRect(cx + 22, 248, 24, 28);
        ctx.fillRect(cx + 72, 248, 24, 28);
        // Flickering roof flames
        for (let f = 0; f < 3; f++) {
          const fh = 18 + Math.sin(t * 9 + i + f * 2) * 8;
          ctx.fillStyle = f % 2 === 0 ? '#f97316' : '#facc15';
          ctx.beginPath();
          ctx.moveTo(cx + 24 + f * 30, 195);
          ctx.lineTo(cx + 34 + f * 30, 195 - fh);
          ctx.lineTo(cx + 44 + f * 30, 195);
          ctx.fill();
        }
      }
    } else if (level.id === 3) {
      // Towering Caledonian pines & glowing Pictish rune stones
      for (let i = 0; i < 6; i++) {
        const px = mod(i * 170 - parallax, w + 170) - 85;
        // Pine trunk & tiered canopy
        ctx.fillStyle = p.midColor;
        ctx.fillRect(px + 20, 150, 16, 216);
        for (let tier = 0; tier < 3; tier++) {
          ctx.beginPath();
          ctx.moveTo(px - 22 + tier * 6, 225 - tier * 42);
          ctx.lineTo(px + 28, 140 - tier * 40);
          ctx.lineTo(px + 78 - tier * 6, 225 - tier * 42);
          ctx.closePath();
          ctx.fill();
        }
        // Glowing Pictish standing stone every 2nd tree
        if (i % 2 === 0) {
          const sx = px + 95;
          ctx.fillStyle = '#1b4338';
          ctx.beginPath();
          ctx.moveTo(sx, 366);
          ctx.lineTo(sx + 6, 248);
          ctx.lineTo(sx + 28, 242);
          ctx.lineTo(sx + 34, 366);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#69f0ae';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(sx + 18, 282, 7, 0, Math.PI * 2);
          ctx.moveTo(sx + 18, 289);
          ctx.lineTo(sx + 18, 316);
          ctx.stroke();
        }
      }
    } else if (level.id === 4) {
      // Towering stone viaduct arches
      for (let i = 0; i < 6; i++) {
        const vx = mod(i * 180 - parallax, w + 180) - 90;
        ctx.fillStyle = p.midColor;
        ctx.fillRect(vx, 162, 180, 32);
        ctx.fillRect(vx, 194, 34, 172);
        ctx.beginPath();
        ctx.arc(vx + 107, 232, 56, Math.PI, 0);
        ctx.lineWidth = 22;
        ctx.strokeStyle = p.midColor;
        ctx.stroke();
      }
    } else if (level.id === 5) {
      // Tall 7-story Edinburgh Old Town tenements & crow-stepped gables
      for (let i = 0; i < 6; i++) {
        const tx = mod(i * 168 - parallax, w + 168) - 84;
        const th = 215 + (i % 2) * 35;
        ctx.fillStyle = p.midColor;
        ctx.fillRect(tx, GROUND_Y - th, 144, th);
        // Crow-stepped gable roof
        ctx.fillRect(tx + 18, GROUND_Y - th - 20, 108, 20);
        ctx.fillRect(tx + 44, GROUND_Y - th - 36, 56, 16);
        // Lit sinister tenement windows
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 64, 129, 0.6)' : 'rgba(251, 146, 60, 0.5)';
        for (let row = 0; row < 3; row++) {
          ctx.fillRect(tx + 24, GROUND_Y - th + 28 + row * 46, 18, 24);
          ctx.fillRect(tx + 64, GROUND_Y - th + 28 + row * 46, 18, 24);
          ctx.fillRect(tx + 104, GROUND_Y - th + 28 + row * 46, 18, 24);
        }
      }
    } else if (level.id === 6) {
      // Floor-to-ceiling skull-packed ossuary walls with carved gothic ribs
      for (let i = 0; i < 6; i++) {
        const ox = mod(i * 170 - parallax, w + 170) - 85;
        ctx.fillStyle = p.midColor;
        ctx.fillRect(ox, 86, 148, 280);
        // Carved gothic stone pilaster borders
        ctx.fillStyle = '#2d1254';
        ctx.fillRect(ox, 86, 10, 280);
        ctx.fillRect(ox + 138, 86, 10, 280);
        ctx.fillStyle = '#140826';
        ctx.fillRect(ox + 12, 92, 124, 270);

        // Detailed anatomical skull niches (4x5)
        for (let row = 0; row < 5; row++) {
          for (let col = 0; col < 4; col++) {
            const sx = ox + 28 + col * 30;
            const sy = 118 + row * 48;
            // Arched dark recess
            ctx.fillStyle = '#070310';
            ctx.beginPath();
            ctx.arc(sx, sy - 2, 11, Math.PI, 0);
            ctx.lineTo(sx + 11, sy + 14);
            ctx.lineTo(sx - 11, sy + 14);
            ctx.closePath();
            ctx.fill();

            // Cranium dome + cheekbones
            ctx.fillStyle = '#e7e5e4';
            ctx.beginPath();
            ctx.arc(sx, sy - 2, 8.5, 0, Math.PI * 2);
            ctx.fill();
            // Brow shading
            ctx.fillStyle = '#a8a29e';
            ctx.fillRect(sx - 7, sy - 3, 14, 2);
            // Jaw & teeth block
            ctx.fillStyle = '#d6d3d1';
            ctx.fillRect(sx - 5, sy + 4, 10, 7);
            // Deep eye sockets
            ctx.fillStyle = '#090414';
            ctx.fillRect(sx - 5, sy - 1, 3.5, 3.5);
            ctx.fillRect(sx + 1.5, sy - 1, 3.5, 3.5);
            // Nasal cavity
            ctx.fillRect(sx - 1, sy + 2.5, 2, 2.5);
            // Teeth separations
            ctx.fillRect(sx - 3, sy + 7, 1.2, 4);
            ctx.fillRect(sx - 0.5, sy + 7, 1.2, 4);
            ctx.fillRect(sx + 2, sy + 7, 1.2, 4);
          }
        }
      }
    }
  }

  function drawFlickeringFlame(ctx, x, y, t, scale = 1, outerColor = '#f97316', innerColor = '#fde047', seed = 0) {
    const frame = Math.floor(t * 10 + seed * 1.7) % 4;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Soft ambient glow
    const glow = ctx.createRadialGradient(0, -10, 2, 0, -10, 24);
    glow.addColorStop(0, innerColor === '#b9f6ca' ? 'rgba(0, 230, 118, 0.36)' : 'rgba(251, 146, 60, 0.34)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -10, 24, 0, Math.PI * 2);
    ctx.fill();

    // 4 stepped pixel-art flame frames
    ctx.fillStyle = outerColor;
    if (frame === 0) {
      ctx.fillRect(-6, -6, 12, 6);
      ctx.fillRect(-5, -13, 10, 7);
      ctx.fillRect(-3, -19, 5, 6);
      ctx.fillRect(-2, -23, 2, 4);
    } else if (frame === 1) {
      ctx.fillRect(-7, -6, 14, 6);
      ctx.fillRect(-4, -14, 9, 8);
      ctx.fillRect(-1, -21, 5, 7);
      ctx.fillRect(1, -25, 2, 4);
    } else if (frame === 2) {
      ctx.fillRect(-6, -6, 12, 6);
      ctx.fillRect(-6, -13, 10, 7);
      ctx.fillRect(-4, -20, 4, 7);
      ctx.fillRect(-5, -24, 2, 4);
    } else {
      ctx.fillRect(-7, -6, 13, 6);
      ctx.fillRect(-5, -15, 10, 9);
      ctx.fillRect(-2, -22, 4, 7);
      ctx.fillRect(3, -18, 2, 5);
    }

    // Bright inner core
    ctx.fillStyle = innerColor;
    ctx.fillRect(-3 + (frame === 1 ? 1 : frame === 2 ? -1 : 0), -8, 6, 7);
    ctx.fillRect(-1, -13, 3, 5);

    // Rising ember spark
    const sparkY = -24 - ((frame * 3 + seed) % 7);
    ctx.fillRect((frame % 2 === 0 ? -2 : 2), sparkY, 2, 2);
    ctx.restore();
  }

  function drawNearLayer(ctx, w, h, camX, level, t) {
    const p = level.palette;
    const parallax = camX * 0.65;

    for (let i = 0; i < 6; i++) {
      const nx = mod(i * 195 - parallax, w + 195) - 95;
      if (level.id === 1) {
        // Tilted Celtic Crosses & flickering iron torch sconces
        ctx.save();
        ctx.translate(nx + 40, GROUND_Y);
        ctx.rotate((i % 2 === 0 ? 1 : -1) * 0.08);
        ctx.fillStyle = p.nearColor;
        ctx.fillRect(-7, -72, 14, 72);
        ctx.fillRect(-24, -54, 48, 12);
        ctx.beginPath();
        ctx.arc(0, -48, 16, 0, Math.PI * 2);
        ctx.strokeStyle = p.nearColor;
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.restore();
        if (i % 2 === 0) {
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(nx + 108, GROUND_Y - 52, 6, 52);
          ctx.fillRect(nx + 104, GROUND_Y - 56, 14, 5);
          drawFlickeringFlame(ctx, nx + 111, GROUND_Y - 56, t, 0.9, '#ea580c', '#fde047', i);
        }
      } else if (level.id === 2) {
        // Overturned plague carts & burning village torches
        ctx.fillStyle = p.nearColor;
        ctx.fillRect(nx + 20, GROUND_Y - 38, 68, 26);
        ctx.strokeStyle = '#9a3412';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(nx + 36, GROUND_Y - 14, 14, 0, Math.PI * 2);
        ctx.arc(nx + 72, GROUND_Y - 14, 14, 0, Math.PI * 2);
        ctx.stroke();
        drawFlickeringFlame(ctx, nx + 54, GROUND_Y - 38, t, 1.05, '#dc2626', '#fef08a', i + 2);
      } else if (level.id === 3) {
        // Mossy boulders & gnarled bramble arches
        ctx.fillStyle = p.nearColor;
        ctx.beginPath();
        ctx.arc(nx + 40, GROUND_Y, 34, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#064e3b';
        ctx.fillRect(nx + 18, GROUND_Y - 38, 44, 6);
      } else if (level.id === 4) {
        // Stone sea bollards, mooring iron chains & storm signal braziers
        ctx.fillStyle = p.nearColor;
        ctx.fillRect(nx + 30, GROUND_Y - 48, 22, 48);
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(nx + 41, GROUND_Y - 38);
        ctx.quadraticCurveTo(nx + 135, GROUND_Y - 14, nx + 225, GROUND_Y - 38);
        ctx.stroke();
        if (i % 2 === 1) {
          drawFlickeringFlame(ctx, nx + 41, GROUND_Y - 48, t, 0.95, '#f59e0b', '#e0f2fe', i + 4);
        }
      } else if (level.id === 5) {
        // Gothic wrought-iron gaslamps with 4-frame flickering flame
        ctx.fillStyle = '#1f0815';
        ctx.fillRect(nx + 40, GROUND_Y - 96, 6, 96);
        ctx.fillRect(nx + 32, GROUND_Y - 98, 22, 12);
        drawFlickeringFlame(ctx, nx + 43, GROUND_Y - 88, t, 0.78, '#fb7185', '#fef08a', i + 1);
      } else if (level.id === 6) {
        // Ornate stone pedestals with 4-frame necromantic emerald flames
        ctx.fillStyle = p.nearColor;
        ctx.fillRect(nx + 28, GROUND_Y - 62, 24, 62);
        ctx.fillStyle = '#334155';
        ctx.fillRect(nx + 24, GROUND_Y - 66, 32, 6);
        drawFlickeringFlame(ctx, nx + 40, GROUND_Y - 66, t, 1.15, '#00e676', '#b9f6ca', i + 3);
      }
    }
  }

  function drawGroundAndPlatforms(ctx, w, h, camX, level, t, platformsOverride, pitsOverride) {
    const p = level.palette;
    const pits = pitsOverride || level.pits || [];
    const platforms = platformsOverride || level.platforms || [];

    // Ground blocks skipping pits
    ctx.fillStyle = p.groundFill;
    ctx.fillRect(0, GROUND_Y, w, h - GROUND_Y);

    ctx.fillStyle = p.groundTop;
    ctx.fillRect(0, GROUND_Y, w, 14);

    // Cobblestone / brick mortar details
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    for (let sx = mod(-camX, 36) - 36; sx < w; sx += 36) {
      ctx.fillRect(sx, GROUND_Y + 2, 2, 12);
      ctx.fillRect(sx + 16, GROUND_Y + 18, 2, 22);
    }

    // Draw pits as abyssal drops
    for (const pit of pits) {
      const px = pit.x - camX;
      if (px + pit.w < -20 || px > w + 20) continue;
      ctx.fillStyle = '#02040a';
      ctx.fillRect(px, GROUND_Y, pit.w, h - GROUND_Y);
      ctx.fillStyle = p.accentColor;
      ctx.globalAlpha = 0.25;
      ctx.fillRect(px, GROUND_Y + 56, pit.w, 28);
      ctx.globalAlpha = 1;
    }

    // Elevated Gothic Platforms
    for (const plat of platforms) {
      const sx = plat.x - camX;
      if (sx + plat.w < -20 || sx > w + 20) continue;
      ctx.fillStyle = p.groundFill;
      ctx.fillRect(sx, plat.y, plat.w, plat.h);
      ctx.fillStyle = p.groundTop;
      ctx.fillRect(sx, plat.y, plat.w, 6);
      ctx.strokeStyle = p.accentColor;
      ctx.globalAlpha = 0.35;
      ctx.strokeRect(sx + 0.5, plat.y + 0.5, plat.w - 1, plat.h - 1);
      ctx.globalAlpha = 1;
    }
  }

  function drawForegroundWeather(ctx, w, h, camX, level, t) {
    if (window.PixelBackgrounds && window.PixelBackgrounds.drawStageForeground) {
      window.PixelBackgrounds.drawStageForeground(ctx, w, h, camX, level, t);
      return;
    }

    const p = level.palette;
    // Rolling ground mist
    ctx.fillStyle = p.fogColor;
    for (let i = 0; i < 6; i++) {
      const fx = mod(i * 190 - camX * 1.2 + t * 24, w + 220) - 110;
      ctx.beginPath();
      ctx.ellipse(fx, GROUND_Y - 4, 130, 18, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    if (p.weatherType === 'embers' || p.weatherType === 'ash') {
      for (let i = 0; i < 24; i++) {
        const px = mod(i * 73 - camX * 1.15 + Math.sin(t * 2 + i) * 18, w);
        const py = mod(GROUND_Y - (t * (38 + (i % 4) * 12) + i * 41), GROUND_Y);
        ctx.fillStyle = p.weatherType === 'embers' ? '#fb923c' : '#fb7185';
        ctx.globalAlpha = 0.75;
        ctx.fillRect(px, py, 3, 3);
      }
      ctx.globalAlpha = 1;
    } else if (p.weatherType === 'fireflies' || p.weatherType === 'wisps') {
      for (let i = 0; i < 18; i++) {
        const px = mod(i * 91 - camX * 1.1 + Math.sin(t * 1.8 + i) * 24, w);
        const py = 120 + ((i * 37) % 230) + Math.cos(t * 2.2 + i) * 12;
        ctx.fillStyle = p.accentColor;
        ctx.globalAlpha = 0.4 + 0.5 * Math.abs(Math.sin(t * 3 + i));
        ctx.beginPath();
        ctx.arc(px, py, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else if (p.weatherType === 'rain') {
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.35)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 36; i++) {
        const rx = mod(i * 53 - camX * 1.1 - t * 180, w);
        const ry = mod(i * 67 + t * 440, GROUND_Y);
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 8, ry + 18);
        ctx.stroke();
      }
    }
  }

  function drawParallaxBackground(ctx, w, h, camX, level, t, platformsOverride, pitsOverride) {
    if (window.PixelBackgrounds && window.PixelBackgrounds.drawStageBackground) {
      window.PixelBackgrounds.drawStageBackground(ctx, w, h, camX, level, t, platformsOverride, pitsOverride);
      return;
    }

    drawSkyAndCelestial(ctx, w, h, camX, level, t);
    drawFarLayer(ctx, w, h, camX, level, t);
    drawMidLayer(ctx, w, h, camX, level, t);
    drawNearLayer(ctx, w, h, camX, level, t);
    drawGroundAndPlatforms(ctx, w, h, camX, level, t, platformsOverride, pitsOverride);
  }

  function drawChest(ctx, x, y, opened, t) {
    ctx.save();
    ctx.translate(x, y);
    // Chest base
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-16, -22, 32, 22);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.strokeRect(-16, -22, 32, 22);
    if (!opened) {
      ctx.fillStyle = '#92400e';
      ctx.fillRect(-17, -28, 34, 8);
      ctx.strokeRect(-17, -28, 34, 8);
      // Cross clasp
      ctx.fillStyle = '#fde047';
      ctx.fillRect(-3, -24, 6, 12);
      ctx.fillRect(-6, -20, 12, 4);
      // Subtle shimmer
      ctx.globalAlpha = 0.35 + 0.3 * Math.sin(t * 5);
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(0, -16, 22, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#451a03';
      ctx.fillRect(-16, -26, 32, 6);
    }
    ctx.restore();
  }

  function drawBackWeapon(ctx, player, t) {
    const bKey = player.backWeapon;
    if (!bKey || bKey === 'fist') return;
    if ((bKey === 'shield' && player.blocking) || (player.secondaryTimer || 0) > 0) return;
    const dir = player.dir || 1;
    const isCrouching = player.crouching || player.state === 'crouch';
    const bob = player.moving ? Math.sin(t * 14) * 1.2 : 0;

    ctx.save();
    ctx.translate(player.x - dir * 10, player.y + (isCrouching ? 24 : 15) + bob);
    if (dir < 0) ctx.scale(-1, 1);
    ctx.rotate(-0.68);
    // Leather shoulder strap
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-4, -8);
    ctx.lineTo(6, 8);
    ctx.stroke();
    if (window.PixelSprites && window.PixelSprites.BANKS.weapons[bKey]) {
      ctx.imageSmoothingEnabled = false;
      const icon = window.PixelSprites.BANKS.weapons[bKey];
      const sz = bKey === 'shovel' ? 24 : bKey === 'sword' ? 22 : bKey === 'shield' ? 20 : 17;
      ctx.drawImage(icon, -sz * 0.55, -sz * 0.55, sz, sz);
    }
    ctx.restore();
  }

  function drawOffHandAttack(ctx, player) {
    if ((player.secondaryTimer || 0) <= 0 || !player.backWeapon || player.backWeapon === 'shield') return;
    const dir = player.dir || 1;
    const armor = player.armor || 'iron';
    const isCrouching = player.crouching || player.state === 'crouch';
    const ang = player.aimAngle !== undefined ? player.aimAngle : (dir === 1 ? 0 : Math.PI);
    const offSleeve = armor === 'golden' ? '#b45309' : armor === 'iron' ? '#0f172a' : '#fdba74';

    ctx.save();
    ctx.translate(player.x + dir * 2, player.y + (isCrouching ? 24 : 15));
    ctx.rotate(ang);
    // Other (far-side) arm extending forward for secondary weapon cast
    ctx.fillStyle = offSleeve;
    ctx.fillRect(0, -2.5, 13, 5);
    ctx.fillStyle = '#fdba74';
    ctx.fillRect(11, -2.5, 4, 5);
    ctx.restore();
  }

  function drawRaisedShield(ctx, player) {
    if (!player.blocking) return;
    const dir = player.dir || 1;
    const isCrouching = player.crouching || player.state === 'crouch';
    const sx = player.x + dir * 15;
    const sy = player.y + (isCrouching ? 27 : 19);

    ctx.save();
    ctx.translate(sx, sy);
    if (dir < 0) ctx.scale(-1, 1);
    // Faint golden ward arc in front of shield
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(4, 0, 16, -Math.PI * 0.38, Math.PI * 0.38);
    ctx.stroke();

    if (window.PixelSprites && window.PixelSprites.BANKS.weapons.shield) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(window.PixelSprites.BANKS.weapons.shield, -11, -13, 24, 24);
    } else {
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(-7, -10, 14, 20);
      ctx.strokeStyle = '#fbbf24';
      ctx.strokeRect(-7, -10, 14, 20);
    }
    ctx.restore();
  }

  function drawHeldWeapon(ctx, player, t) {
    const wKey = player.weapon || 'fist';
    if (wKey === 'fist' || (player.fireCooldown || 0) > 0 || player.isDodging || player.state === 'dodge') {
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
      if (wKey === 'shovel') {
        ctx.rotate(-0.42);
        ctx.drawImage(icon, -7, -20, 26, 26);
      } else if (wKey === 'sword') {
        ctx.rotate(-0.45);
        ctx.drawImage(icon, -6, -15, 20, 20);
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

    // Dodge roll afterimage trail
    if (player.isDodging || player.state === 'dodge') {
      for (let g = 1; g <= 2; g++) {
        ctx.save();
        ctx.globalAlpha = 0.28 / g;
        ctx.translate(player.x - player.dir * g * 18, player.y);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(-12, 0, 24, 46);
        ctx.restore();
      }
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
      drawOffHandAttack(ctx, player);
      drawBackWeapon(ctx, player, t);
      drawHeldWeapon(ctx, player, t);
      drawRaisedShield(ctx, player);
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
      // Natural fist punch is rendered directly on Johnathan's sprite pose
      return;
    }

    if ((proj.weapon === 'sword' || proj.weapon === 'shovel') && proj.melee) {
      // Melee broadsword / shovel swing anchored directly at Johnathan's hand & gripping arm
      const isShovel = proj.weapon === 'shovel';
      ctx.save();
      ctx.translate(proj.x, proj.y);
      ctx.rotate(proj.rot || 0);
      const prog = Math.max(0, Math.min(1, 1 - (proj.life / 0.18)));
      const sweep = -1.0 + prog * 2.0;

      ctx.strokeStyle = isShovel
        ? `rgba(251, 191, 36, ${0.65 * (1 - prog * 0.5)})`
        : `rgba(226, 232, 240, ${0.55 * (1 - prog * 0.5)})`;
      ctx.lineWidth = isShovel ? 6 : 4;
      ctx.beginPath();
      ctx.arc(0, 0, isShovel ? 38 : 30, -1.0, sweep);
      ctx.stroke();

      ctx.rotate(sweep);
      // Extended arm & hand gripping the hilt/handle
      ctx.fillStyle = '#64748b';
      ctx.fillRect(-2, -3, 12, 6);
      ctx.fillStyle = '#fed7aa';
      ctx.fillRect(8, -3, 6, 6);

      const icon = window.PixelSprites && window.PixelSprites.BANKS.weapons[proj.weapon];
      if (icon) {
        ctx.imageSmoothingEnabled = false;
        ctx.save();
        ctx.translate(11, 0);
        ctx.rotate(Math.PI / 4);
        const sz = isShovel ? 40 : 32;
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
      const grad = ctx.createLinearGradient(0, 10, 0, -flameH);
      grad.addColorStop(0, '#0284c7');
      grad.addColorStop(0.5, '#38bdf8');
      grad.addColorStop(1, '#e0f2fe');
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
    } else {
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawEnemy(ctx, e, levelId, t) {
    if (window.PixelSprites && window.PixelSprites.drawAnimatedEnemy(ctx, e, t)) {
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
    ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 1;

    // Top-Left: Floating Relic Icon + Vestment Shield Pips + Compact Smite Gauge (Boxless)
    const wKey = hud.weapon || 'crucifix';
    if (window.PixelSprites && window.PixelSprites.BANKS.weapons[wKey]) {
      ctx.drawImage(window.PixelSprites.BANKS.weapons[wKey], 18, 12, 26, 26);
    }

    // 3 Vestment Crest Pips (Heart/Drawers, Iron Templar, Golden Archangel)
    const armor = hud.armor || 'iron';
    drawShieldIcon(ctx, 54, 12, '#fb7185', '#fecdd3', true); // Base vitality
    drawShieldIcon(ctx, 71, 12, '#60a5fa', '#dbeafe', armor === 'iron' || armor === 'golden');
    drawShieldIcon(ctx, 88, 12, '#fbbf24', '#fef08a', armor === 'golden');

    // Remaining Lives Counter
    ctx.imageSmoothingEnabled = true;
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 12px "Cinzel", Georgia, serif';
    ctx.fillText(`×${hud.lives ?? 3}`, 108, 13);
    ctx.imageSmoothingEnabled = false;

    // Compact Rosary Smite Bar with Cross Emblem
    ctx.fillStyle = '#fde047';
    ctx.fillRect(55, 31, 2, 8);
    ctx.fillRect(53, 33, 6, 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
    ctx.fillRect(64, 33, 108, 4);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(64, 33, Math.round(108 * Math.min(1, hud.smiteCharge ?? 1)), 4);

    // Top-Center: Boxless Stage Title & Progress Line
    if (hud.showProgress !== false) {
      const cx = Math.round(w / 2);
      ctx.imageSmoothingEnabled = true;
      ctx.fillStyle = level.palette.accentColor;
      ctx.font = 'bold 12px "Cinzel", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(`STAGE ${level.roman}`, cx, 11);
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
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 15px "Crimson Pro", Georgia, serif';
    ctx.fillText(String(hud.score || 0).padStart(6, '0'), w - 138, 13);

    // Small Pixel Hourglass + Time Digits
    const tx = w - 66;
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(tx, 15, 7, 2);
    ctx.fillRect(tx + 1, 17, 5, 2);
    ctx.fillRect(tx + 3, 19, 1, 2);
    ctx.fillRect(tx + 1, 21, 5, 2);
    ctx.fillRect(tx, 23, 7, 2);
    ctx.fillStyle = '#93c5fd';
    ctx.fillText(String(hud.timeLeft ?? 180).padStart(3, '0'), w - 52, 14);

    // Bottom-Right: Sleek Compact Boss Health Bar
    if (hud.bossHpRatio !== undefined && hud.bossHpRatio !== null) {
      const bx = w - 238;
      const by = h - 30;
      ctx.fillStyle = 'rgba(4, 7, 16, 0.94)';
      ctx.fillRect(bx - 8, by - 14, 232, 32);
      ctx.strokeStyle = '#475569';
      ctx.strokeRect(bx - 7.5, by - 13.5, 231, 31);

      ctx.imageSmoothingEnabled = true;
      const bossLabel = level.boss.name.toUpperCase();
      ctx.fillStyle = '#fca5a5';
      ctx.font = 'bold 10px "Cinzel", Georgia, serif';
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
