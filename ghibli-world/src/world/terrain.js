import * as THREE from 'three';
import { BUILDINGS, ROAD_PATHS, WATER_LEVEL, VALLEY_RADIUS } from './worldConfig.js';
import { applyGhibliPainterlyShader, ghibliUniforms } from '../shaders/ghibliMaterials.js';

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// Distance from point (x, z) to a polyline segment
function distToSegment(px, pz, ax, az, bx, bz) {
  const vx = bx - ax;
  const vz = bz - az;
  const wx = px - ax;
  const wz = pz - az;
  const c1 = vx * wx + vz * wz;
  if (c1 <= 0) return Math.hypot(px - ax, pz - az);
  const c2 = vx * vx + vz * vz;
  if (c2 <= c1) return Math.hypot(px - bx, pz - bz);
  const t = c1 / c2;
  return Math.hypot(px - (ax + t * vx), pz - (az + t * vz));
}

export function getRoadDistance(x, z) {
  let minD = 9999;
  for (const path of ROAD_PATHS) {
    for (let i = 0; i < path.length - 1; i++) {
      const d = distToSegment(x, z, path[i][0], path[i][1], path[i + 1][0], path[i + 1][1]);
      if (d < minD) minD = d;
    }
  }
  // Central plaza circle around [0, 6]
  const plazaD = Math.max(0, Math.hypot(x, z - 6) - 9.5);
  return Math.min(minD, plazaD);
}

/**
 * Deterministic Ghibli Valley heightfield (1 unit = 1 meter).
 */
export function getTerrainHeight(x, z) {
  // Base gentle undulating meadow
  let h = 1.65
    + Math.sin(x * 0.028) * Math.cos(z * 0.025) * 1.1
    + Math.sin(x * 0.065 + 1.3) * Math.sin(z * 0.055 + 0.7) * 0.45;

  // Northern Acropolis slope rising toward Kingsbury Palace
  const northRise = smoothstep(-58, -108, z) * smoothstep(75, 18, Math.abs(x + 6));
  h += northRise * 7.8;

  // Western gentle ridge for Howl's Moving Castle
  const howlRidge = smoothstep(46, 14, Math.hypot(x + 52, z + 24));
  h += howlRidge * 3.2;

  // Eastern Mirror Sea & Porthaven Bay (slopes smoothly below water level 0.0)
  const seaCoastX = 52 + Math.sin(z * 0.045) * 7.5;
  const seaDrop = smoothstep(seaCoastX - 10, seaCoastX + 16, x);
  h = h * (1 - seaDrop) + (-1.35) * seaDrop;

  // Shallow Sea Railway sandbar around [68, 18]
  const railDist = Math.hypot(x - 68, z - 18);
  const railBar = 1 - smoothstep(14, 30, railDist);
  h = h * (1 - railBar) + (-0.38) * railBar;

  // Spirit River meandering south of Aburaya Bathhouse out to the eastern sea
  const riverZ = -34 + Math.sin(x * 0.045) * 5.0;
  const riverDist = Math.abs(z - riverZ);
  const riverMask = (1 - smoothstep(2.5, 9.0, riverDist)) * smoothstep(-65, -25, x);
  h -= riverMask * 2.4;

  // Natural scenic hills bordering West, North, and South-West edges of the valley
  const r = Math.hypot(x, z);
  const eastOpening = smoothstep(25, 70, x); // Keep east open to the sea!
  const rimFactor = smoothstep(VALLEY_RADIUS - 32, VALLEY_RADIUS + 26, r) * (1 - eastOpening * 0.92);
  const hillNoise = 14.0 + Math.sin(x * 0.05 + z * 0.04) * 5.5 + Math.cos(x * 0.09 - z * 0.07) * 3.0;
  h += rimFactor * hillNoise;

  // Flatten smooth plateaus for all 9 buildings so foundations sit flush
  for (const b of BUILDINGS) {
    const bx = b.position[0];
    const bz = b.position[2];
    const d = Math.hypot(x - bx, z - bz);
    const blend = 1 - smoothstep(b.plateauRadius * 0.72, b.plateauRadius * 1.48, d);
    if (blend > 0.001) {
      h = h * (1 - blend) + b.plateauY * blend;
    }
  }

  return h;
}

