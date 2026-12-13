// ============================================================================
// ARMY OF ZOMBIES: CHRONICLES OF FATHER JOHNATHAN BLACKWOOD
// High-Definition 16-Bit Pixel Art Sprite Compiler & Stage I Sprite Sheet
// ============================================================================

window.PixelSprites = (() => {
  const OUTLINE = '#060911';

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    return { c, ctx };
  }

  function px(ctx, x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
  }

  function rect(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function ellipsePx(ctx, cx, cy, rx, ry, color) {
    ctx.fillStyle = color;
    for (let dy = -Math.ceil(ry); dy <= Math.ceil(ry); dy++) {
      for (let dx = -Math.ceil(rx); dx <= Math.ceil(rx); dx++) {
        if ((dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) <= 1.0) {
          ctx.fillRect(Math.round(cx + dx), Math.round(cy + dy), 1, 1);
        }
      }
    }
  }

  function linePx(ctx, x0, y0, x1, y1, color, thick = 1) {
    x0 = Math.round(x0);
    y0 = Math.round(y0);
    x1 = Math.round(x1);
    y1 = Math.round(y1);
    ctx.fillStyle = color;
    const dx = Math.abs(x1 - x0);
    const dy = Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;
    while (true) {
      ctx.fillRect(x0, y0, thick, thick);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) {
        err -= dy;
        x0 += sx;
      }
      if (e2 < dx) {
        err += dx;
        y0 += sy;
      }
    }
  }

  function addOutline(canvas, outlineColor = OUTLINE) {
    const w = canvas.width;
    const h = canvas.height;
    const ctx = canvas.getContext('2d');
    const img = ctx.getImageData(0, 0, w, h);
    const src = new Uint8ClampedArray(img.data);
    const hex = outlineColor.replace('#', '');
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);

    const hasAlpha = (x, y) => {
      if (x < 0 || y < 0 || x >= w || y >= h) return false;
      return src[(y * w + x) * 4 + 3] > 20;
    };

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        if (src[idx + 3] <= 20) {
          if (hasAlpha(x - 1, y) || hasAlpha(x + 1, y) || hasAlpha(x, y - 1) || hasAlpha(x, y + 1)) {
            img.data[idx] = r;
            img.data[idx + 1] = g;
            img.data[idx + 2] = b;
            img.data[idx + 3] = 255;
          }
        }
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas;
  }

  // ==========================================================================
  // 1. HD MUD-RISEN CORPSE (48x68 native px, 6 frames)
  // ==========================================================================
  const ZOMBIE_PAL = {
    skinDark: '#1c362c',
    skinMid: '#3c6b50',
    skinLight: '#73ab7c',
    skinRim: '#a7dbb0',
    eye: '#ef4444',
    coatShadow: '#131b2b',
    coatMid: '#24344d',
    coatLight: '#3a5073',
    coatRim: '#5a77a3',
    bone: '#e2e8f0',
    bloodDark: '#7f1d1d',
    blood: '#dc2626',
    mudDark: '#451a03',
    mudLight: '#78350f'
  };

  function buildZombieFrame(frameIdx, palOverride = null) {
    const P = { ...ZOMBIE_PAL, ...(palOverride || {}) };
    const { c, ctx } = makeCanvas(48, 68);

    const pose = [
      { dy: 20, lean: 0, lLeg: 0, rLeg: 0, armY: 30, reach: 9, rise: true },
      { dy: 0, lean: 2, lLeg: -5, rLeg: 5, armY: 23, reach: 12 },
      { dy: 2, lean: 2, lLeg: 0, rLeg: 0, armY: 24, reach: 11 },
      { dy: 0, lean: 3, lLeg: 5, rLeg: -5, armY: 23, reach: 12 },
      { dy: 2, lean: 4, lLeg: -3, rLeg: 6, armY: 20, reach: 15, lunge: true },
      { dy: -1, lean: -3, lLeg: 3, rLeg: -2, armY: 18, reach: 4, hit: true }
    ][frameIdx];

    const ox = 22 + pose.lean;
    const oy = 9 + pose.dy;

    // 1. Articulated Legs, Torn Trousers & Mud-Caked Boots (4-tone shading)
    if (!pose.rise) {
      // Back leg
      linePx(ctx, ox - 4, oy + 37, ox - 6 + pose.rLeg, oy + 46, P.coatShadow, 4);
      linePx(ctx, ox - 6 + pose.rLeg, oy + 46, ox - 5 + pose.rLeg, oy + 53, P.coatMid, 4);
      rect(ctx, ox - 7 + pose.rLeg, oy + 53, 8, 4, P.mudDark);
      rect(ctx, ox - 6 + pose.rLeg, oy + 53, 5, 2, P.mudLight);
      // Front leg + exposed shin bone & torn cuff
      linePx(ctx, ox + 1, oy + 37, ox + 2 + pose.lLeg, oy + 46, P.coatMid, 5);
      linePx(ctx, ox + 2 + pose.lLeg, oy + 46, ox + 1 + pose.lLeg, oy + 53, P.coatLight, 4);
      rect(ctx, ox + 2 + pose.lLeg, oy + 44, 2, 6, P.bone);
      px(ctx, ox + 2 + pose.lLeg, oy + 45, '#ffffff');
      rect(ctx, ox + 1 + pose.lLeg, oy + 53, 9, 4, P.mudDark);
      rect(ctx, ox + 2 + pose.lLeg, oy + 53, 7, 2, P.mudLight);
      px(ctx, ox + 7 + pose.lLeg, oy + 53, '#a16207');
    }

    // 2. Back Outstretched Sinewy Arm & Claws
    linePx(ctx, ox + 4, oy + 19, ox + 10 + pose.reach, oy + pose.armY - 4, P.skinDark, 3);
    linePx(ctx, ox + 4, oy + 20, ox + 10 + pose.reach, oy + pose.armY - 3, P.skinMid, 2);
    px(ctx, ox + 12 + pose.reach, oy + pose.armY - 4, P.bone);
    px(ctx, ox + 13 + pose.reach, oy + pose.armY - 2, P.skinLight);

    // 3. Hunched Sculpted Burial Coat with Draped Cloth Folds (no boxy torso)
    ellipsePx(ctx, ox - 1, oy + 24, 9, 10, P.coatMid);
    ellipsePx(ctx, ox - 4, oy + 24, 6, 9, P.coatShadow);
    ellipsePx(ctx, ox + 2, oy + 23, 6, 8, P.coatLight);
    rect(ctx, ox - 8, oy + 27, 16, 12, P.coatMid);
    rect(ctx, ox - 8, oy + 27, 5, 12, P.coatShadow);
    rect(ctx, ox + 4, oy + 25, 4, 12, P.coatLight);
    rect(ctx, ox + 6, oy + 20, 2, 12, P.coatRim);
    // Draped coat pleats & tarnished brass buttons
    linePx(ctx, ox - 5, oy + 20, ox - 7, oy + 38, P.coatShadow, 1);
    linePx(ctx, ox - 2, oy + 18, ox + 2, oy + 25, P.coatRim, 1);
    px(ctx, ox + 2, oy + 29, '#ca8a04');
    px(ctx, ox + 2, oy + 33, '#854d0e');
    // Jagged tattered coattail hem
    for (let hx = -8; hx < 8; hx += 3) {
      rect(ctx, ox + hx, oy + 38, 2, 2 + ((hx + 8) % 3), hx < -2 ? P.coatShadow : P.coatMid);
    }

    // 4. Visceral Torn Chest & Curved Ribcage
    ellipsePx(ctx, ox + 2, oy + 26, 4, 5, P.bloodDark);
    ellipsePx(ctx, ox + 2, oy + 26, 3, 4, P.blood);
    for (let r = 0; r < 4; r++) {
      rect(ctx, ox - 1, oy + 22 + r * 2, 6, 1, P.bone);
      px(ctx, ox + 4, oy + 22 + r * 2, '#ffffff');
    }

    // Grave-earth clumps on hunched shoulder
    ellipsePx(ctx, ox - 5, oy + 16, 4, 2, P.mudLight);
    rect(ctx, ox - 7, oy + 17, 4, 2, P.mudDark);

    // 5. Sculpted 16-Bit Decaying Cranium & Gaping Jaw
    const hx = ox + (pose.hit ? -3 : pose.lunge ? 3 : 1);
    const hy = oy + 1;
    ellipsePx(ctx, hx, hy + 7, 7, 7, P.skinMid);
    ellipsePx(ctx, hx - 3, hy + 7, 4, 6, P.skinDark);
    ellipsePx(ctx, hx + 1, hy + 4, 5, 4, P.skinLight);
    rect(ctx, hx - 2, hy, 5, 2, P.skinRim);
    // Wispy rotting hair tufts & exposed parietal skull bone
    px(ctx, hx - 6, hy + 3, P.coatShadow);
    px(ctx, hx - 7, hy + 5, P.coatShadow);
    ellipsePx(ctx, hx + 3, hy + 4, 2, 2, P.bone);
    px(ctx, hx + 3, hy + 3, '#ffffff');
    // Recessed orbital eye socket + glowing crimson iris
    rect(ctx, hx + 1, hy + 6, 5, 3, '#060911');
    rect(ctx, hx + 2, hy + 7, 2, 2, P.eye);
    px(ctx, hx + 2, hy + 7, '#fecaca');
    // Hollow cheek & decaying mandible with jagged teeth
    rect(ctx, hx + 1, hy + 10, 6, 5, '#190507');
    px(ctx, hx + 1, hy + 10, P.bone);
    px(ctx, hx + 3, hy + 10, P.bone);
    px(ctx, hx + 5, hy + 10, P.bone);
    rect(ctx, hx + 1, hy + 14, 5, 2, P.skinMid);
    px(ctx, hx + 2, hy + 13, P.bone);
    px(ctx, hx + 4, hy + 13, P.bone);

    // 6. Front Sinewy Arm, Tattered Sleeve & Bone Claws
    linePx(ctx, ox - 4, oy + 19, ox + 2, oy + pose.armY, P.coatMid, 4);
    linePx(ctx, ox + 2, oy + pose.armY, ox + 10 + pose.reach, oy + pose.armY, P.skinLight, 3);
    linePx(ctx, ox + 3, oy + pose.armY - 1, ox + 10 + pose.reach, oy + pose.armY - 1, P.skinRim, 1);
    px(ctx, ox + 12 + pose.reach, oy + pose.armY - 1, P.bone);
    px(ctx, ox + 13 + pose.reach, oy + pose.armY, '#ffffff');
    px(ctx, ox + 12 + pose.reach, oy + pose.armY + 1, P.bone);
    px(ctx, ox + 11 + pose.reach, oy + pose.armY + 2, P.mudLight);
    if (pose.lunge) {
      linePx(ctx, ox + 14 + pose.reach, oy + pose.armY - 5, ox + 18 + pose.reach, oy + pose.armY + 3, P.eye, 1);
    }

    if (pose.rise) {
      ellipsePx(ctx, 23, 59, 15, 5, P.mudDark);
      ellipsePx(ctx, 23, 57, 13, 3, P.mudLight);
      px(ctx, 13, 54, '#2dd4bf');
      px(ctx, 32, 55, '#10b981');
    }

    if (pose.hit) {
      px(ctx, ox - 11, oy + 8, P.blood);
      px(ctx, ox - 13, oy + 14, P.mudLight);
      px(ctx, ox + 12, oy + 5, P.bone);
    }

    return addOutline(c);
  }

  // ==========================================================================
  // 2. HD CRYPT BONE-THROWER SKELETON (48x68 native px, 6 frames)
  // ==========================================================================
  const SKEL_PAL = {
    boneShadow: '#57534e',
    boneMid: '#a8a29e',
    boneLight: '#e7e5e4',
    boneHi: '#fefce8',
    cavity: '#090e1a',
    eye: '#22d3ee',
    ironDark: '#1e293b',
    ironMid: '#475569',
    ironLight: '#94a3b8',
    shroudDark: '#4c0519',
    shroudMid: '#881337',
    shroudLight: '#e11d48'
  };

  function buildSkeletonFrame(frameIdx, palOverride = null) {
    const P = { ...SKEL_PAL, ...(palOverride || {}) };
    const { c, ctx } = makeCanvas(48, 68);

    const pose = [
      { dy: 1, lean: 0, lLeg: -3, rLeg: 3, arm: 'guard' },
      { dy: 0, lean: 1, lLeg: -6, rLeg: 5, arm: 'march' },
      { dy: 2, lean: 1, lLeg: 5, rLeg: -6, arm: 'march2' },
      { dy: 0, lean: -2, lLeg: -3, rLeg: 3, arm: 'windup' },
      { dy: 2, lean: 4, lLeg: -4, rLeg: 6, arm: 'hurl' },
      { dy: -2, lean: -4, lLeg: 2, rLeg: -2, arm: 'hit' }
    ][frameIdx];

    const ox = 22 + pose.lean;
    const oy = 9 + pose.dy;

    // 1. Flowing Tattered Crimson Burial Shroud with 3-Tone Folds
    for (let sy = 0; sy < 26; sy++) {
      const wave = Math.round(Math.sin(sy * 0.35 + frameIdx) * 1.3);
      const flare = Math.round(sy * 0.28) + wave;
      rect(ctx, ox - 11 - flare, oy + 15 + sy, 7, 1, P.shroudDark);
      rect(ctx, ox - 10 - flare, oy + 16 + sy, 4, 1, sy % 5 === 0 ? P.shroudLight : P.shroudMid);
    }

    // 2. Articulated Femur / Patella / Tibia Legs
    linePx(ctx, ox - 3, oy + 36, ox - 5 + pose.rLeg, oy + 44, P.boneShadow, 2);
    rect(ctx, ox - 6 + pose.rLeg, oy + 44, 3, 3, P.boneMid);
    linePx(ctx, ox - 5 + pose.rLeg, oy + 47, ox - 3 + pose.rLeg, oy + 55, P.boneShadow, 2);
    rect(ctx, ox - 4 + pose.rLeg, oy + 55, 6, 2, P.boneMid);

    linePx(ctx, ox + 2, oy + 36, ox + 3 + pose.lLeg, oy + 44, P.boneMid, 2);
    rect(ctx, ox + 2 + pose.lLeg, oy + 44, 3, 3, P.boneHi);
    linePx(ctx, ox + 3 + pose.lLeg, oy + 47, ox + 2 + pose.lLeg, oy + 55, P.boneLight, 2);
    rect(ctx, ox + 1 + pose.lLeg, oy + 55, 7, 2, P.boneHi);

    // 3. Iliac Pelvis & Sacrum
    ellipsePx(ctx, ox, oy + 34, 6, 3, P.boneShadow);
    rect(ctx, ox - 4, oy + 32, 8, 3, P.boneMid);
    px(ctx, ox - 2, oy + 33, P.boneLight);
    px(ctx, ox, oy + 34, P.cavity);

    // 4. Curved Thoracic Ribcage & Spine
    rect(ctx, ox - 6, oy + 17, 12, 14, P.cavity);
    rect(ctx, ox - 2, oy + 16, 3, 16, P.boneShadow);
    for (let r = 0; r < 5; r++) {
      const ry = oy + 18 + r * 3;
      const wRib = r === 4 ? 4 : 5;
      rect(ctx, ox - wRib - 1, ry, wRib, 2, P.boneShadow);
      rect(ctx, ox - wRib, ry, wRib - 1, 1, P.boneMid);
      rect(ctx, ox + 1, ry, wRib, 2, r < 3 ? P.boneLight : P.boneMid);
      px(ctx, ox + wRib, ry, P.boneHi);
    }

    // 5. Riveted Rusted Iron Shoulder Pauldron
    ellipsePx(ctx, ox - 4, oy + 16, 6, 4, P.ironDark);
    rect(ctx, ox - 8, oy + 13, 8, 4, P.ironMid);
    rect(ctx, ox - 6, oy + 13, 5, 2, P.ironLight);
    px(ctx, ox - 7, oy + 16, P.ironLight);

    // 6. Sculpted Cranium with Brow Ridge, Cheekbone & Teeth
    const hx = ox + (pose.arm === 'hit' ? -3 : 1);
    const hy = oy;
    ellipsePx(ctx, hx, hy + 6, 6, 6, P.boneMid);
    rect(ctx, hx - 5, hy + 1, 8, 3, P.boneLight);
    px(ctx, hx - 2, hy, P.boneHi);
    rect(ctx, hx - 5, hy + 5, 3, 5, P.boneShadow);
    // Brow ridge & deep orbital eye socket + cyan soul-fire
    rect(ctx, hx + 1, hy + 3, 5, 1, P.boneHi);
    rect(ctx, hx + 1, hy + 4, 4, 4, P.cavity);
    rect(ctx, hx + 2, hy + 5, 2, 2, P.eye);
    px(ctx, hx + 2, hy + 5, '#ffffff');
    // Jaw & teeth
    rect(ctx, hx, hy + 10, 6, 4, P.boneMid);
    rect(ctx, hx + 1, hy + 11, 5, 2, P.cavity);
    px(ctx, hx + 1, hy + 11, P.boneHi);
    px(ctx, hx + 3, hy + 11, P.boneHi);
    px(ctx, hx + 5, hy + 11, P.boneHi);

    // 7. Skeletal Throwing Arm + Femur Projectile
    if (pose.arm === 'guard') {
      linePx(ctx, ox + 2, oy + 18, ox + 9, oy + 25, P.boneLight, 2);
      rect(ctx, ox + 9, oy + 14, 2, 13, P.boneHi);
      rect(ctx, ox + 8, oy + 13, 4, 2, P.boneMid);
      rect(ctx, ox + 8, oy + 26, 4, 2, P.boneMid);
    } else if (pose.arm === 'march' || pose.arm === 'march2') {
      const sw = pose.arm === 'march' ? 3 : -3;
      linePx(ctx, ox + 2, oy + 18, ox + 7 + sw, oy + 28, P.boneLight, 2);
      rect(ctx, ox + 6 + sw, oy + 26, 9, 2, P.boneHi);
    } else if (pose.arm === 'windup') {
      linePx(ctx, ox - 1, oy + 17, ox - 10, oy + 8, P.boneLight, 2);
      rect(ctx, ox - 15, oy + 3, 9, 2, P.boneHi);
      rect(ctx, ox - 16, oy + 2, 2, 4, P.boneMid);
    } else if (pose.arm === 'hurl') {
      linePx(ctx, ox + 2, oy + 18, ox + 13, oy + 14, P.boneHi, 2);
      rect(ctx, ox + 16, oy + 8, 2, 9, P.boneHi);
      rect(ctx, ox + 15, oy + 7, 4, 2, P.boneMid);
      rect(ctx, ox + 15, oy + 16, 4, 2, P.boneMid);
    } else {
      linePx(ctx, ox - 2, oy + 18, ox - 10, oy + 13, P.boneMid, 2);
      px(ctx, ox + 12, oy + 6, P.boneHi);
      px(ctx, ox - 10, oy + 4, P.eye);
    }

    return addOutline(c);
  }

  // ==========================================================================
  // 3. HD CARRION NIGHT-CROW (52x44 native px, 6 frames)
  // ==========================================================================
  const CROW_PAL = {
    featherDark: '#0b1222',
    featherMid: '#18243d',
    featherLight: '#2b3e63',
    moonRim: '#38bdf8',
    beakDark: '#b45309',
    beakMid: '#eab308',
    beakLight: '#fef08a',
    eye: '#ef4444',
    rotPurple: '#581c87',
    bone: '#e2e8f0'
  };

  function buildCrowFrame(frameIdx, palOverride = null) {
    const P = { ...CROW_PAL, ...(palOverride || {}) };
    const { c, ctx } = makeCanvas(52, 44);

    if (frameIdx === 0) {
      ellipsePx(ctx, 25, 24, 7, 8, P.featherMid);
      rect(ctx, 20, 18, 5, 11, P.featherDark);
      ellipsePx(ctx, 29, 24, 3, 4, P.rotPurple);
      rect(ctx, 28, 22, 3, 1, P.bone);
      rect(ctx, 28, 25, 3, 1, P.bone);
      linePx(ctx, 18, 20, 30, 31, P.featherLight, 3);
      linePx(ctx, 18, 19, 27, 27, P.moonRim, 1);
      linePx(ctx, 20, 29, 10, 37, P.featherDark, 2);
      linePx(ctx, 21, 30, 13, 38, P.featherMid, 2);
      ellipsePx(ctx, 28, 14, 5, 5, P.featherMid);
      rect(ctx, 26, 9, 5, 2, P.moonRim);
      px(ctx, 30, 13, P.eye);
      rect(ctx, 33, 12, 7, 3, P.beakMid);
      rect(ctx, 33, 12, 6, 1, P.beakLight);
      rect(ctx, 38, 14, 2, 2, P.beakDark);
      linePx(ctx, 23, 32, 23, 38, P.beakDark, 1);
      linePx(ctx, 27, 32, 28, 38, P.beakDark, 1);
    } else {
      const mode = ['perch', 'up', 'glide', 'down', 'swoop', 'hit'][frameIdx];
      const bx = 25;
      const by = mode === 'up' ? 24 : mode === 'down' ? 16 : 21;

      ellipsePx(ctx, bx, by + 2, 9, 5, P.featherMid);
      ellipsePx(ctx, bx + 2, by + 4, 4, 3, P.rotPurple);
      rect(ctx, bx, by + 3, 4, 1, P.bone);
      rect(ctx, bx + 1, by + 5, 3, 1, P.bone);
      linePx(ctx, bx - 8, by + 2, bx - 18, by + 4, P.featherDark, 2);
      linePx(ctx, bx - 8, by + 4, bx - 16, by + 8, P.featherLight, 2);

      ellipsePx(ctx, bx + 9, by - 3, 5, 4, P.featherMid);
      rect(ctx, bx + 7, by - 7, 5, 1, P.moonRim);
      rect(ctx, bx + 10, by - 4, 2, 2, P.eye);
      rect(ctx, bx + 14, by - 4, 7, 3, P.beakMid);
      rect(ctx, bx + 14, by - 4, 5, 1, P.beakLight);
      rect(ctx, bx + 19, by - 2, 2, 2, P.beakDark);

      if (mode === 'up') {
        for (let i = 0; i < 5; i++) {
          linePx(ctx, bx - 3 + i * 2, by, bx - 14 + i * 3, by - 16 + i, P.featherLight, 2);
          px(ctx, bx - 14 + i * 3, by - 16 + i, P.moonRim);
        }
        linePx(ctx, bx - 4, by - 1, bx - 15, by - 16, P.moonRim, 1);
      } else if (mode === 'glide') {
        rect(ctx, 5, by - 4, 20, 4, P.featherLight);
        rect(ctx, 4, by - 5, 18, 1, P.moonRim);
        rect(ctx, 8, by, 14, 2, P.featherDark);
        rect(ctx, bx + 3, by - 6, 12, 3, P.featherMid);
      } else if (mode === 'down') {
        for (let i = 0; i < 6; i++) {
          linePx(ctx, bx - 4 + i * 2, by + 4, bx - 14 + i * 3, by + 18 - (i % 2), P.featherMid, 2);
        }
        linePx(ctx, bx - 4, by + 4, bx - 15, by + 18, P.moonRim, 1);
      } else if (mode === 'swoop') {
        for (let i = 0; i < 5; i++) {
          linePx(ctx, bx - 2 + i * 2, by - 1, bx - 16 + i * 3, by - 13 + i * 2, P.featherLight, 2);
        }
        linePx(ctx, bx - 3, by - 2, bx - 16, by - 13, P.moonRim, 1);
        linePx(ctx, bx + 3, by + 6, bx + 13, by + 13, P.beakLight, 2);
        linePx(ctx, bx + 6, by + 6, bx + 15, by + 10, P.beakDark, 1);
      } else if (mode === 'hit') {
        linePx(ctx, bx - 3, by, bx - 14, by - 10, P.featherLight, 2);
        px(ctx, 9, 8, P.moonRim);
        px(ctx, 11, 10, P.featherLight);
        px(ctx, 40, 32, P.featherMid);
        px(ctx, 42, 34, P.moonRim);
      }

      if (mode !== 'swoop') {
        linePx(ctx, bx - 1, by + 7, bx - 4, by + 12, P.beakDark, 1);
        linePx(ctx, bx + 3, by + 7, bx + 2, by + 12, P.beakDark, 1);
      }
    }

    return addOutline(c);
  }

  // ==========================================================================
  // 4. SHARED BOSS ANATOMY HELPERS & STAGE I BOSS: MARROW-MAW (96x116, 4 frames)
  // ==========================================================================
  function drawBossSkull(g, cx, cy, P, jawDrop = 0, facingLeft = true) {
    const dir = facingLeft ? -1 : 1;
    ellipsePx(g, cx, cy, 10, 9, P.dark);
    ellipsePx(g, cx + dir, cy - 1, 8, 7, P.mid);
    rect(g, cx - 5, cy - 8, 9, 4, P.light);
    px(g, cx + dir * 2, cy - 8, P.hi);
    rect(g, cx - dir * 5, cy - 2, 3, 6, P.dark);
    linePx(g, cx - dir * 2, cy - 7, cx + dir, cy - 4, P.dark, 1);
    const ex1 = cx + dir * 4 - 2;
    const ex2 = cx - dir * 2 - 2;
    rect(g, ex1, cy - 2, 4, 4, P.cavity || '#060911');
    rect(g, ex2, cy - 2, 4, 4, P.cavity || '#060911');
    rect(g, ex1 + 1, cy - 1, 2, 2, P.eye);
    rect(g, ex2 + 1, cy - 1, 2, 2, P.eye);
    px(g, ex1 + (facingLeft ? 1 : 2), cy - 1, '#ffffff');
    px(g, ex2 + (facingLeft ? 1 : 2), cy - 1, '#ffffff');
    rect(g, cx + dir * 1 - 1, cy + 2, 2, 3, P.cavity || '#060911');
    rect(g, cx - 6 + dir, cy + 5 + jawDrop, 12, 6, P.mid);
    rect(g, cx - 5 + dir, cy + 6 + jawDrop, 10, 3, P.cavity || '#060911');
    for (let tx = -4; tx <= 4; tx += 3) {
      rect(g, cx + tx + dir, cy + 5 + jawDrop, 2, 2, P.hi);
      rect(g, cx + tx + dir, cy + 8 + jawDrop, 2, 2, P.light);
    }
  }

  function drawBossRibs(g, cx, topY, rows, halfW, P, coreCol = null) {
    ellipsePx(g, cx, topY + Math.floor(rows * 2.5), halfW + 2, Math.floor(rows * 2.8), P.cavity || '#0b1120');
    rect(g, cx - 2, topY - 1, 4, rows * 5 + 4, P.dark);
    rect(g, cx - 1, topY - 1, 2, rows * 5 + 4, P.mid);
    for (let i = 0; i < rows; i++) {
      const y = topY + 2 + i * 5;
      const w = Math.max(4, halfW - Math.floor(i * 0.9));
      // Curved 3D-shaded rib arches
      linePx(g, cx - 2, y, cx - w - 1, y + 2, P.light, 2);
      px(g, cx - w - 1, y + 1, P.hi);
      linePx(g, cx + 2, y, cx + w + 1, y + 2, P.mid, 2);
      px(g, cx + w, y + 1, P.light);
    }
    if (coreCol) {
      ellipsePx(g, cx, topY + Math.floor(rows * 2.4), 6, 7, coreCol.dark);
      ellipsePx(g, cx, topY + Math.floor(rows * 2.4), 4, 5, coreCol.bright);
      ellipsePx(g, cx - 1, topY + Math.floor(rows * 2.4) - 1, 2, 2, '#ffffff');
    }
  }

  function drawBossChain(g, x0, y0, x1, y1, dark = '#334155', hi = '#cbd5e1') {
    const steps = Math.max(4, Math.floor(Math.hypot(x1 - x0, y1 - y0) / 4));
    for (let i = 0; i <= steps; i++) {
      const x = Math.round(x0 + ((x1 - x0) * i) / steps);
      const y = Math.round(y0 + ((y1 - y0) * i) / steps);
      rect(g, x - 1, y - 1, 3, 3, i % 2 === 0 ? dark : hi);
    }
  }

  function drawBossThickLine(ctx, x0, y0, x1, y1, color, thick = 1) {
    x0 = Math.round(x0);
    y0 = Math.round(y0);
    x1 = Math.round(x1);
    y1 = Math.round(y1);
    ctx.fillStyle = color;
    const dx = Math.abs(x1 - x0);
    const dy = Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx - dy;
    const off = Math.floor(thick / 2);
    while (true) {
      ctx.fillRect(x0 - off, y0 - off, thick, thick);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) {
        err -= dy;
        x0 += sx;
      }
      if (e2 < dx) {
        err += dx;
        y0 += sy;
      }
    }
  }

  function buildAngusBossFrame(frameIdx, mode = 'walk') {
    // 16-Bit Stage I Boss: Marrow-Maw, Sinew-Slime Stalker (112x124 native px, 6 frames)
    const f = ((frameIdx % 6) + 6) % 6;
    const { c, ctx: g } = makeCanvas(112, 124);
    const SLIME = {
      deep: '#022c22',
      dark: '#064e3b',
      mid: '#0f766e',
      bright: '#14b8a6',
      hi: '#2dd4bf',
      spec: '#99f6e4',
      glint: '#ecfeff'
    };
    const FLESH = {
      deep: '#09221d',
      dark: '#133a30',
      mid: '#1f5c4b',
      light: '#35856c',
      rim: '#5eead4',
      sinew: '#881337',
      sinewHi: '#fb7185'
    };
    const BONE = {
      dark: '#57534e',
      mid: '#a8a29e',
      light: '#e7e5e4',
      hi: '#ffffff',
      cavity: '#022c22',
      eye: '#22d3ee'
    };

    const getGait = () => {
      if (mode === 'idle') {
        const breath = [0, 0, -1, -1, 0, 1][f];
        return {
          bob: breath,
          lHip: [-6, 0], lKnee: [-10, 14], lFoot: [-8, 32],
          rHip: [8, 0], rKnee: [7, 14], rFoot: [10, 32],
          armSwing: [0, 1, 2, 1, 0, -1][f],
          bellSwing: [0, 2, 3, 2, 0, -2][f]
        };
      }
      const bob = [1, -2, -1, 1, -2, -1][f];
      const lFootArr = [[-13, 32], [-4, 32], [11, 29], [13, 26], [1, 23], [-10, 27]];
      const lKneeArr = [[-11, 15], [-5, 16], [5, 16], [7, 15], [-5, 11], [-11, 13]];
      const rFootArr = [[13, 26], [1, 23], [-10, 27], [-13, 32], [-4, 32], [11, 29]];
      const rKneeArr = [[7, 15], [-5, 11], [-11, 13], [-11, 15], [-5, 16], [5, 16]];
      return {
        bob,
        lHip: [-6, 0], lKnee: lKneeArr[f], lFoot: lFootArr[f],
        rHip: [7, 0], rKnee: rKneeArr[f], rFoot: rFootArr[f],
        armSwing: [-4, -1, 4, 5, 1, -3][f],
        bellSwing: [5, 2, -4, -6, -2, 3][f]
      };
    };

    const drawLeg = (hipX, hipY, kneeX, kneeY, footX, footY, isBack) => {
      const cDark = isBack ? SLIME.deep : FLESH.dark;
      const cMid = isBack ? FLESH.dark : FLESH.mid;
      const cHi = isBack ? FLESH.mid : FLESH.light;
      const cRim = isBack ? SLIME.mid : SLIME.hi;

      // Muscular quadriceps
      drawBossThickLine(g, hipX, hipY, kneeX, kneeY, cDark, 9);
      drawBossThickLine(g, hipX - 1, hipY, kneeX - 1, kneeY, cMid, 6);
      drawBossThickLine(g, hipX - 2, hipY + 2, kneeX - 2, kneeY - 2, cHi, 3);
      if (!isBack) px(g, Math.round((hipX + kneeX) / 2) - 3, Math.round((hipY + kneeY) / 2), SLIME.spec);

      // Slime-bridged knee joint
      ellipsePx(g, kneeX, kneeY, 4, 4, isBack ? SLIME.dark : SLIME.mid);
      ellipsePx(g, kneeX - 1, kneeY - 1, 2, 2, isBack ? SLIME.mid : SLIME.hi);

      // Sculpted calf tapering to ankle
      const midX = Math.round((kneeX + footX) / 2) + 1;
      const midY = Math.round((kneeY + footY) / 2) - 2;
      drawBossThickLine(g, kneeX, kneeY, midX, midY, cDark, 7);
      drawBossThickLine(g, kneeX - 1, kneeY, midX - 1, midY, cMid, 5);
      drawBossThickLine(g, midX, midY, footX, footY, cDark, 5);
      drawBossThickLine(g, midX - 1, midY, footX - 1, footY, cMid, 3);
      if (!isBack) drawBossThickLine(g, kneeX - 2, kneeY + 2, midX - 2, midY, cHi, 2);

      // Clawed foot
      ellipsePx(g, footX - 2, footY + 1, 6, 3, cDark);
      rect(g, footX - 8, footY, 4, 3, isBack ? BONE.dark : BONE.light);
      px(g, footX - 8, footY, BONE.hi);
      px(g, midX, midY + 2, cRim);
    };

    const drawSlimeStrand = (x0, y0, x1, y1, dripLen = 0) => {
      drawBossThickLine(g, x0, y0, x1, y1, SLIME.mid, 2);
      drawBossThickLine(g, x0, y0, Math.round((x0 + x1) / 2), Math.round((y0 + y1) / 2), SLIME.hi, 1);
      if (dripLen > 0) {
        const mx = Math.round((x0 + x1) / 2);
        const my = Math.round((y0 + y1) / 2);
        rect(g, mx, my, 2, dripLen, SLIME.bright);
        px(g, mx, my + dripLen, SLIME.spec);
      }
    };

    const k = getGait();
    const cx = 56;
    const hipY = 82 + k.bob;
    const drip = [2, 4, 1, 3, 5, 2][f];
    // Rhythmic lub-DUB heartbeat cadence synced to the 6-frame cycle (0=rest, 1=swell, 2=lub, 3=DUB peak)
    const beat = [0, 2, 1, 3, 2, 0][f];

    const drawBulgingVein = (pts, pulsePhase = 0) => {
      const baseCol = beat === 0 ? '#881337' : beat === 1 ? '#be123c' : beat === 2 ? '#e11d48' : '#fb7185';
      const thick = beat >= 3 ? 2 : 1;
      for (let i = 0; i < pts.length - 1; i++) {
        drawBossThickLine(g, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], baseCol, thick);
      }
      if (beat >= 1) {
        // Traveling rhythmic pressure bulge node along the vein
        const segIdx = Math.min(pts.length - 2, (beat + pulsePhase) % Math.max(1, pts.length - 1));
        const a = pts[segIdx];
        const b = pts[segIdx + 1];
        const nx = Math.round((a[0] + b[0]) * 0.5);
        const ny = Math.round((a[1] + b[1]) * 0.5);
        const nodeCol = beat === 3 ? '#fda4af' : '#fb7185';
        ellipsePx(g, nx, ny, beat === 3 ? 2 : 1, beat === 3 ? 2 : 1, nodeCol);
        px(g, nx, ny, beat >= 2 ? SLIME.spec : '#fecdd3');
      }
    };

    // 1. Back leg
    drawLeg(cx + k.rHip[0], hipY + k.rHip[1], cx + k.rKnee[0], hipY + k.rKnee[1], cx + k.rFoot[0], hipY + k.rFoot[1], true);

    // 2. Rear arm swinging cracked bronze Kirk-Bell like a flail
    const rElbX = cx + 19;
    const rElbY = 47 + k.bob;
    const rHandX = rElbX + 7 + Math.round(k.bellSwing * 0.7);
    const rHandY = 63 + k.bob;
    drawBossThickLine(g, cx + 11, 39 + k.bob, rElbX, rElbY, FLESH.sinew, 5);
    drawBossThickLine(g, rElbX, rElbY, rHandX, rHandY, SLIME.mid, 5);
    const bellX = rHandX + Math.round(k.bellSwing * 0.8);
    const bellY = rHandY + 16;
    drawBossChain(g, rHandX, rHandY, bellX, bellY, '#1e293b', '#cbd5e1');
    rect(g, bellX - 5, bellY, 10, 4, '#78350f');
    rect(g, bellX - 7, bellY + 4, 14, 10, '#92400e');
    rect(g, bellX - 5, bellY + 4, 6, 10, '#d97706');
    rect(g, bellX - 4, bellY + 5, 2, 8, '#fbbf24');
    rect(g, bellX - 9, bellY + 14, 18, 4, '#b45309');
    rect(g, bellX - 8, bellY + 14, 12, 2, '#fde047');
    rect(g, bellX + 1, bellY + 7, 3, 5, '#14b8a6');
    linePx(g, bellX + 3, bellY + 4, bellX + 6, bellY + 15, OUTLINE, 1);

    // 3. Lean, Predatory Hunched Spine & Flayed Muscular Torso
    rect(g, cx - 5, 65 + k.bob, 12, 16, SLIME.deep);
    drawBossThickLine(g, cx - 4, 64 + k.bob, cx - 6, 80 + k.bob, SLIME.bright, 2);
    drawBossThickLine(g, cx + 4, 64 + k.bob, cx + 6, 80 + k.bob, SLIME.mid, 2);
    drawBossThickLine(g, cx, 62 + k.bob, cx + 2, 81 + k.bob, BONE.mid, 3);

    ellipsePx(g, cx + 4, 46 + k.bob, 18, 17, FLESH.sinew);
    ellipsePx(g, cx, 44 + k.bob, 15, 14, FLESH.dark);
    // Striated muscle cords
    drawBossThickLine(g, cx - 12, 38 + k.bob, cx + 2, 48 + k.bob, FLESH.sinewHi, 2);
    drawBossThickLine(g, cx - 10, 44 + k.bob, cx + 4, 53 + k.bob, FLESH.light, 2);
    drawBossThickLine(g, cx - 8, 50 + k.bob, cx + 3, 58 + k.bob, FLESH.sinewHi, 2);

    // 4. Split Rib-Cavity & Rhythmic Pumping Heart Organ
    const hx = cx - 4;
    const hy = 48 + k.bob;
    const spread = beat >= 2 ? 1 : 0;
    ellipsePx(g, hx, hy, 7 + spread, 8 + spread, SLIME.deep);
    // Curved rib slats flexing with the heartbeat
    for (let r = 0; r < 3; r++) {
      const ry = 43 + r * 5 + k.bob;
      drawBossThickLine(g, hx - 4 - spread, ry, hx - 9 - spread, ry + 2, BONE.light, 2);
      drawBossThickLine(g, hx + 4 + spread, ry, hx + 9 + spread, ry + 2, BONE.mid, 2);
    }
    // Pumping heart chambers + aortic root
    const hRx = [4, 5, 6, 7][beat];
    const hRy = [5, 6, 7, 8][beat];
    ellipsePx(g, hx, hy, hRx, hRy, beat >= 2 ? '#e11d48' : '#881337');
    ellipsePx(g, hx, hy + 1, Math.max(3, hRx - 1), Math.max(4, hRy - 1), beat >= 2 ? SLIME.hi : SLIME.bright);
    ellipsePx(g, hx - 1, hy, Math.max(1, hRx - 3), Math.max(2, hRy - 3), beat >= 2 ? SLIME.spec : SLIME.hi);
    if (beat >= 2) {
      px(g, hx - 1, hy - 1, SLIME.glint);
      rect(g, hx - 2, hy - hRy, 4, 2, '#fda4af');
    }

    // 5. Front leg
    drawLeg(cx + k.lHip[0], hipY + k.lHip[1], cx + k.lKnee[0], hipY + k.lKnee[1], cx + k.lFoot[0], hipY + k.lFoot[1], false);

    // 6. Slime-webbing stretching from hip to front thigh & chest
    drawSlimeStrand(cx - 8, 63 + k.bob, cx + k.lKnee[0], hipY + k.lKnee[1] - 4, drip);
    drawSlimeStrand(cx + 5, 66 + k.bob, cx + k.rHip[0] + 2, hipY + 8, (drip + 2) % 5);

    // 7. Protruding Spine-Skull + Forward Screaming Long-Jaw Skull
    drawBossSkull(
      g,
      cx + 14,
      34 + k.bob,
      { dark: BONE.dark, mid: BONE.mid, light: BONE.light, hi: BONE.hi, eye: BONE.eye, cavity: BONE.cavity },
      0,
      true
    );
    drawBossThickLine(g, cx - 2, 34 + k.bob, cx - 14, 28 + k.bob, SLIME.mid, 7);
    drawBossThickLine(g, cx - 3, 33 + k.bob, cx - 14, 27 + k.bob, SLIME.hi, 3);
    drawBossSkull(
      g,
      cx - 16,
      26 + k.bob,
      { dark: BONE.dark, mid: BONE.mid, light: BONE.light, hi: BONE.hi, eye: BONE.eye, cavity: BONE.cavity },
      f % 2 === 0 ? 2 : 1,
      true
    );
    // Curved horns on screaming skull
    drawBossThickLine(g, cx - 20, 19 + k.bob, cx - 25, 12 + k.bob, BONE.mid, 2);
    px(g, cx - 25, 12 + k.bob, BONE.hi);
    drawBossThickLine(g, cx - 12, 19 + k.bob, cx - 7, 13 + k.bob, BONE.dark, 2);
    px(g, cx - 7, 13 + k.bob, BONE.light);
    // Dripping jaw ooze-beard
    rect(g, cx - 21, 34 + k.bob, 2, 8 + drip, SLIME.hi);
    rect(g, cx - 16, 35 + k.bob, 2, 6 + (drip % 4), SLIME.bright);

    // 8. Forward Predator Arm (elongated forearm, slime-bridged elbow, scythe-claws)
    const fElbX = cx - 22 + Math.round(k.armSwing * 0.5);
    const fElbY = 51 + k.bob;
    const fHandX = fElbX - 13 + k.armSwing;
    const fHandY = 66 + k.bob;
    ellipsePx(g, cx - 12, 37 + k.bob, 7, 6, FLESH.light);
    drawBossThickLine(g, cx - 13, 39 + k.bob, fElbX, fElbY, FLESH.sinew, 6);
    drawBossThickLine(g, cx - 14, 38 + k.bob, fElbX - 1, fElbY - 1, FLESH.light, 3);
    ellipsePx(g, fElbX, fElbY, 4, 4, SLIME.hi);
    drawBossThickLine(g, fElbX, fElbY, fHandX, fHandY, FLESH.dark, 6);
    drawBossThickLine(g, fElbX - 1, fElbY, fHandX - 1, fHandY, SLIME.hi, 2);
    drawBossThickLine(g, fHandX, fHandY, fHandX - 9, fHandY + 5, BONE.hi, 2);
    drawBossThickLine(g, fHandX + 2, fHandY + 2, fHandX - 6, fHandY + 8, BONE.light, 2);
    rect(g, fHandX - 1, fHandY + 3, 2, 7 + drip, SLIME.bright);

    // 9. Rhythmically Bulging Arterial Veins radiating from the Heart across Muscle & Limbs
    drawBulgingVein([[hx - 2, hy - 4], [cx - 11, 38 + k.bob], [fElbX, fElbY - 1], [fHandX + 1, fHandY - 1]], 0);
    drawBulgingVein([[hx - 1, hy - 5], [cx - 7, 33 + k.bob], [cx - 14, 29 + k.bob]], 1);
    drawBulgingVein([[hx + 1, hy + 5], [cx - 3, 66 + k.bob], [cx + k.lHip[0], hipY + 3], [cx + k.lKnee[0] - 1, hipY + k.lKnee[1] - 3]], 2);
    drawBulgingVein([[hx + 4, hy - 2], [cx + 8, 40 + k.bob], [cx + 15, 36 + k.bob]], 1);

    return addOutline(c);
  }

  // ==========================================================================
  // 5. 16-BIT FATHER JOHNATHAN BLACKWOOD (64x72 native px, Exorcist Flagship)
  // ==========================================================================
  function draw16BitPixelWings(ctx, cx, cy, wingPose, tint = 'white', twoSided = false) {
    // 16-bit feathered angel wings baked directly onto sprite canvas (SNES/Genesis aesthetic)
    const pEdge = tint === 'gold' ? '#92400e' : '#64748b';
    const pMid = tint === 'gold' ? '#f59e0b' : '#cbd5e1';
    const pLight = tint === 'gold' ? '#fef08a' : '#f1f5f9';
    const pSpec = '#ffffff';

    const drawOneWing = (dir, spreadY, liftY) => {
      // Primary upper pinion feathers (upper leading edge -> sweeping tips)
      const tipX = cx + dir * (twoSided ? 19 : 22);
      const tipY = cy - 11 + liftY;
      linePx(ctx, cx + dir * 2, cy - 2, tipX, tipY, pEdge, 3);
      linePx(ctx, cx + dir * 3, cy - 1, tipX - dir, tipY + 1, pSpec, 2);
      // Mid plumage layers (3 staggered scalloped pinion tiers)
      const feathers = [
        [tipX, tipY + 1, cx + dir * 4, cy + 1, pLight],
        [tipX - dir * 3, tipY + 5 + spreadY * 0.4, cx + dir * 4, cy + 4, pSpec],
        [tipX - dir * 6, tipY + 9 + spreadY * 0.7, cx + dir * 3, cy + 7, pLight],
        [tipX - dir * 9, tipY + 13 + spreadY, cx + dir * 2, cy + 9, pMid]
      ];
      for (const [x1, y1, x0, y0, col] of feathers) {
        linePx(ctx, x0, y0 + 1, x1, y1 + 1, pEdge, 3);
        linePx(ctx, x0, y0, x1, y1, col, 2);
      }
      // Feather tip breaks
      px(ctx, tipX + dir, tipY, pSpec);
      px(ctx, tipX - dir * 2, tipY + 5 + spreadY * 0.4, pSpec);
      px(ctx, tipX - dir * 5, tipY + 9 + spreadY * 0.7, pLight);
    };

    const spreadMap = {
      up: { spreadY: -3, liftY: -4 },
      mid: { spreadY: 0, liftY: 0 },
      down: { spreadY: 4, liftY: 5 },
      burst: { spreadY: 2, liftY: -2 }
    };
    const cfg = spreadMap[wingPose] || spreadMap.mid;
    if (twoSided) {
      drawOneWing(-1, cfg.spreadY, cfg.liftY);
      drawOneWing(1, cfg.spreadY, cfg.liftY);
    } else {
      drawOneWing(-1, cfg.spreadY, cfg.liftY);
    }
  }

  function buildJohnathanFrame(armor, poseName) {
    const { c, ctx } = makeCanvas(64, 72);
    const ox = 31;
    const isRun = poseName.startsWith('run');
    const runIdx4 = isRun ? (parseInt(poseName.slice(3), 10) || 0) % 4 : 0;
    const runIdx3 = isRun ? [0, 1, 2, 1][runIdx4] : 0;
    const isCrouch = poseName === 'crouch' || poseName === 'crouch_throw';
    const isAscend = poseName.startsWith('ascend');
    const isJump = poseName === 'jump' || poseName === 'jump_rise' || poseName === 'jump_fall' || poseName === 'doublejump';
    const isHurt = poseName === 'hurt';
    const runBob = [0, 2, 0][runIdx3];
    const lean = isRun ? 2 : isHurt ? -2 : 0;
    const tx = ox + lean;
    const oy = isRun ? 13 + runBob : isJump ? 10 : isCrouch ? 25 : 13;

    // 16-bit Pixel Angel Wings behind Johnathan (Smooth Heavenly Ascent)
    if (isAscend) {
      const wingState = poseName === 'ascend0' ? 'up' : poseName === 'ascend2' ? 'down' : 'mid';
      draw16BitPixelWings(ctx, tx, oy + 19, wingState, 'white', true);
    }

    // Golden Archangel Halo (or Heavenly Ascent Halo)
    if (armor === 'golden' || isAscend) {
      for (let a = 0; a < 20; a++) {
        const ang = (a * Math.PI * 2) / 20;
        px(ctx, tx + Math.cos(ang) * 10, oy + 2 + Math.sin(ang) * 10, a % 2 === 0 ? '#fef08a' : '#f59e0b');
      }
    }

    // Draped 16-bit Clerical Shoulder-Cape / Mantle with Shadow Folds (76e7b77 style)
    if (armor !== 'drawers') {
      const capeDark = armor === 'golden' ? '#78350f' : '#060911';
      const capeMid = armor === 'golden' ? '#b45309' : '#111c33';
      const capeLight = armor === 'golden' ? '#f59e0b' : '#263b61';
      const flare = isRun ? [4, 3, 4][runIdx3] : isJump ? 4 : poseName === 'idle2' ? 2 : poseName === 'throw1' ? 4 : 1;
      const wavePhase = isRun ? runIdx4 * 1.4 : poseName === 'idle2' ? 1.8 : isAscend ? (poseName === 'ascend0' ? 0.5 : 1.6) : 0.2;
      for (let cy = 0; cy < 20; cy++) {
        const wave = Math.round(Math.sin(cy * 0.34 + wavePhase) * (1.2 + flare * 0.14));
        const w = 4 + Math.round((cy / 20) * (3 + flare)) + wave;
        const col = cy % 5 === 0 ? capeLight : cy % 2 === 0 ? capeMid : capeDark;
        rect(ctx, tx - 5 - Math.max(3, w), oy + 16 + cy, Math.max(3, w), 1, col);
        px(ctx, tx - 5 - Math.max(3, w), oy + 16 + cy, capeLight);
      }
    }

    const lLegT = [-5, 0, 5];
    const rLegT = [5, 0, -5];
    const lLeg = isRun ? lLegT[runIdx3] : isJump ? 4 : 0;
    const rLeg = isRun ? rLegT[runIdx3] : isJump ? -4 : 0;

    if (isCrouch) {
      if (armor === 'drawers') {
        rect(ctx, ox - 6, oy + 26, 13, 8, '#f8fafc');
        rect(ctx, ox - 6, oy + 26, 3, 8, '#cbd5e1');
        rect(ctx, ox - 1, oy + 28, 5, 2, '#ef4444');
        rect(ctx, ox + 1, oy + 26, 2, 6, '#ef4444');
        rect(ctx, ox + 2, oy + 31, 6, 9, '#fed7aa');
        rect(ctx, ox - 10, oy + 36, 10, 4, '#fdba74');
        rect(ctx, ox + 2, oy + 40, 8, 5, '#78350f');
        rect(ctx, ox + 3, oy + 40, 5, 2, '#b45309');
        rect(ctx, ox - 12, oy + 40, 7, 5, '#451a03');
      } else {
        const robe = armor === 'golden' ? '#b45309' : '#0f172a';
        const robeHi = armor === 'golden' ? '#f59e0b' : '#1e293b';
        rect(ctx, ox + 1, oy + 30, 7, 10, robe);
        rect(ctx, ox + 2, oy + 30, 3, 9, robeHi);
        rect(ctx, ox - 10, oy + 35, 11, 5, robe);
        rect(ctx, ox + 1, oy + 40, 9, 5, '#1e293b');
        rect(ctx, ox + 2, oy + 40, 6, 2, '#334155');
        rect(ctx, ox - 12, oy + 40, 8, 5, '#090d16');
        px(ctx, ox + 5, oy + 41, '#cbd5e1');
      }
    } else if (armor === 'drawers') {
      rect(ctx, tx - 6, oy + 33, 12, 10, '#f8fafc');
      rect(ctx, tx - 6, oy + 33, 3, 10, '#cbd5e1');
      rect(ctx, tx - 1, oy + 36, 5, 2, '#ef4444');
      rect(ctx, tx + 1, oy + 34, 2, 6, '#ef4444');
      linePx(ctx, tx - 4, oy + 41, tx - 5 + rLeg, oy + 47, '#fdba74', 4);
      linePx(ctx, tx - 5 + rLeg, oy + 47, tx - 4 + rLeg, oy + 53, '#fed7aa', 4);
      rect(ctx, tx - 5 + rLeg, oy + 53, 7, 4, '#451a03');
      linePx(ctx, tx + 2, oy + 41, tx + 2 + lLeg, oy + 47, '#fed7aa', 4);
      linePx(ctx, tx + 2 + lLeg, oy + 47, tx + 1 + lLeg, oy + 53, '#ffedd5', 4);
      rect(ctx, tx + 1 + lLeg, oy + 53, 8, 4, '#78350f');
      rect(ctx, tx + 2 + lLeg, oy + 53, 5, 2, '#b45309');
    } else {
      const robe = armor === 'golden' ? '#b45309' : '#0f172a';
      const robeShade = armor === 'golden' ? '#78350f' : '#070b14';
      const robeHi = armor === 'golden' ? '#d97706' : '#1e293b';
      // Back leg & boot
      linePx(ctx, tx - 3, oy + 37, tx - 5 + rLeg, oy + 46, robeShade, 4);
      linePx(ctx, tx - 5 + rLeg, oy + 46, tx - 4 + rLeg, oy + 52, robe, 4);
      rect(ctx, tx - 6 + rLeg, oy + 52, 7, 5, '#090d16');
      rect(ctx, tx - 5 + rLeg, oy + 52, 4, 2, '#1e293b');
      // Front leg & cuffed buckled boot
      linePx(ctx, tx + 2, oy + 37, tx + 2 + lLeg, oy + 46, robe, 5);
      linePx(ctx, tx + 2 + lLeg, oy + 46, tx + 1 + lLeg, oy + 52, robeHi, 4);
      rect(ctx, tx + 1 + lLeg, oy + 52, 8, 5, '#1e293b');
      rect(ctx, tx + 2 + lLeg, oy + 52, 6, 2, '#334155');
      px(ctx, tx + 4 + lLeg, oy + 53, '#e2e8f0');
    }

    // Sculpted 16-Bit Cassock / Vestment Plate (76e7b77 silhouette)
    if (armor === 'golden') {
      rect(ctx, tx - 7, oy + 16, 15, 24, '#d97706');
      rect(ctx, tx - 5, oy + 17, 11, 22, '#fef08a');
      rect(ctx, tx - 7, oy + 16, 4, 24, '#92400e');
      rect(ctx, tx - 2, oy + 17, 5, 22, '#b45309');
      rect(ctx, tx - 1, oy + 18, 3, 20, '#fbbf24');
      rect(ctx, tx, oy + 20, 2, 9, '#ffffff');
      rect(ctx, tx - 3, oy + 23, 8, 2, '#ffffff');
      ellipsePx(ctx, tx - 5, oy + 16, 5, 3, '#fbbf24');
      ellipsePx(ctx, tx + 5, oy + 16, 5, 3, '#fde047');
      rect(ctx, tx - 7, oy + 14, 15, 2, '#fef9c3');
      rect(ctx, tx - 7, oy + 33, 15, 3, '#78350f');
      rect(ctx, tx, oy + 33, 3, 3, '#fef08a');
    } else if (armor === 'iron') {
      rect(ctx, tx - 7, oy + 16, 15, 23, '#0b1120');
      rect(ctx, tx - 5, oy + 17, 12, 21, '#141e33');
      rect(ctx, tx - 2, oy + 18, 6, 19, '#1e2d4a');
      // Draped vertical cassock fold shadows
      rect(ctx, tx - 6, oy + 20, 2, 18, '#060911');
      rect(ctx, tx + 5, oy + 22, 2, 16, '#0b1120');
      // Sculpted shoulder mantle
      ellipsePx(ctx, tx - 4, oy + 16, 5, 3, '#141e33');
      ellipsePx(ctx, tx + 5, oy + 16, 5, 3, '#1e2d4a');
      rect(ctx, tx - 7, oy + 15, 15, 1, '#334155');
      // Belt & beveled silver buckle
      rect(ctx, tx - 7, oy + 33, 15, 3, '#060911');
      rect(ctx, tx, oy + 33, 3, 3, '#cbd5e1');
      px(ctx, tx + 1, oy + 33, '#ffffff');
      // Beveled White/Silver Pectoral Cross on Chest
      rect(ctx, tx + 1, oy + 19, 3, 11, '#94a3b8');
      rect(ctx, tx + 2, oy + 19, 2, 11, '#ffffff');
      rect(ctx, tx - 1, oy + 22, 8, 2, '#ffffff');
    } else {
      rect(ctx, tx - 6, oy + 17, 13, 16, '#fed7aa');
      rect(ctx, tx - 6, oy + 17, 3, 16, '#fdba74');
      rect(ctx, tx - 1, oy + 20, 6, 4, '#ffedd5');
      linePx(ctx, tx - 2, oy + 17, tx + 2, oy + 25, '#94a3b8', 1);
      rect(ctx, tx + 2, oy + 25, 2, 4, '#fbbf24');
    }

    // Crisp White Clerical Collar with Shadow Rim
    rect(ctx, tx - 4, oy + 14, 10, 3, '#ffffff');
    rect(ctx, tx - 4, oy + 16, 10, 1, '#94a3b8');

    // Sculpted 16-Bit Priest Head (76e7b77 proportions)
    ellipsePx(ctx, tx + 1, oy + 9, 5, 5, '#fed7aa');
    rect(ctx, tx - 4, oy + 4, 10, 7, '#fed7aa');
    rect(ctx, tx - 4, oy + 9, 4, 5, '#fdba74');
    px(ctx, tx + 6, oy + 9, '#ffedd5');
    px(ctx, tx + 4, oy + 12, '#ea9e68');

    // Multi-tone 16-bit Golden-Blond Hair
    ellipsePx(ctx, tx + 1, oy + 2, 6, 3, '#eab308');
    rect(ctx, tx - 4, oy + 0, 9, 2, '#fde047');
    px(ctx, tx + 2, oy + 0, '#fef9c3');
    rect(ctx, tx + 3, oy + 2, 4, 3, '#facc15');
    rect(ctx, tx - 6, oy + 2, 4, 9, '#a16207');
    rect(ctx, tx - 5, oy + 3, 2, 7, '#ca8a04');
    px(ctx, tx - 2, oy + 5, '#eab308');
    px(ctx, tx - 1, oy + 4, '#fde047');
    // Expressive Brow & Eye
    rect(ctx, tx + 1, oy + 5, 4, 1, '#92400e');
    if (poseName === 'idle_blink' || isHurt) {
      rect(ctx, tx + 2, oy + 8, 3, 1, '#92400e');
    } else {
      rect(ctx, tx + 2, oy + 7, 3, 2, '#ffffff');
      px(ctx, tx + 4, oy + 7, '#1d4ed8');
    }

    // Throwing Animations & Expressive Hand / Arm Motions
    const armClr = armor === 'golden' ? '#fbbf24' : armor === 'iron' ? '#141e33' : '#fed7aa';
    const armHi = armor === 'golden' ? '#fef08a' : armor === 'iron' ? '#263859' : '#ffedd5';
    const armShade = armor === 'golden' ? '#b45309' : armor === 'iron' ? '#070b14' : '#fdba74';
    const cuffCol = armor === 'golden' ? '#fde047' : armor === 'iron' ? '#475569' : '#fed7aa';

    if (isAscend) {
      // Calm folded hand motion for heavenly ascent
      rect(ctx, tx + 1, oy + 19, 8, 4, armClr);
      rect(ctx, tx + 1, oy + 19, 7, 1, armHi);
      rect(ctx, tx + 7, oy + 19, 4, 4, '#fed7aa');
    } else if (poseName === 'punch0') {
      // Coiled backswing fist windup
      rect(ctx, tx - 10, oy + 17, 10, 4, armClr);
      rect(ctx, tx - 10, oy + 17, 9, 1, armHi);
      rect(ctx, tx - 13, oy + 16, 4, 5, '#fed7aa');
    } else if (poseName === 'punch1' || poseName === 'punch') {
      // Full extended fist punch with spark highlight
      rect(ctx, tx + 3, oy + 17, 16, 4, armClr);
      rect(ctx, tx + 3, oy + 17, 15, 1, armHi);
      rect(ctx, tx + 3, oy + 20, 16, 1, armShade);
      rect(ctx, tx + 17, oy + 16, 5, 5, '#fed7aa');
      rect(ctx, tx + 20, oy + 17, 2, 3, '#fdba74');
      px(ctx, tx + 22, oy + 18, '#fef08a');
    } else if (poseName === 'throw0') {
      // Coiled throwing arm drawn back over shoulder
      linePx(ctx, tx - 1, oy + 19, tx - 8, oy + 12, armClr, 4);
      rect(ctx, tx - 11, oy + 10, 4, 4, '#fed7aa');
    } else if (poseName === 'throw1' || poseName === 'crouch_throw' || poseName === 'throw') {
      // Crisp forward throw snap release
      rect(ctx, tx + 3, oy + 18, 13, 4, armClr);
      rect(ctx, tx + 3, oy + 18, 12, 1, armHi);
      rect(ctx, tx + 3, oy + 21, 13, 1, armShade);
      rect(ctx, tx + 12, oy + 18, 2, 4, cuffCol);
      rect(ctx, tx + 14, oy + 18, 4, 4, '#fed7aa');
    } else if (poseName === 'throw2') {
      // Follow-through arm & hand easing down
      linePx(ctx, tx + 3, oy + 19, tx + 12, oy + 25, armClr, 4);
      rect(ctx, tx + 11, oy + 24, 4, 4, '#fed7aa');
    } else if (isHurt) {
      // Defensive hand recoil
      linePx(ctx, tx + 1, oy + 18, tx + 8, oy + 14, armClr, 4);
      rect(ctx, tx + 8, oy + 11, 4, 4, '#fed7aa');
    } else {
      // Dynamic swinging forearm & hand across run/idle/jump
      const armSw = isRun ? [-4, -1, 3, 1][runIdx4] : poseName === 'idle2' ? 1 : isJump ? 2 : 0;
      const elbY = oy + 20 + (isRun ? Math.abs(Math.round(armSw * 0.25)) : 0);
      linePx(ctx, tx - 2, oy + 18, tx - 2 + armSw, elbY, armClr, 4);
      rect(ctx, tx - 4 + armSw, elbY, 5, 6, armClr);
      rect(ctx, tx - 3 + armSw, elbY, 2, 5, armHi);
      rect(ctx, tx - 4 + armSw, elbY + 5, 5, 2, armShade);
      rect(ctx, tx - 3 + armSw, elbY + 7, 4, 3, '#fed7aa');
    }

    return addOutline(c);
  }

  // ==========================================================================
  // 5B. 16-BIT SISTER AGNES (48x68 native px, 3 Habit/Vestment Tiers)
  // ==========================================================================
  function buildAgnesFrame(armor, rawPose) {
    const poseMap = {
      idle1: 'idle',
      idle3: 'idle2',
      run3: 'run0',
      run4: 'run1',
      run5: 'run2',
      jump_rise: 'jump',
      jump_fall: 'jump',
      crouch_throw: 'crouch',
      throw0: 'throw',
      throw1: 'throw',
      throw2: 'throw',
      punch0: 'punch',
      punch1: 'punch',
      hurt: 'jump'
    };
    const isDouble = rawPose === 'doublejump';
    const isAscend = rawPose.startsWith('ascend');
    const poseName = poseMap[rawPose] || (isDouble ? 'jump' : isAscend ? 'idle' : rawPose);
    const { c, ctx } = makeCanvas(64, 72);
    const ox = 31;
    const isRun = poseName.startsWith('run');
    const runIdx = isRun ? (parseInt(poseName.slice(3), 10) || 0) % 3 : 0;
    const runBob = [0, 2, 0][runIdx];
    const lean = isRun ? 2 : 0;
    const tx = ox + lean;
    const oy = isRun ? 13 + runBob : poseName === 'jump' ? 10 : poseName === 'crouch' ? 25 : 13;

    if (isAscend) {
      const wingState = rawPose === 'ascend0' ? 'up' : rawPose === 'ascend2' ? 'down' : 'mid';
      draw16BitPixelWings(ctx, tx, oy + 19, wingState, 'white', true);
    }

    if (armor === 'golden' || isAscend) {
      for (let a = 0; a < 18; a++) {
        const ang = (a * Math.PI * 2) / 18;
        px(ctx, tx + Math.cos(ang) * 9, oy - 3 + Math.sin(ang) * 3, a % 2 === 0 ? '#fef08a' : '#f59e0b');
      }
    }

    if (armor !== 'drawers') {
      const veilDark = armor === 'golden' ? '#78350f' : '#1e2430';
      const veilMid = armor === 'golden' ? '#b45309' : '#353c4a';
      const veilHi = armor === 'golden' ? '#fbbf24' : '#5e687d';
      const flare = isRun ? [4, 3, 4][runIdx] : poseName === 'jump' ? 4 : poseName === 'idle2' ? 2 : 1;
      const wavePhase = isRun ? runIdx * 1.6 : poseName === 'idle2' ? 1.8 : 0.2;
      for (let cy = 0; cy < 24; cy++) {
        const wave = Math.round(Math.sin(cy * 0.32 + wavePhase) * (1.2 + flare * 0.14));
        const w = 4 + Math.round((cy / 24) * (4 + flare)) + wave;
        const col = cy % 6 === 0 ? veilHi : cy % 2 === 0 ? veilMid : veilDark;
        rect(ctx, tx - 5 - Math.max(3, w), oy + 4 + cy, Math.max(3, w), 1, col);
        px(ctx, tx - 5 - Math.max(3, w), oy + 4 + cy, veilHi);
      }
    }

    const lLegT = [-5, 0, 5];
    const rLegT = [5, 0, -5];
    const lLeg = isRun ? lLegT[runIdx] : poseName === 'jump' ? 4 : 0;
    const rLeg = isRun ? rLegT[runIdx] : poseName === 'jump' ? -4 : 0;

    if (poseName === 'crouch') {
      if (armor === 'drawers') {
        rect(ctx, ox - 6, oy + 25, 13, 9, '#f8fafc');
        rect(ctx, ox - 6, oy + 25, 3, 9, '#cbd5e1');
        rect(ctx, ox - 1, oy + 28, 5, 2, '#ef4444');
        rect(ctx, ox + 1, oy + 26, 2, 6, '#ef4444');
        rect(ctx, ox + 2, oy + 31, 6, 9, '#fed7aa');
        rect(ctx, ox - 10, oy + 36, 10, 4, '#fdba74');
        rect(ctx, ox + 2, oy + 40, 8, 5, '#78350f');
        rect(ctx, ox - 12, oy + 40, 7, 5, '#451a03');
      } else {
        const robe = armor === 'golden' ? '#b45309' : '#353c4a';
        const robeFold = armor === 'golden' ? '#f59e0b' : '#50596c';
        rect(ctx, ox - 8, oy + 25, 16, 12, robe);
        rect(ctx, ox + 1, oy + 30, 7, 10, robeFold);
        rect(ctx, ox - 10, oy + 35, 11, 5, robe);
        rect(ctx, ox + 1, oy + 40, 9, 5, '#2b3038');
        rect(ctx, ox - 12, oy + 40, 8, 5, '#1d2026');
      }
    } else if (armor === 'drawers') {
      rect(ctx, tx - 6, oy + 16, 13, 27, '#f8fafc');
      rect(ctx, tx - 6, oy + 16, 3, 27, '#cbd5e1');
      rect(ctx, tx - 1, oy + 35, 5, 2, '#ef4444');
      rect(ctx, tx + 1, oy + 33, 2, 6, '#ef4444');
      linePx(ctx, tx - 4, oy + 42, tx - 5 + rLeg, oy + 48, '#fdba74', 4);
      linePx(ctx, tx - 5 + rLeg, oy + 48, tx - 4 + rLeg, oy + 53, '#fed7aa', 4);
      rect(ctx, tx - 5 + rLeg, oy + 53, 7, 4, '#451a03');
      linePx(ctx, tx + 2, oy + 42, tx + 2 + lLeg, oy + 48, '#fed7aa', 4);
      linePx(ctx, tx + 2 + lLeg, oy + 48, tx + 1 + lLeg, oy + 53, '#ffedd5', 4);
      rect(ctx, tx + 1 + lLeg, oy + 53, 8, 4, '#78350f');
    } else {
      const robe = armor === 'golden' ? '#b45309' : '#353c4a';
      const robeShade = armor === 'golden' ? '#78350f' : '#1e2430';
      linePx(ctx, tx - 3, oy + 38, tx - 5 + rLeg, oy + 46, robeShade, 4);
      linePx(ctx, tx - 5 + rLeg, oy + 46, tx - 4 + rLeg, oy + 52, robe, 4);
      rect(ctx, tx - 6 + rLeg, oy + 52, 7, 5, '#1d2026');
      linePx(ctx, tx + 2, oy + 38, tx + 2 + lLeg, oy + 46, robe, 5);
      linePx(ctx, tx + 2 + lLeg, oy + 46, tx + 1 + lLeg, oy + 52, robe, 4);
      rect(ctx, tx + 1 + lLeg, oy + 52, 8, 5, '#2b3038');
      px(ctx, tx + 4 + lLeg, oy + 53, '#cbd5e1');
    }

    // Habit Bodice / Scapular with Draped Pleats
    if (armor === 'golden') {
      rect(ctx, tx - 7, oy + 16, 15, 28, '#d97706');
      rect(ctx, tx - 5, oy + 17, 11, 26, '#fef08a');
      rect(ctx, tx - 7, oy + 16, 4, 28, '#92400e');
      rect(ctx, tx - 2, oy + 17, 5, 25, '#b45309');
      rect(ctx, tx - 1, oy + 18, 3, 23, '#fbbf24');
      rect(ctx, tx, oy + 20, 2, 9, '#ffffff');
      rect(ctx, tx - 3, oy + 23, 8, 2, '#ffffff');
      rect(ctx, tx - 7, oy + 33, 15, 3, '#78350f');
      rect(ctx, tx, oy + 33, 3, 3, '#fef08a');
    } else if (armor === 'iron') {
      rect(ctx, tx - 7, oy + 16, 15, 28, '#1e2430');
      rect(ctx, tx - 5, oy + 17, 12, 26, '#353c4a');
      rect(ctx, tx - 2, oy + 18, 7, 24, '#4c5569');
      rect(ctx, tx - 6, oy + 20, 2, 20, '#171b24');
      ellipsePx(ctx, tx - 4, oy + 16, 5, 3, '#353c4a');
      ellipsePx(ctx, tx + 5, oy + 16, 5, 3, '#4c5569');
      rect(ctx, tx - 7, oy + 15, 15, 1, '#68738a');
      rect(ctx, tx - 7, oy + 33, 15, 3, '#171b24');
      rect(ctx, tx, oy + 33, 3, 3, '#e2e8f0');
      rect(ctx, tx + 1, oy + 19, 3, 11, '#94a3b8');
      rect(ctx, tx + 2, oy + 19, 2, 11, '#ffffff');
      rect(ctx, tx - 1, oy + 22, 8, 2, '#ffffff');
    } else {
      rect(ctx, tx - 6, oy + 16, 13, 3, '#cbd5e1');
      linePx(ctx, tx - 2, oy + 17, tx + 2, oy + 25, '#94a3b8', 1);
      rect(ctx, tx + 2, oy + 25, 2, 4, '#fbbf24');
    }

    if (armor === 'drawers') {
      const hairDrift = isRun ? 2 : poseName === 'jump' ? 3 : 0;
      const hairPhase = isRun ? runIdx * 1.1 + 0.4 : poseName === 'idle2' ? 0.9 : 0;
      for (let hy = 0; hy < 12; hy++) {
        const wave = Math.round(Math.sin(hy * 0.55 + hairPhase) * (isRun ? 1.0 : 0.5));
        const hw = 5 + Math.round(hy * 0.18) + (hy > 3 ? hairDrift : 0);
        const hx = tx - 5 - hw + wave;
        const hcol = hy % 4 === 0 ? '#92400e' : hy % 2 === 0 ? '#78350f' : '#5c270b';
        rect(ctx, hx, oy + 9 + hy, Math.max(4, hw), 1, hcol);
      }
      rect(ctx, tx - 10 - hairDrift, oy + 21, 5, 2, '#451a03');

      ellipsePx(ctx, tx + 1, oy + 9, 5, 5, '#fed7aa');
      rect(ctx, tx - 4, oy + 4, 10, 7, '#fed7aa');
      rect(ctx, tx - 4, oy + 10, 4, 4, '#fdba74');
      px(ctx, tx + 6, oy + 9, '#ffedd5');
      rect(ctx, tx - 5, oy + 0, 12, 4, '#78350f');
      rect(ctx, tx - 4, oy + 0, 9, 2, '#b45309');
      rect(ctx, tx + 2, oy + 2, 4, 2, '#78350f');
      rect(ctx, tx - 11, oy + 2, 6, 7, '#451a03');
      rect(ctx, tx - 10, oy + 3, 5, 5, '#78350f');
      rect(ctx, tx - 9, oy + 3, 3, 2, '#b45309');
      rect(ctx, tx - 6, oy + 3, 1, 5, '#cbd5e1');
      rect(ctx, tx - 5, oy + 3, 3, 11, '#78350f');
    } else {
      const capCol = armor === 'golden' ? '#b45309' : '#1e2430';
      const capRim = armor === 'golden' ? '#fde047' : '#f8fafc';
      ellipsePx(ctx, tx + 1, oy + 9, 6, 7, '#f8fafc');
      rect(ctx, tx - 5, oy + 13, 11, 4, '#cbd5e1');
      rect(ctx, tx - 7, oy + 0, 14, 4, capCol);
      rect(ctx, tx - 5, oy + 3, 11, 1, capRim);
      ellipsePx(ctx, tx + 2, oy + 9, 4, 4, '#fed7aa');
      rect(ctx, tx - 1, oy + 5, 7, 7, '#fed7aa');
      px(ctx, tx + 6, oy + 9, '#ffedd5');
    }

    rect(ctx, tx + 1, oy + 5, 4, 1, '#57361a');
    if (poseName === 'idle_blink') {
      rect(ctx, tx + 2, oy + 8, 3, 1, '#57361a');
    } else {
      rect(ctx, tx + 2, oy + 7, 3, 2, '#ffffff');
      px(ctx, tx + 4, oy + 7, '#1d4ed8');
    }

    const armClr = armor === 'golden' ? '#fbbf24' : armor === 'iron' ? '#353c4a' : '#f8fafc';
    const armHi = armor === 'golden' ? '#fef08a' : armor === 'iron' ? '#5e687d' : '#ffffff';
    const armShade = armor === 'golden' ? '#b45309' : armor === 'iron' ? '#1e2430' : '#cbd5e1';
    if (poseName === 'punch') {
      rect(ctx, tx + 3, oy + 17, 16, 4, armClr);
      rect(ctx, tx + 3, oy + 17, 15, 1, armHi);
      rect(ctx, tx + 3, oy + 20, 16, 1, armShade);
      rect(ctx, tx + 17, oy + 16, 5, 5, '#fed7aa');
    } else if (poseName === 'throw') {
      rect(ctx, tx + 3, oy + 18, 13, 4, armClr);
      rect(ctx, tx + 3, oy + 18, 12, 1, armHi);
      rect(ctx, tx + 3, oy + 21, 13, 1, armShade);
      rect(ctx, tx + 14, oy + 18, 4, 4, '#fed7aa');
    } else {
      const armSw = isRun ? [-3, 1, 3, -1][runIdx] : 0;
      rect(ctx, tx - 5 + armSw, oy + 20, 6, 8, armClr);
      rect(ctx, tx - 4 + armSw, oy + 20, 3, 6, armHi);
      rect(ctx, tx - 5 + armSw, oy + 26, 6, 2, armShade);
      rect(ctx, tx - 4 + armSw, oy + 28, 4, 3, '#fed7aa');
    }

    return addOutline(c);
  }

  // ==========================================================================
  // 6. 16-BIT RELIC WEAPON & PROJECTILE ICONS (24x24 native px)
  // ==========================================================================
  function buildWeaponIcon(type) {
    const { c, ctx } = makeCanvas(24, 24);
    if (type === 'crucifix') {
      rect(ctx, 10, 3, 4, 18, '#0369a1');
      rect(ctx, 10, 3, 3, 17, '#0ea5e9');
      rect(ctx, 11, 4, 2, 15, '#67e8f9');
      rect(ctx, 5, 7, 14, 4, '#0369a1');
      rect(ctx, 5, 7, 13, 3, '#38bdf8');
      rect(ctx, 6, 8, 11, 1, '#bae6fd');
      rect(ctx, 11, 8, 2, 2, '#ffffff');
    } else if (type === 'goldcross') {
      rect(ctx, 10, 3, 4, 18, '#475569');
      rect(ctx, 10, 3, 3, 17, '#94a3b8');
      rect(ctx, 11, 4, 2, 15, '#e2e8f0');
      rect(ctx, 5, 7, 14, 4, '#475569');
      rect(ctx, 5, 7, 13, 3, '#cbd5e1');
      rect(ctx, 6, 8, 11, 1, '#f8fafc');
      rect(ctx, 11, 8, 2, 2, '#ffffff');
    } else if (type === 'holywater') {
      rect(ctx, 9, 3, 6, 3, '#b45309');
      rect(ctx, 10, 3, 4, 2, '#f59e0b');
      rect(ctx, 9, 6, 6, 3, '#7dd3fc');
      rect(ctx, 10, 6, 4, 2, '#e0f2fe');
      ellipsePx(ctx, 12, 15, 6, 6, '#0369a1');
      ellipsePx(ctx, 12, 14, 5, 5, '#0284c7');
      ellipsePx(ctx, 11, 14, 4, 4, '#38bdf8');
      rect(ctx, 9, 11, 2, 4, '#e0f2fe');
      px(ctx, 9, 11, '#ffffff');
    } else if (type === 'sword') {
      linePx(ctx, 5, 19, 19, 5, '#94a3b8', 3);
      linePx(ctx, 6, 18, 19, 5, '#e2e8f0', 2);
      linePx(ctx, 7, 17, 19, 5, '#ffffff', 1);
      linePx(ctx, 5, 13, 11, 19, '#b45309', 3);
      linePx(ctx, 5, 13, 11, 19, '#fbbf24', 2);
      linePx(ctx, 3, 21, 7, 17, '#7f1d1d', 2);
      px(ctx, 3, 21, '#fde047');
    } else if (type === 'daggers') {
      linePx(ctx, 5, 18, 19, 4, '#94a3b8', 2);
      linePx(ctx, 6, 18, 19, 5, '#f8fafc', 1);
      rect(ctx, 4, 15, 5, 5, '#be185d');
      rect(ctx, 5, 16, 3, 3, '#f472b6');
      px(ctx, 4, 19, '#fde047');
    } else if (type === 'fist') {
      rect(ctx, 7, 10, 10, 8, '#fdba74');
      rect(ctx, 8, 11, 8, 5, '#fed7aa');
      rect(ctx, 7, 9, 10, 3, '#f59e0b');
      rect(ctx, 8, 9, 8, 2, '#fef08a');
      rect(ctx, 9, 18, 6, 3, '#78350f');
    } else if (type === 'enemy_bone') {
      rect(ctx, 6, 11, 12, 3, '#a8a29e');
      rect(ctx, 7, 11, 10, 1, '#fefce8');
      ellipsePx(ctx, 5, 10, 2, 2, '#f5f5f4');
      ellipsePx(ctx, 5, 14, 2, 2, '#a8a29e');
      ellipsePx(ctx, 19, 10, 2, 2, '#f5f5f4');
      ellipsePx(ctx, 19, 14, 2, 2, '#a8a29e');
    }
    return addOutline(c);
  }

  // --------------------------------------------------------------------------
  // ADDITIONAL STAGE II-VI PIXEL ART ENEMY & BOSS BUILDERS
  // --------------------------------------------------------------------------
  function buildHoundFrame(frameIdx) {
    const { c, ctx: g } = makeCanvas(48, 36);
    const stride = frameIdx % 2 === 0 ? 3 : -3;
    // Hunched rabid hound torso
    rect(g, 12, 14, 22, 10, '#451a03');
    rect(g, 14, 15, 18, 7, '#7c2d12');
    rect(g, 16, 16, 12, 3, '#c2410c');
    // Exposed ribs
    rect(g, 18, 18, 2, 4, '#fed7aa');
    rect(g, 22, 18, 2, 4, '#fed7aa');
    rect(g, 26, 18, 2, 4, '#fed7aa');
    // Snarling head
    rect(g, 30, 10, 12, 10, '#7c2d12');
    rect(g, 33, 8, 4, 4, '#451a03'); // ear
    rect(g, 38, 14, 6, 4, '#9a3412'); // snout
    rect(g, 39, 17, 4, 2, '#f8fafc'); // fangs
    rect(g, 36, 12, 3, 2, '#fde047'); // glowing eye
    // Legs
    rect(g, 14 + stride, 24, 4, 9, '#451a03');
    rect(g, 29 - stride, 24, 4, 9, '#451a03');
    rect(g, 8, 13 - (frameIdx % 2), 6, 3, '#7c2d12'); // tail
    return addOutline(c);
  }

  function buildWispFrame(frameIdx, pal = {}) {
    const { c, ctx: g } = makeCanvas(40, 44);
    const bob = Math.round(Math.sin(frameIdx * 1.4) * 3);
    const core = pal.core || '#69f0ae';
    const mid = pal.mid || '#10b981';
    const dark = pal.dark || '#064e3b';
    // Spectral cloak / flame
    rect(g, 13, 14 + bob, 14, 18, dark);
    rect(g, 15, 10 + bob, 10, 18, mid);
    rect(g, 17, 13 + bob, 6, 10, core);
    // Glowing skull visage
    rect(g, 15, 12 + bob, 10, 9, '#ecfdf5');
    rect(g, 17, 15 + bob, 2, 3, '#022c22');
    rect(g, 21, 15 + bob, 2, 3, '#022c22');
    // Trailing wisps
    rect(g, 14 + (frameIdx % 2), 32 + bob, 4, 6, mid);
    rect(g, 22 - (frameIdx % 2), 31 + bob, 4, 7, core);
    return addOutline(c);
  }

  function buildGolemFrame(frameIdx) {
    const { c, ctx: g } = makeCanvas(52, 62);
    const stomp = frameIdx % 2 === 0 ? 2 : -2;
    // Massive ossuary bone-golem
    rect(g, 12, 14, 28, 26, '#334155');
    rect(g, 14, 16, 24, 22, '#cbd5e1');
    rect(g, 16, 18, 20, 6, '#f8fafc');
    // Emerald core
    rect(g, 22, 24, 8, 8, '#00e676');
    rect(g, 24, 26, 4, 4, '#ecfdf5');
    // Horned skull head
    rect(g, 19, 4, 14, 12, '#e2e8f0');
    rect(g, 15, 2, 4, 6, '#94a3b8');
    rect(g, 33, 2, 4, 6, '#94a3b8');
    rect(g, 21, 8, 3, 3, '#00e676');
    rect(g, 28, 8, 3, 3, '#00e676');
    // Heavy arms & legs
    rect(g, 6, 18 + stomp, 7, 22, '#94a3b8');
    rect(g, 39, 18 - stomp, 7, 22, '#94a3b8');
    rect(g, 15, 40, 8, 18, '#64748b');
    rect(g, 29, 40, 8, 18, '#64748b');
    return addOutline(c);
  }

  function buildStageBossFrame(levelId, frameIdx, phase = 1) {
    const { c, ctx: g } = makeCanvas(96, 114);
    const bob = [0, -2, -1, 1][frameIdx];
    const stride = [-3, 0, 3, 0][frameIdx];

    if (levelId === 2) {
      // Stage II Boss: The Pustule-Abbot (Swollen Sulfur Plague-Demon, 4 frames)
      const drip = [0, 2, 4, 1][frameIdx];
      const jaw = [0, 1, 2, 1][frameIdx];
      const slash = [0, -6, 6, 2][frameIdx];

      // Frayed Crimson Clerical Cassock & Tattered Liturgical Stole
      for (let sy = 0; sy < 74; sy++) {
        const flare = Math.round(sy * 0.24);
        const w = 38 + flare * 2;
        const x0 = 48 - Math.floor(w / 2);
        const tear = sy > 64 ? ((sy + x0) % 5 === 0 ? 4 : 0) : 0;
        rect(g, x0 + tear, 32 + sy + bob, w - tear * 2, 1, sy % 5 === 0 ? '#2e0411' : sy < 24 ? '#881337' : '#4c0519');
      }
      // Left-facing draped cloth folds & torn gold stole
      rect(g, 33, 33 + bob, 8, 56, '#be123c');
      rect(g, 35, 34 + bob, 3, 44, '#fb7185');
      rect(g, 56, 35 + bob, 7, 52, '#2e0411');
      rect(g, 28, 35 + bob, 5, 42, '#92400e');
      rect(g, 29, 36 + bob, 3, 38, '#d97706');
      px(g, 30, 38 + bob, '#fef08a');

      // Swollen Distended Plague-Belly & Gaping Second Belly-Maw
      ellipsePx(g, 46, 65 + bob, 22, 20, '#713f12');
      ellipsePx(g, 45, 63 + bob, 19, 17, '#a16207');
      ellipsePx(g, 43, 60 + bob, 14, 13, '#ca8a04');
      ellipsePx(g, 46, 67 + bob, 15, 7 + Math.floor(jaw * 0.5), '#060911');
      ellipsePx(g, 46, 68 + bob, 10, 3, '#4c0519'); // gullet
      for (let tx = 34; tx <= 56; tx += 4) {
        rect(g, tx, 60 + bob, 2, 4, '#fef9c3');
        px(g, tx, 60 + bob, '#ffffff');
        rect(g, tx + 1, 70 + bob + jaw, 2, 4, '#fde047');
      }
      rect(g, 41, 73 + bob, 2, 9 + drip, '#eab308'); // bile drip
      px(g, 41, 81 + bob + drip, '#fef9c3');

      // 7 Ruptured Glowing Sulfur Pustules with Specular Glints
      for (const [bx, by, r] of [[29, 44, 5], [63, 46, 5], [27, 68, 4], [64, 70, 4], [34, 83, 4], [58, 84, 4], [46, 44, 4]]) {
        ellipsePx(g, bx, by + bob, r, r, '#881337');
        ellipsePx(g, bx, by + bob, r - 1, r - 1, '#eab308');
        ellipsePx(g, bx - 1, by - 1 + bob, Math.max(1, r - 3), Math.max(1, r - 3), '#fef08a');
        px(g, bx - 1, by - 1 + bob, '#ffffff');
      }

      // Ragged Crimson Mitre-Cowl & Grinning Skull Head (facing LEFT)
      ellipsePx(g, 47, 19 + bob, 15, 13, '#2e0411');
      ellipsePx(g, 48, 17 + bob, 12, 11, '#881337');
      rect(g, 43, 4 + bob, 8, 8, '#4c0519'); // torn mitre peak
      rect(g, 45, 5 + bob, 3, 6, '#d97706');
      drawBossSkull(
        g,
        45,
        22 + bob,
        { dark: '#78350f', mid: '#d97706', light: '#fbbf24', hi: '#fef08a', eye: '#ef4444' },
        jaw,
        true
      );
      rect(g, 41, 14 + bob, 3, 6 + drip, '#fde047'); // oozing forehead boil

      // Iron-Shackled Arms & Twin Venom-Coated Serrated Cleavers
      drawBossChain(g, 26, 44 + bob, 15, 56 + bob + slash, '#1e293b', '#94a3b8');
      linePx(g, 27, 41 + bob, 14, 55 + bob + slash, '#4c0519', 5);
      // Forward (left) cleaver
      rect(g, 5, 36 + bob + slash, 13, 30, '#334155');
      rect(g, 7, 38 + bob + slash, 9, 26, '#cbd5e1');
      rect(g, 5, 39 + bob + slash, 3, 25, '#fde047'); // sulfur-venom edge
      px(g, 5, 42 + bob + slash, '#ffffff');
      rect(g, 8, 53 + bob + slash, 7, 10, '#eab308');
      rect(g, 11, 29 + bob + slash, 4, 8, '#451a03');
      // Rear (right) cleaver
      linePx(g, 66, 43 + bob, 78, 56 + bob - slash, '#2e0411', 5);
      rect(g, 76, 38 + bob - slash, 12, 26, '#334155');
      rect(g, 78, 40 + bob - slash, 8, 22, '#94a3b8');
      rect(g, 85, 41 + bob - slash, 3, 21, '#f59e0b');
      rect(g, 79, 32 + bob - slash, 4, 7, '#451a03');

      // Heavy Mud-Caked Clerical Boots
      rect(g, 33 + stride, 98, 12, 13, '#1c1917');
      rect(g, 31 + stride, 107, 14, 5, '#0f172a');
      rect(g, 52 - stride, 98, 12, 13, '#1c1917');
      rect(g, 51 - stride, 107, 14, 5, '#0f172a');
    } else if (levelId === 3) {
      // Stage III Boss: The Antlered War-Wraith (Highland Skeletal War-Demon, 4 frames)
      const fire = frameIdx % 2;
      const lLeg = [-4, 0, 5, 1][frameIdx];
      const rLeg = [4, 0, -4, -1][frameIdx];
      const swordShift = [0, -3, 2, -1][frameIdx];

      // Billowing Tattered Highland Tartan Cloak (trailing right behind left-facing pose)
      for (let sy = 0; sy < 62; sy++) {
        const flare = Math.round(sy * 0.34);
        const plaid = sy % 6 < 2 ? '#15803d' : sy % 4 === 0 ? '#052e16' : '#14532d';
        rect(g, 48, 32 + sy + bob, 18 + flare, 1, plaid);
        if (sy % 5 === 0) rect(g, 52 + Math.floor(flare * 0.4), 32 + sy + bob, 4, 2, '#1e293b');
      }

      // Articulated Skeletal Legs (Femur, Patella, Tibia & Spiked Steel Sabatons)
      // Back leg
      linePx(g, 52, 74 + bob, 56 + rLeg, 89, '#78716c', 3);
      rect(g, 54 + rLeg, 88, 5, 4, '#d6d3d1');
      linePx(g, 56 + rLeg, 92, 55 + rLeg, 106, '#78716c', 3);
      rect(g, 50 + rLeg, 105, 11, 5, '#334155');
      // Front leg
      linePx(g, 42, 74 + bob, 39 + lLeg, 89, '#d6d3d1', 3);
      rect(g, 37 + lLeg, 88, 5, 4, '#ffffff');
      linePx(g, 39 + lLeg, 92, 40 + lLeg, 106, '#d6d3d1', 3);
      rect(g, 33 + lLeg, 105, 12, 5, '#64748b');
      px(g, 34 + lLeg, 106, '#e2e8f0');

      // Iliac Pelvis & Rotting Tartan Belt
      ellipsePx(g, 47, 73 + bob, 11, 4, '#78716c');
      rect(g, 38, 68 + bob, 19, 5, '#14532d');
      rect(g, 44, 68 + bob, 5, 5, '#fbbf24');

      // Shattered Chainmail & Open Ribcage Blazing With Emerald Hellfire
      rect(g, 32, 34 + bob, 31, 34, '#334155');
      rect(g, 34, 36 + bob, 27, 30, '#475569');
      drawBossRibs(
        g,
        46,
        37 + bob,
        5,
        11,
        { dark: '#78716c', mid: '#d6d3d1', light: '#f5f5f4', hi: '#ffffff', cavity: '#064e3b' },
        { dark: '#059669', bright: fire ? '#69f0ae' : '#34d399' }
      );
      // Animated emerald chest flames
      rect(g, 43, 39 + bob - fire * 2, 2, 6, '#69f0ae');
      rect(g, 49, 41 + bob - (1 - fire) * 2, 2, 5, '#ecfdf5');

      // Fluted Riveted Steel Pauldrons with Brass Studs
      for (const sx of [25, 58]) {
        ellipsePx(g, sx + 5, 36 + bob, 8, 6, '#1e293b');
        rect(g, sx, 31 + bob, 11, 5, '#64748b');
        rect(g, sx + 1, 31 + bob, 8, 2, '#e2e8f0');
        px(g, sx + 2, 36 + bob, '#fbbf24');
      }

      // Colossal Iron-Wrapped Elk Antlers & Trophy Skulls
      linePx(g, 38, 17 + bob, 14, 2 + bob, '#a8a29e', 4);
      linePx(g, 14, 2 + bob, 8, 8 + bob, '#e7e5e4', 2);
      linePx(g, 26, 9 + bob, 22, 0 + bob, '#f5f5f4', 2);
      linePx(g, 56, 17 + bob, 82, 2 + bob, '#a8a29e', 4);
      linePx(g, 82, 2 + bob, 88, 8 + bob, '#e7e5e4', 2);
      linePx(g, 70, 9 + bob, 74, 0 + bob, '#f5f5f4', 2);
      drawBossChain(g, 24, 9 + bob, 29, 15 + bob, '#334155', '#cbd5e1');
      drawBossChain(g, 66, 9 + bob, 71, 15 + bob, '#334155', '#cbd5e1');
      ellipsePx(g, 74, 15 + bob, 4, 4, '#d6d3d1'); // hanging trophy skull
      px(g, 73, 14 + bob, '#00e676');

      // Fierce Left-Facing Skull Cranium With Emerald Eye-Trails
      drawBossSkull(
        g,
        46,
        22 + bob,
        { dark: '#78716c', mid: '#d6d3d1', light: '#f5f5f4', hi: '#ffffff', eye: '#00e676' },
        fire,
        true
      );
      rect(g, 49, 20 + bob, 6 + fire * 2, 2, '#69f0ae'); // trailing soul-fire

      // Skeletal Gauntlets Gripping Massive Two-Handed Scottish Claymore (aimed LEFT)
      linePx(g, 30, 39 + bob, 19, 54 + bob + swordShift, '#cbd5e1', 3);
      linePx(g, 60, 39 + bob, 32, 57 + bob + swordShift, '#94a3b8', 3);
      // Claymore blade angled forward-left
      linePx(g, 24, 58 + bob + swordShift, 4, 14 + bob + swordShift, '#64748b', 5);
      linePx(g, 23, 57 + bob + swordShift, 4, 14 + bob + swordShift, '#e2e8f0', 3);
      linePx(g, 22, 55 + bob + swordShift, 5, 16 + bob + swordShift, '#69f0ae', 1);
      linePx(g, 15, 62 + bob + swordShift, 31, 48 + bob + swordShift, '#fbbf24', 3); // angled crossguard
      linePx(g, 24, 58 + bob + swordShift, 34, 66 + bob + swordShift, '#451a03', 3); // grip
    } else if (levelId === 4) {
      // Stage IV Boss: Kraken-Maw, Bridge Leviathan (Sucker Tentacles & Carapace, 4 frames)
      const wave = [0, 2, 0, -2][frameIdx];
      const snap = [0, 3, 1, -2][frameIdx];
      const spark = frameIdx % 2;

      // 6 Independently Writhing Sucker-Lined Tentacles
      const tentBase = [
        [16, 108, 1],
        [28, 109, -1],
        [41, 110, 1],
        [54, 110, -1],
        [67, 109, 1],
        [80, 107, -1]
      ];
      for (const [tx, ty, sign] of tentBase) {
        const w = wave * sign;
        linePx(g, 48, 70 + bob, tx + w, ty, '#1e1b4b', 7);
        linePx(g, 48, 70 + bob, tx + w - 1, ty - 1, '#4338ca', 4);
        linePx(g, 47, 70 + bob, tx + w - 2, ty - 2, '#818cf8', 1);
        // Pale cyan suction cups along underside
        for (let s = 1; s <= 3; s++) {
          const sx = Math.round(48 + ((tx + w - 48) * s) / 4);
          const sy = Math.round(70 + bob + ((ty - 70 - bob) * s) / 4);
          rect(g, sx, sy, 2, 2, '#38bdf8');
          px(g, sx, sy, '#bae6fd');
        }
      }

      // Multi-Plated Crustacean Carapace & Barnacle Pauldrons
      ellipsePx(g, 48, 52 + bob, 25, 23, '#1e1b4b');
      ellipsePx(g, 47, 50 + bob, 22, 20, '#312e81');
      // Overlapping dorsal chitin plates + glowing cyan fissures
      for (let py = 0; py < 3; py++) {
        const y = 37 + py * 10 + bob;
        ellipsePx(g, 47, y + 3, 18 - py * 2, 5, '#334155');
        rect(g, 33 + py * 2, y, 28 - py * 4, 2, '#94a3b8');
        rect(g, 43, y + 5, 8, 2, '#38bdf8');
      }
      // Jagged spiked barnacle shoulders
      for (const sx of [21, 69]) {
        ellipsePx(g, sx + 3, 39 + bob, 9, 8, '#334155');
        ellipsePx(g, sx + 2, 37 + bob, 6, 5, '#64748b');
        rect(g, sx, 30 + bob, 3, 5, '#cbd5e1');
        rect(g, sx + 5, 31 + bob, 3, 4, '#94a3b8');
      }

      // Central Horned Abyssal Skull & Hooked Mandibles (facing LEFT)
      ellipsePx(g, 45, 30 + bob, 14, 11, '#1e293b');
      drawBossSkull(
        g,
        45,
        29 + bob,
        { dark: '#475569', mid: '#94a3b8', light: '#cbd5e1', hi: '#ffffff', eye: '#38bdf8' },
        spark,
        true
      );
      linePx(g, 36, 20 + bob, 26, 8 + bob, '#38bdf8', 3);
      linePx(g, 54, 20 + bob, 64, 8 + bob, '#38bdf8', 3);
      // Crab mandibles
      linePx(g, 33, 34 + bob, 27, 40 + bob, '#cbd5e1', 2);
      linePx(g, 55, 34 + bob, 61, 40 + bob, '#94a3b8', 2);

      // Left Arm: Massive Snapping Crab-Pincer Facing Johnathan
      linePx(g, 24, 43 + bob, 12, 57 + bob, '#312e81', 6);
      ellipsePx(g, 11, 59 + bob, 9, 7, '#475569');
      rect(g, 2, 53 + bob - snap, 10, 4, '#cbd5e1'); // upper pincer
      px(g, 2, 53 + bob - snap, '#ffffff');
      rect(g, 3, 62 + bob + snap, 9, 4, '#94a3b8'); // lower pincer

      // Right Tentacle-Arm Clutching Snapped Ship-Mast Storm Staff
      linePx(g, 71, 45 + bob, 80, 56 + bob, '#312e81', 5);
      rect(g, 78, 16 + bob, 5, 72, '#78350f');
      rect(g, 79, 18 + bob, 2, 68, '#b45309');
      rect(g, 77, 28 + bob, 7, 3, '#94a3b8'); // iron ship band
      rect(g, 77, 50 + bob, 7, 3, '#94a3b8');
      ellipsePx(g, 80, 13 + bob, 7 + spark, 7 + spark, '#0284c7');
      ellipsePx(g, 80, 13 + bob, 4, 4, '#bae6fd');
      px(g, 79, 12 + bob, '#ffffff');
      if (spark) {
        linePx(g, 74, 8 + bob, 66, 15 + bob, '#7dd3fc', 1);
        linePx(g, 86, 9 + bob, 92, 16 + bob, '#e0f2fe', 1);
      }
    } else if (levelId === 5) {
      // Stage V Boss: Vaelgor, The Spire-Flayer (Aerial Winged Demon, 4 frames)
      const flap = [-8, -2, 6, 1][frameIdx];
      const legKick = [0, 3, 1, -2][frameIdx];

      // Sweeping Articulated Bat-Wings With Finger-Bones & Wingtip Spurs
      for (const side of [-1, 1]) {
        const dir = side;
        const shoulderX = 48 + dir * 14;
        const tipX = 48 + dir * 44;
        const tipY = 12 + flap;
        // Shaded tattered wing membrane
        for (let wy = 0; wy < 36; wy++) {
          const span = Math.round(30 - Math.abs(wy - 14) * 0.55);
          const wx = dir < 0 ? 48 - 14 - span : 48 + 14;
          const col = wy % 6 === 0 ? '#4c0519' : wy < 14 ? '#881337' : '#1e1b2e';
          rect(g, wx, 18 + wy + Math.round(flap * 0.7), span, 1, col);
        }
        // Articulated skeletal wing arm + finger spars
        linePx(g, shoulderX, 32 + bob, tipX, tipY, '#475569', 3);
        linePx(g, shoulderX, 32 + bob, tipX, tipY, '#cbd5e1', 1);
        linePx(g, tipX, tipY, 48 + dir * 38, 42 + flap, '#64748b', 2);
        linePx(g, tipX, tipY, 48 + dir * 28, 48 + flap, '#64748b', 2);
        rect(g, tipX - 2, tipY - 3, 4, 5, '#f8fafc'); // wingtip spur
      }

      // Flayed Crimson Muscle & Cracked Obsidian Spire-Plates
      ellipsePx(g, 48, 50 + bob, 18, 24, '#4c0519');
      ellipsePx(g, 47, 49 + bob, 15, 21, '#9f1239');
      // Sinew muscle striations
      for (let sy = 36; sy < 64; sy += 4) {
        rect(g, 37, sy + bob, 20, 2, sy % 8 === 0 ? '#e11d48' : '#881337');
      }
      // Cracked obsidian pectoral plates + hot magenta furnace heart
      rect(g, 33, 33 + bob, 12, 13, '#1e293b');
      rect(g, 35, 34 + bob, 8, 9, '#475569');
      rect(g, 51, 33 + bob, 12, 13, '#1e293b');
      rect(g, 53, 34 + bob, 8, 9, '#475569');
      ellipsePx(g, 48, 47 + bob, 6 + (frameIdx % 2), 7 + (frameIdx % 2), '#db2777');
      ellipsePx(g, 48, 47 + bob, 3, 4, '#ff4081');
      px(g, 47, 46 + bob, '#ffffff');

      // Double Pairs of Taloned Arms (upper slashing LEFT, lower poised)
      linePx(g, 33, 38 + bob, 14, 30 + bob - Math.round(flap * 0.4), '#881337', 5);
      rect(g, 8, 26 + bob, 7, 3, '#f8fafc');
      rect(g, 7, 30 + bob, 8, 2, '#cbd5e1');
      linePx(g, 33, 52 + bob, 19, 64 + bob, '#4c0519', 4);
      rect(g, 14, 63 + bob, 6, 3, '#e2e8f0');
      linePx(g, 63, 38 + bob, 78, 34 + bob, '#4c0519', 5);
      rect(g, 77, 32 + bob, 6, 3, '#cbd5e1');
      linePx(g, 63, 52 + bob, 75, 64 + bob, '#4c0519', 4);

      // Screaming Horned Demon-Skull (facing LEFT)
      drawBossSkull(
        g,
        46,
        21 + bob,
        { dark: '#475569', mid: '#94a3b8', light: '#cbd5e1', hi: '#ffffff', eye: '#ff4081' },
        frameIdx % 2 === 0 ? 2 : 1,
        true
      );
      linePx(g, 38, 13 + bob, 27, 2 + bob, '#cbd5e1', 3);
      linePx(g, 54, 13 + bob, 65, 2 + bob, '#94a3b8', 3);

      // Digitigrade Obsidian Gargoyle Legs & Curled Talons
      linePx(g, 39, 71 + bob, 34, 88 + legKick, '#334155', 6);
      linePx(g, 34, 88 + legKick, 39, 102 + legKick, '#475569', 5);
      rect(g, 32, 101 + legKick, 10, 5, '#e2e8f0');
      linePx(g, 56, 71 + bob, 61, 88 - legKick, '#1e293b', 6);
      linePx(g, 61, 88 - legKick, 56, 102 - legKick, '#334155', 5);
      rect(g, 52, 101 - legKick, 10, 5, '#cbd5e1');
    } else if (levelId === 6) {
      // Stage VI Boss: Lord-General Abaddon (Fallen Cathedral Hell-Champion, 4 frames)
      const swing = [0, -6, 5, 1][frameIdx];

      // Billowing Tattered Sapphire & Scorched-Gold Cathedral Cloak (trailing right)
      for (let sy = 0; sy < 66; sy++) {
        const flare = Math.round(sy * 0.28);
        const cCol = sy % 4 === 0 ? '#0f172a' : sy < 24 ? '#1e3a8a' : '#172554';
        rect(g, 36, 28 + sy + bob, 24 + flare, 1, cCol);
        if (sy % 7 === 0) rect(g, 48 + Math.floor(flare * 0.6), 28 + sy + bob, 5, 2, '#2563eb');
      }

      // Articulated Blackened-Steel Legs, Knee Poleyns & Spiked Sabatons
      // Back leg
      linePx(g, 53, 73 + bob, 56 - stride, 89, '#1e293b', 6);
      rect(g, 52 - stride, 86, 8, 6, '#475569');
      linePx(g, 56 - stride, 92, 55 - stride, 106, '#1e293b', 6);
      rect(g, 49 - stride, 104, 13, 6, '#334155');
      // Front leg
      linePx(g, 40, 73 + bob, 38 + stride, 89, '#475569', 6);
      rect(g, 34 + stride, 86, 9, 6, '#94a3b8');
      px(g, 36 + stride, 87, '#e2e8f0');
      linePx(g, 38 + stride, 92, 39 + stride, 106, '#475569', 6);
      rect(g, 39 + stride, 94, 3, 9, '#94a3b8');
      rect(g, 31 + stride, 104, 14, 6, '#64748b');
      px(g, 32 + stride, 105, '#e2e8f0');

      // Shattered Cathedral Breastplate With Molten Magma Fissures
      rect(g, 32, 30 + bob, 31, 42, '#1e293b');
      rect(g, 34, 32 + bob, 27, 36, '#475569');
      rect(g, 37, 34 + bob, 16, 22, '#64748b');
      // Tarnished gold cathedral cross cracked open by magma
      rect(g, 45, 33 + bob, 6, 34, '#b45309');
      rect(g, 37, 42 + bob, 22, 5, '#d97706');
      rect(g, 46, 35 + bob, 2, 20, '#fbbf24');
      linePx(g, 37, 37 + bob, 55, 57 + bob, '#ef4444', 2);
      linePx(g, 43, 43 + bob, 51, 52 + bob, '#ff8f00', 1);
      px(g, 47, 47 + bob, '#fef08a');
      // Belt & brass buckle
      rect(g, 32, 65 + bob, 31, 4, '#451a03');
      rect(g, 43, 64 + bob, 7, 6, '#fbbf24');

      // Broken Golden Halo Shards Behind Horned Iron Pauldrons
      linePx(g, 30, 14 + bob, 22, 6 + bob, '#fbbf24', 3);
      px(g, 22, 6 + bob, '#fef08a');
      linePx(g, 66, 14 + bob, 74, 6 + bob, '#fbbf24', 3);
      px(g, 74, 6 + bob, '#fef08a');
      for (const sx of [23, 59]) {
        ellipsePx(g, sx + 6, 32 + bob, 9, 7, '#334155');
        rect(g, sx + 1, 26 + bob, 10, 5, '#94a3b8');
        px(g, sx + 4, 27 + bob, '#e2e8f0');
        linePx(g, sx + 5, 25 + bob, sx + (sx < 40 ? -3 : 13), 16 + bob, '#cbd5e1', 3); // pauldron horn
      }

      // Torn Visored Greathelm Exposing Blazing Grinning Skull (facing LEFT)
      rect(g, 36, 7 + bob, 22, 20, '#334155');
      drawBossSkull(
        g,
        46,
        18 + bob,
        { dark: '#64748b', mid: '#cbd5e1', light: '#f1f5f9', hi: '#ffffff', eye: '#fbbf24' },
        frameIdx % 2,
        true
      );
      rect(g, 37, 7 + bob, 20, 6, '#64748b'); // broken upper brow helm
      rect(g, 49, 13 + bob, 9, 13, '#475569'); // remaining right cheekplate
      rect(g, 44, 2 + bob, 7, 5, '#dc2626'); // scorched crimson crest

      // Forward (left) Arm Holding Chained Hell-Gate Kite Shield
      rect(g, 11, 35 + bob, 19, 30, '#1e293b');
      rect(g, 13, 37 + bob, 15, 26, '#d97706');
      rect(g, 15, 40 + bob, 11, 20, '#7f1d1d');
      rect(g, 19, 43 + bob, 3, 14, '#fbbf24');
      rect(g, 16, 47 + bob, 9, 3, '#ef4444');
      px(g, 20, 48 + bob, '#fef08a');
      drawBossChain(g, 28, 42 + bob, 19, 37 + bob, '#334155', '#cbd5e1');

      // Rear (right) Arm Swinging Colossal Spiked Morningstar on Chain
      linePx(g, 65, 36 + bob, 74, 46 + bob + Math.round(swing * 0.5), '#475569', 5);
      rect(g, 72, 22 + bob + swing, 4, 34, '#78350f');
      drawBossChain(g, 74, 22 + bob + swing, 80, 12 + bob + swing, '#334155', '#cbd5e1');
      ellipsePx(g, 80, 12 + bob + swing, 9, 9, '#475569');
      ellipsePx(g, 79, 11 + bob + swing, 6, 6, '#94a3b8');
      for (const [sx, sy] of [[69, 12], [90, 12], [80, 2], [80, 22]]) {
        rect(g, sx - 1, sy - 1 + bob + swing, 3, 3, '#fbbf24');
      }
    } else {
      // Level 7: Archbishop Malachi Sinclair (Phase 2: 6-Winged Ossuary Seraph)
      if (phase >= 2) {
        const wOff = frameIdx % 2 === 0 ? -6 : 6;
        for (let wy = 0; wy < 3; wy++) {
          const yw = 14 + wy * 22 + wOff;
          rect(g, 2, yw, 28, 18, '#064e3b');
          rect(g, 5, yw + 2, 22, 14, '#047857');
          rect(g, 8, yw + 5, 16, 8, '#34d399');
          rect(g, 11, yw + 7, 10, 4, '#ecfdf5');
          rect(g, 66, yw, 28, 18, '#064e3b');
          rect(g, 69, yw + 2, 22, 14, '#047857');
          rect(g, 72, yw + 5, 16, 8, '#34d399');
          rect(g, 75, yw + 7, 10, 4, '#ecfdf5');
        }
      }
      // Velvet Robes, Gold Liturgical Stole & Bone Pauldrons
      rect(g, 27, 26 + bob, 42, 72, '#4c0519');
      rect(g, 31, 28 + bob, 34, 66, '#881337');
      rect(g, 35, 32 + bob, 26, 58, '#9f1239');
      rect(g, 43, 28 + bob, 10, 62, '#d97706'); // gold stole
      rect(g, 45, 30 + bob, 6, 58, '#fbbf24');
      rect(g, 25, 25 + bob, 12, 10, '#e2e8f0'); // bone pauldrons
      rect(g, 59, 25 + bob, 12, 10, '#e2e8f0');
      // Ornate Mitre Crown with Emerald Gems
      rect(g, 37, 2 + bob, 22, 14, '#fbbf24');
      rect(g, 40, 4 + bob, 16, 10, '#9f1239');
      rect(g, 46, 0 + bob, 4, 14, '#fde047');
      rect(g, 46, 6 + bob, 4, 4, '#00e676');
      // Skeletal Visage & Glowing Necromantic Eyes
      rect(g, 38, 15 + bob, 20, 13, '#cbd5e1');
      rect(g, 40, 16 + bob, 16, 10, '#f1f5f9');
      rect(g, 41, 19 + bob, 5, 4, '#064e3b');
      rect(g, 50, 19 + bob, 5, 4, '#064e3b');
      rect(g, 42, 20 + bob, 3, 2, '#00e676');
      rect(g, 51, 20 + bob, 3, 2, '#00e676');
      // Ossuary Crozier Staff with Glowing Orb
      rect(g, 71, 14 + bob, 4, 84, '#d97706');
      rect(g, 72, 14 + bob, 2, 84, '#fbbf24');
      rect(g, 65, 4 + bob, 16, 14, '#059669');
      rect(g, 68, 7 + bob, 10, 8, '#69f0ae');
      rect(g, 71, 9 + bob, 4, 4, '#ecfdf5');
    }
    return addOutline(c);
  }

  // 5. NEW RELEASE ENEMY SPRITES: 17TH-CENTURY FALLEN PRIEST, RISEN KNIGHT, CRYPT BAT, VILLAGE WOMAN
  function buildFallenPriestFrame(frameIdx) {
    const { c, ctx: g } = makeCanvas(44, 54);
    const bob = frameIdx % 2 === 0 ? 0 : 1;
    const stride = [0, -2, -3, 0, 2, 3][frameIdx];
    // 17th-Century Flared Clerical Cassock & Sash
    rect(g, 13, 18 + bob, 18, 26, '#0f172a');
    rect(g, 15, 20 + bob, 14, 22, '#1e293b');
    rect(g, 12, 36 + bob, 20, 8, '#0f172a');
    rect(g, 14, 29 + bob, 16, 3, '#334155'); // waist sash
    // Twin White 17th-Century Geneva Preaching Bands
    rect(g, 18, 17 + bob, 8, 2, '#e2e8f0');
    rect(g, 19, 19 + bob, 2, 5, '#f8fafc');
    rect(g, 23, 19 + bob, 2, 5, '#f8fafc');
    // Broad-Brimmed 17th-Century Puritan / Cleric Hat & Gaunt Skull Face
    rect(g, 16, 7 + bob, 12, 10, '#4d7c0f');
    rect(g, 17, 8 + bob, 10, 8, '#84cc16');
    rect(g, 10, 6 + bob, 24, 3, '#0f172a'); // wide hat brim
    rect(g, 15, 1 + bob, 14, 5, '#1e293b'); // hat crown
    rect(g, 15, 4 + bob, 14, 2, '#92400e'); // hatband
    rect(g, 21, 4 + bob, 3, 2, '#fbbf24'); // brass buckle
    rect(g, 19, 11 + bob, 3, 2, '#fde047'); // glowing eyes
    rect(g, 24, 11 + bob, 3, 2, '#fde047');
    // Belled 17th-Century Cuff & Swinging Brass Censer
    const swing = frameIdx >= 3 ? -3 : 2;
    rect(g, 7, 20 + bob + swing, 8, 4, '#1e293b');
    rect(g, 6, 19 + bob + swing, 3, 6, '#cbd5e1'); // linen cuff
    rect(g, 4, 22 + bob + swing, 4, 5, '#84cc16');
    rect(g, 3, 28 + bob + swing, 6, 7, '#d97706');
    rect(g, 4, 30 + bob + swing, 4, 3, '#69f0ae');
    // Buckled 17th-Century Shoes
    rect(g, 14 + stride, 44, 6, 8, '#020617');
    rect(g, 24 - stride, 44, 6, 8, '#020617');
    px(g, 15 + stride, 49, '#fbbf24');
    px(g, 25 - stride, 49, '#fbbf24');
    return addOutline(c);
  }

  function buildRisenKnightFrame(frameIdx, palOverride = null) {
    const P = {
      steelDark: '#1e293b',
      steelMid: '#475569',
      steelLight: '#94a3b8',
      steelRim: '#e2e8f0',
      surcoatDark: '#450a0a',
      surcoatMid: '#991b1b',
      surcoatLight: '#dc2626',
      trim: '#fbbf24',
      plume: '#ef4444',
      eye: '#ef4444',
      ...(palOverride || {})
    };
    const { c, ctx } = makeCanvas(48, 68);
    const pose = [
      { dy: 1, lean: 0, lLeg: -3, rLeg: 3, slash: 0 },
      { dy: 0, lean: 1, lLeg: -6, rLeg: 5, slash: -1 },
      { dy: 2, lean: 2, lLeg: 5, rLeg: -6, slash: -3 },
      { dy: 1, lean: 1, lLeg: -4, rLeg: 4, slash: 1 },
      { dy: 0, lean: 2, lLeg: 4, rLeg: -4, slash: 2 },
      { dy: -1, lean: -2, lLeg: 2, rLeg: -2, slash: 0 }
    ][frameIdx];

    const ox = 21 + pose.lean;
    const oy = 9 + pose.dy;

    // Flowing Tattered Heraldic Cloak behind
    for (let sy = 0; sy < 26; sy++) {
      const flare = Math.round(sy * 0.28);
      rect(ctx, ox - 12 - flare, oy + 16 + sy, 7, 1, P.surcoatDark);
      rect(ctx, ox - 10 - flare, oy + 17 + sy, 4, 1, sy % 3 === 0 ? P.surcoatLight : P.surcoatMid);
    }

    // Articulated Armored Legs (Cuisses, Knee Poleyns, Greaves, Sabatons)
    // Back leg
    linePx(ctx, ox - 4, oy + 36, ox - 5 + pose.rLeg, oy + 44, P.steelDark, 4);
    rect(ctx, ox - 7 + pose.rLeg, oy + 42, 5, 4, P.steelMid); // knee poleyn
    linePx(ctx, ox - 5 + pose.rLeg, oy + 46, ox - 3 + pose.rLeg, oy + 54, P.steelDark, 4);
    rect(ctx, ox - 5 + pose.rLeg, oy + 53, 8, 4, P.steelMid);
    // Front leg
    linePx(ctx, ox + 2, oy + 36, ox + 3 + pose.lLeg, oy + 44, P.steelMid, 4);
    rect(ctx, ox + 1 + pose.lLeg, oy + 42, 5, 4, P.steelLight);
    px(ctx, ox + 3 + pose.lLeg, oy + 43, P.steelRim);
    linePx(ctx, ox + 3 + pose.lLeg, oy + 46, ox + 2 + pose.lLeg, oy + 54, P.steelMid, 4);
    rect(ctx, ox + 2 + pose.lLeg, oy + 47, 2, 6, P.steelLight);
    rect(ctx, ox + 1 + pose.lLeg, oy + 53, 9, 4, P.steelLight);
    px(ctx, ox + 7 + pose.lLeg, oy + 54, P.steelRim);

    // Steel Breastplate + Heraldic Surcoat & Gold Trim
    rect(ctx, ox - 7, oy + 16, 15, 21, P.steelDark);
    rect(ctx, ox - 6, oy + 17, 13, 12, P.steelMid);
    rect(ctx, ox - 3, oy + 18, 9, 8, P.steelLight);
    px(ctx, ox + 3, oy + 19, P.steelRim);
    // Torn surcoat skirt & chest tabard
    rect(ctx, ox - 5, oy + 26, 12, 12, P.surcoatDark);
    rect(ctx, ox - 3, oy + 27, 9, 10, P.surcoatMid);
    rect(ctx, ox, oy + 20, 3, 15, P.trim); // gold cross vertical
    rect(ctx, ox - 3, oy + 24, 9, 2, P.trim); // gold cross bar
    // Belt & brass buckle
    rect(ctx, ox - 7, oy + 31, 15, 3, '#451a03');
    rect(ctx, ox + 1, oy + 31, 4, 3, P.trim);

    // Fluted Riveted Shoulder Pauldron
    ellipsePx(ctx, ox - 4, oy + 16, 6, 5, P.steelDark);
    rect(ctx, ox - 8, oy + 13, 9, 4, P.steelMid);
    rect(ctx, ox - 6, oy + 13, 6, 2, P.steelRim);
    px(ctx, ox - 7, oy + 17, P.trim);

    // Greathelm / Sallet with Horsehair Plume & Glowing Visor Slit
    const hx = ox + (frameIdx === 5 ? -2 : 1);
    const hy = oy;
    // Plume crest
    rect(ctx, hx - 7, hy - 3, 8, 4, P.surcoatDark);
    rect(ctx, hx - 5, hy - 4, 7, 3, P.plume);
    px(ctx, hx - 2, hy - 4, '#fecdd3');
    // Helm dome
    ellipsePx(ctx, hx, hy + 7, 7, 7, P.steelMid);
    rect(ctx, hx - 6, hy + 2, 10, 4, P.steelLight);
    rect(ctx, hx - 2, hy + 1, 6, 2, P.steelRim);
    // Dark visor slit + glowing eye + breathing vents
    rect(ctx, hx, hy + 5, 7, 3, '#060911');
    rect(ctx, hx + 2, hy + 6, 3, 2, P.eye);
    px(ctx, hx + 3, hy + 6, '#ffffff');
    rect(ctx, hx + 2, hy + 9, 5, 4, P.steelDark);
    px(ctx, hx + 3, hy + 10, P.steelLight);
    px(ctx, hx + 5, hy + 10, P.steelLight);

    // Raised Broadsword (swings horizontally forward on attack frame 5)
    if (frameIdx === 5) {
      rect(ctx, ox + 7, oy + 17, 17, 3, P.steelLight);
      rect(ctx, ox + 8, oy + 17, 15, 1, '#ffffff');
      rect(ctx, ox + 5, oy + 14, 2, 9, P.trim);
    } else {
      rect(ctx, ox + 4, oy + 2 + pose.slash, 3, 18, P.steelLight);
      rect(ctx, ox + 5, oy + 2 + pose.slash, 1, 16, '#ffffff');
      rect(ctx, ox + 1, oy + 18 + pose.slash, 9, 2, P.trim);
    }

    // Front Steel-Rimmed Heraldic Heater Shield (facing RIGHT)
    rect(ctx, ox + 6, oy + 18, 9, 14, P.steelRim);
    rect(ctx, ox + 7, oy + 19, 7, 12, P.surcoatMid);
    rect(ctx, ox + 8, oy + 31, 5, 3, P.steelLight);
    rect(ctx, ox + 9, oy + 34, 3, 2, P.steelDark);
    rect(ctx, ox + 9, oy + 21, 3, 8, P.trim);
    rect(ctx, ox + 8, oy + 24, 5, 2, P.trim);

    return addOutline(c);
  }

  function buildClansmanFrame(frameIdx) {
    const { c, ctx } = makeCanvas(48, 68);
    const pose = [
      { dy: 1, lean: 0, lLeg: -3, rLeg: 3, arm: 0 },
      { dy: 0, lean: 1, lLeg: -5, rLeg: 5, arm: -1 },
      { dy: 2, lean: 2, lLeg: 5, rLeg: -5, arm: 1 },
      { dy: 0, lean: 1, lLeg: -4, rLeg: 4, arm: 0 },
      { dy: 1, lean: 2, lLeg: 4, rLeg: -4, arm: -1 },
      { dy: -1, lean: -2, lLeg: 2, rLeg: -2, arm: 1 }
    ][frameIdx];

    const ox = 21 + pose.lean;
    const oy = 9 + pose.dy;

    // Flowing Moss-Draped Tartan Plaid Sash Behind
    for (let sy = 0; sy < 23; sy++) {
      const flare = Math.round(sy * 0.22);
      const col = sy % 4 === 0 ? '#15803d' : sy % 2 === 0 ? '#78350f' : '#14532d';
      rect(ctx, ox - 11 - flare, oy + 16 + sy, 6, 1, col);
    }

    // Sinewy Legs & Fur-Wrapped Clan Boots
    linePx(ctx, ox - 3, oy + 37, ox - 5 + pose.rLeg, oy + 46, '#14532d', 3);
    linePx(ctx, ox - 5 + pose.rLeg, oy + 46, ox - 3 + pose.rLeg, oy + 53, '#3f2e18', 3);
    rect(ctx, ox - 5 + pose.rLeg, oy + 53, 7, 4, '#292524');

    linePx(ctx, ox + 2, oy + 37, ox + 3 + pose.lLeg, oy + 46, '#15803d', 3);
    linePx(ctx, ox + 3 + pose.lLeg, oy + 46, ox + 2 + pose.lLeg, oy + 53, '#78350f', 3);
    rect(ctx, ox + 1 + pose.lLeg, oy + 53, 8, 4, '#451a03');

    // Tartan Kilt + Leather Sporran Pouch & Moss-Crusted Leather Tunic
    rect(ctx, ox - 7, oy + 16, 15, 16, '#3f2e18');
    rect(ctx, ox - 5, oy + 17, 11, 14, '#78350f');
    // Diagonal green tartan sash across chest
    linePx(ctx, ox - 6, oy + 17, ox + 6, oy + 29, '#166534', 3);
    linePx(ctx, ox - 5, oy + 18, ox + 5, oy + 28, '#22c55e', 1);
    // Kilt & sporran
    rect(ctx, ox - 7, oy + 31, 16, 8, '#14532d');
    rect(ctx, ox - 4, oy + 32, 3, 6, '#b45309');
    rect(ctx, ox + 2, oy + 32, 3, 6, '#b45309');
    rect(ctx, ox + 1, oy + 33, 5, 5, '#451a03'); // sporran
    px(ctx, ox + 3, oy + 34, '#fbbf24');

    // Broken Stag-Antler Bone Trophy on Back Shoulder
    linePx(ctx, ox - 5, oy + 16, ox - 9, oy + 8, '#d6d3d1', 2);
    linePx(ctx, ox - 8, oy + 11, ox - 12, oy + 9, '#f5f5f4', 1);
    // Moss tufts on shoulder
    ellipsePx(ctx, ox - 4, oy + 17, 4, 2, '#10b981');

    // Wild Bearded Clansman Skull/Head + Glowing Emerald Eyes
    const hx = ox + (frameIdx === 5 ? -2 : 1);
    const hy = oy + 1;
    ellipsePx(ctx, hx, hy + 7, 7, 7, '#15803d');
    rect(ctx, hx - 7, hy + 2, 5, 9, '#14532d');
    // Wild matted hair & moss beard
    rect(ctx, hx - 7, hy, 12, 3, '#3f2e18');
    rect(ctx, hx + 1, hy + 11, 6, 5, '#451a03'); // shaggy beard
    rect(ctx, hx + 2, hy + 12, 3, 3, '#10b981'); // moss in beard
    // Glowing eye
    rect(ctx, hx + 1, hy + 5, 5, 3, '#060911');
    rect(ctx, hx + 2, hy + 6, 2, 2, '#69f0ae');
    px(ctx, hx + 2, hy + 6, '#ffffff');

    // Highland Broadsword / Claymore (raised on walk frames, thrust forward on attack frame 5)
    if (frameIdx === 5) {
      rect(ctx, ox + 11, oy + 19, 16, 3, '#cbd5e1');
      rect(ctx, ox + 12, oy + 19, 14, 1, '#ffffff');
      rect(ctx, ox + 9, oy + 16, 2, 9, '#b45309');
    } else {
      rect(ctx, ox + 4, oy + 3 + pose.arm, 3, 17, '#cbd5e1');
      rect(ctx, ox + 5, oy + 3 + pose.arm, 1, 15, '#ffffff');
      rect(ctx, ox + 1, oy + 19 + pose.arm, 8, 2, '#b45309');
    }

    // Front Studded Highland Wooden & Bronze Targe Shield (facing RIGHT)
    const sx = ox + 10;
    const sy = oy + 27 + pose.arm;
    ellipsePx(ctx, sx, sy, 8, 10, '#64748b');       // iron rim
    ellipsePx(ctx, sx, sy, 6, 8, '#78350f');        // oak wood body
    ellipsePx(ctx, sx + 1, sy, 5, 7, '#92400e');    // wood highlight
    // Iron rivets around rim
    px(ctx, sx, sy - 7, '#e2e8f0');
    px(ctx, sx, sy + 7, '#e2e8f0');
    px(ctx, sx + 5, sy - 4, '#e2e8f0');
    px(ctx, sx + 5, sy + 4, '#e2e8f0');
    px(ctx, sx - 5, sy - 4, '#e2e8f0');
    // Raised Bronze Central Boss
    ellipsePx(ctx, sx + 1, sy, 3, 3, '#d97706');
    rect(ctx, sx + 1, sy - 1, 2, 2, '#fde047');
    px(ctx, sx + 2, sy - 1, '#ffffff');
    // Moss smudge on lower edge
    rect(ctx, sx - 3, sy + 5, 4, 2, '#10b981');

    return addOutline(c);
  }

  function buildCryptBatFrame(frameIdx) {
    const { c, ctx: g } = makeCanvas(40, 32);
    const flap = [ -6, -3, 1, 5, 2, -3 ][frameIdx];
    // Scalloped leathery wings
    rect(g, 3, 12 + flap, 12, 8, '#312e81');
    rect(g, 5, 14 + flap, 9, 5, '#4c1d95');
    rect(g, 25, 12 + flap, 12, 8, '#312e81');
    rect(g, 26, 14 + flap, 9, 5, '#4c1d95');
    // Furry body, tufted ears & glowing red eyes
    rect(g, 15, 10, 10, 12, '#1e1b4b');
    rect(g, 16, 12, 8, 8, '#312e81');
    rect(g, 15, 6, 3, 5, '#4c1d95');
    rect(g, 22, 6, 3, 5, '#4c1d95');
    rect(g, 17, 13, 2, 2, '#f43f5e');
    rect(g, 21, 13, 2, 2, '#f43f5e');
    rect(g, 18, 17, 1, 2, '#f8fafc'); // fangs
    rect(g, 21, 17, 1, 2, '#f8fafc');
    return addOutline(c);
  }

  function buildVillageWomanFrame(frameIdx) {
    const { c, ctx: g } = makeCanvas(42, 52);
    const bob = frameIdx % 2 === 0 ? 0 : 1;
    const stride = [0, -2, -3, 0, 2, 3][frameIdx];
    // 17th-Century Laced Stays/Bodice, Wide Gathered Petticoat & Tattered Apron
    rect(g, 14, 18 + bob, 14, 11, '#581c87');
    rect(g, 16, 19 + bob, 10, 9, '#7f1d1d'); // laced bodice
    rect(g, 19, 20 + bob, 4, 7, '#cbd5e1'); // chemise lacing
    rect(g, 10, 29 + bob, 22, 16, '#3f2e21'); // wide 17th-c petticoat
    rect(g, 12, 30 + bob, 18, 14, '#5c4033');
    rect(g, 14, 30 + bob, 11, 13, '#cbd5e1'); // tattered linen apron
    rect(g, 15, 34 + bob, 8, 7, '#94a3b8');
    // 17th-Century White Linen Mutch/Coif Cap & Gaunt Greenish Face
    rect(g, 15, 7 + bob, 12, 11, '#65a30d');
    rect(g, 14, 4 + bob, 14, 5, '#e2e8f0'); // linen coif crown
    rect(g, 24, 6 + bob, 4, 8, '#cbd5e1'); // coif lappet
    rect(g, 18, 11 + bob, 2, 2, '#fde047');
    rect(g, 22, 11 + bob, 2, 2, '#fde047');
    rect(g, 13, 10 + bob, 3, 9, '#3f2312'); // straggling hair
    // Puffed 17th-Century Chemise Sleeve & Clawed Hand
    const reach = frameIdx % 2 === 0 ? 0 : -1;
    rect(g, 9, 18 + bob + reach, 6, 5, '#e2e8f0');
    rect(g, 6, 20 + bob + reach, 4, 3, '#65a30d');
    rect(g, 4, 20 + bob + reach, 2, 4, '#bef264');
    // Buckled Shoes
    rect(g, 14 + stride, 45, 5, 5, '#1e293b');
    rect(g, 23 - stride, 45, 5, 5, '#1e293b');
    return addOutline(c);
  }

  function buildKelpieCrawlerFrame(frameIdx) {
    const { c, ctx: g } = makeCanvas(40, 28);
    const bob = frameIdx % 2 === 0 ? 0 : 1;
    const scuttle = [0, -2, 2, 0, -2, 2][frameIdx];
    // Low-slung barnacle-crusted amphibious mire-crawler (facing RIGHT)
    rect(g, 8, 10 + bob, 22, 10, '#0f766e');
    rect(g, 10, 11 + bob, 18, 7, '#14b8a6');
    rect(g, 6, 13 + bob, 4, 6, '#115e59'); // tail fin
    // Barnacle dorsal spines
    rect(g, 11, 7 + bob, 4, 3, '#cbd5e1');
    rect(g, 18, 6 + bob, 4, 4, '#94a3b8');
    rect(g, 24, 8 + bob, 3, 3, '#cbd5e1');
    px(g, 19, 6 + bob, '#f8fafc');
    // Snout, glowing cyan eye & fangs (facing RIGHT)
    rect(g, 28, 12 + bob, 7, 7, '#0d9488');
    rect(g, 31, 13 + bob, 2, 2, '#67e8f9');
    px(g, 31, 13 + bob, '#ffffff');
    rect(g, 30, 18 + bob, 5, 2, '#f8fafc');
    // Scuttling clawed limbs
    rect(g, 10 + scuttle, 19, 4, 5, '#115e59');
    rect(g, 19 - scuttle, 19, 4, 5, '#115e59');
    rect(g, 27 + scuttle, 19, 4, 5, '#115e59');
    return addOutline(c);
  }

  function buildLanternWraithFrame(frameIdx) {
    const { c, ctx: g } = makeCanvas(38, 46);
    const floatY = [0, -1, -2, -1, 0, 1][frameIdx];
    // Tattered hooded spectre cloak (facing RIGHT)
    rect(g, 10, 13 + floatY, 14, 21, '#3b0764');
    rect(g, 12, 15 + floatY, 10, 17, '#581c87');
    rect(g, 9, 32 + floatY, 4, 6, '#3b0764');
    rect(g, 15, 33 + floatY, 4, 7, '#581c87');
    rect(g, 21, 32 + floatY, 4, 5, '#3b0764');
    // Hood & glowing crimson eyes
    rect(g, 11, 4 + floatY, 12, 10, '#1e1b4b');
    rect(g, 14, 7 + floatY, 8, 6, '#090414');
    rect(g, 16, 9 + floatY, 2, 2, '#fb7185');
    rect(g, 20, 9 + floatY, 2, 2, '#fb7185');
    // Extended arm holding glowing crimson lantern (RIGHT side)
    rect(g, 23, 17 + floatY, 6, 3, '#581c87');
    rect(g, 27, 19 + floatY, 6, 8, '#1e293b');
    rect(g, 28, 21 + floatY, 4, 4, '#fb7185');
    px(g, 29, 22 + floatY, '#fef08a');
    return addOutline(c);
  }

  function buildNecroAcolyteFrame(frameIdx) {
    const { c, ctx: g } = makeCanvas(44, 54);
    const bob = frameIdx % 2 === 0 ? 0 : 1;
    const stride = [0, -2, -3, 0, 2, 3][frameIdx];
    // Deep violet ossuary robe with emerald trim (facing RIGHT)
    rect(g, 14, 17 + bob, 14, 26, '#2e1065');
    rect(g, 16, 19 + bob, 10, 22, '#4c1d95');
    rect(g, 20, 20 + bob, 4, 20, '#00e676');
    // Cowled skull head
    rect(g, 14, 5 + bob, 14, 12, '#1e1b4b');
    rect(g, 17, 8 + bob, 9, 8, '#e7e5e4');
    rect(g, 19, 10 + bob, 2, 2, '#00e676');
    rect(g, 23, 10 + bob, 2, 2, '#00e676');
    // Bone-skull summoning staff held forward (RIGHT side)
    rect(g, 33, 11 + bob, 3, 35, '#78350f');
    rect(g, 31, 7 + bob, 7, 6, '#e7e5e4');
    rect(g, 33, 4 + bob, 3, 4, '#00e676');
    px(g, 34, 5 + bob, '#ecfdf5');
    // Boots
    rect(g, 15 + stride, 43, 5, 6, '#0f172a');
    rect(g, 23 - stride, 43, 5, 6, '#0f172a');
    return addOutline(c);
  }

  function buildGroundGrabFrame(frameIdx, P = {}) {
    const { c, ctx: g } = makeCanvas(34, 34);
    const soilDark = P.soilDark || '#1e1b18';
    const soilLight = P.soilLight || '#44403c';
    const boneDark = P.boneDark || '#94a3b8';
    const boneLight = P.boneLight || '#e2e8f0';
    const glow = P.glow || '#4dd0e1';

    if (frameIdx === 0) {
      // Nearly hidden in the ground seam: faint earth fissure + single knuckle/fingertip peeking
      px(g, 12, 33, soilDark);
      px(g, 13, 32, soilLight);
      rect(g, 15, 31, 2, 3, boneDark);
      px(g, 16, 30, boneLight);
      px(g, 19, 32, soilDark);
      px(g, 20, 33, soilLight);
      return addOutline(c);
    }

    if (frameIdx <= 2) {
      // Single hand pushing upward directly out of the earth seam (no base plate)
      const rise = frameIdx === 1 ? 8 : 16;
      const wy = 34 - rise;
      // Forearm/wrist rooted into bottom edge (y = 33)
      rect(g, 14, wy + 5, 6, rise - 5, boneDark);
      rect(g, 15, wy + 5, 3, rise - 5, boneLight);
      // Palm & curled emerging fingers
      rect(g, 12, wy + 2, 9, 4, boneDark);
      rect(g, 13, wy + 2, 6, 3, boneLight);
      rect(g, 11, wy, 2, 3, boneLight);
      rect(g, 14, wy - 2, 2, 4, boneLight);
      rect(g, 17, wy - 2, 2, 4, boneLight);
      rect(g, 20, wy, 2, 3, boneDark);
      // Scattered loose earth crumbs kicked aside
      px(g, 10, 32, soilLight);
      px(g, 11, 33, soilDark);
      px(g, 22, 32, soilLight);
      px(g, 23, 33, soilDark);
      return addOutline(c);
    }

    // Frames 3-5: Single natural articulated skeletal/root hand reaching up & clenching
    const clench = frameIdx === 4 ? -1 : frameIdx === 5 ? 1 : 0;
    const tilt = frameIdx === 5 ? 1 : 0;
    // Forearm & wrist emerging cleanly through mossy soil mound (y = 20..33)
    rect(g, 14, 21, 6, 13, boneDark);
    rect(g, 15, 21, 3, 13, boneLight);
    px(g, 16, 21, '#ffffff');
    px(g, 16, 26, glow);
    // Broadened palm & thumb on left with knuckle shading
    ellipsePx(g, 17 + tilt, 18, 5, 4, boneDark);
    rect(g, 13 + tilt, 15, 7, 5, boneLight);
    px(g, 14 + tilt, 15, '#ffffff');
    rect(g, 9 + tilt + clench, 15, 4, 3, boneDark);
    rect(g, 8 + tilt + clench, 12, 3, 4, boneLight);
    // Four natural curved fingers (varied lengths + clenched curl)
    rect(g, 12 + tilt, 7 - clench, 2, 8, boneLight);
    px(g, 11 + tilt, 6 - clench, boneLight);
    rect(g, 15 + tilt, 5 - clench, 2, 10, boneLight);
    px(g, 15 + tilt, 4 - clench, '#ffffff');
    rect(g, 18 + tilt, 7 - clench, 2, 8, boneLight);
    px(g, 19 + tilt, 6 - clench, boneDark);
    rect(g, 21 + tilt, 10 - clench, 2, 6, boneDark);
    px(g, 22 + tilt, 9 - clench, boneLight);
    // Mossy grave earth mound around wrist seam
    ellipsePx(g, 17, 32, 7, 2, soilDark);
    px(g, 11, 31, soilLight);
    px(g, 13, 30, '#059669');
    px(g, 21, 31, soilLight);
    px(g, 22, 30, '#10b981');
    return addOutline(c);
  }

  function buildHoverFiendFrame(frameIdx, P = {}) {
    const { c, ctx: g } = makeCanvas(44, 38);
    const wingY = [0, -4, -6, -3, 1, -5][frameIdx];
    const bodyDark = P.bodyDark || '#4c0519';
    const bodyMid = P.bodyMid || '#9f1239';
    const wingCol = P.wingCol || '#881337';
    const hornCol = P.hornCol || '#e2e8f0';
    const eyeCol = P.eyeCol || '#fde047';

    // Bat wings
    rect(g, 4, 10 + wingY, 12, 8, wingCol);
    rect(g, 2, 13 + wingY, 6, 7, bodyDark);
    rect(g, 28, 10 + wingY, 12, 8, wingCol);
    rect(g, 36, 13 + wingY, 6, 7, bodyDark);
    // Horned demon torso & head (facing RIGHT)
    rect(g, 16, 11, 12, 16, bodyDark);
    rect(g, 18, 13, 8, 12, bodyMid);
    rect(g, 17, 4, 3, 6, hornCol);
    rect(g, 24, 4, 3, 6, hornCol);
    // Glowing eyes & claws
    rect(g, 21, 13, 2, 2, eyeCol);
    rect(g, 25, 13, 2, 2, eyeCol);
    rect(g, 17, 27, 3, 5, bodyDark);
    rect(g, 24, 27, 3, 5, bodyDark);
    if (frameIdx === 5) {
      // Cast flare at chest
      rect(g, 20, 18, 4, 4, eyeCol);
    }
    return addOutline(c);
  }

  function buildCenserMonkFrame(frameIdx, P = {}) {
    const { c, ctx: g } = makeCanvas(44, 54);
    const bob = frameIdx % 2 === 0 ? 0 : 1;
    const stride = [0, -2, -3, 0, 2, 3][frameIdx];
    const swing = [0, 2, 4, 2, -2, 6][frameIdx];
    const robeDark = P.robeDark || '#3f1d0b';
    const robeMid = P.robeMid || '#7c2d12';
    const ember = P.ember || '#fb923c';

    rect(g, 14, 16 + bob, 14, 27, robeDark);
    rect(g, 16, 18 + bob, 10, 22, robeMid);
    // Cowl & glowing eyes
    rect(g, 14, 5 + bob, 13, 12, '#1c1917');
    rect(g, 19, 10 + bob, 2, 2, ember);
    rect(g, 23, 10 + bob, 2, 2, ember);
    // Swinging iron censer on chain
    rect(g, 26, 20 + bob, 6, 3, robeMid);
    rect(g, 31 + swing, 22 + bob, 2, 8, '#94a3b8');
    rect(g, 29 + swing, 30 + bob, 6, 7, '#334155');
    rect(g, 30 + swing, 32 + bob, 4, 3, ember);
    px(g, 31 + swing, 33 + bob, '#fef08a');
    // Boots
    rect(g, 15 + stride, 43, 5, 6, '#0f172a');
    rect(g, 23 - stride, 43, 5, 6, '#0f172a');
    return addOutline(c);
  }

  function buildCryptHoundFrame(frameIdx) {
    // 16-bit Stage I Barrow Blight-Hound (48x36 native px, 6 frames)
    const { c, ctx: g } = makeCanvas(48, 36);
    const pose = [
      { stride: 0, dy: 0, jaw: 0, tail: 0 },
      { stride: 3, dy: -1, jaw: 1, tail: -1 },
      { stride: 5, dy: -2, jaw: 1, tail: -2 },
      { stride: 0, dy: 0, jaw: 0, tail: 0 },
      { stride: -4, dy: 1, jaw: 2, tail: 1 },
      { stride: -2, dy: -2, jaw: 3, tail: -1 }
    ][frameIdx];

    const furDark = '#0f172a';
    const furMid = '#1e293b';
    const furLight = '#334155';
    const furRim = '#64748b';
    const rotTeal = '#0d9488';
    const rotGlow = '#2dd4bf';
    const bone = '#e2e8f0';
    const boneShade = '#94a3b8';

    // Back legs
    linePx(g, 14, 21 + pose.dy, 11 - pose.stride, 28, furDark, 3);
    linePx(g, 11 - pose.stride, 28, 12 - pose.stride, 33, furMid, 2);
    rect(g, 11 - pose.stride, 33, 4, 2, boneShade);
    linePx(g, 28, 20 + pose.dy, 26 + pose.stride, 28, furDark, 3);
    linePx(g, 26 + pose.stride, 28, 28 + pose.stride, 33, furMid, 2);
    rect(g, 27 + pose.stride, 33, 4, 2, boneShade);

    // Whip-like skeletal tail
    linePx(g, 11, 15 + pose.dy, 5, 11 + pose.tail, furDark, 2);
    px(g, 4, 10 + pose.tail, bone);

    // Muscular hunched rib-torn torso
    ellipsePx(g, 21, 17 + pose.dy, 11, 6, furMid);
    ellipsePx(g, 22, 16 + pose.dy, 9, 4, furLight);
    rect(g, 15, 11 + pose.dy, 12, 2, furRim); // dorsal spine ridge
    // Exposed necrotic ribs & blight core
    rect(g, 16, 15 + pose.dy, 10, 6, rotTeal);
    for (let rx = 17; rx <= 24; rx += 3) {
      rect(g, rx, 14 + pose.dy, 2, 6, bone);
      px(g, rx, 14 + pose.dy, '#ffffff');
    }
    px(g, 20, 17 + pose.dy, rotGlow);

    // Front legs
    linePx(g, 15, 22 + pose.dy, 14 + pose.stride, 29, furMid, 3);
    linePx(g, 14 + pose.stride, 29, 15 + pose.stride, 33, furLight, 2);
    rect(g, 14 + pose.stride, 33, 5, 2, bone);
    linePx(g, 29, 21 + pose.dy, 32 - pose.stride, 28, furMid, 3);
    linePx(g, 32 - pose.stride, 28, 31 - pose.stride, 33, furLight, 2);
    rect(g, 30 - pose.stride, 33, 5, 2, bone);

    // Snarling Skull-Faced Hound Head (facing RIGHT)
    const hx = 33;
    const hy = 12 + pose.dy;
    ellipsePx(g, hx, hy, 6, 5, furMid);
    rect(g, hx - 3, hy - 5, 6, 3, furLight);
    rect(g, hx - 2, hy - 8, 3, 4, furDark); // tattered ear
    rect(g, hx + 1, hy - 7, 2, 3, furRim);
    // Exposed skull snout & snarling jaws
    rect(g, hx + 4, hy - 2, 7, 4, bone);
    rect(g, hx + 5, hy - 2, 5, 2, '#ffffff');
    rect(g, hx + 4, hy + 2 + Math.min(2, pose.jaw), 6, 2, boneShade);
    px(g, hx + 6, hy + 2, '#ffffff'); // fang
    px(g, hx + 9, hy + 2, '#ffffff');
    // Glowing cyan-red blight eye
    rect(g, hx + 2, hy - 2, 3, 2, '#060911');
    rect(g, hx + 3, hy - 2, 2, 2, frameIdx === 5 ? '#fde047' : '#22d3ee');
    px(g, hx + 3, hy - 2, '#ffffff');

    return addOutline(c);
  }

  function buildStage1MalgrathFrame(frameIdx, colorPrimary, colorSecondary) {
    // 16-bit Stage I Sub-Boss: Malgrath, Crypt Wing-Fiend (68x76 native px, 4 frames)
    const { c, ctx: g } = makeCanvas(68, 76);
    const bob = [0, -2, 0, 2][frameIdx % 4];
    const flap = [-4, -11, -3, 5][frameIdx % 4];
    const bodyDark = '#0f172a';
    const bodyMid = colorPrimary || '#1e3a8a';
    const bodyLight = '#3b82f6';
    const bodyRim = '#93c5fd';
    const glow = colorSecondary || '#4dd0e1';
    const bone = '#e2e8f0';
    const boneShade = '#94a3b8';

    // 1. Broad Membranous Bat Wings with Bone Spars & Wing Hooks
    [-1, 1].forEach((side) => {
      const cx = side < 0 ? 22 : 46;
      const tipX = side < 0 ? 3 : 65;
      const tipY = 12 + flap;
      // Wing membrane silhouette
      g.fillStyle = '#172554';
      g.beginPath();
      g.moveTo(cx, 24 + bob);
      g.lineTo(tipX, tipY);
      g.lineTo(side < 0 ? 6 : 62, 34 + flap);
      g.lineTo(side < 0 ? 13 : 55, 31 + flap);
      g.lineTo(cx, 38 + bob);
      g.closePath();
      g.fill();
      // Inner veined membrane highlight
      g.fillStyle = '#1e3a8a';
      g.beginPath();
      g.moveTo(cx, 26 + bob);
      g.lineTo(side < 0 ? 9 : 59, 17 + flap);
      g.lineTo(side < 0 ? 12 : 56, 30 + flap);
      g.closePath();
      g.fill();
      // Wing bone spar & sharp claw hook
      linePx(g, cx, 23 + bob, tipX + (side < 0 ? 2 : -2), tipY + 1, boneShade, 2);
      linePx(g, cx, 22 + bob, tipX + (side < 0 ? 3 : -3), tipY, bone, 1);
      px(g, tipX, tipY - 1, '#ffffff');
      // Secondary wing ribs
      linePx(g, side < 0 ? 13 : 55, 18 + flap, side < 0 ? 8 : 60, 32 + flap, '#0f172a', 1);
      linePx(g, side < 0 ? 17 : 51, 21 + flap, side < 0 ? 14 : 54, 31 + flap, '#0f172a', 1);
    });

    // 2. Muscular Armored Gargoyle Torso & Glowing Crypt Soul-Core
    ellipsePx(g, 34, 34 + bob, 12, 16, bodyDark);
    ellipsePx(g, 34, 33 + bob, 10, 14, bodyMid);
    rect(g, 27, 22 + bob, 14, 5, bodyLight);
    // Pectoral plating & exposed rib ridges
    rect(g, 26, 25 + bob, 7, 6, bodyLight);
    rect(g, 35, 25 + bob, 7, 6, bodyLight);
    rect(g, 27, 25 + bob, 5, 2, bodyRim);
    rect(g, 36, 25 + bob, 5, 2, bodyRim);
    // Pulsing cyan chest core
    ellipsePx(g, 34, 33 + bob, 4, 5, '#0e7490');
    ellipsePx(g, 34, 33 + bob, 3, 3, glow);
    px(g, 33, 32 + bob, '#ffffff');
    // Armored abdominal plates
    for (let ay = 39; ay <= 45; ay += 3) {
      rect(g, 28, ay + bob, 12, 2, bodyLight);
    }

    // 3. Horned Gargoyle Skull-Helm (facing RIGHT)
    ellipsePx(g, 34, 14 + bob, 8, 8, bodyDark);
    ellipsePx(g, 34, 13 + bob, 7, 7, bodyMid);
    rect(g, 30, 7 + bob, 8, 3, bodyLight);
    // Curved ivory demon horns
    linePx(g, 28, 10 + bob, 22, 2 + bob, boneShade, 3);
    px(g, 21, 1 + bob, '#ffffff');
    linePx(g, 40, 10 + bob, 46, 2 + bob, bone, 3);
    px(g, 47, 1 + bob, '#ffffff');
    // Glowing cyan eyes & fanged jaw
    rect(g, 30, 12 + bob, 3, 2, glow);
    rect(g, 37, 12 + bob, 3, 2, glow);
    px(g, 31, 12 + bob, '#ffffff');
    px(g, 38, 12 + bob, '#ffffff');
    rect(g, 30, 17 + bob, 8, 3, '#060911');
    px(g, 31, 17 + bob, bone);
    px(g, 34, 17 + bob, bone);
    px(g, 37, 17 + bob, bone);

    // 4. Clawed Arms & Taloned Legs
    linePx(g, 24, 24 + bob, 18, 36 + bob, bodyMid, 4);
    rect(g, 16, 36 + bob, 4, 4, bone);
    linePx(g, 44, 24 + bob, 50, 36 + bob, bodyLight, 4);
    rect(g, 49, 36 + bob, 4, 4, bone);

    linePx(g, 29, 49 + bob, 26, 62 + bob, bodyDark, 4);
    linePx(g, 26, 62 + bob, 25, 68 + bob, bodyMid, 3);
    rect(g, 22, 68 + bob, 8, 3, bone);
    linePx(g, 39, 49 + bob, 42, 62 + bob, bodyMid, 4);
    linePx(g, 42, 62 + bob, 43, 68 + bob, bodyLight, 3);
    rect(g, 38, 68 + bob, 8, 3, bone);

    return addOutline(c);
  }

  function buildSubBossFrame(kind, frameIdx, colorPrimary, colorSecondary) {
    const isWinged = kind === 'winged_fiend';
    const { c, ctx: g } = makeCanvas(68, isWinged ? 74 : 84);
    const bob = [0, -2, 0, 2][frameIdx % 4];
    const wingFlap = [-6, -12, -4, 4][frameIdx % 4];
    const dark = colorPrimary || '#312e81';
    const glow = colorSecondary || '#4dd0e1';

    if (isWinged) {
      // Giant Winged Demon (facing RIGHT)
      // Broad bat wings
      rect(g, 4, 14 + wingFlap, 18, 18, dark);
      rect(g, 2, 20 + wingFlap, 10, 16, '#0f172a');
      rect(g, 46, 14 + wingFlap, 18, 18, dark);
      rect(g, 56, 20 + wingFlap, 10, 16, '#0f172a');
      // Wing bone rims
      rect(g, 6, 12 + wingFlap, 16, 3, '#cbd5e1');
      rect(g, 46, 12 + wingFlap, 16, 3, '#cbd5e1');
      // Muscular demon torso & horned skull-helm
      rect(g, 22, 18 + bob, 24, 34, dark);
      rect(g, 25, 22 + bob, 18, 22, '#1e293b');
      rect(g, 30, 26 + bob, 8, 8, glow); // glowing chest core
      rect(g, 25, 6 + bob, 18, 14, dark);
      // Curved demon horns
      rect(g, 21, 1 + bob, 5, 9, '#e2e8f0');
      rect(g, 42, 1 + bob, 5, 9, '#e2e8f0');
      // Glowing eyes & fangs
      rect(g, 30, 11 + bob, 3, 3, glow);
      rect(g, 37, 11 + bob, 3, 3, glow);
      rect(g, 30, 17 + bob, 8, 2, '#f8fafc');
      // Taloned legs
      rect(g, 24, 52 + bob, 7, 15, '#0f172a');
      rect(g, 37, 52 + bob, 7, 15, '#0f172a');
      rect(g, 22, 65 + bob, 10, 4, '#cbd5e1');
      rect(g, 36, 65 + bob, 10, 4, '#cbd5e1');
    } else {
      // Hulking Walking Demon / Iron Executioner (facing RIGHT)
      const stride = [0, -4, 0, 4][frameIdx % 4];
      // Broad horned shoulders & iron cuirass
      rect(g, 14, 18 + bob, 40, 36, dark);
      rect(g, 18, 22 + bob, 32, 26, '#1e293b');
      rect(g, 12, 16 + bob, 12, 12, '#475569');
      rect(g, 44, 16 + bob, 12, 12, '#475569');
      rect(g, 29, 28 + bob, 10, 10, glow); // sigil core
      // Horned skull/iron mask
      rect(g, 24, 6 + bob, 20, 15, '#334155');
      rect(g, 19, 1 + bob, 5, 10, '#e2e8f0');
      rect(g, 44, 1 + bob, 5, 10, '#e2e8f0');
      rect(g, 30, 12 + bob, 4, 3, glow);
      rect(g, 38, 12 + bob, 4, 3, glow);
      // Heavy Demon Maul / Cleaver held right
      rect(g, 52, 16 + bob, 5, 42, '#78350f');
      rect(g, 48, 8 + bob, 15, 12, '#94a3b8');
      rect(g, 50, 10 + bob, 11, 4, glow);
      // Heavy greaves
      rect(g, 20 + stride, 54, 10, 22, '#0f172a');
      rect(g, 38 - stride, 54, 10, 22, '#0f172a');
      rect(g, 18 + stride, 72, 13, 6, '#334155');
      rect(g, 37 - stride, 72, 13, 6, '#334155');
    }
    return addOutline(c);
  }

  // ==========================================================================
  // LAZY-BAKED HD FRAME BANKS (built per-stage on demand for fast mobile boot)
  // ==========================================================================
  const ENEMY_FACTORIES = {
    grave_zombie: () => [0, 1, 2, 3, 4, 5].map((i) => buildZombieFrame(i)),
    crypt_skeleton: () => [0, 1, 2, 3, 4, 5].map((i) => buildSkeletonFrame(i)),
    night_crow: () => [0, 1, 2, 3, 4, 5].map((i) => buildCrowFrame(i)),
    fallen_priest: () => [0, 1, 2, 3, 4, 5].map((i) => buildFallenPriestFrame(i)),
    risen_knight: () => [0, 1, 2, 3, 4, 5].map((i) => buildRisenKnightFrame(i)),
    crypt_bat: () => [0, 1, 2, 3, 4, 5].map((i) => buildCryptBatFrame(i)),
    village_woman: () => [0, 1, 2, 3, 4, 5].map((i) => buildVillageWomanFrame(i)),
    frenzied_villager: () => [0, 1, 2, 3, 4, 5].map((i) =>
      buildZombieFrame(i, {
        skinDark: '#451a03',
        skinMid: '#9a3412',
        skinLight: '#fb923c',
        coatShadow: '#451a03',
        coatMid: '#92400e',
        coatLight: '#d97706'
      })
    ),
    drowned_pikeman: () => [0, 1, 2, 3, 4, 5].map((i) =>
      buildZombieFrame(i, {
        skinDark: '#0e7490',
        skinMid: '#06b6d4',
        skinLight: '#a5f3fc',
        coatShadow: '#0f172a',
        coatMid: '#1e3a8a',
        coatLight: '#3b82f6'
      })
    ),
    skeletal_prelate: () => [0, 1, 2, 3, 4, 5].map((i) =>
      buildSkeletonFrame(i, {
        eye: '#00e676',
        shroudDark: '#3b0764',
        shroudMid: '#581c87',
        shroudLight: '#a855f7',
        ironDark: '#854d0e',
        ironMid: '#ca8a04',
        ironLight: '#fde047'
      })
    ),
    sea_harpy: () => [0, 1, 2, 3, 4, 5].map((i) =>
      buildCrowFrame(i, {
        featherDark: '#0c4a6e',
        featherMid: '#0284c7',
        featherLight: '#38bdf8',
        moonRim: '#bae6fd',
        rotPurple: '#1e3a8a'
      })
    ),
    roof_gargoyle: () => [0, 1, 2, 3, 4, 5].map((i) =>
      buildCrowFrame(i, {
        featherDark: '#3b0764',
        featherMid: '#581c87',
        featherLight: '#9333ea',
        moonRim: '#ff4081',
        eye: '#fde047'
      })
    ),
    plague_hound: () => [0, 1, 2, 3, 4, 5].map((i) => buildHoundFrame(i)),
    apothecary_bomber: () => [0, 1, 2, 3, 4, 5].map((i) =>
      buildZombieFrame(i, {
        skinDark: '#365314',
        skinMid: '#65a30d',
        skinLight: '#bef264',
        coatShadow: '#1e1b4b',
        coatMid: '#312e81',
        coatLight: '#6366f1'
      })
    ),
    moss_clansman: () => [0, 1, 2, 3, 4, 5].map((i) => buildClansmanFrame(i)),
    briar_stalker: () => [0, 1, 2, 3, 4, 5].map((i) =>
      buildSkeletonFrame(i, {
        eye: '#69f0ae',
        shroudDark: '#064e3b',
        shroudMid: '#047857',
        shroudLight: '#34d399',
        ironDark: '#3f2e18',
        ironMid: '#78350f',
        ironLight: '#a16207'
      })
    ),
    bog_wisp: () => [0, 1, 2, 3, 4, 5].map((i) => buildWispFrame(i, { core: '#69f0ae', mid: '#10b981', dark: '#064e3b' })),
    dragoon_musketeer: () => [0, 1, 2, 3, 4, 5].map((i) =>
      buildSkeletonFrame(i, {
        eye: '#38bdf8',
        shroudDark: '#7f1d1d',
        shroudMid: '#b91c1c',
        shroudLight: '#f87171',
        ironDark: '#1e293b',
        ironMid: '#475569',
        ironLight: '#94a3b8'
      })
    ),
    royal_halberdier: () => [0, 1, 2, 3, 4, 5].map((i) =>
      buildRisenKnightFrame(i, {
        surcoatDark: '#3b0764',
        surcoatMid: '#7e22ce',
        surcoatLight: '#c084fc',
        trim: '#fde047',
        plume: '#fde047',
        eye: '#fb7185'
      })
    ),
    plague_cultist: () => [0, 1, 2, 3, 4, 5].map((i) =>
      buildSkeletonFrame(i, {
        eye: '#f43f5e',
        shroudDark: '#4c0519',
        shroudMid: '#881337',
        shroudLight: '#e11d48',
        ironDark: '#1f2937',
        ironMid: '#4b5563',
        ironLight: '#9ca3af'
      })
    ),
    bone_golem: () => [0, 1, 2, 3, 4, 5].map((i) => buildGolemFrame(i)),
    wraith_deacon: () => [0, 1, 2, 3, 4, 5].map((i) => buildWispFrame(i, { core: '#00e676', mid: '#8b5cf6', dark: '#2e1065' })),
    kelpie_crawler: () => [0, 1, 2, 3, 4, 5].map((i) => buildKelpieCrawlerFrame(i)),
    lantern_wraith: () => [0, 1, 2, 3, 4, 5].map((i) => buildLanternWraithFrame(i)),
    necro_acolyte: () => [0, 1, 2, 3, 4, 5].map((i) => buildNecroAcolyteFrame(i)),
    tomb_hands: () => [0, 1, 2, 3, 4, 5].map((i) => buildGroundGrabFrame(i, { soilDark: '#1c1917', soilLight: '#44403c', boneDark: '#94a3b8', boneLight: '#e2e8f0', glow: '#4dd0e1' })),
    mire_roots: () => [0, 1, 2, 3, 4, 5].map((i) => buildGroundGrabFrame(i, { soilDark: '#14532d', soilLight: '#365314', boneDark: '#78350f', boneLight: '#a3e635', glow: '#69f0ae' })),
    abyssal_claws: () => [0, 1, 2, 3, 4, 5].map((i) => buildGroundGrabFrame(i, { soilDark: '#0f172a', soilLight: '#1e3a8a', boneDark: '#64748b', boneLight: '#bae6fd', glow: '#00e676' })),
    plague_censer: () => [0, 1, 2, 3, 4, 5].map((i) => buildCenserMonkFrame(i, { robeDark: '#450a0a', robeMid: '#7f1d1d', ember: '#f59e0b' })),
    moor_imp: () => [0, 1, 2, 3, 4, 5].map((i) => buildHoverFiendFrame(i, { bodyDark: '#064e3b', bodyMid: '#047857', wingCol: '#14532d', eyeCol: '#69f0ae' })),
    spire_fiend: () => [0, 1, 2, 3, 4, 5].map((i) => buildHoverFiendFrame(i, { bodyDark: '#4c0519', bodyMid: '#9f1239', wingCol: '#581c87', eyeCol: '#ff4081' })),
    crypt_hound: () => [0, 1, 2, 3, 4, 5].map((i) => buildCryptHoundFrame(i)),
    bastion_halberdier: () => [0, 1, 2, 3, 4, 5].map((i) =>
      buildRisenKnightFrame(i, {
        surcoatDark: '#0c4a6e',
        surcoatMid: '#0369a1',
        surcoatLight: '#38bdf8',
        trim: '#cbd5e1',
        plume: '#38bdf8',
        eye: '#80d8ff'
      })
    ),
    sanctum_charger: () => [0, 1, 2, 3, 4, 5].map((i) =>
      buildRisenKnightFrame(i, {
        surcoatDark: '#78350f',
        surcoatMid: '#b45309',
        surcoatLight: '#fbbf24',
        trim: '#fef08a',
        plume: '#ef4444',
        eye: '#fde047'
      })
    )
  };

  const BOSS_FACTORIES = {
    angus_boss: () => [0, 1, 2, 3, 4, 5].map((i) => buildAngusBossFrame(i, 'walk')),
    angus_boss_idle: () => [0, 1, 2, 3, 4, 5].map((i) => buildAngusBossFrame(i, 'idle')),
    boss_2: () => [0, 1, 2, 3].map((i) => buildStageBossFrame(2, i, 1)),
    boss_3: () => [0, 1, 2, 3].map((i) => buildStageBossFrame(3, i, 1)),
    boss_4: () => [0, 1, 2, 3].map((i) => buildStageBossFrame(4, i, 1)),
    boss_5: () => [0, 1, 2, 3].map((i) => buildStageBossFrame(5, i, 1)),
    boss_6: () => [0, 1, 2, 3].map((i) => buildStageBossFrame(6, i, 1)),
    boss_7_p1: () => [0, 1, 2, 3].map((i) => buildStageBossFrame(7, i, 1)),
    boss_7_p2: () => [0, 1, 2, 3].map((i) => buildStageBossFrame(7, i, 2))
  };

  const HERO_POSES = [
    'idle', 'idle1', 'idle2', 'idle3', 'idle_blink',
    'run0', 'run1', 'run2', 'run3', 'run4', 'run5',
    'jump_rise', 'jump_fall', 'doublejump',
    'crouch', 'crouch_throw',
    'throw0', 'throw1', 'throw2',
    'punch0', 'punch1',
    'hurt',
    'ascend0', 'ascend1', 'ascend2'
  ];
  function makeHeroBank(builder) {
    const bank = {};
    for (const armor of ['iron', 'golden', 'drawers']) {
      bank[armor] = {};
      for (const pose of HERO_POSES) {
        bank[armor][pose] = builder(armor, pose);
      }
    }
    return bank;
  }

  const BANKS = {
    johnathan: makeHeroBank(buildJohnathanFrame),
    agnes: makeHeroBank(buildAgnesFrame),

    weapons: {
      fist: buildWeaponIcon('fist'),
      crucifix: buildWeaponIcon('crucifix'),
      goldcross: buildWeaponIcon('goldcross'),
      holywater: buildWeaponIcon('holywater'),
      sword: buildWeaponIcon('sword'),
      daggers: buildWeaponIcon('daggers'),
      enemy_bone: buildWeaponIcon('enemy_bone')
    }
  };

  function drawPixelSprite(ctx, img, x, y, scale, flipX = false, anchorBottom = false) {
    if (!img) return;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    const dw = Math.round(img.width * scale);
    const dh = Math.round(img.height * scale);
    const dx = Math.round(x);
    const dy = Math.round(anchorBottom ? y - dh : y);
    ctx.translate(dx, dy);
    if (flipX) ctx.scale(-1, 1);
    ctx.drawImage(img, -Math.round(dw / 2), 0, dw, dh);
    ctx.restore();
  }

  function getEnemyBank(type) {
    if (!BANKS[type] && ENEMY_FACTORIES[type]) {
      BANKS[type] = ENEMY_FACTORIES[type]();
    }
    return BANKS[type] || null;
  }

  function getBossBank(levelId, phase = 1, isMoving = true) {
    let key = isMoving ? 'angus_boss' : 'angus_boss_idle';
    if (levelId === 2) key = 'boss_2';
    else if (levelId === 3) key = 'boss_3';
    else if (levelId === 4) key = 'boss_4';
    else if (levelId === 5) key = 'boss_5';
    else if (levelId === 6) key = 'boss_6';
    else if (levelId === 7) key = phase >= 2 ? 'boss_7_p2' : 'boss_7_p1';
    if (!BANKS[key] && BOSS_FACTORIES[key]) {
      BANKS[key] = BOSS_FACTORIES[key]();
    }
    return BANKS[key] || null;
  }

  function getSubBossBank(subBoss, levelId) {
    if (!subBoss) return null;
    const key = `subboss_${levelId}_${subBoss.kind || 'winged_fiend'}`;
    if (!BANKS[key]) {
      BANKS[key] = [0, 1, 2, 3].map((i) =>
        levelId === 1
          ? buildStage1MalgrathFrame(i, subBoss.colorPrimary, subBoss.colorSecondary)
          : buildSubBossFrame(subBoss.kind || 'winged_fiend', i, subBoss.colorPrimary, subBoss.colorSecondary)
      );
    }
    return BANKS[key];
  }

  /** Pre-bake only the active stage's enemy & boss sprite banks before gameplay starts. */
  function preloadStage(level) {
    if (!level) return;
    if (Array.isArray(level.enemies)) {
      for (const en of level.enemies) getEnemyBank(en.type);
    }
    if (level.subBoss) {
      getSubBossBank(level.subBoss, level.id);
    }
    if (level.id === 7) {
      getEnemyBank('grave_zombie'); // summoned thralls
      getBossBank(7, 1);
      getBossBank(7, 2);
    } else if (level.id === 1) {
      getBossBank(1, 1, true);
      getBossBank(1, 1, false);
    } else if (level.id) {
      getBossBank(level.id, 1);
    }
  }

  function drawAnimatedEnemy(ctx, e, t = 0) {
    const bank = getEnemyBank(e.type);
    if (!bank) return false;
    const tt = Number.isFinite(t) ? t : 0;
    let idx = 0;
    if (e.behavior === 'ground_grab') {
      if (e.grabState === 'grabbing') {
        const seq = [3, 4, 5, 4];
        idx = seq[Math.abs(Math.floor(tt * 10)) % seq.length];
      } else if (e.grabState === 'warn') {
        idx = Math.floor(tt * 14) % 2 === 0 ? 1 : 2;
      } else {
        idx = 0;
      }
    } else if ((e.telegraphTimer > 0 || e.attackPoseTimer > 0) && bank[5]) {
      idx = 5;
    } else if (e.type === 'night_crow' || e.type === 'sea_harpy' || e.type === 'roof_gargoyle' || e.behavior === 'hover_strafe') {
      const seq = [1, 2, 3, 2];
      idx = seq[Math.abs(Math.floor(tt * 9 + (e.frame || 0) * 6)) % seq.length];
    } else if (e.type === 'crypt_skeleton' || e.type === 'skeletal_prelate') {
      const seq = [0, 1, 2, 3, 4];
      idx = seq[Math.abs(Math.floor(tt * 4.5 + (e.frame || 0) * 6)) % seq.length];
    } else {
      const seq = [1, 2, 3, 2];
      idx = seq[Math.abs(Math.floor(tt * 5 + (e.frame || 0) * 6)) % seq.length];
    }
    // Render HD pixel art at 1.0x crisp native scale!
    const yOff = e.behavior === 'ground_grab' ? 1 : 4;
    drawPixelSprite(ctx, bank[idx] || bank[0], e.x, e.y + (e.height || 46) + yOff, 1.0, (playerDir => playerDir < 0)(e.dir || -1), true);
    return true;
  }

  const SPRITE_MASK_CACHE = new WeakMap();

  /** Build/cache an exact pure-white silhouette mask canvas for any baked sprite frame. */
  function getSpriteMask(img) {
    if (!img) return null;
    let mask = SPRITE_MASK_CACHE.get(img);
    if (!mask) {
      mask = document.createElement('canvas');
      mask.width = img.width;
      mask.height = img.height;
      const mctx = mask.getContext('2d');
      mctx.imageSmoothingEnabled = false;
      mctx.drawImage(img, 0, 0);
      mctx.globalCompositeOperation = 'source-in';
      mctx.fillStyle = '#ffffff';
      mctx.fillRect(0, 0, mask.width, mask.height);
      SPRITE_MASK_CACHE.set(img, mask);
    }
    return mask;
  }

  /** Draw a pixel sprite with an optional character-shaped halo + silhouette flash when hit. */
  function drawSpriteWithHitHalo(ctx, img, x, yBottom, scale, flipX, hitFlash) {
    if (!img) return;
    if (hitFlash > 0) {
      const mask = getSpriteMask(img);
      const haloScale = scale * 1.1;
      const haloY = yBottom + (img.height * (haloScale - scale)) * 0.5;
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * Math.min(0.32, hitFlash * 2.8);
      drawPixelSprite(ctx, mask, x, haloY, haloScale, flipX, true);

      ctx.globalAlpha = prevAlpha;
      drawPixelSprite(ctx, img, x, yBottom, scale, flipX, true);

      ctx.globalAlpha = prevAlpha * Math.min(0.42, hitFlash * 3.5);
      drawPixelSprite(ctx, mask, x, yBottom, scale, flipX, true);
      ctx.globalAlpha = prevAlpha;
      return;
    }
    drawPixelSprite(ctx, img, x, yBottom, scale, flipX, true);
  }

  function drawAnimatedSubBoss(ctx, sb, levelId, t = 0) {
    const bank = getSubBossBank(sb, levelId);
    if (!bank) return false;
    const tt = Number.isFinite(t) ? t : 0;
    const idx = Math.abs(Math.floor(tt * 4.2)) % bank.length;
    drawSpriteWithHitHalo(
      ctx,
      bank[idx] || bank[0],
      sb.x,
      sb.y + (sb.height || 72) + 4,
      1.0,
      (sb.dir || -1) < 0,
      sb.hitFlash || 0
    );
    return true;
  }

  function drawAnimatedBoss(ctx, boss, levelId, t = 0) {
    const isMoving = Boolean(boss.moving) || Math.abs(boss.vx || 0) > 8 || boss.onGround === false;
    const bank = getBossBank(levelId, boss.phase || 1, isMoving);
    if (!bank) return false;
    const tt = Number.isFinite(t) ? t : 0;
    const fps = levelId === 1 ? (isMoving ? 7.2 : 5.0) : 2.2;
    const idx = Math.abs(Math.floor(tt * fps)) % bank.length;
    const yOff = levelId === 1 ? 6 : 4;
    drawSpriteWithHitHalo(
      ctx,
      bank[idx] || bank[0],
      boss.x,
      boss.y + (boss.height || 108) + yOff,
      1.05,
      (boss.dir || -1) > 0,
      boss.hitFlash || 0
    );
    return true;
  }

  function drawAnimatedJohnathan(ctx, player, t = 0) {
    const armor = player.armor || 'iron';
    const heroBank = player.hero === 'agnes' ? BANKS.agnes : BANKS.johnathan;
    const set = (heroBank && heroBank[armor]) || BANKS.johnathan.iron;
    const tt = Number.isFinite(t) ? t : 0;
    let pose = (tt % 3.4) > 3.24 ? 'idle_blink' : (Math.floor(tt * 3.5) % 2 === 0 ? 'idle' : 'idle2');

    if (player.state === 'ascend') {
      const ascCycle = ['ascend0', 'ascend1', 'ascend2', 'ascend1'];
      pose = ascCycle[Math.floor(tt * 5.0) % ascCycle.length];
    } else if (player.invulnTimer > 1.38) {
      pose = 'hurt';
    } else if (!player.onGround && player.state !== 'idle' && (player.state === 'jump' || player.state === 'doublejump' || player.vy < 0 || player.vy > 40)) {
      pose = 'jump_rise';
    } else if (player.crouching && player.onGround) {
      pose = (player.fireCooldown || 0) > 0.08 ? 'crouch_throw' : 'crouch';
    } else if (player.weapon === 'fist' && (player.fireCooldown || 0) > 0.04) {
      if (Math.abs(Math.sin(player.aimAngle || 0)) <= 0.35) {
        pose = player.fireCooldown > 0.17 ? 'punch0' : 'punch1';
      } else if (player.moving) {
        const seq = ['run0', 'run1', 'run2', 'run3'];
        pose = seq[Math.floor(tt * 7.5) % seq.length];
      }
    } else if (player.state === 'attack' || (player.fireCooldown || 0) > 0.05) {
      const cd = player.fireCooldown || 0.16;
      pose = cd > 0.21 ? 'throw0' : cd > 0.10 ? 'throw1' : 'throw2';
    } else if (player.moving) {
      const seq = ['run0', 'run1', 'run2', 'run3'];
      pose = seq[Math.floor(tt * 7.5) % seq.length];
    }

    drawPixelSprite(ctx, set[pose] || set.idle, player.x, player.y + 52, 1.0, (player.dir || 1) < 0, true);
    return true;
  }

  return {
    BANKS,
    preloadStage,
    drawAnimatedEnemy,
    drawAnimatedSubBoss,
    drawAnimatedBoss,
    drawAnimatedJohnathan
  };
})();
