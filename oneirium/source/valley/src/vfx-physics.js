// Real 3D Rigid-Body Physics Engine for VFX, Real CC0 3D Witchcraft & Plant Models, and Cute Star-Slimes!
// Powered by cannon-es (60Hz) + GLTFLoader (KayKit Dungeon/Halloween + Kenney Nature CC0 models).

import * as T from 'three';
import * as CANNON from 'cannon-es';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const SLIME_PALETTE = [
  { body: '#8ef5d4', rim: '#d4fff0', leaf: '#5ad67a' },
  { body: '#ffb3cc', rim: '#ffe0ec', leaf: '#ffdf6b' },
  { body: '#b8ccff', rim: '#e3ecff', leaf: '#8ceaff' },
  { body: '#ffe08a', rim: '#fff5cc', leaf: '#ff96b4' },
  { body: '#d8b4ff', rim: '#f0e0ff', leaf: '#9ef5d8' },
];

function makeSlimeFaceTex(mood) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(255, 115, 155, 0.5)';
  ctx.beginPath(); ctx.ellipse(34, 42, 10, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(94, 42, 10, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2c1e38'; ctx.fillStyle = '#2c1e38'; ctx.lineWidth = 4.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (mood === 'happy') {
    ctx.beginPath(); ctx.arc(44, 34, 7, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(84, 34, 7, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    ctx.fillStyle = '#ff739b'; ctx.beginPath(); ctx.arc(64, 38, 6, 0, Math.PI); ctx.fill(); ctx.stroke();
  } else if (mood === 'fly') {
    ctx.beginPath(); ctx.moveTo(36, 25); ctx.lineTo(50, 32); ctx.lineTo(36, 39); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(92, 25); ctx.lineTo(78, 32); ctx.lineTo(92, 39); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(64, 43, 4.5, 5.5, 0, 0, Math.PI * 2); ctx.stroke();
  } else if (mood === 'frozen') {
    ctx.beginPath(); ctx.arc(44, 32, 5.5, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(84, 32, 5.5, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(57, 43); ctx.lineTo(71, 43); ctx.stroke();
  } else {
    for (const x of [44, 84]) {
      ctx.fillStyle = '#2a1c36'; ctx.beginPath(); ctx.arc(x, 30, 5.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x - 2, 28, 2.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.beginPath(); ctx.moveTo(57, 38); ctx.quadraticCurveTo(64, 44, 71, 38); ctx.stroke();
  }
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
}

function createFresnelMat(baseHex, rimHex, opacity = 0.92, additive = false) {
  return new T.ShaderMaterial({
    transparent: opacity < 0.99 || additive,
    depthWrite: !additive,
    blending: additive ? T.AdditiveBlending : T.NormalBlending,
    uniforms: {
      uBase: { value: new T.Color(baseHex) },
      uRim: { value: new T.Color(rimHex) },
      uHot: { value: 0 },
      uAlpha: { value: opacity },
    },
    vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uBase; uniform vec3 uRim; uniform float uHot; uniform float uAlpha;
      varying vec3 vN; varying vec3 vV;
      void main() {
        float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);
        float rim = pow(1.0 - ndv, 2.0);
        float lit = 0.55 + 0.45 * clamp(normalize(vN).y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = uBase * lit + uRim * rim * 1.45 + vec3(3.2, 1.6, 0.45) * uHot * (0.4 + rim);
        gl_FragColor = vec4(col, uAlpha);
      }`,
  });
}

export function createVfxPhysics({ scene, world, fx }) {
  const phys = new CANNON.World();
  // Warm storybook directional sunlight for all loaded PBR 3D witchcraft & plant GLB models
  const propSun = new T.DirectionalLight(0xfff1d6, 1.65);
  propSun.position.set(18, 28, 16);
  scene.add(propSun);
  phys.gravity.set(0, -18.0, 0);
  phys.broadphase = new CANNON.SAPBroadphase(phys);
  phys.allowSleep = true;
  phys.solver.iterations = 8;

  const matDefault = new CANNON.Material('default');
  const matBouncy = new CANNON.Material('bouncy');
  const matIce = new CANNON.Material('ice');

  phys.addContactMaterial(new CANNON.ContactMaterial(matDefault, matDefault, { friction: 0.52, restitution: 0.28 }));
  phys.addContactMaterial(new CANNON.ContactMaterial(matBouncy, matDefault, { friction: 0.28, restitution: 0.74 }));
  phys.addContactMaterial(new CANNON.ContactMaterial(matBouncy, matBouncy, { friction: 0.22, restitution: 0.80 }));
  phys.addContactMaterial(new CANNON.ContactMaterial(matIce, matDefault, { friction: 0.05, restitution: 0.45 }));

  const group = new T.Group();
  scene.add(group);

  // Shared geometries & materials for crystals, debris & slimes
  const crystalGeo = new T.OctahedronGeometry(1, 0);
  const magmaGeo = new T.DodecahedronGeometry(0.22, 0);
  const iceShardGeo = new T.ConeGeometry(0.18, 0.62, 5);
  const dewGeo = new T.SphereGeometry(0.24, 14, 12);
  const slimeGeo = new T.SphereGeometry(0.42, 22, 18);
  const iceCubeGeo = new T.BoxGeometry(1.02, 1.02, 1.02);

  const magmaMat = createFresnelMat('#ff4a12', '#ffdc75', 1.0, false);
  magmaMat.uniforms.uHot.value = 0.85;
  const iceMat = createFresnelMat('#7ee5ff', '#ffffff', 0.82, false);
  const dewMat = createFresnelMat('#b6ff9e', '#fff6b0', 0.86, false);
  const crystalMats = [
    createFresnelMat('#8be8ff', '#e8ffff', 0.88, false),
    createFresnelMat('#d69eff', '#fff0ff', 0.88, false),
    createFresnelMat('#ffbe88', '#fff4d2', 0.88, false),
  ];

  const slimeFaces = {
    idle: makeSlimeFaceTex('idle'),
    happy: makeSlimeFaceTex('happy'),
    fly: makeSlimeFaceTex('fly'),
    frozen: makeSlimeFaceTex('frozen'),
  };

  const props = [];
  const slimes = [];
  const debris = [];
  const MAX_DEBRIS = 110;
  const mushrooms = [];
  const MAX_MUSHROOMS = 46;

  function terrainHeight(x, z) {
    return Math.max(world.ground(x, z), world.water - 0.15);
  }
  function terrainNormal(x, z, out) {
    const e = 0.45;
    const hL = terrainHeight(x - e, z), hR = terrainHeight(x + e, z);
    const hD = terrainHeight(x, z - e), hU = terrainHeight(x, z + e);
    out.set(hL - hR, 2 * e, hD - hU).normalize();
    return out;
  }

  // --- Load Real Free CC0 3D Witchcraft & Plant GLB/GLTF Models! ---
  const loader = new GLTFLoader();
  const modelTemplates = new Map();
  const ASSET_URLS = {
    potionGreen:  './props/potion_green.glb',
    potionAmber:  './props/potion_amber.glb',
    potionRound:  './props/potion_round.glb',
    potionTall:   './props/potion_tall.glb',
    candleTriple: './props/candle_triple.glb',
    candleLit:    './props/candle_lit.glb',
    alchemyTable: './props/alchemy_table.glb',
    chestGold:    './props/chest_gold.glb',
    barrel:       './props/barrel_small.glb',
    lantern:      './props/lantern_standing.gltf',
    pumpkin:      './props/pumpkin_orange_small.gltf',
    shrine:       './props/shrine_candles.gltf',
    mushRed:      './props/mushroom_red.glb',
    mushGroup:    './props/mushroom_tanGroup.glb',
    flowerPurple: './props/flower_purpleC.glb',
    flowerRed:    './props/flower_redA.glb',
    flowerYellow: './props/flower_yellowB.glb',
    bushSmall:    './props/plant_bushSmall.glb',
    duck:         './props/duck.glb',
    fox:          './props/fox.glb',
    parrot:       './props/parrot.glb',
    flamingo:     './props/flamingo.glb',
  };
  const mixers = [];
  const flyers = [];

  function addModelProp(key, x, z, { scale = 1, yaw = 0, mass = 1.6, extraY = 0, emissive = null, bouncy = false } = {}) {
    const tpl = modelTemplates.get(key);
    if (!tpl) return null;
    const clone = tpl.scene.clone(true);
    clone.scale.setScalar(scale);

    // Measure exact bounding box & center pivot so physics body matches visual geometry seamlessly!
    clone.updateMatrixWorld(true);
    const box = new T.Box3().setFromObject(clone);
    const size = box.getSize(new T.Vector3());
    const center = box.getCenter(new T.Vector3());

    const BOTANICAL_TINT = {
      mushRed:      { color: '#f25c6b', emissive: '#551822' },
      mushGroup:    { color: '#e8b98a', emissive: '#3a2414' },
      flowerPurple: { color: '#c48cff', emissive: '#321a55' },
      flowerRed:    { color: '#ff7896', emissive: '#4d1424' },
      flowerYellow: { color: '#ffe16e', emissive: '#4d3a08' },
      bushSmall:    { color: '#63ba67', emissive: '#143318' },
    };

    const wrapper = new T.Group();
    clone.position.set(-center.x, -center.y, -center.z);
    clone.traverse((m) => {
      if (!m.isMesh || !m.material) return;
      m.castShadow = true;
      m.receiveShadow = true;
      const mats = Array.isArray(m.material) ? m.material : [m.material];
      const fixed = mats.map((orig) => {
        const mat = orig.clone();
        // Small Magic's painted sky doesn't set scene.environment, so high metalness renders black!
        if ('metalness' in mat) mat.metalness = Math.min(mat.metalness ?? 0, 0.08);
        if ('roughness' in mat) mat.roughness = Math.max(mat.roughness ?? 0.65, 0.58);
        const bot = BOTANICAL_TINT[key];
        if (bot) {
          // Preserve white stems / green stems if color already bright; brighten dark un-envmapped petals/caps
          const lum = mat.color ? (mat.color.r * 0.3 + mat.color.g * 0.59 + mat.color.b * 0.11) : 0;
          if (!mat.map && lum < 0.22) mat.color?.set(bot.color);
          if (mat.emissive) { mat.emissive.set(bot.emissive); mat.emissiveIntensity = 0.5; }
        }
        if (emissive && mat.emissive) {
          mat.emissive.set(emissive);
          mat.emissiveIntensity = 0.45;
        }
        return mat;
      });
      m.material = Array.isArray(m.material) ? fixed : fixed[0];
    });
    wrapper.add(clone);
    group.add(wrapper);

    const hx = Math.max(0.14, size.x * 0.46);
    const hy = Math.max(0.14, size.y * 0.48);
    const hz = Math.max(0.14, size.z * 0.46);
    const gy = terrainHeight(x, z);
    const py = gy + hy + extraY;

    const quat = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), yaw);
    const body = new CANNON.Body({
      mass,
      shape: new CANNON.Box(new CANNON.Vec3(hx, hy, hz)),
      material: bouncy ? matBouncy : matDefault,
      position: new CANNON.Vec3(x, py, z),
      quaternion: new CANNON.Quaternion(quat.x, quat.y, quat.z, quat.w),
      linearDamping: 0.16,
      angularDamping: 0.25,
    });
    phys.addBody(body);

    const item = {
      kind: key,
      body,
      mesh: wrapper,
      halfY: hy,
      restitution: bouncy ? 0.55 : 0.28,
      friction: 0.48,
      initPos: [x, py, z],
      initQuat: [quat.x, quat.y, quat.z, quat.w],
    };
    props.push(item);
    return item;
  }

  function addCrystalProp(x, z, scale = 1.0, ci = 0, extraY = 0) {
    const mesh = new T.Mesh(crystalGeo, crystalMats[ci % crystalMats.length]);
    mesh.scale.set(0.45 * scale, 0.92 * scale, 0.45 * scale);
    mesh.castShadow = true;
    group.add(mesh);
    const hy = 0.85 * scale;
    const gy = terrainHeight(x, z);
    const body = new CANNON.Body({
      mass: 2.0 * scale,
      shape: new CANNON.Cylinder(0.32 * scale, 0.42 * scale, hy * 2, 6),
      material: matDefault,
      position: new CANNON.Vec3(x, gy + hy + extraY, z),
      linearDamping: 0.14,
      angularDamping: 0.22,
    });
    phys.addBody(body);
    props.push({
      kind: 'crystal', body, mesh, halfY: hy, restitution: 0.32, friction: 0.45,
      initPos: [x, gy + hy + extraY, z], initQuat: [0, 0, 0, 1],
    });
  }

  function buildSlime(cx, cz, idx) {
    const pal = SLIME_PALETTE[idx % SLIME_PALETTE.length];
    const gy = terrainHeight(cx, cz);
    const holder = new T.Group();
    group.add(holder);

    const bodyMat = createFresnelMat(pal.body, pal.rim, 0.88, false);
    const jelly = new T.Mesh(slimeGeo, bodyMat);
    jelly.castShadow = true;
    holder.add(jelly);

    const topper = new T.Mesh(
      idx % 2 === 0 ? new T.OctahedronGeometry(0.11, 0) : new T.ConeGeometry(0.09, 0.22, 6),
      new T.MeshBasicMaterial({ color: pal.leaf })
    );
    topper.position.set(0, 0.44, 0);
    holder.add(topper);

    const flowerCrown = new T.Group();
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;
      const petal = new T.Mesh(new T.SphereGeometry(0.075, 8, 6), new T.MeshBasicMaterial({ color: k % 2 ? 0xffb3d9 : 0xfff0a0 }));
      petal.position.set(Math.cos(a) * 0.16, 0.42, Math.sin(a) * 0.16);
      petal.scale.set(1, 0.55, 1);
      flowerCrown.add(petal);
    }
    flowerCrown.visible = false;
    holder.add(flowerCrown);

    const iceShell = new T.Mesh(iceCubeGeo, iceMat);
    iceShell.visible = false;
    holder.add(iceShell);

    const faceMat = new T.MeshBasicMaterial({ map: slimeFaces.idle, transparent: true, depthWrite: false });
    const face = new T.Mesh(new T.PlaneGeometry(0.56, 0.28), faceMat);
    face.position.set(0, 0.02, 0.415);
    holder.add(face);

    const body = new CANNON.Body({
      mass: 1.4,
      shape: new CANNON.Sphere(0.42),
      material: matBouncy,
      position: new CANNON.Vec3(cx, gy + 0.55, cz),
      linearDamping: 0.16,
      angularDamping: 0.4,
    });
    phys.addBody(body);

    slimes.push({
      body, holder, jelly, topper, flowerCrown, iceShell, faceMat, pal,
      initPos: [cx, gy + 0.55, cz],
      hopTimer: 0.8 + Math.random() * 2.5,
      squash: 0, frozen: 0, bloomed: 0, happyTimer: 0, mood: 'idle',
      yaw: Math.random() * Math.PI * 2,
    });
  }

  // Meadow layout coordinates relative to player start!
  const sx = world.start.x, sz = world.start.z, syaw = world.start.yaw;
  const fxDir = Math.sin(syaw), fzDir = Math.cos(syaw);
  const rxDir = -fzDir, rzDir = fxDir;
  const spot = (fwd, right) => [sx + fxDir * fwd + rxDir * right, sz + fzDir * fwd + rzDir * right];

  // Spawn 4 cute Meadow Star-Slimes (leaving plenty of room for non-spherical 3D foxes, ducks, birds & witchcraft props!)
  [
    [8.2, 2.5], [12.4, -4.2], [15.5, 1.2], [19.5, -2.8],
  ].forEach(([f, r], i) => {
    const [x, z] = spot(f, r);
    buildSlime(x, z, i);
  });

  [
    [13.5, -5.8, 1.05, 0], [14.5, 5.8, 1.15, 1], [23.0, -2.2, 1.35, 2], [24.5, 3.8, 1.2, 0],
  ].forEach(([f, r, s, ci]) => {
    const [x, z] = spot(f, r);
    addCrystalProp(x, z, s, ci);
  });

  // Load all real CC0 3D Witchcraft & Cute Plant models asynchronously and populate the cozy meadow!
  Promise.all(
    Object.entries(ASSET_URLS).map(([k, url]) =>
      loader.loadAsync(url).then((gltf) => modelTemplates.set(k, gltf)).catch((e) => console.warn('prop load skip:', k, e))
    )
  ).then(() => {
    // 1. Left Cozy Alchemy Corner (~9m..13m ahead-left): Alchemy Table + Glowing Potions + Lit Candles + Barrel + Chest
    const [tx, tz] = spot(10.6, -3.5);
    addModelProp('alchemyTable', tx, tz, { scale: 0.95, yaw: 0.45, mass: 6.5 });
    addModelProp('potionGreen', tx - 0.35, tz + 0.15, { scale: 1.05, extraY: 0.96, mass: 0.55, emissive: '#35ffaa' });
    addModelProp('potionAmber', tx + 0.32, tz - 0.12, { scale: 1.0, extraY: 0.96, mass: 0.55, emissive: '#ffaa38' });
    addModelProp('candleTriple', tx + 0.02, tz + 0.28, { scale: 1.05, extraY: 0.96, mass: 0.6, emissive: '#ffd26b' });

    const [cx1, cz1] = spot(9.4, -5.2);
    addModelProp('chestGold', cx1, cz1, { scale: 0.85, yaw: 0.7, mass: 5.0 });
    const [bx1, bz1] = spot(11.8, -5.0);
    addModelProp('barrel', bx1, bz1, { scale: 0.95, mass: 3.5 });
    addModelProp('potionRound', bx1, bz1, { scale: 1.15, extraY: 1.05, mass: 0.6, emissive: '#78e6ff' });

    // 2. Right Witchcraft Shrine & Potion Display (~10m..15m ahead-right)
    const [shx, shz] = spot(12.2, 3.8);
    addModelProp('shrine', shx, shz, { scale: 0.9, yaw: -0.55, mass: 8.0, emissive: '#ffbe66' });
    const [lx1, lz1] = spot(9.8, 3.0);
    addModelProp('lantern', lx1, lz1, { scale: 0.92, yaw: -0.3, mass: 2.6, emissive: '#ffcf70' });
    const [lx2, lz2] = spot(10.0, -2.1);
    addModelProp('lantern', lx2, lz2, { scale: 0.88, yaw: 0.25, mass: 2.6, emissive: '#ffcf70' });

    // Scattered glowing potion bottles, ritual candles & cute witch pumpkins!
    [
      ['potionGreen',  8.4, -0.8, 1.05, '#42ffad'],
      ['potionRound',  8.9,  1.2, 1.12, '#b57aff'],
      ['potionTall',  11.6,  2.1, 1.05, '#ff8cb8'],
      ['potionAmber', 14.2, -1.6, 1.08, '#ffba52'],
      ['candleLit',    8.7, -1.4, 1.15, '#ffe082'],
      ['candleTriple',11.2,  2.8, 1.10, '#ffd775'],
      ['pumpkin',      7.6, -3.2, 1.15, null],
      ['pumpkin',      9.2,  4.1, 1.25, null],
      ['pumpkin',     15.2, -3.0, 1.30, null],
    ].forEach(([key, f, r, s, em]) => {
      const [x, z] = spot(f, r);
      addModelProp(key, x, z, { scale: s, yaw: Math.random() * 6.28, mass: 0.85, emissive: em, bouncy: key === 'pumpkin' });
    });

    // 3. Cute 3D Fairy Mushrooms, Stylized Flowers & Potted/Wild Botanicals across the clearing!
    [
      ['mushRed',      6.8, -1.5, 2.2], ['mushRed',      7.5,  2.9, 2.0],
      ['mushGroup',    9.0, -3.9, 2.3], ['mushGroup',   10.8,  4.8, 2.4],
      ['mushRed',     14.0,  2.0, 2.5], ['mushGroup',   16.2, -4.5, 2.6],
      ['flowerPurple', 6.4,  0.8, 2.2], ['flowerYellow', 7.0, -2.8, 2.2],
      ['flowerRed',    8.5,  3.4, 2.2], ['flowerPurple',12.4, -2.5, 2.4],
      ['flowerYellow',13.6,  1.4, 2.4], ['flowerRed',   15.8,  3.2, 2.5],
      ['bushSmall',    8.2, -4.4, 1.4], ['bushSmall',   11.6,  5.6, 1.5],
      ['bushSmall',   16.8, -1.8, 1.6],
    ].forEach(([key, f, r, s]) => {
      const [x, z] = spot(f, r);
      addModelProp(key, x, z, { scale: s, yaw: Math.random() * 6.28, mass: 0.65, bouncy: true });
    });

    // 4. Mid-Far Alchemy Camp (~21m..28m) for testing Far-Range Depth Casting!
    const [fx1, fz1] = spot(22.5, 0.4);
    addModelProp('alchemyTable', fx1, fz1, { scale: 1.05, yaw: 0.1, mass: 6.5 });
    addModelProp('potionRound', fx1 - 0.3, fz1, { scale: 1.2, extraY: 1.0, mass: 0.6, emissive: '#a07aff' });
    addModelProp('potionGreen', fx1 + 0.35, fz1, { scale: 1.15, extraY: 1.0, mass: 0.6, emissive: '#4dffb5' });
    const [fx2, fz2] = spot(26.0, -3.5);
    addModelProp('chestGold', fx2, fz2, { scale: 1.0, yaw: 0.5, mass: 5.5 });
    addModelProp('shrine', fx2 + 5.5, fz2 + 2.0, { scale: 1.0, yaw: -0.4, mass: 8.5, emissive: '#ffbe66' });

    // 5. Cute Non-Spherical 3D Creatures: Rubber Ducks, Animated Meadow Fox, & Overhead Flying Parrots/Flamingos!
    [
      [7.4, -1.0, 0.48], [9.6, 1.8, 0.42], [13.0, -2.6, 0.50],
    ].forEach(([f, r, s]) => {
      const [x, z] = spot(f, r);
      addModelProp('duck', x, z, { scale: s, yaw: Math.random() * 6.28, mass: 0.9, bouncy: true });
    });

    // Animated Low-Poly Meadow Fox standing/looking curiously near the path!
    const foxTpl = modelTemplates.get('fox');
    if (foxTpl) {
      const [fxx, fxz] = spot(11.4, -0.9);
      const foxObj = foxTpl.scene;
      foxObj.scale.setScalar(0.016);
      foxObj.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      foxObj.updateMatrixWorld(true);
      const box = new T.Box3().setFromObject(foxObj);
      const sz = box.getSize(new T.Vector3()), ctr = box.getCenter(new T.Vector3());
      const wrap = new T.Group();
      foxObj.position.set(-ctr.x, -ctr.y, -ctr.z);
      wrap.add(foxObj);
      group.add(wrap);
      const hy = Math.max(0.35, sz.y * 0.48);
      const gy = terrainHeight(fxx, fxz);
      const fq = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), Math.PI * 0.82);
      const body = new CANNON.Body({
        mass: 2.2, shape: new CANNON.Box(new CANNON.Vec3(0.35, hy, 0.55)), material: matBouncy,
        position: new CANNON.Vec3(fxx, gy + hy, fxz),
        quaternion: new CANNON.Quaternion(fq.x, fq.y, fq.z, fq.w),
        linearDamping: 0.2, angularDamping: 0.4,
      });
      phys.addBody(body);
      props.push({ kind: 'fox', body, mesh: wrap, halfY: hy, restitution: 0.45, friction: 0.5, initPos: [fxx, gy + hy, fxz], initQuat: [fq.x, fq.y, fq.z, fq.w] });
      if (foxTpl.animations?.length) {
        const mx = new T.AnimationMixer(foxObj);
        mx.clipAction(foxTpl.animations[0]).play(); // Cute 'Survey' idle animation!
        mixers.push(mx);
      }
    }

    // Animated Colorful Parrots & Pink Flamingos soaring overhead above the meadow!
    const [midX, midZ] = spot(16, 0);
    [
      ['parrot', 0.022, 8.5, 6.2, 0.42, 0.0],
      ['parrot', 0.020, 11.5, 7.8, 0.36, 2.2],
      ['flamingo', 0.024, 14.0, 9.5, -0.28, 4.1],
    ].forEach(([key, sc, rad, alt, spd, phase]) => {
      const tpl = modelTemplates.get(key);
      if (!tpl) return;
      const bird = tpl.scene.clone(true);
      bird.scale.setScalar(sc);
      bird.traverse((m) => { if (m.isMesh) m.castShadow = true; });
      group.add(bird);
      if (tpl.animations?.length) {
        const mx = new T.AnimationMixer(bird);
        mx.clipAction(tpl.animations[0]).play();
        mixers.push(mx);
      }
      flyers.push({ obj: bird, cx: midX, cz: midZ, rad, alt, spd, phase });
    });
  });

  /** Spawns a temporary physics-driven spell debris body (magma chunk, ice shard, dew orb, cleave crystal). */
  function spawnDebris({ kind, x, y, z, vx, vy, vz, life = 5.0, scale = 1.0 }) {
    if (debris.length >= MAX_DEBRIS) {
      const old = debris.shift();
      phys.removeBody(old.body);
      group.remove(old.mesh);
    }
    let geo = magmaGeo, mat = magmaMat, radius = 0.22 * scale, physMat = matDefault, rest = 0.42;
    if (kind === 'ice') { geo = iceShardGeo; mat = iceMat; radius = 0.22 * scale; physMat = matIce; rest = 0.5; }
    else if (kind === 'dew') { geo = dewGeo; mat = dewMat; radius = 0.24 * scale; physMat = matBouncy; rest = 0.78; }
    else if (kind === 'cleave') { geo = crystalGeo; mat = crystalMats[1]; radius = 0.28 * scale; physMat = matDefault; rest = 0.48; }

    const mesh = new T.Mesh(geo, mat);
    mesh.scale.setScalar(scale);
    group.add(mesh);

    const body = new CANNON.Body({
      mass: kind === 'dew' ? 0.5 : 1.0,
      shape: new CANNON.Sphere(radius),
      material: physMat,
      position: new CANNON.Vec3(x, y, z),
      velocity: new CANNON.Vec3(vx, vy, vz),
      angularVelocity: new CANNON.Vec3((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14),
      linearDamping: 0.08,
      angularDamping: 0.12,
    });
    phys.addBody(body);
    debris.push({ kind, body, mesh, radius, rest, life, age: 0, baseScale: scale, trailAcc: 0 });
  }

  function spawnGlowMushroom(x, z) {
    if (mushrooms.length >= MAX_MUSHROOMS) {
      const old = mushrooms.shift();
      group.remove(old.g);
    }
    const g = new T.Group();
    g.position.set(x, terrainHeight(x, z), z);
    const tpl = modelTemplates.get(Math.random() < 0.5 ? 'mushRed' : 'flowerPurple');
    if (tpl) {
      const c = tpl.scene.clone(true);
      c.scale.setScalar(2.1);
      c.traverse((m) => {
        if (!m.isMesh || !m.material) return;
        m.material = m.material.clone();
        if ('metalness' in m.material) m.material.metalness = 0.05;
        if ('roughness' in m.material) m.material.roughness = 0.62;
        if (m.material.emissive) { m.material.emissive.set('#442038'); m.material.emissiveIntensity = 0.45; }
      });
      g.add(c);
    } else {
      const stem = new T.Mesh(new T.CylinderGeometry(0.06, 0.09, 0.28, 8), new T.MeshStandardMaterial({ color: 0xfff2dc, roughness: 0.6 }));
      stem.position.y = 0.14;
      const capHue = [0xffa3d0, 0x9ef5e8, 0xffe48a, 0xd4b2ff][Math.floor(Math.random() * 4)];
      const cap = new T.Mesh(new T.SphereGeometry(0.24, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), createFresnelMat(capHue, '#ffffff', 0.94, false));
      cap.position.y = 0.25;
      g.add(stem, cap);
    }
    g.scale.setScalar(0.01);
    group.add(g);
    mushrooms.push({ g, age: 0, life: 22 + Math.random() * 14, targetScale: 0.75 + Math.random() * 0.65 });
  }

  const allDynamicBodies = () => [
    ...props.map((p) => ({ body: p.body, slime: null })),
    ...slimes.map((s) => ({ body: s.body, slime: s })),
    ...debris.map((d) => ({ body: d.body, slime: null })),
  ];

  function applyBlast(p, radius, power, magmaCount = 18) {
    for (const { body, slime } of allDynamicBodies()) {
      const dx = body.position.x - p.x, dy = body.position.y - p.y + 0.5, dz = body.position.z - p.z;
      const d = Math.hypot(dx, dy, dz);
      if (d > radius) continue;
      body.wakeUp();
      const f = Math.pow(1 - d / radius, 1.35);
      const speed = (10 + 18 * power) * f;
      const inv = 1 / Math.max(d, 0.35);
      body.applyImpulse(new CANNON.Vec3(dx * inv * speed * body.mass, (dy * inv * 0.6 + 0.65) * speed * body.mass, dz * inv * speed * body.mass));
      body.angularVelocity.set(
        body.angularVelocity.x + (Math.random() - 0.5) * 12 * f,
        body.angularVelocity.y + (Math.random() - 0.5) * 12 * f,
        body.angularVelocity.z + (Math.random() - 0.5) * 12 * f
      );
      if (slime) slime.frozen = 0;
    }
    for (let i = 0; i < magmaCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = (4.5 + Math.random() * 10) * (0.75 + 0.65 * power);
      spawnDebris({
        kind: 'magma', x: p.x + (Math.random() - 0.5) * 0.8, y: p.y + 0.6 + Math.random() * 0.6, z: p.z + (Math.random() - 0.5) * 0.8,
        vx: Math.cos(a) * sp, vy: (6 + Math.random() * 11) * (0.7 + 0.5 * power), vz: Math.sin(a) * sp,
        life: 3.4 + Math.random() * 2.4, scale: 0.7 + Math.random() * 0.85,
      });
    }
  }

  let frostAcc = 0;
  function applyFrost(p, spread, dt) {
    for (const s of slimes) {
      if (Math.hypot(s.body.position.x - p.x, s.body.position.z - p.z) < spread + 1.2) {
        s.frozen = 5.5; s.body.material = matIce; s.body.wakeUp();
      }
    }
    frostAcc += dt * 7.5;
    while (frostAcc >= 1) {
      frostAcc -= 1;
      const a = Math.random() * Math.PI * 2, r = spread * (0.3 + 0.65 * Math.random());
      const x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r;
      spawnDebris({
        kind: 'ice', x, y: terrainHeight(x, z) + 0.45, z,
        vx: Math.cos(a) * (3.5 + Math.random() * 4.5), vy: 4.5 + Math.random() * 5.0, vz: Math.sin(a) * (3.5 + Math.random() * 4.5),
        life: 4.5 + Math.random() * 2.5, scale: 0.8 + Math.random() * 0.7,
      });
    }
  }

  let bloomAcc = 0;
  function applyBloom(p, spread, dt) {
    for (const s of slimes) {
      if (Math.hypot(s.body.position.x - p.x, s.body.position.z - p.z) < spread + 1.5) {
        s.frozen = 0; s.body.material = matBouncy; s.bloomed = 14;
        if (s.happyTimer <= 0) {
          s.happyTimer = 2.4; s.body.wakeUp(); s.body.velocity.y = Math.max(s.body.velocity.y, 7.2);
          if (fx) for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; fx.spawn({ kind: 3, x: s.body.position.x, y: s.body.position.y + 0.5, z: s.body.position.z, vx: Math.cos(a) * 2.4, vy: 2.5 + Math.random(), vz: Math.sin(a) * 2.4, life: 0.9, size: [0.16, 0.03], colour: [1.0, 0.78, 0.92] }); }
        }
      }
    }
    bloomAcc += dt * 4.5;
    while (bloomAcc >= 1) {
      bloomAcc -= 1;
      const a = Math.random() * Math.PI * 2, r = spread * Math.sqrt(Math.random());
      const x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r;
      if (Math.random() < 0.65) spawnGlowMushroom(x, z);
      else spawnDebris({ kind: 'dew', x, y: terrainHeight(x, z) + 0.35, z, vx: (Math.random() - 0.5) * 3.5, vy: 5.5 + Math.random() * 4.5, vz: (Math.random() - 0.5) * 3.5, life: 4.5 + Math.random() * 2.0, scale: 0.75 + Math.random() * 0.55 });
    }
  }

  function applyWind(x, z, dx, dz, wide, accel, dt) {
    for (const { body } of allDynamicBodies()) {
      const d = Math.hypot(body.position.x - x, body.position.z - z);
      if (d > wide + 1.5) continue;
      body.wakeUp();
      const f = (1 - d / (wide + 1.5)) * accel * dt * body.mass;
      body.applyImpulse(new CANNON.Vec3(dx * f * 1.4, 0.42 * f, dz * f * 1.4));
    }
  }

  function applySingularity(center, radius, shut, dt) {
    const reach = 36;
    for (const { body } of allDynamicBodies()) {
      const dx = center.x - body.position.x, dy = center.y - body.position.y, dz = center.z - body.position.z;
      const d = Math.hypot(dx, dy, dz);
      if (d > reach || d < 0.25) continue;
      body.wakeUp();
      const inv = 1 / d;
      const pull = (32 + 55 * shut) * (1 - d / reach) * body.mass * dt;
      const swirl = (26 + 38 * shut) * (1 - d / reach) * body.mass * dt;
      body.applyImpulse(new CANNON.Vec3((dx * inv) * pull - (dz * inv) * swirl, (dy * inv) * pull + 19 * body.mass * dt, (dz * inv) * pull + (dx * inv) * swirl));
      const sp = body.velocity.length();
      if (sp > 26) body.velocity.scale(26 / sp, body.velocity);
    }
  }

  function flingSingularity(center, speed = 24) {
    for (const { body } of allDynamicBodies()) {
      const dx = body.position.x - center.x, dy = body.position.y - center.y, dz = body.position.z - center.z;
      const d = Math.hypot(dx, dy, dz);
      if (d > 30) continue;
      body.wakeUp();
      const inv = 1 / Math.max(d, 0.4);
      const sp = speed * (0.65 + 0.65 * Math.random()) * Math.max(0.35, 1 - d / 34);
      body.velocity.set(dx * inv * sp, Math.abs(dy * inv) * sp * 0.45 + 6 + Math.random() * 6, dz * inv * sp);
    }
  }

  function applyTornado(tw, dt) {
    if (!tw.on) return;
    const reach = (tw.reach || 10) + 5;
    for (const { body } of allDynamicBodies()) {
      const dx = body.position.x - tw.x, dz = body.position.z - tw.z, d = Math.hypot(dx, dz), h = body.position.y - tw.y;
      if (d > reach || h > (tw.H || 30)) continue;
      body.wakeUp();
      const inv = 1 / Math.max(d, 0.4), near = 1 - d / reach;
      const targetR = (tw.r0 || 2.1) + Math.max(0, h / (tw.H || 30)) * 6.5;
      const radial = (targetR - d) * 14 * near, spin = 28 + 18 * near, lift = 28 + 16 * near;
      body.applyImpulse(new CANNON.Vec3(((-dz * inv) * spin + (dx * inv) * radial) * body.mass * dt, lift * body.mass * dt, ((dx * inv) * spin + (dz * inv) * radial) * body.mass * dt));
      const sp = body.velocity.length();
      if (sp > 24) body.velocity.scale(24 / sp, body.velocity);
    }
  }

  function applyCleave({ eye, n, e1, e2, theta, reach, slide }) {
    const tmp = new T.Vector3();
    for (const { body } of allDynamicBodies()) {
      tmp.set(body.position.x - eye.x, body.position.y - eye.y, body.position.z - eye.z);
      if (tmp.length() > reach) continue;
      const a = Math.atan2(tmp.dot(e2), tmp.dot(e1));
      if (a < -0.1 || a > theta + 0.1) continue;
      const distToPlane = tmp.dot(n);
      if (Math.abs(distToPlane) > 4.2) continue;
      body.wakeUp();
      const side = distToPlane >= 0 ? 1 : -1;
      body.applyImpulse(new CANNON.Vec3((slide.x * 8 + n.x * side * 9) * body.mass, ((side > 0 ? 14 : 3.5) + Math.max(0, n.y * side * 8)) * body.mass, (slide.z * 8 + n.z * side * 9) * body.mass));
      body.angularVelocity.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14);
      if (Math.random() < 0.7) {
        spawnDebris({ kind: 'cleave', x: body.position.x, y: body.position.y + 0.3, z: body.position.z, vx: slide.x * 7 + (Math.random() - 0.5) * 5, vy: 6 + Math.random() * 6, vz: slide.z * 7 + (Math.random() - 0.5) * 5, life: 4.0, scale: 0.75 });
      }
    }
  }

  // --- 30Hz Physics History Ring-Buffer for Chrono Rewind ---
  const history = [];
  const MAX_HIST = 360;
  let recAcc = 0;
  function snapshot() {
    const tracked = [...props.map((p) => p.body), ...slimes.map((s) => s.body)];
    const buf = new Float32Array(tracked.length * 10);
    for (let i = 0; i < tracked.length; i++) {
      const b = tracked[i], o = i * 10;
      buf[o] = b.position.x; buf[o + 1] = b.position.y; buf[o + 2] = b.position.z;
      buf[o + 3] = b.quaternion.x; buf[o + 4] = b.quaternion.y; buf[o + 5] = b.quaternion.z; buf[o + 6] = b.quaternion.w;
      buf[o + 7] = b.velocity.x; buf[o + 8] = b.velocity.y; buf[o + 9] = b.velocity.z;
    }
    history.push(buf);
    if (history.length > MAX_HIST) history.shift();
  }

  let rewindAcc = 0;
  function rewindStep(backDt) {
    if (history.length < 2) return;
    rewindAcc += backDt * 30;
    const steps = Math.max(1, Math.floor(rewindAcc));
    rewindAcc -= steps;
    let buf = null;
    for (let k = 0; k < steps && history.length > 1; k++) buf = history.pop();
    if (!buf) buf = history[history.length - 1];
    const tracked = [...props.map((p) => p.body), ...slimes.map((s) => s.body)];
    const n = Math.min(tracked.length, Math.floor(buf.length / 10));
    for (let i = 0; i < n; i++) {
      const b = tracked[i], o = i * 10;
      b.position.set(buf[o], buf[o + 1], buf[o + 2]);
      b.quaternion.set(buf[o + 3], buf[o + 4], buf[o + 5], buf[o + 6]);
      b.velocity.set(buf[o + 7], buf[o + 8], buf[o + 9]);
      b.angularVelocity.set(0, 0, 0);
      b.wakeUp();
    }
  }

  const tmpN = new T.Vector3();
  function resolveTerrain(body, halfY, restitution, friction, onBounce) {
    const gy = terrainHeight(body.position.x, body.position.z);
    const minY = gy + halfY;
    if (body.position.y < minY) {
      const pen = minY - body.position.y;
      body.position.y = minY;
      terrainNormal(body.position.x, body.position.z, tmpN);
      const vn = body.velocity.x * tmpN.x + body.velocity.y * tmpN.y + body.velocity.z * tmpN.z;
      if (vn < 0) {
        const impact = -vn;
        const j = -(1 + (impact > 1.4 ? restitution : 0)) * vn;
        body.velocity.x += tmpN.x * j; body.velocity.y += tmpN.y * j; body.velocity.z += tmpN.z * j;
        const damp = Math.max(0, 1 - friction * 0.25);
        body.velocity.x *= damp; body.velocity.z *= damp;
        body.angularVelocity.scale(0.88, body.angularVelocity);
        if (impact > 2.8 && onBounce) onBounce(impact);
      }
      if (pen > 0.01 && Math.abs(body.velocity.y) < 0.2) body.velocity.y = 0;
    }
  }

  // Ambient storybook floating meadow starlight pollen motes!
  let ambientAcc = 0;

  function update(dt, { timeBack = 0, cameraPos = null } = {}) {
    if (timeBack > 0.01) {
      rewindStep(timeBack * 0.032);
    } else if (dt > 0.0001) {
      phys.step(1 / 60, Math.min(dt, 0.05), 2);

      for (const p of props) {
        resolveTerrain(p.body, p.halfY, p.restitution, p.friction, (impact) => {
          if (fx && impact > 4.5) {
            fx.spawn({ kind: 2, x: p.body.position.x, y: p.body.position.y - p.halfY + 0.15, z: p.body.position.z, vx: fx.rnd(1.2), vy: 0.9, vz: fx.rnd(1.2), life: 0.8, size: [0.25, 1.1], colour: [0.85, 0.82, 0.74], alpha: 0.35, drag: 1.5 });
          }
        });
      }

      for (const s of slimes) {
        const b = s.body;
        s.frozen = Math.max(0, s.frozen - dt);
        s.bloomed = Math.max(0, s.bloomed - dt);
        s.happyTimer = Math.max(0, s.happyTimer - dt);
        if (s.frozen <= 0 && b.material === matIce) b.material = matBouncy;
        const isIce = s.frozen > 0;
        resolveTerrain(b, 0.42, isIce ? 0.35 : 0.72, isIce ? 0.04 : 0.32, (impact) => {
          s.squash = Math.min(0.45, impact * 0.055);
          if (fx && impact > 3.5) fx.spawn({ kind: 3, x: b.position.x, y: b.position.y - 0.25, z: b.position.z, vx: fx.rnd(1.8), vy: 1.5, vz: fx.rnd(1.8), life: 0.55, size: [0.12, 0.02], colour: [1, 0.95, 0.85] });
        });
        const gy = terrainHeight(b.position.x, b.position.z);
        const grounded = b.position.y <= gy + 0.48;
        s.hopTimer -= dt;
        if (!isIce && grounded && s.hopTimer <= 0) {
          s.hopTimer = 1.8 + Math.random() * 2.6;
          const toHomeX = s.initPos[0] - b.position.x, toHomeZ = s.initPos[2] - b.position.z;
          const far = Math.hypot(toHomeX, toHomeZ);
          const ang = far > 9 ? Math.atan2(toHomeX, toHomeZ) + (Math.random() - 0.5) * 0.9 : Math.random() * Math.PI * 2;
          s.yaw = ang;
          b.wakeUp();
          b.velocity.set(Math.sin(ang) * 2.1, 4.5 + Math.random() * 1.9, Math.cos(ang) * 2.1);
          s.squash = -0.22;
        }
        s.squash += (0 - s.squash) * Math.min(1, dt * 11);
      }

      for (let i = debris.length - 1; i >= 0; i--) {
        const d = debris[i];
        d.age += dt;
        if (d.age >= d.life) { phys.removeBody(d.body); group.remove(d.mesh); debris.splice(i, 1); continue; }
        resolveTerrain(d.body, d.radius, d.rest, d.kind === 'ice' ? 0.04 : 0.35, (impact) => {
          if (!fx) return;
          if (d.kind === 'magma') for (let k = 0; k < 4; k++) fx.spawn({ kind: 1, x: d.body.position.x, y: d.body.position.y, z: d.body.position.z, vx: fx.rnd(3.5), vy: 2 + Math.random() * 3.5, vz: fx.rnd(3.5), life: 0.45, size: [0.06, 0.012], colour: [1, 0.65, 0.15], grav: -8 });
          else if (d.kind === 'ice') for (let k = 0; k < 3; k++) fx.spawn({ kind: 3, x: d.body.position.x, y: d.body.position.y, z: d.body.position.z, vx: fx.rnd(2.2), vy: 1.5 + Math.random() * 2, vz: fx.rnd(2.2), life: 0.5, size: [0.09, 0.02], colour: [0.75, 0.95, 1] });
        });
        if (fx) {
          d.trailAcc += dt * (d.kind === 'magma' ? 18 : 8);
          while (d.trailAcc >= 1) {
            d.trailAcc -= 1;
            const p = d.body.position;
            if (d.kind === 'magma') fx.spawn({ kind: Math.random() < 0.45 ? 0 : 1, x: p.x, y: p.y, z: p.z, vx: fx.rnd(0.5), vy: 0.6 + Math.random(), vz: fx.rnd(0.5), life: 0.32, size: [0.18, 0.04], colour: [1, 0.6, 0.18] });
            else if (d.kind === 'ice') fx.spawn({ kind: 3, x: p.x, y: p.y, z: p.z, vx: fx.rnd(0.3), vy: 0.3, vz: fx.rnd(0.3), life: 0.38, size: [0.07, 0.01], colour: [0.7, 0.94, 1] });
            else if (d.kind === 'dew') fx.spawn({ kind: 3, x: p.x, y: p.y, z: p.z, vx: fx.rnd(0.3), vy: 0.4, vz: fx.rnd(0.3), life: 0.45, size: [0.08, 0.015], colour: [0.95, 1.0, 0.65] });
            else if (d.kind === 'cleave') fx.spawn({ kind: 1, x: p.x, y: p.y, z: p.z, vx: fx.rnd(0.4), vy: 0.4, vz: fx.rnd(0.4), life: 0.35, size: [0.07, 0.01], colour: [1, 0.92, 0.65] });
          }
        }
      }

      // Cozy floating golden meadow fireflies / dandelion sparkles around the player!
      if (fx && cameraPos) {
        ambientAcc += dt * 7;
        while (ambientAcc >= 1) {
          ambientAcc -= 1;
          const a = Math.random() * Math.PI * 2, r = 3 + Math.random() * 19;
          const px = cameraPos.x + Math.cos(a) * r, pz = cameraPos.z + Math.sin(a) * r;
          const py = terrainHeight(px, pz) + 0.5 + Math.random() * 3.8;
          const hue = Math.random() < 0.65 ? [1.0, 0.94, 0.68] : [0.82, 0.96, 1.0];
          fx.spawn({ kind: 3, x: px, y: py, z: pz, vx: fx.rnd(0.35), vy: 0.25 + Math.random() * 0.35, vz: fx.rnd(0.35), life: 2.4 + Math.random() * 1.8, size: [0.09, 0.02], colour: hue, wind: 0.25 });
        }
      }

      recAcc += dt;
      if (recAcc >= 1 / 30) { recAcc = 0; snapshot(); }
    }

    for (const p of props) {
      p.mesh.position.set(p.body.position.x, p.body.position.y, p.body.position.z);
      p.mesh.quaternion.set(p.body.quaternion.x, p.body.quaternion.y, p.body.quaternion.z, p.body.quaternion.w);
    }

    const nowT = performance.now() * 0.001;
    // Update animated 3D creatures (Fox, Parrots, Flamingos)
    if (dt > 0) {
      for (const mx of mixers) mx.update(dt);
      for (const fl of flyers) {
        const a = nowT * fl.spd + fl.phase;
        const x = fl.cx + Math.cos(a) * fl.rad;
        const z = fl.cz + Math.sin(a) * fl.rad;
        const y = terrainHeight(x, z) + fl.alt + Math.sin(nowT * 1.4 + fl.phase) * 0.85;
        fl.obj.position.set(x, y, z);
        fl.obj.rotation.y = Math.atan2(-Math.sin(a) * fl.spd, Math.cos(a) * fl.spd);
      }
    }
    for (const s of slimes) {
      const b = s.body;
      s.holder.position.set(b.position.x, b.position.y, b.position.z);
      const sp = b.velocity.length();
      if (s.frozen > 0) s.holder.quaternion.set(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w);
      else {
        if (cameraPos && sp < 1.8) s.yaw = Math.atan2(cameraPos.x - b.position.x, cameraPos.z - b.position.z);
        else if (sp > 0.6) s.yaw = Math.atan2(b.velocity.x, b.velocity.z);
        s.holder.rotation.set(0, s.yaw, 0);
      }
      const sq = s.squash + Math.sin(nowT * 4.2 + s.initPos[0]) * 0.035;
      s.jelly.scale.set(1 + sq * 0.6, 1 - sq * 0.55, 1 + sq * 0.6);
      s.topper.rotation.y = nowT * 2.4;
      s.flowerCrown.visible = s.bloomed > 0;
      s.flowerCrown.rotation.y = nowT * 1.4;
      s.iceShell.visible = s.frozen > 0;
      const wantMood = s.frozen > 0 ? 'frozen' : sp > 4.2 ? 'fly' : (s.happyTimer > 0 || s.bloomed > 0) ? 'happy' : 'idle';
      if (wantMood !== s.mood) { s.mood = wantMood; s.faceMat.map = slimeFaces[wantMood]; }
    }

    for (const d of debris) {
      d.mesh.position.set(d.body.position.x, d.body.position.y, d.body.position.z);
      d.mesh.quaternion.set(d.body.quaternion.x, d.body.quaternion.y, d.body.quaternion.z, d.body.quaternion.w);
      const shrink = d.age > d.life - 0.6 ? Math.max(0.01, (d.life - d.age) / 0.6) : 1;
      d.mesh.scale.setScalar(d.baseScale * shrink);
    }

    for (let i = mushrooms.length - 1; i >= 0; i--) {
      const m = mushrooms[i];
      m.age += Math.max(0, dt);
      if (m.age >= m.life) { group.remove(m.g); mushrooms.splice(i, 1); continue; }
      const pop = m.age < 0.7 ? 1 - Math.exp(-m.age * 8) * Math.cos(m.age * 16) : 1;
      const fade = m.age > m.life - 1.0 ? Math.max(0.01, m.life - m.age) : 1;
      m.g.scale.setScalar(Math.max(0.01, m.targetScale * pop * fade));
    }
  }

  function reset() {
    history.length = 0;
    for (const p of props) {
      p.body.position.set(p.initPos[0], p.initPos[1], p.initPos[2]);
      p.body.quaternion.set(p.initQuat[0], p.initQuat[1], p.initQuat[2], p.initQuat[3]);
      p.body.velocity.set(0, 0, 0); p.body.angularVelocity.set(0, 0, 0);
      p.body.sleep();
    }
    for (const s of slimes) {
      s.body.position.set(s.initPos[0], s.initPos[1], s.initPos[2]);
      s.body.quaternion.set(0, 0, 0, 1);
      s.body.velocity.set(0, 0, 0); s.body.angularVelocity.set(0, 0, 0);
      s.body.material = matBouncy;
      s.frozen = 0; s.bloomed = 0; s.happyTimer = 0;
    }
    for (const d of debris.splice(0)) { phys.removeBody(d.body); group.remove(d.mesh); }
    for (const m of mushrooms.splice(0)) group.remove(m.g);
  }

  return {
    update, reset, applyBlast, applyFrost, applyBloom, applyWind,
    applySingularity, flingSingularity, applyTornado, applyCleave,
    get counts() { return { props: props.length, slimes: slimes.length, debris: debris.length, mushrooms: mushrooms.length }; },
  };
}