export function isNearBuilding(x, z, extraMargin = 4.0) {
  for (const b of BUILDINGS) {
    const d = Math.hypot(x - b.position[0], z - b.position[2]);
    if (d < b.plateauRadius * 0.92 + extraMargin) return true;
  }
  return false;
}

/**
 * Creates the sculpted terrain mesh with Ghibli vertex colors and BVH support
 */
export function createTerrainMesh() {
  const size = 380;
  const segs = 190;
  const geo = new THREE.PlaneGeometry(size, size, segs, segs);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  const cGrassSun = new THREE.Color(0x6da64f);
  const cGrassRich = new THREE.Color(0x4d8743);
  const cHillShade = new THREE.Color(0x3f7347);
  const cRoad = new THREE.Color(0xcab998);
  const cRoadEdge = new THREE.Color(0x9e956d);
  const cSand = new THREE.Color(0xd9c89e);
  const cMud = new THREE.Color(0x6e6a56);
  const cRock = new THREE.Color(0x888b84);
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = getTerrainHeight(x, z);
    pos.setY(i, y);

    // Painterly meadow variation
    const n = 0.5 + 0.5 * Math.sin(x * 0.075 + Math.cos(z * 0.06) * 2.1);
    tmp.copy(cGrassRich).lerp(cGrassSun, n);

    // Higher hills shift slightly cooler/deeper green
    if (y > 8.0) {
      tmp.lerp(cHillShade, smoothstep(8.0, 22.0, y) * 0.55);
    }

    // Shoreline & riverbanks
    if (y < 0.75) {
      const shore = 1 - smoothstep(-0.3, 0.75, y);
      tmp.lerp(y < -0.25 ? cMud : cSand, shore * 0.85);
    }

    // Cobblestone road tinting
    const rd = getRoadDistance(x, z);
    if (rd < 4.2 && y > 0.25) {
      const roadBlend = 1 - smoothstep(1.8, 4.2, rd);
      const edgeBlend = 1 - smoothstep(2.4, 4.2, rd);
      tmp.lerp(cRoadEdge, edgeBlend * 0.5);
      tmp.lerp(cRoad, roadBlend * 0.85);
    }

    // Steep slopes show warm stone
    const hy = getTerrainHeight(x + 1.5, z) - y;
    const hz = getTerrainHeight(x, z + 1.5) - y;
    const slope = Math.hypot(hy, hz) / 1.5;
    if (slope > 0.45) {
      tmp.lerp(cRock, smoothstep(0.45, 1.05, slope) * 0.8);
    }

    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  geo.computeBoundsTree();

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.92,
    metalness: 0.0,
  });
  applyGhibliPainterlyShader(mat, { rimScale: 0.25 });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = false;
  mesh.name = 'ghibli_terrain';
  return mesh;
}

/**
 * Populates the valley with Studio Ghibli lush round-canopy trees, wind-swaying grass,
 * wildflowers, stone lanterns, a wooden river footbridge, and chimney smoke.
 */
