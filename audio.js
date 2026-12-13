// ============================================================================
// ARMY OF ZOMBIES: CHRONICLES OF FATHER JOHNATHAN BLACKWOOD
// Procedural Gothic Pipe Organ Music Sequencer & Multi-Layered SFX Engine
// ============================================================================

window.GameAudio = (() => {
  let ctx = null;
  let masterGain = null;
  let musicMuteGain = null;
  let musicGain = null;
  let musicFgGain = null;
  let musicBgGain = null;
  let sfxGain = null;
  let reverbSend = null;
  let noiseBuf = null;

  let musicMuted = false;
  let sfxMuted = false;
  let musicStyle = 'hybrid'; // 'hybrid' (dynamic 8-bit foreground + flute background) | 'flute' | '8bit'
  let musicScene = 'title';
  let pendingScene = null;
  let activeStepMs = 128;
  const cueCooldowns = {};

  function canPlayCue(key, minMs = 300) {
    if (sfxMuted) return false;
    const now = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
    if (cueCooldowns[key] && now - cueCooldowns[key] < minMs) return false;
    cueCooldowns[key] = now;
    return true;
  }
  let currentTrack = null;
  let seqTimer = null;
  let stepIndex = 0;
  let loopCount = 0;
  let awaitingUnlock = false;
  let unlockBound = false;
  let gamePaused = false;

  function onAudioUnlocked() {
    if (ctx && ctx.state === 'running' && currentTrack && awaitingUnlock && !musicMuted && !gamePaused) {
      awaitingUnlock = false;
      stepIndex = 0;
      loopCount = 0;
      tickSequencer();
    }
  }

  function bindUnlockListeners() {
    if (unlockBound || typeof window === 'undefined') return;
    unlockBound = true;
    const unlock = () => {
      if (gamePaused) return;
      const c = ensureContext();
      if (c && c.state === 'running') {
        onAudioUnlocked();
      }
    };
    ['pointerdown', 'keydown', 'click', 'touchstart'].forEach((evt) => {
      window.addEventListener(evt, unlock, { capture: true, passive: true });
    });
  }

  function ensureContext() {
    bindUnlockListeners();
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.92;
      masterGain.connect(ctx.destination);

      musicMuteGain = ctx.createGain();
      musicMuteGain.gain.value = musicMuted ? 0 : 0.82;
      musicMuteGain.connect(masterGain);

      // Classic music bus (used by pure 'flute' & '8bit' modes + solo flute spotlights)
      musicGain = ctx.createGain();
      musicGain.gain.value = 1.0;
      musicGain.connect(musicMuteGain);

      // Foreground bus (crisp, immediate 8-bit lead, punchy bass & tight percussion)
      musicFgGain = ctx.createGain();
      musicFgGain.gain.value = 1.0;
      musicFgGain.connect(musicMuteGain);

      // Background bus (warm, recessed cathedral flute register, harmonies & lute)
      musicBgGain = ctx.createGain();
      musicBgGain.gain.value = 0.88;
      const bgLp = ctx.createBiquadFilter();
      bgLp.type = 'lowpass';
      bgLp.frequency.value = 1750;
      const bgDry = ctx.createGain();
      bgDry.gain.value = 0.6;
      musicBgGain.connect(bgLp);
      bgLp.connect(bgDry);
      bgDry.connect(musicMuteGain);

      // Subtle filtered stone-cathedral reverb send for music (high-passed so bass/kick stay punchy)
      const mRevHp = ctx.createBiquadFilter();
      mRevHp.type = 'highpass';
      mRevHp.frequency.value = 260;
      const mRevLp = ctx.createBiquadFilter();
      mRevLp.type = 'lowpass';
      mRevLp.frequency.value = 1650;
      const mRevWet = ctx.createGain();
      mRevWet.gain.value = 0.24;
      const md1 = ctx.createDelay(0.5);
      md1.delayTime.value = 0.067;
      const md2 = ctx.createDelay(0.5);
      md2.delayTime.value = 0.113;
      const mfb1 = ctx.createGain();
      mfb1.gain.value = 0.36;
      const mfb2 = ctx.createGain();
      mfb2.gain.value = 0.34;
      musicGain.connect(mRevHp);
      const fgRevSend = ctx.createGain();
      fgRevSend.gain.value = 0.12;
      musicFgGain.connect(fgRevSend);
      fgRevSend.connect(mRevHp);
      const bgRevSend = ctx.createGain();
      bgRevSend.gain.value = 0.68;
      bgLp.connect(bgRevSend);
      bgRevSend.connect(mRevHp);
      mRevHp.connect(md1);
      mRevHp.connect(md2);
      md1.connect(mRevLp);
      md2.connect(mRevLp);
      mRevLp.connect(mRevWet);
      mRevWet.connect(musicMuteGain);
      md1.connect(mfb1);
      mfb1.connect(md2);
      md2.connect(mfb2);
      mfb2.connect(md1);

      sfxGain = ctx.createGain();
      sfxGain.gain.value = sfxMuted ? 0 : 0.62;
      sfxGain.connect(masterGain);

      // Filtered stereo-like dual-tap stone cathedral reverb bus for sacred bell tails
      reverbSend = ctx.createGain();
      reverbSend.gain.value = 0.55;
      const revWet = ctx.createGain();
      revWet.gain.value = 0.44;
      const revLp = ctx.createBiquadFilter();
      revLp.type = 'lowpass';
      revLp.frequency.value = 880;
      const d1 = ctx.createDelay(0.5);
      d1.delayTime.value = 0.089;
      const d2 = ctx.createDelay(0.5);
      d2.delayTime.value = 0.143;
      const fb1 = ctx.createGain();
      fb1.gain.value = 0.46;
      const fb2 = ctx.createGain();
      fb2.gain.value = 0.44;
      reverbSend.connect(d1);
      reverbSend.connect(d2);
      d1.connect(revLp);
      d2.connect(revLp);
      revLp.connect(revWet);
      revWet.connect(sfxGain);
      d1.connect(fb1);
      fb1.connect(d2);
      d2.connect(fb2);
      fb2.connect(d1);

      // Pre-build 1.2s white/pink noise buffer for percussive & shatter effects
      const sr = ctx.sampleRate;
      noiseBuf = ctx.createBuffer(1, Math.floor(sr * 1.2), sr);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    if (ctx && ctx.state === 'suspended' && !gamePaused) {
      ctx.resume().then(onAudioUnlocked).catch(() => {});
    }
    return ctx;
  }

  function midiToFreq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }

  function playTone(dest, freq, dur, type = 'square', gainVal = 0.14, slideTo = null, filterHz = null, delay = 0) {
    if (gamePaused) return;
    const c = ensureContext();
    if (!c || !dest) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(25, freq), now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(25, slideTo), now + dur);
    }

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainVal, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    if (filterHz) {
      const filt = c.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(filterHz, now);
      osc.connect(filt);
      filt.connect(g);
    } else {
      osc.connect(g);
    }
    g.connect(dest);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function playNoise(dest, dur, filterType = 'bandpass', filterHz = 1800, gainVal = 0.18, delay = 0) {
    if (gamePaused) return;
    const c = ensureContext();
    if (!c || !dest || !noiseBuf) return;
    const now = c.currentTime + delay;
    const src = c.createBufferSource();
    src.buffer = noiseBuf;

    const filt = c.createBiquadFilter();
    filt.type = filterType;
    filt.frequency.setValueAtTime(filterHz, now);

    const g = c.createGain();
    g.gain.setValueAtTime(gainVal, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(filt);
    filt.connect(g);
    g.connect(dest);
    src.start(now);
    src.stop(now + dur + 0.02);
  }

  // Mild wooden flute / alto recorder synthesis (warm sine + triangle, breath swell, gentle vibrato)
  function playMildFlute(dest, freq, dur, gainVal = 0.14, isHarmony = false) {
    if (gamePaused) return;
    const c = ensureContext();
    if (!c || !dest) return;
    const now = c.currentTime;
    const safeDur = Math.max(0.08, dur);

    const osc1 = c.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(Math.max(40, freq), now);

    const osc2 = c.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(Math.max(40, freq), now);

    const osc3 = c.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(Math.max(80, freq * 2), now);

    if (safeDur > 0.16) {
      const lfo = c.createOscillator();
      const lfoGain = c.createGain();
      lfo.frequency.value = isHarmony ? 4.6 : 5.1;
      lfoGain.gain.setValueAtTime(0, now);
      lfoGain.gain.linearRampToValueAtTime(freq * 0.0042, now + Math.min(0.22, safeDur * 0.6));
      lfo.connect(lfoGain);
      lfoGain.connect(osc1.frequency);
      lfoGain.connect(osc2.frequency);
      lfo.start(now);
      lfo.stop(now + safeDur + 0.05);
    }

    const g1 = c.createGain();
    g1.gain.value = 0.72;
    const g2 = c.createGain();
    g2.gain.value = 0.24;
    const g3 = c.createGain();
    g3.gain.value = isHarmony ? 0.035 : 0.07;

    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(isHarmony ? 1450 : 1850, now);

    const env = c.createGain();
    const atk = isHarmony ? 0.044 : 0.036;
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainVal, now + atk);
    env.gain.setValueAtTime(gainVal * 0.88, now + Math.max(atk + 0.02, safeDur * 0.72));
    env.gain.exponentialRampToValueAtTime(0.0001, now + safeDur + 0.04);

    osc1.connect(g1);
    g1.connect(lp);
    osc2.connect(g2);
    g2.connect(lp);
    osc3.connect(g3);
    g3.connect(lp);
    lp.connect(env);
    env.connect(dest);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);
    osc1.stop(now + safeDur + 0.06);
    osc2.stop(now + safeDur + 0.06);
    osc3.stop(now + safeDur + 0.06);

    if (noiseBuf) {
      const src = c.createBufferSource();
      src.buffer = noiseBuf;
      const bp = c.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(Math.min(2600, Math.max(400, freq * 2.8)), now);
      bp.Q.value = 2.4;
      const ng = c.createGain();
      ng.gain.setValueAtTime(0.0001, now);
      ng.gain.linearRampToValueAtTime(isHarmony ? 0.008 : 0.017, now + 0.018);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
      src.connect(bp);
      bp.connect(ng);
      ng.connect(dest);
      src.start(now);
      src.stop(now + 0.1);
    }
  }

  // Soft plucked medieval lute / gut-string harp
  function playLutePluck(dest, freq, dur, gainVal = 0.068) {
    if (gamePaused) return;
    const c = ensureContext();
    if (!c || !dest) return;
    const now = c.currentTime;
    const safeDur = Math.max(0.08, dur);
    const osc = c.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(Math.max(40, freq), now);

    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.min(2200, Math.max(500, freq * 4.2)), now);
    lp.frequency.exponentialRampToValueAtTime(Math.max(360, freq * 1.35), now + safeDur * 0.8);

    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainVal, now + 0.007);
    g.gain.exponentialRampToValueAtTime(0.0001, now + safeDur);

    osc.connect(lp);
    lp.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + safeDur + 0.03);
  }

  // ==========================================================================
  // 18+ MULTI-LAYERED SOUND EFFECTS
  // ==========================================================================
  const sfx = {
    bellToll(pitch = 146.83) {
      if (sfxMuted) return;
      ensureContext();
      // Inharmonic metallic kirk bell partials
      playTone(sfxGain, pitch, 1.45, 'triangle', 0.22);
      playTone(sfxGain, pitch * 2.0, 1.15, 'sine', 0.14);
      playTone(sfxGain, pitch * 2.42, 0.85, 'sine', 0.11);
      playTone(sfxGain, pitch * 3.05, 0.65, 'triangle', 0.07);
    },

    footstep() {
      if (sfxMuted) return;
      ensureContext();
      playNoise(sfxGain, 0.045, 'lowpass', 520, 0.09);
      playTone(sfxGain, 95, 0.04, 'triangle', 0.05, 60);
    },

    heavyDoorClose() {
      if (sfxMuted) return;
      ensureContext();
      // Heavy cathedral oak swing creak -> resonant slam -> iron latch clunk
      playTone(sfxGain, 155, 0.28, 'sawtooth', 0.065, 112, 460, 0.0);
      playNoise(sfxGain, 0.24, 'bandpass', 420, 0.075, 0.02);
      // Heavy oak boom/thud
      playTone(sfxGain, 84, 0.42, 'sine', 0.26, 30, null, 0.26);
      playTone(sfxGain, 118, 0.24, 'triangle', 0.16, 44, 320, 0.26);
      playNoise(sfxGain, 0.28, 'lowpass', 360, 0.24, 0.26);
      // Heavy iron bar / latch lock
      playNoise(sfxGain, 0.06, 'bandpass', 1800, 0.12, 0.44);
      playTone(sfxGain, 260, 0.09, 'square', 0.07, 140, 1100, 0.44);
    },

    jump() {
      if (sfxMuted) return;
      ensureContext();
      playTone(sfxGain, 240, 0.14, 'square', 0.11, 560, 2200);
      playTone(sfxGain, 360, 0.11, 'triangle', 0.08, 740);
    },

    doubleJump() {
      if (sfxMuted) return;
      ensureContext();
      // Angelic "Leap of Faith" harp shimmer
      [587.33, 783.99, 1046.5].forEach((f, idx) => {
        playTone(sfxGain, f, 0.18, 'triangle', 0.11, f * 1.12, null, idx * 0.032);
      });
    },

    throwCrucifix() {
      if (sfxMuted) return;
      ensureContext();
      playTone(sfxGain, 760, 0.09, 'square', 0.09, 340, 2800);
      playTone(sfxGain, 1140, 0.07, 'triangle', 0.07, 520);
    },

    throwHolyWater() {
      if (sfxMuted) return;
      ensureContext();
      playTone(sfxGain, 420, 0.12, 'sine', 0.1, 680);
      playNoise(sfxGain, 0.07, 'highpass', 2400, 0.07);
    },

    holyWaterShatter() {
      if (sfxMuted) return;
      ensureContext();
      // Glass burst + blue sacred flame ignition
      playNoise(sfxGain, 0.18, 'highpass', 3200, 0.24);
      [1480, 1980, 2640].forEach((f, idx) => {
        playTone(sfxGain, f, 0.07, 'triangle', 0.08, f * 0.8, null, idx * 0.02);
      });
      playNoise(sfxGain, 0.42, 'bandpass', 850, 0.14, 0.05);
    },

    throwSword() {
      if (sfxMuted) return;
      ensureContext();
      // Crisp steel sword slash + consecrated chime
      playNoise(sfxGain, 0.12, 'highpass', 2400, 0.12);
      playTone(sfxGain, 540, 0.14, 'sawtooth', 0.11, 920);
      playTone(sfxGain, 1080, 0.11, 'sine', 0.06, 660, null, 0.03);
    },

    throwDaggers() {
      if (sfxMuted) return;
      ensureContext();
      playNoise(sfxGain, 0.06, 'highpass', 3600, 0.15);
      playTone(sfxGain, 1280, 0.06, 'sawtooth', 0.07, 640, 3200);
      playTone(sfxGain, 1420, 0.06, 'sawtooth', 0.06, 720, 3200, 0.035);
    },

    smite() {
      if (sfxMuted) return;
      const c = ensureContext();
      if (!c) return;
      // Heavy, cavernous cast-bronze church bell toll ("For Whom the Bell Tolls" style)
      const bellBus = c.createGain();
      bellBus.gain.value = 0.92;
      bellBus.connect(sfxGain);
      if (reverbSend) bellBus.connect(reverbSend);

      const base = 123.47; // B2 deep doom-bronze church bell fundamental
      playNoise(bellBus, 0.045, 'bandpass', 1850, 0.20); // iron clapper strike transient
      playTone(bellBus, base * 0.5, 4.6, 'sine', 0.24);
      playTone(bellBus, base, 4.2, 'triangle', 0.26, null, 1800);
      playTone(bellBus, base, 4.3, 'sine', 0.20);
      playTone(bellBus, base * 1.189, 3.4, 'sine', 0.14); // dark minor-third bell tierce
      playTone(bellBus, base * 1.5, 2.9, 'sine', 0.11);   // quint
      playTone(bellBus, base * 2.0, 2.8, 'triangle', 0.16, null, 2400);
      playTone(bellBus, base * 2.008, 2.7, 'sine', 0.11); // slight bronze detune shimmer
      playTone(bellBus, base * 2.41, 1.8, 'sine', 0.085); // metallic bell partial
      playTone(bellBus, base * 3.01, 1.35, 'sine', 0.065);
      playTone(bellBus, base * 4.07, 0.65, 'sine', 0.045);
    },

    zombieGroan() {
      if (!canPlayCue('ambient_voice', 2200) || !canPlayCue('zombie', 3400)) return;
      ensureContext();
      const jitter = 0.92 + Math.random() * 0.16;
      playTone(sfxGain, 112 * jitter, 0.34, 'sawtooth', 0.075, 74 * jitter, 380);
      playTone(sfxGain, 118 * jitter, 0.32, 'triangle', 0.055, 78 * jitter, 340);
    },

    skeletonRattle() {
      if (!canPlayCue('skeleton', 420)) return;
      ensureContext();
      [0, 0.045, 0.09].forEach((d, idx) => {
        playNoise(sfxGain, 0.036, 'bandpass', 2500 + idx * 420, 0.09, d);
        playTone(sfxGain, 920 + idx * 120, 0.03, 'square', 0.042, 600, 2200, d);
      });
    },

    crowCaw() {
      if (!canPlayCue('ambient_voice', 2200) || !canPlayCue('crow', 3200)) return;
      ensureContext();
      const j = 0.94 + Math.random() * 0.12;
      playTone(sfxGain, 720 * j, 0.13, 'sawtooth', 0.135, 510 * j, 1750);
      playTone(sfxGain, 690 * j, 0.15, 'sawtooth', 0.115, 450 * j, 1650, 0.14);
    },

    batScreech() {
      if (!canPlayCue('ambient_voice', 2200) || !canPlayCue('bat', 3200)) return;
      ensureContext();
      const j = 0.93 + Math.random() * 0.14;
      playTone(sfxGain, 1950 * j, 0.048, 'sine', 0.045, 1380 * j);
      playTone(sfxGain, 2120 * j, 0.045, 'sine', 0.04, 1460 * j, null, 0.07);
    },

    harpyShriek() {
      if (!canPlayCue('ambient_voice', 2200) || !canPlayCue('harpy', 3400)) return;
      ensureContext();
      const j = 0.95 + Math.random() * 0.1;
      playTone(sfxGain, 860 * j, 0.15, 'triangle', 0.055, 590 * j, 1600);
      playNoise(sfxGain, 0.11, 'bandpass', 1500, 0.038, 0.02);
    },

    gargoyleStone() {
      if (!canPlayCue('ambient_voice', 2200) || !canPlayCue('gargoyle', 3400)) return;
      ensureContext();
      playNoise(sfxGain, 0.13, 'lowpass', 620, 0.065);
      playTone(sfxGain, 175, 0.11, 'triangle', 0.05, 118, 460);
    },

    wispWhisper() {
      if (!canPlayCue('ambient_voice', 2200) || !canPlayCue('wisp', 3800)) return;
      ensureContext();
      const j = 0.95 + Math.random() * 0.1;
      playTone(sfxGain, 540 * j, 0.24, 'sine', 0.04, 485 * j);
      playNoise(sfxGain, 0.18, 'bandpass', 1400, 0.028, 0.03);
    },

    houndSnarl() {
      if (!canPlayCue('hound', 900)) return;
      ensureContext();
      playNoise(sfxGain, 0.09, 'bandpass', 980, 0.065);
      playTone(sfxGain, 170, 0.12, 'sawtooth', 0.075, 96, 520);
    },

    apothecaryThrow() {
      if (!canPlayCue('apothecary', 320)) return;
      ensureContext();
      playNoise(sfxGain, 0.09, 'bandpass', 1200, 0.065);
      playTone(sfxGain, 340, 0.09, 'triangle', 0.045, 210, 1200);
    },

    cultCast() {
      if (!canPlayCue('cult_cast', 350)) return;
      ensureContext();
      playTone(sfxGain, 390, 0.15, 'triangle', 0.052, 245, 1100);
      playNoise(sfxGain, 0.1, 'bandpass', 950, 0.036, 0.02);
    },

    musketShot() {
      if (!canPlayCue('musket', 280)) return;
      ensureContext();
      playNoise(sfxGain, 0.12, 'bandpass', 1450, 0.11);
      playTone(sfxGain, 145, 0.1, 'triangle', 0.09, 52, 680);
    },

    golemSmash() {
      if (!canPlayCue('golem', 400)) return;
      ensureContext();
      playTone(sfxGain, 88, 0.22, 'sine', 0.18, 34);
      playNoise(sfxGain, 0.2, 'lowpass', 520, 0.16);
    },

    enemySwordSlash() {
      if (!canPlayCue('enemy_slash', 260)) return;
      ensureContext();
      playNoise(sfxGain, 0.095, 'highpass', 2000, 0.07);
      playTone(sfxGain, 420, 0.1, 'sawtooth', 0.05, 680, 1400);
    },

    hit() {
      if (sfxMuted) return;
      ensureContext();
      playNoise(sfxGain, 0.06, 'bandpass', 1400, 0.16);
      playTone(sfxGain, 190, 0.08, 'sawtooth', 0.13, 85, 1100);
    },

    kill(kind = 'flesh') {
      if (sfxMuted) return;
      ensureContext();
      if (kind === 'bone') {
        playNoise(sfxGain, 0.12, 'bandpass', 2100, 0.14);
        playTone(sfxGain, 320, 0.13, 'square', 0.07, 110, 1300);
      } else if (kind === 'spectral') {
        playNoise(sfxGain, 0.18, 'bandpass', 1500, 0.1);
        playTone(sfxGain, 460, 0.18, 'sine', 0.07, 190);
      } else if (kind === 'stone') {
        playNoise(sfxGain, 0.16, 'lowpass', 700, 0.17);
        playTone(sfxGain, 150, 0.16, 'triangle', 0.1, 55, 600);
      } else {
        playNoise(sfxGain, 0.14, 'lowpass', 950, 0.2);
        playTone(sfxGain, 260, 0.16, 'square', 0.11, 70, 1500);
      }
    },

    bossSlam() {
      if (sfxMuted) return;
      ensureContext();
      playTone(sfxGain, 105, 0.34, 'sine', 0.28, 38);
      playNoise(sfxGain, 0.28, 'lowpass', 650, 0.28);
      sfx.bellToll(130.81);
    },

    armorBreak() {
      if (sfxMuted) return;
      ensureContext();
      playNoise(sfxGain, 0.28, 'bandpass', 2200, 0.24);
      [520, 390, 260, 140].forEach((f, idx) => {
        playTone(sfxGain, f, 0.1, 'sawtooth', 0.12, f * 0.7, 2200, idx * 0.06);
      });
    },

    chest() {
      if (sfxMuted) return;
      ensureContext();
      [587.33, 739.99, 880.0, 1174.66].forEach((f, idx) => {
        playTone(sfxGain, f, 0.16, 'triangle', 0.13, null, null, idx * 0.085);
      });
    },

    soulCollect(chargeRatio = 0.05) {
      if (sfxMuted) return;
      ensureContext();
      const ratio = Math.max(0, Math.min(1, chargeRatio));
      // Smooth 1-octave ascending pitch (A4 -> A5) so each soul signals progress toward full
      const baseFreq = 440 * Math.pow(2, ratio);
      playTone(sfxGain, baseFreq, 0.12, 'triangle', 0.12, baseFreq * 1.06);
      playTone(sfxGain, baseFreq * 1.5, 0.09, 'sine', 0.075, null, null, 0.025);
    },

    smiteReady() {
      if (sfxMuted) return;
      ensureContext();
      // Distinct bright sacred bell-chime fanfare notifying the player Spirit Smite is full
      [587.33, 880.0, 1174.66, 1760.0].forEach((f, idx) => {
        playTone(sfxGain, f, 0.24, 'triangle', 0.14, null, 3400, idx * 0.055);
        playTone(sfxGain, f * 2, 0.16, 'sine', 0.06, null, null, idx * 0.055);
      });
    },

    chestTrap() {
      if (sfxMuted) return;
      ensureContext();
      // Sharp iron jaw snap + descending cursed tritone + hollow thud
      playNoise(sfxGain, 0.14, 'bandpass', 2400, 0.25);
      playTone(sfxGain, 94, 0.22, 'triangle', 0.2, 46);
      playTone(sfxGain, 311.13, 0.28, 'sawtooth', 0.14, 146.83, 1300, 0.02);
      playTone(sfxGain, 220.0, 0.34, 'sawtooth', 0.13, 98.0, 950, 0.06);
      playNoise(sfxGain, 0.28, 'highpass', 1900, 0.1, 0.08);
    },

    bossDefeat() {
      if (sfxMuted) return;
      ensureContext();
      [587.33, 659.25, 783.99, 880.0, 1174.66].forEach((f, idx) => {
        playTone(sfxGain, f, 0.28, 'square', 0.11, null, 2800, idx * 0.11);
      });
      sfx.bellToll(293.66);
    },

    deathMelody() {
      if (sfxMuted) return;
      ensureContext();
      // Randomly play 1 of 3 mournful medieval requiems on each death
      const requiems = [
        // 1) "Miserere of St. Cuthbert": Phrygian pipe organ drone & weeping flute
        () => {
          playTone(sfxGain, midiToFreq(50), 1.95, 'sawtooth', 0.095, null, 420, 0.0);
          playTone(sfxGain, midiToFreq(57), 1.95, 'triangle', 0.085, null, 620, 0.0);
          [
            [74, 0.04, 0.24],
            [75, 0.28, 0.26],
            [74, 0.54, 0.24],
            [72, 0.78, 0.28],
            [70, 1.06, 0.30],
            [69, 1.36, 0.72]
          ].forEach(([m, del, dur]) => {
            playTone(sfxGain, midiToFreq(m), dur, 'triangle', 0.14, null, 1350, del);
            playTone(sfxGain, midiToFreq(m - 12), dur, 'sawtooth', 0.055, null, 750, del);
          });
          playTone(sfxGain, midiToFreq(81), 0.45, 'sine', 0.065, null, 2200, 1.5);
        },
        // 2) "Broken Rosary": Plucked D-minor medieval lute & weeping recorder
        () => {
          [
            [50, 0.0, 0.7], [57, 0.1, 0.6], [62, 0.2, 0.55], [65, 0.3, 0.55],
            [46, 0.75, 0.65], [53, 0.85, 0.55], [58, 0.95, 0.55],
            [45, 1.35, 0.75], [52, 1.45, 0.7], [57, 1.55, 0.7]
          ].forEach(([m, del, dur]) => {
            playTone(sfxGain, midiToFreq(m), dur, 'sawtooth', 0.085, null, 1100, del);
          });
          [
            [77, 0.36, 0.32],
            [76, 0.68, 0.22],
            [74, 0.9, 0.32],
            [72, 1.22, 0.18],
            [70, 1.4, 0.24],
            [69, 1.64, 0.62]
          ].forEach(([m, del, dur]) => {
            playTone(sfxGain, midiToFreq(m), dur, 'triangle', 0.145, null, 1600, del);
          });
          playTone(sfxGain, 146.83, 0.9, 'sine', 0.11, null, 900, 1.38);
        },
        // 3) "Chant of the Fallen Borderland": Funeral kirk chime & Scottish elegy
        () => {
          [0.0, 0.95].forEach((del) => {
            playTone(sfxGain, 146.83, 0.9, 'triangle', 0.13, null, 1100, del);
            playTone(sfxGain, 293.66, 0.65, 'sine', 0.07, null, 1600, del);
          });
          playTone(sfxGain, midiToFreq(50), 2.1, 'sawtooth', 0.07, null, 380, 0.05);
          playTone(sfxGain, midiToFreq(53), 2.0, 'triangle', 0.07, null, 520, 0.12);
          [
            [81, 0.12, 0.3, null],
            [79, 0.42, 0.24, null],
            [77, 0.66, 0.34, null],
            [76, 1.0, 0.24, null],
            [74, 1.24, 0.28, 73],
            [74, 1.54, 0.68, null]
          ].forEach(([m, del, dur, sl]) => {
            playTone(sfxGain, midiToFreq(m), dur, 'triangle', 0.14, sl ? midiToFreq(sl) : null, 1450, del);
            playTone(sfxGain, midiToFreq(m - 12), dur, 'sine', 0.06, sl ? midiToFreq(sl - 12) : null, 900, del);
          });
        }
      ];
      requiems[Math.floor(Math.random() * requiems.length)]();
    }
  };

  // ==========================================================================
  // 6-STAGE STORY-MATCHED PROCEDURAL SOUNDTRACK + BOSS THEME
  // ==========================================================================
  const STAGE1_TRACK = {
    stepMs: 114, // Stage I: St. Cuthbert's Kirk — D minor midnight pipe organ / mild flute
    fluteStepMs: 128,
    leadWave: 'sawtooth',
    arpWave: 'square',
    bellPitch: 146.83,
    lead: [
      62, 0, 69, 0, 70, 0, 69, 65, 64, 0, 62, 0, 61, 0, 64, 0,
      62, 0, 69, 0, 74, 0, 72, 70, 69, 0, 67, 65, 64, 0, 61, 0,
      65, 0, 72, 0, 74, 0, 72, 70, 69, 0, 65, 0, 64, 0, 67, 0,
      69, 0, 70, 69, 67, 0, 65, 64, 62, 0, 61, 0, 62, 0, 0, 0
    ],
    harmony: [
      57, 0, 65, 0, 65, 0, 64, 62, 61, 0, 57, 0, 57, 0, 61, 0,
      57, 0, 65, 0, 69, 0, 67, 65, 65, 0, 64, 62, 61, 0, 57, 0,
      60, 0, 69, 0, 70, 0, 69, 67, 65, 0, 62, 0, 60, 0, 64, 0,
      65, 0, 67, 65, 64, 0, 61, 61, 57, 0, 57, 0, 57, 0, 0, 0
    ],
    bass: [
      38, 0, 50, 0, 38, 0, 50, 0, 37, 0, 49, 0, 37, 0, 49, 0,
      38, 0, 50, 0, 38, 0, 50, 0, 33, 0, 45, 0, 37, 0, 49, 0,
      41, 0, 53, 0, 41, 0, 53, 0, 38, 0, 50, 0, 40, 0, 52, 0,
      45, 0, 57, 0, 43, 0, 55, 0, 38, 0, 45, 0, 38, 0, 0, 0
    ],
    arp: [
      57, 62, 65, 62, 57, 62, 65, 62, 55, 61, 64, 61, 55, 61, 64, 61,
      57, 62, 65, 62, 58, 62, 67, 62, 57, 61, 64, 61, 57, 61, 64, 61,
      60, 65, 69, 65, 58, 62, 67, 62, 57, 62, 65, 62, 55, 60, 64, 60,
      57, 61, 64, 61, 55, 58, 62, 58, 57, 62, 65, 62, 57, 62, 65, 62
    ],
    leadB: [
      69, 0, 74, 0, 76, 0, 74, 72, 70, 0, 69, 0, 67, 0, 69, 0,
      70, 0, 72, 74, 76, 0, 77, 76, 74, 0, 72, 70, 69, 0, 64, 0,
      65, 67, 69, 0, 70, 0, 69, 67, 65, 0, 64, 0, 62, 0, 64, 0,
      65, 0, 69, 0, 73, 0, 74, 76, 74, 0, 69, 0, 62, 0, 0, 0
    ],
    bassB: [
      38, 0, 50, 0, 41, 0, 53, 0, 43, 0, 55, 0, 38, 0, 50, 0,
      46, 0, 58, 0, 45, 0, 57, 0, 43, 0, 55, 0, 45, 0, 57, 0,
      41, 0, 53, 0, 43, 0, 55, 0, 38, 0, 50, 0, 40, 0, 52, 0,
      41, 0, 53, 0, 45, 0, 57, 0, 38, 0, 45, 0, 38, 0, 0, 0
    ],
    arpB: [
      62, 65, 69, 65, 60, 65, 69, 65, 58, 62, 67, 62, 57, 62, 65, 62,
      58, 62, 65, 62, 57, 60, 64, 60, 58, 62, 67, 62, 57, 61, 64, 61,
      60, 65, 69, 65, 58, 62, 67, 62, 57, 62, 65, 62, 55, 60, 64, 60,
      57, 60, 65, 60, 57, 61, 64, 61, 57, 62, 65, 62, 57, 62, 69, 62
    ]
  };

  const TRACKS = {
    prologue_heroic: {
      // Solemn D-Minor / Dorian Sacred March (serious & duty-bound charge against the plague)
      stepMs: 138,
      leadWave: 'triangle',
      arpWave: 'sine',
      bellPitch: 146.83,
      lead: [
        62, 0, 65, 0, 69, 0, 67, 65, 64, 0, 62, 0, 57, 0, 62, 0,
        65, 0, 69, 0, 70, 0, 69, 67, 65, 0, 64, 61, 62, 0, 0, 0
      ],
      bass: [
        38, 0, 50, 0, 38, 0, 50, 0, 41, 0, 53, 0, 33, 0, 45, 0,
        34, 0, 46, 0, 43, 0, 55, 0, 33, 0, 45, 0, 38, 0, 50, 0
      ],
      arp: [
        50, 57, 62, 57, 53, 57, 62, 57, 53, 57, 60, 57, 45, 52, 57, 52,
        46, 53, 58, 53, 43, 50, 55, 50, 45, 52, 57, 52, 50, 53, 57, 53
      ],
      leadB: [
        69, 0, 72, 0, 74, 0, 72, 70, 69, 0, 67, 65, 64, 0, 69, 0,
        70, 0, 69, 67, 65, 0, 64, 62, 60, 0, 61, 0, 62, 0, 0, 0
      ],
      bassB: [
        38, 0, 50, 0, 41, 0, 53, 0, 36, 0, 48, 0, 33, 0, 45, 0,
        34, 0, 46, 0, 38, 0, 50, 0, 33, 0, 45, 0, 38, 0, 50, 0
      ],
      arpB: [
        50, 57, 62, 57, 53, 57, 60, 57, 48, 55, 60, 55, 45, 52, 57, 52,
        46, 53, 58, 53, 50, 53, 57, 53, 45, 52, 57, 52, 50, 53, 57, 53
      ]
    },
    prologue_dark: {
      // Sinister D-Phrygian / Diminished Treachery Theme (after doors seal)
      stepMs: 146,
      leadWave: 'sawtooth',
      arpWave: 'triangle',
      bellPitch: 138.59,
      lead: [
        62, 0, 63, 0, 62, 0, 56, 0, 57, 0, 62, 63, 61, 0, 0, 0,
        65, 0, 63, 62, 61, 0, 56, 0, 58, 0, 57, 55, 50, 0, 0, 0
      ],
      bass: [
        38, 0, 0, 0, 38, 0, 44, 0, 38, 0, 0, 0, 37, 0, 43, 0,
        41, 0, 0, 0, 37, 0, 44, 0, 34, 0, 33, 0, 38, 0, 0, 0
      ],
      arp: [
        50, 53, 56, 53, 50, 53, 56, 53, 50, 57, 62, 57, 49, 55, 61, 55,
        53, 56, 62, 56, 49, 55, 61, 55, 46, 50, 55, 50, 50, 53, 57, 53
      ],
      leadB: [
        62, 0, 68, 0, 67, 65, 63, 0, 62, 0, 61, 0, 62, 0, 0, 0,
        69, 0, 68, 65, 63, 0, 62, 61, 58, 57, 56, 55, 50, 0, 0, 0
      ],
      bassB: [
        38, 0, 44, 0, 39, 0, 45, 0, 38, 0, 37, 0, 38, 0, 0, 0,
        45, 0, 44, 0, 41, 0, 37, 0, 34, 0, 33, 0, 38, 0, 0, 0
      ],
      arpB: [
        50, 56, 62, 56, 51, 55, 63, 55, 50, 55, 61, 55, 50, 53, 57, 53,
        57, 61, 65, 61, 53, 56, 61, 56, 46, 50, 55, 50, 50, 53, 57, 53
      ]
    },
    title: {
      // Main Screen Theme: Medieval D-Dorian Lute & Cathedral Flute/Harp Ballad
      stepMs: 148,
      fluteStepMs: 156,
      leadWave: 'triangle',
      arpWave: 'sine',
      bellPitch: 146.83,
      lead: [
        62, 0, 69, 0, 67, 65, 64, 0, 62, 0, 65, 67, 69, 0, 0, 0,
        72, 0, 71, 69, 67, 0, 65, 64, 62, 0, 64, 62, 60, 0, 62, 0
      ],
      harmony: [
        57, 0, 65, 0, 64, 62, 60, 0, 57, 0, 62, 64, 65, 0, 0, 0,
        67, 0, 67, 65, 64, 0, 62, 60, 57, 0, 60, 57, 55, 0, 57, 0
      ],
      bass: [
        38, 0, 45, 0, 38, 0, 45, 0, 38, 0, 45, 0, 38, 0, 45, 0,
        36, 0, 43, 0, 38, 0, 45, 0, 33, 0, 40, 0, 38, 0, 45, 0
      ],
      arp: [
        50, 57, 62, 57, 50, 57, 62, 57, 50, 57, 62, 57, 50, 57, 62, 57,
        48, 55, 60, 55, 50, 57, 62, 57, 45, 52, 57, 52, 50, 57, 62, 57
      ],
      leadB: [
        69, 0, 72, 0, 74, 0, 72, 71, 69, 0, 67, 65, 64, 0, 62, 0,
        65, 0, 67, 69, 71, 0, 69, 67, 65, 64, 62, 60, 62, 0, 0, 0
      ],
      harmonyB: [
        65, 0, 69, 0, 71, 0, 69, 67, 65, 0, 64, 62, 60, 0, 57, 0,
        60, 0, 64, 65, 67, 0, 65, 64, 62, 60, 57, 55, 57, 0, 0, 0
      ],
      bassB: [
        41, 0, 48, 0, 43, 0, 50, 0, 38, 0, 45, 0, 36, 0, 43, 0,
        41, 0, 48, 0, 43, 0, 50, 0, 33, 0, 40, 0, 38, 0, 45, 0
      ],
      arpB: [
        53, 60, 65, 60, 55, 62, 67, 62, 50, 57, 62, 57, 48, 55, 60, 55,
        53, 60, 65, 60, 55, 62, 67, 62, 45, 52, 57, 52, 50, 57, 62, 57
      ]
    },
    kirk: STAGE1_TRACK,
    stage1: STAGE1_TRACK,
    stage2: {
      // Stage II: Plagued Crossmoor — Urgent E minor burning village march
      stepMs: 106,
      leadWave: 'square',
      arpWave: 'sawtooth',
      bellPitch: 164.81,
      lead: [
        64, 64, 67, 0, 71, 0, 72, 71, 69, 0, 67, 66, 64, 0, 63, 0,
        64, 67, 71, 0, 76, 0, 74, 72, 71, 69, 67, 66, 64, 0, 0, 0
      ],
      bass: [
        40, 52, 40, 52, 40, 52, 40, 52, 38, 50, 38, 50, 39, 51, 39, 51,
        40, 52, 40, 52, 36, 48, 36, 48, 35, 47, 39, 51, 40, 47, 40, 0
      ],
      arp: [
        52, 55, 59, 55, 52, 55, 59, 55, 50, 54, 57, 54, 51, 54, 59, 54,
        52, 55, 59, 55, 48, 52, 55, 52, 47, 51, 54, 51, 52, 55, 59, 55
      ],
      leadB: [
        71, 71, 74, 0, 76, 0, 74, 72, 71, 0, 69, 67, 66, 0, 64, 0,
        67, 69, 71, 0, 74, 76, 79, 0, 78, 76, 74, 71, 72, 71, 64, 0
      ],
      bassB: [
        43, 55, 43, 55, 40, 52, 40, 52, 38, 50, 38, 50, 39, 51, 39, 51,
        43, 55, 43, 55, 45, 57, 45, 57, 47, 59, 39, 51, 40, 47, 40, 0
      ],
      arpB: [
        55, 59, 62, 59, 52, 55, 59, 55, 50, 54, 57, 54, 51, 54, 59, 54,
        55, 59, 62, 59, 57, 60, 64, 60, 54, 59, 63, 59, 52, 55, 59, 55
      ]
    },
    stage3: {
      // Stage III: Caledonian Blackwood — Haunting B minor Celtic moorland lament
      stepMs: 144,
      fluteStepMs: 150,
      leadWave: 'triangle',
      arpWave: 'sine',
      bellPitch: 123.47,
      lead: [
        59, 0, 62, 64, 66, 0, 64, 62, 61, 0, 59, 0, 57, 0, 59, 0,
        66, 0, 69, 0, 71, 0, 69, 66, 64, 0, 62, 61, 59, 0, 0, 0
      ],
      harmony: [
        54, 0, 59, 61, 62, 0, 61, 59, 57, 0, 54, 0, 54, 0, 54, 0,
        62, 0, 66, 0, 66, 0, 64, 62, 61, 0, 59, 57, 54, 0, 0, 0
      ],
      bass: [
        35, 0, 42, 0, 35, 0, 42, 0, 33, 0, 40, 0, 35, 0, 42, 0,
        35, 0, 42, 0, 38, 0, 45, 0, 37, 0, 44, 0, 35, 0, 42, 0
      ],
      arp: [
        54, 59, 62, 59, 54, 59, 62, 59, 52, 57, 61, 57, 54, 59, 62, 59,
        54, 59, 66, 59, 57, 62, 66, 62, 56, 61, 64, 61, 54, 59, 62, 59
      ],
      leadB: [
        66, 0, 71, 73, 74, 0, 73, 71, 69, 0, 66, 0, 64, 0, 66, 0,
        67, 0, 69, 71, 74, 0, 73, 71, 69, 67, 66, 64, 59, 0, 0, 0
      ],
      harmonyB: [
        62, 0, 66, 69, 71, 0, 69, 66, 66, 0, 62, 0, 61, 0, 62, 0,
        62, 0, 66, 67, 71, 0, 69, 66, 64, 62, 61, 59, 54, 0, 0, 0
      ],
      bassB: [
        38, 0, 45, 0, 38, 0, 45, 0, 36, 0, 43, 0, 35, 0, 42, 0,
        31, 0, 38, 0, 33, 0, 40, 0, 37, 0, 42, 0, 35, 0, 42, 0
      ],
      arpB: [
        57, 62, 66, 62, 57, 62, 66, 62, 55, 60, 64, 60, 54, 59, 62, 59,
        55, 59, 62, 59, 57, 61, 64, 61, 54, 58, 61, 58, 54, 59, 62, 59
      ]
    },
    stage4: {
      // Stage IV: Storm-Lashed Firth Viaduct — Driving C minor coastal siege
      stepMs: 102,
      leadWave: 'sawtooth',
      arpWave: 'square',
      bellPitch: 130.81,
      lead: [
        60, 0, 67, 67, 68, 0, 67, 63, 62, 0, 60, 62, 63, 0, 59, 0,
        60, 63, 67, 0, 72, 0, 70, 68, 67, 65, 63, 62, 60, 0, 0, 0
      ],
      bass: [
        36, 48, 36, 48, 36, 48, 36, 48, 34, 46, 34, 46, 35, 47, 35, 47,
        36, 48, 36, 48, 32, 44, 32, 44, 34, 46, 35, 47, 36, 43, 36, 0
      ],
      arp: [
        48, 55, 60, 55, 48, 55, 60, 55, 46, 53, 58, 53, 47, 55, 59, 55,
        48, 55, 60, 55, 44, 51, 56, 51, 46, 53, 58, 53, 48, 55, 60, 55
      ],
      leadB: [
        67, 0, 72, 72, 74, 0, 72, 70, 68, 0, 67, 65, 67, 0, 62, 0,
        68, 70, 72, 0, 75, 0, 74, 72, 70, 68, 67, 65, 60, 0, 0, 0
      ],
      bassB: [
        39, 51, 39, 51, 39, 51, 39, 51, 32, 44, 32, 44, 31, 43, 31, 43,
        32, 44, 32, 44, 34, 46, 34, 46, 31, 43, 35, 47, 36, 43, 36, 0
      ],
      arpB: [
        51, 55, 58, 55, 51, 55, 58, 55, 48, 53, 56, 53, 47, 50, 55, 50,
        48, 51, 56, 51, 46, 50, 53, 50, 47, 50, 55, 50, 48, 55, 60, 55
      ]
    },
    stage5: {
      // Stage V: 1689 Old Town Edinburgh — 64-step F# minor Blood-Moon Toccata (call-and-response + Phrygian turn)
      stepMs: 96,
      leadWave: 'sawtooth',
      arpWave: 'triangle',
      bellPitch: 185.0,
      lead: [
        // Phrase 1 (F#m -> Bm): bold cathedral theme with breathing rests
        66, 0, 69, 0, 73, 74, 73, 0, 71, 69, 68, 69, 73, 0, 0, 0,
        // Phrase 2 (E -> C#7 -> F#m): answering run + leading-tone cadence
        68, 71, 76, 74, 73, 0, 71, 69, 68, 66, 65, 68, 66, 0, 61, 0,
        // Phrase 3 (D -> Bm): climbing nocturnal echo
        74, 0, 73, 71, 69, 0, 73, 0, 71, 0, 69, 68, 66, 69, 73, 0,
        // Phrase 4 (G Phrygian -> C#7 -> F#m): urgent blood-moon resolution
        74, 73, 71, 67, 73, 71, 68, 65, 66, 68, 69, 73, 78, 0, 66, 0
      ],
      bass: [
        // Galloping octave pulse with strategic rests and descending root motion
        42, 0, 42, 54, 42, 0, 54, 0, 38, 0, 38, 50, 37, 0, 49, 0,
        40, 0, 52, 40, 37, 0, 49, 0, 41, 49, 41, 53, 42, 0, 37, 0,
        38, 38, 50, 0, 38, 0, 50, 45, 47, 47, 59, 0, 42, 0, 54, 0,
        43, 0, 55, 43, 37, 0, 49, 53, 42, 0, 49, 42, 42, 0, 0, 0
      ],
      arp: [
        54, 57, 61, 0, 54, 61, 57, 0, 50, 54, 57, 62, 49, 53, 56, 0,
        52, 56, 59, 0, 49, 53, 56, 0, 53, 56, 61, 56, 54, 57, 61, 0,
        50, 54, 57, 62, 50, 57, 54, 0, 47, 50, 54, 59, 54, 57, 61, 0,
        55, 59, 62, 0, 49, 53, 56, 61, 54, 57, 61, 66, 61, 0, 54, 0
      ],
      leadB: [
        // Section B: Soaring upper-octave spire refrain & chromatic descent
        73, 0, 76, 0, 78, 76, 74, 73, 71, 0, 74, 0, 73, 71, 69, 68,
        69, 73, 76, 81, 78, 0, 76, 74, 73, 71, 69, 68, 65, 0, 0, 0,
        78, 0, 74, 0, 73, 71, 69, 0, 76, 0, 73, 0, 71, 69, 68, 0,
        74, 73, 71, 69, 68, 65, 68, 73, 78, 0, 76, 73, 78, 0, 0, 0
      ],
      bassB: [
        45, 0, 57, 45, 40, 0, 52, 0, 38, 0, 50, 38, 37, 0, 49, 0,
        45, 0, 57, 45, 38, 0, 50, 0, 37, 49, 41, 53, 42, 0, 0, 0,
        38, 50, 38, 50, 37, 49, 37, 49, 40, 52, 40, 52, 42, 0, 54, 0,
        47, 0, 43, 0, 37, 49, 41, 53, 42, 54, 49, 42, 42, 0, 37, 0
      ],
      arpB: [
        57, 61, 64, 0, 52, 56, 59, 0, 50, 54, 57, 62, 49, 53, 56, 0,
        57, 61, 64, 69, 50, 54, 57, 0, 49, 53, 56, 61, 54, 57, 61, 0,
        50, 54, 57, 0, 49, 53, 56, 0, 52, 56, 59, 0, 54, 57, 61, 0,
        47, 50, 54, 0, 49, 53, 56, 61, 54, 57, 61, 66, 54, 0, 0, 0
      ]
    },
    stage6: {
      // Stage VI: St. Giles Cathedral Bell-Cloister — Urgent D-minor sanctuary toll
      stepMs: 130,
      leadWave: 'square',
      arpWave: 'triangle',
      bellPitch: 146.83,
      lead: [
        62, 0, 69, 0, 65, 67, 69, 0, 70, 0, 69, 67, 65, 0, 64, 0,
        62, 0, 69, 0, 72, 0, 70, 69, 67, 65, 64, 61, 62, 0, 0, 0
      ],
      bass: [
        38, 0, 50, 0, 38, 0, 50, 0, 34, 0, 46, 0, 33, 0, 45, 0,
        38, 0, 50, 0, 36, 0, 48, 0, 34, 0, 33, 45, 38, 0, 50, 0
      ],
      arp: [
        50, 57, 62, 57, 50, 57, 62, 57, 46, 53, 58, 53, 45, 52, 57, 52,
        50, 57, 62, 57, 48, 55, 60, 55, 46, 53, 57, 52, 50, 57, 62, 57
      ],
      leadB: [
        69, 0, 74, 0, 76, 0, 77, 76, 74, 0, 72, 0, 70, 0, 69, 0,
        74, 0, 77, 0, 76, 74, 72, 70, 69, 67, 65, 64, 62, 0, 0, 0
      ],
      bassB: [
        38, 0, 50, 0, 41, 0, 53, 0, 36, 0, 48, 0, 34, 0, 46, 0,
        38, 0, 50, 0, 34, 0, 46, 0, 33, 0, 45, 0, 38, 0, 50, 0
      ],
      arpB: [
        50, 57, 62, 57, 53, 60, 65, 60, 48, 55, 60, 55, 46, 53, 58, 53,
        50, 57, 62, 57, 46, 53, 58, 53, 45, 52, 57, 52, 50, 57, 62, 57
      ]
    },
    stage7: {
      // Stage VII: Abyssal Catacombs — Deep C# minor ossuary requiem
      stepMs: 134,
      leadWave: 'sawtooth',
      arpWave: 'triangle',
      bellPitch: 138.59,
      lead: [
        61, 0, 64, 0, 68, 0, 69, 68, 66, 0, 64, 0, 63, 0, 61, 0,
        68, 0, 73, 0, 72, 0, 69, 68, 66, 64, 63, 60, 61, 0, 0, 0
      ],
      bass: [
        37, 0, 49, 0, 37, 0, 49, 0, 35, 0, 47, 0, 36, 0, 48, 0,
        37, 0, 49, 0, 33, 0, 45, 0, 32, 0, 44, 0, 37, 0, 49, 0
      ],
      arp: [
        49, 56, 61, 56, 49, 56, 61, 56, 47, 54, 59, 54, 48, 54, 60, 54,
        49, 56, 61, 56, 45, 52, 57, 52, 44, 51, 56, 51, 49, 56, 61, 56
      ],
      leadB: [
        68, 0, 73, 0, 75, 0, 76, 75, 73, 0, 71, 0, 69, 0, 68, 0,
        69, 0, 73, 0, 76, 0, 75, 73, 71, 69, 68, 66, 61, 0, 0, 0
      ],
      bassB: [
        40, 0, 52, 0, 40, 0, 52, 0, 35, 0, 47, 0, 37, 0, 49, 0,
        33, 0, 45, 0, 32, 0, 44, 0, 36, 0, 48, 0, 37, 0, 49, 0
      ],
      arpB: [
        52, 59, 64, 59, 52, 59, 64, 59, 47, 54, 59, 54, 49, 56, 61, 56,
        45, 52, 57, 52, 44, 51, 56, 51, 48, 54, 60, 54, 49, 56, 61, 56
      ]
    },
    boss: {
      stepMs: 96, // ~156 BPM intense boss battle
      leadWave: 'sawtooth',
      arpWave: 'square',
      bellPitch: 146.83,
      lead: [
        62, 62, 74, 0, 73, 74, 70, 0, 69, 69, 72, 0, 70, 69, 67, 0,
        65, 65, 70, 0, 69, 67, 65, 0, 64, 67, 65, 64, 61, 64, 69, 0
      ],
      bass: [
        38, 50, 38, 50, 38, 50, 38, 50, 36, 48, 36, 48, 36, 48, 36, 48,
        34, 46, 34, 46, 34, 46, 34, 46, 33, 45, 33, 45, 37, 49, 37, 49
      ],
      arp: [
        50, 57, 62, 57, 50, 57, 62, 57, 48, 55, 60, 55, 48, 55, 60, 55,
        46, 53, 58, 53, 46, 53, 58, 53, 45, 52, 57, 52, 49, 55, 61, 55
      ],
      leadB: [
        69, 69, 77, 0, 76, 77, 74, 0, 72, 72, 76, 0, 74, 72, 70, 0,
        70, 70, 74, 0, 72, 70, 69, 0, 67, 70, 69, 67, 64, 69, 74, 0
      ],
      bassB: [
        41, 53, 41, 53, 41, 53, 41, 53, 39, 51, 39, 51, 39, 51, 39, 51,
        34, 46, 34, 46, 36, 48, 36, 48, 33, 45, 37, 49, 38, 50, 38, 50
      ],
      arpB: [
        53, 60, 65, 60, 53, 60, 65, 60, 51, 58, 63, 58, 51, 58, 63, 58,
        46, 53, 58, 53, 48, 55, 60, 55, 45, 52, 57, 52, 49, 55, 61, 55
      ]
    }
  };

  function holdSteps(arr, idx) {
    let span = 1;
    for (let k = idx + 1; k < arr.length && arr[k] === 0 && span < 4; k++) {
      span++;
    }
    return span;
  }

  // Pick a consonant medieval 3rd or 6th harmony note from the active chord/arp window
  function deriveMedievalHarmony(leadNote, arpArr, idx) {
    if (!leadNote) return 0;
    const winStart = Math.floor(idx / 4) * 4;
    const pitchClasses = new Set();
    for (let k = winStart; k < Math.min(arpArr.length, winStart + 4); k++) {
      if (arpArr[k] > 0) pitchClasses.add(arpArr[k] % 12);
    }
    // Prefer lower 3rd/4th/6th (3, 4, 8, 9, 5, 7 semitones below lead) matching chord tones
    for (const diff of [3, 4, 8, 9, 5, 7]) {
      const cand = leadNote - diff;
      if (pitchClasses.has(((cand % 12) + 12) % 12)) return cand;
    }
    return leadNote - 5; // safe open-4th medieval organum fallback
  }

  const IMMEDIATE_SCENES = new Set([
    'tacet', 'treachery', 'standoff', 'combat_subboss', 'combat_boss', 'combat_boss_enraged', 'elegy', 'title'
  ]);

  function getPhraseMinNote(arr) {
    let min = 127;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] > 0 && arr[i] < min) min = arr[i];
    }
    return min;
  }

  function getTrackStepMs(tr) {
    if (!tr) return 128;
    if (musicStyle === 'flute') return tr.fluteStepMs || tr.stepMs;
    if (musicStyle === '8bit') return tr.stepMs;
    const base = tr.fluteStepMs ? Math.round((tr.stepMs + tr.fluteStepMs) / 2) : tr.stepMs;
    if (musicScene === 'combat_boss_enraged') return Math.max(76, Math.round(base * 0.93));
    if (musicScene === 'elegy') {
      return Math.round(base * 1.06);
    }
    return base;
  }

  function syncSequencerTempo(tr) {
    if (!currentTrack || !seqTimer) return;
    const nextMs = getTrackStepMs(tr || TRACKS[currentTrack] || TRACKS.stage1);
    if (nextMs !== activeStepMs) {
      activeStepMs = nextMs;
      clearInterval(seqTimer);
      seqTimer = setInterval(tickSequencer, activeStepMs);
    }
  }

  // Adaptive Film-Score Orchestration: holds each vibe for a full 64-step chapter (~8-10s)
  // with only gentle swells on the 2nd 32-step repeat (sub === 1), preventing restless flips.
  function resolveHybridTexture(scene, chapter, sub) {
    const tex = {
      fg8bit: false,      // Crisp 8-bit foreground lead
      bgFlute: false,     // Warm wooden flute (background shadow if fg8bit, else solo/main lead)
      harmFlute: false,   // Medieval 3rds/6ths flute counterpoint
      luteArp: false,     // Soft plucked medieval lute/harp arpeggios
      chiptuneArp: false, // Light 8-bit arpeggio shimmer
      bass: false,        // Bassline
      drone: false,       // Open-fifth medieval bourdon drone on bar downbeats
      drums: 'none',      // 'none' | 'soft' | 'drive' | 'frenzy'
      bell: true,         // Cathedral bell accent on bar 1
      ghost8bit: false,   // Subtle 8-bit shadow echo during quiet scenes
      tacet: false
    };

    if (scene === 'tacet') {
      tex.tacet = true;
      tex.bell = false;
      return tex;
    }

    if (scene === 'elegy') {
      tex.bgFlute = true;
      tex.drone = true;
      if (chapter % 2 === 1 || sub === 1) {
        tex.harmFlute = true;
        tex.luteArp = true;
      }
      if (chapter >= 1 && chapter % 2 === 1) {
        tex.bass = true;
      }
      return tex;
    }

    if (scene === 'omen') {
      // Stage start: simple exposed solo melody + low drone; lute whispers in on later repeats
      tex.bgFlute = true;
      tex.drone = true;
      tex.bell = chapter === 0 && sub === 0;
      if (chapter >= 1 && sub === 1) {
        tex.luteArp = true;
      }
      if (chapter >= 2) {
        tex.luteArp = true;
        tex.ghost8bit = sub === 1;
      }
      return tex;
    }

    if (scene === 'oath') {
      tex.bgFlute = true;
      tex.harmFlute = true;
      tex.luteArp = true;
      tex.bass = true;
      tex.drone = true;
      if (chapter % 2 === 1) {
        tex.fg8bit = true;
        tex.drums = 'soft';
      }
      return tex;
    }

    if (scene === 'treachery') {
      tex.bgFlute = true;
      tex.bass = true;
      tex.drone = true;
      if (chapter % 2 === 0) {
        tex.drums = 'soft';
        tex.fg8bit = sub === 1;
      } else {
        tex.fg8bit = true;
        tex.harmFlute = true;
        tex.luteArp = true;
        tex.chiptuneArp = sub === 1;
        tex.drums = 'drive';
      }
      return tex;
    }

    if (scene === 'aftermath') {
      tex.bgFlute = true;
      tex.drone = true;
      if (chapter >= 1 || sub === 1) {
        tex.harmFlute = true;
        tex.luteArp = true;
      }
      if (chapter % 2 === 1) {
        tex.bass = true;
      }
      return tex;
    }

    if (scene === 'title') {
      if (chapter === 0) {
        // Chapter 0 (~10s): Solo cathedral flute -> Harmonics & Lute bloom in
        tex.bgFlute = true;
        tex.drone = true;
        if (sub === 1) {
          tex.harmFlute = true;
          tex.luteArp = true;
        }
      } else if (chapter === 1) {
        // Chapter 1 (~10s): Dual-register + Soft Back Rhythm
        tex.fg8bit = true;
        tex.bgFlute = true;
        tex.luteArp = true;
        tex.bass = true;
        tex.drums = 'soft';
        if (sub === 1) tex.harmFlute = true;
      } else if (chapter === 2) {
        // Chapter 2 (~10s): Everything Together
        tex.fg8bit = true;
        tex.bgFlute = true;
        tex.harmFlute = true;
        tex.luteArp = true;
        tex.chiptuneArp = true;
        tex.bass = true;
        tex.drone = true;
        tex.drums = 'drive';
      } else {
        // Chapter 3 (~10s): Warm Flute + Rhythm Breather
        tex.bgFlute = true;
        tex.luteArp = true;
        tex.bass = true;
        tex.drone = true;
        tex.drums = 'soft';
        if (sub === 1) tex.harmFlute = true;
      }
      return tex;
    }

    if (scene === 'explore_early') {
      if (chapter === 0) {
        // Early Part A: Melody + Bass + Lute -> Harmonies weave in
        tex.bgFlute = true;
        tex.luteArp = true;
        tex.bass = true;
        tex.drone = true;
        if (sub === 1) tex.harmFlute = true;
      } else if (chapter === 1) {
        // 8-bit foreground joins gently with soft percussion (harmonies rest)
        tex.fg8bit = true;
        tex.bgFlute = true;
        tex.bass = true;
        tex.drums = 'soft';
      } else if (chapter === 2) {
        // Warm flute & medieval 3rds/6ths spotlight (8-bit rests)
        tex.bgFlute = true;
        tex.harmFlute = true;
        tex.luteArp = true;
        tex.bass = true;
        tex.drums = 'soft';
      } else {
        // Clean 8-bit + lute pulse -> Harmony rejoins
        tex.fg8bit = true;
        tex.luteArp = true;
        tex.bass = true;
        tex.drums = 'soft';
        if (sub === 1) {
          tex.bgFlute = true;
          tex.harmFlute = true;
        }
      }
      return tex;
    }

    if (scene === 'explore_mid') {
      if (chapter === 0) {
        // Mid-Stage: Driving rhythm & dual-register lead -> harmonies enter
        tex.fg8bit = true;
        tex.bgFlute = true;
        tex.luteArp = true;
        tex.bass = true;
        tex.drums = 'drive';
        if (sub === 1) tex.harmFlute = true;
      } else if (chapter === 1) {
        // Rich harmonized ensemble + chiptune shimmer on repeat
        tex.fg8bit = true;
        tex.bgFlute = true;
        tex.harmFlute = true;
        tex.luteArp = true;
        tex.bass = true;
        tex.drone = true;
        tex.drums = 'drive';
        if (sub === 1) tex.chiptuneArp = true;
      } else if (chapter === 2) {
        // Dynamic breather: 8-bit drops out for flute/harmony counterpoint
        tex.bgFlute = true;
        tex.harmFlute = true;
        tex.luteArp = true;
        tex.bass = true;
        tex.drums = 'soft';
      } else {
        // 8-bit + arpeggio surge -> full dual-voice rejoin
        tex.fg8bit = true;
        tex.chiptuneArp = true;
        tex.bass = true;
        tex.drums = 'drive';
        if (sub === 1) {
          tex.bgFlute = true;
          tex.harmFlute = true;
        }
      }
      return tex;
    }

    if (scene === 'explore_late') {
      if (chapter === 0) {
        tex.fg8bit = true;
        tex.bgFlute = true;
        tex.harmFlute = true;
        tex.chiptuneArp = true;
        tex.bass = true;
        tex.drums = 'drive';
        if (sub === 1) tex.luteArp = true;
      } else if (chapter === 1 || chapter === 3) {
        tex.fg8bit = true;
        tex.bgFlute = true;
        tex.harmFlute = true;
        tex.luteArp = true;
        tex.chiptuneArp = true;
        tex.bass = true;
        tex.drone = true;
        tex.drums = chapter === 3 && sub === 1 ? 'frenzy' : 'drive';
      } else {
        // Dramatic pullback then slam back in
        tex.bgFlute = true;
        tex.harmFlute = true;
        tex.luteArp = true;
        tex.bass = true;
        if (sub === 0) {
          tex.drums = 'soft';
        } else {
          tex.fg8bit = true;
          tex.chiptuneArp = true;
          tex.drums = 'drive';
        }
      }
      return tex;
    }

    if (scene === 'approach_boss') {
      // Approaching Boss Landmark: full dramatic instrumentation & relentless urgency
      tex.fg8bit = true;
      tex.bgFlute = true;
      tex.harmFlute = true;
      tex.luteArp = true;
      tex.bass = true;
      tex.drone = true;
      if (chapter === 2 && sub === 0) {
        tex.drums = 'drive';
      } else {
        tex.chiptuneArp = true;
        tex.drums = 'frenzy';
      }
      return tex;
    }

    if (scene === 'standoff') {
      tex.fg8bit = true;
      tex.bgFlute = true;
      tex.bass = true;
      tex.drone = true;
      tex.drums = 'soft';
      return tex;
    }

    if (scene === 'combat_subboss' || scene === 'combat_boss') {
      if (chapter === 0) {
        // Steady fierce groove: Dual-Register + Driving Rhythm
        tex.fg8bit = true;
        tex.bgFlute = true;
        tex.bass = true;
        tex.drums = 'drive';
        if (sub === 1) tex.harmFlute = true;
      } else if (chapter === 1) {
        // Full Tutti Climax
        tex.fg8bit = true;
        tex.bgFlute = true;
        tex.harmFlute = true;
        tex.luteArp = true;
        tex.chiptuneArp = true;
        tex.bass = true;
        tex.drone = true;
        tex.drums = 'drive';
      } else if (chapter === 2) {
        // Lean, punchy 8-bit spotlight + Rhythm
        tex.fg8bit = true;
        tex.bgFlute = true;
        tex.bass = true;
        tex.drums = 'drive';
        if (sub === 1) tex.chiptuneArp = true;
      } else {
        // Choir/Harmonics Bridge -> Full Surge
        tex.bgFlute = true;
        tex.harmFlute = true;
        tex.luteArp = true;
        tex.bass = true;
        if (sub === 0) {
          tex.drums = 'soft';
        } else {
          tex.fg8bit = true;
          tex.chiptuneArp = true;
          tex.drums = 'drive';
        }
      }
      return tex;
    }

    if (scene === 'combat_boss_enraged') {
      // All stops out!
      tex.fg8bit = true;
      tex.bgFlute = true;
      tex.harmFlute = true;
      tex.luteArp = true;
      tex.chiptuneArp = true;
      tex.bass = true;
      tex.drone = true;
      tex.drums = 'frenzy';
      return tex;
    }

    // Safe balanced fallback for any unrecognized scene
    tex.fg8bit = true;
    tex.bgFlute = true;
    tex.harmFlute = sub === 1;
    tex.luteArp = true;
    tex.bass = true;
    tex.drums = 'soft';
    return tex;
  }

  function tickSequencer() {
    if (!currentTrack || musicMuted || gamePaused) return;
    if (!ctx || ctx.state !== 'running') {
      awaitingUnlock = true;
      return;
    }
    awaitingUnlock = false;
    const tr = TRACKS[currentTrack] || TRACKS.stage1;
    if (!tr) return;
    const len = tr.lead.length;
    const idx = stepIndex % len;

    // Commit gradual scene transitions cleanly on 16-step phrase boundaries
    if (pendingScene && (IMMEDIATE_SCENES.has(pendingScene) || idx % 16 === 0)) {
      musicScene = pendingScene;
      pendingScene = null;
      syncSequencerTempo(tr);
    }

    const section = loopCount % 4; // 0: A, 1: B, 2: A' (harmonized), 3: C (bridge/octave)
    const half = idx < len / 2 ? 0 : 1;
    const block = len > 32 ? (loopCount * 2 + half) : loopCount;
    const chapter = Math.floor(block / 2) % 4;
    const sub = block % 2;

    const useB = (section === 1 || section === 3) && tr.leadB;
    const leadArr = useB ? tr.leadB : tr.lead;
    const bassArr = useB && tr.bassB ? tr.bassB : tr.bass;
    const arpArr = useB && tr.arpB ? tr.arpB : tr.arp;
    const harmArr = useB ? tr.harmonyB : tr.harmony;

    const leadNote = leadArr[idx];
    const bassNote = bassArr[idx];
    const arpNote = arpArr[idx];
    const stepSec = getTrackStepMs(tr) / 1000;

    if (musicStyle === '8bit') {
      const tex = resolveHybridTexture(musicScene, chapter, sub);
      if (tex.tacet) {
        if (bassNote > 0 && idx % 16 === 0) {
          playTone(musicGain, midiToFreq(bassNote), stepSec * 4.0, 'sine', 0.05, null, 280);
        }
      } else {
        if (leadNote > 0) {
          const noteVal = section === 3 && idx < len / 2 ? leadNote - 12 : leadNote;
          const f = midiToFreq(noteVal);
          const isHighDrama = tex.drums === 'frenzy' || tex.chiptuneArp;
          const cutoff = tex.drums === 'none' ? 1650 : tex.drums === 'soft' ? 1950 : isHighDrama ? 2550 : 2150;
          playTone(musicGain, f, stepSec * 1.6, tr.leadWave || 'sawtooth', tex.drums === 'none' ? 0.115 : 0.135, null, cutoff);
          if (tex.chiptuneArp || tex.drums === 'drive' || tex.drums === 'frenzy') {
            playTone(musicGain, f * 2, stepSec * 1.3, 'triangle', isHighDrama ? 0.072 : 0.05, null, cutoff + 500);
          }
          if (tex.harmFlute && (tex.drums === 'drive' || tex.drums === 'frenzy') && idx % 2 === 0) {
            playTone(musicGain, midiToFreq(noteVal + 7), stepSec * 1.35, 'triangle', 0.052, null, 1850);
          }
        }
        if (bassNote > 0) {
          if (tex.bass) {
            playTone(musicGain, midiToFreq(bassNote), stepSec * 1.1, 'triangle', tex.drums === 'frenzy' ? 0.22 : 0.19, null, 600);
          } else if (tex.drone && idx % 8 === 0) {
            playTone(musicGain, midiToFreq(bassNote), stepSec * 2.2, 'sine', 0.12, null, 380);
          }
        }
        if (arpNote > 0 && (tex.chiptuneArp || tex.luteArp)) {
          if (tex.chiptuneArp || idx % 2 === 0) {
            playTone(musicGain, midiToFreq(arpNote), stepSec * 0.85, tr.arpWave || 'square', tex.chiptuneArp ? 0.062 : 0.044, null, 1750);
          }
        }

        if (tex.drums !== 'none') {
          const isDrive = tex.drums === 'drive' || tex.drums === 'frenzy';
          const isFill = isDrive && (section === 1 || section === 2 || tex.drums === 'frenzy') && idx >= len - 4;
          if (isFill) {
            playTone(musicGain, 150 - (idx % 4) * 22, 0.07, 'sine', 0.14, 52);
            playNoise(musicGain, 0.045, 'highpass', 2200, 0.06);
          } else if (idx % 4 === 0) {
            playTone(musicGain, 110, 0.08, 'sine', isDrive ? 0.16 : 0.115, 42);
          } else if (idx % 4 === 2 && isDrive) {
            playNoise(musicGain, 0.055, 'highpass', 2400, 0.068);
          } else if (tex.drums === 'frenzy' && idx % 2 === 1) {
            playNoise(musicGain, 0.025, 'highpass', 4200, 0.034);
          }
        }

        if (tex.bell && idx === 0) {
          const bp = (tr.bellPitch || 146.83) * (section === 1 ? 1.5 : 1);
          playTone(musicGain, bp, 1.1, 'sine', 0.11);
          playTone(musicGain, bp * 2, 0.8, 'triangle', 0.06);
        }
      }
    } else if (musicStyle === 'flute') {
      const tex = resolveHybridTexture(musicScene, chapter, sub);
      if (tex.tacet) {
        if (bassNote > 0 && idx % 16 === 0) {
          playTone(musicGain, midiToFreq(bassNote), stepSec * 4.0, 'sine', 0.045, null, 240);
        }
      } else {
        if (leadNote > 0) {
          const span = holdSteps(leadArr, idx);
          const noteVal = section === 3 && idx < len / 2 ? leadNote - 12 : leadNote;
          playMildFlute(musicGain, midiToFreq(noteVal), stepSec * (span * 0.92 + 0.35), tex.drums === 'none' ? 0.145 : 0.155, false);
          if (tex.chiptuneArp && tex.drums === 'frenzy' && idx % 2 === 0) {
            playMildFlute(musicGain, midiToFreq(noteVal + 12), stepSec * (span * 0.85 + 0.25), 0.05, true);
          }

          if (tex.harmFlute) {
            const explicitHarm = harmArr ? harmArr[idx] : 0;
            const harmVal = explicitHarm > 0
              ? (section === 3 && idx < len / 2 ? explicitHarm - 12 : explicitHarm)
              : deriveMedievalHarmony(noteVal, arpArr, idx);
            if (harmVal > 0 && (section !== 3 || idx % 2 === 0)) {
              const hSpan = harmArr ? holdSteps(harmArr, idx) : span;
              const hGain = tex.drums === 'frenzy' ? 0.105 : 0.09;
              playMildFlute(musicGain, midiToFreq(harmVal), stepSec * (hSpan * 0.9 + 0.3), hGain, true);
            }
          }
        }
        if (bassNote > 0) {
          const bf = midiToFreq(bassNote);
          if (tex.bass) {
            const bSpan = holdSteps(bassArr, idx);
            playTone(musicGain, bf, stepSec * (bSpan * 0.88 + 0.35), 'sine', tex.drums === 'frenzy' ? 0.18 : 0.15, null, 420);
          }
          if (tex.drone && idx % 8 === 0) {
            playTone(musicGain, bf * 1.5, stepSec * 2.1, 'triangle', 0.042, null, 520);
          }
        }
        if (arpNote > 0 && (tex.luteArp || tex.chiptuneArp)) {
          if (tex.luteArp || idx % 2 === 0) {
            playLutePluck(musicGain, midiToFreq(arpNote), stepSec * 1.55, tex.drums === 'frenzy' ? 0.075 : 0.062);
          }
        }

        if (tex.drums !== 'none') {
          const isDrive = tex.drums === 'drive' || tex.drums === 'frenzy';
          const isFill = isDrive && (section === 1 || section === 2 || tex.drums === 'frenzy') && idx >= len - 4;
          if (isFill) {
            playTone(musicGain, 128 - (idx % 4) * 18, 0.07, 'sine', 0.10, 48);
            playNoise(musicGain, 0.035, 'bandpass', 1800, 0.028);
          } else if (idx % 4 === 0) {
            playTone(musicGain, 96, 0.085, 'sine', isDrive ? 0.115 : 0.085, 42);
          } else if (idx % 4 === 2 && isDrive) {
            playNoise(musicGain, 0.04, 'bandpass', 2000, 0.03);
          } else if (tex.drums === 'frenzy' && idx % 2 === 1) {
            playNoise(musicGain, 0.024, 'bandpass', 3200, 0.022);
          }
        }

        if (tex.bell && idx === 0) {
          const bp = (tr.bellPitch || 146.83) * (section === 1 ? 1.5 : 1);
          playTone(musicGain, bp, 1.1, 'sine', 0.085);
          playTone(musicGain, bp * 2, 0.75, 'triangle', 0.04);
        }
      }
    } else {
      // 'hybrid' — Cinematic Mix: 8-bit foreground + Medieval Flute background register + Dynamic Stems
      const tex = resolveHybridTexture(musicScene, chapter, sub);

      if (tex.tacet) {
        if (bassNote > 0 && idx % 16 === 0) {
          playTone(musicBgGain, midiToFreq(bassNote), stepSec * 4.0, 'sine', 0.045, null, 240);
        }
      } else {
        const phraseMin = getPhraseMinNote(leadArr);
        const shiftFgUp = tex.fg8bit && tex.bgFlute && phraseMin < 60;
        const shiftBgDown = tex.fg8bit && tex.bgFlute && phraseMin >= 60;
        const isStandoff = musicScene === 'standoff';
        const isBridgeDrop = chapter === 3 && sub === 0 && !tex.fg8bit;

        if (leadNote > 0) {
          const span = holdSteps(leadArr, idx);

          // 1) Foreground 8-bit voice (etched, dry/present in musicFgGain)
          if (tex.fg8bit) {
            const fgNote = shiftFgUp ? leadNote + 12 : leadNote;
            const fgFreq = midiToFreq(fgNote);
            const cutoff = isStandoff ? 1450 : tex.drums === 'frenzy' ? 2500 : tex.chiptuneArp ? 2250 : 1950;
            const fgGain = isStandoff ? 0.095 : tex.bgFlute ? 0.105 : 0.125;
            const fgDur = stepSec * Math.min(2.3, span * 0.85 + 0.52);
            playTone(musicFgGain, fgFreq, fgDur, tr.leadWave || 'sawtooth', fgGain, null, cutoff);
            if (tex.chiptuneArp || tex.drums === 'frenzy') {
              playTone(musicFgGain, fgFreq * 2, stepSec * 1.15, 'triangle', 0.036, null, cutoff + 400);
            }
          } else if (tex.ghost8bit && idx % 2 === 0) {
            // Subtle 8-bit memory echo during quiet omen passages
            playTone(musicBgGain, midiToFreq(leadNote + 12), stepSec * 1.4, 'triangle', 0.032, null, 1400);
          }

          // 2) Background / Solo Medieval Flute voice (warm register separation)
          if (tex.bgFlute) {
            const bgNote = shiftBgDown
              ? leadNote - 12
              : isBridgeDrop && leadNote >= 66
                ? leadNote - 12
                : leadNote;
            // When 8-bit is foreground, flute sits softly in recessed cathedral reverb (musicBgGain).
            // When flute is solo/lead, it steps to balanced center (musicGain).
            const fluteDest = tex.fg8bit ? musicBgGain : musicGain;
            const fluteGain = tex.fg8bit ? 0.125 : 0.155;
            playMildFlute(fluteDest, midiToFreq(bgNote), stepSec * (span * 0.92 + 0.35), fluteGain, tex.fg8bit);
          }

          // 3) Medieval 3rds/6ths counterpoint voice (always recessed in background)
          if (tex.harmFlute) {
            const baseForHarm = tex.fg8bit && shiftBgDown ? leadNote - 12 : leadNote;
            const explicitHarm = harmArr ? harmArr[idx] : 0;
            let harmVal = explicitHarm > 0
              ? (tex.fg8bit && shiftBgDown ? explicitHarm - 12 : explicitHarm)
              : deriveMedievalHarmony(baseForHarm, arpArr, idx);
            if (harmVal > 0 && harmVal < 48) harmVal += 12;
            if (harmVal > 0 && (!isBridgeDrop || idx % 2 === 0)) {
              const hSpan = harmArr ? holdSteps(harmArr, idx) : span;
              const hGain = tex.fg8bit ? 0.075 : 0.095;
              playMildFlute(musicBgGain, midiToFreq(harmVal), stepSec * (hSpan * 0.9 + 0.3), hGain, true);
            }
          }
        }

        // 4) Bass & Open-Fifth Medieval Bourdon Drone
        if (bassNote > 0) {
          const bf = midiToFreq(bassNote);
          if (tex.bass) {
            const bSpan = holdSteps(bassArr, idx);
            const bassGain = isStandoff ? 0.15 : tex.drums === 'drive' || tex.drums === 'frenzy' ? 0.185 : 0.155;
            playTone(musicFgGain, bf, stepSec * (bSpan * 0.85 + 0.32), 'triangle', bassGain, null, 520);
          }
          if (tex.drone && idx % 8 === 0) {
            playTone(musicBgGain, bf * 1.5, stepSec * 2.4, 'triangle', 0.045, null, 500);
          }
        }

        // 5) Harmonic Arpeggios: Plucked Medieval Lute (bg) + Subtle 8-Bit Chime (fg)
        if (arpNote > 0) {
          const halfTimeOk = !isBridgeDrop || idx % 2 === 0;
          if (tex.luteArp && halfTimeOk) {
            playLutePluck(musicBgGain, midiToFreq(arpNote), stepSec * 1.55, tex.fg8bit ? 0.056 : 0.07);
          }
          if (tex.chiptuneArp && idx % 2 === 0) {
            playTone(musicFgGain, midiToFreq(arpNote), stepSec * 0.8, tr.arpWave || 'square', 0.032, null, 1650);
          }
        }

        // 6) Hybrid Percussion (Bodhrán warmth + crisp retro transient)
        if (tex.drums !== 'none') {
          const isDrive = tex.drums === 'drive' || tex.drums === 'frenzy';
          const isFill = isDrive && (section === 1 || section === 2 || tex.drums === 'frenzy') && idx >= len - 4;
          if (isFill) {
            playTone(musicFgGain, 142 - (idx % 4) * 20, 0.07, 'sine', 0.12, 48);
            playNoise(musicFgGain, 0.04, 'highpass', 2200, 0.048);
          } else if (idx % 4 === 0) {
            playTone(musicFgGain, isDrive ? 106 : 94, 0.085, 'sine', isDrive ? 0.14 : 0.10, 42);
          } else if (idx % 4 === 2 && !isStandoff) {
            playNoise(musicFgGain, 0.045, isDrive ? 'highpass' : 'bandpass', isDrive ? 2350 : 1900, isDrive ? 0.052 : 0.032);
          } else if (tex.drums === 'frenzy' && idx % 2 === 1) {
            playNoise(musicFgGain, 0.025, 'highpass', 4100, 0.032);
          } else if (isDrive && section === 1 && idx % 4 === 3) {
            playNoise(musicFgGain, 0.022, 'highpass', 3900, 0.024);
          }
        }

        // 7) Cathedral Bell Accent on bar 1
        if (tex.bell && idx === 0) {
          const bp = (tr.bellPitch || 146.83) * (section === 1 ? 1.5 : 1);
          playTone(musicBgGain, bp, 1.2, 'sine', 0.095);
          playTone(musicBgGain, bp * 2, 0.85, 'triangle', 0.045);
        }
      }
    }

    stepIndex = (stepIndex + 1) % len;
    if (stepIndex === 0) loopCount += 1;
  }

  function startMusic(trackName = 'kirk', scene = null) {
    const c = ensureContext();
    if (scene) {
      musicScene = scene;
      pendingScene = null;
    }
    if (currentTrack === trackName && seqTimer) {
      syncSequencerTempo();
      if (c && c.state === 'running' && awaitingUnlock && !musicMuted) {
        onAudioUnlocked();
      }
      return;
    }
    stopMusic();
    currentTrack = trackName;
    if (!scene) {
      musicScene = trackName === 'title' ? 'title' : trackName === 'boss' ? 'combat_boss' : 'omen';
      pendingScene = null;
    }
    stepIndex = 0;
    loopCount = 0;
    const tr = TRACKS[trackName] || TRACKS.kirk;
    activeStepMs = getTrackStepMs(tr);
    if (c && c.state === 'running') {
      awaitingUnlock = false;
      if (!musicMuted) tickSequencer();
    } else {
      awaitingUnlock = true;
    }
    seqTimer = setInterval(tickSequencer, activeStepMs);
  }

  function setMusicScene(scene) {
    if (!scene || (musicScene === scene && (!pendingScene || pendingScene === scene))) return;
    if (IMMEDIATE_SCENES.has(scene) || !currentTrack || !seqTimer) {
      musicScene = scene;
      pendingScene = null;
      syncSequencerTempo();
    } else {
      pendingScene = scene;
    }
  }

  function getMusicScene() {
    return pendingScene || musicScene;
  }

  function setMusicStyle(style) {
    const next = style === '8bit' ? '8bit' : style === 'flute' ? 'flute' : 'hybrid';
    if (musicStyle === next) return musicStyle;
    musicStyle = next;
    if (currentTrack && seqTimer) {
      clearInterval(seqTimer);
      const tr = TRACKS[currentTrack] || TRACKS.kirk;
      activeStepMs = getTrackStepMs(tr);
      seqTimer = setInterval(tickSequencer, activeStepMs);
    }
    return musicStyle;
  }

  function toggleMusicStyle() {
    const order = ['hybrid', 'flute', '8bit'];
    const idx = order.indexOf(musicStyle);
    return setMusicStyle(order[(idx + 1) % order.length]);
  }

  function getMusicStyle() {
    return musicStyle;
  }

  function stopMusic() {
    if (seqTimer) {
      clearInterval(seqTimer);
      seqTimer = null;
    }
    currentTrack = null;
    pendingScene = null;
  }

  function toggleMusic() {
    musicMuted = !musicMuted;
    if (musicMuteGain && ctx) {
      musicMuteGain.gain.setValueAtTime(musicMuted ? 0 : 0.82, ctx.currentTime);
    }
    if (!musicMuted && !seqTimer) {
      startMusic(currentTrack || 'kirk');
    }
    return !musicMuted;
  }

  function toggleSfx() {
    sfxMuted = !sfxMuted;
    if (sfxGain && ctx) {
      sfxGain.gain.setValueAtTime(sfxMuted ? 0 : 0.65, ctx.currentTime);
    }
    return !sfxMuted;
  }

  function setPaused(paused) {
    gamePaused = Boolean(paused);
    if (!ctx) return;
    if (gamePaused) {
      if (ctx.state === 'running') {
        ctx.suspend().catch(() => {});
      }
    } else if (ctx.state === 'suspended') {
      ctx.resume().then(onAudioUnlocked).catch(() => {});
    }
  }

  return {
    sfx,
    startMusic,
    stopMusic,
    setPaused,
    toggleMusic,
    toggleSfx,
    setMusicStyle,
    toggleMusicStyle,
    getMusicStyle,
    setMusicScene,
    getMusicScene
  };
})();
