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
  // LAYER 2 (0.15x): Misty Cheviot Hills & Smooth St. Cuthbert's Kirk
  // ==========================================================================
  function buildLayer2Kirk() {
    const { c, ctx } = makeCanvas(LAYER_W, LAYER_H);

    // Smooth Cheviot Hills Silhouette
    ctx.fillStyle = '#0c172b';
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    for (let x = 0; x <= LAYER_W; x += 12) {
      const y = 264 - Math.sin(x * 0.01) * 28 - Math.cos(x * 0.025) * 12;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(LAYER_W, GROUND_Y);
    ctx.closePath();
    ctx.fill();

    // Subtle ridge highlight
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= LAYER_W; x += 12) {
      const y = 264 - Math.sin(x * 0.01) * 28 - Math.cos(x * 0.025) * 12;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // GRAND ST. CUTHBERT'S KIRK (Clean Smooth Stone Silhouette)
    const kx = 350;
    const base = GROUND_Y;
    drawSmoothStonePlane(ctx, kx - 110, base - 116, 220, 116, '#0f1c33', '#091224', '#1d345c', 2);

    // Pitched Nave Roof
    ctx.fillStyle = '#152745';
    ctx.beginPath();
    ctx.moveTo(kx - 118, base - 116);
    ctx.lineTo(kx - 60, base - 150);
    ctx.lineTo(kx + 60, base - 150);
    ctx.lineTo(kx + 118, base - 116);
    ctx.closePath();
    ctx.fill();

    // Flying Buttresses
    drawSmoothStonePlane(ctx, kx - 124, base - 92, 18, 92, '#11213b', '#0a1426', '#243e6b', 3);
    drawSmoothStonePlane(ctx, kx + 106, base - 92, 18, 92, '#11213b', '#0a1426', '#243e6b', 4);

    // Belfry Tower & Crenellations
    drawSmoothStonePlane(ctx, kx - 42, base - 216, 84, 102, '#11203b', '#0a1426', '#264270', 5);
    for (let bx = kx - 42; bx < kx + 42; bx += 16) {
      ctx.fillStyle = '#192f54';
      ctx.fillRect(bx, base - 226, 10, 10);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(bx, base - 226, 10, 2);
    }
    // Belfry Louvers
    ctx.fillStyle = '#060c18';
    ctx.fillRect(kx - 26, base - 196, 16, 28);
    ctx.fillRect(kx + 10, base - 196, 16, 28);

    // Slate Spire & Iron Cross
    ctx.fillStyle = '#162948';
    ctx.beginPath();
    ctx.moveTo(kx - 34, base - 226);
    ctx.lineTo(kx, base - 298);
    ctx.lineTo(kx + 34, base - 226);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(kx - 34, base - 226);
    ctx.lineTo(kx, base - 298);
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(kx - 1, base - 320, 2, 24);
    ctx.fillRect(kx - 7, base - 314, 14, 2);

    // HD 44px STAINED-GLASS ROSE WINDOW (Soft Radial Bloom)
    const rx = kx;
    const ry = base - 82;
    const roseBloom = ctx.createRadialGradient(rx, ry, 6, rx, ry, 42);
    roseBloom.addColorStop(0, 'rgba(34, 211, 238, 0.55)');
    roseBloom.addColorStop(1, 'rgba(34, 211, 238, 0)');
    ctx.fillStyle = roseBloom;
    ctx.beginPath();
    ctx.arc(rx, ry, 42, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#243e6b';
    ctx.beginPath();
    ctx.arc(rx, ry, 23, 0, Math.PI * 2);
    ctx.fill();

    // Stained-glass segments
    const colors = ['#0ea5e9', '#22d3ee', '#fbbf24', '#e11d48'];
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

    // Lancet Windows
    [-76, 60].forEach((off) => {
      ctx.fillStyle = '#070e1c';
      ctx.fillRect(kx + off, base - 90, 16, 44);
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(kx + off + 2, base - 88, 12, 40);
      ctx.fillStyle = '#67e8f9';
      ctx.fillRect(kx + off + 4, base - 84, 8, 34);
      ctx.fillStyle = '#070e1c';
      ctx.fillRect(kx + off + 7, base - 88, 2, 40);
    });

    // Soft Horizon Atmospheric Mist Veil
    const mist = ctx.createLinearGradient(0, base - 75, 0, base);
    mist.addColorStop(0, 'rgba(19, 36, 63, 0)');
    mist.addColorStop(1, 'rgba(19, 36, 63, 0.55)');
    ctx.fillStyle = mist;
    ctx.fillRect(0, base - 75, LAYER_W, 75);

    return c;
  }

  // ==========================================================================
  // LAYER 3 (0.35x): Smooth Ruined Abbey, Mausoleum & Clustered Yew Trees
  // ==========================================================================
  function drawSmoothYew(ctx, tx, base) {
    ctx.fillStyle = '#0a1222';
    ctx.fillRect(tx - 9, base - 108, 18, 108);
    ctx.fillStyle = '#1b2e4d';
    ctx.fillRect(tx + 2, base - 108, 5, 108);

    const clusters = [
      [0, -126, 38],
      [-30, -104, 28],
      [30, -102, 28],
      [-18, -142, 24],
      [20, -138, 24]
    ];
    clusters.forEach(([dx, dy, r]) => {
      ctx.fillStyle = '#0b182e';
      ctx.beginPath();
      ctx.arc(tx + dx, base + dy, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#15324e';
      ctx.beginPath();
      ctx.arc(tx + dx - 2, base + dy - 5, r * 0.78, 0, Math.PI * 2);
      ctx.fill();

      // Subtle moonlit foliage rim on top arc
      ctx.fillStyle = 'rgba(45, 212, 191, 0.32)';
      ctx.beginPath();
      ctx.arc(tx + dx, base + dy - 4, r * 0.88, Math.PI * 1.15, Math.PI * 1.85);
      ctx.fill();
    });
  }

  function buildLayer3AbbeyAndYews() {
    const { c, ctx } = makeCanvas(LAYER_W, LAYER_H);
    const base = GROUND_Y;

    // Left: Ruined Gothic Abbey Wall (smooth slate masonry)
    drawSmoothStonePlane(ctx, 28, base - 170, 176, 170, '#101d34', '#091122', '#223b63', 9);
    // Crumbled battlements
    ctx.fillStyle = '#101d34';
    ctx.fillRect(28, base - 184, 40, 14);
    ctx.fillRect(118, base - 180, 34, 10);
    ctx.fillRect(172, base - 188, 32, 18);

    // Cutout pointed gothic arch openings
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    [62, 134].forEach((ax) => {
      ctx.fillRect(ax, base - 120, 36, 84);
      ctx.beginPath();
      ctx.moveTo(ax, base - 120);
      ctx.lineTo(ax + 18, base - 146);
      ctx.lineTo(ax + 36, base - 120);
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();

    drawMossTufts(ctx, 28, base - 170, 176, 12);
    // Delicate hanging ivy tendrils
    [52, 80, 130, 178].forEach((vx, idx) => {
      ctx.fillStyle = '#047857';
      ctx.fillRect(vx, base - 168, 3, 28 + (idx % 2) * 18);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(vx + 1, base - 164, 2, 14);
    });

    // Center-Left Yew Tree
    drawSmoothYew(ctx, 330, base);

    // Center-Right Stone Family Mausoleum
    const mx = 468;
    drawSmoothStonePlane(ctx, mx, base - 114, 132, 114, '#111f38', '#0a1224', '#264270', 14);
    ctx.fillStyle = '#172b4d';
    ctx.beginPath();
    ctx.moveTo(mx - 8, base - 114);
    ctx.lineTo(mx + 66, base - 150);
    ctx.lineTo(mx + 140, base - 114);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#264270';
    ctx.fillRect(mx - 8, base - 116, 148, 3);
    // Iron mausoleum gate
    ctx.fillStyle = '#050912';
    ctx.fillRect(mx + 46, base - 78, 40, 78);
    // Warm amber wall lantern
    [mx + 22, mx + 104].forEach((lx) => {
      const glow = ctx.createRadialGradient(lx, base - 70, 2, lx, base - 70, 26);
      glow.addColorStop(0, 'rgba(251, 191, 36, 0.55)');
      glow.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(lx, base - 70, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.fillRect(lx - 2, base - 74, 4, 8);
    });

    // Right Yew Tree
    drawSmoothYew(ctx, 710, base);

    // Subtle Atmospheric Depth Fog Veil separating Layer 3 from Foreground
    const veil = ctx.createLinearGradient(0, base - 140, 0, base);
    veil.addColorStop(0, 'rgba(14, 28, 50, 0)');
    veil.addColorStop(1, 'rgba(14, 28, 50, 0.42)');
    ctx.fillStyle = veil;
    ctx.fillRect(0, base - 140, LAYER_W, 140);

    return c;
  }

  // ==========================================================================
  // LAYER 4 (0.65x): Spaced Low-Noise Near Landmarks (High Sprite Contrast!)
  // ==========================================================================
  function buildLayer4Cemetery() {
    const { c, ctx } = makeCanvas(LAYER_W, LAYER_H);
    const base = GROUND_Y;

    // Widely spaced, smooth dark-slate graveyard silhouettes (NO busy continuous fence!)
    const drawCelticCross = (cx, h) => {
      ctx.fillStyle = '#152238';
      ctx.fillRect(cx - 18, base - 14, 36, 14);
      ctx.fillRect(cx - 7, base - h, 14, h - 14);
      ctx.fillRect(cx - 26, base - h + 18, 52, 12);
      ctx.strokeStyle = '#263d61';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, base - h + 24, 17, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#2c4873';
      ctx.fillRect(cx - 26, base - h + 18, 52, 2);
      drawMossTufts(ctx, cx - 24, base - h + 18, 48, cx);
    };

    drawCelticCross(180, 104);
    drawCelticCross(500, 92);

    // 17th-c weathered dry-stone kirk boundary dyke & wooden lychgate
    ctx.fillStyle = '#101b2e';
    ctx.fillRect(10, base - 30, 220, 30);
    for (let dx = 14; dx < 224; dx += 20) {
      ctx.fillStyle = '#1b2e4d';
      ctx.fillRect(dx, base - 27, 16, 9);
      ctx.fillStyle = '#162540';
      ctx.fillRect(dx + 6, base - 15, 16, 9);
    }
    drawMossTufts(ctx, 14, base - 30, 210, 9);

    ctx.fillStyle = '#2e1b12';
    ctx.fillRect(284, base - 90, 9, 90);
    ctx.fillRect(354, base - 90, 9, 90);
    ctx.fillStyle = '#1f120c';
    ctx.beginPath();
    ctx.moveTo(268, base - 90);
    ctx.lineTo(323, base - 122);
    ctx.lineTo(378, base - 90);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(319, base - 90, 8, 11);

    // Stone Pillar on left & right
    [76, 720].forEach((px) => {
      drawSmoothStonePlane(ctx, px, base - 82, 28, 82, '#132036', '#0b1322', '#263f66', px);
      ctx.fillStyle = '#263f66';
      ctx.fillRect(px - 4, base - 86, 36, 4);
      drawMossTufts(ctx, px, base - 86, 28, px + 3);
    });

    // Sunken Catacomb Entrance with Gentle Cyan Glow
    const sx = 588;
    drawSmoothStonePlane(ctx, sx, base - 72, 90, 72, '#111d33', '#0a1120', '#243c61', 21);
    ctx.fillStyle = '#040811';
    ctx.fillRect(sx + 20, base - 52, 50, 52);
    const cryptGlow = ctx.createLinearGradient(0, base - 44, 0, base);
    cryptGlow.addColorStop(0, 'rgba(34, 211, 238, 0)');
    cryptGlow.addColorStop(1, 'rgba(34, 211, 238, 0.25)');
    ctx.fillStyle = cryptGlow;
    ctx.fillRect(sx + 22, base - 44, 46, 44);
    for (let st = 0; st < 4; st++) {
      ctx.fillStyle = 'rgba(34, 211, 238, 0.48)';
      ctx.fillRect(sx + 24 + st * 4, base - 8 - st * 8, 42 - st * 8, 2);
    }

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
      5: { body: '#2a111c', top: '#881337', seam: '#12060c', corbel: '#1a0a12', iron: true },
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
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(0, 3, nw, 1);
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
        kirk: buildLayer2Kirk(),
        abbey: buildLayer3AbbeyAndYews(),
        cemetery: buildLayer4Cemetery(),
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
  function drawStage1Background(ctx, w, h, camX, level, t, platformsOverride, pitsOverride) {
    const S1 = getStage1Layers();
    ctx.save();
    ctx.imageSmoothingEnabled = false;

    blitTiledLayer(ctx, S1.sky, camX * 0.02);
    blitTiledLayer(ctx, S1.cloudsFar, camX * 0.022 + t * 2.4);
    blitTiledLayer(ctx, S1.cloudsNear, camX * 0.044 + t * 6.2);
    blitTiledLayer(ctx, S1.kirk, camX * 0.05);

    // Rose-window glow belongs on the distant kirk behind closer Abbey & Cemetery layers
    ctx.globalAlpha = 0.16 + 0.12 * Math.sin(t * 2.5);
    ctx.fillStyle = '#22d3ee';
    const kirkOffset = -mod(Math.round(camX * 0.05), LAYER_W);
    for (let kx = kirkOffset + 350; kx < w + 80; kx += LAYER_W) {
      ctx.beginPath();
      ctx.arc(kx, 284, 34, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    blitTiledLayer(ctx, S1.abbey, camX * 0.11);
    blitTiledLayer(ctx, S1.cemetery, camX * 0.21);

    // Ground Floor (locked 1.0x to match pits, platforms, and player footing)
    blitTiledLayer(ctx, S1.ground, camX, GROUND_Y);

    // Pits & Chasm Bridges
    const pits = pitsOverride || level.pits || [];
    drawStagePits(ctx, w, h, camX, pits, 1, level.bridges || []);
    drawStageBridges(ctx, w, h, camX, level);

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

  const MIST_GRAD_CACHE = new WeakMap();

  function drawStage1Foreground(ctx, w, h, camX, level, t) {
    ctx.save();
    // Smooth translucent layered mist ribbons drifting across the floor
    const drift = camX * 0.59 - t * 22;
    let mistGrad = MIST_GRAD_CACHE.get(ctx);
    if (!mistGrad) {
      mistGrad = ctx.createLinearGradient(0, GROUND_Y - 34, 0, GROUND_Y + 6);
      mistGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
      mistGrad.addColorStop(0.65, 'rgba(56, 189, 248, 0.11)');
      mistGrad.addColorStop(1, 'rgba(34, 211, 238, 0.18)');
      MIST_GRAD_CACHE.set(ctx, mistGrad);
    }
    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, GROUND_Y - 34, w, 40);

    for (let i = 0; i < 5; i++) {
      const mx = mod(i * 220 - drift, w + 240) - 120;
      ctx.fillStyle = 'rgba(103, 232, 249, 0.08)';
      ctx.beginPath();
      ctx.ellipse(mx, GROUND_Y - 6, 125, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Sparse delicate firefly/spore motes
    for (let i = 0; i < 12; i++) {
      const pxX = mod(Math.round(i * 89 - camX * 0.56 + Math.sin(t * 1.4 + i) * 18), w);
      const pyY = mod(Math.round(GROUND_Y - 12 - (t * (14 + (i % 3) * 6) + i * 33)), GROUND_Y - 90) + 90;
      ctx.fillStyle = 'rgba(125, 211, 252, 0.48)';
      ctx.fillRect(pxX, pyY, 2, 2);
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
      // Street brazier & stone wall
      ng.fillStyle = '#140c0c';
      ng.fillRect(x, GROUND_Y - 34, 150, 34);
      ng.fillStyle = '#291715';
      for (let bx = x + 4; bx < x + 144; bx += 22) {
        ng.fillRect(bx, GROUND_Y - 30, 18, 10);
      }
      // Iron street brazier
      ng.fillStyle = '#0f172a';
      ng.fillRect(x + 162, GROUND_Y - 64, 6, 64);
      ng.fillRect(x + 154, GROUND_Y - 72, 22, 10);
      ng.fillStyle = '#fb923c';
      ng.fillRect(x + 157, GROUND_Y - 82, 16, 10);
      ng.fillStyle = '#fde047';
      ng.fillRect(x + 161, GROUND_Y - 88, 8, 8);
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
      // Stone parapet & iron storm lantern
      ng.fillStyle = '#1e293b';
      ng.fillRect(x, GROUND_Y - 26, 92, 8);
      ng.fillRect(x + 10, GROUND_Y - 18, 12, 18);
      ng.fillRect(x + 68, GROUND_Y - 18, 12, 18);
      if (x % 200 === 0) {
        ng.fillStyle = '#0f172a';
        ng.fillRect(x + 42, GROUND_Y - 84, 6, 84);
        ng.fillStyle = '#38bdf8';
        ng.fillRect(x + 38, GROUND_Y - 94, 14, 14);
        ng.fillStyle = '#e0f2fe';
        ng.fillRect(x + 41, GROUND_Y - 91, 8, 8);
      }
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
    // Stage V: Old Town Edinburgh (Blood Moon, Castle Crag, Tall Tenements, Tolbooth Spire)
    const sky = makeLayerCanvas(LAYER_W, H);
    fillDitherSky(sky, [
      [0, '#14040a'],
      [0.35, '#2b0812'],
      [0.7, '#4a0d1c'],
      [1.0, '#6e1427']
    ], (g) => {
      // Swollen Blood Moon
      for (let dy = -38; dy <= 38; dy++) {
        for (let dx = -38; dx <= 38; dx++) {
          const d = Math.hypot(dx, dy);
          if (d < 38) {
            g.fillStyle = d < 28 ? '#ef4444' : '#b91c1c';
            g.fillRect(590 + dx, 84 + dy, 1, 1);
          }
        }
      }
    });

    const far = makeLayerCanvas(LAYER_W, H);
    const fg = far.getContext('2d');
    // Castle Rock silhouette with battlements
    fg.fillStyle = '#240912';
    fg.fillRect(60, 185, 210, 181);
    fg.fillRect(95, 145, 55, 40);
    fg.fillRect(175, 155, 45, 30);
    for (let bx = 95; bx < 150; bx += 12) fg.fillRect(bx, 137, 7, 8);
    for (let bx = 175; bx < 220; bx += 12) fg.fillRect(bx, 147, 7, 8);
    fg.fillStyle = '#f43f5e';
    fg.fillRect(116, 158, 6, 12);
    fg.fillRect(194, 166, 6, 10);
    // St. Giles Imperial Crown steeple in skyline
    fg.fillStyle = '#240912';
    fg.fillRect(518, 118, 40, 102);
    fg.strokeStyle = '#3b1220';
    fg.lineWidth = 3;
    fg.beginPath();
    fg.moveTo(518, 118);
    fg.lineTo(538, 76);
    fg.lineTo(558, 118);
    fg.stroke();
    fg.fillRect(535, 62, 6, 16);
    // Emerald St. Giles beam
    fg.fillStyle = 'rgba(0, 230, 118, 0.25)';
    fg.fillRect(530, 0, 16, 220);

    const mid = makeLayerCanvas(LAYER_W, H);
    const mg = mid.getContext('2d');
    const lands = [
      { x: 10, w: 114, h: 210, st: 'crow' },
      { x: 138, w: 96, h: 178, st: 'timber' },
      { x: 252, w: 122, h: 232, st: 'crow' },
      { x: 392, w: 108, h: 192, st: 'timber' },
      { x: 520, w: 126, h: 222, st: 'crow' },
      { x: 664, w: 110, h: 184, st: 'timber' }
    ];
    for (const land of lands) {
      const { x, w, h, st } = land;
      const y = GROUND_Y - h;
      mg.fillStyle = '#1a0a12';
      mg.fillRect(x, y, w, h);
      mg.fillStyle = '#2a111c';
      mg.fillRect(x + 4, y + 6, w - 8, h - 10);
      if (st === 'crow') {
        for (let s = 0; s < 4; s++) {
          mg.fillStyle = '#1a0a12';
          mg.fillRect(x + s * 11, y - s * 10 - 8, w - s * 22, 10);
        }
      } else {
        mg.fillStyle = '#381826';
        mg.fillRect(x - 5, y + 36, w + 10, 74);
        mg.fillStyle = '#12060c';
        mg.beginPath();
        mg.moveTo(x - 6, y + 36);
        mg.lineTo(x + w / 2, y - 24);
        mg.lineTo(x + w + 6, y + 36);
        mg.fill();
      }
      // Multi-story tenement windows with stone lintels & mullions
      for (let wy = y + 22; wy < GROUND_Y - 56; wy += 32) {
        mg.fillStyle = '#12060c';
        mg.fillRect(x + 14, wy - 3, 20, 3);
        mg.fillRect(x + w - 34, wy - 3, 20, 3);
        mg.fillStyle = (x + wy) % 3 === 0 ? '#f43f5e' : '#0f050a';
        mg.fillRect(x + 15, wy, 18, 18);
        mg.fillRect(x + w - 33, wy, 18, 18);
        mg.fillStyle = '#1a0a12';
        mg.fillRect(x + 23, wy, 2, 18);
        mg.fillRect(x + w - 25, wy, 2, 18);
      }
      // Narrow arched close / wynd at street level + red plague-cross door
      const wx = x + Math.round(w / 2) - 12;
      mg.fillStyle = '#0c0408';
      mg.fillRect(wx, GROUND_Y - 42, 24, 42);
      mg.beginPath();
      mg.arc(wx + 12, GROUND_Y - 41, 12, Math.PI, 0);
      mg.fill();
      mg.fillStyle = '#ef4444';
      mg.fillRect(x + 14, GROUND_Y - 26, 8, 14);
      mg.fillRect(x + 11, GROUND_Y - 22, 14, 4);
    }

    const near = makeLayerCanvas(LAYER_W, H);
    const ng = near.getContext('2d');
    for (let x = 20; x < LAYER_W; x += 160) {
      // Wrought-iron gate & plague-cross door
      ng.fillStyle = '#0c0509';
      ng.fillRect(x, GROUND_Y - 68, 8, 68);
      ng.fillRect(x + 90, GROUND_Y - 68, 8, 68);
      ng.fillRect(x, GROUND_Y - 52, 98, 4);
      for (let rx = x + 16; rx < x + 86; rx += 14) {
        ng.fillRect(rx, GROUND_Y - 62, 3, 62);
      }
    }

    const gw = LAYER_W * 2;
    const ground = makeLayerCanvas(gw, H - GROUND_Y);
    const gg = ground.getContext('2d');
    gg.fillStyle = '#14080e';
    gg.fillRect(0, 0, gw, H - GROUND_Y);
    for (let x = 0; x < gw; x += 22) {
      gg.fillStyle = '#331522';
      gg.fillRect(x + 1, 2, 19, 9);
      gg.fillStyle = '#4c1d32';
      gg.fillRect(x + 2, 2, 17, 3);
      gg.fillStyle = '#240f19';
      gg.fillRect((x + 11) % gw, 14, 19, 10);
    }
    drawSubsurfaceGroundDecor(gg, 5, gw, H - GROUND_Y);

    const cloudsFar = buildCloudLayer('rgba(32, 8, 18, 0.52)', 'rgba(64, 16, 32, 0.40)', 'rgba(244, 63, 94, 0.24)', 0);
    const cloudsNear = buildCloudLayer('rgba(24, 6, 14, 0.38)', 'rgba(84, 22, 42, 0.32)', 'rgba(251, 113, 133, 0.24)', 1);
    return { sky, cloudsFar, cloudsNear, far, mid, near, ground, accent: '#f43f5e', platCache: new Map() };
  }

  function buildStage6Layers() {
    // Stage VI: Abyssal Catacombs (Vaulted Ossuary, Skull Pillars, Emerald Hellfire)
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
      // Emerald hellfire brazier
      ng.fillStyle = '#0f172a';
      ng.fillRect(x, GROUND_Y - 46, 26, 46);
      ng.fillStyle = '#10b981';
      ng.fillRect(x + 4, GROUND_Y - 58, 18, 12);
      ng.fillStyle = '#6ee7b7';
      ng.fillRect(x + 8, GROUND_Y - 66, 10, 10);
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
      else STAGE_LAYER_CACHE.set(6, buildStage6Layers());
    }
    return STAGE_LAYER_CACHE.get(levelId);
  }

  /** Render one contiguous bridge segment styled for the given stage using bridge-local coordinates (no scroll flicker). */
  function drawBridgeSpan(ctx, x1, x2, side, levelId, h, accent) {
    const spanW = x2 - x1;
    if (spanW <= 0) return;

    if (levelId === 1) {
      // Cemetery weathered oak planks + continuous beam + rope ties + stone lantern abutment posts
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
        if (lx % 30 === 0) {
          ctx.fillStyle = '#a8a29e';
          ctx.fillRect(px + 3, GROUND_Y, 2, 8);
        }
      }
      if (side !== 'right') {
        ctx.fillStyle = '#475569';
        ctx.fillRect(x1 - 5, GROUND_Y - 18, 8, 26);
        ctx.fillStyle = accent;
        ctx.fillRect(x1 - 3, GROUND_Y - 24, 4, 5);
      }
      if (side !== 'left') {
        ctx.fillStyle = '#475569';
        ctx.fillRect(x2 - 3, GROUND_Y - 18, 8, 26);
        ctx.fillStyle = accent;
        ctx.fillRect(x2 - 1, GROUND_Y - 24, 4, 5);
      }
      if (side === 'left' || side === 'right') {
        const tipX = side === 'left' ? x2 : x1;
        const dirTip = side === 'left' ? 1 : -1;
        ctx.fillStyle = '#78350f';
        ctx.fillRect(tipX, GROUND_Y, 5 * dirTip, 3);
        ctx.fillRect(tipX, GROUND_Y + 4, 3 * dirTip, 2);
      }
    } else if (levelId === 2) {
      // Crossmoor timber village footbridge with wooden handrails & lanterns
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
        if (lx % 56 === 4) {
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(px, GROUND_Y - 11, 3, 4);
        }
      }
      if (side !== 'right') {
        ctx.fillStyle = '#431407';
        ctx.fillRect(x1 - 4, GROUND_Y - 17, 6, 25);
      }
      if (side !== 'left') {
        ctx.fillStyle = '#431407';
        ctx.fillRect(x2 - 2, GROUND_Y - 17, 6, 25);
      }
    } else if (levelId === 3) {
      // Blackwood mossy log-and-rope suspension bridge: solid beam + stanchions + BOTH end totems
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
        ctx.fillRect(x1 - 4, GROUND_Y - 20, 6, 27);
        ctx.fillStyle = accent;
        ctx.fillRect(x1 - 2, GROUND_Y - 17, 2, 4);
      }
      if (side !== 'left') {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x2 - 2, GROUND_Y - 20, 6, 27);
        ctx.fillStyle = accent;
        ctx.fillRect(x2, GROUND_Y - 17, 2, 4);
      }
    } else if (levelId === 4) {
      // Firth coastal arched cut-stone bridge with piers descending into chasm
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
        ctx.fillRect(x1 - 4, GROUND_Y - 12, 6, 24);
      }
      if (side !== 'left') {
        ctx.fillStyle = '#475569';
        ctx.fillRect(x2 - 2, GROUND_Y - 12, 6, 24);
      }
    } else if (levelId === 5) {
      // Edinburgh Royal Mile cobbled overpass with wrought-iron balustrade & lamps
      ctx.fillStyle = '#4c1d3d';
      ctx.fillRect(x1, GROUND_Y, spanW, 12);
      ctx.fillStyle = '#6b214f';
      ctx.fillRect(x1, GROUND_Y, spanW, 4);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(x1, GROUND_Y - 13, spanW, 2);
      for (let lx = 4; lx < spanW - 3; lx += 10) {
        ctx.fillStyle = '#475569';
        ctx.fillRect(x1 + lx, GROUND_Y - 11, 2, 11);
      }
      if (spanW > 46) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(x1 + 26, GROUND_Y - 34, 3, 34);
        ctx.fillStyle = '#ff4081';
        ctx.fillRect(x1 + 24, GROUND_Y - 39, 7, 5);
      }
      if (side !== 'right') {
        ctx.fillStyle = '#334155';
        ctx.fillRect(x1 - 4, GROUND_Y - 15, 6, 27);
      }
      if (side !== 'left') {
        ctx.fillStyle = '#334155';
        ctx.fillRect(x2 - 2, GROUND_Y - 15, 6, 27);
      }
    } else {
      // Stage VI ossuary bone-rib causeway & emerald soul braziers on both ends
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
        ctx.fillRect(x1 - 3, GROUND_Y - 12, 5, 16);
        ctx.fillStyle = accent;
        ctx.fillRect(x1 - 4, GROUND_Y - 17, 7, 5);
      }
      if (side !== 'left') {
        ctx.fillStyle = '#334155';
        ctx.fillRect(x2 - 2, GROUND_Y - 12, 5, 16);
        ctx.fillStyle = accent;
        ctx.fillRect(x2 - 3, GROUND_Y - 17, 7, 5);
      }
    }
  }

  const PIT_EDGE_PALETTES = {
    1: { stone: '#243754', stoneDark: '#121e33', ledge: '#17233a', shade: '#0a101d', rim: '#16a34a', mist: 'rgba(34, 211, 238, 0.16)', abutCap: '#64748b', abutBlock: '#334155', abutBase: '#1e293b', abutMortar: '#090f1c' },
    2: { stone: '#3f2718', stoneDark: '#23140b', ledge: '#2b190e', shade: '#140a05', rim: '#ea580c', mist: 'rgba(249, 115, 22, 0.2)', abutCap: '#78716c', abutBlock: '#44403c', abutBase: '#292524', abutMortar: '#140c08' },
    3: { stone: '#1e3a2f', stoneDark: '#0f221b', ledge: '#142c22', shade: '#07130d', rim: '#22c55e', mist: 'rgba(74, 222, 128, 0.2)', abutCap: '#64748b', abutBlock: '#334155', abutBase: '#1e293b', abutMortar: '#08120e' },
    4: { stone: '#274060', stoneDark: '#15253a', ledge: '#1a2d45', shade: '#09111d', rim: '#38bdf8', mist: 'rgba(56, 189, 248, 0.22)', abutCap: '#94a3b8', abutBlock: '#475569', abutBase: '#1e3a5f', abutMortar: '#091322' },
    5: { stone: '#3f1d2b', stoneDark: '#230d17', ledge: '#29121c', shade: '#12060b', rim: '#fb7185', mist: 'rgba(244, 63, 94, 0.2)', abutCap: '#71717a', abutBlock: '#3f3f46', abutBase: '#27272a', abutMortar: '#11070b' },
    6: { stone: '#1b3a2c', stoneDark: '#0e2119', ledge: '#122a1f', shade: '#06120d', rim: '#34d399', mist: 'rgba(0, 230, 118, 0.2)', abutCap: '#64748b', abutBlock: '#334155', abutBase: '#0f172a', abutMortar: '#050b09' }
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
    6: { dark: '#042f2e', mid: '#065f46', hi: '#10b981', bloom: '#34d399', tip: '#a7f3d0' }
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
  function drawStageBridges(ctx, w, h, camX, level) {
    const bridges = level.bridges || [];
    const accent = (level.palette && level.palette.accentColor) || '#4dd0e1';
    for (const br of bridges) {
      const bx = Math.round(br.x - camX);
      if (bx + br.w < -40 || bx > w + 40) continue;
      if (br.brokenGap) {
        drawBridgeSpan(ctx, bx, bx + br.brokenGap.offset, 'left', level.id, h, accent);
        drawBridgeSpan(ctx, bx + br.brokenGap.offset + br.brokenGap.w, bx + br.w, 'right', level.id, h, accent);
      } else {
        drawBridgeSpan(ctx, bx, bx + br.w, 'full', level.id, h, accent);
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

  function drawStageBackground(ctx, w, h, camX, level, t, platformsOverride, pitsOverride) {
    if (level.id === 1) {
      drawStage1Background(ctx, w, h, camX, level, t, platformsOverride, pitsOverride);
      return;
    }
    const L = getStageLayers(level.id);
    ctx.save();
    ctx.imageSmoothingEnabled = false;

    blitTiledLayer(ctx, L.sky, camX * 0.02);
    if (L.cloudsFar) blitTiledLayer(ctx, L.cloudsFar, camX * 0.022 + t * 2.4);
    if (L.cloudsNear) blitTiledLayer(ctx, L.cloudsNear, camX * 0.044 + t * 6.2);
    blitTiledLayer(ctx, L.far, camX * 0.05);
    blitTiledLayer(ctx, L.mid, camX * 0.11);
    blitTiledLayer(ctx, L.near, camX * 0.21);

    // Stage IV occasional lightning flash
    if (level.id === 4 && Math.sin(t * 1.7) > 0.96) {
      ctx.fillStyle = 'rgba(224, 242, 254, 0.22)';
      ctx.fillRect(0, 0, w, GROUND_Y);
    }

    blitTiledLayer(ctx, L.ground, camX, GROUND_Y);

    const pits = pitsOverride || level.pits || [];
    drawStagePits(ctx, w, h, camX, pits, level.id || 1, level.bridges || []);
    drawStageBridges(ctx, w, h, camX, level);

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
      // Rising burning embers
      for (let i = 0; i < 20; i++) {
        const ex = mod(Math.round(i * 67 - camX * 0.56 + Math.sin(t * 2 + i) * 16), w);
        const ey = mod(Math.round(GROUND_Y - (t * (32 + (i % 4) * 10) + i * 29)), h);
        ctx.fillStyle = i % 2 === 0 ? '#fb923c' : '#fde047';
        ctx.fillRect(ex, ey, 2, 2);
      }
    } else if (level.id === 3) {
      // Emerald bog fireflies
      for (let i = 0; i < 16; i++) {
        const fx = mod(Math.round(i * 81 - camX * 0.54 + Math.sin(t * 1.5 + i) * 20), w);
        const fy = 120 + ((i * 43 + Math.round(Math.cos(t * 2 + i) * 18)) % 230);
        ctx.fillStyle = 'rgba(105, 240, 174, 0.72)';
        ctx.fillRect(fx, fy, 3, 3);
      }
    } else if (level.id === 4) {
      // Driving diagonal pixel rain (batched into 1 draw call)
      ctx.fillStyle = 'rgba(186, 230, 253, 0.45)';
      ctx.beginPath();
      for (let i = 0; i < 42; i++) {
        const rx = mod(Math.round(i * 43 - t * 240 - camX * 0.54), w);
        const ry = mod(Math.round(i * 37 + t * 520), h);
        ctx.rect(rx, ry, 2, 10);
      }
      ctx.fill();
    } else if (level.id === 5) {
      // Ash & crimson mist
      ctx.fillStyle = 'rgba(244, 63, 94, 0.1)';
      ctx.fillRect(0, GROUND_Y - 26, w, 26);
      ctx.fillStyle = 'rgba(226, 232, 240, 0.45)';
      ctx.beginPath();
      for (let i = 0; i < 18; i++) {
        const ax = mod(Math.round(i * 73 - camX * 0.56 - t * 25), w);
        const ay = mod(Math.round(i * 41 + t * 28), h);
        ctx.rect(ax, ay, 2, 2);
      }
      ctx.fill();
    } else if (level.id === 6) {
      // Rising green soul-wisps
      ctx.fillStyle = 'rgba(0, 230, 118, 0.65)';
      ctx.beginPath();
      for (let i = 0; i < 18; i++) {
        const wx = mod(Math.round(i * 77 - camX * 0.56 + Math.sin(t * 1.8 + i) * 14), w);
        const wy = mod(Math.round(GROUND_Y - (t * (26 + (i % 3) * 10) + i * 31)), h);
        ctx.rect(wx, wy, 3, 3);
      }
      ctx.fill();
    }
    ctx.restore();
    drawBottomForegroundLayer(ctx, w, h, camX, level);
  }

  return {
    drawStage1Background,
    drawStage1Foreground,
    drawStageBackground,
    drawStageForeground
  };
})();