export function createValleyEnvironment() {
  const envGroup = new THREE.Group();
  envGroup.name = 'ghibli_environment';

  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // --- 1. Sculpted Round-Canopy Ghibli Trees ---
  const treePositions = [];
  for (let i = 0; i < 620; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = 16 + Math.pow(rand(), 0.72) * (VALLEY_RADIUS + 18);
    const x = Math.cos(angle) * dist;
    const z = Math.sin(angle) * dist;
    const y = getTerrainHeight(x, z);

    if (y < 0.8) continue;
    if (getRoadDistance(x, z) < 5.5) continue;
    if (isNearBuilding(x, z, 5.5)) continue;
    // Keep clear view corridor in front of central plaza -> Aburaya
    if (Math.abs(x) < 16 && z > -40 && z < 16) continue;

    const scale = 0.85 + rand() * 1.15;
    treePositions.push({ x, y, z, scale, rot: rand() * Math.PI * 2, shade: rand() });
  }

  const trunkGeo = new THREE.CylinderGeometry(0.24, 0.42, 3.6, 7);
  trunkGeo.translate(0, 1.8, 0);
  const trunkMat = applyGhibliPainterlyShader(
    new THREE.MeshStandardMaterial({ color: 0x6b4c35, roughness: 0.9 }),
    { rimScale: 0.4 }
  );

  const canopyGeo = new THREE.IcosahedronGeometry(2.15, 2);
  const canopyMat = applyGhibliPainterlyShader(
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 }),
    { rimScale: 0.85 }
  );

  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treePositions.length);
  trunks.castShadow = true;
  trunks.receiveShadow = true;

  const puffsPerTree = 3;
  const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, treePositions.length * puffsPerTree);
  canopies.castShadow = true;
  canopies.receiveShadow = true;

  const dummy = new THREE.Object3D();
  const palette = [
    new THREE.Color(0x4b8f42),
    new THREE.Color(0x63a348),
    new THREE.Color(0x3a7a44),
    new THREE.Color(0x78ad4e),
    new THREE.Color(0x488352),
  ];

  let cIdx = 0;
  treePositions.forEach((t, i) => {
    dummy.position.set(t.x, t.y - 0.2, t.z);
    dummy.rotation.set(0, t.rot, 0);
    dummy.scale.set(t.scale, t.scale * 1.05, t.scale);
    dummy.updateMatrix();
    trunks.setMatrixAt(i, dummy.matrix);

    const baseCol = palette[Math.floor(t.shade * palette.length) % palette.length];
    const offsets = [
      [0, 4.3, 0, 1.08],
      [-1.05, 3.5, 0.75, 0.78],
      [1.0, 3.65, -0.65, 0.82],
    ];
    for (const [ox, oy, oz, sc] of offsets) {
      const rx = ox * Math.cos(t.rot) - oz * Math.sin(t.rot);
      const rz = ox * Math.sin(t.rot) + oz * Math.cos(t.rot);
      dummy.position.set(t.x + rx * t.scale, t.y + oy * t.scale, t.z + rz * t.scale);
      dummy.rotation.set(rand() * 0.4, rand() * Math.PI, rand() * 0.4);
      dummy.scale.setScalar(t.scale * sc);
      dummy.updateMatrix();
      canopies.setMatrixAt(cIdx, dummy.matrix);
      canopies.setColorAt(cIdx, baseCol);
      cIdx++;
    }
  });
  trunks.instanceMatrix.needsUpdate = true;
  canopies.instanceMatrix.needsUpdate = true;
  canopies.instanceColor.needsUpdate = true;
  envGroup.add(trunks, canopies);

  // --- 2. Wind-Swaying Grass & Wildflowers ---
  const grassCount = 7500;
  const bladeGeo = new THREE.ConeGeometry(0.08, 0.62, 3);
  bladeGeo.translate(0, 0.31, 0);
  const grassMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: ghibliUniforms.uTime,
      uSunDir: ghibliUniforms.uSunDir,
      uShadowTint: ghibliUniforms.uShadowTint,
    },
    vertexShader: `
      uniform float uTime;
      varying float vH;
      varying vec3 vCol;
      void main() {
        vH = clamp(position.y / 0.62, 0.0, 1.0);
        #ifdef USE_INSTANCING_COLOR
          vCol = instanceColor;
        #else
          vCol = vec3(0.45, 0.72, 0.32);
        #endif
        vec3 p = position;
        vec4 wp = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float sway = sin(uTime * 2.1 + wp.x * 0.18 + wp.z * 0.14) * 0.18 * vH * vH;
        p.x += sway;
        p.z += sway * 0.5;
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uShadowTint;
      varying float vH;
      varying vec3 vCol;
      void main() {
        vec3 rootCol = vCol * 0.58 + uShadowTint * 0.12;
        vec3 tipCol = vCol * 1.24 + vec3(0.06, 0.07, 0.01);
        vec3 col = mix(rootCol, tipCol, vH);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const grassMesh = new THREE.InstancedMesh(bladeGeo, grassMat, grassCount);
  const grassColors = [
    new THREE.Color(0x63a644),
    new THREE.Color(0x78b84c),
    new THREE.Color(0x52913e),
    new THREE.Color(0xf6df6b), // buttercup
    new THREE.Color(0xf9f5eb), // daisy
    new THREE.Color(0xe67c73), // wild poppy
  ];

  let gCount = 0;
  for (let i = 0; i < grassCount * 2 && gCount < grassCount; i++) {
    const x = (rand() - 0.5) * 210;
    const z = (rand() - 0.5) * 210;
    const y = getTerrainHeight(x, z);
    if (y < 0.55 || y > 14) continue;
    if (getRoadDistance(x, z) < 3.4) continue;
    if (isNearBuilding(x, z, 1.5)) continue;

    dummy.position.set(x, y - 0.04, z);
    dummy.rotation.set(0, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
    const isFlower = rand() < 0.085;
    const sc = isFlower ? (0.7 + rand() * 0.4) : (0.75 + rand() * 0.85);
    dummy.scale.set(sc * (isFlower ? 1.4 : 1.0), sc, sc);
    dummy.updateMatrix();
    grassMesh.setMatrixAt(gCount, dummy.matrix);
    const col = isFlower
      ? grassColors[3 + Math.floor(rand() * 3)]
      : grassColors[Math.floor(rand() * 3)];
    grassMesh.setColorAt(gCount, col);
    gCount++;
  }
  grassMesh.count = gCount;
  grassMesh.instanceMatrix.needsUpdate = true;
  grassMesh.instanceColor.needsUpdate = true;
  envGroup.add(grassMesh);

  // --- 3. Warm Ghibli Street Lanterns along main paths ---
  const lanternCoords = [
    [-4.2, -10], [4.2, -10], [-4.2, -22], [4.2, -22],
    [-12, 3], [12, 0], [22, -10], [-22, -6],
    [-14, 18], [9, 24], [-42, 32], [44, 15],
    [-12, -80], [0, -80],
  ];
  const lanternLights = [];
  const lanternEmissiveMats = [];

  const postGeo = new THREE.CylinderGeometry(0.08, 0.12, 3.1, 6);
  postGeo.translate(0, 1.55, 0);
  const postMat = applyGhibliPainterlyShader(
    new THREE.MeshStandardMaterial({ color: 0x3b3532, roughness: 0.8 })
  );
  const capGeo = new THREE.ConeGeometry(0.42, 0.34, 6);
  const capMat = applyGhibliPainterlyShader(
    new THREE.MeshStandardMaterial({ color: 0x9b3b2e, roughness: 0.75 })
  );
  const bulbGeo = new THREE.CylinderGeometry(0.22, 0.18, 0.42, 6);

  for (const [lx, lz] of lanternCoords) {
    const ly = getTerrainHeight(lx, lz);
    if (ly < 0.2) continue;

    const grp = new THREE.Group();
    grp.position.set(lx, ly, lz);

    const post = new THREE.Mesh(postGeo, postMat);
    post.castShadow = true;
    grp.add(post);

    const bulbMat = new THREE.MeshStandardMaterial({
      color: 0xffe4a8,
      emissive: 0xff9e3d,
      emissiveIntensity: 0.9,
      roughness: 0.4,
    });
    lanternEmissiveMats.push(bulbMat);
    const bulb = new THREE.Mesh(bulbGeo, bulbMat);
    bulb.position.y = 3.2;
    grp.add(bulb);

    const cap = new THREE.Mesh(capGeo, capMat);
    cap.position.y = 3.55;
    grp.add(cap);

    // Add warm point lights to key lanterns (capped for performance)
    if (lanternLights.length < 6) {
      const pl = new THREE.PointLight(0xffb156, 0.4, 18, 1.8);
      pl.position.set(0, 3.2, 0);
      grp.add(pl);
      lanternLights.push(pl);
    }

    envGroup.add(grp);
  }

  // --- 4. Wooden Footbridge spanning the Spirit River at x = 0, z = -34 ---
  const bridgeGroup = new THREE.Group();
  const bridgeZ = -34;
  const bridgeY = Math.max(getTerrainHeight(0, bridgeZ - 9), getTerrainHeight(0, bridgeZ + 9), 1.45);
  bridgeGroup.position.set(0, bridgeY, bridgeZ);

  const deckGeo = new THREE.BoxGeometry(5.6, 0.32, 16.5);
  const woodMat = applyGhibliPainterlyShader(
    new THREE.MeshStandardMaterial({ color: 0x8f5b3a, roughness: 0.85 }),
    { doubleSide: true }
  );
  const railMat = applyGhibliPainterlyShader(
    new THREE.MeshStandardMaterial({ color: 0xb03a2e, roughness: 0.78 }),
    { doubleSide: true }
  );
  const deck = new THREE.Mesh(deckGeo, woodMat);
  deck.receiveShadow = true;
  deck.castShadow = true;
  bridgeGroup.add(deck);

  for (const side of [-2.55, 2.55]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 16.5), railMat);
    rail.position.set(side, 1.05, 0);
    rail.castShadow = true;
    bridgeGroup.add(rail);

    for (let pz = -7.5; pz <= 7.5; pz += 2.5) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.25, 0.2), railMat);
      p.position.set(side, 0.62, pz);
      p.castShadow = true;
      bridgeGroup.add(p);
    }
  }
  envGroup.add(bridgeGroup);

  // --- 5. Chimney Smoke Particles (Aburaya, Howl's Castle, Zeniba) ---
  const smokeSources = [];
  for (const b of BUILDINGS) {
    if (!b.chimneyLocal) continue;
    const local = new THREE.Vector3(...b.chimneyLocal).multiplyScalar(b.scale);
    local.applyAxisAngle(new THREE.Vector3(0, 1, 0), b.rotationY);
    smokeSources.push(new THREE.Vector3(
      b.position[0] + local.x,
      b.plateauY + b.yOffset + local.y,
      b.position[2] + local.z
    ));
  }

  const smokePuffs = [];
  const smokeGeo = new THREE.IcosahedronGeometry(1, 1);
  const smokeMat = new THREE.MeshStandardMaterial({
    color: 0xf6f3ec,
    transparent: true,
    opacity: 0.42,
    roughness: 1.0,
    depthWrite: false,
  });

  for (const src of smokeSources) {
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(smokeGeo, smokeMat);
      const age = (i / 10);
      smokePuffs.push({ mesh: m, origin: src, age, drift: (rand() - 0.5) * 0.6 });
      envGroup.add(m);
    }
  }

  function update(dt) {
    for (const p of smokePuffs) {
      p.age = (p.age + dt * 0.11) % 1.0;
      const t = p.age;
      p.mesh.position.set(
        p.origin.x + t * 7.5 + Math.sin(t * 5 + p.drift) * 1.2,
        p.origin.y + t * 14.0,
        p.origin.z + t * 3.0 + p.drift * t * 4.0
      );
      const sc = 0.8 + t * 3.8;
      p.mesh.scale.setScalar(sc);
    }
  }

  function setLanternIntensity(intensity) {
    for (const pl of lanternLights) {
      pl.intensity = intensity * 6.0;
    }
    for (const mat of lanternEmissiveMats) {
      mat.emissiveIntensity = 0.5 + intensity * 0.85;
    }
  }

  return {
    group: envGroup,
    bridgeGroup,
    update,
    setLanternIntensity,
  };
}
