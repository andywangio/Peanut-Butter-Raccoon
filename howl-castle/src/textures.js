import * as THREE from 'three';

function makeSeededRand(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makeCanvas(w = 512, h = 512) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTexture(canvas, { repeatX = 1, repeatY = 1, srgb = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates a full PBR material library matching the exact weathered steampunk
 * and storybook European materials in the Howl's Moving Castle reference sheets.
 */
export function createCastleMaterials() {
  const rand = makeSeededRand(2026);

  // 1. Rusted Riveted Iron Armor Plates (Diffuse + Bump + Roughness)
  const ironDiffC = makeCanvas(512, 512);
  const ironBumpC = makeCanvas(512, 512);
  const id = ironDiffC.getContext('2d');
  const ib = ironBumpC.getContext('2d');

  id.fillStyle = '#5e5b58';
  id.fillRect(0, 0, 512, 512);
  ib.fillStyle = '#808080';
  ib.fillRect(0, 0, 512, 512);

  // Subtle steel tonal variation & patina blotches
  for (let i = 0; i < 420; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 14 + rand() * 58;
    const isRust = rand() < 0.42;
    const isTeal = !isRust && rand() < 0.14;
    const g = id.createRadialGradient(x, y, 2, x, y, r);
    if (isRust) {
      g.addColorStop(0, `rgba(148, 76, 44, ${0.18 + rand() * 0.28})`);
      g.addColorStop(1, 'rgba(148, 76, 44, 0)');
    } else if (isTeal) {
      g.addColorStop(0, `rgba(92, 122, 114, ${0.14 + rand() * 0.18})`);
      g.addColorStop(1, 'rgba(92, 122, 114, 0)');
    } else {
      const v = Math.floor(60 + rand() * 75);
      g.addColorStop(0, `rgba(${v}, ${v - 2}, ${v - 4}, ${0.18 + rand() * 0.22})`);
      g.addColorStop(1, 'rgba(80, 80, 80, 0)');
    }
    id.fillStyle = g;
    id.beginPath();
    id.arc(x, y, r, 0, Math.PI * 2);
    id.fill();

    // Matching surface pitting in bump
    ib.fillStyle = `rgba(${rand() > 0.5 ? 165 : 95}, 128, 128, 0.14)`;
    ib.beginPath();
    ib.arc(x, y, r * 0.45, 0, Math.PI * 2);
    ib.fill();
  }

  // Armor panel seam grid + rust drips + rivets
  const rows = [0, 128, 256, 384, 512];
  for (let r = 0; r < rows.length - 1; r++) {
    const y0 = rows[r];
    const y1 = rows[r + 1];
    const offset = (r % 2) * 85;
    // Horizontal recessed seam
    id.fillStyle = 'rgba(26, 20, 18, 0.72)';
    id.fillRect(0, y0, 512, 4);
    id.fillStyle = 'rgba(205, 195, 185, 0.22)';
    id.fillRect(0, y0 + 4, 512, 2);
    ib.fillStyle = '#242424';
    ib.fillRect(0, y0, 512, 4);

    // Rust drips down from seam
    for (let dx = 12; dx < 512; dx += 26 + rand() * 34) {
      const len = 14 + rand() * 44;
      const g = id.createLinearGradient(dx, y0 + 3, dx, y0 + len);
      g.addColorStop(0, 'rgba(135, 62, 32, 0.48)');
      g.addColorStop(1, 'rgba(135, 62, 32, 0)');
      id.fillStyle = g;
      id.fillRect(dx - 3, y0 + 3, 6 + rand() * 5, len);
    }

    // Vertical panel seams
    for (let x = offset; x < 512; x += 170) {
      id.fillStyle = 'rgba(26, 20, 18, 0.68)';
      id.fillRect(x, y0, 4, y1 - y0);
      ib.fillStyle = '#242424';
      ib.fillRect(x, y0, 4, y1 - y0);
    }

    // Painted rivet rows along panel edges
    for (let rx = 14; rx < 512; rx += 22) {
      for (const ry of [y0 + 11, y1 - 10]) {
        id.fillStyle = 'rgba(25, 20, 18, 0.65)';
        id.beginPath();
        id.arc(rx + 1.2, ry + 1.2, 3.3, 0, Math.PI * 2);
        id.fill();
        id.fillStyle = '#8b837b';
        id.beginPath();
        id.arc(rx, ry, 2.8, 0, Math.PI * 2);
        id.fill();
        ib.fillStyle = '#f0f0f0';
        ib.beginPath();
        ib.arc(rx, ry, 3.0, 0, Math.PI * 2);
        ib.fill();
      }
    }
  }

  const ironMat = new THREE.MeshStandardMaterial({
    map: toTexture(ironDiffC, { repeatX: 2, repeatY: 2 }),
    bumpMap: toTexture(ironBumpC, { repeatX: 2, repeatY: 2, srgb: false }),
    bumpScale: 0.045,
    roughness: 0.66,
    metalness: 0.58,
  });

  const darkIronMat = new THREE.MeshStandardMaterial({
    map: toTexture(ironDiffC, { repeatX: 1, repeatY: 1 }),
    bumpMap: toTexture(ironBumpC, { repeatX: 1, repeatY: 1, srgb: false }),
    bumpScale: 0.035,
    color: new THREE.Color(0x9a928c),
    roughness: 0.62,
    metalness: 0.68,
  });

  const rustyIronMat = new THREE.MeshStandardMaterial({
    map: toTexture(ironDiffC, { repeatX: 1, repeatY: 1 }),
    bumpMap: toTexture(ironBumpC, { repeatX: 1, repeatY: 1, srgb: false }),
    bumpScale: 0.04,
    color: new THREE.Color(0xb88062),
    roughness: 0.78,
    metalness: 0.45,
  });

  const chromePistonMat = new THREE.MeshStandardMaterial({
    color: 0xb6b9bc,
    roughness: 0.34,
    metalness: 0.85,
  });

  // 2. Oxidized Verdigris Copper Dome
  const copDiffC = makeCanvas(512, 512);
  const copBumpC = makeCanvas(512, 512);
  const cd = copDiffC.getContext('2d');
  const cb = copBumpC.getContext('2d');
  cd.fillStyle = '#6ba08d';
  cd.fillRect(0, 0, 512, 512);
  cb.fillStyle = '#808080';
  cb.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 320; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 16 + rand() * 64;
    const g = cd.createRadialGradient(x, y, 2, x, y, r);
    const roll = rand();
    if (roll < 0.35) {
      g.addColorStop(0, 'rgba(138, 186, 165, 0.32)');
      g.addColorStop(1, 'rgba(138, 186, 165, 0)');
    } else if (roll < 0.68) {
      g.addColorStop(0, 'rgba(72, 118, 102, 0.30)');
      g.addColorStop(1, 'rgba(72, 118, 102, 0)');
    } else {
      g.addColorStop(0, 'rgba(126, 84, 58, 0.28)');
      g.addColorStop(1, 'rgba(126, 84, 58, 0)');
    }
    cd.fillStyle = g;
    cd.beginPath();
    cd.arc(x, y, r, 0, Math.PI * 2);
    cd.fill();
  }
  for (let x = 0; x < 512; x += 64) {
    cd.fillStyle = 'rgba(38, 56, 48, 0.55)';
    cd.fillRect(x, 0, 3, 512);
    cb.fillStyle = '#303030';
    cb.fillRect(x, 0, 3, 512);
    for (let y = 12; y < 512; y += 22) {
      cd.fillStyle = '#4c6d5f';
      cd.beginPath();
      cd.arc(x + 8, y, 2.4, 0, Math.PI * 2);
      cd.fill();
      cb.fillStyle = '#e8e8e8';
      cb.beginPath();
      cb.arc(x + 8, y, 2.4, 0, Math.PI * 2);
      cb.fill();
    }
  }

  const copperDomeMat = new THREE.MeshStandardMaterial({
    map: toTexture(copDiffC, { repeatX: 2, repeatY: 1 }),
    bumpMap: toTexture(copBumpC, { repeatX: 2, repeatY: 1, srgb: false }),
    bumpScale: 0.035,
    roughness: 0.64,
    metalness: 0.42,
  });

  // 3. Weathered Plaster (Half-Timber Walls)
  const plasC = makeCanvas(512, 512);
  const plasB = makeCanvas(512, 512);
  const pd = plasC.getContext('2d');
  const pb = plasB.getContext('2d');
  pd.fillStyle = '#dfd5c0';
  pd.fillRect(0, 0, 512, 512);
  pb.fillStyle = '#808080';
  pb.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 380; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 10 + rand() * 48;
    const g = pd.createRadialGradient(x, y, 1, x, y, r);
    const warm = rand() < 0.5;
    g.addColorStop(0, warm ? 'rgba(176, 152, 118, 0.22)' : 'rgba(128, 122, 102, 0.16)');
    g.addColorStop(1, 'rgba(176, 152, 118, 0)');
    pd.fillStyle = g;
    pd.beginPath();
    pd.arc(x, y, r, 0, Math.PI * 2);
    pd.fill();

    pb.fillStyle = `rgba(${rand() > 0.5 ? 150 : 105}, 128, 128, 0.18)`;
    pb.beginPath();
    pb.arc(x, y, r * 0.4, 0, Math.PI * 2);
    pb.fill();
  }
  // Exposed brick patches peeking through aged plaster
  for (let p = 0; p < 4; p++) {
    const px = 40 + rand() * 380;
    const py = 40 + rand() * 380;
    for (let br = 0; br < 4; br++) {
      for (let bc = 0; bc < 3; bc++) {
        pd.fillStyle = `rgb(${155 + Math.floor(rand() * 25)}, ${105 + Math.floor(rand() * 20)}, ${82 + Math.floor(rand() * 15)})`;
        pd.fillRect(px + bc * 22 + (br % 2) * 10, py + br * 11, 19, 8);
        pb.fillStyle = '#525252';
        pb.fillRect(px + bc * 22 + (br % 2) * 10, py + br * 11, 19, 8);
      }
    }
  }

  const plasterMat = new THREE.MeshStandardMaterial({
    map: toTexture(plasC),
    bumpMap: toTexture(plasB, { srgb: false }),
    bumpScale: 0.03,
    roughness: 0.9,
    metalness: 0.0,
  });

  // 4. Aged Dark Oak Timber & Wood Planks
  const woodC = makeCanvas(256, 256);
  const wd = woodC.getContext('2d');
  wd.fillStyle = '#5a4431';
  wd.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 160; i++) {
    wd.fillStyle = rand() > 0.5 ? 'rgba(40, 28, 18, 0.25)' : 'rgba(110, 86, 62, 0.18)';
    wd.fillRect(0, rand() * 256, 256, 1 + rand() * 3);
  }
  const timberMat = new THREE.MeshStandardMaterial({
    map: toTexture(woodC),
    roughness: 0.86,
    metalness: 0.02,
  });

  const plankC = makeCanvas(256, 256);
  const plk = plankC.getContext('2d');
  plk.fillStyle = '#755a41';
  plk.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 24) {
    plk.fillStyle = `rgba(${90 + Math.floor(rand() * 35)}, ${68 + Math.floor(rand() * 25)}, ${48 + Math.floor(rand() * 18)}, 0.65)`;
    plk.fillRect(x + 2, 0, 20, 256);
    plk.fillStyle = 'rgba(32, 22, 14, 0.78)';
    plk.fillRect(x, 0, 2, 256);
  }
  const woodPlankMat = new THREE.MeshStandardMaterial({
    map: toTexture(plankC, { repeatX: 2, repeatY: 1 }),
    roughness: 0.88,
    metalness: 0.0,
  });

  // 5. Terracotta Roof Tiles (with moss accents)
  const terraC = makeCanvas(512, 512);
  const terraB = makeCanvas(512, 512);
  const td = terraC.getContext('2d');
  const tb = terraB.getContext('2d');
  td.fillStyle = '#a85b3f';
  td.fillRect(0, 0, 512, 512);
  tb.fillStyle = '#404040';
  tb.fillRect(0, 0, 512, 512);

  for (let row = 0; row < 16; row++) {
    const y = row * 32;
    const off = (row % 2) * 16;
    for (let col = -1; col < 17; col++) {
      const x = col * 32 + off;
      const shade = rand();
      const r = Math.floor(155 + shade * 45);
      const g = Math.floor(78 + shade * 34);
      const b = Math.floor(54 + shade * 24);
      td.fillStyle = `rgb(${r},${g},${b})`;
      td.fillRect(x + 1, y + 1, 29, 28);
      td.fillStyle = 'rgba(42, 20, 14, 0.55)';
      td.fillRect(x, y + 29, 32, 3);

      tb.fillStyle = '#d4d4d4';
      tb.fillRect(x + 2, y + 2, 27, 26);
    }
  }
  // Subtle green moss along lower eaves
  for (let i = 0; i < 65; i++) {
    const x = rand() * 512;
    const y = 340 + rand() * 170;
    const g = td.createRadialGradient(x, y, 2, x, y, 18 + rand() * 24);
    g.addColorStop(0, 'rgba(92, 118, 56, 0.55)');
    g.addColorStop(1, 'rgba(92, 118, 56, 0)');
    td.fillStyle = g;
    td.beginPath();
    td.arc(x, y, 40, 0, Math.PI * 2);
    td.fill();
  }
  const terracottaMat = new THREE.MeshStandardMaterial({
    map: toTexture(terraC, { repeatX: 1.5, repeatY: 1.5 }),
    bumpMap: toTexture(terraB, { repeatX: 1.5, repeatY: 1.5, srgb: false }),
    bumpScale: 0.055,
    roughness: 0.85,
    metalness: 0.04,
  });

  // 6. Blue-Grey Slate Roof Shingles
  const slateC = makeCanvas(512, 512);
  const slateB = makeCanvas(512, 512);
  const sd = slateC.getContext('2d');
  const sb = slateB.getContext('2d');
  sd.fillStyle = '#5e656c';
  sd.fillRect(0, 0, 512, 512);
  sb.fillStyle = '#404040';
  sb.fillRect(0, 0, 512, 512);

  for (let row = 0; row < 16; row++) {
    const y = row * 32;
    const off = (row % 2) * 16;
    for (let col = -1; col < 17; col++) {
      const x = col * 32 + off;
      const v = Math.floor(82 + rand() * 44);
      sd.fillStyle = `rgb(${v}, ${v + 4}, ${v + 10})`;
      sd.fillRect(x + 1, y + 1, 29, 28);
      sd.fillStyle = 'rgba(24, 28, 34, 0.6)';
      sd.fillRect(x, y + 29, 32, 3);
      sb.fillStyle = '#cccccc';
      sb.fillRect(x + 2, y + 2, 27, 26);
    }
  }
  for (let i = 0; i < 45; i++) {
    const x = rand() * 512;
    const y = 320 + rand() * 190;
    const g = sd.createRadialGradient(x, y, 2, x, y, 24);
    g.addColorStop(0, 'rgba(98, 118, 62, 0.42)');
    g.addColorStop(1, 'rgba(98, 118, 62, 0)');
    sd.fillStyle = g;
    sd.beginPath();
    sd.arc(x, y, 28, 0, Math.PI * 2);
    sd.fill();
  }
  const slateMat = new THREE.MeshStandardMaterial({
    map: toTexture(slateC, { repeatX: 2, repeatY: 2 }),
    bumpMap: toTexture(slateB, { repeatX: 2, repeatY: 2, srgb: false }),
    bumpScale: 0.05,
    roughness: 0.82,
    metalness: 0.08,
  });

  // 7. Medieval Limestone Masonry & Brick
  const stoneC = makeCanvas(512, 512);
  const stoneB = makeCanvas(512, 512);
  const std = stoneC.getContext('2d');
  const stb = stoneB.getContext('2d');
  std.fillStyle = '#9b9589';
  std.fillRect(0, 0, 512, 512);
  stb.fillStyle = '#383838';
  stb.fillRect(0, 0, 512, 512);

  for (let row = 0; row < 12; row++) {
    const y = row * 42.6;
    const off = (row % 2) * 36;
    for (let col = -1; col < 8; col++) {
      const x = col * 74 + off;
      const v = Math.floor(142 + rand() * 44);
      std.fillStyle = `rgb(${v + 6}, ${v + 2}, ${v - 8})`;
      std.fillRect(x + 3, y + 3, 68, 36);
      stb.fillStyle = '#d0d0d0';
      stb.fillRect(x + 4, y + 4, 66, 34);
    }
  }
  const stoneMat = new THREE.MeshStandardMaterial({
    map: toTexture(stoneC, { repeatX: 2, repeatY: 2 }),
    bumpMap: toTexture(stoneB, { repeatX: 2, repeatY: 2, srgb: false }),
    bumpScale: 0.055,
    roughness: 0.92,
    metalness: 0.0,
  });

  const brickC = makeCanvas(256, 256);
  const bkd = brickC.getContext('2d');
  bkd.fillStyle = '#8b8378';
  bkd.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 14; row++) {
    const y = row * 18.2;
    const off = (row % 2) * 18;
    for (let col = -1; col < 8; col++) {
      const x = col * 36 + off;
      bkd.fillStyle = `rgb(${155 + Math.floor(rand() * 32)}, ${84 + Math.floor(rand() * 24)}, ${64 + Math.floor(rand() * 18)})`;
      bkd.fillRect(x + 2, y + 2, 32, 14);
    }
  }
  const brickMat = new THREE.MeshStandardMaterial({
    map: toTexture(brickC, { repeatX: 1.5, repeatY: 1.5 }),
    roughness: 0.88,
    metalness: 0.0,
  });

  const darkRecessMat = new THREE.MeshStandardMaterial({
    color: 0x161210,
    roughness: 0.95,
    metalness: 0.1,
  });

  const windowGlassMat = new THREE.MeshStandardMaterial({
    color: 0x26282c,
    emissive: 0x3b2c18,
    emissiveIntensity: 0.25,
    roughness: 0.22,
    metalness: 0.45,
  });

  const rivetMat = new THREE.MeshStandardMaterial({
    color: 0x766e68,
    roughness: 0.52,
    metalness: 0.72,
  });

  return {
    ironMat,
    darkIronMat,
    rustyIronMat,
    chromePistonMat,
    copperDomeMat,
    plasterMat,
    timberMat,
    woodPlankMat,
    terracottaMat,
    slateMat,
    stoneMat,
    brickMat,
    darkRecessMat,
    windowGlassMat,
    rivetMat,
  };
}
