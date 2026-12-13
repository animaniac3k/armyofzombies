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
        ctx.fillStyle = '#164239';
        ctx.fillRect(mx, y, len, 3);
        ctx.fillStyle = '#28695a';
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
  // 16-BIT CONSOLE PIXEL ART PRIMITIVES (STAGE I OVERHAUL)
  // ==========================================================================
  const BAYER_4X4 = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5]
  ];
  const DITHER_PAT_CACHE = new Map();

  function getDitherPattern(ctx, colA, colB, level) {
    const lv = Math.max(0, Math.min(16, level | 0));
    const key = `${colA}|${colB}|${lv}`;
    if (!DITHER_PAT_CACHE.has(key)) {
      const { c, ctx: pctx } = makeCanvas(4, 4);
      pctx.fillStyle = colA;
      pctx.fillRect(0, 0, 4, 4);
      pctx.fillStyle = colB;
      for (let py = 0; py < 4; py++) {
        for (let px = 0; px < 4; px++) {
          if (BAYER_4X4[py][px] < lv) pctx.fillRect(px, py, 1, 1);
        }
      }
      DITHER_PAT_CACHE.set(key, c);
    }
    return ctx.createPattern(DITHER_PAT_CACHE.get(key), 'repeat');
  }

  /** Draw a Bayer-dithered horizontal gradient band for 16-bit skies & mist. */
  function fillDitherBand16(ctx, x, y, w, h, cols, stepPx = 1) {
    const n = cols.length - 1;
    if (n <= 0) {
      ctx.fillStyle = cols[0];
      ctx.fillRect(x, y, w, h);
      return;
    }
    for (let row = 0; row < h; row += stepPx) {
      const t = row / Math.max(1, h - 1);
      const seg = Math.min(n - 1, Math.floor(t * n));
      const local = t * n - seg;
      const lv = Math.round(local * 16);
      if (lv <= 0) {
        ctx.fillStyle = cols[seg];
      } else if (lv >= 16) {
        ctx.fillStyle = cols[seg + 1];
      } else {
        ctx.fillStyle = getDitherPattern(ctx, cols[seg], cols[seg + 1], lv);
      }
      ctx.fillRect(x, y + row, w, Math.min(stepPx, h - row));
    }
  }

  /** 16-bit staggered ashlar stone masonry with soft misty-slate bevels, subtle cracks & muted moss. */
  function drawAshlarWall16(ctx, x, y, w, h, pal, seed = 1, rowH = 10) {
    const rx = Math.round(x);
    const ry = Math.round(y);
    const rw = Math.round(w);
    const rh = Math.round(h);
    if (rw <= 0 || rh <= 0) return;

    ctx.fillStyle = pal.mortar || '#151f30';
    ctx.fillRect(rx, ry, rw, rh);

    const rows = Math.ceil(rh / rowH);
    for (let r = 0; r < rows; r++) {
      const by = ry + r * rowH;
      const bh = Math.min(rowH - 1, ry + rh - by);
      if (bh <= 1) continue;
      let bx = rx - ((r % 2) * 10);
      let colIdx = 0;
      while (bx < rx + rw) {
        const bwRaw = 16 + Math.floor(hash2(r * 17 + colIdx, seed) * 12);
        const startX = Math.max(rx, bx);
        const endX = Math.min(rx + rw, bx + bwRaw - 1);
        const bw = endX - startX;
        if (bw >= 3) {
          const tone = hash2(colIdx * 13 + r, seed + 29);
          const bodyCol = tone < 0.28 ? pal.dark : tone > 0.72 ? pal.light : pal.mid;
          ctx.fillStyle = bodyCol;
          ctx.fillRect(startX, by, bw, bh);

          // Softened, broken top ambient bevel (avoids harsh high-contrast grid lines)
          if (tone > 0.38) {
            ctx.fillStyle = tone > 0.62 ? (pal.rim || pal.light) : pal.light;
            ctx.fillRect(startX, by, Math.max(2, bw - 3), 1);
          }

          // Subtle bottom course shadow
          ctx.fillStyle = pal.dark;
          ctx.fillRect(startX, by + bh - 1, bw, 1);

          // Subtle pixel weathering / stone pit / muted moss
          if (tone > 0.84 && bw >= 8 && bh >= 5) {
            ctx.fillStyle = pal.mortar || '#151f30';
            ctx.fillRect(startX + 3, by + 2, 1, 2);
            ctx.fillRect(startX + 4, by + 3, 2, 1);
          } else if (tone < 0.16 && bw >= 6 && bh >= 5) {
            ctx.fillStyle = pal.mossDark || '#164239';
            ctx.fillRect(startX + 2, by + 1, Math.min(4, bw - 3), 2);
          }
        }
        bx += bwRaw;
        colIdx++;
      }
    }
    if (pal.rim) {
      ctx.fillStyle = pal.rim;
      ctx.fillRect(rx, ry, rw, 1);
    }
  }

  /** 16-bit dry-stone fieldstone dyke with fitted irregular cobbles & muted moss cushions. */
  function drawFieldstoneWall16(ctx, x, y, w, h, pal, seed = 1) {
    const rx = Math.round(x);
    const ry = Math.round(y);
    const rw = Math.round(w);
    const rh = Math.round(h);
    ctx.fillStyle = pal.mortar || '#141d2e';
    ctx.fillRect(rx, ry + 2, rw, rh - 2);

    const rowH = 9;
    const rows = Math.ceil((rh - 2) / rowH);
    for (let r = 0; r < rows; r++) {
      let cx = rx + ((r % 2) * 6);
      const cy = ry + 3 + r * rowH;
      let idx = 0;
      while (cx < rx + rw - 4) {
        const sw = 10 + Math.floor(hash2(idx + r * 13, seed) * 9);
        const sh = Math.min(rowH - 1, ry + rh - cy);
        const sx = cx;
        const maxW = Math.min(sw - 1, rx + rw - sx);
        if (maxW >= 5 && sh >= 4) {
          const hVal = hash2(idx * 7 + r, seed + 41);
          const body = hVal < 0.3 ? pal.dark : hVal > 0.7 ? pal.light : pal.mid;
          ctx.fillStyle = body;
          ctx.fillRect(sx + 1, cy, maxW - 2, sh);
          ctx.fillRect(sx, cy + 1, maxW, Math.max(1, sh - 2));
          // Softened top bevel highlight
          if (hVal > 0.35) {
            ctx.fillStyle = hVal > 0.58 ? pal.rim : pal.light;
            ctx.fillRect(sx + 1, cy, Math.max(2, maxW - 3), 1);
          }
          // Bottom shadow
          ctx.fillStyle = pal.dark;
          ctx.fillRect(sx + 1, cy + sh - 1, maxW - 2, 1);
        }
        cx += sw;
        idx++;
      }
    }

    // Irregular draped moss cushions along top cap
    for (let mx = rx + 2; mx < rx + rw - 6; mx += 7) {
      const m = hash2(mx, seed + 77);
      if (m > 0.34) {
        const mw = 6 + Math.floor(m * 8);
        ctx.fillStyle = pal.mossDark || '#164239';
        ctx.fillRect(mx, ry + 1, mw, 4);
        ctx.fillStyle = pal.mossMid || '#1f5448';
        ctx.fillRect(mx + 1, ry, mw - 2, 3);
        ctx.fillStyle = pal.mossLight || '#28695a';
        ctx.fillRect(mx + 2, ry, Math.max(2, mw - 5), 1);
      }
    }
  }

  /** 16-bit scalloped/coursed slate or timber shingle roof. */
  function drawShingledRoof16(ctx, xL, xR, yBase, yPeak, xPeakL, xPeakR, pal, seed = 5) {
    ctx.fillStyle = pal.base;
    ctx.beginPath();
    ctx.moveTo(xL, yBase);
    ctx.lineTo(xPeakL, yPeak);
    ctx.lineTo(xPeakR, yPeak);
    ctx.lineTo(xR, yBase);
    ctx.closePath();
    ctx.fill();

    const height = Math.max(1, yBase - yPeak);
    const courseH = 6;
    for (let dy = 3; dy < height; dy += courseH) {
      const t = dy / height;
      const rowY = Math.round(yPeak + dy);
      const lx = Math.round(xPeakL + (xL - xPeakL) * t);
      const rx = Math.round(xPeakR + (xR - xPeakR) * t);
      // Horizontal shingle course shadow
      ctx.fillStyle = pal.dark;
      ctx.fillRect(lx, rowY, Math.max(1, rx - lx), 1);
      // Individual shingle tabs & moonlight highlights
      let idx = 0;
      for (let sx = lx + ((dy % 12 === 3) ? 0 : 4); sx < rx - 3; sx += 8) {
        const sh = hash2(sx + dy, seed);
        if (sh > 0.55) {
          ctx.fillStyle = pal.light;
          ctx.fillRect(sx, rowY - 3, 5, 2);
        } else if (sh < 0.25) {
          ctx.fillStyle = pal.moss || '#065f46';
          ctx.fillRect(sx, rowY - 2, 4, 2);
        }
        ctx.fillStyle = pal.dark;
        ctx.fillRect(sx + 6, rowY - 4, 1, 4);
        idx++;
      }
    }
    // Left sunlit roof slope rim & ridge cap
    ctx.strokeStyle = pal.rim;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(xL, yBase);
    ctx.lineTo(xPeakL, yPeak);
    ctx.stroke();
    ctx.fillStyle = pal.rim;
    ctx.fillRect(Math.round(xPeakL), Math.round(yPeak) - 1, Math.max(2, Math.round(xPeakR - xPeakL)), 3);
  }

  const TREE_16BIT_PALS = [
    { barkDark: '#04080f', barkMid: '#0a1421', barkHi: '#16273d', leafDeep: '#030910', leafDark: '#06141f', leafMid: '#0b222d', leafLight: '#12333e', leafRim: '#1f4950' },
    { barkDark: '#03080c', barkMid: '#09161e', barkHi: '#132a33', leafDeep: '#03090d', leafDark: '#06161c', leafMid: '#0b272a', leafLight: '#103937', leafRim: '#1e524a' },
    { barkDark: '#040810', barkMid: '#0b1424', barkHi: '#172642', leafDeep: '#030812', leafDark: '#071224', leafMid: '#0f1f38', leafLight: '#162d4f', leafRim: '#274670' },
    { barkDark: '#03070b', barkMid: '#08111a', barkHi: '#11202c', leafDeep: '#02070c', leafDark: '#051017', leafMid: '#091d24', leafLight: '#0e2b31', leafRim: '#1b4346' }
  ];

  const _treeSpriteCache = new Map();

  function getBaked16BitTree(variant, shade, thick) {
    const v = ((variant % 4) + 4) % 4;
    const s = ((shade % TREE_16BIT_PALS.length) + TREE_16BIT_PALS.length) % TREE_16BIT_PALS.length;
    const key = `${v}_${s}_${thick ? 1 : 0}`;
    if (_treeSpriteCache.has(key)) return _treeSpriteCache.get(key);

    const pal = TREE_16BIT_PALS[s];
    const W = 200;
    const H = 236;
    const ax = 100;
    const ay = 228;
    const { c, ctx } = makeCanvas(W, H);
    const trunkH = [108, 128, 104, 92][v];
    const tw = thick ? 22 : 16;

    // 1. Pixel-art gnarled trunk, spreading roots & bough forks
    const fillBarkCol = (bx, by, bw, bh, col) => {
      ctx.fillStyle = col;
      ctx.fillRect(Math.round(bx), Math.round(by), Math.round(bw), Math.round(bh));
    };
    const rootSpread = thick ? 1.15 : 0.95;
    for (let ry = 0; ry <= trunkH; ry++) {
      const t = ry / trunkH;
      const flare = ry < 22 ? Math.pow(1 - ry / 22, 1.8) * (tw * 0.72 * rootSpread) : 0;
      const crownFlare = ry > trunkH - 18 ? ((ry - (trunkH - 18)) / 18) * 5 : 0;
      const sway = Math.round(Math.sin(t * Math.PI * 1.4 + v * 1.3) * (v === 2 ? 3.5 : 2));
      const halfW = Math.max(4, Math.round(tw * (0.48 - t * 0.14) + flare + crownFlare));
      const yPos = ay - ry;
      fillBarkCol(ax + sway - halfW, yPos, halfW * 2, 1, pal.barkDark);
      // Interior midtone & right/left furrowed ridges (moonlit toward upper-right)
      const midW = Math.max(2, Math.round(halfW * 1.1));
      fillBarkCol(ax + sway - Math.round(halfW * 0.35), yPos, midW, 1, pal.barkMid);
      if ((ry + v * 3) % 7 < 5 && halfW >= 6) {
        fillBarkCol(ax + sway + Math.max(1, halfW - 4), yPos, 2, 1, pal.barkHi);
      }
      if ((ry + v * 5) % 9 < 3 && halfW >= 7) {
        fillBarkCol(ax + sway - Math.round(halfW * 0.65), yPos, 2, 1, pal.barkDark);
      }
    }
    // Root tendrils gripping soil
    fillBarkCol(ax - Math.round(tw * 0.95), ay - 3, 6, 4, pal.barkDark);
    fillBarkCol(ax + Math.round(tw * 0.55), ay - 4, 7, 5, pal.barkDark);
    fillBarkCol(ax - Math.round(tw * 0.5), ay - 6, 3, 4, pal.barkHi);
    fillBarkCol(ax + Math.round(tw * 0.35), ay - 5, 3, 3, pal.barkMid);
    // Knot hollow on trunk
    fillBarkCol(ax - 2, ay - Math.round(trunkH * 0.52), 4, 7, pal.barkDark);
    fillBarkCol(ax + 1, ay - Math.round(trunkH * 0.52) + 1, 1, 5, pal.barkHi);

    // Gnarled primary boughs branching into sub-crowns
    const drawBarkLimb = (x0, y0, x1, y1, w0, w1) => {
      const steps = Math.max(8, Math.ceil(Math.hypot(x1 - x0, y1 - y0)));
      for (let i = 0; i <= steps; i++) {
        const p = i / steps;
        const lx = Math.round(x0 + (x1 - x0) * p);
        const ly = Math.round(y0 + (y1 - y0) * p + Math.sin(p * Math.PI) * -4);
        const lw = Math.max(2, Math.round(w0 + (w1 - w0) * p));
        fillBarkCol(lx - Math.floor(lw / 2), ly - Math.floor(lw / 2), lw, lw, pal.barkDark);
        if (lw >= 4 && i % 2 === 0) {
          fillBarkCol(lx, ly - Math.floor(lw / 2), Math.max(1, lw - 2), 1, pal.barkHi);
        }
      }
    };
    drawBarkLimb(ax - 2, ay - trunkH + 16, ax - 30, ay - trunkH - 10, thick ? 7 : 5, 2);
    drawBarkLimb(ax + 2, ay - trunkH + 14, ax + 32, ay - trunkH - 12, thick ? 7 : 5, 2);
    drawBarkLimb(ax, ay - trunkH + 10, ax + (v % 2 === 0 ? -6 : 6), ay - trunkH - 26, thick ? 6 : 4, 2);

    // 2. Authentic 16-bit Pixel-Cluster Foliage (clustered boughs + serrated leaf edge + 2x2 Bayer dithering, ZERO emboss rim)
    // Coordinates relative to (ax, ay); sub-crowns carry depth layer (0 = back/deep pocket, 1 = mid mass, 2 = upper moonlit tuft)
    const crownBoughs = [
      // v=0 Broad gnarled oak
      [
        [-34, -104, 24, 20, 0], [34, -102, 24, 20, 0], [0, -110, 30, 24, 0],
        [-22, -132, 24, 21, 1], [24, -128, 25, 21, 1], [0, -146, 26, 20, 2],
        [-36, -118, 17, 15, 1], [38, -115, 18, 16, 2], [-10, -126, 22, 18, 1]
      ],
      // v=1 Tall layered graveyard elm
      [
        [-32, -98, 22, 18, 0], [32, -96, 22, 18, 0], [0, -114, 28, 22, 0],
        [-24, -130, 22, 19, 1], [24, -128, 22, 19, 1],
        [-14, -152, 21, 18, 1], [16, -150, 20, 18, 2], [0, -166, 22, 18, 2]
      ],
      // v=2 Wide spreading kirk yew
      [
        [-42, -98, 24, 19, 0], [42, -96, 24, 19, 0], [0, -108, 32, 24, 0],
        [-24, -128, 23, 19, 1], [26, -126, 24, 20, 2], [0, -140, 26, 20, 2],
        [-44, -112, 16, 14, 1], [44, -110, 16, 14, 2]
      ],
      // v=3 Slender churchyard thorn/cypress
      [
        [-22, -90, 18, 16, 0], [22, -88, 18, 16, 0], [0, -106, 24, 22, 0],
        [-14, -124, 18, 17, 1], [16, -122, 18, 17, 2], [0, -140, 18, 16, 2]
      ]
    ][v];

    // Precompute bounding box in canvas coords & draw pixel-by-pixel organic foliage
    let minX = W, minY = H, maxX = 0, maxY = 0;
    for (const [bx, by, rx, ry] of crownBoughs) {
      minX = Math.min(minX, Math.floor(ax + bx - rx - 8));
      maxX = Math.max(maxX, Math.ceil(ax + bx + rx + 8));
      minY = Math.min(minY, Math.floor(ay + by - ry - 8));
      maxY = Math.max(maxY, Math.ceil(ay + by + ry + 8));
    }
    minX = Math.max(0, minX); maxX = Math.min(W - 1, maxX);
    minY = Math.max(0, minY); maxY = Math.min(H - 1, maxY);

    const BAYER2 = [[0, 2], [3, 1]];
    const leafColors = [pal.leafDeep, pal.leafDark, pal.leafMid, pal.leafLight, pal.leafRim];

    // Quantize to crisp 2x2px pixel-art clusters + 1px leaf-edge breakup for true 16-bit SNES foliage texture
    for (let py = minY; py <= maxY; py++) {
      for (let px = minX; px <= maxX; px++) {
        const lx = px - ax;
        const ly = py - ay;

        // Quantized leaf cluster grid coordinate creates distinct leafy pixel tufts
        const gx = Math.floor((px + v * 3) / 3);
        const gy = Math.floor((py + v * 5) / 3);
        const clumpNoise = hash2(gx + s * 17, gy + v * 29);
        const fineNoise = hash2(px * 0.7 + v * 11, py * 0.7 + s * 13);

        let inside = false;
        let bestDepth = -1;
        let bestLocalLit = -1;
        let edgeDist = 0;

        for (let i = 0; i < crownBoughs.length; i++) {
          const [bx, by, rx, ry, tier] = crownBoughs[i];
          const dx = lx - bx;
          const dy = ly - by;
          // Serrated organic leaf-tuft edge perturbation instead of smooth vector arc!
          const ang = Math.atan2(dy, dx);
          const notch = (Math.sin(ang * 7 + i * 2.1) * 0.08 + Math.cos(ang * 11 - i * 1.4) * 0.06 + (clumpNoise - 0.5) * 0.19);
          const normDist = Math.hypot(dx / (rx * (1 + notch)), dy / (ry * (1 + notch * 0.85)));

          if (normDist <= 1.0) {
            inside = true;
            // Upper-right directional moonlight within each sub-bough clump (never concentric rings!)
            const directional = (dx / rx) * 0.24 - (dy / ry) * 0.56;
            const clumpLift = (clumpNoise - 0.35) * 0.42;
            const creviceDrop = normDist > 0.78 ? -0.34 : 0;
            const localLit = tier * 0.26 + directional + clumpLift + creviceDrop + (1 - normDist) * 0.22;
            if (tier > bestDepth || (tier === bestDepth && localLit > bestLocalLit)) {
              bestDepth = tier;
              bestLocalLit = localLit;
            }
            edgeDist = Math.max(edgeDist, 1.0 - normDist);
          }
        }

        if (!inside) continue;

        // Break outer 1-2px margin into irregular pixel leaves (eliminates smooth paper cutout edge)
        if (edgeDist < 0.09 && fineNoise < 0.46) continue;

        // Global canopy lighting + interior bough-crevice pockets
        const bayer = (BAYER2[py & 1][px & 1] - 1.5) * 0.09;
        const val = bestLocalLit + bayer;

        let toneIdx = 0;
        if (edgeDist < 0.14 && bestDepth < 2) {
          // Dark underside/edge leaf shadow (never bright emboss rim!)
          toneIdx = fineNoise > 0.72 && val > 0.25 ? 1 : 0;
        } else if (val > 0.96 && bestDepth === 2 && clumpNoise > 0.58) {
          // Sparse moonlit leaf-tip pixels ONLY on upper-right top boughs
          toneIdx = 4;
        } else if (val > 0.68) {
          toneIdx = 3;
        } else if (val > 0.36) {
          toneIdx = 2;
        } else if (val > 0.10) {
          toneIdx = 1;
        } else {
          toneIdx = 0;
        }

        ctx.fillStyle = leafColors[toneIdx];
        ctx.fillRect(px, py, 1, 1);
      }
    }

    const baked = { canvas: c, ax, ay };
    _treeSpriteCache.set(key, baked);
    return baked;
  }

  /** Draw a pre-baked 16-bit SNES pixel-art tree with gnarled roots, dithered leaf tufts & natural depth. */
  function draw16BitTree(ctx, tx, base, { scale = 1, variant = 0, shade = 0, thick = false, leafAlpha = 1 } = {}) {
    const baked = getBaked16BitTree(variant, shade, thick);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha *= leafAlpha;
    const dw = Math.round(baked.canvas.width * scale);
    const dh = Math.round(baked.canvas.height * scale);
    const dx = Math.round(tx - baked.ax * scale);
    const dy = Math.round(base - baked.ay * scale);
    ctx.drawImage(baked.canvas, dx, dy, dw, dh);
    ctx.restore();
  }

  /** Draw a live 16-bit ornate flaming iron brazier pedestal (Design 3 Part A) or emerald crypt brazier (Part C). */
  function draw16BitBrazier(ctx, x, y, t, seed = 1, style = 'warm') {
    const px = Math.round(x);
    const py = Math.round(y);
    const isEmerald = style === 'emerald';
    const f = Math.floor(t * (8.2 + (seed % 4) * 0.9) + seed * 1.7) % 4;
    const sw = f === 1 ? -1 : f === 3 ? 1 : 0;

    ctx.save();
    ctx.imageSmoothingEnabled = false;

    // Warm or spectral emerald atmospheric glow halo
    const wave = Math.sin(t * 6.2 + seed * 2.1) * 0.5 + Math.cos(t * 9.8 + seed) * 0.5;
    const glowR = (isEmerald ? 34 : 38) + wave * 3;
    ctx.globalAlpha = 0.28 + wave * 0.04;
    ctx.drawImage(getTorchGlowSprite(isEmerald), px - glowR, py - 14 - glowR, glowR * 2, glowR * 2);
    ctx.globalAlpha = 1;

    if (!isEmerald) {
      // Ornate wrought-iron tripod / stone-plinth brazier stand (Design 3 Part A)
      ctx.fillStyle = '#0c1524';
      ctx.fillRect(px - 8, py + 48, 16, 8);
      ctx.fillStyle = '#243a59';
      ctx.fillRect(px - 8, py + 48, 16, 2);
      ctx.fillStyle = '#080e18';
      ctx.fillRect(px - 2, py + 4, 4, 44);
      ctx.fillStyle = '#334155';
      ctx.fillRect(px - 1, py + 5, 1, 42);
      // Tripod scroll legs
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(px - 6, py + 38, 3, 10);
      ctx.fillRect(px + 3, py + 38, 3, 10);
      // Forged iron fire-basket bowl
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(px - 9, py - 2, 18, 5);
      ctx.fillRect(px - 7, py + 3, 14, 4);
      ctx.fillStyle = '#475569';
      ctx.fillRect(px - 9, py - 2, 18, 2);
      ctx.fillRect(px - 6, py + 1, 12, 1);
    }

    // Multi-layered 16-bit animated flame tongues
    const cols = isEmerald
      ? ['#047857', '#10b981', '#5eead4', '#ecfdf5']
      : ['#b91c1c', '#f97316', '#fde047', '#fef9c3'];

    // Outer flame silhouette
    ctx.fillStyle = cols[0];
    ctx.fillRect(px - 7, py - 9, 14, 7);
    ctx.fillRect(px - 5 + sw, py - 15 - (f & 1), 10, 7);
    ctx.fillRect(px - 2 + sw, py - 20 - (f % 2), 5, 6);
    // Mid bright flame
    ctx.fillStyle = cols[1];
    ctx.fillRect(px - 5, py - 8, 10, 6);
    ctx.fillRect(px - 3 + sw, py - 14 - (f & 1), 7, 7);
    ctx.fillRect(px - 1 + sw, py - 18, 3, 5);
    // Inner hot core
    ctx.fillStyle = cols[2];
    ctx.fillRect(px - 3, py - 7, 6, 5);
    ctx.fillRect(px - 2 + sw, py - 11, 4, 5);
    // White-hot kernel
    ctx.fillStyle = cols[3];
    ctx.fillRect(px - 1, py - 6, 3, 3);
    // Rising spark pixel
    const sparkY = py - 22 - ((f * 3 + seed) % 9);
    const sparkX = px + ((f + seed) % 3) - 1;
    ctx.fillStyle = cols[2];
    ctx.fillRect(sparkX, sparkY, 2, 2);

    ctx.restore();
  }

  // ==========================================================================
  // LAYER 1 (0.02x): 16-Bit Dithered Nocturnal Sky, Stars & Cratered Moon
  // ==========================================================================
  function buildLayer1Sky() {
    const { c, ctx } = makeCanvas(LAYER_W, LAYER_H);

    // Darker 16-bit Bayer-dithered nocturnal sky ramp so foreground pops
    fillDitherBand16(ctx, 0, 0, LAYER_W, GROUND_Y, ['#02040a', '#040914', '#071121', '#0b1b30', '#102540'], 2);
    ctx.fillStyle = '#102540';
    ctx.fillRect(0, GROUND_Y, LAYER_W, LAYER_H - GROUND_Y);

    // Crisp twinkling 16-bit starfield
    for (let i = 0; i < 68; i++) {
      const sx = Math.floor(hash2(i, 1) * LAYER_W);
      const sy = Math.floor(hash2(i, 2) * 235);
      const b = hash2(i, 3);
      ctx.fillStyle = b > 0.86 ? '#e0f2fe' : b > 0.55 ? '#94a3b8' : '#475569';
      ctx.fillRect(sx, sy, b > 0.9 ? 2 : 1, b > 0.9 ? 2 : 1);
      if (b > 0.91) {
        ctx.fillStyle = 'rgba(186, 230, 253, 0.55)';
        ctx.fillRect(sx - 3, sy, 7, 1);
        ctx.fillRect(sx, sy - 3, 1, 7);
      }
    }

    // Detailed 16-bit Full Moon with Dithered Halo & Cratered Lunar Maria
    const mx = 590;
    const my = 96;
    const halo = ctx.createRadialGradient(mx, my, 34, mx, my, 132);
    halo.addColorStop(0, 'rgba(186, 230, 253, 0.36)');
    halo.addColorStop(0.45, 'rgba(56, 189, 248, 0.14)');
    halo.addColorStop(1, 'rgba(11, 22, 41, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(mx, my, 132, 0, Math.PI * 2);
    ctx.fill();

    // Pixel-stepped moon disc
    const moonR = 38;
    for (let dy = -moonR; dy <= moonR; dy++) {
      for (let dx = -moonR; dx <= moonR; dx++) {
        const d2 = dx * dx + dy * dy;
        if (d2 > moonR * moonR) continue;
        const d = Math.sqrt(d2);
        let col = '#e2e8f0';
        if (dx < -4 && dy < -4 && d < 30) col = '#f8fafc';
        else if (d > 33 && dx > 8 && dy > 6) col = '#94a3b8';
        else if (d > 35) col = '#cbd5e1';
        ctx.fillStyle = col;
        ctx.fillRect(mx + dx, my + dy, 1, 1);
      }
    }
    // Lunar Maria & Crater Rims
    [
      [-12, -9, 10, '#cbd5e1', '#94a3b8'],
      [14, 10, 8, '#cbd5e1', '#94a3b8'],
      [-5, 16, 6, '#cbd5e1', '#94a3b8'],
      [11, -13, 5, '#cbd5e1', '#94a3b8'],
      [-18, 6, 4, '#cbd5e1', '#94a3b8']
    ].forEach(([dx, dy, r, fill, rim]) => {
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.arc(mx + dx + 1, my + dy + 1, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(mx + dx, my + dy, r * 0.85, 0, Math.PI * 2);
      ctx.fill();
    });

    return c;
  }

  /** 16-bit Billowing Storm Cloud Layer with multi-tone shading & moonlit top rims. */
  function buildStage1CloudLayer(pal, variant = 0) {
    const { c, ctx: g } = makeCanvas(LAYER_W, LAYER_H);
    const draw16Cloud = (cx, cy, rx, ry, seed) => {
      const lobes = [
        [0, 0, rx, ry],
        [-rx * 0.56, ry * 0.24, rx * 0.62, ry * 0.72],
        [rx * 0.54, ry * 0.26, rx * 0.58, ry * 0.68],
        [-rx * 0.22, -ry * 0.36, rx * 0.52, ry * 0.76],
        [rx * 0.26, -ry * 0.3, rx * 0.48, ry * 0.66],
        [-rx * 0.85, ry * 0.36, rx * 0.35, ry * 0.52],
        [rx * 0.84, ry * 0.38, rx * 0.34, ry * 0.5]
      ];
      // Deep cloud belly shadow
      g.fillStyle = pal.deep;
      lobes.forEach(([ox, oy, lr, hr]) => {
        g.beginPath();
        g.ellipse(Math.round(cx + ox), Math.round(cy + oy + 5), Math.round(lr), Math.round(hr), 0, 0, Math.PI * 2);
        g.fill();
      });
      // Mid cloud body
      g.fillStyle = pal.mid;
      lobes.forEach(([ox, oy, lr, hr]) => {
        g.beginPath();
        g.ellipse(Math.round(cx + ox), Math.round(cy + oy + 1), Math.round(lr * 0.94), Math.round(hr * 0.88), 0, 0, Math.PI * 2);
        g.fill();
      });
      // Lit upper wisp band
      g.fillStyle = pal.light;
      lobes.slice(0, 5).forEach(([ox, oy, lr, hr]) => {
        g.beginPath();
        g.ellipse(Math.round(cx + ox - 2), Math.round(cy + oy - hr * 0.22), Math.round(lr * 0.78), Math.round(hr * 0.54), 0, 0, Math.PI * 2);
        g.fill();
      });
      // Crisp moonlit rim edge
      g.fillStyle = pal.rim;
      lobes.slice(0, 4).forEach(([ox, oy, lr, hr], idx) => {
        if ((seed + idx) % 2 === 0 || idx === 0) {
          g.beginPath();
          g.ellipse(Math.round(cx + ox - 2), Math.round(cy + oy - hr * 0.44), Math.round(lr * 0.62), Math.round(hr * 0.26), 0, 0, Math.PI * 2);
          g.fill();
        }
      });
    };

    const clusters = variant === 0
      ? [
          [75, 62, 54, 17, 1], [240, 88, 66, 19, 2], [415, 50, 58, 16, 3],
          [580, 82, 70, 20, 4], [745, 56, 54, 16, 5]
        ]
      : [
          [140, 98, 72, 20, 2], [330, 68, 56, 17, 5], [520, 108, 76, 21, 1],
          [700, 74, 60, 17, 4]
        ];
    clusters.forEach(([cx, cy, rx, ry, seed]) => {
      draw16Cloud(cx, cy, rx, ry, seed);
      if (cx - rx - 40 < 40) draw16Cloud(cx + LAYER_W, cy, rx, ry, seed);
      if (cx + rx + 40 > LAYER_W - 40) draw16Cloud(cx - LAYER_W, cy, rx, ry, seed);
    });
    return c;
  }

  // ==========================================================================
  // LAYER 2 (0.05x hills + 0.06x landmark): 16-Bit Cheviot Hills & St. Cuthbert's Kirk
  // ==========================================================================
  function buildLayer2Hills() {
    const { c, ctx } = makeCanvas(LAYER_W, LAYER_H);

    // Far misty ridge (periodic over LAYER_W=800)
    const farRidgeY = (x) => {
      const th = (x / LAYER_W) * Math.PI * 2;
      return 244 - Math.cos(th + 0.5) * 20 - Math.sin(th * 2) * 10;
    };
    ctx.fillStyle = '#0f2038';
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    for (let x = 0; x <= LAYER_W; x += 6) ctx.lineTo(x, farRidgeY(x));
    ctx.lineTo(LAYER_W, GROUND_Y);
    ctx.closePath();
    ctx.fill();

    // Closer Cheviot Hills Silhouette with dithered valley fog & moonlit rim
    const cheviotY = (x) => {
      const th = (x / LAYER_W) * Math.PI * 2;
      return 268 - Math.sin(th) * 24 - Math.cos(th * 3) * 10 - Math.sin(th * 2 + 0.8) * 7;
    };
    ctx.fillStyle = '#0a1526';
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    for (let x = 0; x <= LAYER_W; x += 6) ctx.lineTo(x, cheviotY(x));
    ctx.lineTo(LAYER_W, GROUND_Y);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(103, 232, 249, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = -8; x <= LAYER_W + 8; x += 6) {
      const y = cheviotY(x);
      if (x === -8) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Distant woodland silhouettes & misty parish spire on horizon
    [136, 468, 682].forEach((tx, idx) => {
      const baseY = cheviotY(tx) + 6;
      ctx.fillStyle = '#081120';
      ctx.beginPath();
      ctx.arc(tx, baseY - 8, 12 + (idx % 2) * 4, Math.PI, 0);
      ctx.arc(tx + 12, baseY - 6, 10, Math.PI, 0);
      ctx.fill();
    });
    const spireX = 638;
    const spireY = cheviotY(spireX) + 4;
    ctx.fillStyle = '#0c182d';
    ctx.fillRect(spireX - 8, spireY - 22, 16, 22);
    ctx.beginPath();
    ctx.moveTo(spireX - 6, spireY - 22);
    ctx.lineTo(spireX, spireY - 48);
    ctx.lineTo(spireX + 6, spireY - 22);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#334e73';
    ctx.fillRect(spireX - 1, spireY - 54, 2, 7);

    // Dithered Horizon Atmospheric Mist Veil
    fillDitherBand16(ctx, 0, GROUND_Y - 78, LAYER_W, 78, ['rgba(18, 38, 62, 0)', 'rgba(20, 48, 68, 0.35)', 'rgba(26, 62, 82, 0.62)'], 2);

    return c;
  }

  /** 16-Bit Ashlar-Stone St. Cuthbert's Kirk (Part A centerpiece, Design 3). */
  function buildStCuthbertsKirk() {
    const kw = 360;
    const { c, ctx } = makeCanvas(kw, LAYER_H);
    const kx = kw / 2;
    const base = GROUND_Y;

    const kirkStone = {
      mortar: '#141d2e',
      dark: '#172336',
      mid: '#1d2b42',
      light: '#253752',
      rim: '#375075',
      mossDark: '#164239'
    };
    const slateRoof = {
      base: '#121c2e',
      dark: '#0d1524',
      light: '#1d2d47',
      rim: '#334b70',
      moss: '#164239'
    };

    // Main Stone Nave with full 16-bit ashlar masonry courses
    drawAshlarWall16(ctx, kx - 118, base - 118, 236, 118, kirkStone, 2, 9);

    // Pitched Shingled Slate Nave Roof
    drawShingledRoof16(ctx, kx - 128, kx + 128, base - 118, base - 156, kx - 66, kx + 66, slateRoof, 7);
    // Molded Stone Eave Cornice
    ctx.fillStyle = '#131d2e';
    ctx.fillRect(kx - 124, base - 118, 248, 4);
    ctx.fillStyle = '#364f75';
    ctx.fillRect(kx - 124, base - 119, 248, 2);

    // Stepped Flying Buttresses with caps
    [kx - 135, kx + 117].forEach((bx, bi) => {
      drawAshlarWall16(ctx, bx, base - 94, 18, 94, kirkStone, 3 + bi, 9);
      ctx.fillStyle = '#263a57';
      ctx.fillRect(bx - 2, base - 97, 22, 4);
      ctx.fillStyle = '#3e587d';
      ctx.fillRect(bx - 2, base - 98, 22, 2);
    });

    // Belfry Tower & Ashlar Crenellations
    drawAshlarWall16(ctx, kx - 44, base - 220, 88, 104, kirkStone, 5, 9);
    // Corner stone quoins on belfry tower
    for (let qy = base - 218; qy < base - 120; qy += 14) {
      ctx.fillStyle = '#293e5e';
      ctx.fillRect(kx - 44, qy, 8, 7);
      ctx.fillRect(kx + 36, qy, 8, 7);
    }
    for (let bx = kx - 44; bx < kx + 44; bx += 16) {
      drawAshlarWall16(ctx, bx, base - 231, 11, 11, kirkStone, bx, 6);
      ctx.fillStyle = '#46648f';
      ctx.fillRect(bx, base - 231, 11, 1);
    }

    // Louvered Belfry Windows with stone sills
    [kx - 28, kx + 12].forEach((lx) => {
      ctx.fillStyle = '#050a14';
      ctx.fillRect(lx, base - 199, 16, 29);
      ctx.fillStyle = '#315382';
      ctx.fillRect(lx - 2, base - 170, 20, 3);
      ctx.fillStyle = '#1b3152';
      for (let sy = base - 195; sy < base - 172; sy += 5) {
        ctx.fillRect(lx + 2, sy, 12, 2);
      }
    });

    // Tapered Shingled Slate Spire & Wrought-Iron Cross
    drawShingledRoof16(ctx, kx - 36, kx + 36, base - 231, base - 305, kx - 1, kx + 1, slateRoof, 11);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(kx - 1, base - 328, 2, 24);
    ctx.fillRect(kx - 7, base - 321, 14, 2);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(kx - 1, base - 328, 1, 8);

    // Arched Oak Porch Doorway with Voussoir Arch Stones & Iron Straps
    ctx.fillStyle = '#294670';
    ctx.beginPath();
    ctx.arc(kx, base - 46, 22, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(kx - 22, base - 46, 44, 46);
    ctx.fillStyle = '#22140c';
    ctx.beginPath();
    ctx.arc(kx, base - 46, 17, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(kx - 17, base - 46, 34, 46);
    // Vertical oak planks & wrought-iron hinges
    ctx.fillStyle = '#140b06';
    for (let dx = kx - 12; dx <= kx + 12; dx += 6) ctx.fillRect(dx, base - 60, 1, 60);
    ctx.fillStyle = '#475569';
    ctx.fillRect(kx - 16, base - 36, 12, 2);
    ctx.fillRect(kx - 16, base - 18, 12, 2);
    ctx.fillRect(kx + 4, base - 36, 12, 2);
    ctx.fillRect(kx + 4, base - 18, 12, 2);

    // HD 16-bit STAINED-GLASS ROSE WINDOW (Warm Amber-Gold & Jewel Glass + Stone Tracery)
    const rx = kx;
    const ry = base - 86;
    const roseBloom = ctx.createRadialGradient(rx, ry, 6, rx, ry, 48);
    roseBloom.addColorStop(0, 'rgba(251, 191, 36, 0.54)');
    roseBloom.addColorStop(0.5, 'rgba(249, 115, 22, 0.24)');
    roseBloom.addColorStop(1, 'rgba(34, 211, 238, 0)');
    ctx.fillStyle = roseBloom;
    ctx.beginPath();
    ctx.arc(rx, ry, 48, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#33578a';
    ctx.beginPath();
    ctx.arc(rx, ry, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#070e1c';
    ctx.beginPath();
    ctx.arc(rx, ry, 21, 0, Math.PI * 2);
    ctx.fill();

    const colors = ['#f59e0b', '#fde047', '#0ea5e9', '#e11d48'];
    for (let seg = 0; seg < 8; seg++) {
      ctx.fillStyle = colors[seg % colors.length];
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.arc(rx, ry, 19, (seg * Math.PI) / 4 + 0.09, ((seg + 1) * Math.PI) / 4 - 0.09);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = '#070e1c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(rx, ry, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(rx, ry, 7, 0, Math.PI * 2);
    ctx.fill();

    // Warm Amber-Lit Arched Gothic Lancet Windows with Stone Framing & Lead Mullions
    [-86, -54, 42, 74].forEach((off) => {
      const lx = kx + off;
      const halo = ctx.createRadialGradient(lx + 7, base - 68, 3, lx + 7, base - 68, 28);
      halo.addColorStop(0, 'rgba(251, 191, 36, 0.42)');
      halo.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(lx - 20, base - 104, 54, 70);

      // Stone lancet surround
      ctx.fillStyle = '#325482';
      ctx.fillRect(lx - 2, base - 91, 18, 45);
      ctx.beginPath();
      ctx.arc(lx + 7, base - 91, 9, Math.PI, 0);
      ctx.fill();

      // Glowing stained glass panes
      ctx.fillStyle = '#070e1c';
      ctx.fillRect(lx, base - 90, 14, 42);
      ctx.beginPath();
      ctx.arc(lx + 7, base - 90, 7, Math.PI, 0);
      ctx.fill();

      ctx.fillStyle = '#d97706';
      ctx.fillRect(lx + 2, base - 88, 10, 38);
      ctx.beginPath();
      ctx.arc(lx + 7, base - 88, 5, Math.PI, 0);
      ctx.fill();

      ctx.fillStyle = '#fde047';
      ctx.fillRect(lx + 4, base - 85, 6, 31);
      ctx.fillStyle = '#fef9c3';
      ctx.fillRect(lx + 5, base - 80, 4, 16);
      // Lead lattice mullions
      ctx.fillStyle = '#070e1c';
      ctx.fillRect(lx + 6, base - 93, 2, 43);
      ctx.fillRect(lx + 1, base - 76, 12, 2);
      ctx.fillRect(lx + 1, base - 62, 12, 2);
    });

    // Soft horizontally-feathered gradient mist hugging kirk base (no edge seams)
    for (let x = 0; x < kw; x += 2) {
      const edge = Math.sin((x / kw) * Math.PI);
      const aTop = 0;
      const aMid = 0.24 * edge;
      const aBot = 0.46 * edge;
      const g = ctx.createLinearGradient(0, base - 52, 0, base);
      g.addColorStop(0, `rgba(20, 44, 66, ${aTop})`);
      g.addColorStop(0.55, `rgba(24, 56, 78, ${aMid.toFixed(3)})`);
      g.addColorStop(1, `rgba(28, 66, 88, ${aBot.toFixed(3)})`);
      ctx.fillStyle = g;
      ctx.fillRect(x, base - 52, 2, 52);
    }

    return c;
  }

  // ==========================================================================
  // LAYER 3 (0.11x): Part A Churchyard — 16-Bit Yews/Oaks & Ruined Ashlar Abbey Wall
  // ==========================================================================
  function drawRoundyTree(ctx, tx, base, opts = {}) {
    draw16BitTree(ctx, tx, base, opts);
  }

  function buildLayer3AbbeyAndYews() {
    const { c, ctx } = makeCanvas(LAYER_W, LAYER_H);
    const base = GROUND_Y;

    // Flank Ruined Gothic Abbey Wall (drawn offscreen so arch cutouts never punch through layers behind it)
    const abbeyX = 604;
    const abbeyPal = { mortar: '#141d2e', dark: '#172336', mid: '#1d2b42', light: '#253752', rim: '#375075', mossDark: '#164239' };
    const abbeyW = 148;
    const abbeyH = 142;
    const { c: abC, ctx: abCtx } = makeCanvas(abbeyW, abbeyH);
    const abBase = abbeyH;
    drawAshlarWall16(abCtx, 0, abBase - 118, 140, 118, abbeyPal, 9, 10);
    drawAshlarWall16(abCtx, 0, abBase - 132, 34, 14, abbeyPal, 11, 8);
    drawAshlarWall16(abCtx, 66, abBase - 128, 28, 10, abbeyPal, 13, 8);
    drawAshlarWall16(abCtx, 110, abBase - 134, 30, 16, abbeyPal, 15, 8);

    // Cutout pointed gothic arch openings (scoped to offscreen abbey wall canvas)
    abCtx.save();
    abCtx.globalCompositeOperation = 'destination-out';
    [24, 84].forEach((ax) => {
      abCtx.fillRect(ax, abBase - 82, 28, 56);
      abCtx.beginPath();
      abCtx.moveTo(ax, abBase - 82);
      abCtx.lineTo(ax + 14, abBase - 102);
      abCtx.lineTo(ax + 28, abBase - 82);
      abCtx.closePath();
      abCtx.fill();
    });
    abCtx.restore();
    ctx.drawImage(abC, abbeyX, base - abbeyH);

    // Rim highlight inside arch openings & trailing ivy vines
    [abbeyX + 24, abbeyX + 84].forEach((ax) => {
      ctx.strokeStyle = '#324a6e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ax, base - 26);
      ctx.lineTo(ax, base - 82);
      ctx.lineTo(ax + 14, base - 102);
      ctx.lineTo(ax + 28, base - 82);
      ctx.lineTo(ax + 28, base - 26);
      ctx.stroke();
    });

    drawMossTufts(ctx, abbeyX, base - 118, 140, 12);
    [abbeyX + 18, abbeyX + 52, abbeyX + 82, abbeyX + 118].forEach((vx, idx) => {
      ctx.fillStyle = '#164239';
      ctx.fillRect(vx, base - 116, 4, 24 + (idx % 2) * 14);
      ctx.fillStyle = '#28695a';
      ctx.fillRect(vx + 1, base - 112, 2, 12);
    });

    fillDitherBand16(ctx, 0, base - 110, LAYER_W, 110, ['rgba(18, 40, 62, 0)', 'rgba(20, 48, 70, 0.32)', 'rgba(24, 58, 78, 0.54)'], 2);
    return c;
  }

  /** Distant continuous 16-bit woodland along the valley horizon (0.07x). */
  function buildStage1BackForest() {
    const { c, ctx } = makeCanvas(LAYER_W, LAYER_H);
    const base = GROUND_Y;

    // 1. Far misty woodland ridge (stride 50 divides 800 cleanly so wrap seam is invisible)
    ctx.fillStyle = '#050e17';
    ctx.fillRect(0, base - 82, LAYER_W, 82);
    for (const ox of [-LAYER_W, 0, LAYER_W]) {
      for (let x = 25; x < LAYER_W; x += 50) {
        const h = 78 + hash2(x, 19) * 30;
        const r = 22 + hash2(x, 37) * 10;
        ctx.fillStyle = '#05101a';
        ctx.beginPath();
        ctx.arc(x + ox, base - h, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#091b29';
        ctx.beginPath();
        ctx.arc(x + ox - 3, base - h - 4, r * 0.72, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(34, 150, 140, 0.14)';
        ctx.beginPath();
        ctx.arc(x + ox, base - h - 2, r * 0.88, Math.PI * 1.15, Math.PI * 1.85);
        ctx.fill();
      }
    }

    // 2. Closer dark gnarled forest canopy
    for (const ox of [-LAYER_W, 0, LAYER_W]) {
      for (let x = 0; x < LAYER_W; x += 50) {
        const h = 58 + hash2(x, 61) * 24;
        const r = 20 + hash2(x, 79) * 9;
        ctx.fillStyle = '#040c14';
        ctx.fillRect(x + ox - 5, base - h, 10, h);
        ctx.beginPath();
        ctx.arc(x + ox, base - h, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#081724';
        ctx.beginPath();
        ctx.arc(x + ox - 2, base - h - 4, r * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    fillDitherBand16(ctx, 0, base - 96, LAYER_W, 96, ['rgba(5, 20, 26, 0)', 'rgba(7, 28, 34, 0.45)', 'rgba(9, 36, 40, 0.74)'], 2);
    return c;
  }

  // ==========================================================================
  // LAYER 4 (0.21x): Part A Near Churchyard — 16-Bit Dry-Stone Dyke, Lychgate & Graves
  // ==========================================================================
  function buildLayer4Cemetery() {
    const { c, ctx } = makeCanvas(LAYER_W, LAYER_H);
    const base = GROUND_Y;

    const dykePal = {
      mortar: '#141d2e',
      dark: '#182436',
      mid: '#1e2c42',
      light: '#263852',
      rim: '#395278',
      mossDark: '#164239',
      mossMid: '#1f5448',
      mossLight: '#28695a'
    };
    drawFieldstoneWall16(ctx, 14, base - 32, 224, 32, dykePal, 9);
    drawFieldstoneWall16(ctx, 456, base - 32, 226, 32, dykePal, 23);

    // 16-bit weathered churchyard headstones & grained timber crosses
    const drawSmallParishGrave16 = (gx, kind, tilt = 0) => {
      ctx.save();
      ctx.translate(gx, base + 1);
      ctx.rotate(tilt);
      if (kind === 0) {
        ctx.fillStyle = '#121b2b';
        ctx.fillRect(-7, -21, 14, 21);
        ctx.fillRect(-5, -24, 10, 3);
        ctx.fillStyle = '#1c2a40';
        ctx.fillRect(-6, -20, 12, 20);
        ctx.fillRect(-4, -23, 8, 3);
        ctx.fillStyle = '#2d4363';
        ctx.fillRect(-5, -20, 2, 18);
        ctx.fillRect(-4, -23, 7, 1);
        ctx.fillStyle = '#131c2c';
        ctx.fillRect(-3, -15, 6, 1);
        ctx.fillRect(-2, -11, 5, 1);
      } else if (kind === 1) {
        ctx.fillStyle = '#1a110c';
        ctx.fillRect(-3, -25, 6, 25);
        ctx.fillRect(-8, -19, 16, 4);
        ctx.fillStyle = '#2e1e15';
        ctx.fillRect(-2, -24, 4, 24);
        ctx.fillRect(-7, -18, 14, 2);
        ctx.fillStyle = '#40291c';
        ctx.fillRect(-2, -24, 1, 24);
        ctx.fillRect(-7, -18, 14, 1);
      } else {
        ctx.fillStyle = '#121b2b';
        ctx.fillRect(-6, -16, 12, 16);
        ctx.fillStyle = '#1a273d';
        ctx.fillRect(-5, -15, 10, 15);
        ctx.fillStyle = '#2a3f5e';
        ctx.fillRect(-5, -15, 8, 2);
        ctx.fillStyle = '#1b4f43';
        ctx.fillRect(-4, -16, 6, 2);
      }
      // Grass tuft at grave base
      ctx.fillStyle = '#164239';
      ctx.fillRect(-8, -3, 16, 3);
      ctx.fillStyle = '#28695a';
      ctx.fillRect(-6, -4, 3, 2);
      ctx.fillRect(3, -5, 2, 3);
      ctx.restore();
    };
    [
      [48, 0, -0.06], [86, 1, 0.04], [190, 2, -0.08], [248, 1, 0.05],
      [428, 0, -0.04], [506, 1, 0.07], [608, 2, -0.05], [706, 0, 0.06], [762, 1, -0.04]
    ].forEach(([gx, kind, tilt]) => drawSmallParishGrave16(gx, kind, tilt));

    // Iconic 16-bit Gabled Timber Lychgate with Shingled Roof, Braced Posts & Warm Lantern (Design 3 Part A)
    const lx = 334;
    // Stone plinth bases under posts
    const pierPal = { mortar: '#141d2e', dark: '#182436', mid: '#1f2e45', light: '#273954', rim: '#3b557a', mossDark: '#164239' };
    drawAshlarWall16(ctx, lx - 40, base - 16, 13, 16, pierPal, 31, 8);
    drawAshlarWall16(ctx, lx + 27, base - 16, 13, 16, pierPal, 33, 8);

    // Grained oak posts & angled knee braces
    [lx - 38, lx + 29].forEach((px) => {
      ctx.fillStyle = '#1c100a';
      ctx.fillRect(px, base - 92, 9, 76);
      ctx.fillStyle = '#3d2417';
      ctx.fillRect(px + 1, base - 92, 6, 76);
      ctx.fillStyle = '#5c3724';
      ctx.fillRect(px + 2, base - 90, 2, 74);
    });
    // Cross tie-beam & angled braces
    ctx.fillStyle = '#2e1b12';
    ctx.fillRect(lx - 42, base - 94, 84, 7);
    ctx.fillStyle = '#4f3020';
    ctx.fillRect(lx - 42, base - 94, 84, 2);
    ctx.strokeStyle = '#3d2417';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(lx - 31, base - 76);
    ctx.lineTo(lx - 18, base - 90);
    ctx.moveTo(lx + 31, base - 76);
    ctx.lineTo(lx + 18, base - 90);
    ctx.stroke();

    // Open low slatted wooden picket gate doors
    ctx.fillStyle = '#29170f';
    ctx.fillRect(lx - 29, base - 38, 25, 36);
    ctx.fillRect(lx + 4, base - 38, 25, 36);
    ctx.fillStyle = '#4a2c1c';
    for (let sx = lx - 27; sx <= lx - 7; sx += 5) ctx.fillRect(sx, base - 37, 3, 35);
    for (let sx = lx + 6; sx <= lx + 26; sx += 5) ctx.fillRect(sx, base - 37, 3, 35);
    ctx.fillStyle = '#1f120c';
    ctx.fillRect(lx - 29, base - 27, 25, 3);
    ctx.fillRect(lx + 4, base - 27, 25, 3);
    ctx.fillRect(lx - 29, base - 12, 25, 3);
    ctx.fillRect(lx + 4, base - 12, 25, 3);

    // Mossy shingled gabled timber roof
    drawShingledRoof16(
      ctx,
      lx - 58,
      lx + 58,
      base - 92,
      base - 128,
      lx - 2,
      lx + 2,
      { base: '#24140d', dark: '#140b07', light: '#472b1c', rim: '#784b32', moss: '#065f46' },
      19
    );

    // Warm amber hanging lantern & radial glow
    const gateGlow = ctx.createRadialGradient(lx, base - 80, 2, lx, base - 80, 34);
    gateGlow.addColorStop(0, 'rgba(251, 191, 36, 0.72)');
    gateGlow.addColorStop(0.5, 'rgba(249, 115, 22, 0.28)');
    gateGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = gateGlow;
    ctx.beginPath();
    ctx.arc(lx, base - 80, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(lx - 1, base - 91, 2, 5);
    ctx.fillRect(lx - 5, base - 87, 10, 2);
    ctx.fillRect(lx - 5, base - 76, 10, 2);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(lx - 4, base - 85, 8, 9);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(lx - 2, base - 84, 4, 7);
    ctx.fillStyle = '#fef9c3';
    ctx.fillRect(lx - 1, base - 83, 2, 4);

    // Stone Kirk Gate Piers (ashlar masonry + cap + moss)
    [136, 728].forEach((px) => {
      drawAshlarWall16(ctx, px, base - 74, 24, 74, pierPal, px, 9);
      ctx.fillStyle = '#335382';
      ctx.fillRect(px - 3, base - 78, 30, 5);
      ctx.fillStyle = '#5c89c7';
      ctx.fillRect(px - 3, base - 79, 30, 2);
      ctx.fillStyle = '#243d63';
      ctx.fillRect(px + 6, base - 86, 12, 7);
      drawMossTufts(ctx, px, base - 79, 24, px + 3);
    });

    return c;
  }

  // ==========================================================================
  // LAYER 5 (1.00x): 16-Bit Beveled Flagstone Path & Muted Subterranean Strata
  // ==========================================================================
  function buildLayer5GroundTile() {
    const gw = LAYER_W * 2;
    const { c, ctx } = makeCanvas(gw, LAYER_H - GROUND_Y);
    const h = c.height; // 84 px

    // Deep muted subterranean earth & misty-slate mortar base
    ctx.fillStyle = '#0b111c';
    ctx.fillRect(0, 0, gw, h);
    fillDitherBand16(ctx, 0, 18, gw, h - 18, ['#0e1624', '#0b111c', '#080c15'], 2);

    // 16-bit Softened Beveled Flagstones (y = 0..17) with varied block widths, subtle cracks & muted moss
    ctx.fillStyle = '#141e2e';
    ctx.fillRect(0, 0, gw, 18);
    let sx = 0;
    let sIdx = 0;
    while (sx < gw) {
      const sw = 28 + Math.floor(hash2(sIdx, 91) * 26);
      const bw = Math.min(sw - 2, gw - sx);
      if (bw >= 6) {
        const tone = hash2(sIdx, 43);
        const body = tone < 0.3 ? '#1c2a3f' : tone > 0.7 ? '#273a55' : '#22324a';
        ctx.fillStyle = body;
        ctx.fillRect(sx, 1, bw, 15);
        // Softened top highlight rim
        ctx.fillStyle = tone > 0.5 ? '#3e587d' : '#324869';
        ctx.fillRect(sx, 1, bw, 1);
        ctx.fillStyle = '#2b3f5e';
        ctx.fillRect(sx, 2, bw, 3);
        // Bottom bevel shadow
        ctx.fillStyle = '#141e2e';
        ctx.fillRect(sx, 13, bw, 3);
        // Hairline stone crack
        if (tone > 0.75 && bw > 14) {
          ctx.fillStyle = '#121a29';
          ctx.fillRect(sx + 8, 3, 1, 5);
          ctx.fillRect(sx + 9, 7, 3, 1);
        }
        // Grass & moss tucked into stone seam
        if (tone < 0.45) {
          ctx.fillStyle = '#164239';
          ctx.fillRect(sx - 2, 0, 6, 3);
          ctx.fillStyle = '#28695a';
          ctx.fillRect(sx - 1, 0, 3, 2);
        }
      }
      sx += sw;
      sIdx++;
    }
    // Second lower muted masonry course (y = 18..28)
    for (let lx = 14; lx < gw; lx += 38) {
      ctx.fillStyle = '#131c2b';
      ctx.fillRect(lx, 18, 35, 9);
      ctx.fillStyle = '#1d2b42';
      ctx.fillRect(lx, 18, 35, 2);
    }

    drawMossTufts(ctx, 0, 0, gw, 77);

    // Sparse muted buried cemetery niches & bones below ground lip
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
        ctx.fillStyle = '#04070d';
        ctx.fillRect(nx, 32, 46, 36);
        ctx.fillStyle = '#17253d';
        ctx.fillRect(nx - 2, 29, 50, 4);
        ctx.fillStyle = '#253959';
        ctx.fillRect(nx - 2, 29, 50, 1);
        ctx.fillStyle = '#334155';
        ctx.fillRect(nx + 10, 50, 9, 9);
        ctx.fillRect(nx + 25, 51, 8, 8);
        ctx.fillStyle = '#04070d';
        ctx.fillRect(nx + 12, 53, 2, 2);
        ctx.fillRect(nx + 16, 53, 2, 2);
        ctx.fillRect(nx + 27, 54, 2, 2);
      } else if (sp.kind === 'bones') {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(nx, 46, 18, 3);
        ctx.fillRect(nx + 3, 51, 12, 2);
        ctx.fillRect(nx + 5, 55, 10, 2);
        ctx.fillRect(nx + 26, 59, 15, 3);
      } else {
        ctx.fillStyle = '#273549';
        ctx.fillRect(nx, 52, 10, 9);
        ctx.fillStyle = '#04070d';
        ctx.fillRect(nx + 2, 55, 2, 2);
        ctx.fillRect(nx + 6, 55, 2, 2);
        ctx.fillStyle = '#192334';
        ctx.fillRect(nx + 14, 57, 13, 3);
      }
    }

    return c;
  }

  function buildPlatformTile(widthPx, levelId = 1) {
    const nw = Math.max(48, Math.round(widthPx));
    const nh = 22;
    const { c, ctx } = makeCanvas(nw, nh);
    if (levelId === 1) {
      // 16-bit carved cemetery stone platform with softened misty-slate slabs, moss cushions & corbels
      drawAshlarWall16(
        ctx,
        0,
        0,
        nw,
        13,
        { mortar: '#151f30', dark: '#192538', mid: '#1f2e45', light: '#273954', rim: '#3e587d', mossDark: '#164239' },
        nw + 17,
        13
      );
      drawMossTufts(ctx, 0, 0, nw, 33);
      // Hanging moss/root tendrils
      for (let rx = 14; rx < nw - 10; rx += 28) {
        ctx.fillStyle = '#164239';
        ctx.fillRect(rx, 12, 3, 5 + (rx % 3));
      }
      // Carved stepped stone corbels underneath
      for (let bx = 10; bx < nw - 14; bx += 34) {
        ctx.fillStyle = '#141d2e';
        ctx.fillRect(bx, 13, 14, 6);
        ctx.fillRect(bx + 3, 19, 8, 3);
        ctx.fillStyle = '#1f2e45';
        ctx.fillRect(bx + 1, 13, 11, 4);
        ctx.fillStyle = '#375075';
        ctx.fillRect(bx + 1, 13, 11, 1);
      }
      return c;
    }

    const themes = {
      1: { body: '#1c2a3f', top: '#3e587d', seam: '#141d2e', corbel: '#182438', moss: true },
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
      const lobes = [
        [0, 0, rx, ry],
        [-rx * 0.55, ry * 0.22, rx * 0.62, ry * 0.72],
        [rx * 0.52, ry * 0.25, rx * 0.58, ry * 0.68],
        [-rx * 0.22, -ry * 0.35, rx * 0.54, ry * 0.76],
        [rx * 0.24, -ry * 0.28, rx * 0.48, ry * 0.68]
      ];
      g.fillStyle = shadowCol;
      lobes.forEach(([ox, oy, lr, hr]) => {
        g.beginPath();
        g.ellipse(Math.round(cx + ox), Math.round(cy + oy + 4), Math.round(lr), Math.round(hr), 0, 0, Math.PI * 2);
        g.fill();
      });
      g.fillStyle = baseCol;
      lobes.forEach(([ox, oy, lr, hr]) => {
        g.beginPath();
        g.ellipse(Math.round(cx + ox), Math.round(cy + oy), Math.round(lr * 0.94), Math.round(hr * 0.88), 0, 0, Math.PI * 2);
        g.fill();
      });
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
        cloudsFar: buildStage1CloudLayer({
          deep: 'rgba(7, 13, 25, 0.56)',
          mid: 'rgba(15, 25, 44, 0.46)',
          light: 'rgba(28, 46, 76, 0.32)',
          rim: 'rgba(125, 185, 224, 0.20)'
        }, 0),
        cloudsNear: buildStage1CloudLayer({
          deep: 'rgba(6, 11, 22, 0.48)',
          mid: 'rgba(18, 32, 54, 0.38)',
          light: 'rgba(34, 58, 88, 0.28)',
          rim: 'rgba(165, 210, 238, 0.24)'
        }, 1),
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

  const STAGE1_CRESSET_ANCHORS = [
    { x: 148, y: GROUND_Y - 56, seed: 11 },
    { x: 256, y: GROUND_Y - 58, seed: 23 },
    { x: 560, y: GROUND_Y - 56, seed: 37 },
    { x: 702, y: GROUND_Y - 58, seed: 53 }
  ];
  const STAGE1_SOUL_ANCHORS = [
    { x: 162, y: GROUND_Y - 62, seed: 61 },
    { x: 454, y: GROUND_Y - 60, seed: 79 },
    { x: 598, y: GROUND_Y - 62, seed: 89 },
    { x: 768, y: GROUND_Y - 60, seed: 97 }
  ];

  function drawStoneObelisk(ctx, ox, base, h = 92, colBody = '#1c2a40', colShade = '#141e2e', colRim = '#334a6e') {
    const bw = 28;
    const plPal = { mortar: '#141d2e', dark: colShade, mid: colBody, light: colRim, rim: '#3e587d', mossDark: '#164239' };
    drawAshlarWall16(ctx, ox - bw / 2 - 4, base - 13, bw + 8, 13, plPal, ox, 6);
    drawAshlarWall16(ctx, ox - bw / 2, base - 25, bw, 12, plPal, ox + 7, 6);
    ctx.fillStyle = colRim;
    ctx.fillRect(ox - bw / 2 - 4, base - 13, bw + 8, 2);
    ctx.fillRect(ox - bw / 2, base - 25, bw, 2);

    // Tapered carved granite shaft with fluting, shadow face & moonlight rim
    ctx.fillStyle = colBody;
    ctx.beginPath();
    ctx.moveTo(ox - 11, base - 25);
    ctx.lineTo(ox - 6, base - h + 16);
    ctx.lineTo(ox, base - h);
    ctx.lineTo(ox + 6, base - h + 16);
    ctx.lineTo(ox + 11, base - 25);
    ctx.closePath();
    ctx.fill();

    // Right shadow facet
    ctx.fillStyle = colShade;
    ctx.beginPath();
    ctx.moveTo(ox + 1, base - 25);
    ctx.lineTo(ox + 1, base - h + 4);
    ctx.lineTo(ox + 6, base - h + 16);
    ctx.lineTo(ox + 11, base - 25);
    ctx.closePath();
    ctx.fill();

    // Left sunlit chamfer & pyramidion tip
    ctx.fillStyle = colRim;
    ctx.fillRect(ox - 9, base - h + 20, 2, h - 46);
    ctx.fillRect(ox - 5, base - h + 15, 10, 2);
    // Horizontal stone block seams & crack
    ctx.fillStyle = colShade;
    for (let sy = base - 42; sy > base - h + 24; sy -= 16) {
      ctx.fillRect(ox - 7, sy, 14, 1);
    }
    drawMossTufts(ctx, ox - bw / 2 - 2, base - 13, bw + 4, ox + 19);
  }

  function drawCelticMonument(ctx, cx, base, h = 88, colBody = '#1c2a40', colRim = '#334a6e') {
    const pal = { mortar: '#141d2e', dark: '#141e2e', mid: colBody, light: colRim, rim: '#3e587d', mossDark: '#164239' };
    drawAshlarWall16(ctx, cx - 19, base - 15, 38, 15, pal, cx, 7);
    drawAshlarWall16(ctx, cx - 14, base - 24, 28, 9, pal, cx + 5, 5);
    // Shaft & arms with carved beveled borders
    ctx.fillStyle = '#121b2b';
    ctx.fillRect(cx - 7, base - h - 1, 14, h - 22);
    ctx.fillRect(cx - 25, base - h + 15, 50, 12);
    ctx.fillStyle = colBody;
    ctx.fillRect(cx - 6, base - h, 12, h - 24);
    ctx.fillRect(cx - 24, base - h + 16, 48, 10);
    // Carved Celtic ring & inner boss relief
    ctx.strokeStyle = '#121b2b';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(cx, base - h + 21, 15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = colRim;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, base - h + 21, 15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#3e587d';
    ctx.fillRect(cx - 6, base - h, 12, 2);
    ctx.fillRect(cx - 24, base - h + 16, 48, 2);
    ctx.fillRect(cx - 5, base - h + 2, 2, h - 28);
    // Center carved knot boss
    ctx.fillStyle = '#3e587d';
    ctx.fillRect(cx - 3, base - h + 18, 6, 6);
    ctx.fillStyle = '#141e2e';
    ctx.fillRect(cx - 1, base - h + 20, 2, 2);
    drawMossTufts(ctx, cx - 22, base - h + 16, 44, cx);
  }

  function drawWeepingAngelStatue(ctx, ax, base) {
    const pal = { mortar: '#141d2e', dark: '#172336', mid: '#1f2e45', light: '#2b4061', rim: '#3e587d', mossDark: '#164239' };
    // Stepped 16-bit ashlar pedestal
    drawAshlarWall16(ctx, ax - 26, base - 15, 52, 15, pal, ax, 7);
    drawAshlarWall16(ctx, ax - 19, base - 47, 38, 32, pal, ax + 3, 8);
    ctx.fillStyle = '#2d4363';
    ctx.fillRect(ax - 22, base - 50, 44, 4);
    ctx.fillStyle = '#415d85';
    ctx.fillRect(ax - 22, base - 50, 44, 1);

    // Sculpted layered feathered stone wings
    [-1, 1].forEach((dir) => {
      ctx.fillStyle = '#1a273d';
      ctx.beginPath();
      ctx.moveTo(ax + dir * 4, base - 78);
      ctx.lineTo(ax + dir * 26, base - 106);
      ctx.lineTo(ax + dir * 24, base - 64);
      ctx.lineTo(ax + dir * 6, base - 52);
      ctx.closePath();
      ctx.fill();

      // Layered feather ridges
      ctx.fillStyle = '#283d5c';
      for (let f = 0; f < 4; f++) {
        ctx.fillRect(ax + dir * (10 + f * 3) - (dir < 0 ? 5 : 0), base - 94 + f * 8, 6, 4);
      }
      ctx.fillStyle = '#3d5880';
      ctx.fillRect(ax + dir * 23 - (dir < 0 ? 3 : 0), base - 104, 3, 28);
    });

    // Draped fluted marble robe & praying arms
    ctx.fillStyle = '#20314a';
    ctx.beginPath();
    ctx.moveTo(ax - 13, base - 50);
    ctx.lineTo(ax - 8, base - 86);
    ctx.lineTo(ax + 8, base - 86);
    ctx.lineTo(ax + 14, base - 50);
    ctx.closePath();
    ctx.fill();
    // Pleated robe highlights & shadows
    ctx.fillStyle = '#2e4566';
    ctx.fillRect(ax - 7, base - 84, 3, 33);
    ctx.fillRect(ax - 1, base - 82, 2, 31);
    ctx.fillStyle = '#162336';
    ctx.fillRect(ax + 3, base - 83, 2, 32);
    ctx.fillStyle = '#415d85';
    ctx.fillRect(ax - 8, base - 84, 2, 24);

    // Veiled bowed head & folded praying hands
    ctx.fillStyle = '#263a57';
    ctx.beginPath();
    ctx.arc(ax - 1, base - 94, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3d5880';
    ctx.beginPath();
    ctx.arc(ax - 3, base - 96, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2d4363';
    ctx.fillRect(ax - 4, base - 85, 6, 6);
    drawMossTufts(ctx, ax - 19, base - 50, 38, ax + 11);
  }

  function drawFamilyBoxTomb(ctx, tx, base, w = 68, h = 34) {
    const pal = { mortar: '#141d2e', dark: '#172336', mid: '#1f2e45', light: '#2b4061', rim: '#3d5880', mossDark: '#164239' };
    drawAshlarWall16(ctx, tx - 5, base - 9, w + 10, 9, pal, tx, 9);
    drawAshlarWall16(ctx, tx, base - h, w, h - 9, pal, tx + 5, 8);
    // Carved recessed stone panels with bevels
    const pw = Math.floor((w - 22) / 2);
    [tx + 8, tx + Math.floor(w / 2) + 3].forEach((px) => {
      ctx.fillStyle = '#131c2b';
      ctx.fillRect(px, base - h + 6, pw, h - 19);
      ctx.fillStyle = '#2d4363';
      ctx.fillRect(px, base - h + 6 + h - 19, pw, 1);
      ctx.fillRect(px + pw - 1, base - h + 6, 1, h - 19);
    });
    // Heavy bevelled sarcophagus lid
    ctx.fillStyle = '#22334d';
    ctx.beginPath();
    ctx.moveTo(tx - 5, base - h);
    ctx.lineTo(tx + 8, base - h - 11);
    ctx.lineTo(tx + w - 8, base - h - 11);
    ctx.lineTo(tx + w + 5, base - h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#152033';
    ctx.fillRect(tx - 4, base - h - 2, w + 8, 2);
    ctx.fillStyle = '#3d5880';
    ctx.fillRect(tx + 8, base - h - 11, w - 16, 2);
    drawMossTufts(ctx, tx, base - h - 11, w, tx + 9);
  }

  function buildStage1Act2Near() {
    const { c, ctx: ng } = makeCanvas(LAYER_W, LAYER_H);
    const base = GROUND_Y;
    const fenceWallPal = { mortar: '#141d2e', dark: '#172336', mid: '#1f2e45', light: '#293e5c', rim: '#3b557a', mossDark: '#164239' };

    // 1. Tall fluted granite obelisk on left
    drawStoneObelisk(ng, 84, base, 98);

    // 2. Wrought-iron family plot railings with ashlar stone plinths & piers
    [136, 476].forEach((fx) => {
      const fw = 128;
      drawAshlarWall16(ng, fx, base - 13, fw, 13, fenceWallPal, fx, 6);
      drawAshlarWall16(ng, fx - 4, base - 58, 13, 58, fenceWallPal, fx + 3, 8);
      drawAshlarWall16(ng, fx + fw - 9, base - 58, 13, 58, fenceWallPal, fx + 9, 8);
      ng.fillStyle = '#2d4363';
      ng.fillRect(fx - 6, base - 61, 17, 4);
      ng.fillRect(fx + fw - 11, base - 61, 17, 4);
      ng.fillStyle = '#425e85';
      ng.fillRect(fx - 6, base - 61, 17, 1);
      ng.fillRect(fx + fw - 11, base - 61, 17, 1);

      // Forged iron rails & spear finials
      ng.fillStyle = '#040910';
      ng.fillRect(fx + 9, base - 43, fw - 18, 3);
      ng.fillRect(fx + 9, base - 24, fw - 18, 2);
      for (let px = fx + 17; px < fx + fw - 12; px += 11) {
        if (px % 44 === 0) continue;
        ng.fillStyle = '#040910';
        ng.fillRect(px, base - 53, 3, 40);
        ng.fillRect(px - 1, base - 56, 5, 3);
        ng.fillRect(px, base - 58, 3, 2);
        ng.fillStyle = '#1f3b54';
        ng.fillRect(px, base - 52, 1, 38);
      }
    });

    // 3. Centerpiece Weeping Angel Statue on stepped plinth (Design 1 Part B)
    drawWeepingAngelStatue(ng, 232, base);

    // 4. Heavy Raised Family Box-Tomb (center)
    drawFamilyBoxTomb(ng, 344, base, 74, 36);

    // 5. Ornate Celtic Wheel-Cross Monument (center-right)
    drawCelticMonument(ng, 636, base, 90);

    // 6. Second Family Vault Sarcophagus (far right)
    drawFamilyBoxTomb(ng, 696, base, 64, 32);

    // Dithered chilly teal-emerald graveyard mist veil pooling at monument bases
    fillDitherBand16(ng, 0, base - 52, LAYER_W, 52, ['rgba(6, 26, 30, 0)', 'rgba(8, 34, 38, 0.35)', 'rgba(10, 44, 48, 0.62)'], 2);
    return c;
  }

  /** World-anchored 16-bit Grand Mausoleum & Wrought-Iron Boss Courtyard for Design 1 Part C. */
  function buildStage1BossMausoleum() {
    const PAD_X = 96;
    const mw = 920 + PAD_X * 2;
    const { c, ctx: mc } = makeCanvas(mw, LAYER_H);
    c._padX = PAD_X;
    mc.save();
    mc.translate(PAD_X, 0);
    const base = GROUND_Y;
    const mPal = { mortar: '#141d2e', dark: '#172336', mid: '#1d2b42', light: '#263852', rim: '#375075', mossDark: '#164239' };

    // 1. Approach wing fence & stone entrance pier (localX = 12..90)
    drawAshlarWall16(mc, 12, base - 16, 78, 16, mPal, 12, 8);
    mc.fillStyle = '#0d1522';
    mc.fillRect(14, base - 50, 74, 3);
    for (let px = 18; px < 86; px += 11) {
      mc.fillStyle = '#0d1522';
      mc.fillRect(px, base - 62, 3, 46);
      mc.fillRect(px - 1, base - 65, 5, 3);
      mc.fillStyle = '#253954';
      mc.fillRect(px, base - 60, 1, 42);
    }
    drawAshlarWall16(mc, 74, base - 82, 20, 82, mPal, 41, 9);
    mc.fillStyle = '#3b557a';
    mc.fillRect(70, base - 86, 28, 4);

    // 2. 16-bit layered foliage trees framing boss courtyard behind fence (zero edge clip thanks to PAD_X)
    draw16BitTree(mc, 42, base - 12, { scale: 1.18, variant: 1, shade: 3, thick: true, leafAlpha: 1 });
    draw16BitTree(mc, 712, base - 12, { scale: 1.12, variant: 2, shade: 1, thick: true, leafAlpha: 1 });
    draw16BitTree(mc, 838, base - 14, { scale: 1.06, variant: 0, shade: 3, thick: true, leafAlpha: 1 });

    // 3. Spiked wrought-iron boss courtyard fence (localX = 326..910)
    drawAshlarWall16(mc, 326, base - 18, 584, 18, mPal, 55, 9);
    mc.fillStyle = '#04080f';
    mc.fillRect(326, base - 56, 584, 3);
    mc.fillRect(326, base - 34, 584, 2);
    for (let px = 336; px < 906; px += 12) {
      mc.fillStyle = '#04080f';
      mc.fillRect(px, base - 72, 3, 54);
      mc.fillRect(px - 1, base - 76, 5, 4);
      mc.fillRect(px, base - 79, 3, 3);
      mc.fillStyle = '#24435e';
      mc.fillRect(px, base - 70, 1, 50);
    }
    [454, 594, 734, 874].forEach((pierX) => {
      drawAshlarWall16(mc, pierX, base - 84, 20, 84, mPal, pierX, 9);
      mc.fillStyle = '#2e4566';
      mc.fillRect(pierX - 3, base - 88, 26, 5);
      mc.fillStyle = '#415d85';
      mc.fillRect(pierX - 3, base - 89, 26, 2);
      // Carved stone ball finial
      mc.fillStyle = '#22344f';
      mc.fillRect(pierX + 5, base - 97, 10, 8);
      mc.fillStyle = '#3b557a';
      mc.fillRect(pierX + 6, base - 97, 4, 4);
    });

    // 4. Grand 16-Bit Classical-Gothic Family Mausoleum Facade (localX = 90..330, center = 210)
    const mx = 90;
    const mWidth = 240;
    const cx = mx + mWidth / 2;

    // Stepped ashlar threshold plinths
    drawAshlarWall16(mc, mx - 10, base - 10, mWidth + 20, 10, mPal, 1, 10);
    drawAshlarWall16(mc, mx, base - 20, mWidth, 10, mPal, 2, 10);

    // Main ashlar stone cella
    drawAshlarWall16(mc, mx + 12, base - 134, mWidth - 24, 114, mPal, 7, 10);

    // 4 Fluted Classical Pilasters with carved bases, shafts & Corinthian capitals
    [mx + 18, mx + 52, mx + mWidth - 68, mx + mWidth - 34].forEach((px) => {
      drawAshlarWall16(mc, px, base - 132, 16, 112, { ...mPal, mid: '#21334d', light: '#2d4466' }, px, 14);
      // Vertical column fluting grooves
      mc.fillStyle = '#141e2e';
      mc.fillRect(px + 4, base - 128, 2, 102);
      mc.fillRect(px + 10, base - 128, 2, 102);
      mc.fillStyle = '#3b557a';
      mc.fillRect(px + 2, base - 128, 2, 102);
      // Capital & plinth base
      mc.fillStyle = '#2e4566';
      mc.fillRect(px - 3, base - 136, 22, 5);
      mc.fillRect(px - 2, base - 25, 20, 5);
      mc.fillStyle = '#415d85';
      mc.fillRect(px - 3, base - 136, 22, 2);
    });

    // Entablature & Dentil Cornice
    drawAshlarWall16(mc, mx + 4, base - 151, mWidth - 8, 16, mPal, 9, 8);
    mc.fillStyle = '#141d2e';
    for (let dx = mx + 6; dx < mx + mWidth - 8; dx += 8) {
      mc.fillRect(dx, base - 139, 4, 3);
    }
    mc.fillStyle = '#3e587d';
    mc.fillRect(mx - 2, base - 153, mWidth + 4, 3);

    // Triangular Pediment with Recessed Tympanum & Carved Stone Cross Finial
    mc.fillStyle = '#15283d';
    mc.beginPath();
    mc.moveTo(mx - 8, base - 153);
    mc.lineTo(cx, base - 199);
    mc.lineTo(mx + mWidth + 8, base - 153);
    mc.closePath();
    mc.fill();
    mc.strokeStyle = '#497ca8';
    mc.lineWidth = 3;
    mc.beginPath();
    mc.moveTo(mx - 6, base - 153);
    mc.lineTo(cx, base - 199);
    mc.lineTo(mx + mWidth + 6, base - 153);
    mc.stroke();

    // Recessed tympanum panel & carved skull-cross medallion
    mc.fillStyle = '#0b1624';
    mc.beginPath();
    mc.moveTo(mx + 26, base - 157);
    mc.lineTo(cx, base - 187);
    mc.lineTo(mx + mWidth - 26, base - 157);
    mc.closePath();
    mc.fill();
    mc.fillStyle = '#2d4f6e';
    mc.fillRect(cx - 2, base - 178, 4, 15);
    mc.fillRect(cx - 7, base - 173, 14, 4);

    // Peak Cross Finial
    mc.fillStyle = '#2f5273';
    mc.fillRect(cx - 4, base - 226, 8, 27);
    mc.fillRect(cx - 11, base - 217, 22, 6);
    mc.fillStyle = '#6096c4';
    mc.fillRect(cx - 3, base - 226, 6, 2);
    mc.fillRect(cx - 11, base - 217, 22, 2);

    // Arched Mausoleum Vault Doorway with Voussoir Arch Stones & Wrought-Iron Gate
    const gx = cx - 34;
    const gw = 68;
    // Outer stone archivolts / radiating voussoir surround
    mc.fillStyle = '#2b4d6e';
    mc.beginPath();
    mc.arc(cx, base - 92, gw / 2 + 6, Math.PI, 0);
    mc.fill();
    mc.fillRect(gx - 6, base - 92, gw + 12, 72);
    // Keystone & voussoir joint lines
    mc.fillStyle = '#08101c';
    for (let a = 1; a <= 7; a++) {
      const ang = Math.PI + (a * Math.PI) / 8;
      mc.fillRect(Math.round(cx + Math.cos(ang) * (gw / 2 + 2)), Math.round(base - 92 + Math.sin(ang) * (gw / 2 + 2)), 2, 3);
    }
    mc.fillStyle = '#5386b3';
    mc.fillRect(cx - 4, base - 92 - gw / 2 - 7, 8, 8);

    // Deep dark crypt interior + pulsing emerald mist base
    mc.fillStyle = '#02060a';
    mc.fillRect(gx, base - 92, gw, 72);
    mc.beginPath();
    mc.arc(cx, base - 92, gw / 2, Math.PI, 0);
    mc.fill();

    const cryptGlow = mc.createLinearGradient(0, base - 100, 0, base - 20);
    cryptGlow.addColorStop(0, 'rgba(16, 185, 129, 0.04)');
    cryptGlow.addColorStop(1, 'rgba(20, 184, 166, 0.34)');
    mc.fillStyle = cryptGlow;
    mc.fillRect(gx + 2, base - 92, gw - 4, 72);

    // Wrought-iron gate bars, spear tips & lock plate
    for (let bx = gx + 8; bx < gx + gw - 4; bx += 9) {
      mc.fillStyle = '#09121c';
      mc.fillRect(bx, base - 120, 3, 100);
      mc.fillStyle = '#2a4a69';
      mc.fillRect(bx, base - 118, 1, 96);
    }
    mc.fillStyle = '#09121c';
    mc.fillRect(gx, base - 64, gw, 5);
    mc.fillRect(gx, base - 92, gw, 4);
    mc.fillStyle = '#38628a';
    mc.fillRect(cx - 5, base - 67, 10, 10);

    // Flanking Carved Stone Brazier Pedestals (Design 1 Boss Mausoleum)
    [mx + 24, mx + mWidth - 24].forEach((bx) => {
      drawAshlarWall16(mc, bx - 13, base - 44, 26, 24, mPal, bx, 8);
      mc.fillStyle = '#3c6a94';
      mc.fillRect(bx - 15, base - 47, 30, 4);
      mc.fillStyle = '#6096c4';
      mc.fillRect(bx - 15, base - 47, 30, 1);
      mc.fillStyle = '#0c1826';
      mc.fillRect(bx - 11, base - 52, 22, 5);
      mc.fillStyle = '#2d4f6e';
      mc.fillRect(bx - 11, base - 52, 22, 1);
    });

    drawMossTufts(mc, mx + 12, base - 134, mWidth - 24, 88);

    // Soft horizontally-feathered gradient mist hugging mausoleum base (no edge seams)
    for (let lx = -PAD_X; lx < 920 + PAD_X; lx += 4) {
      const edgeL = Math.max(0, Math.min(1, (lx + PAD_X) / (PAD_X + 24)));
      const edgeR = Math.max(0, Math.min(1, (920 + PAD_X - lx) / (PAD_X + 24)));
      const edge = Math.min(edgeL, edgeR);
      if (edge <= 0.01) continue;
      const g = mc.createLinearGradient(0, base - 46, 0, base);
      g.addColorStop(0, 'rgba(10, 42, 46, 0)');
      g.addColorStop(0.55, `rgba(10, 42, 46, ${(0.18 * edge).toFixed(3)})`);
      g.addColorStop(1, `rgba(10, 42, 46, ${(0.38 * edge).toFixed(3)})`);
      mc.fillStyle = g;
      mc.fillRect(lx, base - 46, 4, 46);
    }
    mc.restore();
    return c;
  }

  function buildAct2MidLayer(levelId) {
    const { c, ctx: mg } = makeCanvas(LAYER_W, LAYER_H);
    const base = GROUND_Y;
    if (levelId === 1) {
      // Stage I Part B (Design 1): 16-Bit Multi-Tiered Elevated Graveyard Ridge with Stone Steps, Iron Railings & Monuments
      const ridgeY = (x) => {
        const th = (x / LAYER_W) * Math.PI * 2;
        return base - 52 - Math.sin(th) * 14 - Math.cos(th * 2) * 5;
      };

      // Terraced earth & ashlar retaining wall along the ridge
      const ridgePal = { mortar: '#141d2e', dark: '#172336', mid: '#1d2b42', light: '#253752', rim: '#375075', mossDark: '#164239' };
      mg.fillStyle = '#111a29';
      mg.beginPath();
      mg.moveTo(0, base);
      for (let x = 0; x <= LAYER_W; x += 6) mg.lineTo(x, ridgeY(x));
      mg.lineTo(LAYER_W, base);
      mg.closePath();
      mg.fill();

      // Ashlar stone retaining courses along ridge face
      for (let x = 0; x < LAYER_W; x += 28) {
        const y = Math.round(ridgeY(x));
        const h = base - y;
        drawAshlarWall16(mg, x, y + 4, 28, Math.min(34, h), ridgePal, x + 7, 9);
      }

      // Stone coping crest
      mg.strokeStyle = '#2a4d6b';
      mg.lineWidth = 3;
      mg.beginPath();
      for (let x = -8; x <= LAYER_W + 8; x += 6) {
        const y = ridgeY(x);
        if (x === -8) mg.moveTo(x, y);
        else mg.lineTo(x, y);
      }
      mg.stroke();

      // Carved stone stairway climbing the graveyard terrace (Design 1 Part B signature detail)
      const stairX = 368;
      for (let s = 0; s < 6; s++) {
        const sx = stairX + s * 10;
        const sy = base - 8 - s * 7;
        mg.fillStyle = '#0c1826';
        mg.fillRect(sx, sy, 34 - s * 2, 8);
        mg.fillStyle = '#294b6b';
        mg.fillRect(sx, sy, 34 - s * 2, 2);
      }

      // Spiked wrought-iron perimeter fence running along the elevated cemetery slope
      mg.fillStyle = '#040910';
      for (let fx = 0; fx < LAYER_W; fx += 10) {
        const fy = ridgeY(fx);
        mg.fillRect(fx, fy - 24, 2, 24);
        mg.fillRect(fx - 1, fy - 27, 4, 3);
      }
      mg.beginPath();
      for (let x = 0; x <= LAYER_W; x += 16) {
        const y = ridgeY(x) - 18;
        if (x === 0) mg.moveTo(x, y);
        else mg.lineTo(x, y);
      }
      mg.strokeStyle = '#040910';
      mg.lineWidth = 2;
      mg.stroke();

      // Tall distant monuments perched on the cemetery ridge
      drawStoneObelisk(mg, 206, Math.round(ridgeY(206)) + 4, 78, '#0d1d2b', '#060e16', '#244561');
      drawCelticMonument(mg, 464, Math.round(ridgeY(464)) + 4, 68, '#0d1d2b', '#244561');
      drawStoneObelisk(mg, 616, Math.round(ridgeY(616)) + 4, 64, '#0d1d2b', '#060e16', '#244561');

      fillDitherBand16(mg, 0, base - 110, LAYER_W, 110, ['rgba(6, 22, 28, 0)', 'rgba(8, 30, 36, 0.36)', 'rgba(10, 38, 42, 0.64)'], 2);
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
    const padX = bossCanvas._padX || 0;
    const sx = Math.round(bossOriginX - camX);
    if (sx - padX + bossCanvas.width < -20 || sx - padX > w + 20) return;

    ctx.drawImage(bossCanvas, sx - padX, 0);

    // Pulsing emerald crypt mist spilling out of the arched mausoleum gate (smooth radial gradient)
    const gateCx = sx + 210;
    const gateCy = GROUND_Y - 28;
    const gatePulse = 0.22 + 0.12 * Math.sin(t * 2.4);
    ctx.save();
    ctx.translate(gateCx, gateCy);
    ctx.scale(1, 0.48);
    const gateMist = ctx.createRadialGradient(0, 0, 2, 0, 0, 38);
    gateMist.addColorStop(0, `rgba(45, 212, 191, ${gatePulse.toFixed(3)})`);
    gateMist.addColorStop(0.55, `rgba(20, 184, 166, ${(gatePulse * 0.45).toFixed(3)})`);
    gateMist.addColorStop(1, 'rgba(20, 184, 166, 0)');
    ctx.fillStyle = gateMist;
    ctx.beginPath();
    ctx.arc(0, 0, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Twin live animated 16-bit emerald-cyan spectral flames on the mausoleum brazier pedestals
    draw16BitBrazier(ctx, sx + 114, GROUND_Y - 52, t, 41, 'emerald');
    draw16BitBrazier(ctx, sx + 306, GROUND_Y - 52, t, 73, 'emerald');
  }

  const STAGE1_PART_A_TREES = [
    { px: 84, scale: 0.94, variant: 0, shade: 0, thick: false },
    { px: 198, scale: 0.84, variant: 3, shade: 2, thick: false },
    { px: 560, scale: 0.92, variant: 2, shade: 1, thick: false },
    { px: 738, scale: 0.96, variant: 1, shade: 2, thick: false },
    { px: 884, scale: 0.90, variant: 0, shade: 1, thick: false },
    { px: 1004, scale: 0.88, variant: 2, shade: 2, thick: false }
  ];

  const STAGE1_PART_B_TREE_STYLES = [
    { scale: 1.24, variant: 0, shade: 3, thick: true },
    { scale: 1.32, variant: 1, shade: 1, thick: true },
    { scale: 1.20, variant: 2, shade: 3, thick: true },
    { scale: 1.26, variant: 1, shade: 3, thick: true },
    { scale: 1.34, variant: 2, shade: 1, thick: true },
    { scale: 1.12, variant: 0, shade: 0, thick: true }
  ];

  /** Render solid Part A & Part B 16-bit trees in continuous parallax space so they scroll in naturally without fading. */
  function drawStage1Trees(ctx, w, camX, level) {
    const rate = 0.30;
    const pxCam = camX * rate;
    const checkpointX = (level && level.checkpointX) || 3680;
    const partBStartPx = Math.round(checkpointX * rate) + 24;
    const bossCutPx = Math.round((((level && level.bossArenaX) || 7100) - 240) * rate);

    for (const tr of STAGE1_PART_A_TREES) {
      if (tr.px >= partBStartPx - 60) continue;
      const sx = Math.round(tr.px - pxCam);
      if (sx < -150 || sx > w + 150) continue;
      draw16BitTree(ctx, sx, GROUND_Y - 6, {
        scale: tr.scale,
        variant: tr.variant,
        shade: tr.shade,
        thick: tr.thick,
        leafAlpha: 1
      });
    }

    const stride = 116;
    const startIdx = Math.max(0, Math.floor((pxCam - 150 - partBStartPx) / stride));
    const endIdx = Math.ceil((pxCam + w + 150 - partBStartPx) / stride);
    for (let i = startIdx; i <= endIdx; i++) {
      const px = partBStartPx + i * stride + ((i * 29) % 19) - 9;
      if (px >= bossCutPx) break;
      const sx = Math.round(px - pxCam);
      if (sx < -150 || sx > w + 150) continue;
      const spec = STAGE1_PART_B_TREE_STYLES[i % STAGE1_PART_B_TREE_STYLES.length];
      draw16BitTree(ctx, sx, GROUND_Y - 16, {
        scale: spec.scale,
        variant: spec.variant,
        shade: spec.shade,
        thick: spec.thick,
        leafAlpha: 1
      });
    }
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

    // Distant woodland treeline along the valley horizon (solid across Part A -> B -> C, zero fade)
    if (S1.backForest) {
      blitTiledLayer(ctx, S1.backForest, camX * 0.07);
    }

    // St. Cuthbert's Kirk stays solid across the transition and scrolls naturally off-screen left
    if (S1.kirk) {
      const kirkScreenX = Math.round(430 - camX * 0.06 - S1.kirk.width / 2);
      if (kirkScreenX + S1.kirk.width > -40 && kirkScreenX < w + 40) {
        ctx.globalAlpha = 1;
        ctx.drawImage(S1.kirk, kirkScreenX, 0);

        // Pulsing warm-amber stained-glass rose-window shimmer & warm lancet pulse
        const roseX = kirkScreenX + S1.kirk.width / 2;
        ctx.globalAlpha = 0.16 + 0.10 * Math.sin(t * 2.5);
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(roseX, GROUND_Y - 86, 28, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Horizon atmosphere shift: smooth vertical gradient fog (lighter away from the floor)
    if (zoneBlend < 0.99) {
      ctx.globalAlpha = 1 - zoneBlend;
      ctx.fillStyle = getHorizonMistGrad(ctx, '1a_horizon', GROUND_Y - 135, GROUND_Y, [
        [0, 'rgba(30, 66, 84, 0)'],
        [0.55, 'rgba(30, 66, 84, 0.12)'],
        [1, 'rgba(30, 66, 84, 0.28)']
      ]);
      ctx.fillRect(0, GROUND_Y - 135, w, 135);
    }
    if (zoneBlend > 0.01) {
      ctx.globalAlpha = zoneBlend;
      ctx.fillStyle = ACT2_SKY_GLAZE[1];
      ctx.fillRect(0, 0, w, GROUND_Y);
      ctx.fillStyle = getHorizonMistGrad(ctx, '1b_horizon', GROUND_Y - 125, GROUND_Y, [
        [0, 'rgba(15, 76, 73, 0)'],
        [0.55, 'rgba(15, 76, 73, 0.14)'],
        [1, 'rgba(15, 76, 73, 0.32)']
      ]);
      ctx.fillRect(0, GROUND_Y - 125, w, 125);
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
    ctx.globalAlpha = 1;
    drawStage1Trees(ctx, w, camX, level);
    if (zoneBlend < 0.99) {
      ctx.globalAlpha = 1 - zoneBlend;
      blitTiledLayer(ctx, S1.cemetery, camX * 0.21);
      // Live 16-bit flaming iron tripod braziers along Part A churchyard path (Design 3 Part A)
      const scroll021 = Math.round(camX * 0.21);
      const firstTile = Math.floor(scroll021 / LAYER_W);
      const startX = -(scroll021 - firstTile * LAYER_W);
      for (let tileIdx = firstTile; startX + (tileIdx - firstTile) * LAYER_W < w + 80; tileIdx++) {
        const tsx = startX + (tileIdx - firstTile) * LAYER_W;
        for (let ai = 0; ai < STAGE1_CRESSET_ANCHORS.length; ai++) {
          const anc = STAGE1_CRESSET_ANCHORS[ai];
          const ax = tsx + anc.x;
          if (ax < -28 || ax > w + 28) continue;
          const h = hash2(tileIdx * 11 + ai + 3, 110);
          if (h < 0.42) continue;
          draw16BitBrazier(ctx, ax, GROUND_Y - 56, t, anc.seed + tileIdx * 17, 'warm');
        }
      }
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
        STAGE1_SOUL_ANCHORS,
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

    // Subtle atmospheric depth glaze between background parallax and 1.0x gameplay plane so action pops
    ctx.fillStyle = 'rgba(3, 7, 16, 0.24)';
    ctx.fillRect(0, 0, w, GROUND_Y);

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

  /** Draw a single zone-aware 16-bit midground gravestone onto the parallax canvas. */
  function stampStage1Gravestone(ctx, w, pxCam, gx, seed, checkpointX, bossCutX) {
    const sx = Math.round(gx - pxCam);
    if (sx < -52 || sx > w + 52) return;

    const worldApprox = gx / 0.58;
    if (worldApprox >= bossCutX) return; // Leave Boss Mausoleum courtyard clean
    const inPartB = worldApprox >= checkpointX;

    const kind = seed % 4;
    const sc = inPartB
      ? 1.14 + ((seed * 7) % 28) / 100
      : 0.86 + ((seed * 7) % 24) / 100;
    const sink = (seed * 11) % 6;
    const lean = ((((seed * 17) % 21) - 10) * (inPartB ? 0.75 : 1.15) * Math.PI) / 180;

    ctx.save();
    ctx.translate(sx, GROUND_Y + 5);
    ctx.rotate(lean);
    ctx.scale(sc, sc);
    ctx.translate(0, sink);

    if (!inPartB) {
      if (kind === 0) {
        // Part A Type 1: Beveled 16-bit Rounded Parish Headstone with Carved Border & Grass
        ctx.fillStyle = '#070e1a';
        ctx.fillRect(-8, -3, 16, 7);
        ctx.fillRect(-6, -18, 12, 15);
        ctx.fillRect(-4, -20, 8, 2);
        ctx.fillStyle = '#172740';
        ctx.fillRect(-7, -2, 14, 6);
        ctx.fillRect(-5, -17, 10, 15);
        ctx.fillRect(-3, -19, 6, 2);
        ctx.fillStyle = '#365885';
        ctx.fillRect(-5, -17, 2, 13);
        ctx.fillRect(-3, -19, 5, 1);
        ctx.fillStyle = '#0c1626';
        ctx.fillRect(-2, -13, 5, 1);
        ctx.fillRect(-2, -10, 4, 1);
      } else if (kind === 1) {
        // Part A Type 2: Grained Timber Churchyard Cross
        ctx.fillStyle = '#140c08';
        ctx.fillRect(-3, -24, 6, 24);
        ctx.fillRect(-8, -19, 16, 4);
        ctx.fillStyle = '#3d2417';
        ctx.fillRect(-2, -23, 4, 23);
        ctx.fillRect(-7, -18, 14, 2);
        ctx.fillStyle = '#633c27';
        ctx.fillRect(-2, -23, 1, 23);
        ctx.fillRect(-7, -18, 14, 1);
      } else if (kind === 2) {
        // Part A Type 3: Low Mossy Carved Slate Marker
        ctx.fillStyle = '#08101c';
        ctx.fillRect(-7, -14, 14, 17);
        ctx.fillStyle = '#182942';
        ctx.fillRect(-6, -13, 12, 16);
        ctx.fillStyle = '#2d4b75';
        ctx.fillRect(-6, -13, 10, 2);
        ctx.fillStyle = '#059669';
        ctx.fillRect(-4, -14, 6, 2);
      } else {
        // Part A Type 4: Small Gabled Stone Marker with Cross Relief
        ctx.fillStyle = '#08101c';
        ctx.fillRect(-7, -17, 14, 20);
        ctx.fillRect(-5, -20, 10, 3);
        ctx.fillStyle = '#192b45';
        ctx.fillRect(-6, -16, 12, 19);
        ctx.fillRect(-4, -19, 8, 3);
        ctx.fillStyle = '#365885';
        ctx.fillRect(-6, -16, 2, 14);
        ctx.fillStyle = '#0d1829';
        ctx.fillRect(-1, -13, 2, 6);
        ctx.fillRect(-3, -11, 6, 2);
      }
      ctx.fillStyle = '#064e3b';
      ctx.fillRect(-7, -4, 14, 3);
    } else if (kind === 0) {
      // Part B Type 1: Tall Stepped Fluted Granite Obelisk
      ctx.fillStyle = '#060f17';
      ctx.fillRect(-10, -6, 20, 10);
      ctx.fillRect(-7, -13, 14, 7);
      ctx.fillStyle = '#13273b';
      ctx.fillRect(-6, -35, 12, 22);
      ctx.fillRect(-4, -41, 8, 6);
      ctx.fillRect(-2, -45, 4, 4);
      ctx.fillStyle = '#36628a';
      ctx.fillRect(-6, -35, 2, 22);
      ctx.fillRect(-4, -41, 2, 6);
      ctx.fillStyle = '#091521';
      ctx.fillRect(2, -35, 3, 22);
    } else if (kind === 1) {
      // Part B Type 2: Ornate Celtic Ring-Cross Monument
      ctx.fillStyle = '#060f17';
      ctx.fillRect(-10, -5, 20, 9);
      ctx.fillRect(-3, -34, 6, 29);
      ctx.fillRect(-10, -27, 20, 5);
      ctx.fillStyle = '#162d42';
      ctx.fillRect(-9, -4, 18, 8);
      ctx.fillRect(-2, -33, 4, 29);
      ctx.fillRect(-9, -26, 18, 3);
      ctx.strokeStyle = '#3c6b94';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -25, 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#5389b8';
      ctx.fillRect(-2, -33, 4, 2);
    } else if (kind === 2) {
      // Part B Type 3: Raised Stone Family Box-Tomb
      ctx.fillStyle = '#060f17';
      ctx.fillRect(-16, -15, 32, 19);
      ctx.fillStyle = '#14273b';
      ctx.fillRect(-15, -14, 30, 18);
      ctx.fillStyle = '#366087';
      ctx.fillRect(-17, -17, 34, 3);
      ctx.fillStyle = '#091420';
      ctx.fillRect(-11, -11, 9, 7);
      ctx.fillRect(2, -11, 9, 7);
      ctx.fillStyle = '#059669';
      ctx.fillRect(-12, -18, 7, 2);
    } else {
      // Part B Type 4: Hooded Statue / Urn Pedestal Memorial
      ctx.fillStyle = '#060f17';
      ctx.fillRect(-10, -17, 20, 21);
      ctx.fillStyle = '#162b40';
      ctx.fillRect(-9, -16, 18, 20);
      ctx.fillRect(-5, -29, 10, 13);
      ctx.fillRect(-3, -35, 6, 6);
      ctx.fillStyle = '#3d6d96';
      ctx.fillRect(-5, -29, 3, 12);
      ctx.fillRect(-3, -35, 3, 3);
      ctx.fillStyle = '#091521';
      ctx.fillRect(-6, -13, 12, 2);
    }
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

    for (let idx = Math.max(0, idxStart); idx <= idxEnd; idx++) {
      const wx = idx * SPACING;
      const h = ((idx * 2654435761) >>> 0) % 1000;
      if (h % 100 < 12) continue;
      const gx = wx + ((h % 49) - 24);
      stampStage1Gravestone(ctx, w, pxCam, gx, h, checkpointX, bossCutX);
      if ((h % 7) === 0) {
        stampStage1Gravestone(ctx, w, pxCam, gx + 34 + (h % 14), h + 31, checkpointX, bossCutX);
      }
    }
  }

  const HORIZON_MIST_CACHE = new WeakMap();
  function getHorizonMistGrad(ctx, key, y0, y1, stops) {
    let map = HORIZON_MIST_CACHE.get(ctx);
    if (!map) {
      map = new Map();
      HORIZON_MIST_CACHE.set(ctx, map);
    }
    let g = map.get(key);
    if (!g) {
      g = ctx.createLinearGradient(0, y0, 0, y1);
      for (const [off, col] of stops) g.addColorStop(off, col);
      map.set(key, g);
    }
    return g;
  }

  const SEAMLESS_FOG_CACHE = new Map();
  const STAGE_FOG_CONFIGS = {
    '1a': {
      floorTop: 58,
      floorStops: [
        [0, 'rgba(56, 189, 248, 0)'],
        [0.48, 'rgba(56, 189, 248, 0.055)'],
        [0.86, 'rgba(34, 211, 238, 0.16)'],
        [1, 'rgba(34, 211, 238, 0)']
      ],
      back: { rgb: [96, 194, 232], h: 78, minH: 22, maxH: 58, alpha: 0.15, p: 0.40, v: -14, var: 0 },
      front: { rgb: [186, 230, 253], h: 62, minH: 14, maxH: 42, alpha: 0.11, p: 0.62, v: -26, var: 1 }
    },
    '1b': {
      floorTop: 62,
      floorStops: [
        [0, 'rgba(20, 184, 166, 0)'],
        [0.48, 'rgba(20, 184, 166, 0.08)'],
        [0.86, 'rgba(15, 118, 110, 0.20)'],
        [1, 'rgba(15, 118, 110, 0)']
      ],
      back: { rgb: [20, 184, 166], h: 82, minH: 26, maxH: 64, alpha: 0.17, p: 0.40, v: -14, var: 2 },
      front: { rgb: [110, 231, 183], h: 64, minH: 16, maxH: 44, alpha: 0.12, p: 0.62, v: -26, var: 3 }
    },
    2: {
      floorTop: 54,
      floorStops: [
        [0, 'rgba(120, 72, 48, 0)'],
        [0.50, 'rgba(104, 62, 42, 0.06)'],
        [0.86, 'rgba(92, 54, 38, 0.14)'],
        [1, 'rgba(92, 54, 38, 0)']
      ],
      back: { rgb: [130, 86, 64], h: 74, minH: 20, maxH: 54, alpha: 0.15, p: 0.42, v: -18, var: 4 },
      front: { rgb: [214, 158, 108], h: 54, minH: 12, maxH: 36, alpha: 0.09, p: 0.64, v: -30, var: 5 }
    },
    3: {
      floorTop: 64,
      floorStops: [
        [0, 'rgba(16, 120, 92, 0)'],
        [0.48, 'rgba(16, 120, 92, 0.07)'],
        [0.86, 'rgba(16, 110, 84, 0.17)'],
        [1, 'rgba(16, 110, 84, 0)']
      ],
      back: { rgb: [22, 132, 100], h: 84, minH: 26, maxH: 66, alpha: 0.17, p: 0.40, v: -12, var: 6 },
      front: { rgb: [110, 231, 183], h: 64, minH: 16, maxH: 44, alpha: 0.11, p: 0.60, v: -22, var: 7 }
    },
    4: {
      floorTop: 46,
      floorStops: [
        [0, 'rgba(56, 139, 194, 0)'],
        [0.52, 'rgba(56, 139, 194, 0.045)'],
        [0.86, 'rgba(56, 139, 194, 0.10)'],
        [1, 'rgba(56, 139, 194, 0)']
      ],
      back: { rgb: [125, 185, 224], h: 66, minH: 18, maxH: 48, alpha: 0.11, p: 0.45, v: -28, var: 8 },
      front: { rgb: [186, 230, 253], h: 48, minH: 10, maxH: 30, alpha: 0.07, p: 0.68, v: -44, var: 9 }
    },
    5: {
      floorTop: 52,
      floorStops: [
        [0, 'rgba(136, 32, 46, 0)'],
        [0.50, 'rgba(128, 30, 42, 0.055)'],
        [0.86, 'rgba(120, 28, 40, 0.13)'],
        [1, 'rgba(120, 28, 40, 0)']
      ],
      back: { rgb: [118, 48, 60], h: 72, minH: 20, maxH: 52, alpha: 0.14, p: 0.42, v: -16, var: 10 },
      front: { rgb: [176, 134, 138], h: 54, minH: 12, maxH: 34, alpha: 0.085, p: 0.62, v: -26, var: 11 }
    },
    6: {
      floorTop: 54,
      floorStops: [
        [0, 'rgba(59, 110, 184, 0)'],
        [0.50, 'rgba(59, 110, 184, 0.055)'],
        [0.86, 'rgba(59, 110, 184, 0.13)'],
        [1, 'rgba(59, 110, 184, 0)']
      ],
      back: { rgb: [96, 145, 212], h: 74, minH: 20, maxH: 54, alpha: 0.13, p: 0.38, v: -10, var: 12 },
      front: { rgb: [191, 219, 254], h: 56, minH: 12, maxH: 36, alpha: 0.085, p: 0.58, v: -18, var: 13 }
    },
    7: {
      floorTop: 60,
      floorStops: [
        [0, 'rgba(6, 95, 70, 0)'],
        [0.48, 'rgba(6, 120, 86, 0.07)'],
        [0.86, 'rgba(6, 95, 70, 0.16)'],
        [1, 'rgba(6, 95, 70, 0)']
      ],
      back: { rgb: [16, 138, 92], h: 80, minH: 24, maxH: 60, alpha: 0.16, p: 0.40, v: -11, var: 14 },
      front: { rgb: [52, 211, 153], h: 60, minH: 14, maxH: 40, alpha: 0.095, p: 0.60, v: -20, var: 15 }
    }
  };

  /**
   * Build a mathematically periodic (zero-seam) vertical-gradient fog ribbon of width LAYER_W.
   * Fog is densest hugging the floor and fades smoothly upward away from the floor.
   */
  function buildSeamlessFogRibbon(spec) {
    const { rgb, h: height, minH, maxH, alpha, var: variant } = spec;
    const { c, ctx } = makeCanvas(LAYER_W, height);
    const img = ctx.createImageData(LAYER_W, height);
    const data = img.data;
    const [r, g, b] = rgb;
    const floorY = height - 10;
    const p1 = variant * 2.17 + 0.4;
    const p2 = variant * 3.41 + 1.1;
    const p3 = variant * 1.63 + 2.3;
    const p4 = variant * 2.85 + 0.8;

    for (let x = 0; x < LAYER_W; x++) {
      const th = (x / LAYER_W) * Math.PI * 2;
      const wave = Math.max(
        0,
        Math.min(
          1,
          0.5 +
            0.24 * Math.sin(th * 2 + p1) +
            0.16 * Math.cos(th * 3 + p2) +
            0.10 * Math.sin(th * 5 + p3)
        )
      );
      const densityMod = 0.72 + 0.28 * Math.sin(th * 2 + p4) * Math.cos(th + p2);
      const colH = minH + (maxH - minH) * wave;

      for (let y = 0; y < height; y++) {
        let falloff = 0;
        if (y <= floorY) {
          const dist = floorY - y;
          if (dist < colH) {
            const u = 1 - dist / colH; // 0 at top crest, 1 at floor
            falloff = u * u * (0.45 + 0.55 * u);
          }
        } else {
          const below = (y - floorY) / 10;
          if (below < 1) {
            const bt = 1 - below;
            falloff = bt * bt * (3 - 2 * bt);
          }
        }
        if (falloff <= 0) continue;
        const idx = (y * LAYER_W + x) * 4;
        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = Math.round(255 * alpha * densityMod * falloff);
      }
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }

  function getStageFogAssets(fogKey) {
    if (!SEAMLESS_FOG_CACHE.has(fogKey)) {
      const cfg = STAGE_FOG_CONFIGS[fogKey] || STAGE_FOG_CONFIGS['1a'];
      SEAMLESS_FOG_CACHE.set(fogKey, {
        cfg,
        back: buildSeamlessFogRibbon(cfg.back),
        front: buildSeamlessFogRibbon(cfg.front)
      });
    }
    return SEAMLESS_FOG_CACHE.get(fogKey);
  }

  const FOG_PAT_CACHE = new WeakMap();
  function blitSeamlessFogRibbon(ctx, ribbon, w, scrollX, yDest) {
    let map = FOG_PAT_CACHE.get(ctx);
    if (!map) {
      map = new Map();
      FOG_PAT_CACHE.set(ctx, map);
    }
    let pat = map.get(ribbon);
    if (!pat) {
      pat = ctx.createPattern(ribbon, 'repeat-x');
      map.set(ribbon, pat);
    }
    const offset = mod(scrollX, ribbon.width);
    ctx.save();
    ctx.translate(-offset, yDest);
    ctx.fillStyle = pat;
    ctx.fillRect(offset, 0, w, ribbon.height);
    ctx.restore();
  }

  /** Draw smooth vertical-gradient floor fog with invisible seams between periodic fog ribbons. */
  function drawStageGroundFog(ctx, w, camX, t, fogKey, alphaScale = 1) {
    if (alphaScale <= 0.01) return;
    const { cfg, back, front } = getStageFogAssets(fogKey);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.globalAlpha = alphaScale;
    ctx.fillStyle = getHorizonMistGrad(ctx, `floor_${fogKey}`, GROUND_Y - cfg.floorTop, GROUND_Y + 8, cfg.floorStops);
    ctx.fillRect(0, GROUND_Y - cfg.floorTop, w, cfg.floorTop + 8);
    blitSeamlessFogRibbon(ctx, back, w, camX * cfg.back.p + t * cfg.back.v, GROUND_Y - (cfg.back.h - 10));
    blitSeamlessFogRibbon(ctx, front, w, camX * cfg.front.p + t * cfg.front.v, GROUND_Y - (cfg.front.h - 10));
    ctx.restore();
  }

  function drawStage1Foreground(ctx, w, h, camX, level, t) {
    ctx.save();
    const zb = level && level.isTraining ? 0 : getZoneBlend(camX, w, level);
    if (zb < 0.99) {
      drawStageGroundFog(ctx, w, camX, t, '1a', 1 - zb);
    }
    if (zb > 0.01) {
      drawStageGroundFog(ctx, w, camX, t, '1b', zb);
    }

    // Unsynchronized drifting bog firefly/spore motes & warm church ember wisps
    drawOrganicParticles(ctx, w, h, camX, t, {
      count: 16,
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
        ? ['rgba(94, 234, 212, 0.62)', 'rgba(167, 243, 208, 0.48)']
        : ['rgba(125, 211, 252, 0.58)', 'rgba(253, 224, 71, 0.44)'],
      sizes: [[2, 2], [1, 1], [2, 1]],
      alpha: 0.78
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
      // Stage 1: 16-bit weathered timber plank bridge with grained stringers, iron bolts & splintered ends
      ctx.fillStyle = '#140904';
      ctx.fillRect(x1, GROUND_Y + 2, spanW, 8);
      ctx.fillStyle = '#3b1c0a';
      ctx.fillRect(x1, GROUND_Y + 3, spanW, 5);
      ctx.fillStyle = '#5c2c10';
      ctx.fillRect(x1, GROUND_Y + 3, spanW, 2);
      // Angled under-deck timber knee braces near stone abutments
      if (spanW > 26) {
        ctx.fillStyle = '#291206';
        ctx.fillRect(x1 + 2, GROUND_Y + 8, 10, 5);
        ctx.fillRect(x2 - 12, GROUND_Y + 8, 10, 5);
      }
      // Individual beveled deck planks with iron bolt rivets & mossy edge flecks
      for (let lx = 0; lx < spanW; lx += 10) {
        const px = x1 + lx;
        const j = ((lx / 10) | 0) % 2;
        const pw = Math.min(9, spanW - lx);
        ctx.fillStyle = '#5c2c10';
        ctx.fillRect(px, GROUND_Y - 2 + j, pw, 6);
        ctx.fillStyle = '#854116';
        ctx.fillRect(px, GROUND_Y - 2 + j, pw, 3);
        ctx.fillStyle = '#b45a22';
        ctx.fillRect(px, GROUND_Y - 2 + j, pw, 1);
        if (pw >= 5) {
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(px + 2, GROUND_Y + j, 1, 2);
          ctx.fillRect(px + pw - 3, GROUND_Y + j, 1, 2);
        }
      }
      if (side === 'left' || side === 'right') {
        const tipX = side === 'left' ? x2 : x1;
        const dirTip = side === 'left' ? 1 : -1;
        ctx.fillStyle = '#854116';
        ctx.fillRect(tipX, GROUND_Y - 1, 6 * dirTip, 3);
        ctx.fillStyle = '#5c2c10';
        ctx.fillRect(tipX, GROUND_Y + 3, 4 * dirTip, 3);
        ctx.fillStyle = '#b45a22';
        ctx.fillRect(tipX, GROUND_Y - 1, 3 * dirTip, 1);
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
    1: { stone: '#1f2e45', stoneDark: '#172336', ledge: '#1a273d', shade: '#101826', rim: '#28695a', mist: 'rgba(34, 211, 238, 0.12)', abutCap: '#445b7d', abutBlock: '#2b3e59', abutBase: '#1b283d', abutMortar: '#141d2e' },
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
      ctx.fillStyle = getHorizonMistGrad(ctx, `pit_${levelId}`, h - 28, h, [
        [0, 'rgba(0, 0, 0, 0)'],
        [1, pal.mist]
      ]);
      ctx.fillRect(pxX, h - 28, pit.w, 28);

      const hasBridge = bridges.some((br) => br.x < pit.x + pit.w && br.x + br.w > pit.x);

      for (const inwardDir of [1, -1]) {
        const edgeX = inwardDir > 0 ? pxX : pxX + pit.w;
        if (hasBridge) {
          // Clean engineered cut-stone abutment retaining wall even when bridge span itself is broken
          const ax = inwardDir > 0 ? edgeX - 14 : edgeX;
          ctx.fillStyle = pal.abutCap;
          ctx.fillRect(ax - 1, GROUND_Y - 1, 16, 5);
          if (levelId === 1) {
            ctx.fillStyle = '#94a3b8';
            ctx.fillRect(ax - 1, GROUND_Y - 1, 16, 2);
          }
          ctx.fillStyle = pal.abutBase;
          ctx.fillRect(ax, GROUND_Y + 4, 14, h - GROUND_Y - 4);
          for (let ry = GROUND_Y + 4; ry < h; ry += 12) {
            ctx.fillStyle = pal.abutMortar;
            ctx.fillRect(ax, ry, 14, 1);
            ctx.fillStyle = pal.abutBlock;
            ctx.fillRect(ax + (inwardDir > 0 ? 9 : 1), ry + 1, 4, Math.min(10, h - ry - 1));
            ctx.fillStyle = pal.abutMortar;
            ctx.fillRect(ax + 6, ry + 1, 1, Math.min(10, h - ry - 1));
          }
          continue;
        }

        // Unbridged open chasm: chipped top capstone + subtle turf rim + stepped rocky strata
        ctx.fillStyle = '#02040a';
        ctx.fillRect(inwardDir > 0 ? edgeX - 2 : edgeX - 1, GROUND_Y, 3, 2);
        const bevelX = inwardDir > 0 ? edgeX - 5 : edgeX;
        ctx.fillStyle = pal.stone;
        ctx.fillRect(bevelX, GROUND_Y + 2, 5, 14);
        ctx.fillStyle = pal.stoneDark;
        ctx.fillRect(inwardDir > 0 ? bevelX + 3 : bevelX, GROUND_Y + 3, 2, 13);
        ctx.fillStyle = pal.rim;
        ctx.fillRect(inwardDir > 0 ? edgeX - 4 : edgeX, GROUND_Y + 1, 4, 2);

        for (const [sy0, sy1, sw] of rockSteps) {
          const sh = sy1 - sy0;
          if (sh <= 0) continue;
          ctx.fillStyle = '#02040a';
          ctx.fillRect(inwardDir > 0 ? edgeX - sw : edgeX - 1, GROUND_Y + sy0, sw + 1, sh);
          ctx.fillStyle = pal.shade;
          ctx.fillRect(inwardDir > 0 ? edgeX - sw - 5 : edgeX + sw - 2, GROUND_Y + sy0, 7, sh);
          ctx.fillStyle = pal.ledge;
          ctx.fillRect(inwardDir > 0 ? edgeX - sw - 3 : edgeX + sw - 1, GROUND_Y + sy0, 4, Math.min(4, sh));
          if (levelId === 1) {
            ctx.fillStyle = pal.stone;
            ctx.fillRect(inwardDir > 0 ? edgeX - sw - 3 : edgeX + sw - 1, GROUND_Y + sy0, 4, 1);
          }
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
    const id = level.isTraining ? 1 : (level.id || 1);
    const pal = FLORA_PALETTES[id] || FLORA_PALETTES[1];
    const bridges = level.bridges || [];
    const maxLen = level.stageLength || 5200;

    // 1. Sparse Ground Flora (~235px apart, culled to viewport before hashing/pit checks)
    const minSlot = Math.max(0, Math.floor((camX - 42 - 195) / 235));
    const wxStart = 195 + minSlot * 235;
    const wxEnd = Math.min(maxLen - 160, camX + w + 42);
    for (let wx = wxStart; wx < wxEnd; wx += 235) {
      const hash = ((wx * 2654435761) >>> 0) % 100;
      if (hash < 22) continue;
      const fx = wx + ((hash % 41) - 20);
      const sx = Math.round(fx - camX);
      if (sx < -20 || sx > w + 20) continue;
      let blocked = false;
      for (let pi = 0; pi < pits.length; pi++) {
        const pt = pits[pi];
        if (fx >= pt.x - 16 && fx <= pt.x + pt.w + 16) {
          blocked = true;
          break;
        }
      }
      if (blocked) continue;
      for (let bi = 0; bi < bridges.length; bi++) {
        const br = bridges[bi];
        if (fx >= br.x - 12 && fx <= br.x + br.w + 12) {
          blocked = true;
          break;
        }
      }
      if (blocked) continue;
      // Sparse creeping vines overhang the top stone lip every few tufts
      const kind = hash % 4;
      const overhangDir = kind === 3 || hash > 72 ? (hash % 2 === 0 ? 1 : -1) : 0;
      drawFloraSprite(ctx, sx, GROUND_Y + 1, kind, pal, overhangDir);
    }

    // 2. Sparse Platform Flora (on ~40% of elevated platforms, perched & overhanging near edges)
    for (let idx = 0; idx < platforms.length; idx++) {
      if (idx % 3 !== 0 && idx % 5 !== 2) continue;
      const plat = platforms[idx];
      const onRightEdge = idx % 2 === 1;
      const px = onRightEdge ? plat.x + plat.w - 14 : plat.x + 14;
      const sx = Math.round(px - camX);
      if (sx < -24 || sx > w + 24) continue;
      const sy = Math.round(plat.y);
      // Alternate trailing bramble vine vs edge fern so platforms get delicate hanging silhouettes
      const kind = idx % 2 === 0 ? 3 : 0;
      drawFloraSprite(ctx, sx, sy + 1, kind, pal, onRightEdge ? 1 : -1);
    }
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
    const id = level.isTraining ? 1 : (level.id || 1);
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
          const th = sh(24);
          ctx.fillRect(x, tileH - th, 15, th);
          ctx.fillRect(x + 2, tileH - th - 4, 11, 4);
          ctx.fillStyle = pal.soft;
          ctx.fillRect(x + 2, tileH - th - 4, 9, 1);
          ctx.fillRect(x - 5, tileH - 8, 4, 8);
          ctx.fillRect(x + 16, tileH - 6, 3, 6);
        } else if (variant === 1) {
          const th = sh(30);
          ctx.fillRect(x + 8, tileH - th, 4, th);
          ctx.fillRect(x + 2, tileH - th + 6, 16, 4);
          ctx.fillStyle = pal.soft;
          ctx.fillRect(x + 8, tileH - th, 4, 1);
          ctx.fillRect(x + 2, tileH - th + 6, 16, 1);
        } else {
          // Foreground wrought-iron fence spike & grass clump silhouette
          ctx.fillRect(x, tileH - sh(14), 12, sh(14));
          ctx.fillRect(x + 15, tileH - sh(20), 3, sh(20));
          ctx.fillRect(x + 14, tileH - sh(23), 5, 3);
          ctx.fillStyle = pal.soft;
          ctx.fillRect(x, tileH - sh(14), 12, 1);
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

  let TRAINING_LAYER_CACHE = null;

  function getTrainingLayers() {
    if (TRAINING_LAYER_CACHE) return TRAINING_LAYER_CACHE;
    const base = GROUND_Y;

    // 0.11x Cheviot Blackwood Trail Midground: pre-baked 16-bit pixel trees + ruined stone boundary peel tower
    const { c: trailMid, ctx: mCtx } = makeCanvas(LAYER_W, H);
    const peelPal = { mortar: '#141d2e', dark: '#172336', mid: '#1d2b42', light: '#253752', rim: '#375075', mossDark: '#164239' };
    drawAshlarWall16(mCtx, 518, base - 134, 62, 134, peelPal, 23, 10);
    drawAshlarWall16(mCtx, 514, base - 148, 20, 14, peelPal, 27, 8);
    drawAshlarWall16(mCtx, 562, base - 144, 18, 10, peelPal, 29, 8);
    // Warm narrow arrow-slit lantern glow inside ruined border watchtower
    mCtx.fillStyle = '#03060c';
    mCtx.fillRect(545, base - 98, 8, 22);
    mCtx.fillStyle = '#78350f';
    mCtx.fillRect(547, base - 94, 4, 12);
    mCtx.fillStyle = '#d97706';
    mCtx.fillRect(548, base - 92, 2, 7);

    const drawTrailTrees = (ox) => {
      draw16BitTree(mCtx, 74 + ox, base, { scale: 1.04, variant: 0, shade: 0, thick: true, leafAlpha: 1 });
      draw16BitTree(mCtx, 188 + ox, base, { scale: 0.90, variant: 3, shade: 1, thick: false, leafAlpha: 1 });
      draw16BitTree(mCtx, 312 + ox, base, { scale: 1.12, variant: 1, shade: 2, thick: true, leafAlpha: 1 });
      draw16BitTree(mCtx, 434 + ox, base, { scale: 0.96, variant: 2, shade: 3, thick: false, leafAlpha: 1 });
      draw16BitTree(mCtx, 650 + ox, base, { scale: 1.08, variant: 0, shade: 1, thick: true, leafAlpha: 1 });
      draw16BitTree(mCtx, 760 + ox, base, { scale: 0.92, variant: 3, shade: 2, thick: false, leafAlpha: 1 });
    };
    drawTrailTrees(0);
    drawTrailTrees(-LAYER_W);
    drawTrailTrees(LAYER_W);

    // 0.21x Low Mossy Borderland Ashlar Boundary Wall, Wayside Shrine Crosses & Boulders
    const { c: trailNear, ctx: nCtx } = makeCanvas(LAYER_W, H);
    const wallPal = { mortar: '#141d2e', dark: '#172336', mid: '#1d2b42', light: '#253752', rim: '#375075', mossDark: '#164239' };
    drawAshlarWall16(nCtx, 0, base - 34, 240, 34, wallPal, 41, 9);
    drawAshlarWall16(nCtx, 310, base - 30, 290, 30, wallPal, 53, 9);
    drawAshlarWall16(nCtx, 660, base - 36, 140, 36, wallPal, 67, 9);
    [236, 302, 594, 654].forEach((px) => {
      drawAshlarWall16(nCtx, px, base - 52, 16, 52, wallPal, px, 8);
      nCtx.fillStyle = '#334a6e';
      nCtx.fillRect(px - 2, base - 55, 20, 3);
    });
    // Wayside weathered cross markers along the Blackwood Trail
    [138, 456, 738].forEach((cx) => {
      nCtx.fillStyle = '#070c17';
      nCtx.fillRect(cx - 4, base - 64, 8, 30);
      nCtx.fillRect(cx - 12, base - 56, 24, 6);
      nCtx.fillStyle = '#2b1b12';
      nCtx.fillRect(cx - 3, base - 63, 6, 29);
      nCtx.fillRect(cx - 11, base - 55, 22, 4);
      nCtx.fillStyle = '#4f3221';
      nCtx.fillRect(cx - 3, base - 63, 2, 28);
      nCtx.fillRect(cx - 11, base - 55, 22, 1);
    });
    // Trail brazier iron stands matching Stage I Part A
    const brazierAnchors = [
      { x: 102, seed: 3 },
      { x: 386, seed: 7 },
      { x: 696, seed: 11 }
    ];
    for (const b of brazierAnchors) {
      drawStage1CressetStand(nCtx, b.x, base);
    }

    TRAINING_LAYER_CACHE = { trailMid, trailNear, brazierAnchors };
    return TRAINING_LAYER_CACHE;
  }

  function drawTrainingBackground(ctx, w, h, camX, level, t, platformsOverride, pitsOverride) {
    const S1 = getStage1Layers();
    const TL = getTrainingLayers();
    ctx.save();
    ctx.imageSmoothingEnabled = false;

    blitTiledLayer(ctx, S1.sky, camX * 0.02);
    blitTiledLayer(ctx, S1.cloudsFar, camX * 0.022 + t * 2.4);
    blitTiledLayer(ctx, S1.cloudsNear, camX * 0.044 + t * 6.2);
    blitTiledLayer(ctx, S1.hills, camX * 0.05);
    if (S1.backForest) blitTiledLayer(ctx, S1.backForest, camX * 0.07);

    // Subtle cool night horizon gradient mist matching Stage I Part A
    ctx.fillStyle = getHorizonMistGrad(ctx, 'train_horizon', GROUND_Y - 130, GROUND_Y, [
      [0, 'rgba(20, 50, 66, 0)'],
      [0.55, 'rgba(20, 50, 66, 0.10)'],
      [1, 'rgba(20, 50, 66, 0.24)']
    ]);
    ctx.fillRect(0, GROUND_Y - 130, w, 130);

    blitTiledLayer(ctx, TL.trailMid, camX * 0.11);
    blitTiledLayer(ctx, TL.trailNear, camX * 0.21);

    // Live 16-bit flickering trail braziers aligned with trailNear pedestals
    const scroll021 = Math.round(camX * 0.21);
    const firstTile = Math.floor(scroll021 / LAYER_W);
    const startX = -(scroll021 - firstTile * LAYER_W);
    for (let tileIdx = firstTile; startX + (tileIdx - firstTile) * LAYER_W < w + 80; tileIdx++) {
      const tsx = startX + (tileIdx - firstTile) * LAYER_W;
      for (const anc of TL.brazierAnchors) {
        const ax = tsx + anc.x;
        if (ax < -28 || ax > w + 28) continue;
        draw16BitBrazier(ctx, ax, GROUND_Y - 56, t, anc.seed + tileIdx * 13, 'warm');
      }
    }

    // Subtle depth glaze separating background parallax from 1.0x gameplay plane
    ctx.fillStyle = 'rgba(3, 7, 16, 0.24)';
    ctx.fillRect(0, 0, w, GROUND_Y);

    // Stage I 16-bit Flagstones & Mossy Ledge Platforms (preserving exact hitboxes)
    blitTiledLayer(ctx, S1.ground, camX, GROUND_Y);
    const pits = pitsOverride || level.pits || [];
    drawStagePits(ctx, w, h, camX, pits, 1, level.bridges || []);
    drawStageBridges(ctx, w, h, camX, { ...level, id: 1 }, t);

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

  function drawStageBackground(ctx, w, h, camX, level, t, platformsOverride, pitsOverride) {
    if (level.isTraining) {
      drawTrainingBackground(ctx, w, h, camX, level, t, platformsOverride, pitsOverride);
      return;
    }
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
            ctx.globalAlpha = alpha;
            ctx.fillStyle = '#180f0e';
            ctx.fillRect(px - (pw >> 1), py - (ph >> 1), pw, ph);
            ctx.globalAlpha = alpha * 0.72;
            ctx.fillStyle = '#44302c';
            ctx.fillRect(px - (pw >> 2), py - (ph >> 2) - 1, Math.max(4, pw >> 1), Math.max(3, ph >> 1));
          }
        }
      }
      ctx.globalAlpha = 1;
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
    if (level.id === 1 || level.isTraining) {
      drawStage1Foreground(ctx, w, h, camX, level, t);
      return;
    }
    ctx.save();
    if (STAGE_FOG_CONFIGS[String(level.id)]) {
      drawStageGroundFog(ctx, w, camX, t, String(level.id), 1);
    }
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
      // Organic drifting chimney ash & sporadic embers (ground haze handled by seamless gradient fog)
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
