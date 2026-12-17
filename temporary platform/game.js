'use strict';

(() => {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const timerEl = document.getElementById('timer');
  const scoreEl = document.getElementById('score');
  const progressFill = document.getElementById('progressFill');
  const gameMessage = document.getElementById('gameMessage');
  const canvasTip = document.getElementById('canvasTip');
  const completionCard = document.getElementById('completionCard');
  const finalTime = document.getElementById('finalTime');
  const finalScore = document.getElementById('finalScore');
  const phaseLock = document.getElementById('phaseLock');
  const phase2Badge = document.getElementById('phase2Badge');

  const VIEW_W = 960;
  const VIEW_H = 540;
  const WORLD_W = 4700;
  const FLOOR_Y = 450;
  const GRAVITY = 1850;
  const RUN_SPEED = 315;
  const JUMP_SPEED = 690;
  const PLAYER_W = 34;
  const PLAYER_H = 48;
  const FINISH_X = 4480;
  const SAVE_KEY = 'temporary-platforms-phase2-unlocked';

  const ground = [
    { x: 0, w: 790 }, { x: 930, w: 690 }, { x: 1780, w: 740 },
    { x: 2690, w: 700 }, { x: 3560, w: 1140 }
  ];
  const platforms = [
    { x: 370, y: 365, w: 150, h: 18 }, { x: 625, y: 315, w: 126, h: 18 },
    { x: 1050, y: 355, w: 150, h: 18 }, { x: 1370, y: 300, w: 150, h: 18 },
    { x: 1900, y: 360, w: 148, h: 18 }, { x: 2180, y: 305, w: 142, h: 18 },
    { x: 2800, y: 350, w: 155, h: 18 }, { x: 3110, y: 300, w: 140, h: 18 },
    { x: 3700, y: 360, w: 150, h: 18 }, { x: 4010, y: 305, w: 145, h: 18 }
  ];
  const crates = [
    { x: 570, y: FLOOR_Y - 42, w: 42, h: 42, color: '#f4a261' },
    { x: 1205, y: FLOOR_Y - 38, w: 38, h: 38, color: '#f4a261' },
    { x: 1515, y: FLOOR_Y - 48, w: 48, h: 48, color: '#ef8b67' },
    { x: 2015, y: FLOOR_Y - 40, w: 40, h: 40, color: '#f4a261' },
    { x: 2390, y: FLOOR_Y - 44, w: 44, h: 44, color: '#ef8b67' },
    { x: 2950, y: FLOOR_Y - 40, w: 40, h: 40, color: '#f4a261' },
    { x: 3250, y: FLOOR_Y - 46, w: 46, h: 46, color: '#ef8b67' },
    { x: 3870, y: FLOOR_Y - 40, w: 40, h: 40, color: '#f4a261' },
    { x: 4250, y: FLOOR_Y - 44, w: 44, h: 44, color: '#ef8b67' }
  ];
  const spikes = [
    { x: 705, y: FLOOR_Y - 22, w: 54, h: 22 }, { x: 1450, y: FLOOR_Y - 22, w: 55, h: 22 },
    { x: 2305, y: FLOOR_Y - 22, w: 58, h: 22 }, { x: 3180, y: FLOOR_Y - 22, w: 55, h: 22 },
    { x: 4105, y: FLOOR_Y - 22, w: 54, h: 22 }
  ];
  const coins = [
    { x: 245, y: 395 }, { x: 420, y: 325 }, { x: 685, y: 273 }, { x: 1005, y: 397 },
    { x: 1120, y: 315 }, { x: 1445, y: 260 }, { x: 1850, y: 397 }, { x: 1975, y: 320 },
    { x: 2250, y: 265 }, { x: 2735, y: 397 }, { x: 2870, y: 310 }, { x: 3160, y: 260 },
    { x: 3620, y: 397 }, { x: 3770, y: 320 }, { x: 4075, y: 265 }, { x: 4360, y: 397 }
  ].map(coin => ({ ...coin, collected: false, phase: Math.random() * Math.PI * 2 }));

  const input = { left: false, right: false, jumpHeld: false };
  const player = { x: 72, y: FLOOR_Y - PLAYER_H, vx: 0, vy: 0, grounded: true, facing: 1, walkTime: 0, invulnerable: 0 };
  let cameraX = 0;
  let score = 0;
  let elapsed = 0;
  let started = false;
  let complete = false;
  let lastFrame = 0;
  let lastCheckpoint = 72;
  let now = 0;
  const phase2Unlocked = localStorage.getItem(SAVE_KEY) === 'true';

  if (phase2Unlocked) {
    phaseLock.textContent = '🔓 PHASE 2 UNLOCKED';
    phaseLock.classList.add('is-unlocked');
  }

  function formatTime(seconds) {
    const whole = Math.max(0, Math.floor(seconds));
    return `${String(Math.floor(whole / 60)).padStart(2, '0')}:${String(whole % 60).padStart(2, '0')}`;
  }

  function updateHud() {
    timerEl.textContent = formatTime(elapsed);
    scoreEl.textContent = String(score).padStart(4, '0');
    progressFill.style.width = `${Math.min(100, (player.x / FINISH_X) * 100)}%`;
  }

  function startGame() {
    if (started || complete) return;
    started = true;
    canvasTip.style.opacity = '0';
    gameMessage.innerHTML = '<span class="message-dot"></span> Nice! Keep moving and watch your footing.';
  }

  function setKey(event, isDown) {
    const key = event.key.toLowerCase();
    const isMove = ['arrowleft', 'arrowright', 'a', 'd', ' ', 'arrowup', 'w'].includes(key);
    if (isMove) event.preventDefault();
    if (event.repeat && isDown && [' ', 'w', 'arrowup'].includes(key)) return;
    if (key === 'arrowleft' || key === 'a') input.left = isDown;
    if (key === 'arrowright' || key === 'd') input.right = isDown;
    if (key === ' ' || key === 'w' || key === 'arrowup') {
      if (isDown && !input.jumpHeld) {
        startGame();
        if (player.grounded && !complete) {
          player.vy = -JUMP_SPEED;
          player.grounded = false;
        }
      }
      input.jumpHeld = isDown;
    }
    if (isDown && isMove) startGame();
  }

  window.addEventListener('keydown', event => setKey(event, true));
  window.addEventListener('keyup', event => setKey(event, false));
  window.addEventListener('blur', () => {
    input.left = false;
    input.right = false;
    input.jumpHeld = false;
  });

  function overlaps(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function respawn() {
    player.x = lastCheckpoint;
    player.y = FLOOR_Y - PLAYER_H;
    player.vx = 0;
    player.vy = 0;
    player.grounded = true;
    player.invulnerable = 1.1;
    gameMessage.innerHTML = '<span class="message-dot"></span> Oops! Back to the last safe spot — you’ve got this.';
  }

  function update(dt) {
    now += dt;
    if (player.invulnerable > 0) player.invulnerable -= dt;
    if (!started || complete) return;
    elapsed += dt;

    const direction = Number(input.right) - Number(input.left);
    player.vx = direction * RUN_SPEED;
    if (direction) player.facing = direction;
    if (player.grounded && direction) player.walkTime += dt * 13;
    player.x += player.vx * dt;

    for (const crate of crates) {
      if (overlaps(player, crate)) {
        if (direction > 0) player.x = crate.x - PLAYER_W;
        else if (direction < 0) player.x = crate.x + crate.w;
        player.vx = 0;
      }
    }

    const previousBottom = player.y + PLAYER_H;
    player.vy += GRAVITY * dt;
    player.y += player.vy * dt;
    player.grounded = false;

    const surfaces = [...ground.map(piece => ({ x: piece.x, y: FLOOR_Y, w: piece.w })), ...platforms.map(piece => ({ x: piece.x, y: piece.y, w: piece.w }))];
    if (player.vy >= 0) {
      for (const surface of surfaces) {
        const bottom = player.y + PLAYER_H;
        if (player.x + PLAYER_W > surface.x && player.x < surface.x + surface.w && previousBottom <= surface.y + 2 && bottom >= surface.y) {
          player.y = surface.y - PLAYER_H;
          player.vy = 0;
          player.grounded = true;
        }
      }
    }

    for (const crate of crates) {
      if (overlaps(player, crate)) {
        if (player.vy > 0 && previousBottom <= crate.y + 4) {
          player.y = crate.y - PLAYER_H;
          player.vy = 0;
          player.grounded = true;
        } else if (player.vy < 0) {
          player.y = crate.y + crate.h;
          player.vy = 0;
        }
      }
    }

    player.x = Math.max(0, Math.min(WORLD_W - PLAYER_W, player.x));
    if (player.y > VIEW_H + 90) respawn();

    for (const spike of spikes) {
      const hazard = { x: spike.x + 5, y: spike.y + 8, w: spike.w - 10, h: spike.h - 8 };
      if (player.invulnerable <= 0 && overlaps(player, hazard)) respawn();
    }

    for (const coin of coins) {
      if (!coin.collected && overlaps(player, { x: coin.x - 12, y: coin.y - 12, w: 24, h: 24 })) {
        coin.collected = true;
        score += 100;
      }
    }

    for (const checkpoint of [1250, 2170, 3020, 3910]) {
      if (player.x >= checkpoint && lastCheckpoint < checkpoint) {
        lastCheckpoint = checkpoint;
        gameMessage.innerHTML = '<span class="message-dot"></span> Checkpoint reached! The flag is getting closer.';
      }
    }

    const targetCamera = Math.max(0, Math.min(WORLD_W - VIEW_W, player.x - VIEW_W * .36));
    cameraX += (targetCamera - cameraX) * Math.min(1, dt * 7);
    if (player.x + PLAYER_W >= FINISH_X) finishLevel();
  }

  function finishLevel() {
    if (complete) return;
    complete = true;
    score += 500;
    const newUnlock = localStorage.getItem(SAVE_KEY) !== 'true';
    localStorage.setItem(SAVE_KEY, 'true');
    finalTime.textContent = formatTime(elapsed);
    finalScore.textContent = String(score).padStart(4, '0');
    completionCard.hidden = false;
    canvasTip.style.display = 'none';
    phaseLock.textContent = '🔓 PHASE 2 UNLOCKED';
    phaseLock.classList.add('is-unlocked');
    phase2Badge.textContent = newUnlock ? '🔓 Phase 2 unlocked!' : '🔓 Phase 2 unlocked';
    gameMessage.innerHTML = '<span class="message-dot"></span> Phase 1 complete — fantastic run!';
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function drawCloud(x, y, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = 'rgba(255,255,255,.68)';
    ctx.beginPath();
    ctx.ellipse(0, 12, 38, 13, 0, 0, Math.PI * 2);
    ctx.ellipse(-17, 7, 19, 16, 0, 0, Math.PI * 2);
    ctx.ellipse(5, 0, 23, 23, 0, 0, Math.PI * 2);
    ctx.ellipse(25, 9, 18, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawBackground() {
    const sky = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    sky.addColorStop(0, '#61c5ed');
    sky.addColorStop(.65, '#b8eced');
    sky.addColorStop(1, '#e8f4c2');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    ctx.save();
    const sunX = 770 - cameraX * .05;
    ctx.fillStyle = 'rgba(255, 238, 162, .22)';
    ctx.beginPath(); ctx.arc(sunX, 100, 62, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe58d';
    ctx.beginPath(); ctx.arc(sunX, 100, 37, 0, Math.PI * 2); ctx.fill();
    drawCloud(165 - cameraX * .14 % 1100, 116, .8);
    drawCloud(520 - cameraX * .11 % 1250, 175, .58);
    drawCloud(925 - cameraX * .13 % 1400, 90, .72);
    ctx.restore();

    ctx.save();
    ctx.translate(-(cameraX * .18 % 520), 0);
    for (let i = -1; i < 4; i++) {
      const x = i * 520;
      ctx.fillStyle = '#99d6d1';
      ctx.beginPath(); ctx.moveTo(x, 388); ctx.lineTo(x + 150, 200); ctx.lineTo(x + 310, 388); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#b6e4d7';
      ctx.beginPath(); ctx.moveTo(x + 190, 388); ctx.lineTo(x + 385, 235); ctx.lineTo(x + 540, 388); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.62)';
      ctx.beginPath(); ctx.moveTo(x + 150, 200); ctx.lineTo(x + 105, 258); ctx.lineTo(x + 171, 243); ctx.lineTo(x + 207, 269); ctx.closePath(); ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.translate(-(cameraX * .32 % 620), 0);
    for (let i = -1; i < 3; i++) {
      const x = i * 620;
      ctx.fillStyle = '#77c9a9';
      ctx.beginPath(); ctx.moveTo(x, 450); ctx.quadraticCurveTo(x + 170, 335, x + 330, 430); ctx.quadraticCurveTo(x + 475, 500, x + 630, 400); ctx.lineTo(x + 630, 480); ctx.lineTo(x, 480); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  function drawTerrain() {
    for (const section of ground) {
      const x = section.x - cameraX;
      if (x + section.w < -10 || x > VIEW_W + 10) continue;
      ctx.fillStyle = '#8b5a47';
      ctx.fillRect(x, FLOOR_Y, section.w, VIEW_H - FLOOR_Y);
      ctx.fillStyle = '#5ab777';
      ctx.fillRect(x, FLOOR_Y, section.w, 12);
      ctx.fillStyle = '#7ce093';
      ctx.fillRect(x, FLOOR_Y, section.w, 4);
      for (let tx = Math.ceil(section.x / 34) * 34; tx < section.x + section.w; tx += 34) {
        ctx.fillStyle = ((tx / 34) | 0) % 2 ? 'rgba(255,223,151,.15)' : 'rgba(37,76,71,.13)';
        ctx.fillRect(tx - cameraX, FLOOR_Y + 23, 18, 4);
        ctx.fillRect(tx - cameraX + 9, FLOOR_Y + 44, 13, 4);
      }
    }

    for (const platform of platforms) {
      const x = platform.x - cameraX;
      if (x + platform.w < -5 || x > VIEW_W + 5) continue;
      roundRect(x, platform.y, platform.w, platform.h, 7);
      ctx.fillStyle = '#eaa15f'; ctx.fill();
      roundRect(x, platform.y, platform.w, 8, 5);
      ctx.fillStyle = '#ffd083'; ctx.fill();
      ctx.fillStyle = 'rgba(114,70,70,.28)';
      for (let px = x + 16; px < x + platform.w - 6; px += 24) ctx.fillRect(px, platform.y + 12, 9, 2);
    }

    for (const crate of crates) {
      const x = crate.x - cameraX;
      if (x + crate.w < -5 || x > VIEW_W + 5) continue;
      roundRect(x, crate.y, crate.w, crate.h, 5);
      ctx.fillStyle = crate.color; ctx.fill();
      ctx.strokeStyle = 'rgba(104,63,59,.55)'; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + 7, crate.y + 7); ctx.lineTo(x + crate.w - 7, crate.y + crate.h - 7); ctx.moveTo(x + crate.w - 7, crate.y + 7); ctx.lineTo(x + 7, crate.y + crate.h - 7); ctx.stroke();
      ctx.fillStyle = 'rgba(255,226,169,.45)'; ctx.fillRect(x + 7, crate.y + 7, crate.w - 14, 3);
    }

    for (const spike of spikes) {
      const x = spike.x - cameraX;
      if (x + spike.w < -5 || x > VIEW_W + 5) continue;
      const count = Math.max(2, Math.floor(spike.w / 18));
      for (let i = 0; i < count; i++) {
        const sw = spike.w / count;
        ctx.beginPath(); ctx.moveTo(x + i * sw, FLOOR_Y); ctx.lineTo(x + (i + .5) * sw, spike.y); ctx.lineTo(x + (i + 1) * sw, FLOOR_Y); ctx.closePath();
        ctx.fillStyle = i % 2 ? '#f07878' : '#e65f76'; ctx.fill();
        ctx.strokeStyle = 'rgba(133,55,79,.45)'; ctx.lineWidth = 1; ctx.stroke();
      }
    }

    for (const coin of coins) {
      if (coin.collected) continue;
      const x = coin.x - cameraX;
      if (x < -30 || x > VIEW_W + 30) continue;
      const bob = Math.sin(now * 4 + coin.phase) * 4;
      ctx.fillStyle = 'rgba(255,202,79,.2)'; ctx.beginPath(); ctx.arc(x, coin.y + bob, 17, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd45f'; ctx.beginPath(); ctx.arc(x, coin.y + bob, 9, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff0a7'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#fff5c3'; ctx.beginPath(); ctx.arc(x - 2, coin.y + bob - 2, 2, 0, Math.PI * 2); ctx.fill();
    }

    drawCheckpoint(1250, cameraX, lastCheckpoint >= 1250);
    drawCheckpoint(2170, cameraX, lastCheckpoint >= 2170);
    drawCheckpoint(3020, cameraX, lastCheckpoint >= 3020);
    drawCheckpoint(3910, cameraX, lastCheckpoint >= 3910);
    drawFinishFlag(FINISH_X, cameraX);
  }

  function drawCheckpoint(worldX, offset, active) {
    const x = worldX - offset;
    if (x < -30 || x > VIEW_W + 30) return;
    ctx.fillStyle = '#7c6757'; ctx.fillRect(x, FLOOR_Y - 36, 4, 36);
    ctx.fillStyle = active ? '#74e2b4' : '#c1c9d5';
    ctx.beginPath(); ctx.moveTo(x + 4, FLOOR_Y - 35); ctx.lineTo(x + 24, FLOOR_Y - 29); ctx.lineTo(x + 4, FLOOR_Y - 22); ctx.closePath(); ctx.fill();
    if (active) { ctx.fillStyle = 'rgba(116,226,180,.2)'; ctx.beginPath(); ctx.arc(x + 2, FLOOR_Y - 30, 17, 0, Math.PI * 2); ctx.fill(); }
  }

  function drawFinishFlag(worldX, offset) {
    const x = worldX - offset;
    if (x < -50 || x > VIEW_W + 50) return;
    ctx.fillStyle = '#fff4d5'; ctx.fillRect(x, FLOOR_Y - 132, 7, 132);
    ctx.fillStyle = '#5e72c8'; ctx.fillRect(x - 2, FLOOR_Y - 137, 11, 8);
    ctx.fillStyle = '#ff6f80';
    ctx.beginPath(); ctx.moveTo(x + 7, FLOOR_Y - 127); ctx.lineTo(x + 64, FLOOR_Y - 111); ctx.lineTo(x + 7, FLOOR_Y - 94); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '800 10px "DM Sans", sans-serif'; ctx.fillText('FINISH', x + 14, FLOOR_Y - 108);
    ctx.fillStyle = 'rgba(255,255,255,.72)'; ctx.beginPath(); ctx.ellipse(x + 2, FLOOR_Y + 2, 25, 5, 0, 0, Math.PI * 2); ctx.fill();
  }

  function drawPlayer() {
    const x = player.x - cameraX;
    const running = player.grounded && Math.abs(player.vx) > 0;
    const bounce = running ? Math.abs(Math.sin(player.walkTime)) * 3 : 0;
    const bodyY = player.y + bounce;
    const blink = player.invulnerable > 0 && Math.floor(now * 14) % 2 === 0;
    if (blink) return;

    ctx.fillStyle = 'rgba(38,76,88,.19)';
    ctx.beginPath(); ctx.ellipse(x + PLAYER_W / 2, player.y + PLAYER_H + 3, 18, 5, 0, 0, Math.PI * 2); ctx.fill();

    const legSwing = running ? Math.sin(player.walkTime) * 5 : 0;
    ctx.strokeStyle = '#34436f'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x + 12, bodyY + 36); ctx.lineTo(x + 11 - legSwing, bodyY + 46); ctx.moveTo(x + 23, bodyY + 36); ctx.lineTo(x + 23 + legSwing, bodyY + 46); ctx.stroke();
    ctx.strokeStyle = '#fff0ce'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x + 8 - legSwing, bodyY + 47); ctx.lineTo(x + 15 - legSwing, bodyY + 47); ctx.moveTo(x + 20 + legSwing, bodyY + 47); ctx.lineTo(x + 27 + legSwing, bodyY + 47); ctx.stroke();

    roundRect(x + 3, bodyY + 13, 28, 27, 9); ctx.fillStyle = '#7868d9'; ctx.fill();
    roundRect(x + 5, bodyY + 14, 24, 8, 5); ctx.fillStyle = '#a398ff'; ctx.fill();
    ctx.fillStyle = '#ffd6aa'; ctx.beginPath(); ctx.arc(x + 17, bodyY + 11, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4d426f';
    if (player.facing > 0) { ctx.beginPath(); ctx.arc(x + 22, bodyY + 10, 1.7, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.beginPath(); ctx.arc(x + 12, bodyY + 10, 1.7, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = '#ca7776'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x + 17, bodyY + 14, 3, .15, Math.PI - .15); ctx.stroke();
    ctx.fillStyle = '#f59a9b'; ctx.beginPath(); ctx.arc(x + 8, bodyY + 14, 3, 0, Math.PI * 2); ctx.arc(x + 26, bodyY + 14, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f6c958'; ctx.beginPath(); ctx.arc(x + 17, bodyY + 1, 8, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe08a'; ctx.fillRect(x + 8, bodyY + 1, 18, 3);
  }

  function render() {
    ctx.clearRect(0, 0, VIEW_W, VIEW_H);
    drawBackground();
    drawTerrain();
    drawPlayer();
  }

  function frame(timestamp) {
    const dt = lastFrame ? Math.min((timestamp - lastFrame) / 1000, 1 / 30) : 0;
    lastFrame = timestamp;
    update(dt);
    updateHud();
    render();
    requestAnimationFrame(frame);
  }

  function restart() {
    player.x = 72;
    player.y = FLOOR_Y - PLAYER_H;
    player.vx = 0;
    player.vy = 0;
    player.grounded = true;
    player.facing = 1;
    player.walkTime = 0;
    player.invulnerable = 0;
    cameraX = 0;
    score = 0;
    elapsed = 0;
    started = false;
    complete = false;
    lastCheckpoint = 72;
    for (const coin of coins) coin.collected = false;
    completionCard.hidden = true;
    canvasTip.style.display = 'flex';
    canvasTip.style.opacity = '1';
    gameMessage.innerHTML = '<span class="message-dot"></span> Ready when you are — press a move key to start!';
    input.left = false;
    input.right = false;
    input.jumpHeld = false;
    updateHud();
    canvas.focus({ preventScroll: true });
  }

  document.getElementById('restartButton').addEventListener('click', restart);
  document.getElementById('playAgainButton').addEventListener('click', restart);
  canvas.addEventListener('pointerdown', () => canvas.focus({ preventScroll: true }));

  updateHud();
  requestAnimationFrame(frame);
})();
