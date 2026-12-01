import * as THREE from 'three';

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return [canvas, canvas.getContext('2d')];
}

function createCarbonTextures() {
  const [diffCanvas, dctx] = makeCanvas(128, 128);
  const [bumpCanvas, bctx] = makeCanvas(128, 128);

  dctx.fillStyle = '#11141a';
  dctx.fillRect(0, 0, 128, 128);
  bctx.fillStyle = '#404040';
  bctx.fillRect(0, 0, 128, 128);

  const cell = 8;
  for (let y = 0; y < 128; y += cell) {
    for (let x = 0; x < 128; x += cell) {
      const ix = (x / cell) | 0;
      const iy = (y / cell) | 0;
      const phase = (ix + iy) % 4;

      // 2x2 twill weave shading
      if (phase === 0 || phase === 1) {
        const g = dctx.createLinearGradient(x, y, x + cell, y);
        g.addColorStop(0, '#161922');
        g.addColorStop(0.5, '#2c3240');
        g.addColorStop(1, '#151820');
        dctx.fillStyle = g;
        dctx.fillRect(x, y, cell - 1, cell - 1);

        bctx.fillStyle = '#c8c8c8';
        bctx.fillRect(x, y, cell - 1, cell - 1);
      } else {
        const g = dctx.createLinearGradient(x, y, x, y + cell);
        g.addColorStop(0, '#0f1218');
        g.addColorStop(0.5, '#222733');
        g.addColorStop(1, '#0e1015');
        dctx.fillStyle = g;
        dctx.fillRect(x, y, cell - 1, cell - 1);

        bctx.fillStyle = '#8a8a8a';
        bctx.fillRect(x, y, cell - 1, cell - 1);
      }
    }
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(6, 6);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(6, 6);

  return { map, bumpMap };
}

function createTireTreadBump() {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#787878';
  ctx.fillRect(0, 0, 256, 256);

  // Circumferential grooves
  ctx.fillStyle = '#181818';
  for (const x of [52, 102, 154, 204]) {
    ctx.fillRect(x - 5, 0, 10, 256);
  }

  // Angled directional sipes
  ctx.strokeStyle = '#202020';
  ctx.lineWidth = 6;
  for (let y = -32; y < 288; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y + 18);
    ctx.lineTo(128, y);
    ctx.lineTo(256, y + 18);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 7);
  return tex;
}

function createBrakeRotorTextures() {
  const [diffCanvas, dctx] = makeCanvas(512, 512);
  const [bumpCanvas, bctx] = makeCanvas(512, 512);

  const cx = 256;
  const cy = 256;

  // Metallic brushed rotor ring
  const radGrad = dctx.createRadialGradient(cx, cy, 70, cx, cy, 248);
  radGrad.addColorStop(0, '#2a2e36');
  radGrad.addColorStop(0.32, '#3a404a');
  radGrad.addColorStop(0.35, '#9ea7b4');
  radGrad.addColorStop(0.65, '#c6cdd7');
  radGrad.addColorStop(0.95, '#8f98a6');
  radGrad.addColorStop(1, '#3b414b');
  dctx.fillStyle = radGrad;
  dctx.fillRect(0, 0, 512, 512);

  bctx.fillStyle = '#b0b0b0';
  bctx.fillRect(0, 0, 512, 512);

  // Concentric lathe grooves
  for (let r = 92; r < 244; r += 4) {
    dctx.strokeStyle = r % 8 === 0 ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.12)';
    dctx.lineWidth = 1.2;
    dctx.beginPath();
    dctx.arc(cx, cy, r, 0, Math.PI * 2);
    dctx.stroke();
  }

  // Cross-drilled holes + curved cooling slots
  for (let i = 0; i < 18; i++) {
    const a = (i * Math.PI * 2) / 18;
    // Cooling slot
    dctx.strokeStyle = 'rgba(20,24,30,0.75)';
    dctx.lineWidth = 3.5;
    dctx.beginPath();
    dctx.moveTo(cx + Math.cos(a) * 115, cy + Math.sin(a) * 115);
    dctx.lineTo(cx + Math.cos(a + 0.16) * 234, cy + Math.sin(a + 0.16) * 234);
    dctx.stroke();

    bctx.strokeStyle = '#181818';
    bctx.lineWidth = 4;
    bctx.beginPath();
    bctx.moveTo(cx + Math.cos(a) * 115, cy + Math.sin(a) * 115);
    bctx.lineTo(cx + Math.cos(a + 0.16) * 234, cy + Math.sin(a + 0.16) * 234);
    bctx.stroke();

    // Cross-drilled spiral holes
    for (let h = 0; h < 3; h++) {
      const hr = 126 + h * 36;
      const ha = a + 0.24 + h * 0.055;
      const hx = cx + Math.cos(ha) * hr;
      const hy = cy + Math.sin(ha) * hr;
      dctx.fillStyle = '#161920';
      dctx.beginPath();
      dctx.arc(hx, hy, 4.2, 0, Math.PI * 2);
      dctx.fill();

      bctx.fillStyle = '#080808';
      bctx.beginPath();
      bctx.arc(hx, hy, 4.5, 0, Math.PI * 2);
      bctx.fill();
    }
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  return { map, bumpMap };
}

