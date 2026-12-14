/**
 * OmniFinder — Interactive 3D Spinning ASCII Image
 *
 * A single true-3D slab rendered purely in crisp monospace ASCII:
 * - Front face: crisp ASCII photo representation (alpine landscape + sun)
 * - Back face:  normalized embedding vector matrix (`[ 0.842, -0.194, ... ]`)
 * - 3D edges:   extruded ASCII frame thickness visible while turning
 *
 * Interactive & efficient:
 * - Slow, calm rotation; cursor movement tilts & steers smoothly; drag to spin.
 * - Auto-pauses off-screen and on hidden tabs.
 */
(function () {
  'use strict';

  const canvas = document.getElementById('ascii-carousel');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  // Front face ASCII layout (30 cols x 21 rows — crisp photo frame & alpine scene)
  const FRONT_ART = [
    '+----------------------------+',
    '|  IMG_4829.jpg        [IMG] |',
    '+----------------------------+',
    '|     .   *      ___         |',
    '|               /   \\    .   |',
    '|     .--.     |  O  |       |',
    '|    (    )     \\___/        |',
    '|               / | \\        |',
    '|              /\\            |',
    '|             /  \\      /\\   |',
    '|      /\\    / :: \\    /  \\  |',
    '|     /  \\  / :::: \\  / :: \\ |',
    '|    / :: \\/ :::::: \\/ :::: \\|',
    '|   / ::::  ::::::::  :::::: |',
    '|  /::::::::::::::::::::::::\\|',
    '| ~~~~~~~~~~~~~~~~~~~~~~~~~~ |',
    '|   ~~  ~~~   ~~~~   ~~  ~~  |',
    '|     ~    ~~     ~    ~~    |',
    '+----------------------------+',
    '|  4032 x 3024 · RAW PIXELS  |',
    '+----------------------------+'
  ];

  // Back face ASCII layout (matching 30 cols x 21 rows — embedding vector matrix)
  const BACK_ART = [
    '+----------------------------+',
    '|  EMBEDDING          [768d] |',
    '+----------------------------+',
    '|                            |',
    '|  [  0.842, -0.194,  0.517 ]|',
    '|  [ -0.328,  0.901, -0.084 ]|',
    '|  [  0.615,  0.273, -0.742 ]|',
    '|  [ -0.119,  0.488,  0.831 ]|',
    '|  [  0.394, -0.652,  0.127 ]|',
    '|  [  0.726,  0.045, -0.509 ]|',
    '|  [ -0.481,  0.812,  0.264 ]|',
    '|  [  0.219, -0.537,  0.693 ]|',
    '|  [  0.904,  0.162, -0.388 ]|',
    '|  [ -0.073,  0.648,  0.415 ]|',
    '|                            |',
    '|  |||||::::|||||||:::|||||  |',
    '|  ::||||:::|||:||||||::::|  |',
    '|                            |',
    '+----------------------------+',
    '|  ||v|| = 1.000 · ON-DEVICE |',
    '+----------------------------+'
  ];

  const ROWS = FRONT_ART.length;
  const COLS = 30;
  const HALF_W = 0.96;
  const HALF_H = 1.06;
  const HALF_D = 0.085; // 3D slab thickness

  function colToX(c) {
    return ((c / (COLS - 1)) * 2 - 1) * HALF_W;
  }

  function rowToY(r) {
    return (1 - (r / (ROWS - 1)) * 2) * HALF_H;
  }

  // Build front face points (local +Z)
  const frontPoints = [];
  for (let r = 0; r < ROWS; r++) {
    const line = FRONT_ART[r];
    for (let c = 0; c < line.length; c++) {
      const ch = line[c];
      if (ch === ' ') continue;
      const isBorder = r === 0 || r === 2 || r === 18 || r === ROWS - 1 || c === 0 || c === COLS - 1;
      const isTitle = r === 1 && c >= 2 && c <= COLS - 2;
      const isFooter = r === 19 && c >= 2 && c <= COLS - 2;
      const isSun = r >= 3 && r <= 7 && c >= 14 && c <= 23;
      const isWater = r >= 15 && r <= 17;
      frontPoints.push({
        x: colToX(c),
        y: rowToY(r),
        z: HALF_D,
        ch,
        role: isTitle ? 'title'
          : isFooter ? 'footer'
          : isSun ? 'sun'
          : isWater ? 'accent'
          : isBorder ? 'border'
          : 'body'
      });
    }
  }

  // Build back face points (local -Z, X mirrored so it reads left-to-right when flipped 180 deg)
  const backPoints = [];
  for (let r = 0; r < ROWS; r++) {
    const line = BACK_ART[r];
    for (let c = 0; c < line.length; c++) {
      const ch = line[c];
      if (ch === ' ') continue;
      const isBorder = r === 0 || r === 2 || r === 18 || r === ROWS - 1 || c === 0 || c === COLS - 1;
      const isTitle = r === 1 && c >= 2 && c <= COLS - 2;
      const isFooter = r === 19 && c >= 2 && c <= COLS - 2;
      const isNums = r >= 4 && r <= 13 && c >= 2 && c <= COLS - 2;
      const isBar = (r === 15 || r === 16) && c >= 2 && c <= COLS - 2;
      backPoints.push({
        x: -colToX(c),
        y: rowToY(r),
        z: -HALF_D,
        ch,
        role: isTitle ? 'title'
          : isFooter ? 'footer'
          : (isNums || isBar) ? 'accent'
          : isBorder ? 'border'
          : 'body'
      });
    }
  }

  // Build 3D extruded edge points along left, right, top, and bottom of the slab
  const edgePoints = [];
  const zLayers = [-HALF_D * 0.55, 0, HALF_D * 0.55];

  for (let r = 0; r < ROWS; r++) {
    const y = rowToY(r);
    for (let k = 0; k < zLayers.length; k++) {
      const z = zLayers[k];
      edgePoints.push({ x: colToX(0), y, z, nx: -1, ny: 0, nz: 0, ch: k === 1 ? '|' : ':' });
      edgePoints.push({ x: colToX(COLS - 1), y, z, nx: 1, ny: 0, nz: 0, ch: k === 1 ? '|' : ':' });
    }
  }
  for (let c = 0; c < COLS; c += 2) {
    const x = colToX(c);
    for (let k = 0; k < zLayers.length; k++) {
      const z = zLayers[k];
      edgePoints.push({ x, y: rowToY(0), z, nx: 0, ny: 1, nz: 0, ch: k === 1 ? '=' : '-' });
      edgePoints.push({ x, y: rowToY(ROWS - 1), z, nx: 0, ny: -1, nz: 0, ch: k === 1 ? '=' : '-' });
    }
  }

  const SHADOW_COLS = 23;

  // Viewport sizing
  let cssW = 680;
  let cssH = 540;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    cssW = rect.width;
    cssH = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reducedMotion) drawFrame(0);
  }

  // Rotation & cursor interaction state
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let yaw = -0.28;
  let pitch = 0.12;
  let targetPitch = 0.12;
  let targetYawOffset = 0;
  let smoothYawOffset = 0;
  let pointerActive = false;
  let isDragging = false;
  let lastDragX = 0;
  let dragVel = 0;

  // Power-saving guards
  let inViewport = true;
  let pageVisible = !document.hidden;
  let rafId = null;
  let lastFrameMs = 0;

  function rotate3D(x, y, z, sinY, cosY, sinX, cosX) {
    const x1 = x * cosY + z * sinY;
    const z1 = -x * sinY + z * cosY;
    const y2 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;
    return { x: x1, y: y2, z: z2 };
  }

  function roleColor(role, shade, isBack) {
    const a = (0.48 + shade * 0.52).toFixed(2);
    if (role === 'title') {
      return isBack
        ? `rgba(37, 99, 235, ${a})`
        : `rgba(15, 23, 42, ${a})`;
    }
    if (role === 'footer') {
      return `rgba(71, 85, 105, ${(0.42 + shade * 0.45).toFixed(2)})`;
    }
    if (role === 'sun') {
      return `rgba(14, 165, 233, ${a})`;
    }
    if (role === 'accent') {
      return isBack
        ? `rgba(2, 132, 199, ${a})`
        : `rgba(37, 99, 235, ${(0.45 + shade * 0.52).toFixed(2)})`;
    }
    if (role === 'border') {
      return `rgba(37, 99, 235, ${(0.38 + shade * 0.54).toFixed(2)})`;
    }
    return `rgba(15, 23, 42, ${(0.40 + shade * 0.52).toFixed(2)})`;
  }

  function drawFrame(now) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    const cx = cssW * 0.5;
    const cy = cssH * 0.47 + Math.sin(now * 0.0012) * 5;
    // Larger scale so the 3D ASCII image generously fills the hero stage
    const unit = Math.min(cssW * 0.35, cssH * 0.39, 205);
    const fov = unit * 4.5;

    const activeYaw = yaw + smoothYawOffset;
    const activePitch = pitch;
    const sinY = Math.sin(activeYaw);
    const cosY = Math.cos(activeYaw);
    const sinX = Math.sin(activePitch);
    const cosX = Math.cos(activePitch);

    // Soft bright-blue ambient radial halo behind the floating image
    const halo = ctx.createRadialGradient(cx, cy, 14, cx, cy, unit * 1.45);
    halo.addColorStop(0, 'rgba(56, 189, 248, 0.13)');
    halo.addColorStop(0.6, 'rgba(37, 99, 235, 0.04)');
    halo.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, unit * 1.45, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Subtle ASCII floor shadow directly beneath the object
    const shadowY = cssH * 0.47 + unit * 1.24;
    const shadowSpread = (0.35 + Math.abs(cosY) * 0.65) * unit * 0.92;
    ctx.font = '500 10.5px "JetBrains Mono", monospace';
    for (let i = 0; i < SHADOW_COLS; i++) {
      const t = (i / (SHADOW_COLS - 1)) * 2 - 1;
      const sx = cx + t * shadowSpread;
      const falloff = 1 - t * t;
      ctx.fillStyle = `rgba(37, 99, 235, ${(falloff * 0.22).toFixed(2)})`;
      ctx.fillText(falloff > 0.65 ? '-' : '·', sx, shadowY);
    }

    const fNorm = rotate3D(0, 0, 1, sinY, cosY, sinX, cosX);
    const facingFront = fNorm.z >= 0;

    // 1. Draw visible 3D slab side edges
    for (let i = 0; i < edgePoints.length; i++) {
      const e = edgePoints[i];
      const en = rotate3D(e.nx, e.ny, e.nz, sinY, cosY, sinX, cosX);
      if (en.z <= -0.05) continue;

      const p = rotate3D(e.x, e.y, e.z, sinY, cosY, sinX, cosX);
      const scale = fov / (fov - p.z * unit);
      const sx = cx + p.x * unit * scale;
      const sy = cy - p.y * unit * scale;

      const fontSize = Math.max(9, Math.round(12 * scale));
      ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
      const alpha = (0.28 + Math.max(0, en.z) * 0.62).toFixed(2);
      ctx.fillStyle = `rgba(37, 99, 235, ${alpha})`;
      ctx.fillText(e.ch, sx, sy);
    }

    // 2. Draw active face (Front Photo or Back Embedding Matrix)
    const facePts = facingFront ? frontPoints : backPoints;
    const faceCos = Math.abs(fNorm.z);

    if (faceCos > 0.04) {
      // Airy, semi-transparent glass-white backing so the dot-grid subtly shines through
      const zPlane = facingFront ? HALF_D : -HALF_D;
      const corners = [
        rotate3D(-HALF_W, HALF_H, zPlane, sinY, cosY, sinX, cosX),
        rotate3D(HALF_W, HALF_H, zPlane, sinY, cosY, sinX, cosX),
        rotate3D(HALF_W, -HALF_H, zPlane, sinY, cosY, sinX, cosX),
        rotate3D(-HALF_W, -HALF_H, zPlane, sinY, cosY, sinX, cosX)
      ].map((pt) => {
        const s = fov / (fov - pt.z * unit);
        return { sx: cx + pt.x * unit * s, sy: cy - pt.y * unit * s };
      });

      ctx.beginPath();
      ctx.moveTo(corners[0].sx, corners[0].sy);
      ctx.lineTo(corners[1].sx, corners[1].sy);
      ctx.lineTo(corners[2].sx, corners[2].sy);
      ctx.lineTo(corners[3].sx, corners[3].sy);
      ctx.closePath();
      ctx.fillStyle = `rgba(255, 255, 255, ${(0.34 * faceCos).toFixed(2)})`;
      ctx.fill();

      const nx = facingFront ? fNorm.x : -fNorm.x;
      const ny = facingFront ? fNorm.y : -fNorm.y;
      const nz = Math.abs(fNorm.z);
      const shade = Math.max(0.18, Math.min(1, nz * 0.8 + nx * -0.25 + ny * 0.25));

      let lastSize = -1;
      for (let i = 0; i < facePts.length; i++) {
        const pt = facePts[i];
        const r = rotate3D(pt.x, pt.y, pt.z, sinY, cosY, sinX, cosX);
        const scale = fov / (fov - r.z * unit);
        const sx = cx + r.x * unit * scale;
        const sy = cy - r.y * unit * scale;

        const fontSize = Math.max(9.5, Math.round(13.2 * scale));
        if (fontSize !== lastSize) {
          lastSize = fontSize;
          ctx.font = `600 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
        }

        ctx.fillStyle = roleColor(pt.role, shade * Math.min(1, faceCos * 2.2), !facingFront);
        ctx.fillText(pt.ch, sx, sy);
      }
    }
  }

  function tick(now) {
    if (!inViewport || !pageVisible) {
      rafId = null;
      return;
    }

    const minInterval = pointerActive || isDragging || Math.abs(dragVel) > 0.002 ? 15 : 26;
    if (now - lastFrameMs >= minInterval) {
      const dt = Math.min((now - lastFrameMs) * 0.001, 0.05);
      lastFrameMs = now;

      pitch += (targetPitch - pitch) * Math.min(1, dt * 6);
      smoothYawOffset += (targetYawOffset - smoothYawOffset) * Math.min(1, dt * 5);

      if (!isDragging) {
        // Slower, calmer continuous spin
        yaw += (0.24 + dragVel) * dt;
        dragVel *= Math.pow(0.06, dt);
      }

      drawFrame(now);
    }

    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (reducedMotion || rafId !== null || !inViewport || !pageVisible) return;
    lastFrameMs = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    pointerActive = true;
    targetYawOffset = nx * 0.5;
    targetPitch = 0.12 - ny * 0.32;

    if (isDragging) {
      const dx = e.clientX - lastDragX;
      lastDragX = e.clientX;
      yaw += dx * 0.011;
      dragVel = dx * 0.12;
    }

    if (reducedMotion) {
      yaw = -0.28 + nx * 1.4;
      drawFrame(performance.now());
    }
  }, { passive: true });

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    lastDragX = e.clientX;
    dragVel = 0;
  }, { passive: true });

  window.addEventListener('pointerup', () => {
    isDragging = false;
  }, { passive: true });

  canvas.addEventListener('pointerleave', () => {
    pointerActive = false;
    targetYawOffset = 0;
    targetPitch = 0.12;
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0].isIntersecting;
        if (inViewport) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);
  }

  document.addEventListener('visibilitychange', () => {
    pageVisible = !document.hidden;
    if (pageVisible) startLoop();
    else stopLoop();
  });

  window.addEventListener('resize', resize, { passive: true });

  resize();
  drawFrame(performance.now());
  startLoop();
})();
