// ============================================================================
// ARMY OF ZOMBIES: CHRONICLES OF FATHER JOHNATHAN BLACKWOOD
// Stage I High-Definition Smooth 5-Layer Pixel Art Parallax Background
// (Low-noise stone planes + atmospheric mist veils for high sprite contrast)
// ============================================================================

window.PixelBackgrounds = (() => {
  const LAYER_W = 800;
  const LAYER_H = 450;
  const GROUND_Y = 366;

  function mod(n, m) {
    return ((n % m) + m) % m;
  }

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    return { c, ctx };
  }

  function hash2(x, y) {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return n - Math.floor(n);
  }

  // Smooth stone plane with sparse subtle cluster accents (never busy grids)
  function drawSmoothStonePlane(ctx, x, y, w, h, baseCol, shadeCol, rimCol, seed = 1) {
    ctx.fillStyle = baseCol;
    ctx.fillRect(x, y, w, h);
    // Soft vertical shadow along left edge, crisp moonlight rim on top/right
    ctx.fillStyle = shadeCol;
    ctx.fillRect(x, y, Math.min(6, w), h);
    ctx.fillStyle = rimCol;
    ctx.fillRect(x, y, w, 2);

    // Sparse subtle cluster stone lines (2-3px wide, low contrast)
    const count = Math.floor((w * h) / 480);
    for (let i = 0; i < count; i++) {
      const rx = x + 6 + Math.floor(hash2(i + seed, 11) * Math.max(1, w - 16));
      const ry = y + 6 + Math.floor(hash2(i + seed, 23) * Math.max(1, h - 14));
      ctx.fillStyle = shadeCol;
      ctx.fillRect(rx, ry, 6 + (i % 6), 2);
      ctx.fillStyle = rimCol;
      ctx.globalAlpha = 0.25;
      ctx.fillRect(rx, ry + 2, 5 + (i % 5), 1);
      ctx.globalAlpha = 1;
    }
  }

  function drawMossTufts(ctx, x, y, w, seed = 1) {
    for (let mx = x; mx < x + w; mx += 6) {
      const h = hash2(mx, seed);
      if (h > 0.42) {
        const len = 4 + Math.floor(h * 6);
        ctx.fillStyle = '#065f46';
        ctx.fillRect(mx, y, len, 3);
        ctx.fillStyle = '#10b981';
        ctx.fillRect(mx + 1, y - 1, Math.max(2, len - 2), 2);
      }
    }
  }

  const TORCH_GLOW_CACHE = {};
  function getTorchGlowSprite(isBone) {
    const key = isBone ? 'bone' : 'warm';
    if (TORCH_GLOW_CACHE[key]) return TORCH_GLOW_CACHE[key];
    const size = 40;
    const r = size / 2;
    const { c, ctx: gctx } = makeCanvas(size, size);
    const grad = gctx.createRadialGradient(r, r, 1.5, r, r, r);
    if (isBone) {
      grad.addColorStop(0, 'rgba(110, 231, 183, 1)');
      grad.addColorStop(0.45, 'rgba(16, 185, 129, 0.48)');
      grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
    } else {
      grad.addColorStop(0, 'rgba(253, 224, 71, 1)');
      grad.addColorStop(0.45, 'rgba(249, 115, 22, 0.48)');
      grad.addColorStop(1, 'rgba(249, 115, 22, 0)');
    }
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, size, size);
    TORCH_GLOW_CACHE[key] = c;
    return c;
  }

  /**
   * Draw an authentic 8-bit flickering (or extinguished/unlit) torch, hanging pitch-brazier, storm lantern, or bone sconce.
   * Uses crisp pixel-aligned blocks and staggered phases so flames never pulse in unison.
   */
  function drawWorldTorch(ctx, x, y, t, seed = 0, kind = 'cresset', unlit = false) {
    const px = Math.round(x);
    const py = Math.round(y);
    const flicker = Math.floor(t * (7.5 + (seed % 5) * 0.9) + seed * 2.3) % 4;
    const fShift = flicker % 2 === 0 ? -1 : 1;
    const isBone = kind === 'bonesconce';

    ctx.save();
    ctx.imageSmoothingEnabled = false;

    if (!unlit) {
      // Soft circular flickering aura around flame (cached radial glow sprite)
      const gy = kind === 'lantern' ? py - 2 : py - 6;
      const wave =
        Math.sin(t * (5.6 + (seed % 5) * 0.65) + seed * 1.9) * 0.55 +
        Math.cos(t * (8.9 + (seed % 3) * 0.95) + seed * 3.1) * 0.45;
      const glowR = 17 + wave * 2.0;
      const glowA = 0.21 + wave * 0.03;
      ctx.globalAlpha = glowA;
      ctx.drawImage(getTorchGlowSprite(isBone), px - glowR, gy - glowR, glowR * 2, glowR * 2);
      ctx.globalAlpha = 1;
    }

    if (kind === 'brazier') {
      // Hanging chained iron pitch-basket
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(px - 1, py - 18, 2, 10);
      ctx.fillRect(px - 5, py - 8, 10, 2);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(px - 4, py - 3, 8, 5);
      ctx.fillStyle = '#334155';
      ctx.fillRect(px - 3, py - 2, 6, 1);
      if (unlit) {
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(px - 3, py - 5, 6, 2);
      } else {
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(px - 3, py - 6, 6, 3);
        ctx.fillStyle = '#f97316';
        ctx.fillRect(px - 2, py - 9 - (flicker & 1), 5, 4);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(px - 1 + fShift, py - 10, 2, 3);
        if (flicker === 1) ctx.fillRect(px + fShift * 2, py - 13, 1, 1);
      }
    } else if (kind === 'lantern') {
      // Hooded 17th-century storm lantern hanging on iron hook
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(px - 1, py - 12, 2, 5);
      ctx.fillStyle = '#334155';
      ctx.fillRect(px - 4, py - 8, 8, 2);
      ctx.fillRect(px - 3, py - 6, 6, 8);
      ctx.fillRect(px - 4, py + 2, 8, 2);
      if (unlit) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(px - 2, py - 5, 4, 6);
        ctx.fillStyle = '#475569';
        ctx.fillRect(px - 1, py - 4, 1, 4);
      } else {
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(px - 2, py - 5, 4, 6);
        ctx.fillStyle = flicker === 2 ? '#fef08a' : '#fbbf24';
        ctx.fillRect(px - 1, py - 4 + (flicker & 1), 2, 4);
      }
    } else if (isBone) {
      // Ossuary femur sconce with emerald hellfire (or cold ash when extinguished)
      ctx.fillStyle = unlit ? '#64748b' : '#cbd5e1';
      ctx.fillRect(px - 1, py - 1, 3, 8);
      ctx.fillRect(px - 3, py - 2, 7, 2);
      if (unlit) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(px - 2, py - 5, 4, 3);
      } else {
        ctx.fillStyle = '#059669';
        ctx.fillRect(px - 3, py - 8 - (flicker & 1), 6, 6);
        ctx.fillStyle = '#34d399';
        ctx.fillRect(px - 2, py - 9 + fShift, 4, 5);
        ctx.fillStyle = '#d1fae5';
        ctx.fillRect(px - 1, py - 8, 2, 2);
      }
    } else {
      // Default: 17th-century wrought-iron wall/pier cresset sconce
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(px - 1, py, 3, 8);
      ctx.fillStyle = '#334155';
      ctx.fillRect(px - 4, py - 3, 8, 3);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(px - 3, py - 2, 6, 2);
      if (unlit) {
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(px - 2, py - 5, 5, 2);
      } else {
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(px - 2, py - 6, 5, 3);
        ctx.fillStyle = '#f97316';
        ctx.fillRect(px - 2, py - 9 - (flicker & 1), 4, 4);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(px - 1 + (flicker === 3 ? fShift : 0), py - 10, 2, 3);
        if (flicker === 0) ctx.fillRect(px - fShift, py - 13, 1, 1);
      }
    }
    ctx.restore();
  }

  /** Choose deterministic lit/unlit/omitted torch layout per bridge so crossings feel varied and organic. */
  function getBridgeTorchStates(brSeed, levelId) {
    const r = hash2(brSeed + 3, levelId * 41);
    if (r < 0.24) return { left: 'none', right: 'none' };
    if (r < 0.44) return { left: 'lit', right: 'none' };
    if (r < 0.60) return { left: 'none', right: 'lit' };
    if (r < 0.76) return { left: 'lit', right: 'unlit' };
    if (r < 0.90) return { left: 'unlit', right: 'lit' };
    return { left: 'lit', right: 'lit' };
  }

  /** Render sparse, non-repetitive dynamic torches anchored to parallax tile indices (some lit, some unlit, most omitted). */
  function drawTiledTorchAnchors(ctx, w, camX, parallax, anchors, t, kind, levelId = 1, drawPostFn = null) {
    if (!anchors || !anchors.length) return;
    const scrollX = Math.round(camX * parallax);
    const firstTile = Math.floor(scrollX / LAYER_W);
    const startX = -(scrollX - firstTile * LAYER_W);
    for (let tileIdx = firstTile; startX + (tileIdx - firstTile) * LAYER_W < w + 80; tileIdx++) {
      const tileScreenX = startX + (tileIdx - firstTile) * LAYER_W;
      for (let ai = 0; ai < anchors.length; ai++) {
        const ax = tileScreenX + anchors[ai].x;
        if (ax < -24 || ax > w + 24) continue;
        const h = hash2(tileIdx * 11 + ai + 3, levelId * 97 + 13);
        if (h < 0.56) continue; // Keep most wall slots empty to avoid repetitive clutter
        const unlit = h < 0.69; // ~29% of spawned brackets/posts are extinguished/unlit
        if (drawPostFn) drawPostFn(ctx, ax, anchors[ai].y);
        drawWorldTorch(ctx, ax, anchors[ai].y, t, anchors[ai].seed || (tileIdx * 17 + ai * 7), anchors[ai].kind || kind, unlit);
      }
    }
  }

  /**
   * Render non-synchronized, deterministic quasi-random 8-bit atmospheric particles.
   * Uses hash2(i, seed) per particle so every ember, ash flake, raindrop, or mote moves organically.
   */
  function drawOrganicParticles(ctx, w, h, camX, t, opts) {
    const {
      count = 18,
      seed = 101,
      parallax = 0.56,
      vxBase = -12,
      vxVar = 16,
      vyBase = 24,
      vyVar = 18,
      swayAmp = 14,
      swayFreq = 1.6,
      topY = 0,
      bottomY = h,
      colors = ['#e2e8f0'],
      sizes = [[2, 2]],
      alpha = 0.6
    } = opts;
    const spanY = Math.max(40, bottomY - topY);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = alpha;
    for (let i = 0; i < count; i++) {
      const h0 = hash2(i, seed);
      const h1 = hash2(i, seed + 19);
      const h2 = hash2(i, seed + 47);
      const h3 = hash2(i, seed + 83);
      const vx = vxBase + (h2 - 0.5) * vxVar * 2;
      const vy = vyBase + (h3 - 0.35) * vyVar;
      const sway = Math.sin(t * (swayFreq * (0.7 + h1 * 0.75)) + h0 * Math.PI * 2) * (swayAmp * (0.5 + h2 * 0.8));
      const px = mod(Math.round(h0 * w + t * vx - camX * parallax + sway), w);
      const py = topY + mod(Math.round(h1 * spanY + t * vy), spanY);
      const sz = sizes[i % sizes.length];
      ctx.fillStyle = colors[i % colors.length];
      ctx.fillRect(px, py, sz[0], sz[1]);
    }
    ctx.restore();
  }

  // ==========================================================================
  // LAYER 1 (0.05x): Smooth Nocturnal Sky, HD Cratered Moon & Soft Clouds
  // ==========================================================================
  function buildLayer1Sky() {
    const { c, ctx } = makeCanvas(LAYER_W, LAYER_H);

    // Smooth 24-step midnight sky gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
    skyGrad.addColorStop(0, '#040812');
    skyGrad.addColorStop(0.5, '#0b1629');
    skyGrad.addColorStop(1, '#162b4a');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, LAYER_W, LAYER_H);

    // Subtle crisp distant pixel stars
    for (let i = 0; i < 55; i++) {
      const sx = Math.floor(hash2(i, 1) * LAYER_W);
      const sy = Math.floor(hash2(i, 2) * 230);
      const b = hash2(i, 3);
      ctx.fillStyle = b > 0.85 ? '#bae6fd' : b > 0.5 ? '#94a3b8' : '#475569';
      ctx.fillRect(sx, sy, b > 0.88 ? 2 : 1, b > 0.88 ? 2 : 1);
      if (b > 0.92) {
        ctx.fillStyle = 'rgba(186, 230, 253, 0.5)';
        ctx.fillRect(sx - 2, sy, 6, 1);
        ctx.fillRect(sx, sy - 2, 1, 6);
      }
    }

    // HD 76px Full Moon with Soft Atmospheric Glow & Lunar Maria
    const mx = 590;
    const my = 96;
    const halo = ctx.createRadialGradient(mx, my, 32, mx, my, 125);
    halo.addColorStop(0, 'rgba(125, 211, 252, 0.35)');
    halo.addColorStop(0.45, 'rgba(56, 189, 248, 0.12)');
    halo.addColorStop(1, 'rgba(11, 22, 41, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(mx, my, 125, 0, Math.PI * 2);
    ctx.fill();

    // Moon disc clipped cleanly as pixel-crisp circle
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(mx, my, 38, 0, Math.PI * 2);
    ctx.fill();

    // Moon shading & soft lunar craters
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(mx - 6, my - 6, 28, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#cbd5e1';
    [
      [-12, -8, 10],
      [14, 10, 8],
      [-4, 16, 6],
      [10, -14, 5]
    ].forEach(([dx, dy, r]) => {
      ctx.beginPath();
      ctx.arc(mx + dx, my + dy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Smooth Cloud Banks with Soft Curved Moonlight Top Rim
    [
      { x: 110, y: 78, w: 170, h: 26 },
      { x: 410, y: 120, w: 200, h: 30 },
      { x: 690, y: 66, w: 140, h: 24 }
    ].forEach((cl) => {
      ctx.fillStyle = 'rgba(125, 211, 252, 0.22)';
      ctx.beginPath();
      ctx.ellipse(cl.x, cl.y - 2, cl.w / 2, cl.h / 2, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(10, 19, 36, 0.92)';
      ctx.beginPath();
      ctx.ellipse(cl.x, cl.y, cl.w / 2, cl.h / 2, 0, 0, Math.PI * 2);
      ctx.ellipse(cl.x - 36, cl.y + 4, cl.w / 3, cl.h / 2.2, 0, 0, Math.PI * 2);
      ctx.ellipse(cl.x + 40, cl.y + 5, cl.w / 3.2, cl.h / 2.3, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    return c;
  }

  // ==========================================================================
  // LAYER 2 (0.05x hills + 0.08x landmark): Misty Cheviot Hills & St. Cuthbert's Kirk
  // ==========================================================================
  function buildLayer2Hills() {
    const { c, ctx } = makeCanvas(LAYER_W, LAYER_H);

    // Smooth Cheviot Hills Silhouette (periodic over LAYER_W=800 so tiles join seamlessly)
    const cheviotY = (x) => {
      const th = (x / LAYER_W) * Math.PI * 2;
      return 264 - Math.sin(th) * 24 - Math.cos(th * 3) * 10 - Math.sin(th * 2 + 0.8) * 7;
    };
    ctx.fillStyle = '#0c172b';
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    for (let x = 0; x <= LAYER_W; x += 8) {
      ctx.lineTo(x, cheviotY(x));
    }
    ctx.lineTo(LAYER_W, GROUND_Y);
    ctx.closePath();
    ctx.fill();

    // Subtle ridge highlight
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = -8; x <= LAYER_W + 8; x += 8) {
      const y = cheviotY(x);
      if (x === -8) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Faint distant ridge tree clusters & misty parish spire silhouette (far horizon depth)
    [136, 468, 682].forEach((tx, idx) => {
      const baseY = cheviotY(tx) + 6;
      ctx.fillStyle = '#091324';
      ctx.beginPath();
      ctx.arc(tx, baseY - 8, 12 + (idx % 2) * 4, Math.PI, 0);
      ctx.arc(tx + 12, baseY - 6, 10, Math.PI, 0);
      ctx.fill();
    });
    const spireX = 638;
    const spireY = cheviotY(spireX) + 4;
    ctx.fillStyle = '#0d1a30';
    ctx.fillRect(spireX - 8, spireY - 22, 16, 22);
    ctx.beginPath();
    ctx.moveTo(spireX - 6, spireY - 22);
    ctx.lineTo(spireX, spireY - 46);
    ctx.lineTo(spireX + 6, spireY - 22);
    ctx.closePath();
    ctx.fill();

    // Soft Horizon Atmospheric Mist Veil
    const mist = ctx.createLinearGradient(0, GROUND_Y - 85, 0, GROUND_Y);
    mist.addColorStop(0, 'rgba(18, 38, 62, 0)');
    mist.addColorStop(1, 'rgba(24, 54, 74, 0.56)');
    ctx.fillStyle = mist;
    ctx.fillRect(0, GROUND_Y - 85, LAYER_W, 85);

    return c;
  }

  /** Heroic non-repeating St. Cuthbert's Kirk for Part A (warm amber windows in cool slate mist). */
  function buildStCuthbertsKirk() {
    const kw = 360;
    const { c, ctx } = makeCanvas(kw, LAYER_H);
    const kx = kw / 2;
    const base = GROUND_Y;

    // Main Stone Nave
    drawSmoothStonePlane(ctx, kx - 118, base - 118, 236, 118, '#0f1c33', '#091224', '#223b63', 2);

    // Pitched Slate Nave Roof
    ctx.fillStyle = '#152745';
    ctx.beginPath();
    ctx.moveTo(kx - 126, base - 118);
    ctx.lineTo(kx - 64, base - 154);
    ctx.lineTo(kx + 64, base - 154);
    ctx.lineTo(kx + 126, base - 118);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2d4b7a';
    ctx.fillRect(kx - 64, base - 154, 128, 2);

    // Flying Buttresses
    drawSmoothStonePlane(ctx, kx - 134, base - 94, 18, 94, '#11213b', '#0a1426', '#264270', 3);
    drawSmoothStonePlane(ctx, kx + 116, base - 94, 18, 94, '#11213b', '#0a1426', '#264270', 4);

    // Belfry Tower & Crenellations
    drawSmoothStonePlane(ctx, kx - 44, base - 220, 88, 104, '#11203b', '#0a1426', '#284575', 5);
    for (let bx = kx - 44; bx < kx + 44; bx += 16) {
      ctx.fillStyle = '#192f54';
      ctx.fillRect(bx, base - 230, 10, 10);
      ctx.fillStyle = '#67e8f9';
      ctx.fillRect(bx, base - 230, 10, 2);
    }
    // Belfry Louvers
    ctx.fillStyle = '#060c18';
    ctx.fillRect(kx - 28, base - 198, 16, 28);
    ctx.fillRect(kx + 12, base - 198, 16, 28);

    // Tapered Slate Spire & Iron Cross
    ctx.fillStyle = '#162948';
    ctx.beginPath();
    ctx.moveTo(kx - 36, base - 230);
    ctx.lineTo(kx, base - 304);
    ctx.lineTo(kx + 36, base - 230);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.38)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(kx - 36, base - 230);
    ctx.lineTo(kx, base - 304);
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(kx - 1, base - 326, 2, 24);
    ctx.fillRect(kx - 7, base - 320, 14, 2);

    // Arched Kirk Porch Doorway (center base)
    ctx.fillStyle = '#070d1a';
    ctx.fillRect(kx - 18, base - 46, 36, 46);
    ctx.beginPath();
    ctx.arc(kx, base - 46, 18, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#243c63';
    ctx.fillRect(kx - 20, base - 46, 2, 46);
    ctx.fillRect(kx + 18, base - 46, 2, 46);

    // HD 44px STAINED-GLASS ROSE WINDOW (Warm Amber-Gold & Cyan Glow)
    const rx = kx;
    const ry = base - 86;
    const roseBloom = ctx.createRadialGradient(rx, ry, 6, rx, ry, 44);
    roseBloom.addColorStop(0, 'rgba(251, 191, 36, 0.48)');
    roseBloom.addColorStop(0.55, 'rgba(34, 211, 238, 0.24)');
    roseBloom.addColorStop(1, 'rgba(34, 211, 238, 0)');
    ctx.fillStyle = roseBloom;
    ctx.beginPath();
    ctx.arc(rx, ry, 44, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#243e6b';
    ctx.beginPath();
    ctx.arc(rx, ry, 23, 0, Math.PI * 2);
    ctx.fill();

    const colors = ['#f59e0b', '#fde047', '#0ea5e9', '#e11d48'];
    for (let seg = 0; seg < 8; seg++) {
      ctx.fillStyle = colors[seg % colors.length];
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.arc(rx, ry, 20, (seg * Math.PI) / 4 + 0.08, ((seg + 1) * Math.PI) / 4 - 0.08);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = '#091121';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(rx, ry, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(rx, ry, 7, 0, Math.PI * 2);
    ctx.fill();

    // Warm Amber-Lit Gothic Lancet Windows (Design 3 warm glow vs cool slate fog)
    [-86, -54, 42, 74].forEach((off) => {
      const lx = kx + off;
      const halo = ctx.createRadialGradient(lx + 6, base - 68, 3, lx + 6, base - 68, 24);
      halo.addColorStop(0, 'rgba(251, 191, 36, 0.34)');
      halo.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(lx - 18, base - 102, 48, 66);

      ctx.fillStyle = '#070e1c';
      ctx.fillRect(lx, base - 90, 14, 42);
      ctx.fillStyle = '#d97706';
      ctx.fillRect(lx + 2, base - 88, 10, 38);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(lx + 4, base - 84, 6, 30);
      ctx.fillStyle = '#070e1c';
      ctx.fillRect(lx + 6, base - 88, 2, 38);
    });

    // Soft slate mist hugging kirk base
    const baseMist = ctx.createLinearGradient(0, base - 54, 0, base);
    baseMist.addColorStop(0, 'rgba(22, 45, 68, 0)');
    baseMist.addColorStop(1, 'rgba(26, 56, 78, 0.58)');
    ctx.fillStyle = baseMist;
    ctx.fillRect(0, base - 54, kw, 54);

    return c;
  }

  // ==========================================================================
  // LAYER 3 (0.11x): Part A Churchyard — Lush Slate Yews & Ruined Abbey Wall
  // ==========================================================================
  /** Organic gnarled S-curved trunk with flared claw roots and moonlit bark fissures. */
  function drawGnarledTrunk(ctx, baseW, topY, leanX, darkCol = '#060d18', rimCol = '#1b354a') {
    const hw = baseW * 0.5;
    ctx.fillStyle = darkCol;
    ctx.beginPath();
    ctx.moveTo(-hw * 1.65, 2);
    ctx.quadraticCurveTo(-hw * 0.9, -12, -hw * 0.72, topY * 0.45);
    ctx.quadraticCurveTo(-hw * 0.4 + leanX * 0.5, topY * 0.75, -hw * 0.28 + leanX, topY);
    ctx.lineTo(hw * 0.28 + leanX, topY);
    ctx.quadraticCurveTo(hw * 0.55 + leanX * 0.5, topY * 0.7, hw * 0.8, topY * 0.42);
    ctx.quadraticCurveTo(hw * 0.95, -12, hw * 1.7, 2);
    // Root claws gripping the ground
    ctx.lineTo(hw * 0.85, -3);
    ctx.lineTo(hw * 0.2, 2);
    ctx.lineTo(-hw * 0.35, -3);
    ctx.closePath();
    ctx.fill();

    // Subtle moonlit bark rim & dark bark cleft
    ctx.strokeStyle = rimCol;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-hw * 1.15, -2);
    ctx.quadraticCurveTo(-hw * 0.65, topY * 0.48, -hw * 0.24 + leanX, topY + 4);
    ctx.stroke();

    ctx.fillStyle = '#03070e';
    ctx.fillRect(-1 + leanX * 0.25, topY * 0.55, 2, -topY * 0.32);
  }

  /** Jagged, tattered, wind-torn foliage mass (muted dark silhouette, no UFO rim arcs). */
  function drawTatteredBough(ctx, cx, cy, rx, ry, seed, darkCol, midCol, hasMoss = true) {
    const pts = 14;
    ctx.fillStyle = darkCol;
    ctx.beginPath();
    for (let i = 0; i < pts; i++) {
      const a = (i / pts) * Math.PI * 2;
      const jag = 0.72 + hash2(seed + i * 3, 17) * 0.48;
      const px = cx + Math.cos(a) * rx * jag;
      const py = cy + Math.sin(a) * ry * (Math.sin(a) > 0 ? jag * 0.85 : jag * 1.12);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    // Soft muted interior depth (subtle, never bright floating caps)
    ctx.fillStyle = midCol;
    ctx.beginPath();
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * 0.8 + (i / 8) * Math.PI * 1.3;
      const jag = 0.65 + hash2(seed + i * 5, 31) * 0.34;
      const px = cx - rx * 0.08 + Math.cos(a) * rx * 0.66 * jag;
      const py = cy - ry * 0.14 + Math.sin(a) * ry * 0.62 * jag;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    if (hasMoss) {
      ctx.fillStyle = darkCol;
      for (let w = -rx * 0.6; w <= rx * 0.6; w += Math.max(5, rx * 0.28)) {
        const wh = 4 + Math.floor(hash2(seed + w, 53) * 8);
        ctx.fillRect(Math.round(cx + w), Math.round(cy + ry * 0.45), 2, wh);
      }
    }
  }

  /** Crooked elbowed branch with claw-like twig forks. */
  function drawCrookedBranch(ctx, sx, sy, mx, my, ex, ey, w, col = '#060d18', rimCol = null) {
    ctx.strokeStyle = col;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(mx, my);
    ctx.lineTo(ex, ey);
    ctx.stroke();

    // Jagged fork twigs at tip
    const dx = ex - mx;
    const dy = ey - my;
    ctx.lineWidth = Math.max(1.2, w * 0.45);
    ctx.beginPath();
    ctx.moveTo(mx * 0.45 + ex * 0.55, my * 0.45 + ey * 0.55);
    ctx.lineTo(ex + dx * 0.32 - dy * 0.25, ey + dy * 0.32 + dx * 0.18);
    ctx.moveTo(ex, ey);
    ctx.lineTo(ex + dx * 0.36 + dy * 0.15, ey + dy * 0.36 - dx * 0.22);
    ctx.stroke();

    if (rimCol) {
      ctx.strokeStyle = rimCol;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sx - 1, sy - 1);
      ctx.lineTo(mx - 1, my - 1);
      ctx.stroke();
    }
  }

  function drawSmoothYew(ctx, tx, base, scale = 1, dense = false) {
    ctx.save();
    ctx.translate(tx, base);
    ctx.scale(scale, scale);

    const trunkW = dense ? 26 : 19;
    drawGnarledTrunk(ctx, trunkW, -112, dense ? -5 : -3, '#060d18', '#162d40');

    // Spreading crooked limbs piercing through and supporting a unified gnarled yew crown
    drawCrookedBranch(ctx, -4, -76, -30, -96, -50, -116, dense ? 5.5 : 4.2, '#060d18', '#152b3d');
    drawCrookedBranch(ctx, 4, -84, 30, -104, 50, -120, dense ? 5 : 4, '#060d18');
    drawCrookedBranch(ctx, -2, -106, -16, -138, -26, -166, dense ? 3.8 : 3, '#060d18');
    drawCrookedBranch(ctx, 2, -108, 16, -140, 26, -162, dense ? 3.5 : 2.8, '#060d18');

    // Overlapping ragged foliage mass forming one cohesive twisted canopy
    const boughs = dense
      ? [
          [0, -118, 44, 24, 5],
          [-32, -106, 30, 19, 11],
          [32, -104, 30, 19, 23],
          [-16, -130, 32, 20, 37],
          [18, -128, 30, 19, 43],
          [0, -142, 26, 17, 59]
        ]
      : [
          [0, -114, 36, 20, 5],
          [-26, -104, 24, 16, 11],
          [26, -102, 24, 16, 23],
          [-12, -124, 26, 16, 37],
          [14, -122, 24, 15, 43],
          [0, -136, 20, 14, 59]
        ];
    boughs.forEach(([bx, by, rx, ry, sd]) => {
      drawTatteredBough(ctx, bx, by, rx, ry, sd, '#07121f', '#0d2033', true);
    });
    ctx.restore();
  }

  /** Twisted, wind-warped gothic pine/fir (connected gnarled silhouette + crooked lower claws, no stacked pods). */
  function drawTreeCypressPine(ctx, tx, base, scale = 1, thick = false) {
    ctx.save();
    ctx.translate(tx, base);
    ctx.scale(scale, scale);

    drawGnarledTrunk(ctx, thick ? 20 : 14, -152, thick ? 7 : 4, '#060d18', '#162d40');

    // Bare crooked lower limbs + grasping upper branches
    drawCrookedBranch(ctx, -3, -44, -22, -40, -38, -50, thick ? 4.0 : 3.0, '#060d18');
    drawCrookedBranch(ctx, 3, -54, 22, -50, 38, -60, thick ? 3.8 : 2.8, '#060d18');
    drawCrookedBranch(ctx, 4, -142, -8, -166, -14, -184, 2.4, '#060d18');
    drawCrookedBranch(ctx, 5, -148, 16, -168, 22, -184, 2.2, '#060d18');

    // Continuous overlapping wind-swept jagged pine crown (single unified irregular mass, never separated discs)
    const wMul = thick ? 1.2 : 0.95;
    const clusters = [
      [-10, -76, 28 * wMul, 20, 7],
      [14, -84, 26 * wMul, 20, 13],
      [0, -96, 30 * wMul, 22, 19],
      [-8, -114, 24 * wMul, 18, 29],
      [10, -120, 22 * wMul, 18, 37],
      [2, -138, 18 * wMul, 16, 41],
      [4, -154, 13 * wMul, 13, 53]
    ];
    clusters.forEach(([bx, by, rx, ry, sd]) => {
      drawTatteredBough(ctx, bx, by, rx, ry, sd, '#07121f', '#0d2033', true);
    });
    ctx.restore();
  }

  /** Knotted, claw-rooted weeping willow/elder with ragged crown & uneven wavy tendrils. */
  function drawTreeWillow(ctx, tx, base, scale = 1, thick = false) {
    ctx.save();
    ctx.translate(tx, base);
    ctx.scale(scale, scale);

    drawGnarledTrunk(ctx, thick ? 24 : 18, -116, -4, '#060c17', '#162d40');

    drawCrookedBranch(ctx, -4, -90, -28, -118, -48, -94, thick ? 4.8 : 3.6, '#060c17', '#152b3d');
    drawCrookedBranch(ctx, 3, -96, 28, -122, 48, -96, thick ? 4.6 : 3.5, '#060c17');
    drawCrookedBranch(ctx, -2, -110, -14, -138, -28, -154, thick ? 3.5 : 2.8, '#060c17');
    drawCrookedBranch(ctx, 2, -112, 16, -140, 28, -156, thick ? 3.5 : 2.8, '#060c17');

    // Tattered upper elder-willow boughs merged into one ragged canopy
    drawTatteredBough(ctx, -22, -114, thick ? 26 : 21, 15, 61, '#07121f', '#0d2033', false);
    drawTatteredBough(ctx, 22, -112, thick ? 26 : 21, 15, 71, '#07121f', '#0d2033', false);
    drawTatteredBough(ctx, 0, -126, thick ? 30 : 24, 17, 83, '#07121f', '#0f2538', false);

    // Uneven wavy hanging willow tendrils
    ctx.strokeStyle = '#081320';
    ctx.lineWidth = thick ? 2.2 : 1.8;
    for (let fx = -42; fx <= 42; fx += 6) {
      const len = 26 + (Math.abs(fx * 13) % 30);
      const sway = ((fx % 14) - 7) * 0.45;
      ctx.beginPath();
      ctx.moveTo(fx, -108);
      ctx.quadraticCurveTo(fx + sway, -108 + len * 0.55, fx - sway * 0.6, -108 + len);
      ctx.stroke();
    }
    ctx.restore();
  }

  function buildLayer3AbbeyAndYews() {
    const { c, ctx } = makeCanvas(LAYER_W, LAYER_H);
    const base = GROUND_Y;

    // Shared 4 gnarled Fear-of-the-Dark tree types at moderate churchyard scale (0.85x–0.94x)
    const drawPartATrees = (ox) => {
      drawSmoothYew(ctx, 94 + ox, base, 0.90, false);
      drawTreeCypressPine(ctx, 208 + ox, base, 0.88, false);
      drawTreeWillow(ctx, 528 + ox, base, 0.88, false);
      drawDeadCemeteryTree(ctx, 646 + ox, base, 0.86, -1);
      drawTreeCypressPine(ctx, 744 + ox, base, 0.94, false);
    };
    drawPartATrees(0);
    drawPartATrees(-LAYER_W);
    drawPartATrees(LAYER_W);

    // Center: Ruined Gothic Abbey Wall (smooth slate masonry — no mausoleum in Part A)
    drawSmoothStonePlane(ctx, 272, base - 160, 172, 160, '#101d34', '#091122', '#223b63', 9);
    // Crumbled battlements
    ctx.fillStyle = '#101d34';
    ctx.fillRect(272, base - 174, 38, 14);
    ctx.fillRect(360, base - 170, 32, 10);
    ctx.fillRect(412, base - 178, 32, 18);

    // Cutout pointed gothic arch openings
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    [304, 376].forEach((ax) => {
      ctx.fillRect(ax, base - 114, 34, 80);
      ctx.beginPath();
      ctx.moveTo(ax, base - 114);
      ctx.lineTo(ax + 17, base - 138);
      ctx.lineTo(ax + 34, base - 114);
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();

    drawMossTufts(ctx, 272, base - 160, 172, 12);
    [296, 326, 372, 418].forEach((vx, idx) => {
      ctx.fillStyle = '#047857';
      ctx.fillRect(vx, base - 158, 3, 26 + (idx % 2) * 16);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(vx + 1, base - 154, 2, 12);
    });

    // Subtle Slate-Teal Churchyard Mist Veil separating Layer 3 from Near Layer
    const veil = ctx.createLinearGradient(0, base - 135, 0, base);
    veil.addColorStop(0, 'rgba(18, 40, 62, 0)');
    veil.addColorStop(1, 'rgba(22, 52, 74, 0.48)');
    ctx.fillStyle = veil;
    ctx.fillRect(0, base - 135, LAYER_W, 135);

    return c;
  }

  /** Distant tangled gnarled forest treeline behind Part B graveyard & Part C mausoleum (0.07x, cohesive silhouettes). */
  function buildStage1BackForest() {
    const { c, ctx } = makeCanvas(LAYER_W, LAYER_H);
    const base = GROUND_Y;

    // 1. Far misty woodland skyline: continuous organic gnarled canopy + crooked dead spire twigs
    ctx.fillStyle = '#071420';
    ctx.beginPath();
    ctx.moveTo(0, base);
    for (let x = 0; x <= LAYER_W; x += 12) {
      const th = (x / LAYER_W) * Math.PI * 2;
      const sway = Math.sin(th * 3) * 16 + Math.cos(th * 5 + 0.7) * 10 + Math.sin(th * 9) * 5;
      const jag = (hash2(x % LAYER_W, 13) - 0.5) * 16;
      ctx.lineTo(x, base - 144 - sway - jag);
    }
    ctx.lineTo(LAYER_W, base);
    ctx.closePath();
    ctx.fill();

    // Crooked skeletal branches poking up above the far woodland crest
    ctx.strokeStyle = '#071420';
    ctx.lineCap = 'round';
    const drawSkyTwigs = (ox) => {
      for (let x = 22; x < LAYER_W; x += 48) {
        const th = (x / LAYER_W) * Math.PI * 2;
        const crestY = base - 144 - (Math.sin(th * 3) * 16 + Math.cos(th * 5 + 0.7) * 10);
        const h = 20 + hash2(x, 29) * 28;
        const lean = (hash2(x, 47) - 0.5) * 22;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(x + ox, crestY + 14);
        ctx.lineTo(x + ox + lean * 0.4, crestY - h * 0.5);
        ctx.lineTo(x + ox + lean, crestY - h);
        ctx.stroke();
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x + ox + lean * 0.45, crestY - h * 0.55);
        ctx.lineTo(x + ox + lean * 0.45 - 11, crestY - h * 0.86);
        ctx.moveTo(x + ox + lean * 0.7, crestY - h * 0.72);
        ctx.lineTo(x + ox + lean * 0.7 + 12, crestY - h * 0.98);
        ctx.stroke();
      }
    };
    drawSkyTwigs(0);
    drawSkyTwigs(-LAYER_W);
    drawSkyTwigs(LAYER_W);

    // 2. Closer dark tangled grove band (continuous irregular tree mass + visible crooked trunks below)
    ctx.fillStyle = '#050f19';
    ctx.beginPath();
    ctx.moveTo(0, base);
    for (let x = 0; x <= LAYER_W; x += 10) {
      const th = (x / LAYER_W) * Math.PI * 2;
      const wave = Math.sin(th * 4 + 1.2) * 14 + Math.cos(th * 7) * 9;
      const jag = (hash2(x % LAYER_W, 43) - 0.5) * 14;
      ctx.lineTo(x, base - 108 - wave - jag);
    }
    ctx.lineTo(LAYER_W, base);
    ctx.closePath();
    ctx.fill();

    for (const ox of [-LAYER_W, 0, LAYER_W]) {
      for (let x = 24; x < LAYER_W; x += 56) {
        const th = (x / LAYER_W) * Math.PI * 2;
        const h = 112 + Math.sin(th * 4 + 1.2) * 14 + hash2(x, 61) * 18;
        const lean = (hash2(x, 83) - 0.5) * 14;
        ctx.save();
        ctx.translate(x + ox, base);
        drawGnarledTrunk(ctx, 11, -h, lean, '#040c14', '#0e2333');
        drawCrookedBranch(ctx, lean * 0.5, -h * 0.72, lean - 16, -h * 0.95, lean - 28, -h * 1.14, 2.2, '#040c14');
        drawCrookedBranch(ctx, lean * 0.5, -h * 0.78, lean + 16, -h * 0.98, lean + 28, -h * 1.16, 2.2, '#040c14');
        ctx.restore();
      }
    }

    // Deep forest-floor atmospheric teal mist separating forest from graveyard ridge
    const mist = ctx.createLinearGradient(0, base - 126, 0, base);
    mist.addColorStop(0, 'rgba(6, 26, 32, 0)');
    mist.addColorStop(1, 'rgba(9, 38, 42, 0.7)');
    ctx.fillStyle = mist;
    ctx.fillRect(0, base - 126, LAYER_W, 126);

    return c;
  }

  // ==========================================================================
  // LAYER 4 (0.21x): Part A Near Churchyard — Dry-Stone Dyke, Lychgate & Small Graves
  // ==========================================================================
  function buildLayer4Cemetery() {
    const { c, ctx } = makeCanvas(LAYER_W, LAYER_H);
    const base = GROUND_Y;

    // 17th-c weathered dry-stone kirk boundary dyke (left & right segments)
    const drawDyke = (sx, w) => {
      ctx.fillStyle = '#101b2e';
      ctx.fillRect(sx, base - 30, w, 30);
      for (let dx = sx + 4; dx < sx + w - 12; dx += 20) {
        ctx.fillStyle = '#1b2e4d';
        ctx.fillRect(dx, base - 27, 16, 9);
        ctx.fillStyle = '#162540';
        ctx.fillRect(dx + 6, base - 15, 16, 9);
      }
      drawMossTufts(ctx, sx + 4, base - 30, w - 8, sx + 9);
    };
    drawDyke(14, 224);
    drawDyke(456, 226);

    // Modest small parish headstones & simple wooden crosses behind/near the dyke
    const drawSmallParishGrave = (gx, kind, tilt = 0) => {
      ctx.save();
      ctx.translate(gx, base + 1);
      ctx.rotate(tilt);
      if (kind === 0) {
        // Small rounded granite marker
        ctx.fillStyle = '#111c30';
        ctx.fillRect(-6, -20, 12, 20);
        ctx.fillRect(-4, -23, 8, 3);
        ctx.fillStyle = '#243a5e';
        ctx.fillRect(-4, -22, 6, 2);
      } else if (kind === 1) {
        // Simple weathered timber churchyard cross
        ctx.fillStyle = '#2c1a12';
        ctx.fillRect(-2, -24, 4, 24);
        ctx.fillRect(-7, -18, 14, 3);
        ctx.fillStyle = '#472c1e';
        ctx.fillRect(-2, -24, 2, 24);
      } else {
        // Low moss-topped slab
        ctx.fillStyle = '#111c30';
        ctx.fillRect(-5, -15, 10, 15);
        ctx.fillStyle = '#065f46';
        ctx.fillRect(-4, -16, 5, 2);
      }
      ctx.restore();
    };
    [
      [48, 0, -0.06], [86, 1, 0.04], [190, 2, -0.08], [248, 1, 0.05],
      [428, 0, -0.04], [506, 1, 0.07], [608, 2, -0.05], [706, 0, 0.06], [762, 1, -0.04]
    ].forEach(([gx, kind, tilt]) => drawSmallParishGrave(gx, kind, tilt));

    // Iconic Gabled Wooden Lychgate with Warm Amber Lantern (Design 3 Part A)
    const lx = 334;
    ctx.fillStyle = '#2e1b12';
    ctx.fillRect(lx - 38, base - 90, 9, 90);
    ctx.fillRect(lx + 29, base - 90, 9, 90);
    // Low timber gate doors
    ctx.fillStyle = '#3d2417';
    ctx.fillRect(lx - 29, base - 38, 26, 36);
    ctx.fillRect(lx + 3, base - 38, 26, 36);
    ctx.fillStyle = '#1f120c';
    ctx.fillRect(lx - 29, base - 26, 58, 3);
    // Shingled gabled roof
    ctx.fillStyle = '#1f120c';
    ctx.beginPath();
    ctx.moveTo(lx - 54, base - 90);
    ctx.lineTo(lx, base - 124);
    ctx.lineTo(lx + 54, base - 90);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3d2417';
    ctx.fillRect(lx - 54, base - 92, 108, 3);
    // Warm amber hanging lantern glow
    const gateGlow = ctx.createRadialGradient(lx, base - 82, 2, lx, base - 82, 28);
    gateGlow.addColorStop(0, 'rgba(251, 191, 36, 0.62)');
    gateGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = gateGlow;
    ctx.beginPath();
    ctx.arc(lx, base - 82, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(lx - 4, base - 88, 8, 11);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(lx - 2, base - 86, 4, 7);

    // Stone Kirk Gate Piers (subtle framing at outer edges)
    [136, 728].forEach((px) => {
      drawSmoothStonePlane(ctx, px, base - 72, 24, 72, '#132036', '#0b1322', '#263f66', px);
      ctx.fillStyle = '#263f66';
      ctx.fillRect(px - 3, base - 76, 30, 4);
      drawMossTufts(ctx, px, base - 76, 24, px + 3);
    });

    return c;
  }

  // ==========================================================================
  // LAYER 5 (1.00x): Clean Mossy Flagstone Floor & Muted Under-Crypt Foundation
  // ==========================================================================
  function buildLayer5GroundTile() {
    const gw = LAYER_W * 2;
    const { c, ctx } = makeCanvas(gw, LAYER_H - GROUND_Y);
    const h = c.height; // 84 px

    // Dark muted subterranean earth (low contrast so HUD & characters read clearly)
    ctx.fillStyle = '#060a14';
    ctx.fillRect(0, 0, gw, h);

    // Clean bevelled top stone flagstones (y = 0..16)
    ctx.fillStyle = '#1e2f4a';
    ctx.fillRect(0, 0, gw, 16);
    ctx.fillStyle = '#47658f';
    ctx.fillRect(0, 0, gw, 3);
    ctx.fillStyle = '#2d4466';
    ctx.fillRect(0, 3, gw, 6);
    // Subtle flagstone joints
    ctx.fillStyle = '#0b1220';
    for (let sx = 0; sx < gw; sx += 44) {
      ctx.fillRect(sx, 0, 2, 16);
    }
    drawMossTufts(ctx, 0, 0, gw, 77);

    // Sparse, irregular buried cemetery relics across 1600px ("less is more")
    ctx.fillStyle = '#0a101d';
    ctx.fillRect(0, 18, gw, h - 18);
    const spots = [
      { x: 118, kind: 'niche' },
      { x: 472, kind: 'bones' },
      { x: 865, kind: 'skull' },
      { x: 1210, kind: 'niche' },
      { x: 1465, kind: 'bones' }
    ];
    for (const sp of spots) {
      const nx = sp.x;
      if (sp.kind === 'niche') {
        ctx.fillStyle = '#05080f';
        ctx.fillRect(nx, 30, 44, 36);
        ctx.fillStyle = '#142036';
        ctx.fillRect(nx - 2, 28, 48, 3);
        ctx.fillStyle = '#2d3b4e';
        ctx.fillRect(nx + 10, 48, 9, 9);
        ctx.fillRect(nx + 25, 49, 8, 8);
        ctx.fillStyle = '#05080f';
        ctx.fillRect(nx + 12, 51, 2, 2);
        ctx.fillRect(nx + 16, 51, 2, 2);
        ctx.fillRect(nx + 27, 52, 2, 2);
      } else if (sp.kind === 'bones') {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(nx, 44, 18, 3);
        ctx.fillRect(nx + 3, 49, 12, 2);
        ctx.fillRect(nx + 5, 53, 10, 2);
        ctx.fillRect(nx + 26, 57, 15, 3);
      } else {
        ctx.fillStyle = '#243144';
        ctx.fillRect(nx, 50, 9, 9);
        ctx.fillStyle = '#05080f';
        ctx.fillRect(nx + 2, 53, 2, 2);
        ctx.fillRect(nx + 6, 53, 2, 2);
        ctx.fillStyle = '#192334';
        ctx.fillRect(nx + 14, 55, 13, 3);
      }
    }

    return c;
  }

  function buildPlatformTile(widthPx, levelId = 1) {
    const nw = Math.max(48, Math.round(widthPx));
    const nh = 20;
    const { c, ctx } = makeCanvas(nw, nh);
    const themes = {
      1: { body: '#18263d', top: '#4b6b94', seam: '#09101c', corbel: '#101b2e', moss: true },
      2: { body: '#3b1d17', top: '#92400e', seam: '#1c0a06', corbel: '#27120e', plank: true },
      3: { body: '#241c11', top: '#3f6212', seam: '#120e08', corbel: '#16281c', vine: true },
      4: { body: '#1e293b', top: '#64748b', seam: '#0f172a', corbel: '#0f172a', rivet: true },
      5: { body: '#291c20', top: '#573c44', seam: '#140b0e', corbel: '#1a1013', iron: true },
      6: { body: '#0b2219', top: '#059669', seam: '#040d09', corbel: '#06150f', bone: true }
    };
    const th = themes[levelId] || themes[1];
    ctx.fillStyle = th.body;
    ctx.fillRect(0, 0, nw, 12);
    ctx.fillStyle = th.top;
    ctx.fillRect(0, 0, nw, 3);
    ctx.fillStyle = th.seam;
    for (let sx = 28; sx < nw; sx += 32) {
      ctx.fillRect(sx, 0, 2, 12);
    }
    if (th.moss) {
      drawMossTufts(ctx, 0, 0, nw, 33);
    } else if (th.plank) {
      ctx.fillStyle = '#fb923c';
      for (let nx = 8; nx < nw - 4; nx += 24) ctx.fillRect(nx, 5, 2, 2);
    } else if (th.vine) {
      ctx.fillStyle = '#22c55e';
      for (let vx = 12; vx < nw - 8; vx += 26) {
        ctx.fillRect(vx, 10, 3, 7 + (vx % 4));
      }
    } else if (th.rivet) {
      ctx.fillStyle = '#94a3b8';
      for (let rx = 10; rx < nw - 6; rx += 18) ctx.fillRect(rx, 5, 2, 2);
    } else if (th.iron) {
      ctx.fillStyle = '#78350f';
      ctx.fillRect(0, 3, nw, 2);
      ctx.fillStyle = '#d97706';
      for (let ix = 10; ix < nw - 6; ix += 20) ctx.fillRect(ix, 5, 2, 2);
    } else if (th.bone) {
      ctx.fillStyle = '#cbd5e1';
      for (let bx = 12; bx < nw - 10; bx += 22) ctx.fillRect(bx, 5, 6, 3);
    }
    // Corbel / bracket supports underneath
    for (let bx = 10; bx < nw - 14; bx += 32) {
      ctx.fillStyle = th.corbel;
      ctx.fillRect(bx, 12, 12, 5);
      ctx.fillRect(bx + 2, 17, 8, 3);
    }
    return c;
  }

  function buildCloudLayer(shadowCol, baseCol, hiCol, variant = 0) {
    const { c, ctx: g } = makeCanvas(LAYER_W, LAYER_H);
    const drawOrganicCloud = (cx, cy, rx, ry, seed) => {
      // Billowing pixel-quantized ellipses for organic cloud silhouette (no boxy rects)
      const lobes = [
        [0, 0, rx, ry],
        [-rx * 0.55, ry * 0.22, rx * 0.62, ry * 0.72],
        [rx * 0.52, ry * 0.25, rx * 0.58, ry * 0.68],
        [-rx * 0.22, -ry * 0.35, rx * 0.54, ry * 0.76],
        [rx * 0.24, -ry * 0.28, rx * 0.48, ry * 0.68]
      ];
      // Underside shadow pass
      g.fillStyle = shadowCol;
      lobes.forEach(([ox, oy, lr, hr]) => {
        g.beginPath();
        g.ellipse(Math.round(cx + ox), Math.round(cy + oy + 4), Math.round(lr), Math.round(hr), 0, 0, Math.PI * 2);
        g.fill();
      });
      // Main cloud body
      g.fillStyle = baseCol;
      lobes.forEach(([ox, oy, lr, hr]) => {
        g.beginPath();
        g.ellipse(Math.round(cx + ox), Math.round(cy + oy), Math.round(lr * 0.94), Math.round(hr * 0.88), 0, 0, Math.PI * 2);
        g.fill();
      });
      // Moonlit silver/tinted top rim highlight
      g.fillStyle = hiCol;
      lobes.slice(0, 4).forEach(([ox, oy, lr, hr], idx) => {
        if ((seed + idx) % 2 === 0 || idx === 0) {
          g.beginPath();
          g.ellipse(Math.round(cx + ox - 2), Math.round(cy + oy - hr * 0.38), Math.round(lr * 0.66), Math.round(hr * 0.32), 0, 0, Math.PI * 2);
          g.fill();
        }
      });
    };

    const clusters = variant === 0
      ? [
          [75, 58, 42, 13, 1], [230, 82, 54, 15, 2], [410, 46, 46, 12, 3],
          [575, 78, 58, 16, 4], [745, 52, 44, 13, 5], [890, 74, 38, 11, 6]
        ]
      : [
          [140, 92, 62, 16, 2], [320, 64, 48, 14, 5], [510, 102, 66, 17, 1],
          [690, 70, 52, 14, 4], [860, 96, 56, 15, 3]
        ];
    clusters.forEach(([cx, cy, rx, ry, seed]) => {
      drawOrganicCloud(cx, cy, rx, ry, seed);
      // Wrap across LAYER_W seam cleanly
      if (cx - rx < 40) drawOrganicCloud(cx + LAYER_W, cy, rx, ry, seed);
      if (cx + rx > LAYER_W - 40) drawOrganicCloud(cx - LAYER_W, cy, rx, ry, seed);
    });
    return c;
  }

  let LAYERS = null;
  function getStage1Layers() {
    if (!LAYERS) {
      LAYERS = {
        sky: buildLayer1Sky(),
        cloudsFar: buildCloudLayer('rgba(15, 23, 42, 0.42)', 'rgba(30, 41, 59, 0.36)', 'rgba(186, 230, 253, 0.24)', 0),
        cloudsNear: buildCloudLayer('rgba(15, 23, 42, 0.35)', 'rgba(51, 65, 85, 0.30)', 'rgba(224, 242, 254, 0.28)', 1),
        hills: buildLayer2Hills(),
        backForest: buildStage1BackForest(),
        kirk: buildStCuthbertsKirk(),
        abbey: buildLayer3AbbeyAndYews(),
        act2Mid: buildAct2MidLayer(1),
        cemetery: buildLayer4Cemetery(),
        act2Near: buildStage1Act2Near(),
        bossMausoleum: buildStage1BossMausoleum(),
        ground: buildLayer5GroundTile(),
        platCache: new Map()
      };
    }
    return LAYERS;
  }

  function blitTiledLayer(ctx, layerCanvas, scrollX, yDest = 0) {
    ctx.imageSmoothingEnabled = false;
    const tileW = layerCanvas.width;
    const startX = -mod(Math.round(scrollX), tileW);
    for (let x = startX; x < LAYER_W; x += tileW) {
      ctx.drawImage(layerCanvas, x, yDest);
    }
  }

  // ==========================================================================
  // PUBLIC IN-GAME RENDERERS FOR STAGE I
  // ==========================================================================
  function getZoneBlend(camX, w, level) {
    if (!level || level.roman === '0' || !level.checkpointX || level.checkpointX <= 200) return 0;
    const raw = (camX + w * 0.45 - level.checkpointX) / 560;
    return Math.max(0, Math.min(1, raw));
  }

  const ACT2_SKY_GLAZE = {
    1: 'rgba(3, 22, 26, 0.42)',
    2: 'rgba(10, 3, 3, 0.34)',
    3: 'rgba(2, 10, 7, 0.36)',
    4: 'rgba(3, 8, 22, 0.38)',
    5: 'rgba(14, 3, 8, 0.36)',
    6: 'rgba(3, 6, 18, 0.36)',
    7: 'rgba(2, 4, 10, 0.42)'
  };

  function drawScotsPine(ctx, tx, base, scale = 1, lean = 1) {
    ctx.fillStyle = '#060b14';
    ctx.beginPath();
    ctx.moveTo(tx - 9 * scale, base);
    ctx.lineTo(tx - 5 * scale + lean * 5, base - 70 * scale);
    ctx.lineTo(tx - 2 * scale + lean * 10, base - 150 * scale);
    ctx.lineTo(tx + 3 * scale + lean * 10, base - 150 * scale);
    ctx.lineTo(tx + 6 * scale + lean * 5, base - 70 * scale);
    ctx.lineTo(tx + 9 * scale, base);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#111c2e';
    ctx.fillRect(tx - 4 * scale + lean * 4, base - 130 * scale, Math.max(2, 3 * scale), 120 * scale);

    ctx.strokeStyle = '#060b14';
    ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(3, 5 * scale);
    ctx.beginPath();
    ctx.moveTo(tx + lean * 5, base - 96 * scale);
    ctx.lineTo(tx - 32 * scale, base - 110 * scale);
    ctx.lineTo(tx - 46 * scale, base - 102 * scale);
    ctx.moveTo(tx + lean * 6, base - 116 * scale);
    ctx.lineTo(tx + 32 * scale, base - 130 * scale);
    ctx.lineTo(tx + 48 * scale, base - 122 * scale);
    ctx.stroke();

    const pads = [
      { dx: -28, dy: -116, rx: 32, ry: 12 },
      { dx: 30, dy: -130, rx: 32, ry: 13 },
      { dx: lean * 8, dy: -156, rx: 40, ry: 15 },
      { dx: -10, dy: -168, rx: 24, ry: 10 }
    ];
    pads.forEach((p) => {
      ctx.fillStyle = '#070d18';
      ctx.beginPath();
      ctx.ellipse(tx + p.dx * scale, base + p.dy * scale, p.rx * scale, p.ry * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f1b2d';
      ctx.beginPath();
      ctx.ellipse(tx + p.dx * scale - 2, base + p.dy * scale - 2, p.rx * scale * 0.7, p.ry * scale * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawGnarledWeepingWillow(ctx, tx, base) {
    ctx.fillStyle = '#060a12';
    ctx.beginPath();
    ctx.moveTo(tx - 11, base);
    ctx.lineTo(tx - 5, base - 72);
    ctx.lineTo(tx - 2, base - 118);
    ctx.lineTo(tx + 4, base - 118);
    ctx.lineTo(tx + 7, base - 72);
    ctx.lineTo(tx + 11, base);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#09111f';
    ctx.lineWidth = 3;
    [
      [-4, -100, -34, -124, -50, -72],
      [3, -106, 32, -128, 48, -74],
      [0, -114, -14, -144, -24, -96],
      [2, -114, 16, -146, 26, -92]
    ].forEach(([sx, sy, cx, cy, ex, ey]) => {
      ctx.beginPath();
      ctx.moveTo(tx + sx, base + sy);
      ctx.quadraticCurveTo(tx + cx, base + cy, tx + ex, base + ey);
      ctx.stroke();
    });
    ctx.fillStyle = '#0c1626';
    for (let fx = tx - 46; fx <= tx + 46; fx += 8) {
      const fh = 22 + (Math.abs(fx * 7) % 18);
      ctx.fillRect(fx, base - 108, 2, fh);
    }
  }

  /** Gnarled Fear-of-the-Dark bare horror-oak silhouette for Stage 1 Part A, B & C. */
  function drawDeadCemeteryTree(ctx, tx, base, scale = 1, mirror = 1) {
    ctx.save();
    ctx.translate(tx, base);
    ctx.scale(mirror * scale, scale);

    drawGnarledTrunk(ctx, 25, -112, -5, '#060d18', '#1b354b');

    // Heavy crooked main boughs with jagged clawing sub-twigs
    drawCrookedBranch(ctx, -4, -74, -30, -96, -54, -124, 5.0, '#060d18', '#193146');
    drawCrookedBranch(ctx, 4, -84, 30, -108, 56, -132, 4.8, '#060d18');
    drawCrookedBranch(ctx, -3, -104, -18, -138, -32, -168, 3.6, '#060d18', '#193146');
    drawCrookedBranch(ctx, 2, -106, 18, -142, 34, -168, 3.4, '#060d18');
    drawCrookedBranch(ctx, -26, -94, -44, -88, -62, -106, 2.5, '#060d18');
    drawCrookedBranch(ctx, 26, -102, 46, -94, 62, -112, 2.4, '#060d18');
    drawCrookedBranch(ctx, -1, -112, -4, -148, 4, -176, 2.6, '#060d18');
    ctx.restore();
  }

  function drawStoneObelisk(ctx, ox, base, h = 92, colBody = '#101f30', colShade = '#08111c', colRim = '#2b4a69') {
    const bw = 26;
    ctx.fillStyle = colShade;
    ctx.fillRect(ox - bw / 2 - 4, base - 12, bw + 8, 12);
    ctx.fillStyle = colBody;
    ctx.fillRect(ox - bw / 2, base - 24, bw, 12);
    ctx.fillStyle = colRim;
    ctx.fillRect(ox - bw / 2 - 4, base - 12, bw + 8, 2);
    ctx.fillRect(ox - bw / 2, base - 24, bw, 2);
    // Tapered shaft
    ctx.fillStyle = colBody;
    ctx.beginPath();
    ctx.moveTo(ox - 10, base - 24);
    ctx.lineTo(ox - 6, base - h + 16);
    ctx.lineTo(ox, base - h);
    ctx.lineTo(ox + 6, base - h + 16);
    ctx.lineTo(ox + 10, base - 24);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = colShade;
    ctx.fillRect(ox + 1, base - h + 18, 6, h - 42);
    ctx.fillStyle = colRim;
    ctx.fillRect(ox - 8, base - h + 20, 2, h - 46);
  }

  function drawCelticMonument(ctx, cx, base, h = 88, colBody = '#112233', colRim = '#2d4d6e') {
    ctx.fillStyle = '#08111c';
    ctx.fillRect(cx - 18, base - 14, 36, 14);
    ctx.fillStyle = colBody;
    ctx.fillRect(cx - 14, base - 22, 28, 8);
    ctx.fillRect(cx - 6, base - h, 12, h - 22);
    ctx.fillRect(cx - 24, base - h + 16, 48, 10);
    ctx.strokeStyle = colRim;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, base - h + 21, 15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = colRim;
    ctx.fillRect(cx - 24, base - h + 16, 48, 2);
    ctx.fillRect(cx - 6, base - h, 12, 2);
    drawMossTufts(ctx, cx - 22, base - h + 16, 44, cx);
  }

  function drawWeepingAngelStatue(ctx, ax, base) {
    // Stepped stone pedestal
    drawSmoothStonePlane(ctx, ax - 24, base - 14, 48, 14, '#0c1826', '#070e17', '#24415c', ax);
    drawSmoothStonePlane(ctx, ax - 18, base - 46, 36, 32, '#112133', '#09121e', '#2d4f6e', ax + 3);
    ctx.fillStyle = '#2d4f6e';
    ctx.fillRect(ax - 20, base - 48, 40, 3);

    // Folded stone wings behind figure
    ctx.fillStyle = '#182b3f';
    ctx.beginPath();
    ctx.moveTo(ax - 4, base - 76);
    ctx.lineTo(ax - 24, base - 102);
    ctx.lineTo(ax - 22, base - 64);
    ctx.lineTo(ax - 6, base - 52);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(ax + 4, base - 76);
    ctx.lineTo(ax + 24, base - 102);
    ctx.lineTo(ax + 22, base - 64);
    ctx.lineTo(ax + 6, base - 52);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#386285';
    ctx.fillRect(ax - 23, base - 100, 3, 24);
    ctx.fillRect(ax + 20, base - 100, 3, 24);

    // Draped robe & bowed head (moonlit silver-slate rim)
    ctx.fillStyle = '#1e354d';
    ctx.beginPath();
    ctx.moveTo(ax - 12, base - 48);
    ctx.lineTo(ax - 8, base - 84);
    ctx.lineTo(ax + 8, base - 84);
    ctx.lineTo(ax + 13, base - 48);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#33587a';
    ctx.fillRect(ax - 7, base - 82, 4, 32);
    // Bowed head & folded praying hands
    ctx.fillStyle = '#25425e';
    ctx.beginPath();
    ctx.arc(ax - 1, base - 92, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#47789e';
    ctx.beginPath();
    ctx.arc(ax - 3, base - 94, 4, 0, Math.PI * 2);
    ctx.fill();
    drawMossTufts(ctx, ax - 18, base - 48, 36, ax + 11);
  }

  function drawFamilyBoxTomb(ctx, tx, base, w = 68, h = 34) {
    drawSmoothStonePlane(ctx, tx - 4, base - 8, w + 8, 8, '#0b1624', '#060c14', '#213c57', tx);
    drawSmoothStonePlane(ctx, tx, base - h, w, h - 8, '#122236', '#091320', '#2b4c6b', tx + 5);
    // Carved side stone panels
    ctx.fillStyle = '#0b1624';
    ctx.fillRect(tx + 8, base - h + 6, (w - 22) / 2, h - 18);
    ctx.fillRect(tx + w / 2 + 3, base - h + 6, (w - 22) / 2, h - 18);
    // Heavy bevelled sarcophagus lid
    ctx.fillStyle = '#193047';
    ctx.beginPath();
    ctx.moveTo(tx - 4, base - h);
    ctx.lineTo(tx + 8, base - h - 10);
    ctx.lineTo(tx + w - 8, base - h - 10);
    ctx.lineTo(tx + w + 4, base - h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#365e82';
    ctx.fillRect(tx + 8, base - h - 10, w - 16, 2);
    drawMossTufts(ctx, tx, base - h - 10, w, tx + 9);
  }

  function buildStage1Act2Near() {
    const { c, ctx: ng } = makeCanvas(LAYER_W, LAYER_H);
    const base = GROUND_Y;

    // 1. Tall tapered stone obelisk on left
    drawStoneObelisk(ng, 84, base, 98);

    // 2. Wrought-iron family plot railings with stone piers (center-left & right)
    [136, 476].forEach((fx) => {
      const fw = 128;
      ng.fillStyle = '#09121e';
      ng.fillRect(fx, base - 12, fw, 12);
      ng.fillStyle = '#1b3148';
      ng.fillRect(fx, base - 12, fw, 2);
      ng.fillStyle = '#0d1a29';
      ng.fillRect(fx - 4, base - 56, 12, 56);
      ng.fillRect(fx + fw - 8, base - 56, 12, 56);
      ng.fillStyle = '#233f5c';
      ng.fillRect(fx - 6, base - 59, 16, 4);
      ng.fillRect(fx + fw - 10, base - 59, 16, 4);
      ng.fillStyle = '#050a12';
      ng.fillRect(fx + 8, base - 42, fw - 16, 3);
      for (let px = fx + 16; px < fx + fw - 12; px += 11) {
        if (px % 44 === 0) continue;
        ng.fillRect(px, base - 52, 3, 40);
        ng.fillRect(px - 1, base - 55, 5, 3);
      }
    });

    // 3. Centerpiece Weeping Angel Statue on stepped plinth (Design 1 Part B)
    drawWeepingAngelStatue(ng, 232, base);

    // 4. Heavy Raised Family Box-Tomb & Tilted Slab (center)
    drawFamilyBoxTomb(ng, 344, base, 74, 36);

    // 5. Ornate Celtic Wheel-Cross Monument (center-right)
    drawCelticMonument(ng, 636, base, 90);

    // 6. Second Family Vault Sarcophagus & Tilted Urn Plinth (far right)
    drawFamilyBoxTomb(ng, 696, base, 64, 32);

    // Chilly Teal-Emerald Graveyard Mist Veil pooling at monument bases
    const fog = ng.createLinearGradient(0, base - 56, 0, base);
    fog.addColorStop(0, 'rgba(6, 26, 30, 0)');
    fog.addColorStop(1, 'rgba(8, 36, 40, 0.58)');
    ng.fillStyle = fog;
    ng.fillRect(0, base - 56, LAYER_W, 56);
    return c;
  }

  /** World-anchored Grand Mausoleum & Wrought-Iron Boss Courtyard for Design 1 Part C. */
  function buildStage1BossMausoleum() {
    const mw = 920;
    const { c, ctx: mc } = makeCanvas(mw, LAYER_H);
    const base = GROUND_Y;

    // 1. Approach wing fence & stone entrance pier (localX = 12..90)
    mc.fillStyle = '#09121e';
    mc.fillRect(12, base - 16, 78, 16);
    mc.fillStyle = '#1b3148';
    mc.fillRect(12, base - 16, 78, 2);
    mc.fillStyle = '#050a12';
    mc.fillRect(14, base - 50, 74, 3);
    for (let px = 18; px < 86; px += 11) {
      mc.fillRect(px, base - 62, 3, 46);
      mc.fillRect(px - 1, base - 65, 5, 3);
    }
    drawSmoothStonePlane(mc, 74, base - 82, 20, 82, '#102033', '#070f1a', '#2b4c6b', 41);
    mc.fillStyle = '#2b4c6b';
    mc.fillRect(70, base - 86, 28, 4);

    // 2. Mixed watcher trees behind boss courtyard fence (ties into distant forest)
    drawTreeCypressPine(mc, 42, base - 12, 1.15, true);
    drawDeadCemeteryTree(mc, 710, base - 12, 1.06, -1);
    drawSmoothYew(mc, 836, base - 14, 1.08, true);

    // 3. Spiked wrought-iron boss courtyard fence (localX = 326..910)
    mc.fillStyle = '#0a1421';
    mc.fillRect(326, base - 18, 584, 18);
    mc.fillStyle = '#1f3952';
    mc.fillRect(326, base - 18, 584, 2);
    mc.fillStyle = '#050a12';
    mc.fillRect(326, base - 56, 584, 3);
    mc.fillRect(326, base - 34, 584, 2);
    for (let px = 336; px < 906; px += 12) {
      mc.fillRect(px, base - 72, 3, 54);
      mc.fillRect(px - 1, base - 76, 5, 4);
    }
    [454, 594, 734, 874].forEach((pierX) => {
      drawSmoothStonePlane(mc, pierX, base - 84, 20, 84, '#112236', '#08101c', '#2c4f6e', pierX);
      mc.fillStyle = '#2c4f6e';
      mc.fillRect(pierX - 3, base - 88, 26, 4);
      mc.fillStyle = '#1b354d';
      mc.fillRect(pierX + 6, base - 96, 8, 8);
    });

    // 4. Grand Family Mausoleum Facade (localX = 90..330, center = 210)
    const mx = 90;
    const mWidth = 240;
    const cx = mx + mWidth / 2;

    // Stepped stone threshold plinth
    drawSmoothStonePlane(mc, mx - 8, base - 10, mWidth + 16, 10, '#0d1a29', '#060c14', '#264461', 1);
    drawSmoothStonePlane(mc, mx, base - 20, mWidth, 10, '#112133', '#08101c', '#2e5173', 2);

    // Main stone mausoleum cella
    drawSmoothStonePlane(mc, mx + 12, base - 134, mWidth - 24, 114, '#112236', '#08101c', '#2b4b6b', 7);

    // 4 Fluted classical-gothic pilasters
    [mx + 18, mx + 52, mx + mWidth - 68, mx + mWidth - 34].forEach((px) => {
      drawSmoothStonePlane(mc, px, base - 132, 16, 112, '#162b42', '#0b1624', '#386085', px);
      mc.fillStyle = '#2d5070';
      mc.fillRect(px - 2, base - 134, 20, 4);
      mc.fillRect(px - 2, base - 24, 20, 4);
    });

    // Entablature & carved cornice
    drawSmoothStonePlane(mc, mx + 4, base - 150, mWidth - 8, 16, '#152940', '#09121e', '#3a658c', 9);
    mc.fillStyle = '#3d6b94';
    mc.fillRect(mx, base - 152, mWidth, 3);

    // Triangular pediment & stone cross finial
    mc.fillStyle = '#14263b';
    mc.beginPath();
    mc.moveTo(mx - 6, base - 152);
    mc.lineTo(cx, base - 196);
    mc.lineTo(mx + mWidth + 6, base - 152);
    mc.closePath();
    mc.fill();
    mc.strokeStyle = '#386287';
    mc.lineWidth = 3;
    mc.beginPath();
    mc.moveTo(mx - 4, base - 152);
    mc.lineTo(cx, base - 196);
    mc.lineTo(mx + mWidth + 4, base - 152);
    mc.stroke();
    // Recessed tympanum panel
    mc.fillStyle = '#0c1826';
    mc.beginPath();
    mc.moveTo(mx + 26, base - 156);
    mc.lineTo(cx, base - 184);
    mc.lineTo(mx + mWidth - 26, base - 156);
    mc.closePath();
    mc.fill();
    // Peak cross finial
    mc.fillStyle = '#2f5273';
    mc.fillRect(cx - 3, base - 222, 6, 26);
    mc.fillRect(cx - 10, base - 214, 20, 5);
    mc.fillStyle = '#4f82ad';
    mc.fillRect(cx - 3, base - 222, 6, 2);

    // Arched Mausoleum Vault Doorway & Wrought-Iron Gate
    const gx = cx - 34;
    const gw = 68;
    mc.fillStyle = '#03080c';
    mc.fillRect(gx, base - 92, gw, 72);
    mc.beginPath();
    mc.arc(cx, base - 92, gw / 2, Math.PI, 0);
    mc.fill();
    // Stone archivolts framing doorway
    mc.strokeStyle = '#2d4f6e';
    mc.lineWidth = 4;
    mc.beginPath();
    mc.arc(cx, base - 92, gw / 2 + 2, Math.PI, 0);
    mc.stroke();
    mc.fillStyle = '#25435e';
    mc.fillRect(gx - 4, base - 92, 4, 72);
    mc.fillRect(gx + gw, base - 92, 4, 72);
    // Faint emerald crypt glow inside the iron gate
    const cryptGlow = mc.createLinearGradient(0, base - 100, 0, base - 20);
    cryptGlow.addColorStop(0, 'rgba(16, 185, 129, 0.04)');
    cryptGlow.addColorStop(1, 'rgba(20, 184, 166, 0.28)');
    mc.fillStyle = cryptGlow;
    mc.fillRect(gx + 2, base - 92, gw - 4, 72);
    // Vertical iron bars & lock bar
    mc.fillStyle = '#09121c';
    for (let bx = gx + 8; bx < gx + gw - 4; bx += 9) {
      mc.fillRect(bx, base - 120, 3, 100);
    }
    mc.fillRect(gx, base - 64, gw, 4);
    mc.fillRect(gx, base - 92, gw, 3);

    // Flanking Stone Brazier Pedestals (animated emerald flames drawn live in drawStage1Background)
    [mx + 24, mx + mWidth - 24].forEach((bx) => {
      drawSmoothStonePlane(mc, bx - 12, base - 44, 24, 24, '#15283d', '#09121e', '#345a7d', bx);
      mc.fillStyle = '#2f5375';
      mc.fillRect(bx - 14, base - 46, 28, 4);
      mc.fillStyle = '#09121e';
      mc.fillRect(bx - 10, base - 50, 20, 4);
    });

    drawMossTufts(mc, mx + 12, base - 134, mWidth - 24, 88);

    // Subtle ground-level teal mist along courtyard floor
    const yardFog = mc.createLinearGradient(0, base - 42, 0, base);
    yardFog.addColorStop(0, 'rgba(8, 36, 40, 0)');
    yardFog.addColorStop(1, 'rgba(12, 48, 50, 0.42)');
    mc.fillStyle = yardFog;
    mc.fillRect(0, base - 42, mw, 42);

    return c;
  }

  function buildAct2MidLayer(levelId) {
    const { c, ctx: mg } = makeCanvas(LAYER_W, LAYER_H);
    const base = GROUND_Y;
    if (levelId === 1) {
      // Stage I Part B (Design 1): Elevated Graveyard Ridge with Iron Railings, Obelisks & Dead Trees
      const ridgeY = (x) => {
        const th = (x / LAYER_W) * Math.PI * 2;
        return base - 48 - Math.sin(th) * 14 - Math.cos(th * 2) * 5;
      };
      mg.fillStyle = '#08121c';
      mg.beginPath();
      mg.moveTo(0, base);
      for (let x = 0; x <= LAYER_W; x += 8) {
        mg.lineTo(x, ridgeY(x));
      }
      mg.lineTo(LAYER_W, base);
      mg.closePath();
      mg.fill();

      // Stone retaining edge along ridge crest
      mg.strokeStyle = '#1b3347';
      mg.lineWidth = 3;
      mg.beginPath();
      for (let x = -8; x <= LAYER_W + 8; x += 8) {
        const y = ridgeY(x);
        if (x === -8) mg.moveTo(x, y);
        else mg.lineTo(x, y);
      }
      mg.stroke();

      // Same 4 tree types as Part A, thicker trunks & mixed larger sizes (1.02x–1.34x) forming a denser graveyard wood
      const drawPartBTrees = (ox) => {
        drawSmoothYew(mg, 66 + ox, Math.round(ridgeY(66)) + 10, 1.24, true);
        drawTreeCypressPine(mg, 156 + ox, Math.round(ridgeY(156)) + 8, 1.32, true);
        drawTreeWillow(mg, 276 + ox, Math.round(ridgeY(276)) + 10, 1.20, true);
        drawTreeCypressPine(mg, 386 + ox, Math.round(ridgeY(386)) + 8, 1.02, true);
        drawDeadCemeteryTree(mg, 534 + ox, Math.round(ridgeY(534)) + 8, 1.22, -1);
        drawTreeCypressPine(mg, 656 + ox, Math.round(ridgeY(656)) + 8, 1.34, true);
        drawSmoothYew(mg, 748 + ox, Math.round(ridgeY(748)) + 10, 1.12, true);
      };
      drawPartBTrees(0);
      drawPartBTrees(-LAYER_W);
      drawPartBTrees(LAYER_W);

      // Spiked wrought-iron perimeter fence running along the elevated cemetery slope
      mg.fillStyle = '#050b12';
      for (let fx = 0; fx < LAYER_W; fx += 10) {
        const fy = ridgeY(fx);
        mg.fillRect(fx, fy - 24, 2, 24);
        mg.fillRect(fx - 1, fy - 26, 4, 2);
      }
      mg.beginPath();
      for (let x = 0; x <= LAYER_W; x += 16) {
        const y = ridgeY(x) - 18;
        if (x === 0) mg.moveTo(x, y);
        else mg.lineTo(x, y);
      }
      mg.strokeStyle = '#050b12';
      mg.lineWidth = 2;
      mg.stroke();

      // Tall distant monuments perched on the cemetery ridge
      drawStoneObelisk(mg, 206, Math.round(ridgeY(206)) + 4, 78, '#0b1824', '#060e16', '#1e394f');
      drawCelticMonument(mg, 464, Math.round(ridgeY(464)) + 4, 68, '#0b1824', '#1e394f');
      drawStoneObelisk(mg, 616, Math.round(ridgeY(616)) + 4, 64, '#0b1824', '#060e16', '#1e394f');

      const veil = mg.createLinearGradient(0, base - 138, 0, base);
      veil.addColorStop(0, 'rgba(6, 22, 28, 0)');
      veil.addColorStop(1, 'rgba(8, 30, 36, 0.62)');
      mg.fillStyle = veil;
      mg.fillRect(0, base - 138, LAYER_W, 138);
    } else if (levelId === 2) {
      // Stage II Act 2: Gutted Burned-Out Cottages & Broken Plague Carts (hamlet scale, darker soot)
      for (let x = 22; x < LAYER_W; x += 200) {
        // Charred cottage masonry shell & exposed blackened roof rafters
        mg.fillStyle = '#1a0b09';
        mg.fillRect(x, base - 94, 98, 94);
        mg.fillStyle = '#29120f';
        mg.fillRect(x + 4, base - 90, 90, 4);
        // Broken jagged chimney & exposed rafter beams
        mg.fillStyle = '#140807';
        mg.fillRect(x + 12, base - 134, 18, 40);
        mg.fillRect(x + 28, base - 120, 5, 26);
        mg.fillRect(x + 52, base - 126, 5, 32);
        mg.fillRect(x + 76, base - 116, 5, 22);
        // Dark hollow doorway & dim ember bed
        mg.fillStyle = '#090303';
        mg.fillRect(x + 36, base - 44, 24, 44);
        mg.fillStyle = '#9a3412';
        mg.fillRect(x + 42, base - 10, 12, 6);
        mg.fillStyle = '#ea580c';
        mg.fillRect(x + 45, base - 8, 6, 3);
        // Broken plague-cart & barrel silhouette between cottages
        mg.fillStyle = '#240f0b';
        mg.fillRect(x + 118, base - 26, 46, 12);
        mg.fillRect(x + 126, base - 18, 12, 18);
        mg.fillRect(x + 148, base - 16, 10, 16);
      }
    } else if (levelId === 3) {
      // Stage III Act 2: Deeper Gnarled Deadwood Pines, Briars & Low Mossy Cairn Stones
      for (let x = 0; x < LAYER_W; x += 160) {
        // Dark twisted deadwood trunk & jagged branches
        mg.fillStyle = '#05120d';
        mg.fillRect(x + 18, base - 182, 20, 182);
        mg.fillRect(x + 2, base - 140, 34, 8);
        mg.fillRect(x + 28, base - 156, 38, 7);
        mg.fillRect(x + 6, base - 108, 28, 6);
        // Low briar thicket & weathered mossy standing stone
        mg.fillStyle = '#081c15';
        mg.fillRect(x + 58, base - 34, 88, 34);
        drawSmoothStonePlane(mg, x + 86, base - 88, 32, 88, '#0c241b', '#05120d', '#1c4a39', x + 13);
        mg.fillStyle = '#1e523f';
        mg.fillRect(x + 100, base - 72, 4, 24);
        mg.fillRect(x + 94, base - 64, 16, 4);
      }
    } else if (levelId === 4) {
      // Stage IV Act 2: Storm-Wrecked Outer Viaduct Spans & Snapped Ship-Masts
      mg.fillStyle = '#0d182b';
      mg.fillRect(0, 208, LAYER_W, 20);
      for (let bx = 0; bx < LAYER_W; bx += 36) {
        if ((bx / 36) % 3 !== 1) {
          mg.fillStyle = '#162742';
          mg.fillRect(bx, 198, 16, 10);
        }
      }
      for (let x = 0; x < LAYER_W; x += 160) {
        mg.fillStyle = '#0d182b';
        mg.fillRect(x, 228, 32, base - 228);
        mg.fillStyle = '#162742';
        mg.fillRect(x + 4, 232, 24, base - 236);
        // Snapped sunken ship-mast & rigging silhouette behind viaduct arches
        mg.fillStyle = '#08101f';
        mg.fillRect(x + 88, 138, 6, base - 138);
        mg.fillRect(x + 62, 168, 56, 4);
        mg.fillRect(x + 70, 198, 42, 3);
      }
    } else if (levelId === 5) {
      // Stage V Act 2: Darker Smoke-Blackened Old Town Closes & Boarded Wynd Archways
      for (let x = 0; x < LAYER_W; x += 160) {
        mg.fillStyle = '#1b0b10';
        mg.fillRect(x + 8, base - 156, 128, 156);
        mg.fillStyle = '#12060a';
        mg.beginPath();
        mg.moveTo(x + 4, base - 156);
        mg.lineTo(x + 72, base - 204);
        mg.lineTo(x + 140, base - 156);
        mg.closePath();
        mg.fill();
        // Tall crooked chimney
        mg.fillStyle = '#14080b';
        mg.fillRect(x + 22, base - 224, 14, 42);
        // Boarded dark windows (only faint dim ember crack)
        mg.fillStyle = '#090305';
        mg.fillRect(x + 32, base - 122, 18, 22);
        mg.fillRect(x + 88, base - 122, 18, 22);
        mg.fillStyle = '#7c2d12';
        mg.fillRect(x + 34, base - 114, 14, 3);
        // Dark pend archway
        mg.fillStyle = '#060204';
        mg.fillRect(x + 56, base - 48, 30, 48);
      }
    } else if (levelId === 6) {
      // Stage VI Act 2: Shadowed Inner Bell-Cloister & Wrought-Iron Sanctuary Gates
      for (let x = 0; x < LAYER_W; x += 160) {
        mg.fillStyle = '#0d162b';
        mg.fillRect(x, 78, 32, base - 78);
        mg.fillStyle = '#152342';
        mg.fillRect(x + 4, 82, 24, base - 86);
        mg.strokeStyle = '#121f3b';
        mg.lineWidth = 10;
        mg.beginPath();
        mg.arc(x + 80, 128, 66, Math.PI, 0);
        mg.stroke();
        // Hanging dark bronze sanctuary bell inside arch
        mg.fillStyle = '#09101f';
        mg.fillRect(x + 78, 64, 4, 26);
        mg.fillStyle = '#47361d';
        mg.fillRect(x + 70, 90, 20, 18);
        mg.fillStyle = '#785a2c';
        mg.fillRect(x + 68, 108, 24, 4);
        // Tall spiked iron sanctuary gate bars
        mg.fillStyle = '#050914';
        for (let bx = x + 36; bx < x + 150; bx += 14) {
          mg.fillRect(bx, base - 94, 3, 94);
          mg.fillRect(bx - 1, base - 98, 5, 4);
        }
        mg.fillRect(x + 32, base - 58, 126, 4);
      }
    } else {
      // Stage VII Act 2: Deeper Claustrophobic Ossuary Vault & Bone-Ribbed Niches
      for (let x = 0; x < LAYER_W; x += 160) {
        mg.fillStyle = '#081410';
        mg.fillRect(x, 52, 36, base - 52);
        mg.fillStyle = '#0d211a';
        mg.fillRect(x + 4, 56, 28, base - 62);
        // Heavy jagged cavern rib arch
        mg.strokeStyle = '#0b1c16';
        mg.lineWidth = 12;
        mg.beginPath();
        mg.arc(x + 80, 114, 62, Math.PI, 0);
        mg.stroke();
        // Deep shadowed skull-niche & subtle dim emerald pinpricks
        mg.fillStyle = '#040a08';
        mg.fillRect(x + 52, 146, 56, 130);
        mg.fillStyle = '#64748b';
        for (let sy = 158; sy < 252; sy += 22) {
          mg.fillRect(x + 62, sy, 8, 8);
          mg.fillRect(x + 86, sy, 8, 8);
        }
        mg.fillStyle = 'rgba(0, 230, 118, 0.14)';
        mg.fillRect(x + 76, 282, 8, 16);
      }
    }
    return c;
  }

  function drawStage1CressetStand(ctx, px, py) {
    const x = Math.round(px);
    const y = Math.round(py);
    ctx.fillStyle = '#0c1524';
    ctx.fillRect(x - 1, y + 6, 3, GROUND_Y - (y + 6));
    ctx.fillStyle = '#1b2d47';
    ctx.fillRect(x - 4, GROUND_Y - 6, 9, 6);
    ctx.fillRect(x - 6, GROUND_Y - 2, 13, 2);
  }

  function drawStage1SoulPost(ctx, px, py) {
    const x = Math.round(px);
    const y = Math.round(py);
    ctx.fillStyle = '#071019';
    ctx.fillRect(x - 1, y + 6, 2, GROUND_Y - (y + 6));
    ctx.fillStyle = '#162b3d';
    ctx.fillRect(x - 3, GROUND_Y - 4, 7, 4);
  }

  function drawStage1BossMausoleum(ctx, w, camX, level, t, bossCanvas) {
    const bossOriginX = (level.bossArenaX || 7100) - 220;
    const sx = Math.round(bossOriginX - camX);
    if (sx + bossCanvas.width < -20 || sx > w + 20) return;

    ctx.drawImage(bossCanvas, sx, 0);

    // Subtle pulsing emerald crypt mist inside the arched mausoleum gate
    const gateCx = sx + 210;
    const gatePulse = 0.14 + 0.08 * Math.sin(t * 2.4);
    ctx.save();
    ctx.globalAlpha = gatePulse;
    ctx.fillStyle = '#2dd4bf';
    ctx.beginPath();
    ctx.ellipse(gateCx, GROUND_Y - 30, 28, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Two live animated emerald-flame stone braziers flanking the mausoleum gate
    drawWorldTorch(ctx, sx + 114, GROUND_Y - 50, t, 41, 'bonesconce', false);
    drawWorldTorch(ctx, sx + 306, GROUND_Y - 50, t, 73, 'bonesconce', false);
  }

  function drawStage1Background(ctx, w, h, camX, level, t, platformsOverride, pitsOverride) {
    const S1 = getStage1Layers();
    const zoneBlend = getZoneBlend(camX, w, level);
    ctx.save();
    ctx.imageSmoothingEnabled = false;

    blitTiledLayer(ctx, S1.sky, camX * 0.02);
    blitTiledLayer(ctx, S1.cloudsFar, camX * 0.022 + t * 2.4);
    blitTiledLayer(ctx, S1.cloudsNear, camX * 0.044 + t * 6.2);
    blitTiledLayer(ctx, S1.hills, camX * 0.05);

    // Distant woodland treeline rising behind Part B graveyard & Part C mausoleum
    if (zoneBlend > 0.01 && S1.backForest) {
      ctx.globalAlpha = zoneBlend;
      blitTiledLayer(ctx, S1.backForest, camX * 0.07);
      ctx.globalAlpha = 1;
    }

    // St. Cuthbert's Kirk stays solid across the transition and scrolls naturally off-screen left
    if (S1.kirk) {
      const kirkScreenX = Math.round(430 - camX * 0.06 - S1.kirk.width / 2);
      if (kirkScreenX + S1.kirk.width > -40 && kirkScreenX < w + 40) {
        ctx.globalAlpha = 1;
        ctx.drawImage(S1.kirk, kirkScreenX, 0);

        // Pulsing warm-amber + cyan stained-glass rose-window shimmer
        const roseX = kirkScreenX + S1.kirk.width / 2;
        ctx.globalAlpha = 0.14 + 0.1 * Math.sin(t * 2.5);
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(roseX, GROUND_Y - 86, 26, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Horizon atmosphere shift: Part A cool slate fog -> Part B/C cold teal-emerald nocturnal glaze
    if (zoneBlend < 0.99) {
      ctx.globalAlpha = (1 - zoneBlend) * 0.28;
      ctx.fillStyle = '#1e4254';
      ctx.fillRect(0, GROUND_Y - 120, w, 120);
    }
    if (zoneBlend > 0.01) {
      ctx.globalAlpha = zoneBlend;
      ctx.fillStyle = ACT2_SKY_GLAZE[1];
      ctx.fillRect(0, 0, w, GROUND_Y);
      ctx.globalAlpha = zoneBlend * 0.28;
      ctx.fillStyle = '#0f4c49';
      ctx.fillRect(0, GROUND_Y - 110, w, 110);
    }
    ctx.globalAlpha = 1;

    if (zoneBlend < 0.99) {
      ctx.globalAlpha = 1 - zoneBlend;
      blitTiledLayer(ctx, S1.abbey, camX * 0.11);
    }
    if (zoneBlend > 0.01 && S1.act2Mid) {
      ctx.globalAlpha = zoneBlend;
      blitTiledLayer(ctx, S1.act2Mid, camX * 0.11);
    }
    if (zoneBlend < 0.99) {
      ctx.globalAlpha = 1 - zoneBlend;
      blitTiledLayer(ctx, S1.cemetery, camX * 0.21);
      // Warm freestanding cresset torches along Part A churchyard path (Design 3 Part A)
      drawTiledTorchAnchors(
        ctx,
        w,
        camX,
        0.21,
        [
          { x: 148, y: GROUND_Y - 56, seed: 11 },
          { x: 256, y: GROUND_Y - 58, seed: 23 },
          { x: 560, y: GROUND_Y - 56, seed: 37 },
          { x: 702, y: GROUND_Y - 58, seed: 53 }
        ],
        t,
        'cresset',
        1,
        drawStage1CressetStand
      );
    }
    if (zoneBlend > 0.01 && S1.act2Near) {
      ctx.globalAlpha = zoneBlend;
      blitTiledLayer(ctx, S1.act2Near, camX * 0.21);
      // Sparse eerie emerald grave-posts in Part B Grand Graveyard
      drawTiledTorchAnchors(
        ctx,
        w,
        camX,
        0.21,
        [
          { x: 162, y: GROUND_Y - 62, seed: 61 },
          { x: 454, y: GROUND_Y - 60, seed: 79 },
          { x: 598, y: GROUND_Y - 62, seed: 89 },
          { x: 768, y: GROUND_Y - 60, seed: 97 }
        ],
        t,
        'bonesconce',
        1,
        drawStage1SoulPost
      );
    }
    ctx.globalAlpha = 1;

    // Midground gravestone parallax layer (0.58x: small parish graves in Part A, grander monuments in Part B)
    drawStage1Gravestones(ctx, w, camX, level);

    // Part C: World-anchored Grand Mausoleum & Boss Courtyard (1.0x behind floor flagstones)
    if (S1.bossMausoleum) {
      drawStage1BossMausoleum(ctx, w, camX, level, t, S1.bossMausoleum);
    }

    // Ground Floor (locked 1.0x to match pits, platforms, and player footing)
    blitTiledLayer(ctx, S1.ground, camX, GROUND_Y);

    // Pits & Chasm Bridges
    const pits = pitsOverride || level.pits || [];
    drawStagePits(ctx, w, h, camX, pits, 1, level.bridges || []);
    drawStageBridges(ctx, w, h, camX, level, t);

    // Elevated Platforms
    const platforms = platformsOverride || level.platforms || [];
    for (const plat of platforms) {
      const sx = Math.round(plat.x - camX);
      if (sx + plat.w < -20 || sx > w + 20) continue;
      if (!S1.platCache.has(plat.w)) {
        S1.platCache.set(plat.w, buildPlatformTile(plat.w, 1));
      }
      ctx.drawImage(S1.platCache.get(plat.w), sx, Math.round(plat.y));
    }

    drawStageFlora(ctx, w, camX, level, platforms, pits);

    ctx.restore();
  }

  /** Render zone-aware midground graves (0.58x): small parish graves in Part A, larger monuments in Part B. */
  function drawStage1Gravestones(ctx, w, camX, level) {
    const pxCam = camX * 0.58;
    const SPACING = 135;
    const idxStart = Math.floor((pxCam - 60) / SPACING);
    const idxEnd = Math.ceil((pxCam + w + 60) / SPACING);
    const checkpointX = (level && level.checkpointX) || 3680;
    const bossCutX = ((level && level.bossArenaX) || 7100) - 240;

    const stampStone = (gx, seed) => {
      const sx = Math.round(gx - pxCam);
      if (sx < -52 || sx > w + 52) return;

      const worldApprox = gx / 0.58;
      if (worldApprox >= bossCutX) return; // Leave Boss Mausoleum courtyard clean
      const inPartB = worldApprox >= checkpointX;

      const kind = seed % 4;
      const sc = inPartB
        ? 1.14 + ((seed * 7) % 28) / 100  // Part B: 1.14x–1.41x grander monuments
        : 0.86 + ((seed * 7) % 24) / 100; // Part A: 0.86x–1.09x modest parish graves
      const sink = (seed * 11) % 6;
      const lean = ((((seed * 17) % 21) - 10) * (inPartB ? 0.75 : 1.15) * Math.PI) / 180;

      ctx.save();
      ctx.translate(sx, GROUND_Y + 5);
      ctx.rotate(lean);
      ctx.scale(sc, sc);
      ctx.translate(0, sink);

      if (!inPartB) {
        if (kind === 0) {
          // Part A Type 1: Small Rounded Parish Headstone
          ctx.fillStyle = '#09111f';
          ctx.fillRect(-7, -3, 14, 7);
          ctx.fillRect(-5, -17, 10, 14);
          ctx.fillRect(-3, -19, 6, 2);
          ctx.fillStyle = '#17253d';
          ctx.fillRect(-6, -2, 12, 6);
          ctx.fillRect(-4, -16, 8, 14);
          ctx.fillStyle = '#2b4266';
          ctx.fillRect(-4, -16, 2, 12);
        } else if (kind === 1) {
          // Part A Type 2: Modest Timber Churchyard Cross
          ctx.fillStyle = '#140c08';
          ctx.fillRect(-2, -23, 4, 23);
          ctx.fillRect(-7, -18, 14, 3);
          ctx.fillStyle = '#2e1b12';
          ctx.fillRect(-1, -22, 3, 22);
          ctx.fillRect(-6, -17, 12, 2);
        } else if (kind === 2) {
          // Part A Type 3: Low Mossy Slate Marker
          ctx.fillStyle = '#09111f';
          ctx.fillRect(-6, -13, 12, 16);
          ctx.fillStyle = '#152236';
          ctx.fillRect(-5, -12, 10, 15);
          ctx.fillStyle = '#047857';
          ctx.fillRect(-2, -13, 5, 2);
        } else {
          // Part A Type 4: Small Gabled Stone Marker
          ctx.fillStyle = '#09111f';
          ctx.fillRect(-6, -16, 12, 19);
          ctx.fillRect(-4, -19, 8, 3);
          ctx.fillStyle = '#16243b';
          ctx.fillRect(-5, -15, 10, 18);
          ctx.fillRect(-3, -18, 6, 3);
          ctx.fillStyle = '#294063';
          ctx.fillRect(-5, -15, 2, 13);
        }
      } else if (kind === 0) {
        // Part B Type 1: Tall Stepped Granite Obelisk
        ctx.fillStyle = '#071019';
        ctx.fillRect(-9, -6, 18, 10);
        ctx.fillRect(-6, -12, 12, 6);
        ctx.fillStyle = '#112233';
        ctx.fillRect(-5, -34, 10, 22);
        ctx.fillRect(-3, -40, 6, 6);
        ctx.fillRect(-1, -43, 2, 3);
        ctx.fillStyle = '#2b4d6e';
        ctx.fillRect(-5, -34, 2, 22);
      } else if (kind === 1) {
        // Part B Type 2: Ornate Celtic Ring-Cross Monument
        ctx.fillStyle = '#071019';
        ctx.fillRect(-9, -5, 18, 9);
        ctx.fillRect(-3, -33, 6, 28);
        ctx.fillRect(-9, -26, 18, 5);
        ctx.fillStyle = '#15293d';
        ctx.fillRect(-8, -4, 16, 8);
        ctx.fillRect(-2, -32, 4, 28);
        ctx.fillRect(-8, -25, 16, 3);
        ctx.strokeStyle = '#2f5273';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -24, 6, 0, Math.PI * 2);
        ctx.stroke();
      } else if (kind === 2) {
        // Part B Type 3: Raised Stone Family Box-Tomb
        ctx.fillStyle = '#071019';
        ctx.fillRect(-15, -14, 30, 18);
        ctx.fillStyle = '#132436';
        ctx.fillRect(-14, -13, 28, 17);
        ctx.fillStyle = '#2a4a69';
        ctx.fillRect(-16, -16, 32, 3);
        ctx.fillStyle = '#0a1521';
        ctx.fillRect(-10, -10, 8, 6);
        ctx.fillRect(2, -10, 8, 6);
      } else {
        // Part B Type 4: Hooded Statue / Urn Pedestal Memorial
        ctx.fillStyle = '#071019';
        ctx.fillRect(-9, -16, 18, 20);
        ctx.fillStyle = '#15283b';
        ctx.fillRect(-8, -15, 16, 19);
        ctx.fillRect(-5, -28, 10, 13);
        ctx.fillRect(-3, -34, 6, 6);
        ctx.fillStyle = '#31577a';
        ctx.fillRect(-5, -28, 3, 12);
        ctx.fillRect(-3, -34, 3, 3);
      }
      ctx.restore();
    };

    for (let idx = Math.max(0, idxStart); idx <= idxEnd; idx++) {
      const wx = idx * SPACING;
      const h = ((idx * 2654435761) >>> 0) % 1000;
      if (h % 100 < 12) continue;
      const gx = wx + ((h % 49) - 24);
      stampStone(gx, h);
      if ((h % 7) === 0) {
        stampStone(gx + 34 + (h % 14), h + 31);
      }
    }
  }

  const MIST_GRAD_CACHE = new WeakMap();

  function drawStage1Foreground(ctx, w, h, camX, level, t) {
    ctx.save();
    const zb = getZoneBlend(camX, w, level);
    // Smooth translucent layered mist ribbons drifting across the floor (slate-blue -> teal-emerald)
    const drift = camX * 0.59 - t * 22;
    let mistGrad = MIST_GRAD_CACHE.get(ctx);
    if (!mistGrad) {
      mistGrad = ctx.createLinearGradient(0, GROUND_Y - 34, 0, GROUND_Y + 6);
      mistGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
      mistGrad.addColorStop(0.65, 'rgba(56, 189, 248, 0.11)');
      mistGrad.addColorStop(1, 'rgba(34, 211, 238, 0.18)');
      MIST_GRAD_CACHE.set(ctx, mistGrad);
    }
    ctx.globalAlpha = 1 - zb * 0.45;
    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, GROUND_Y - 34, w, 40);

    if (zb > 0.05) {
      ctx.globalAlpha = zb * 0.24;
      ctx.fillStyle = '#14b8a6';
      ctx.fillRect(0, GROUND_Y - 22, w, 26);
    }
    ctx.globalAlpha = 1;

    for (let i = 0; i < 5; i++) {
      const mx = mod(i * 220 - drift, w + 240) - 120;
      ctx.fillStyle = zb > 0.5 ? 'rgba(45, 212, 191, 0.09)' : 'rgba(103, 232, 249, 0.08)';
      ctx.beginPath();
      ctx.ellipse(mx, GROUND_Y - 6, 125, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Unsynchronized drifting bog firefly/spore motes (shifting subtly toward pale emerald in Part B/C)
    drawOrganicParticles(ctx, w, h, camX, t, {
      count: 14,
      seed: 109,
      parallax: 0.56,
      vxBase: -6,
      vxVar: 8,
      vyBase: -16,
      vyVar: 12,
      swayAmp: 18,
      swayFreq: 1.35,
      topY: 96,
      bottomY: GROUND_Y - 12,
      colors: zb > 0.5
        ? ['rgba(94, 234, 212, 0.55)', 'rgba(167, 243, 208, 0.42)']
        : ['rgba(125, 211, 252, 0.55)', 'rgba(186, 230, 253, 0.42)'],
      sizes: [[2, 2], [1, 1], [2, 1]],
      alpha: 0.72
    });
    if (zb > 0.25) {
      drawOrganicParticles(ctx, w, h, camX, t, {
        count: 10,
        seed: 199,
        parallax: 0.62,
        vxBase: -12,
        vxVar: 10,
        vyBase: -14,
        vyVar: 10,
        swayAmp: 18,
        swayFreq: 1.4,
        topY: 120,
        bottomY: GROUND_Y - 10,
        colors: ['rgba(15, 23, 42, 0.55)', 'rgba(17, 74, 70, 0.45)'],
        sizes: [[4, 2], [6, 3]],
        alpha: 0.55 * zb
      });
    }
    ctx.restore();
    drawBottomForegroundLayer(ctx, w, h, camX, level);
  }

  // ==========================================================================
  // STAGES II–VI HIGH-QUALITY PIXEL ART PARALLAX LAYERS
  // ==========================================================================
  const H = LAYER_H;
  const makeLayerCanvas = (w, h) => makeCanvas(w, h).c;
  const STAGE_LAYER_CACHE = new Map();

  /** Populate subterranean strip (y = 22..84 below GROUND_Y) with sparse, irregular stage relics. */
  function drawSubsurfaceGroundDecor(gg, levelId, w, h) {
    const palettes = {
      2: { voidCol: '#0f0706', archRim: '#2e1612', bone: '#45322b', boneShade: '#281c18', iron: '#38221b' },
      3: { voidCol: '#06100c', archRim: '#193529', bone: '#2b4539', boneShade: '#1a2b23', iron: '#243a2f' },
      4: { voidCol: '#070e1c', archRim: '#1c2b42', bone: '#2f4158', boneShade: '#192536', iron: '#28384d' },
      5: { voidCol: '#0c0408', archRim: '#29101b', bone: '#3d2430', boneShade: '#26141d', iron: '#351926' },
      6: { voidCol: '#040a07', archRim: '#112c21', bone: '#244738', boneShade: '#152b22', iron: '#1a3a2d' }
    };
    const p = palettes[levelId] || palettes[2];

    // Seeded non-uniform horizontal anchors across 1600px ("less is more")
    let seed = (levelId * 4813 + 719) >>> 0;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const spots = [];
    let cx = 90 + Math.round(rand() * 140);
    while (cx < w - 120) {
      spots.push({
        x: cx,
        variant: Math.floor(rand() * 3),
        yShift: Math.round((rand() - 0.5) * 8)
      });
      cx += 240 + Math.round(rand() * 210);
    }

    for (const sp of spots) {
      const nx = sp.x;
      const dy = sp.yShift;
      if (sp.variant === 0) {
        // Recessed arch / grate / ossuary alcove (less frequent: ~1 in 3 features)
        gg.fillStyle = p.voidCol;
        gg.fillRect(nx, 30, 44, 36);
        gg.fillStyle = p.archRim;
        gg.fillRect(nx - 2, 28, 48, 3);
        if (levelId === 2 || levelId === 4 || levelId === 5) {
          gg.fillStyle = p.iron;
          for (let gx = nx + 8; gx < nx + 38; gx += 10) gg.fillRect(gx, 32, 2, 32);
          gg.fillStyle = p.bone;
          gg.fillRect(nx + 15, 52, 8, 8);
          gg.fillStyle = p.voidCol;
          gg.fillRect(nx + 17, 55, 2, 2);
          gg.fillRect(nx + 20, 55, 2, 2);
        } else if (levelId === 3) {
          gg.fillStyle = p.bone;
          gg.fillRect(nx + 7, 45, 9, 9);
          gg.fillStyle = p.voidCol;
          gg.fillRect(nx + 9, 48, 2, 2);
          gg.fillRect(nx + 13, 48, 2, 2);
          gg.fillStyle = p.bone;
          gg.fillRect(nx + 20, 48, 15, 3);
          gg.fillRect(nx + 22, 53, 11, 2);
        } else {
          for (let sx = nx + 7; sx < nx + 36; sx += 13) {
            gg.fillStyle = p.bone;
            gg.fillRect(sx, 48, 9, 9);
            gg.fillStyle = p.voidCol;
            gg.fillRect(sx + 2, 51, 2, 2);
            gg.fillRect(sx + 5, 51, 2, 2);
          }
        }
      } else if (sp.variant === 1) {
        // Lone scattered buried bones / root / anchor chain without heavy arch box
        if (levelId === 3) {
          gg.fillStyle = p.archRim;
          gg.fillRect(nx, 24, 28, 3);
          gg.fillRect(nx + 8, 27, 6, 12);
          gg.fillRect(nx + 12, 37, 14, 2);
        } else if (levelId === 4) {
          gg.fillStyle = p.iron;
          gg.fillRect(nx, 36 + dy, 8, 4);
          gg.fillRect(nx + 5, 40 + dy, 8, 4);
          gg.fillRect(nx, 44 + dy, 8, 4);
        } else {
          gg.fillStyle = p.boneShade;
          gg.fillRect(nx, 46 + dy, 18, 3);
          gg.fillRect(nx + 10, 54 + dy, 12, 3);
        }
      } else {
        // Quiet buried skull / stone shard accent
        gg.fillStyle = p.bone;
        gg.fillRect(nx, 48 + dy, 9, 9);
        gg.fillStyle = p.voidCol;
        gg.fillRect(nx + 2, 51 + dy, 2, 2);
        gg.fillRect(nx + 6, 51 + dy, 2, 2);
        gg.fillStyle = p.boneShade;
        gg.fillRect(nx + 16, 54 + dy, 14, 2);
      }
    }
  }

  function fillDitherSky(c, stops, celFn) {
    const g = c.getContext('2d');
    for (let y = 0; y < GROUND_Y; y++) {
      const f = y / GROUND_Y;
      let col = stops[stops.length - 1][1];
      for (let s = 0; s < stops.length - 1; s++) {
        if (f >= stops[s][0] && f < stops[s + 1][0]) {
          const local = (f - stops[s][0]) / (stops[s + 1][0] - stops[s][0]);
          const bayer = ((y % 2) * 2);
          col = local > 0.55 + (bayer ? 0.15 : -0.15) ? stops[s + 1][1] : stops[s][1];
          break;
        }
      }
      g.fillStyle = col;
      g.fillRect(0, y, LAYER_W, 1);
    }
    if (celFn) celFn(g);
  }

  function buildStage2Layers() {
    // Stage II: Plagued Village of Crossmoor (Smoldering Ember Sky, Burning Tudor Cottages, Cobbles)
    const sky = makeLayerCanvas(LAYER_W, H);
    fillDitherSky(sky, [
      [0, '#120608'],
      [0.35, '#260b0d'],
      [0.68, '#451512'],
      [1.0, '#6c2214']
    ], (g) => {
      // Smoke-veiled amber sun/moon
      for (let dy = -34; dy <= 34; dy++) {
        for (let dx = -34; dx <= 34; dx++) {
          const d = Math.hypot(dx, dy);
          if (d < 34) {
            if (d < 18) g.fillStyle = '#fb923c';
            else if ((dx + dy) % 2 === 0) g.fillStyle = '#ea580c';
            else continue;
            g.fillRect(580 + dx, 94 + dy, 1, 1);
          }
        }
      }
      // Ash clouds
      g.fillStyle = '#1c0a0a';
      for (let i = 0; i < 6; i++) {
        g.fillRect(i * 140 + 18, 52 + (i % 2) * 24, 96, 12);
        g.fillRect(i * 140 + 36, 44 + (i % 2) * 24, 62, 10);
      }
    });

    const far = makeLayerCanvas(LAYER_W, H);
    const fg = far.getContext('2d');
    fg.fillStyle = '#1a0a0c';
    for (let x = 0; x < LAYER_W; x += 2) {
      const th = (x / LAYER_W) * Math.PI * 2;
      const h = 110 + Math.round(Math.sin(th * 2) * 22 + Math.cos(th * 5) * 10);
      fg.fillRect(x, GROUND_Y - h, 2, h);
    }
    // Distant burning church spire with gothic lancet glow
    fg.fillStyle = '#2c0f10';
    fg.fillRect(340, 175, 42, 191);
    fg.fillStyle = '#3d1517';
    fg.fillRect(344, 175, 6, 191);
    fg.beginPath();
    fg.moveTo(336, 175);
    fg.lineTo(361, 106);
    fg.lineTo(386, 175);
    fg.fill();
    fg.fillStyle = '#f97316';
    fg.fillRect(356, 198, 10, 18);
    fg.fillStyle = '#fde047';
    fg.fillRect(359, 202, 4, 10);

    const mid = makeLayerCanvas(LAYER_W, H);
    const mg = mid.getContext('2d');
    const houseSpecs = [
      { w: 108, h: 124, roofH: 42, style: 'jettied', wall: '#3b1d17', chimney: 'right', winL: 'bright', winR: 'dim', doorX: 44 },
      { w: 130, h: 156, roofH: 54, style: 'stepped', wall: '#2e1a18', chimney: 'left', winL: 'dim', winR: 'off', doorX: 54 },
      { w: 114, h: 130, roofH: 44, style: 'jettied', wall: '#422019', chimney: 'none', winL: 'off', winR: 'bright', doorX: 46 },
      { w: 124, h: 146, roofH: 48, style: 'stepped', wall: '#2b1614', chimney: 'right', winL: 'bright', winR: 'bright', doorX: 50 },
      { w: 104, h: 118, roofH: 38, style: 'jettied', wall: '#381c17', chimney: 'left', winL: 'off', winR: 'dim', doorX: 40 }
    ];
    let hx = 18;
    houseSpecs.forEach((spec, idx) => {
      const x = hx;
      const w = spec.w;
      const h = spec.h;
      const y = GROUND_Y - h;
      const upperY = y + Math.round(h * 0.48);
      const overhang = spec.style === 'jettied' ? 5 : 0;
      hx += w + 34 + (idx % 2) * 10;

      // Tall medieval stone chimney stack
      if (spec.chimney !== 'none') {
        const cx = spec.chimney === 'left' ? x + 12 : x + w - 28;
        mg.fillStyle = '#1c0f0d';
        mg.fillRect(cx, y - spec.roofH - 4, 16, spec.roofH + 8);
        mg.fillStyle = '#291715';
        mg.fillRect(cx - 2, y - spec.roofH - 8, 20, 5);
        mg.fillRect(cx + 2, y - spec.roofH - 12, 12, 4);
      }

      // Rough-hewn stone ground floor
      mg.fillStyle = '#1c1212';
      mg.fillRect(x, upperY, w, GROUND_Y - upperY);
      mg.fillStyle = '#291918';
      for (let sy = upperY + 4; sy < GROUND_Y - 4; sy += 12) {
        const off = ((sy / 12) % 2) * 8;
        for (let sx = x + 4 + off; sx < x + w - 12; sx += 18) {
          mg.fillRect(sx, sy, 14, 9);
        }
      }

      // Upper medieval wattle-and-daub / jettied story
      mg.fillStyle = '#241412';
      mg.fillRect(x - overhang, y, w + overhang * 2, upperY - y);
      mg.fillStyle = spec.wall;
      mg.fillRect(x - overhang + 4, y + 4, w + overhang * 2 - 8, upperY - y - 6);

      // Jettied oak floor beam & diagonal medieval timber bracing
      mg.fillStyle = '#140b0a';
      mg.fillRect(x - overhang - 2, upperY - 4, w + overhang * 2 + 4, 6);
      mg.fillRect(x + Math.round(w * 0.48), y, 5, upperY - y);
      // X-bracing beams
      mg.strokeStyle = '#140b0a';
      mg.lineWidth = 3;
      mg.beginPath();
      mg.moveTo(x - overhang + 4, y + 6);
      mg.lineTo(x + Math.round(w * 0.48), upperY - 4);
      mg.moveTo(x + Math.round(w * 0.48) + 5, upperY - 4);
      mg.lineTo(x + w + overhang - 4, y + 6);
      mg.stroke();

      // Steep medieval roof (crow-stepped stone gable or overhanging timber eaves)
      mg.fillStyle = '#140909';
      mg.beginPath();
      mg.moveTo(x - overhang - 10, y + 2);
      mg.lineTo(x + w / 2, y - spec.roofH);
      mg.lineTo(x + w + overhang + 10, y + 2);
      mg.closePath();
      mg.fill();
      if (spec.style === 'stepped') {
        // Crow-stepped gable silhouette
        mg.fillStyle = '#291715';
        for (let st = 0; st < 4; st++) {
          const sx = x + st * 12;
          const sy = y - st * 11;
          mg.fillRect(sx, sy - 8, 12, 8);
          mg.fillRect(x + w - sx + x - 12, sy - 8, 12, 8);
        }
      } else {
        // Timber bargeboard eaves & ridge crest
        mg.fillStyle = '#2d1614';
        mg.fillRect(x - overhang - 8, y, w + overhang * 2 + 16, 4);
      }

      // Arched leaded-glass medieval casement windows with varied lighting
      const drawMedievalWin = (wx, wy, state) => {
        const wClr = state === 'bright' ? '#f97316' : state === 'dim' ? '#7c2d12' : '#0b0606';
        const cClr = state === 'bright' ? '#fde047' : state === 'dim' ? '#9a3412' : '#140b0b';
        mg.fillStyle = '#140b0a';
        mg.fillRect(wx - 2, wy - 2, 22, 22);
        mg.fillStyle = wClr;
        mg.fillRect(wx, wy + 4, 18, 14);
        mg.beginPath();
        mg.arc(wx + 9, wy + 5, 9, Math.PI, 0);
        mg.fill();
        mg.fillStyle = cClr;
        mg.fillRect(wx + 3, wy + 5, 12, 10);
        // Leaded cross mullions
        mg.fillStyle = '#140b0a';
        mg.fillRect(wx + 8, wy - 2, 2, 20);
        mg.fillRect(wx, wy + 10, 18, 2);
      };
      drawMedievalWin(x - overhang + 14, y + 16, spec.winL);
      drawMedievalWin(x + w + overhang - 32, y + 16, spec.winR);

      // Arched studded oak door with iron hinges
      mg.fillStyle = '#140b0a';
      mg.fillRect(x + spec.doorX - 2, GROUND_Y - 36, 26, 36);
      mg.beginPath();
      mg.arc(x + spec.doorX + 11, GROUND_Y - 35, 13, Math.PI, 0);
      mg.fill();
      mg.fillStyle = '#3f2218';
      mg.fillRect(x + spec.doorX + 1, GROUND_Y - 34, 20, 34);
      mg.beginPath();
      mg.arc(x + spec.doorX + 11, GROUND_Y - 34, 10, Math.PI, 0);
      mg.fill();
      mg.fillStyle = '#64748b';
      mg.fillRect(x + spec.doorX + 2, GROUND_Y - 26, 8, 2);
      mg.fillRect(x + spec.doorX + 2, GROUND_Y - 12, 8, 2);
    });

    const near = makeLayerCanvas(LAYER_W, H);
    const ng = near.getContext('2d');
    for (let x = 35; x < LAYER_W; x += 200) {
      // Crossmoor low dry-stone cottage yard wall (brazier posts placed sparsely via drawTiledTorchAnchors)
      ng.fillStyle = '#140c0c';
      ng.fillRect(x, GROUND_Y - 34, 150, 34);
      ng.fillStyle = '#291715';
      for (let bx = x + 4; bx < x + 144; bx += 22) {
        ng.fillRect(bx, GROUND_Y - 30, 18, 10);
      }
    }

    const gw = LAYER_W * 2;
    const ground = makeLayerCanvas(gw, H - GROUND_Y);
    const gg = ground.getContext('2d');
    gg.fillStyle = '#180e0d';
    gg.fillRect(0, 0, gw, H - GROUND_Y);
    for (let x = 0; x < gw; x += 24) {
      gg.fillStyle = '#381e1a';
      gg.fillRect(x + 1, 2, 21, 9);
      gg.fillStyle = '#572820';
      gg.fillRect(x + 2, 2, 19, 3);
      gg.fillStyle = '#291513';
      gg.fillRect((x + 12) % gw, 14, 21, 10);
    }
    drawSubsurfaceGroundDecor(gg, 2, gw, H - GROUND_Y);

    const cloudsFar = buildCloudLayer('rgba(38, 14, 12, 0.45)', 'rgba(87, 30, 22, 0.36)', 'rgba(251, 146, 60, 0.22)', 0);
    const cloudsNear = buildCloudLayer('rgba(28, 10, 10, 0.35)', 'rgba(110, 36, 26, 0.28)', 'rgba(253, 186, 116, 0.24)', 1);
    return { sky, cloudsFar, cloudsNear, far, mid, near, ground, accent: '#fb923c', platCache: new Map() };
  }

  function buildStage3Layers() {
    // Stage III: Caledonian Blackwood & Moors (Aurora Sky, Highland Crags, Gnarled Pines, Peat)
    const sky = makeLayerCanvas(LAYER_W, H);
    fillDitherSky(sky, [
      [0, '#041210'],
      [0.35, '#071f1b'],
      [0.7, '#0d3029'],
      [1.0, '#144439']
    ], (g) => {
      // Seamless periodic Aurora pixel ribbons
      for (let x = 0; x < LAYER_W; x += 4) {
        const th = (x / LAYER_W) * Math.PI * 2;
        const y1 = 56 + Math.round(Math.sin(th * 2) * 16 + Math.cos(th * 3) * 6);
        g.fillStyle = 'rgba(105, 240, 174, 0.24)';
        g.fillRect(x, y1, 4, 26);
        g.fillStyle = 'rgba(52, 211, 153, 0.32)';
        g.fillRect(x, y1 + 12, 4, 10);
      }
      // Pale crescent moon
      g.fillStyle = '#d1fae5';
      g.beginPath();
      g.arc(620, 74, 20, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#071f1b';
      g.beginPath();
      g.arc(628, 69, 17, 0, Math.PI * 2);
      g.fill();
    });

    const far = makeLayerCanvas(LAYER_W, H);
    const fg = far.getContext('2d');
    fg.fillStyle = '#09241e';
    for (let x = 0; x < LAYER_W; x += 2) {
      const th = (x / LAYER_W) * Math.PI * 2;
      const h = 120 + Math.round(Math.sin(th * 2) * 34 + Math.cos(th * 4) * 16);
      fg.fillRect(x, GROUND_Y - h, 2, h);
    }
    // Ruined Border Peel Tower on far ridge
    fg.fillStyle = '#11382f';
    fg.fillRect(280, GROUND_Y - 190, 56, 100);
    fg.fillRect(276, GROUND_Y - 198, 14, 10);
    fg.fillRect(322, GROUND_Y - 198, 18, 10);
    fg.fillStyle = '#1a4d41';
    fg.fillRect(284, GROUND_Y - 186, 8, 96);
    fg.fillStyle = '#69f0ae';
    fg.fillRect(302, GROUND_Y - 165, 10, 20);
    // Distant standing stones with glowing Celtic runes
    [160, 205, 250, 560, 610].forEach((sx, idx) => {
      const sh = 95 + (idx % 2) * 18;
      fg.fillStyle = '#11382f';
      fg.fillRect(sx, GROUND_Y - sh, 18, sh);
      fg.fillStyle = '#1a4d41';
      fg.fillRect(sx + 2, GROUND_Y - sh + 2, 4, sh - 4);
      fg.fillStyle = '#34d399';
      fg.fillRect(sx + 7, GROUND_Y - 72, 4, 14);
      fg.fillRect(sx + 5, GROUND_Y - 68, 8, 3);
    });

    const mid = makeLayerCanvas(LAYER_W, H);
    const mg = mid.getContext('2d');
    for (let x = 10; x < LAYER_W; x += 88) {
      const th = 140 + ((x * 5) % 60);
      mg.fillStyle = '#0b1d17';
      mg.fillRect(x + 24, GROUND_Y - th, 16, th);
      mg.fillStyle = '#16352a';
      mg.fillRect(x + 26, GROUND_Y - th, 4, th);
      for (let tier = 0; tier < 4; tier++) {
        const ty = GROUND_Y - th + tier * 24;
        const tw = 26 + tier * 12;
        mg.fillStyle = '#0f2b22';
        mg.beginPath();
        mg.moveTo(x + 32, ty - 22);
        mg.lineTo(x + 32 - tw, ty + 18);
        mg.lineTo(x + 32 + tw, ty + 18);
        mg.fill();
        mg.fillStyle = '#174235';
        mg.fillRect(x + 30 - Math.floor(tw * 0.5), ty + 14, tw, 4);
      }
    }

    const near = makeLayerCanvas(LAYER_W, H);
    const ng = near.getContext('2d');
    for (let x = 40; x < LAYER_W; x += 190) {
      // Mossy boulder & glowing wisp totem
      ng.fillStyle = '#132a22';
      ng.fillRect(x, GROUND_Y - 28, 54, 28);
      ng.fillStyle = '#1e4638';
      ng.fillRect(x + 4, GROUND_Y - 32, 44, 8);
      // Wicker totem post
      ng.fillStyle = '#281d14';
      ng.fillRect(x + 110, GROUND_Y - 82, 8, 82);
      ng.fillRect(x + 94, GROUND_Y - 68, 40, 6);
      ng.fillStyle = '#69f0ae';
      ng.fillRect(x + 111, GROUND_Y - 88, 6, 8);
    }

    const gw = LAYER_W * 2;
    const ground = makeLayerCanvas(gw, H - GROUND_Y);
    const gg = ground.getContext('2d');
    gg.fillStyle = '#0b1914';
    gg.fillRect(0, 0, gw, H - GROUND_Y);
    for (let x = 0; x < gw; x += 16) {
      gg.fillStyle = '#1b3d30';
      gg.fillRect(x, 0, 14, 7);
      gg.fillStyle = '#2d6a52';
      gg.fillRect(x + 2, 0, 10, 3);
    }
    drawSubsurfaceGroundDecor(gg, 3, gw, H - GROUND_Y);

    const cloudsFar = buildCloudLayer('rgba(7, 24, 20, 0.44)', 'rgba(16, 52, 42, 0.34)', 'rgba(105, 240, 174, 0.18)', 0);
    const cloudsNear = buildCloudLayer('rgba(6, 20, 16, 0.34)', 'rgba(22, 68, 54, 0.26)', 'rgba(167, 243, 208, 0.20)', 1);
    return { sky, cloudsFar, cloudsNear, far, mid, near, ground, accent: '#69f0ae', platCache: new Map() };
  }

  function buildStage4Layers() {
    // Stage IV: Storm-Lashed Firth Viaduct (Tempest Sky, Stone Viaduct Arches, Slate Bridge)
    const sky = makeLayerCanvas(LAYER_W, H);
    fillDitherSky(sky, [
      [0, '#040a18'],
      [0.38, '#0b1830'],
      [0.72, '#13294b'],
      [1.0, '#1e3a5f']
    ], (g) => {
      // Storm cloud banks
      g.fillStyle = '#071122';
      for (let x = 0; x < LAYER_W; x += 120) {
        g.fillRect(x + 10, 30 + (x % 24), 92, 20);
        g.fillRect(x + 26, 18 + (x % 24), 60, 16);
      }
    });

    const far = makeLayerCanvas(LAYER_W, H);
    const fg = far.getContext('2d');
    // Churning Firth waves
    fg.fillStyle = '#0d2240';
    fg.fillRect(0, GROUND_Y - 56, LAYER_W, 56);
    fg.fillStyle = '#1e4b7a';
    for (let x = 0; x < LAYER_W; x += 24) {
      const wy = GROUND_Y - 58 + ((x * 3) % 8);
      fg.fillRect(x, wy, 18, 4);
    }
    // 17th-c Stone Signal-Beacon Tower with iron fire basket
    fg.fillStyle = '#152947';
    fg.beginPath();
    fg.moveTo(612, GROUND_Y - 40);
    fg.lineTo(652, GROUND_Y - 40);
    fg.lineTo(644, 186);
    fg.lineTo(620, 186);
    fg.closePath();
    fg.fill();
    fg.fillStyle = '#f97316';
    fg.fillRect(624, 174, 16, 12);
    fg.fillStyle = '#fde047';
    fg.fillRect(628, 166, 8, 10);

    const mid = makeLayerCanvas(LAYER_W, H);
    const mg = mid.getContext('2d');
    // Fortified 17th-century Stone Sea-Causeway with crenellated battlements & watch-turret
    mg.fillStyle = '#16243b';
    mg.fillRect(0, 204, LAYER_W, 24);
    mg.fillStyle = '#243b5e';
    mg.fillRect(0, 204, LAYER_W, 5);
    for (let bx = 0; bx < LAYER_W; bx += 24) {
      mg.fillStyle = '#243b5e';
      mg.fillRect(bx, 194, 14, 10);
    }
    for (let x = 0; x < LAYER_W; x += 160) {
      mg.fillStyle = '#16243b';
      mg.fillRect(x, 228, 36, GROUND_Y - 228);
      mg.fillStyle = '#243b5e';
      mg.fillRect(x + 4, 231, 28, GROUND_Y - 235);
      for (let by = 242; by < GROUND_Y - 12; by += 18) {
        mg.fillStyle = '#16243b';
        mg.fillRect(x + 4, by, 28, 2);
      }
      // Curved stone arch & keystone
      mg.fillStyle = '#16243b';
      mg.fillRect(x + 36, 228, 124, 14);
      mg.fillRect(x + 36, 242, 18, 12);
      mg.fillRect(x + 142, 242, 18, 12);
      mg.fillStyle = '#334e7b';
      mg.fillRect(x + 92, 225, 12, 16);
    }
    // Watch-turret bastion
    mg.fillStyle = '#1b2d4a';
    mg.fillRect(288, 148, 48, 56);
    for (let bx = 284; bx < 340; bx += 14) {
      mg.fillStyle = '#2b456e';
      mg.fillRect(bx, 138, 8, 10);
    }

    const near = makeLayerCanvas(LAYER_W, H);
    const ng = near.getContext('2d');
    for (let x = 0; x < LAYER_W; x += 100) {
      // Stone viaduct parapet (storm lantern posts spawned sparsely via drawTiledTorchAnchors)
      ng.fillStyle = '#1e293b';
      ng.fillRect(x, GROUND_Y - 26, 92, 8);
      ng.fillRect(x + 10, GROUND_Y - 18, 12, 18);
      ng.fillRect(x + 68, GROUND_Y - 18, 12, 18);
    }

    const gw = LAYER_W * 2;
    const ground = makeLayerCanvas(gw, H - GROUND_Y);
    const gg = ground.getContext('2d');
    gg.fillStyle = '#0f172a';
    gg.fillRect(0, 0, gw, H - GROUND_Y);
    for (let x = 0; x < gw; x += 26) {
      gg.fillStyle = '#263954';
      gg.fillRect(x + 1, 2, 23, 9);
      gg.fillStyle = '#475569';
      gg.fillRect(x + 2, 2, 21, 3);
      gg.fillStyle = '#1e293b';
      gg.fillRect((x + 13) % gw, 14, 23, 10);
    }
    drawSubsurfaceGroundDecor(gg, 4, gw, H - GROUND_Y);

    const cloudsFar = buildCloudLayer('rgba(11, 22, 44, 0.55)', 'rgba(24, 48, 82, 0.44)', 'rgba(125, 211, 252, 0.24)', 0);
    const cloudsNear = buildCloudLayer('rgba(8, 16, 34, 0.42)', 'rgba(32, 62, 102, 0.36)', 'rgba(186, 230, 253, 0.26)', 1);
    return { sky, cloudsFar, cloudsNear, far, mid, near, ground, accent: '#38bdf8', platCache: new Map() };
  }

  function buildStage5Layers() {
    // Stage V: 17th-Century Old Town Edinburgh (1689) — 8-Bit Pixel Art
    // Swollen Blood Moon, Castle Rock, St. Giles Crown Steeple, Timber-Jettied "Lands", Smoke, Stone Pends
    const sky = makeLayerCanvas(LAYER_W, H);
    fillDitherSky(sky, [
      [0, '#100409'],
      [0.35, '#210811'],
      [0.7, '#380d18'],
      [1.0, '#521520']
    ], (g) => {
      // Chunky 8-bit 2x2 dithered Blood Moon with craters
      for (let dy = -36; dy <= 36; dy += 2) {
        for (let dx = -36; dx <= 36; dx += 2) {
          const d = Math.hypot(dx, dy);
          if (d < 36) {
            const isRim = d >= 27;
            const crater = ((dx + 10) * (dx + 10) + (dy + 6) * (dy + 6) < 64) ||
              ((dx - 12) * (dx - 12) + (dy - 8) * (dy - 8) < 42);
            g.fillStyle = isRim ? '#991b1b' : crater ? '#b91c1c' : '#dc2626';
            g.fillRect(590 + dx, 84 + dy, 2, 2);
          }
        }
      }
      // Faint blood-halo pixel scatter around moon rim
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const hx = Math.round(590 + Math.cos(a) * 40);
        const hy = Math.round(84 + Math.sin(a) * 40);
        g.fillStyle = 'rgba(220, 38, 38, 0.35)';
        g.fillRect(hx, hy, 2, 2);
      }
    });

    const far = makeLayerCanvas(LAYER_W, H);
    const fg = far.getContext('2d');
    // Distant craggy volcanic ridge connecting Castle Rock and Old Town spine
    fg.fillStyle = '#18070d';
    fg.fillRect(0, 232, LAYER_W, GROUND_Y - 232);
    // Edinburgh Castle Rock stepped crag & stone Half-Moon Battery (left skyline)
    fg.fillStyle = '#291119';
    fg.fillRect(46, 172, 212, 194);
    fg.fillStyle = '#381722';
    fg.fillRect(72, 144, 148, 32);
    fg.fillRect(92, 118, 54, 28);
    fg.fillRect(168, 130, 44, 20);
    fg.fillStyle = '#522130';
    for (let bx = 92; bx < 146; bx += 10) fg.fillRect(bx, 111, 6, 7);
    for (let bx = 168; bx < 212; bx += 10) fg.fillRect(bx, 123, 6, 7);
    fg.fillRect(72, 142, 148, 2);
    // Warm tallow hearth slits inside Castle towers (8-bit amber, not neon pink)
    fg.fillStyle = '#f59e0b';
    fg.fillRect(114, 132, 4, 8);
    fg.fillRect(186, 138, 4, 6);
    fg.fillStyle = '#ea580c';
    fg.fillRect(88, 156, 3, 5);
    // Distant Old Town gable silhouettes along Royal Mile ridge
    [296, 336, 388, 444, 608, 668, 728].forEach((rx, ri) => {
      const rw = 36 + (ri % 3) * 10;
      const rh = 72 + (ri % 2) * 26;
      fg.fillStyle = '#210b12';
      fg.fillRect(rx, GROUND_Y - 96 - rh, rw, rh + 96);
      // Tiny pitched roof cap & chimney pot
      fg.fillRect(rx + 6, GROUND_Y - 106 - rh, rw - 12, 10);
      fg.fillRect(rx + rw - 12, GROUND_Y - 116 - rh, 5, 10);
    });
    // St. Giles Cathedral & 4-ribbed 8-bit Imperial Crown Steeple (right skyline)
    fg.fillStyle = '#2a121b';
    fg.fillRect(514, 148, 46, 120);
    fg.fillStyle = '#3b1925';
    fg.fillRect(518, 152, 38, 110);
    // 4 stepped Gothic flying-buttress crown ribs meeting lantern turret
    fg.fillStyle = '#471e2c';
    fg.fillRect(516, 134, 6, 14);
    fg.fillRect(522, 122, 6, 14);
    fg.fillRect(528, 112, 6, 12);
    fg.fillRect(552, 134, 6, 14);
    fg.fillRect(546, 122, 6, 14);
    fg.fillRect(540, 112, 6, 12);
    // Center crown lantern & cross finial
    fg.fillRect(533, 98, 8, 50);
    fg.fillRect(536, 84, 2, 14);
    fg.fillRect(533, 89, 8, 2);
    // Unholy emerald sky-beam shooting straight up from St. Giles Crown
    fg.fillStyle = 'rgba(16, 185, 129, 0.16)';
    fg.fillRect(527, 0, 20, 148);
    fg.fillStyle = 'rgba(52, 211, 153, 0.24)';
    fg.fillRect(533, 0, 8, 120);

    const mid = makeLayerCanvas(LAYER_W, H);
    const mg = mid.getContext('2d');
    // Asymmetric 17th-century Old Town Edinburgh "lands" with open sightlines for Castle Rock & St. Giles Crown
    const lands = [
      { x: 10, w: 108, h: 192, st: 'crow', smoke: 1 },
      { x: 132, w: 94, h: 128, st: 'jetty', smoke: 2 },
      { x: 244, w: 118, h: 218, st: 'crow', smoke: 1 },
      { x: 382, w: 102, h: 184, st: 'jetty', smoke: 2 },
      { x: 504, w: 120, h: 116, st: 'crow', smoke: 1 },
      { x: 644, w: 108, h: 182, st: 'jetty', smoke: 2 }
    ];
    for (let li = 0; li < lands.length; li++) {
      const { x, w, h, st, smoke } = lands[li];
      const y = GROUND_Y - h;
      // Ground-floor rough soot-stained ashlar masonry
      mg.fillStyle = '#181012';
      mg.fillRect(x, GROUND_Y - 68, w, 68);
      mg.fillStyle = '#291c20';
      mg.fillRect(x + 3, GROUND_Y - 65, w - 6, 65);
      // Upper 17th-century timber-jettied overhanging stories
      const jettyX = st === 'jetty' ? x - 4 : x;
      const jettyW = st === 'jetty' ? w + 8 : w;
      mg.fillStyle = '#1b1113';
      mg.fillRect(jettyX, y, jettyW, h - 66);
      mg.fillStyle = st === 'jetty' ? '#36221c' : '#2a1c20';
      mg.fillRect(jettyX + 3, y + 3, jettyW - 6, h - 70);

      // Aged oak framing beams on timber-jettied "lands" (Gladstone's Land / John Knox House look)
      if (st === 'jetty') {
        mg.fillStyle = '#1b100b';
        for (let by = y + 34; by < GROUND_Y - 68; by += 34) {
          mg.fillRect(jettyX, by, jettyW, 3);
        }
        for (let bx = jettyX + 16; bx < jettyX + jettyW - 10; bx += 26) {
          mg.fillRect(bx, y + 4, 3, h - 72);
        }
      }

      // 8-bit stepped roof: Scottish Crow-Step ("Corbie") Gable vs. Steep Slate Roof + Oak Dormer
      if (st === 'crow') {
        for (let s = 0; s < 5; s++) {
          const sw = Math.max(18, w - s * 18);
          const sx = x + Math.floor((w - sw) / 2);
          mg.fillStyle = '#181012';
          mg.fillRect(sx, y - (s + 1) * 8, sw, 8);
          mg.fillStyle = '#2a1c20';
          mg.fillRect(sx + 2, y - (s + 1) * 8 + 2, Math.max(4, sw - 4), 6);
        }
      } else {
        // Steep pitched dark slate roof built in crisp 2px steps
        for (let rs = 0; rs < 16; rs++) {
          const rw = Math.max(10, Math.round(jettyW * (1 - rs / 16)));
          const rx = Math.round(jettyX + (jettyW - rw) / 2);
          mg.fillStyle = rs % 2 === 0 ? '#161b24' : '#1e2530';
          mg.fillRect(rx, y - rs * 2 - 2, rw, 2);
        }
      }

      // Crooked stone chimneystack + clay chimney pot + 8-bit grey woodsmoke ("Auld Reekie")
      const chimX = x + (li % 2 === 0 ? 12 : w - 22);
      const chimTop = st === 'crow' ? y - 48 : y - 34;
      mg.fillStyle = '#2a1c20';
      mg.fillRect(chimX, chimTop, 10, 26);
      mg.fillStyle = '#3f2c30';
      mg.fillRect(chimX - 1, chimTop - 4, 12, 4);
      mg.fillStyle = '#78350f';
      mg.fillRect(chimX + 2, chimTop - 9, 6, 5);
      // Chunky 8-bit rising woodsmoke puffs
      mg.fillStyle = 'rgba(148, 163, 184, 0.24)';
      mg.fillRect(chimX + 2, chimTop - 16, 6, 5);
      mg.fillRect(chimX + (smoke === 1 ? 5 : -2), chimTop - 24, 8, 5);
      mg.fillRect(chimX + (smoke === 1 ? 9 : -4), chimTop - 31, 6, 4);

      // Irregular 17th-c small leaded / timber-shuttered windows (no uniform modern office grid!)
      for (let floor = 0; floor < 3; floor++) {
        const wy = GROUND_Y - 104 - floor * 36;
        if (wy < y + 10) continue;
        const winCount = floor === 1 ? 3 : 2;
        for (let wi = 0; wi < winCount; wi++) {
          const offsetBias = ((li + floor + wi) % 3) * 4 - 4;
          const wx = jettyX + 14 + Math.round((wi * (jettyW - 42)) / Math.max(1, winCount - 1)) + offsetBias;
          const isLit = ((li * 5 + floor * 3 + wi) % 4) === 0;
          mg.fillStyle = '#120a0d';
          mg.fillRect(wx - 1, wy - 2, 14, 16);
          mg.fillStyle = isLit ? '#f59e0b' : '#090507';
          mg.fillRect(wx + 1, wy, 10, 12);
          if (isLit) {
            mg.fillStyle = '#fef08a';
            mg.fillRect(wx + 4, wy + 5, 4, 5);
          }
          // Oak window shutters & mullion cross
          mg.fillStyle = '#1b100b';
          mg.fillRect(wx + 5, wy, 2, 12);
          mg.fillRect(wx + 1, wy + 5, 10, 2);
          mg.fillStyle = '#452719';
          mg.fillRect(wx - 2, wy + 1, 2, 10);
          mg.fillRect(wx + 12, wy + 1, 2, 10);
        }
      }

      // Street-level stone close/pend archway & chalked quarantine plank door
      const pendX = x + Math.round(w * 0.56);
      mg.fillStyle = '#090406';
      mg.fillRect(pendX, GROUND_Y - 40, 22, 40);
      mg.fillRect(pendX + 2, GROUND_Y - 46, 18, 6);
      mg.fillRect(pendX + 5, GROUND_Y - 50, 12, 4);
      mg.fillStyle = '#3f2a30';
      mg.fillRect(pendX - 2, GROUND_Y - 40, 2, 40);
      mg.fillRect(pendX + 22, GROUND_Y - 40, 2, 40);

      // Oak quarantine door marked with 1689 plague cross
      const doorX = x + 12;
      mg.fillStyle = '#2b1912';
      mg.fillRect(doorX, GROUND_Y - 36, 18, 36);
      mg.fillStyle = '#1b0f0b';
      mg.fillRect(doorX, GROUND_Y - 36, 18, 2);
      mg.fillRect(doorX + 1, GROUND_Y - 22, 16, 2);
      mg.fillStyle = '#e2e8f0';
      mg.fillRect(doorX + 8, GROUND_Y - 28, 2, 12);
      mg.fillRect(doorX + 4, GROUND_Y - 24, 10, 2);
    }

    const near = makeLayerCanvas(LAYER_W, H);
    const ng = near.getContext('2d');
    for (let x = 28; x < LAYER_W; x += 200) {
      // 17th-century stone wynd buttress pier + timber beam + wrought-iron torch bracket
      ng.fillStyle = '#181013';
      ng.fillRect(x, GROUND_Y - 62, 18, 62);
      ng.fillStyle = '#2d1e24';
      ng.fillRect(x + 2, GROUND_Y - 60, 14, 14);
      ng.fillRect(x + 2, GROUND_Y - 42, 14, 18);
      ng.fillRect(x + 2, GROUND_Y - 20, 14, 20);
      ng.fillStyle = '#3d282f';
      ng.fillRect(x - 2, GROUND_Y - 64, 22, 4);
      // Quarantine oak barrel / crate clusters along closes (torches mounted sparsely via drawTiledTorchAnchors)
      ng.fillStyle = '#3b2114';
      ng.fillRect(x + 42, GROUND_Y - 18, 16, 18);
      ng.fillRect(x + 60, GROUND_Y - 14, 14, 14);
      ng.fillStyle = '#1e293b';
      ng.fillRect(x + 42, GROUND_Y - 14, 16, 2);
      ng.fillRect(x + 42, GROUND_Y - 6, 16, 2);
    }

    const gw = LAYER_W * 2;
    const ground = makeLayerCanvas(gw, H - GROUND_Y);
    const gg = ground.getContext('2d');
    gg.fillStyle = '#120b0e';
    gg.fillRect(0, 0, gw, H - GROUND_Y);
    for (let x = 0; x < gw; x += 22) {
      gg.fillStyle = '#2b1b20';
      gg.fillRect(x + 1, 2, 19, 9);
      gg.fillStyle = x % 44 === 0 ? '#4d3035' : '#3d262b';
      gg.fillRect(x + 2, 2, 17, 3);
      gg.fillStyle = '#1f1317';
      gg.fillRect((x + 11) % gw, 14, 19, 10);
    }
    drawSubsurfaceGroundDecor(gg, 5, gw, H - GROUND_Y);

    const cloudsFar = buildCloudLayer('rgba(28, 10, 14, 0.50)', 'rgba(54, 20, 26, 0.38)', 'rgba(220, 38, 38, 0.22)', 0);
    const cloudsNear = buildCloudLayer('rgba(20, 7, 11, 0.36)', 'rgba(72, 24, 30, 0.30)', 'rgba(245, 158, 11, 0.20)', 1);
    return { sky, cloudsFar, cloudsNear, far, mid, near, ground, accent: '#f59e0b', platCache: new Map() };
  }

  function buildStage6Layers() {
    // Stage VI: St. Giles Cathedral Bell-Cloister & Sanctuary Gates (Moonlit Navy/Slate + Golden Stained Glass)
    const sky = makeLayerCanvas(LAYER_W, H);
    fillDitherSky(sky, [
      [0, '#040817'],
      [0.45, '#0b1533'],
      [0.82, '#172554'],
      [1.0, '#1e3a8a']
    ], (g) => {
      for (let i = 0; i < 42; i++) {
        const sx = Math.floor(hash2(i, 71) * LAYER_W);
        const sy = Math.floor(hash2(i, 73) * 190);
        g.fillStyle = i % 5 === 0 ? '#fde047' : '#cbd5e1';
        g.fillRect(sx, sy, i % 9 === 0 ? 2 : 1, i % 9 === 0 ? 2 : 1);
      }
    });

    const far = makeLayerCanvas(LAYER_W, H);
    const fg = far.getContext('2d');
    for (let x = 0; x < LAYER_W; x += 200) {
      // Towering St. Giles Cathedral spires & golden stained-glass nave rose windows
      fg.fillStyle = '#0c152b';
      fg.fillRect(x + 28, 84, 144, GROUND_Y - 84);
      fg.fillRect(x + 82, 24, 36, 62);
      fg.fillRect(x + 92, 6, 16, 20);
      fg.fillStyle = '#fde047';
      fg.fillRect(x + 99, 2, 2, 10);
      fg.fillRect(x + 96, 5, 8, 2);
      // Warm amber cathedral lancets & stained glass
      fg.fillStyle = 'rgba(251, 191, 36, 0.24)';
      fg.fillRect(x + 52, 134, 24, 96);
      fg.fillRect(x + 124, 134, 24, 96);
      fg.fillStyle = '#f59e0b';
      fg.fillRect(x + 56, 142, 16, 80);
      fg.fillRect(x + 128, 142, 16, 80);
      fg.fillStyle = '#1e293b';
      fg.fillRect(x + 62, 142, 4, 80);
      fg.fillRect(x + 134, 142, 4, 80);
    }

    const mid = makeLayerCanvas(LAYER_W, H);
    const mg = mid.getContext('2d');
    for (let x = 0; x < LAYER_W; x += 160) {
      // Cloister pointed Gothic stone arcade & flying buttresses
      mg.fillStyle = '#13203d';
      mg.fillRect(x, 78, 32, GROUND_Y - 78);
      mg.fillStyle = '#1e3058';
      mg.fillRect(x - 4, 74, 40, 8);
      mg.fillRect(x - 4, GROUND_Y - 14, 40, 14);
      mg.strokeStyle = '#1a2a4d';
      mg.lineWidth = 10;
      mg.beginPath();
      mg.arc(x + 80, 128, 66, Math.PI, 0);
      mg.stroke();
      // Iron Sanctuary fence bars between arches
      mg.fillStyle = '#09101f';
      for (let bx = x + 38; bx < x + 150; bx += 14) {
        mg.fillRect(bx, GROUND_Y - 56, 3, 56);
      }
      mg.fillRect(x + 32, GROUND_Y - 46, 126, 4);
    }

    const near = makeLayerCanvas(LAYER_W, H);
    const ng = near.getContext('2d');
    for (let x = 90; x < LAYER_W; x += 200) {
      // Cut-stone cloister lantern plinths
      ng.fillStyle = '#0f172a';
      ng.fillRect(x + 2, GROUND_Y - 54, 14, 54);
      ng.fillStyle = '#334155';
      ng.fillRect(x, GROUND_Y - 56, 18, 5);
    }

    const gw = LAYER_W * 2;
    const ground = makeLayerCanvas(gw, H - GROUND_Y);
    const gg = ground.getContext('2d');
    gg.fillStyle = '#090e1c';
    gg.fillRect(0, 0, gw, H - GROUND_Y);
    for (let x = 0; x < gw; x += 32) {
      gg.fillStyle = '#1e293b';
      gg.fillRect(x + 1, 2, 29, 10);
      gg.fillStyle = '#475569';
      gg.fillRect(x + 2, 2, 27, 3);
      gg.fillStyle = '#d97706';
      if ((x / 32) % 4 === 0) gg.fillRect(x + 14, 2, 4, 2);
      gg.fillStyle = '#0f172a';
      gg.fillRect((x + 16) % gw, 15, 29, 10);
    }
    drawSubsurfaceGroundDecor(gg, 6, gw, H - GROUND_Y);

    return { sky, far, mid, near, ground, accent: '#fbbf24', platCache: new Map() };
  }

  function buildStage7Layers() {
    // Stage VII: Abyssal Catacombs (Vaulted Ossuary, Skull Pillars, Emerald Hellfire)
    const sky = makeLayerCanvas(LAYER_W, H);
    fillDitherSky(sky, [
      [0, '#030806'],
      [0.45, '#07140f'],
      [0.85, '#0b2219'],
      [1.0, '#102e22']
    ], (g) => {
      // Vaulted cavern ribs & hanging chains
      g.fillStyle = '#040a08';
      g.fillRect(0, 0, LAYER_W, 38);
      for (let x = 30; x < LAYER_W; x += 100) {
        g.fillRect(x, 38, 12, 28 + (x % 30));
        g.fillStyle = '#16382b';
        g.fillRect(x + 48, 38, 2, 65);
        g.fillStyle = '#040a08';
      }
    });

    const far = makeLayerCanvas(LAYER_W, H);
    const fg = far.getContext('2d');
    for (let x = 0; x < LAYER_W; x += 160) {
      // Pointed Gothic stone rib-vault arches & recessed skull-ossuary alcoves
      fg.fillStyle = '#0b1e17';
      fg.fillRect(x, 58, 30, GROUND_Y - 58);
      fg.strokeStyle = '#16382b';
      fg.lineWidth = 10;
      fg.beginPath();
      fg.arc(x + 95, 118, 76, Math.PI, 0);
      fg.stroke();
      // Recessed arched ossuary alcove
      fg.fillStyle = '#06120e';
      fg.fillRect(x + 56, 130, 78, 110);
      fg.beginPath();
      fg.arc(x + 95, 130, 39, Math.PI, 0);
      fg.fill();
      fg.fillStyle = '#cbd5e1';
      for (let sy = 140; sy < 232; sy += 18) {
        for (let sx = x + 64; sx < x + 126; sx += 16) {
          fg.fillRect(sx, sy, 10, 9);
          fg.fillStyle = '#06120e';
          fg.fillRect(sx + 2, sy + 3, 2, 2);
          fg.fillRect(sx + 6, sy + 3, 2, 2);
          fg.fillStyle = '#cbd5e1';
        }
      }
      // Distant emerald rift glow
      fg.fillStyle = 'rgba(0, 230, 118, 0.14)';
      fg.fillRect(x + 62, 240, 66, 90);
    }

    const mid = makeLayerCanvas(LAYER_W, H);
    const mg = mid.getContext('2d');
    for (let x = 40; x < LAYER_W; x += 200) {
      // Ossuary skull-lined pillar + chained censer + stone sarcophagus
      mg.fillStyle = '#11261e';
      mg.fillRect(x, 60, 44, GROUND_Y - 60);
      mg.fillStyle = '#1b3b2f';
      mg.fillRect(x - 6, 56, 56, 10);
      mg.fillRect(x - 6, GROUND_Y - 14, 56, 14);
      mg.fillStyle = '#cbd5e1';
      for (let sy = 90; sy < GROUND_Y - 30; sy += 24) {
        mg.fillRect(x + 8, sy, 10, 10);
        mg.fillRect(x + 26, sy, 10, 10);
        mg.fillStyle = '#06120e';
        mg.fillRect(x + 10, sy + 3, 2, 3);
        mg.fillRect(x + 28, sy + 3, 2, 3);
        mg.fillRect(x + 11, sy + 8, 4, 2);
        mg.fillRect(x + 29, sy + 8, 4, 2);
        mg.fillStyle = '#cbd5e1';
      }
      // Chained iron censer & stone sarcophagus between pillars
      mg.fillStyle = '#1b3b2f';
      mg.fillRect(x + 95, 38, 2, 90);
      mg.fillStyle = '#10b981';
      mg.beginPath();
      mg.arc(x + 96, 134, 8, 0, Math.PI * 2);
      mg.fill();
      mg.fillStyle = '#1b3b2f';
      mg.fillRect(x + 68, GROUND_Y - 30, 56, 30);
    }

    const near = makeLayerCanvas(LAYER_W, H);
    const ng = near.getContext('2d');
    for (let x = 110; x < LAYER_W; x += 200) {
      // Dark iron catacomb brazier plinth (sparse emerald sconce flames mounted dynamically)
      ng.fillStyle = '#0f172a';
      ng.fillRect(x + 4, GROUND_Y - 46, 18, 46);
    }

    const gw = LAYER_W * 2;
    const ground = makeLayerCanvas(gw, H - GROUND_Y);
    const gg = ground.getContext('2d');
    gg.fillStyle = '#06120d';
    gg.fillRect(0, 0, gw, H - GROUND_Y);
    for (let x = 0; x < gw; x += 28) {
      gg.fillStyle = '#16382b';
      gg.fillRect(x + 1, 2, 25, 10);
      gg.fillStyle = '#255c46';
      gg.fillRect(x + 2, 2, 23, 3);
      gg.fillStyle = '#0d241b';
      gg.fillRect((x + 14) % gw, 15, 25, 10);
    }
    drawSubsurfaceGroundDecor(gg, 6, gw, H - GROUND_Y);

    return { sky, far, mid, near, ground, accent: '#00e676', platCache: new Map() };
  }

  function getStageLayers(levelId) {
    if (!STAGE_LAYER_CACHE.has(levelId)) {
      STAGE_LAYER_CACHE.clear();
      if (levelId === 2) STAGE_LAYER_CACHE.set(2, buildStage2Layers());
      else if (levelId === 3) STAGE_LAYER_CACHE.set(3, buildStage3Layers());
      else if (levelId === 4) STAGE_LAYER_CACHE.set(4, buildStage4Layers());
      else if (levelId === 5) STAGE_LAYER_CACHE.set(5, buildStage5Layers());
      else if (levelId === 6) STAGE_LAYER_CACHE.set(6, buildStage6Layers());
      else STAGE_LAYER_CACHE.set(levelId, buildStage7Layers());
    }
    return STAGE_LAYER_CACHE.get(levelId);
  }

  /** Render one contiguous bridge segment styled for the given stage using bridge-local coordinates (no scroll flicker). */
  function drawBridgeSpan(ctx, x1, x2, side, levelId, h, accent, t = 0, brSeed = 0) {
    const spanW = x2 - x1;
    if (spanW <= 0) return;
    const bt = getBridgeTorchStates(brSeed, levelId);

    if (levelId === 1) {
      // Stage 1: simple weathered timber plank bridge with no edge lights or torch stands
      ctx.fillStyle = '#29150b';
      ctx.fillRect(x1, GROUND_Y + 2, spanW, 6);
      ctx.fillStyle = '#451a03';
      ctx.fillRect(x1, GROUND_Y + 4, spanW, 4);
      for (let lx = 0; lx < spanW; lx += 10) {
        const px = x1 + lx;
        const j = ((lx / 10) | 0) % 2;
        const pw = Math.min(9, spanW - lx);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(px, GROUND_Y - 1 + j, pw, 5);
        ctx.fillStyle = '#92400e';
        ctx.fillRect(px, GROUND_Y - 1 + j, pw, 1);
      }
      if (side === 'left' || side === 'right') {
        const tipX = side === 'left' ? x2 : x1;
        const dirTip = side === 'left' ? 1 : -1;
        ctx.fillStyle = '#78350f';
        ctx.fillRect(tipX, GROUND_Y, 5 * dirTip, 3);
        ctx.fillRect(tipX, GROUND_Y + 4, 3 * dirTip, 2);
      }
    } else if (levelId === 2) {
      // Crossmoor timber village footbridge with wooden handrails & sparse varied pier braziers
      ctx.fillStyle = '#290d05';
      ctx.fillRect(x1, GROUND_Y + 2, spanW, 7);
      for (let lx = 0; lx < spanW; lx += 10) {
        ctx.fillStyle = '#9a3412';
        ctx.fillRect(x1 + lx, GROUND_Y - 1, Math.min(9, spanW - lx), 4);
      }
      ctx.fillStyle = '#d97706';
      ctx.fillRect(x1, GROUND_Y - 15, spanW, 2);
      for (let lx = 4; lx < spanW - 2; lx += 28) {
        const px = x1 + lx;
        ctx.fillStyle = '#431407';
        ctx.fillRect(px, GROUND_Y - 15, 3, 19);
      }
      if (side !== 'right') {
        ctx.fillStyle = '#431407';
        ctx.fillRect(x1 - 4, GROUND_Y - 24, 6, 32);
        if (bt.left !== 'none') drawWorldTorch(ctx, x1 + 4, GROUND_Y - 12, t, brSeed + 2, 'brazier', bt.left === 'unlit');
      }
      if (side !== 'left') {
        ctx.fillStyle = '#431407';
        ctx.fillRect(x2 - 2, GROUND_Y - 24, 6, 32);
        if (bt.right !== 'none') drawWorldTorch(ctx, x2 - 4, GROUND_Y - 12, t, brSeed + 7, 'brazier', bt.right === 'unlit');
      }
    } else if (levelId === 3) {
      // Blackwood mossy log-and-rope suspension bridge: solid beam + stanchions + sparse pier torches
      ctx.fillStyle = '#2c1e12';
      ctx.fillRect(x1, GROUND_Y + 2, spanW, 5);
      ctx.fillStyle = '#3f2e18';
      ctx.fillRect(x1, GROUND_Y + 3, spanW, 3);
      for (let lx = 0; lx < spanW; lx += 8) {
        const n = lx / Math.max(1, spanW);
        const sag = side === 'full' ? Math.round(Math.sin(n * Math.PI) * 2) : Math.round((side === 'left' ? n : 1 - n) * 2);
        const pw = Math.min(7, spanW - lx);
        ctx.fillStyle = '#57534e';
        ctx.fillRect(x1 + lx, GROUND_Y - 1 + sag, pw, 5);
        ctx.fillStyle = '#65a30d';
        ctx.fillRect(x1 + lx, GROUND_Y - 2 + sag, pw, 2);
      }
      // Handrail rope + vertical rope stanchions connecting rail to deck
      ctx.fillStyle = '#a16207';
      ctx.fillRect(x1, GROUND_Y - 13, spanW, 2);
      ctx.fillStyle = '#78350f';
      for (let lx = 14; lx < spanW - 8; lx += 26) {
        ctx.fillRect(x1 + lx, GROUND_Y - 11, 2, 12);
      }
      if (side !== 'right') {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x1 - 4, GROUND_Y - 24, 6, 31);
        if (bt.left !== 'none') drawWorldTorch(ctx, x1 - 1, GROUND_Y - 27, t, brSeed + 3, 'cresset', bt.left === 'unlit');
      }
      if (side !== 'left') {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x2 - 2, GROUND_Y - 24, 6, 31);
        if (bt.right !== 'none') drawWorldTorch(ctx, x2 + 1, GROUND_Y - 27, t, brSeed + 9, 'cresset', bt.right === 'unlit');
      }
    } else if (levelId === 4) {
      // Firth coastal arched cut-stone bridge with piers + varied lit/unlit storm lanterns
      ctx.fillStyle = '#334155';
      ctx.fillRect(x1, GROUND_Y, spanW, 12);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(x1, GROUND_Y, spanW, 4);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(x1, GROUND_Y - 9, spanW, 2);
      for (let lx = 6; lx < spanW - 4; lx += 16) {
        ctx.fillStyle = '#334155';
        ctx.fillRect(x1 + lx, GROUND_Y - 7, 3, 8);
      }
      for (let lx = 14; lx < spanW - 14; lx += 48) {
        const ax = x1 + lx;
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(ax, GROUND_Y + 12, 12, h - GROUND_Y - 12);
        ctx.fillStyle = '#334155';
        ctx.fillRect(ax - 12, GROUND_Y + 12, 12, 5);
      }
      if (side !== 'right') {
        ctx.fillStyle = '#475569';
        ctx.fillRect(x1 - 4, GROUND_Y - 22, 6, 34);
        if (bt.left !== 'none') drawWorldTorch(ctx, x1 + 4, GROUND_Y - 15, t, brSeed + 4, 'lantern', bt.left === 'unlit');
      }
      if (side !== 'left') {
        ctx.fillStyle = '#475569';
        ctx.fillRect(x2 - 2, GROUND_Y - 22, 6, 34);
        if (bt.right !== 'none') drawWorldTorch(ctx, x2 - 4, GROUND_Y - 15, t, brSeed + 8, 'lantern', bt.right === 'unlit');
      }
    } else if (levelId === 5) {
      // 17th-century Old Town arched stone wynd-overpass with ashlar parapet & varied lit/unlit iron cressets
      ctx.fillStyle = '#2d1e23';
      ctx.fillRect(x1, GROUND_Y, spanW, 13);
      ctx.fillStyle = '#4a3239';
      ctx.fillRect(x1, GROUND_Y, spanW, 4);
      // Stone masonry joints on overpass beam
      ctx.fillStyle = '#180f13';
      for (let lx = 8; lx < spanW - 4; lx += 16) {
        ctx.fillRect(x1 + lx, GROUND_Y, 2, 12);
      }
      // Low carved stone parapet & short weathered balustrade
      ctx.fillStyle = '#573c44';
      ctx.fillRect(x1, GROUND_Y - 11, spanW, 3);
      for (let lx = 4; lx < spanW - 3; lx += 12) {
        ctx.fillStyle = '#3d282f';
        ctx.fillRect(x1 + lx, GROUND_Y - 8, 4, 8);
      }
      if (side !== 'right') {
        ctx.fillStyle = '#3f2a31';
        ctx.fillRect(x1 - 5, GROUND_Y - 19, 8, 31);
        if (bt.left !== 'none') drawWorldTorch(ctx, x1 - 1, GROUND_Y - 23, t, brSeed + 1, 'cresset', bt.left === 'unlit');
      }
      if (side !== 'left') {
        ctx.fillStyle = '#3f2a31';
        ctx.fillRect(x2 - 3, GROUND_Y - 19, 8, 31);
        if (bt.right !== 'none') drawWorldTorch(ctx, x2 + 1, GROUND_Y - 23, t, brSeed + 5, 'cresset', bt.right === 'unlit');
      }
    } else if (levelId === 6) {
      // Stage VI St. Giles Cloister dressed stone causeway & iron lantern posts
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(x1, GROUND_Y, spanW, 12);
      ctx.fillStyle = '#475569';
      ctx.fillRect(x1, GROUND_Y, spanW, 4);
      ctx.fillStyle = '#0f172a';
      for (let lx = 8; lx < spanW - 4; lx += 18) {
        ctx.fillRect(x1 + lx, GROUND_Y, 2, 11);
      }
      ctx.fillStyle = '#64748b';
      ctx.fillRect(x1, GROUND_Y - 10, spanW, 3);
      for (let lx = 6; lx < spanW - 4; lx += 14) {
        ctx.fillStyle = '#334155';
        ctx.fillRect(x1 + lx, GROUND_Y - 7, 4, 7);
      }
      if (side !== 'right') {
        ctx.fillStyle = '#334155';
        ctx.fillRect(x1 - 5, GROUND_Y - 19, 8, 30);
        if (bt.left !== 'none') drawWorldTorch(ctx, x1 - 1, GROUND_Y - 23, t, brSeed + 2, 'lantern', bt.left === 'unlit');
      }
      if (side !== 'left') {
        ctx.fillStyle = '#334155';
        ctx.fillRect(x2 - 3, GROUND_Y - 19, 8, 30);
        if (bt.right !== 'none') drawWorldTorch(ctx, x2 + 1, GROUND_Y - 23, t, brSeed + 6, 'lantern', bt.right === 'unlit');
      }
    } else {
      // Stage VII ossuary bone-rib causeway & varied lit/extinguished emerald bone-sconces
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(x1, GROUND_Y + 2, spanW, 7);
      ctx.fillStyle = '#2e1065';
      ctx.fillRect(x1, GROUND_Y, spanW, 6);
      for (let lx = 1; lx < spanW - 2; lx += 10) {
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(x1 + lx, GROUND_Y - 2, Math.min(8, spanW - lx), 4);
        ctx.fillStyle = '#475569';
        ctx.fillRect(x1 + lx + 2, GROUND_Y + 8, 3, 12);
      }
      if (side !== 'right') {
        ctx.fillStyle = '#334155';
        ctx.fillRect(x1 - 4, GROUND_Y - 14, 6, 18);
        if (bt.left !== 'none') drawWorldTorch(ctx, x1 - 1, GROUND_Y - 18, t, brSeed + 3, 'bonesconce', bt.left === 'unlit');
      }
      if (side !== 'left') {
        ctx.fillStyle = '#334155';
        ctx.fillRect(x2 - 2, GROUND_Y - 14, 6, 18);
        if (bt.right !== 'none') drawWorldTorch(ctx, x2 + 1, GROUND_Y - 18, t, brSeed + 7, 'bonesconce', bt.right === 'unlit');
      }
    }
  }

  const PIT_EDGE_PALETTES = {
    1: { stone: '#243754', stoneDark: '#121e33', ledge: '#17233a', shade: '#0a101d', rim: '#16a34a', mist: 'rgba(34, 211, 238, 0.16)', abutCap: '#64748b', abutBlock: '#334155', abutBase: '#1e293b', abutMortar: '#090f1c' },
    2: { stone: '#3f2718', stoneDark: '#23140b', ledge: '#2b190e', shade: '#140a05', rim: '#ea580c', mist: 'rgba(249, 115, 22, 0.2)', abutCap: '#78716c', abutBlock: '#44403c', abutBase: '#292524', abutMortar: '#140c08' },
    3: { stone: '#1e3a2f', stoneDark: '#0f221b', ledge: '#142c22', shade: '#07130d', rim: '#22c55e', mist: 'rgba(74, 222, 128, 0.2)', abutCap: '#64748b', abutBlock: '#334155', abutBase: '#1e293b', abutMortar: '#08120e' },
    4: { stone: '#274060', stoneDark: '#15253a', ledge: '#1a2d45', shade: '#09111d', rim: '#38bdf8', mist: 'rgba(56, 189, 248, 0.22)', abutCap: '#94a3b8', abutBlock: '#475569', abutBase: '#1e3a5f', abutMortar: '#091322' },
    5: { stone: '#3f1d2b', stoneDark: '#230d17', ledge: '#29121c', shade: '#12060b', rim: '#fb7185', mist: 'rgba(244, 63, 94, 0.2)', abutCap: '#71717a', abutBlock: '#3f3f46', abutBase: '#27272a', abutMortar: '#11070b' },
    6: { stone: '#2a3752', stoneDark: '#162033', ledge: '#1b263d', shade: '#090e1c', rim: '#fbbf24', mist: 'rgba(251, 191, 36, 0.18)', abutCap: '#94a3b8', abutBlock: '#475569', abutBase: '#1e293b', abutMortar: '#090e1c' },
    7: { stone: '#1b3a2c', stoneDark: '#0e2119', ledge: '#122a1f', shade: '#06120d', rim: '#34d399', mist: 'rgba(0, 230, 118, 0.2)', abutCap: '#64748b', abutBlock: '#334155', abutBase: '#0f172a', abutMortar: '#050b09' }
  };

  /** Render chasm abysses with dressed stone abutments under bridges and minimalist stepped cliffs elsewhere. */
  function drawStagePits(ctx, w, h, camX, pits, levelId, bridges = []) {
    const pal = PIT_EDGE_PALETTES[levelId] || PIT_EDGE_PALETTES[1];
    const rockSteps = [
      [16, 30, 5],
      [30, 48, 8],
      [48, 68, 6],
      [68, h - GROUND_Y, 9]
    ];
    for (const pit of pits) {
      const pxX = Math.round(pit.x - camX);
      if (pxX + pit.w < -24 || pxX > w + 24) continue;

      ctx.fillStyle = '#02040a';
      ctx.fillRect(pxX, GROUND_Y, pit.w, h - GROUND_Y);
      ctx.fillStyle = pal.mist;
      ctx.fillRect(pxX, h - 18, pit.w, 18);

      const hasBridge = bridges.some((br) => br.x < pit.x + pit.w && br.x + br.w > pit.x);

      for (const inwardDir of [1, -1]) {
        const edgeX = inwardDir > 0 ? pxX : pxX + pit.w;
        if (hasBridge) {
          // Clean engineered cut-stone abutment retaining wall even when bridge span itself is broken
          const ax = inwardDir > 0 ? edgeX - 14 : edgeX;
          ctx.fillStyle = pal.abutCap;
          ctx.fillRect(ax - 1, GROUND_Y - 1, 16, 5);
          ctx.fillStyle = pal.abutBase;
          ctx.fillRect(ax, GROUND_Y + 4, 14, h - GROUND_Y - 4);
          for (let ry = GROUND_Y + 4; ry < h; ry += 12) {
            ctx.fillStyle = pal.abutMortar;
            ctx.fillRect(ax, ry, 14, 1);
            ctx.fillStyle = pal.abutBlock;
            ctx.fillRect(ax + (inwardDir > 0 ? 10 : 1), ry + 1, 3, Math.min(10, h - ry - 1));
            ctx.fillStyle = pal.abutMortar;
            ctx.fillRect(ax + 6, ry + 1, 1, Math.min(10, h - ry - 1));
          }
          continue;
        }

        // Unbridged open chasm: chipped top capstone + subtle turf rim + stepped rocky strata
        ctx.fillStyle = '#02040a';
        ctx.fillRect(inwardDir > 0 ? edgeX - 2 : edgeX - 1, GROUND_Y, 3, 2);
        const bevelX = inwardDir > 0 ? edgeX - 4 : edgeX;
        ctx.fillStyle = pal.stone;
        ctx.fillRect(bevelX, GROUND_Y + 2, 4, 14);
        ctx.fillStyle = pal.stoneDark;
        ctx.fillRect(inwardDir > 0 ? bevelX + 2 : bevelX, GROUND_Y + 3, 2, 13);
        ctx.fillStyle = pal.rim;
        ctx.fillRect(inwardDir > 0 ? edgeX - 3 : edgeX, GROUND_Y + 1, 3, 2);

        for (const [sy0, sy1, sw] of rockSteps) {
          const sh = sy1 - sy0;
          if (sh <= 0) continue;
          ctx.fillStyle = '#02040a';
          ctx.fillRect(inwardDir > 0 ? edgeX - sw : edgeX - 1, GROUND_Y + sy0, sw + 1, sh);
          ctx.fillStyle = pal.shade;
          ctx.fillRect(inwardDir > 0 ? edgeX - sw - 5 : edgeX + sw - 2, GROUND_Y + sy0, 7, sh);
          ctx.fillStyle = pal.ledge;
          ctx.fillRect(inwardDir > 0 ? edgeX - sw - 3 : edgeX + sw - 1, GROUND_Y + sy0, 4, Math.min(4, sh));
        }
      }
    }
  }

  const FLORA_PALETTES = {
    1: { dark: '#064e3b', mid: '#0f766e', hi: '#16a34a', bloom: '#a855f7', tip: '#67e8f9' },
    2: { dark: '#292524', mid: '#3f2e1f', hi: '#65492c', bloom: '#ea580c', tip: '#fdba74' },
    3: { dark: '#052e16', mid: '#14532d', hi: '#16a34a', bloom: '#4ade80', tip: '#bbf7d0' },
    4: { dark: '#0f2933', mid: '#154454', hi: '#0d7480', bloom: '#38bdf8', tip: '#bae6fd' },
    5: { dark: '#271319', mid: '#3f1d28', hi: '#5c2436', bloom: '#fb7185', tip: '#fda4af' },
    6: { dark: '#0f1c2e', mid: '#1e3a5f', hi: '#3b82f6', bloom: '#fbbf24', tip: '#fef08a' },
    7: { dark: '#042f2e', mid: '#065f46', hi: '#10b981', bloom: '#34d399', tip: '#a7f3d0' }
  };

  function drawFloraSprite(ctx, sx, sy, kind, pal, overhangDir = 0) {
    if (kind === 0) {
      // Mossy Fern (with optional small hanging frond over edge)
      ctx.fillStyle = pal.dark;
      ctx.fillRect(sx - 1, sy - 5, 2, 5);
      ctx.fillStyle = pal.mid;
      ctx.fillRect(sx - 5, sy - 3, 4, 1);
      ctx.fillRect(sx + 1, sy - 4, 4, 1);
      ctx.fillStyle = pal.hi;
      ctx.fillRect(sx - 3, sy - 7, 2, 2);
      ctx.fillRect(sx + 1, sy - 8, 2, 2);
      if (overhangDir !== 0) {
        ctx.fillStyle = pal.mid;
        ctx.fillRect(sx + overhangDir * 2, sy, 2, 4);
        ctx.fillStyle = pal.dark;
        ctx.fillRect(sx + overhangDir * 3, sy + 4, 1, 3);
      }
    } else if (kind === 1) {
      // Scottish Heather / Bloom sprig
      ctx.fillStyle = pal.dark;
      ctx.fillRect(sx - 2, sy - 6, 4, 6);
      ctx.fillStyle = pal.hi;
      ctx.fillRect(sx - 4, sy - 4, 8, 3);
      ctx.fillStyle = pal.bloom;
      ctx.fillRect(sx - 3, sy - 6, 1, 2);
      ctx.fillRect(sx, sy - 8, 2, 2);
      ctx.fillRect(sx + 2, sy - 5, 1, 2);
    } else if (kind === 2) {
      // Slender Reeds
      ctx.fillStyle = pal.hi;
      ctx.fillRect(sx - 3, sy - 8, 1, 8);
      ctx.fillRect(sx, sy - 12, 1, 12);
      ctx.fillRect(sx + 3, sy - 10, 1, 10);
      ctx.fillStyle = pal.tip;
      ctx.fillRect(sx, sy - 12, 2, 2);
      ctx.fillRect(sx + 3, sy - 10, 2, 2);
    } else {
      // Overhanging Creeping Bramble / Hanging Vine (drapes down past lip)
      ctx.fillStyle = pal.dark;
      ctx.fillRect(sx - 5, sy - 2, 10, 2);
      ctx.fillStyle = pal.mid;
      ctx.fillRect(sx - 3, sy - 4, 3, 2);
      ctx.fillRect(sx + 1, sy - 3, 3, 2);
      ctx.fillStyle = pal.hi;
      ctx.fillRect(sx - 1, sy, 2, 5);
      ctx.fillRect(sx + (overhangDir || 1) * 2, sy + 2, 1, 6);
      ctx.fillStyle = pal.dark;
      ctx.fillRect(sx, sy + 5, 1, 4);
    }
  }

  /** Render sparse, muted floor & platform vegetation with natural overhanging sprigs. */
  function drawStageFlora(ctx, w, camX, level, platforms, pits) {
    const id = level.id || 1;
    const pal = FLORA_PALETTES[id] || FLORA_PALETTES[1];
    const bridges = level.bridges || [];
    const maxLen = level.stageLength || 5200;

    // 1. Sparse Ground Flora (~240px apart, skipping pits & bridge decks)
    for (let wx = 195; wx < maxLen - 160; wx += 235) {
      const hash = ((wx * 2654435761) >>> 0) % 100;
      if (hash < 22) continue;
      const fx = wx + ((hash % 41) - 20);
      const sx = Math.round(fx - camX);
      if (sx < -20 || sx > w + 20) continue;
      if (pits.some((pt) => fx >= pt.x - 16 && fx <= pt.x + pt.w + 16)) continue;
      if (bridges.some((br) => fx >= br.x - 12 && fx <= br.x + br.w + 12)) continue;
      // Sparse creeping vines overhang the top stone lip every few tufts
      const kind = hash % 4;
      const overhangDir = kind === 3 || hash > 72 ? (hash % 2 === 0 ? 1 : -1) : 0;
      drawFloraSprite(ctx, sx, GROUND_Y + 1, kind, pal, overhangDir);
    }

    // 2. Sparse Platform Flora (on ~40% of elevated platforms, perched & overhanging near edges)
    platforms.forEach((plat, idx) => {
      if (idx % 3 !== 0 && idx % 5 !== 2) return;
      const onRightEdge = idx % 2 === 1;
      const px = onRightEdge ? plat.x + plat.w - 14 : plat.x + 14;
      const sx = Math.round(px - camX);
      if (sx < -24 || sx > w + 24) return;
      const sy = Math.round(plat.y);
      // Alternate trailing bramble vine vs edge fern so platforms get delicate hanging silhouettes
      const kind = idx % 2 === 0 ? 3 : 0;
      drawFloraSprite(ctx, sx, sy + 1, kind, pal, onRightEdge ? 1 : -1);
    });
  }

  /** Render stage-themed intact and broken chasm bridges from level.bridges. */
  function drawStageBridges(ctx, w, h, camX, level, t = 0) {
    const bridges = level.bridges || [];
    const accent = (level.palette && level.palette.accentColor) || '#4dd0e1';
    for (let bi = 0; bi < bridges.length; bi++) {
      const br = bridges[bi];
      const bx = Math.round(br.x - camX);
      if (bx + br.w < -40 || bx > w + 40) continue;
      if (br.brokenGap) {
        drawBridgeSpan(ctx, bx, bx + br.brokenGap.offset, 'left', level.id, h, accent, t, bi * 13);
        drawBridgeSpan(ctx, bx + br.brokenGap.offset + br.brokenGap.w, bx + br.w, 'right', level.id, h, accent, t, bi * 13 + 7);
      } else {
        drawBridgeSpan(ctx, bx, bx + br.w, 'full', level.id, h, accent, t, bi * 13);
      }
    }
  }

  const FG_SIL_CACHE = new Map();

  /** Build a sparse, randomized shadowy silhouette strip across 1440px for subtle 1.35x foreground depth. */
  function buildForegroundSilhouetteTile(level) {
    const tileW = 1440;
    const tileH = 34;
    const { c, ctx } = makeCanvas(tileW, tileH);
    const id = level.id || 1;
    // Deep muted environment-matched shadows with subtle dusk contour
    const palettes = {
      1: { shadow: '#03060d', soft: '#070e1b' },
      2: { shadow: '#0a0403', soft: '#140806' },
      3: { shadow: '#020906', soft: '#06130e' },
      4: { shadow: '#030712', soft: '#071020' },
      5: { shadow: '#090306', soft: '#12060b' },
      6: { shadow: '#030107', soft: '#080310' }
    };
    const pal = palettes[id] || palettes[1];

    // Subtle thin base line along bottom edge
    ctx.fillStyle = pal.shadow;
    ctx.fillRect(0, tileH - 3, tileW, 3);

    // Seeded irregular spacing: only ~3-4 varied shadows across 1440px ("less is more")
    let seed = (id * 7919 + 313) >>> 0;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const placements = [];
    let cx = 110 + Math.round(rand() * 190);
    while (cx < tileW - 110) {
      placements.push({
        x: cx,
        variant: Math.floor(rand() * 3),
        hScale: 0.78 + rand() * 0.36
      });
      cx += 290 + Math.round(rand() * 240);
    }

    placements.forEach(({ x, variant, hScale }) => {
      const sh = (base) => Math.round(base * hScale);
      ctx.fillStyle = pal.shadow;
      if (id === 1) {
        if (variant === 0) {
          const th = sh(22);
          ctx.fillRect(x, tileH - th, 14, th);
          ctx.fillRect(x + 2, tileH - th - 3, 10, 3);
        } else if (variant === 1) {
          const th = sh(28);
          ctx.fillRect(x + 8, tileH - th, 4, th);
          ctx.fillRect(x + 2, tileH - th + 6, 16, 4);
        } else {
          ctx.fillRect(x, tileH - sh(14), 11, sh(14));
          ctx.fillStyle = pal.soft;
          ctx.fillRect(x, tileH - sh(14), 11, 1);
        }
      } else if (id === 2) {
        if (variant === 0) {
          ctx.fillRect(x, tileH - sh(19), 17, sh(19));
          ctx.fillStyle = pal.soft;
          ctx.fillRect(x + 2, tileH - sh(19), 13, 1);
        } else if (variant === 1) {
          const s = sh(22);
          ctx.fillRect(x, tileH - s, s, s);
          ctx.fillStyle = pal.soft;
          ctx.fillRect(x + Math.floor(s / 2) - 1, tileH - s + 2, 2, s - 4);
          ctx.fillRect(x + 2, tileH - Math.floor(s / 2) - 1, s - 4, 2);
        } else {
          ctx.fillRect(x, tileH - sh(13), 26, sh(13));
        }
      } else if (id === 3) {
        if (variant === 0) {
          ctx.beginPath();
          ctx.moveTo(x, tileH);
          ctx.lineTo(x + 10, tileH - sh(24));
          ctx.lineTo(x + 20, tileH);
          ctx.fill();
        } else if (variant === 1) {
          ctx.fillRect(x, tileH - sh(22), 11, sh(22));
        } else {
          ctx.fillRect(x, tileH - 10, 22, 10);
          ctx.beginPath();
          ctx.moveTo(x + 14, tileH);
          ctx.lineTo(x + 21, tileH - sh(18));
          ctx.lineTo(x + 28, tileH);
          ctx.fill();
        }
      } else if (id === 4) {
        if (variant === 0) {
          ctx.beginPath();
          ctx.moveTo(x, tileH);
          ctx.lineTo(x + 9, tileH - sh(20));
          ctx.lineTo(x + 22, tileH - sh(13));
          ctx.lineTo(x + 31, tileH);
          ctx.fill();
        } else {
          ctx.fillRect(x, tileH - sh(16), 9, sh(16));
        }
      } else if (id === 5) {
        if (variant === 0) {
          ctx.fillRect(x, tileH - 13, 30, 13);
          for (let sp = x + 4; sp < x + 28; sp += 9) ctx.fillRect(sp, tileH - sh(20), 2, sh(7));
        } else {
          ctx.fillRect(x, tileH - sh(16), 18, sh(16));
        }
      } else {
        if (variant === 0) {
          ctx.fillRect(x, tileH - sh(13), 13, sh(13));
          ctx.fillRect(x + 11, tileH - sh(16), 13, sh(16));
        } else if (variant === 1) {
          ctx.fillRect(x, tileH - sh(26), 5, sh(26));
        } else {
          ctx.fillRect(x, tileH - sh(12), 20, sh(12));
        }
      }
    });
    return c;
  }

  /** Blit 1.35x subtle shadow silhouette foreground strip below action plane. */
  function drawBottomForegroundLayer(ctx, w, h, camX, level) {
    if (!FG_SIL_CACHE.has(level.id)) {
      FG_SIL_CACHE.set(level.id, buildForegroundSilhouetteTile(level));
    }
    const tile = FG_SIL_CACHE.get(level.id);
    const ox = -mod(Math.round(camX * 1.35), tile.width);
    const fy = h - tile.height;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = 0.54;
    for (let x = ox; x < w; x += tile.width) {
      ctx.drawImage(tile, x, fy);
    }
    ctx.restore();
  }

  const STAGE2_SMOKE_SOURCES = [
    { x: 106, y: 188, size: 1, flameX: 62, flameY: 222 },
    { x: 180, y: 144, size: 1.15 },
    { x: 361, y: 112, size: 0.9 },
    { x: 586, y: 160, size: 1.2, flameX: 534, flameY: 194 },
    { x: 670, y: 198, size: 1 }
  ];
  const STAGE2_TORCH_ANCHORS = [199, 399, 599, 799].map((ax, i) => ({ x: ax, y: GROUND_Y - 68, seed: 20 + i * 11 }));
  const STAGE4_TORCH_ANCHORS = [45, 245, 445, 645].map((ax, i) => ({ x: ax, y: GROUND_Y - 76, seed: 40 + i * 13 }));
  const STAGE5_TORCH_ANCHORS = [50, 250, 450, 650].map((ax, i) => ({ x: ax, y: GROUND_Y - 54, seed: 50 + i * 17 }));
  const STAGE6_TORCH_ANCHORS = [99, 299, 499, 699].map((ax, i) => ({ x: ax, y: GROUND_Y - 62, seed: 60 + i * 17 }));
  const STAGE7_TORCH_ANCHORS = [123, 323, 523, 723].map((ax, i) => ({ x: ax, y: GROUND_Y - 54, seed: 70 + i * 19 }));

  function drawStage2TorchPost(c2, px, py) {
    c2.fillStyle = '#0f172a';
    c2.fillRect(Math.round(px) - 2, Math.round(py) + 4, 4, GROUND_Y - Math.round(py) - 4);
  }
  function drawStage4LampPost(c2, px, py) {
    c2.fillStyle = '#0f172a';
    c2.fillRect(Math.round(px) - 2, Math.round(py) - 8, 5, GROUND_Y - Math.round(py) + 8);
  }
  function drawStage5TorchBracket(c2, px, py) {
    c2.fillStyle = '#0f172a';
    c2.fillRect(Math.round(px) - 6, Math.round(py) + 4, 7, 3);
  }

  function drawStageBackground(ctx, w, h, camX, level, t, platformsOverride, pitsOverride) {
    if (level.id === 1) {
      drawStage1Background(ctx, w, h, camX, level, t, platformsOverride, pitsOverride);
      return;
    }
    const L = getStageLayers(level.id);
    if (!L.act2Mid) {
      L.act2Mid = buildAct2MidLayer(level.id);
    }
    const zoneBlend = getZoneBlend(camX, w, level);
    ctx.save();
    ctx.imageSmoothingEnabled = false;

    blitTiledLayer(ctx, L.sky, camX * 0.02);
    if (zoneBlend > 0.01 && ACT2_SKY_GLAZE[level.id]) {
      ctx.globalAlpha = zoneBlend;
      ctx.fillStyle = ACT2_SKY_GLAZE[level.id];
      ctx.fillRect(0, 0, w, GROUND_Y);
      ctx.globalAlpha = 1;
    }
    if (L.cloudsFar) blitTiledLayer(ctx, L.cloudsFar, camX * 0.022 + t * 2.4);
    if (L.cloudsNear) blitTiledLayer(ctx, L.cloudsNear, camX * 0.044 + t * 6.2);
    blitTiledLayer(ctx, L.far, camX * 0.05);
    if (zoneBlend < 0.99) {
      ctx.globalAlpha = 1 - zoneBlend;
      blitTiledLayer(ctx, L.mid, camX * 0.11);
    }
    if (zoneBlend > 0.01 && L.act2Mid) {
      ctx.globalAlpha = zoneBlend;
      blitTiledLayer(ctx, L.act2Mid, camX * 0.11);
    }
    ctx.globalAlpha = 1;

    // Stage II: 8-bit rising chimney & burning-roof smoke plumes (0.11x behind near walls)
    if (level.id === 2) {
      const smokeScroll = mod(Math.round(camX * 0.11), LAYER_W);
      for (let tileOff = -smokeScroll; tileOff < w + LAYER_W; tileOff += LAYER_W) {
        for (let si = 0; si < STAGE2_SMOKE_SOURCES.length; si++) {
          const src = STAGE2_SMOKE_SOURCES[si];
          const baseX = tileOff + src.x;
          if (baseX < -90 || baseX > w + 90) continue;

          // Subtle stepped pixel roof fire tongues on blazing cottages
          if (src.flameX !== undefined) {
            const fx = tileOff + src.flameX;
            const ff = Math.floor(t * 9 + si * 3) % 3;
            ctx.fillStyle = '#ea580c';
            ctx.fillRect(fx - 8, src.flameY - 8 - ff * 2, 16, 10 + ff * 2);
            ctx.fillStyle = '#fb923c';
            ctx.fillRect(fx - 5, src.flameY - 12 - ff * 2, 10, 9);
            ctx.fillStyle = '#fde047';
            ctx.fillRect(fx - 2 + (ff % 2), src.flameY - 9 - ff, 4, 5);
          }

          // Rising diagonal 8-bit smoke puffs drifting up and leftward into night sky
          for (let p = 0; p < 7; p++) {
            const cycle = ((t * 0.24 + si * 0.27 + p / 7) % 1);
            const rise = cycle * 138;
            const driftX = -cycle * 44 + Math.sin(t * 1.8 + p * 1.4 + si) * (4 + cycle * 10);
            const px = Math.round(baseX + driftX);
            const py = Math.round(src.y - rise);
            const alpha = Math.sin(cycle * Math.PI) * 0.46;
            if (alpha <= 0.03) continue;
            const pw = Math.round((8 + cycle * 20) * src.size);
            const ph = Math.round((6 + cycle * 11) * src.size);
            ctx.fillStyle = `rgba(24, 15, 14, ${alpha.toFixed(3)})`;
            ctx.fillRect(px - (pw >> 1), py - (ph >> 1), pw, ph);
            ctx.fillStyle = `rgba(68, 48, 44, ${(alpha * 0.72).toFixed(3)})`;
            ctx.fillRect(px - (pw >> 2), py - (ph >> 2) - 1, Math.max(4, pw >> 1), Math.max(3, ph >> 1));
          }
        }
      }
    }

    blitTiledLayer(ctx, L.near, camX * 0.21);

    // Sparse, non-repetitive 8-bit torches/lanterns mounted cleanly with their iron posts/brackets
    if (level.id === 2) {
      drawTiledTorchAnchors(ctx, w, camX, 0.21, STAGE2_TORCH_ANCHORS, t, 'cresset', 2, drawStage2TorchPost);
    } else if (level.id === 4) {
      drawTiledTorchAnchors(ctx, w, camX, 0.21, STAGE4_TORCH_ANCHORS, t, 'lantern', 4, drawStage4LampPost);
    } else if (level.id === 5) {
      drawTiledTorchAnchors(ctx, w, camX, 0.21, STAGE5_TORCH_ANCHORS, t, 'cresset', 5, drawStage5TorchBracket);
    } else if (level.id === 6) {
      drawTiledTorchAnchors(ctx, w, camX, 0.21, STAGE6_TORCH_ANCHORS, t, 'lantern', 4);
    } else if (level.id === 7) {
      drawTiledTorchAnchors(ctx, w, camX, 0.21, STAGE7_TORCH_ANCHORS, t, 'bonesconce', 6);
    }

    // Stage IV occasional lightning flash
    if (level.id === 4 && Math.sin(t * 1.7) > 0.96) {
      ctx.fillStyle = 'rgba(224, 242, 254, 0.22)';
      ctx.fillRect(0, 0, w, GROUND_Y);
    }

    blitTiledLayer(ctx, L.ground, camX, GROUND_Y);

    const pits = pitsOverride || level.pits || [];
    drawStagePits(ctx, w, h, camX, pits, level.id || 1, level.bridges || []);
    drawStageBridges(ctx, w, h, camX, level, t);

    const platforms = platformsOverride || level.platforms || [];
    for (const plat of platforms) {
      const sx = Math.round(plat.x - camX);
      if (sx + plat.w < -20 || sx > w + 20) continue;
      if (!L.platCache.has(plat.w)) {
        L.platCache.set(plat.w, buildPlatformTile(plat.w, level.id));
      }
      ctx.drawImage(L.platCache.get(plat.w), sx, Math.round(plat.y));
    }

    drawStageFlora(ctx, w, camX, level, platforms, pits);
    ctx.restore();
  }

  function drawStageForeground(ctx, w, h, camX, level, t) {
    if (level.id === 1) {
      drawStage1Foreground(ctx, w, h, camX, level, t);
      return;
    }
    ctx.save();
    if (level.id === 2) {
      // Drifting 8-bit village smoke wisps + unsynchronized rising Crossmoor burning embers
      drawOrganicParticles(ctx, w, h, camX, t, {
        count: 14,
        seed: 207,
        parallax: 0.44,
        vxBase: -24,
        vxVar: 16,
        vyBase: -26,
        vyVar: 14,
        swayAmp: 18,
        swayFreq: 1.2,
        topY: 16,
        bottomY: GROUND_Y - 24,
        colors: ['rgba(28, 18, 17, 0.42)', 'rgba(68, 52, 48, 0.34)', 'rgba(100, 82, 76, 0.26)'],
        sizes: [[12, 6], [16, 8], [10, 5]],
        alpha: 0.65
      });
      drawOrganicParticles(ctx, w, h, camX, t, {
        count: 22,
        seed: 211,
        parallax: 0.56,
        vxBase: 8,
        vxVar: 16,
        vyBase: -38,
        vyVar: 22,
        swayAmp: 18,
        swayFreq: 1.9,
        topY: 40,
        bottomY: h,
        colors: ['#fb923c', '#fde047', '#f97316'],
        sizes: [[2, 2], [2, 1], [1, 1]],
        alpha: 0.85
      });
    } else if (level.id === 3) {
      // Unsynchronized emerald bog fireflies & drifting mist spores
      drawOrganicParticles(ctx, w, h, camX, t, {
        count: 18,
        seed: 317,
        parallax: 0.54,
        vxBase: -6,
        vxVar: 12,
        vyBase: -10,
        vyVar: 14,
        swayAmp: 22,
        swayFreq: 1.4,
        topY: 100,
        bottomY: GROUND_Y - 14,
        colors: ['#69f0ae', '#34d399', '#a7f3d0'],
        sizes: [[2, 2], [3, 2], [2, 1]],
        alpha: 0.72
      });
    } else if (level.id === 4) {
      // Varied-speed driving diagonal pixel rain (broken up via per-drop hashes)
      drawOrganicParticles(ctx, w, h, camX, t, {
        count: 46,
        seed: 421,
        parallax: 0.54,
        vxBase: -225,
        vxVar: 45,
        vyBase: 510,
        vyVar: 95,
        swayAmp: 4,
        swayFreq: 0.8,
        topY: 0,
        bottomY: h,
        colors: ['rgba(186, 230, 253, 0.52)', 'rgba(125, 211, 252, 0.36)'],
        sizes: [[2, 9], [1, 7], [2, 11]],
        alpha: 0.78
      });
    } else if (level.id === 5) {
      // Warm-dark Old Town Edinburgh hearth haze + organic drifting chimney ash + sporadic sparks
      ctx.fillStyle = 'rgba(153, 27, 27, 0.08)';
      ctx.fillRect(0, GROUND_Y - 24, w, 24);
      drawOrganicParticles(ctx, w, h, camX, t, {
        count: 20,
        seed: 523,
        parallax: 0.52,
        vxBase: -18,
        vxVar: 18,
        vyBase: 22,
        vyVar: 16,
        swayAmp: 16,
        swayFreq: 1.5,
        topY: 0,
        bottomY: h,
        colors: ['#cbd5e1', '#94a3b8', '#64748b'],
        sizes: [[2, 1], [1, 1], [2, 2]],
        alpha: 0.48
      });
      drawOrganicParticles(ctx, w, h, camX, t, {
        count: 10,
        seed: 587,
        parallax: 0.60,
        vxBase: 10,
        vxVar: 14,
        vyBase: -32,
        vyVar: 18,
        swayAmp: 14,
        swayFreq: 2.2,
        topY: 120,
        bottomY: GROUND_Y + 12,
        colors: ['#fb923c', '#f59e0b'],
        sizes: [[2, 2], [1, 1]],
        alpha: 0.75
      });
    } else if (level.id === 6) {
      // Cathedral Bell-Cloister golden candle motes & chill sanctuary mist
      drawOrganicParticles(ctx, w, h, camX, t, {
        count: 16,
        seed: 617,
        parallax: 0.54,
        vxBase: 4,
        vxVar: 10,
        vyBase: -24,
        vyVar: 14,
        swayAmp: 12,
        swayFreq: 1.5,
        topY: 60,
        bottomY: GROUND_Y + 12,
        colors: ['#fde047', '#fbbf24', '#bae6fd'],
        sizes: [[2, 2], [1, 1]],
        alpha: 0.6
      });
    } else if (level.id === 7) {
      // Unsynchronized rising green soul-wisps
      drawOrganicParticles(ctx, w, h, camX, t, {
        count: 20,
        seed: 631,
        parallax: 0.56,
        vxBase: 2,
        vxVar: 10,
        vyBase: -28,
        vyVar: 16,
        swayAmp: 16,
        swayFreq: 1.7,
        topY: 48,
        bottomY: GROUND_Y + 16,
        colors: ['#00e676', '#34d399', '#a7f3d0'],
        sizes: [[2, 2], [3, 2], [2, 1]],
        alpha: 0.68
      });
    }
    const zb = getZoneBlend(camX, w, level);
    if (zb > 0.25) {
      drawOrganicParticles(ctx, w, h, camX, t, {
        count: 12,
        seed: 700 + (level.id || 2) * 19,
        parallax: 0.6,
        vxBase: level.id === 4 ? -150 : -14,
        vxVar: 16,
        vyBase: level.id === 4 ? 420 : 18,
        vyVar: 14,
        swayAmp: 14,
        swayFreq: 1.6,
        topY: 40,
        bottomY: GROUND_Y - 8,
        colors: level.id === 4 ? ['rgba(148, 163, 184, 0.42)', 'rgba(100, 116, 139, 0.35)'] : ['rgba(15, 23, 42, 0.52)', 'rgba(51, 65, 85, 0.42)'],
        sizes: level.id === 4 ? [[1, 8], [2, 10]] : [[2, 2], [3, 2]],
        alpha: 0.52 * zb
      });
    }
    ctx.restore();
    drawBottomForegroundLayer(ctx, w, h, camX, level);
  }

  return {
    drawStageBackground,
    drawStageForeground
  };
})();