function createHoneycombGrilleTexture() {
  const [diffCanvas, dctx] = makeCanvas(128, 128);
  const [bumpCanvas, bctx] = makeCanvas(128, 128);

  dctx.fillStyle = '#07090d';
  dctx.fillRect(0, 0, 128, 128);
  bctx.fillStyle = '#181818';
  bctx.fillRect(0, 0, 128, 128);

  const r = 10;
  const dx = r * 1.5;
  const dy = r * Math.sqrt(3);

  const drawHex = (ctx, x, y, radius) => {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const px = x + Math.cos(a) * radius;
      const py = y + Math.sin(a) * radius;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  };

  dctx.strokeStyle = '#242934';
  dctx.lineWidth = 2.6;
  bctx.strokeStyle = '#d4d4d4';
  bctx.lineWidth = 2.8;

  for (let col = -1; col < 10; col++) {
    for (let row = -1; row < 10; row++) {
      const cx = col * dx;
      const cy = row * dy + (col % 2 === 0 ? 0 : dy / 2);
      drawHex(dctx, cx, cy, r * 0.92);
      drawHex(bctx, cx, cy, r * 0.92);
    }
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(5, 2.2);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(5, 2.2);

  return { map, bumpMap };
}

function createLicensePlateTexture() {
  const [canvas, ctx] = makeCanvas(512, 128);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 512, 128);

  // Outer dark bevel border
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 504, 120);

  // EU blue left strip
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(8, 8, 56, 112);

  // EU stars circle
  ctx.fillStyle = '#facc15';
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12;
    ctx.beginPath();
    ctx.arc(36 + Math.cos(a) * 15, 42 + Math.sin(a) * 15, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('P', 36, 98);

  // Plate text
  ctx.fillStyle = '#0f172a';
  ctx.font = '900 54px Consolas, Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('AUTO-3D', 284, 68);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDashboardClusterTexture() {
  const [canvas, ctx] = makeCanvas(512, 192);
  ctx.fillStyle = '#050811';
  ctx.fillRect(0, 0, 512, 192);

  // Subtle background grid
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 192);
    ctx.stroke();
  }

  // Left & Right tachometer / speed gauges
  const drawDial = (cx, cy, r, valText, unit, accent, pct) => {
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 0.78, Math.PI * 2.22);
    ctx.stroke();

    ctx.strokeStyle = accent;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI * 0.78, Math.PI * (0.78 + pct * 1.44));
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 28px Consolas, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(valText, cx, cy + 6);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '12px Segoe UI, sans-serif';
    ctx.fillText(unit, cx, cy + 25);
  };

  drawDial(110, 102, 66, '8.5', 'x1000 RPM', '#ef4444', 0.74);
  drawDial(402, 102, 66, '312', 'KM/H', '#38bdf8', 0.82);

  // Center gear & boost telemetry
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 14px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TRACK MODE', 256, 44);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '900 48px Consolas, sans-serif';
  ctx.fillText('4', 256, 105);

  ctx.fillStyle = '#10b981';
  ctx.font = 'bold 13px Consolas, sans-serif';
  ctx.fillText('OIL 98°C  •  1.4 BAR', 256, 148);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLeatherTexture() {
  const [canvas, ctx] = makeCanvas(128, 128);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 1400; i++) {
    const x = Math.random() * 128;
    const y = Math.random() * 128;
    const v = 105 + Math.floor(Math.random() * 50);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 2, 2);
  }
  // Subtle quilted diamond stitch
  ctx.strokeStyle = '#323232';
  ctx.lineWidth = 1.3;
  for (let i = -128; i < 256; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, 128);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i + 128, 0);
    ctx.lineTo(i, 128);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function createEngineBlockTexture() {
  const [canvas, ctx] = makeCanvas(128, 128);
  ctx.fillStyle = '#8a929e';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 1800; i++) {
    const v = 110 + Math.floor(Math.random() * 45);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
    ctx.fillRect(Math.random() * 128, Math.random() * 128, 2, 2);
  }
  // Cooling ribs
  ctx.fillStyle = 'rgba(30,34,42,0.35)';
  for (let y = 8; y < 128; y += 16) {
    ctx.fillRect(0, y, 128, 4);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createRadiatorFinTexture() {
  const [canvas, ctx] = makeCanvas(128, 128);
  ctx.fillStyle = '#202630';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#8e99a8';
  for (let y = 0; y < 128; y += 4) {
    ctx.fillRect(0, y, 128, 1.5);
  }
  ctx.fillStyle = 'rgba(200,212,228,0.45)';
  for (let x = 0; x < 128; x += 16) {
    ctx.fillRect(x, 0, 2, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

let cachedTextures = null;

export function getAutomotiveTextures() {
  if (cachedTextures) return cachedTextures;

  const carbon = createCarbonTextures();
  const tireBump = createTireTreadBump();
  const rotor = createBrakeRotorTextures();
  const grille = createHoneycombGrilleTexture();
  const plate = createLicensePlateTexture();
  const cluster = createDashboardClusterTexture();
  const leatherBump = createLeatherTexture();
  const engineBump = createEngineBlockTexture();
  const radiator = createRadiatorFinTexture();

  cachedTextures = {
    carbonMap: carbon.map,
    carbonBump: carbon.bumpMap,
    tireBump,
    rotorMap: rotor.map,
    rotorBump: rotor.bumpMap,
    grilleMap: grille.map,
    grilleBump: grille.bumpMap,
    plateMap: plate,
    clusterMap: cluster,
    leatherBump,
    engineBump,
    radiatorMap: radiator,
  };
  return cachedTextures;
}
