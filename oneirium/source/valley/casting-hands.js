// Small-Magic Grade First-Person Rigged 3D Wizard Hands (Real SkinnedMesh GLB + SSS Skin Shader!)
// Uses genuine anatomically sculpted 25-bone WebXR SkinnedMesh hand models (hand_left.glb / hand_right.glb)
// driven in real time by MediaPipe 21 landmarks OR our 9-gesture procedural pose library!
// Styled with warm sunlit Subsurface Scattering (SSS) flesh shader, twilight-velvet & gold wizard sleeves,
// floating GLSL Rune Magic Circles (sigil.js), volumetric plasma ribbon trails, and 9 in-hand spell cores.

import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { SIGIL } from './src/sigil.js';
import { GESTURE_SPELLS } from './src/gestures.js';

const UP = new T.Vector3(0, 1, 0);
const V = () => new T.Vector3();

// Exact mapping from WebXR 25 bone names -> (MediaPipe landmark index or interpolation, child bone name for direction)
const BONE_MAP = [
  ['wrist', null, 'middle-finger-phalanx-proximal', 0],
  ['thumb-metacarpal', 1, 'thumb-phalanx-proximal', 1],
  ['thumb-phalanx-proximal', 2, 'thumb-phalanx-distal', 2],
  ['thumb-phalanx-distal', 3, 'thumb-tip', 3],
  ['thumb-tip', 4, null, 4],

  ['index-finger-metacarpal', [0, 5, 0.34], 'index-finger-phalanx-proximal', 5],
  ['index-finger-phalanx-proximal', 5, 'index-finger-phalanx-intermediate', 5],
  ['index-finger-phalanx-intermediate', 6, 'index-finger-phalanx-distal', 6],
  ['index-finger-phalanx-distal', 7, 'index-finger-tip', 7],
  ['index-finger-tip', 8, null, 8],

  ['middle-finger-metacarpal', [0, 9, 0.34], 'middle-finger-phalanx-proximal', 9],
  ['middle-finger-phalanx-proximal', 9, 'middle-finger-phalanx-intermediate', 9],
  ['middle-finger-phalanx-intermediate', 10, 'middle-finger-phalanx-distal', 10],
  ['middle-finger-phalanx-distal', 11, 'middle-finger-tip', 11],
  ['middle-finger-tip', 12, null, 12],

  ['ring-finger-metacarpal', [0, 13, 0.34], 'ring-finger-phalanx-proximal', 13],
  ['ring-finger-phalanx-proximal', 13, 'ring-finger-phalanx-intermediate', 13],
  ['ring-finger-phalanx-intermediate', 14, 'ring-finger-phalanx-distal', 14],
  ['ring-finger-phalanx-distal', 15, 'ring-finger-tip', 15],
  ['ring-finger-tip', 16, null, 16],

  ['pinky-finger-metacarpal', [0, 17, 0.34], 'pinky-finger-phalanx-proximal', 17],
  ['pinky-finger-phalanx-proximal', 17, 'pinky-finger-phalanx-intermediate', 17],
  ['pinky-finger-phalanx-intermediate', 18, 'pinky-finger-phalanx-distal', 18],
  ['pinky-finger-phalanx-distal', 19, 'pinky-finger-tip', 19],
  ['pinky-finger-tip', 20, null, 20],
];

// Natural open-hand landmark proportions in local hand space
const OPEN_POSE = [
  [0.0, 0.0, 0.0],
  [0.32, 0.17, 0.06], [0.51, 0.38, 0.10], [0.66, 0.56, 0.12], [0.78, 0.71, 0.12],
  [0.26, 0.68, 0.0],  [0.30, 1.02, -0.02], [0.33, 1.24, -0.04], [0.35, 1.42, -0.05],
  [0.05, 0.74, 0.0],  [0.06, 1.13, -0.02], [0.07, 1.37, -0.04], [0.08, 1.56, -0.05],
  [-0.15, 0.70, 0.0], [-0.18, 1.06, -0.02], [-0.20, 1.28, -0.04], [-0.22, 1.44, -0.05],
  [-0.34, 0.56, 0.0], [-0.41, 0.84, -0.02], [-0.45, 1.02, -0.03], [-0.49, 1.16, -0.04],
];

function buildPose(gesture) {
  const pts = OPEN_POSE.map(([x, y, z]) => [x, y, z]);
  const curl = (baseIdx, amt = 1.0) => {
    const mcp = pts[baseIdx];
    pts[baseIdx + 1] = [mcp[0] * 0.98, mcp[1] + 0.15 * (1 - amt * 0.55), mcp[2] + 0.18 * amt];
    pts[baseIdx + 2] = [mcp[0] * 0.94, mcp[1] - 0.04 * amt + 0.22 * (1 - amt), mcp[2] + 0.30 * amt];
    pts[baseIdx + 3] = [mcp[0] * 0.88, mcp[1] - 0.22 * amt + 0.30 * (1 - amt), mcp[2] + 0.22 * amt];
  };
  const tuckThumb = () => {
    pts[2] = [0.36, 0.32, 0.15];
    pts[3] = [0.20, 0.45, 0.28];
    pts[4] = [0.02, 0.48, 0.32];
  };
  const thumbUpPose = () => {
    pts[2] = [0.34, 0.36, 0.06];
    pts[3] = [0.38, 0.72, 0.04];
    pts[4] = [0.40, 1.06, 0.02];
  };

  if (gesture === 'FIST') {
    curl(5, 1); curl(9, 1); curl(13, 1); curl(17, 1); tuckThumb();
  } else if (gesture === 'INDEX') {
    curl(9, 1); curl(13, 1); curl(17, 1); tuckThumb();
    pts[7][1] += 0.04; pts[8][1] += 0.08;
  } else if (gesture === 'PEACE') {
    curl(13, 1); curl(17, 1); tuckThumb();
    pts[6][0] += 0.05; pts[7][0] += 0.09; pts[8][0] += 0.13;
    pts[10][0] -= 0.04; pts[11][0] -= 0.07; pts[12][0] -= 0.09;
  } else if (gesture === 'THREE') {
    curl(17, 1); tuckThumb();
    pts[6][0] = 0.21; pts[7][0] = 0.20; pts[8][0] = 0.19;
    pts[10][0] = 0.05; pts[11][0] = 0.05; pts[12][0] = 0.05;
    pts[14][0] = -0.10; pts[15][0] = -0.11; pts[16][0] = -0.12;
  } else if (gesture === 'HORNS') {
    curl(9, 1); curl(13, 1); tuckThumb();
    pts[8][1] += 0.05; pts[20][1] += 0.07;
  } else if (gesture === 'OK_SIGN') {
    pts[2] = [0.33, 0.34, 0.12];
    pts[3] = [0.30, 0.56, 0.18];
    pts[4] = [0.21, 0.74, 0.20];
    pts[6] = [0.30, 0.89, 0.10];
    pts[7] = [0.28, 0.86, 0.18];
    pts[8] = [0.22, 0.76, 0.21];
  } else if (gesture === 'THUMBS_UP') {
    curl(5, 1); curl(9, 1); curl(13, 1); curl(17, 1); thumbUpPose();
  }
  return pts;
}

const POSE_CACHE = Object.fromEntries(
  ['NONE', 'FIST', 'INDEX', 'OPEN_PALM', 'PEACE', 'BOTH_PALMS', 'OK_SIGN', 'HORNS', 'THUMBS_UP', 'THREE'].map((g) => [g, buildPose(g)])
);

/** Builds a right-handed quaternion from forward vector and palm normal reference. */
function basisQuat(fwd, refNorm, outQ) {
  const f = fwd.clone().normalize();
  const s = new T.Vector3().crossVectors(f, refNorm);
  if (s.lengthSq() < 1e-6) s.set(1, 0, 0); else s.normalize();
  const u = new T.Vector3().crossVectors(s, f).normalize();
  const m = new T.Matrix4().makeBasis(s, f, u);
  return outQ.setFromRotationMatrix(m);
}

/** Warm Subsurface Scattering (SSS) Realistic Skin Material patched via MeshStandardMaterial.onBeforeCompile so skinning works 100% natively! */
function createSkinnedSkinMaterial() {
  const mat = new T.MeshStandardMaterial({
    color: new T.Color('#f2c7aa'),
    roughness: 0.54,
    metalness: 0.02,
    emissive: new T.Color('#5a261d'),
    emissiveIntensity: 0.34,
  });
  mat.userData.uGlow = { value: new T.Color('#ffaa55') };
  mat.userData.uCharge = { value: 0.05 };
  mat.userData.uTime = { value: 0.0 };

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uGlow = mat.userData.uGlow;
    shader.uniforms.uCharge = mat.userData.uCharge;
    shader.uniforms.uTime = mat.userData.uTime;
    shader.fragmentShader =
      `uniform vec3 uGlow; uniform float uCharge; uniform float uTime;\n` +
      shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        /* glsl */ `
        vec3 nView = normalize(vNormal);
        vec3 vDir = normalize(vViewPosition);
        float ndv = clamp(abs(dot(nView, vDir)), 0.0, 1.0);
        float fresnel = pow(1.0 - ndv, 2.3);
        // Warm rosy subsurface scattering glow around sunlit edges & fingers
        vec3 sss = vec3(0.95, 0.42, 0.32) * fresnel * 0.32;
        // Subtle elemental arcane illumination along outer contour when casting!
        float pulse = 0.85 + 0.15 * sin(uTime * 5.0);
        vec3 magic = uGlow * fresnel * (0.14 + 1.45 * uCharge) * pulse;
        gl_FragColor.rgb += sss + magic;
        #include <dithering_fragment>
        `
      );
  };
  return mat;
}

function createPlasmaRibbon(scene, maxPts = 26) {
  const pos = new Float32Array(maxPts * 2 * 3);
  const uv = new Float32Array(maxPts * 2 * 2);
  const idx = [];
  for (let i = 0; i < maxPts; i++) {
    uv[i * 4] = i / (maxPts - 1); uv[i * 4 + 1] = -1;
    uv[i * 4 + 2] = i / (maxPts - 1); uv[i * 4 + 3] = 1;
    if (i < maxPts - 1) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new T.BufferAttribute(uv, 2));
  geo.setIndex(idx);
  const uniforms = { uColor: { value: new T.Color('#7be3ff') }, uTime: { value: 0 }, uPower: { value: 1 } };
  const mat = new T.ShaderMaterial({
    transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms,
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; uniform float uTime; uniform float uPower; varying vec2 vUv;
      void main() {
        float u = vUv.x, v = abs(vUv.y);
        float fade = pow(u, 1.35) * smoothstep(1.0, 0.92, u);
        float ripple = 0.8 + 0.2 * sin(u * 24.0 - uTime * 15.0);
        float core = exp(-v * v * 11.0), glow = exp(-v * v * 2.8) * 0.6;
        vec3 col = mix(uColor * 1.9, vec3(1.0, 0.98, 0.94) * 2.8, core * 0.85);
        float a = (core + glow) * fade * ripple * uPower;
        if (a < 0.01) discard;
        gl_FragColor = vec4(col * a, a);
      }`,
  });
  const mesh = new T.Mesh(geo, mat);
  mesh.frustumCulled = false; mesh.renderOrder = 14; mesh.visible = false;
  scene.add(mesh);
  const history = [], tmpDir = V(), tmpSide = V(), tmpCam = V();
  return {
    mesh,
    setColor(c) { uniforms.uColor.value.copy(c); },
    clear() { history.length = 0; mesh.visible = false; },
    push(worldPos, now, width, cameraPos, power) {
      uniforms.uTime.value = now * 0.001; uniforms.uPower.value = power;
      if (!history.length || history[history.length - 1].p.distanceTo(worldPos) > 0.006 || now - history[history.length - 1].t > 24) {
        history.push({ p: worldPos.clone(), t: now });
      }
      while (history.length > maxPts || (history.length && now - history[0].t > 500)) history.shift();
      const n = history.length;
      if (n < 2) { mesh.visible = false; return; }
      mesh.visible = true;
      for (let i = 0; i < maxPts; i++) {
        const sIdx = Math.min(n - 1, Math.floor((i / (maxPts - 1)) * (n - 1)));
        const nIdx = Math.min(n - 1, sIdx + 1), pIdx = Math.max(0, sIdx - 1);
        const p = history[sIdx].p;
        tmpDir.copy(history[nIdx].p).sub(history[pIdx].p);
        if (tmpDir.lengthSq() < 1e-8) tmpDir.set(0, 1, 0); else tmpDir.normalize();
        tmpCam.copy(cameraPos).sub(p).normalize();
        tmpSide.crossVectors(tmpDir, tmpCam);
        if (tmpSide.lengthSq() < 1e-8) tmpSide.set(1, 0, 0); else tmpSide.normalize();
        const w = width * (0.15 + 0.85 * Math.sin((i / (maxPts - 1)) * Math.PI * 0.85));
        const o = i * 6;
        pos[o] = p.x - tmpSide.x * w; pos[o + 1] = p.y - tmpSide.y * w; pos[o + 2] = p.z - tmpSide.z * w;
        pos[o + 3] = p.x + tmpSide.x * w; pos[o + 4] = p.y + tmpSide.y * w; pos[o + 5] = p.z + tmpSide.z * w;
      }
      geo.attributes.position.needsUpdate = true;
    },
  };
}

function createPalmSigil(worldAtlas) {
  const mat = new T.ShaderMaterial({
    transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending,
    uniforms: {
      tRunes: { value: worldAtlas ?? null }, uNow: { value: 0 },
      uCol: { value: new T.Color('#7be3ff') }, uSides: { value: 6 }, uWritten: { value: 1 }, uOn: { value: 0 },
    },
    vertexShader: `varying vec2 vC; void main(){ vC=uv*2.0-1.0; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: /* glsl */ `
      varying vec2 vC; uniform sampler2D tRunes; uniform float uNow; uniform vec3 uCol; uniform float uSides; uniform float uWritten; uniform float uOn;
      ${SIGIL}
      void main() {
        float r = length(vC);
        if (r > 1.0 || uOn < 0.01) discard;
        float I = sigil(vC, uSides, uNow * 0.95, uWritten, 0.014);
        float halo = exp(-pow((r - 0.93) / 0.06, 2.0)) * 0.40 + (1.0 - r) * 0.12;
        vec3 col = uCol * (min(I, 1.5) * 2.0 + halo) + vec3(1.0, 0.97, 0.92) * max(I - 0.65, 0.0) * 1.85;
        gl_FragColor = vec4(col * uOn, 1.0);
      }`,
  });
  const mesh = new T.Mesh(new T.PlaneGeometry(2, 2), mat);
  mesh.renderOrder = 15; mesh.frustumCulled = false;
  return mesh;
}

function createHandBridge(scene) {
  const SEGS = 28;
  const data = new Float32Array((SEGS + 1) * 2 * 3);
  const uvs = new Float32Array((SEGS + 1) * 2 * 2);
  const idx = [];
  for (let i = 0; i <= SEGS; i++) {
    uvs[i * 4] = i / SEGS; uvs[i * 4 + 1] = -1;
    uvs[i * 4 + 2] = i / SEGS; uvs[i * 4 + 3] = 1;
    if (i < SEGS) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(data, 3));
  geo.setAttribute('uv', new T.BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  const uniforms = { uColor: { value: new T.Color('#ff7040') }, uTime: { value: 0 }, uPower: { value: 0 } };
  const mat = new T.ShaderMaterial({
    transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms,
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; uniform float uTime; uniform float uPower; varying vec2 vUv;
      void main() {
        float u = vUv.x, v = abs(vUv.y);
        float arc = sin(u * 22.0 - uTime * 18.0) * 0.25 + sin(u * 41.0 + uTime * 27.0) * 0.14;
        float d = abs(vUv.y - arc * sin(u * 3.1416));
        float bolt = exp(-d * d * 28.0), glow = exp(-v * v * 3.5) * 0.55;
        float ends = smoothstep(0.0, 0.08, u) * smoothstep(1.0, 0.92, u);
        vec3 col = mix(uColor * 2.2, vec3(1.0, 0.97, 0.9) * 3.4, bolt);
        gl_FragColor = vec4(col * (bolt + glow) * ends * uPower, 1.0);
      }`,
  });
  const mesh = new T.Mesh(geo, mat);
  mesh.frustumCulled = false; mesh.renderOrder = 16; mesh.visible = false;
  scene.add(mesh);
  const p = V(), perp = V(), dir = V();
  return {
    update(a, b, camPos, time, color, power) {
      mesh.visible = power > 0.02;
      if (!mesh.visible) return;
      uniforms.uColor.value.copy(color); uniforms.uTime.value = time; uniforms.uPower.value = power;
      dir.copy(b).sub(a).normalize();
      for (let i = 0; i <= SEGS; i++) {
        const f = i / SEGS; p.copy(a).lerp(b, f);
        const swell = Math.sin(f * Math.PI); p.y += Math.sin(time * 9 + f * 12) * 0.015 * swell;
        perp.copy(camPos).sub(p).cross(dir).normalize();
        const w = (0.014 + 0.032 * power) * (0.4 + 0.8 * swell), o = i * 6;
        data[o] = p.x - perp.x * w; data[o + 1] = p.y - perp.y * w; data[o + 2] = p.z - perp.z * w;
        data[o + 3] = p.x + perp.x * w; data[o + 4] = p.y + perp.y * w; data[o + 5] = p.z + perp.z * w;
      }
      geo.attributes.position.needsUpdate = true;
    },
    hide() { mesh.visible = false; },
  };
}

export function castingHands(scene, camera, { fx = null, atlas = null } = {}) {
  const root = new T.Group();
  scene.add(root);
  root.visible = false;

  // Dedicated warm soft light attached to camera rig so first-person skin hands ALWAYS look softly sunlit & warm!
  const handKeyLight = new T.PointLight(0xffe8cc, 1.4, 2.8);
  handKeyLight.position.set(0.15, 0.35, -0.25);
  root.add(handKeyLight);

  const sleeveGeo = new T.CylinderGeometry(0.84, 1.34, 1, 24);
  const cuffGeo = new T.CylinderGeometry(0.94, 1.12, 1, 24);
  const ringGeo = new T.TorusGeometry(1, 0.045, 8, 48);
  const sleeveMat = new T.MeshStandardMaterial({ color: 0x2a2346, roughness: 0.78, metalness: 0.08 });
  const laceMat = new T.MeshStandardMaterial({ color: 0xfff3de, roughness: 0.72, metalness: 0.04 });
  const cuffGoldMat = new T.MeshStandardMaterial({ color: 0xffd78a, metalness: 0.55, roughness: 0.28, emissive: 0x5c390e, emissiveIntensity: 0.45 });
  const charmMat = new T.MeshBasicMaterial({ color: 0xfff0be, transparent: true, opacity: 0.88, blending: T.AdditiveBlending, depthWrite: false });

  // Per-spell in-hand 3D channeling core
  const coreGroup = new T.Group();
  root.add(coreGroup);
  const coreOrbMat = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    uniforms: { uCol: { value: new T.Color('#ff7a2e') }, uTime: { value: 0 }, uDark: { value: 0 }, uPower: { value: 0 } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vP=position; vec4 mv=modelViewMatrix*vec4(position,1.0); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uCol; uniform float uTime; uniform float uDark; uniform float uPower;
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);
        float rim = pow(1.0 - ndv, 2.2);
        float swirl = 0.5 + 0.5 * sin(vP.x * 16.0 + uTime * 8.0) * cos(vP.y * 16.0 - uTime * 6.0);
        vec3 col = mix(uCol * (1.4 + swirl * 1.4) + vec3(1.0, 0.96, 0.9) * pow(ndv, 2.4) * 2.0,
                       mix(vec3(0.02, 0.0, 0.05), uCol * 3.5, rim), uDark);
        float a = clamp((0.65 + 0.35 * rim) * uPower, 0.0, 1.0);
        gl_FragColor = vec4(col * a, a);
      }`,
  });
  const coreOrb = new T.Mesh(new T.SphereGeometry(0.055, 24, 18), coreOrbMat);
  coreGroup.add(coreOrb);
  const coreRings = Array.from({ length: 3 }, (_, i) => {
    const m = new T.Mesh(ringGeo, new T.MeshBasicMaterial({ color: 0xffe4a8, transparent: true, opacity: 0.8, blending: T.AdditiveBlending, depthWrite: false }));
    m.scale.setScalar(0.075 + i * 0.022);
    coreGroup.add(m);
    return m;
  });
  const bladeGeo = new T.ConeGeometry(0.018, 0.42, 4);
  bladeGeo.translate(0, 0.21, 0);
  const cleaveBlade = new T.Mesh(bladeGeo, new T.MeshBasicMaterial({ color: 0xfff5d4, transparent: true, opacity: 0.92, blending: T.AdditiveBlending, depthWrite: false }));
  cleaveBlade.visible = false;
  coreGroup.add(cleaveBlade);

  const pulseRing = new T.Mesh(ringGeo, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false }));
  root.add(pulseRing);
  let pulseAge = 9;
  const bridge = createHandBridge(scene);

  function addMesh(geo, mat, parent) { const m = new T.Mesh(geo, mat); m.renderOrder = 12; parent.add(m); return m; }
  function orientSeg(obj, a, b, width) {
    const d = b.clone().sub(a), len = d.length();
    if (len < 1e-5) { obj.scale.setScalar(0); return; }
    obj.position.copy(a).lerp(b, 0.5);
    obj.scale.set(width, len, width);
    obj.quaternion.setFromUnitVectors(UP, d.divideScalar(len));
  }

  const loader = new GLTFLoader();
  const hands = ['Left', 'Right'].map((side, idx) => {
    const group = new T.Group();
    root.add(group);
    const skinMat = createSkinnedSkinMaterial();
    const sleeve = addMesh(sleeveGeo, sleeveMat, group);
    const laceCuff = addMesh(cuffGeo, laceMat, group);
    const goldBand = addMesh(cuffGeo, cuffGoldMat, group);
    const charmRing = addMesh(ringGeo, charmMat, group);
    const sigil = createPalmSigil(atlas);
    group.add(sigil);
    const ribbon = createPlasmaRibbon(scene, 26);
    const ribbon2 = createPlasmaRibbon(scene, 18);

    const h = {
      side, sign: idx ? 1 : -1, group, skinMat, sleeve, laceCuff, goldBand, charmRing, sigil, ribbon, ribbon2,
      points: Array.from({ length: 21 }, V),
      worldTip: V(), worldPalm: V(),
      frame: null, lastTracked: 0, tracked: false, weight: 0, hasInit: false,
      rig: null, // Populated asynchronously once hand_left.glb / hand_right.glb finishes loading!
    };

    // Load real anatomically sculpted 25-bone SkinnedMesh hand GLB!
    const url = idx ? './props/hand_right.glb' : './props/hand_left.glb';
    loader.loadAsync(url).then((gltf) => {
      const model = gltf.scene;
      const bones = {};
      const restPos = {};
      const restQuat = {};
      const restBasisInv = {};

      model.traverse((obj) => {
        if (obj.isMesh) {
          obj.material = skinMat;
          obj.frustumCulled = false;
          obj.renderOrder = 12;
        }
        if (obj.isBone || BONE_MAP.some(([n]) => n === obj.name)) {
          bones[obj.name] = obj;
          restPos[obj.name] = obj.position.clone();
          restQuat[obj.name] = obj.quaternion.clone();
        }
      });

      // Compute exact rest palm normal & rest scale (wrist -> middle proximal)
      const rW = restPos['wrist'] || V();
      const rM = restPos['middle-finger-phalanx-proximal'] || V(0, -0.09, 0);
      const rI = restPos['index-finger-phalanx-proximal'] || V(0, -0.09, -0.02);
      const rP = restPos['pinky-finger-phalanx-proximal'] || V(0, -0.07, 0.04);
      const restScale = Math.max(0.04, rW.distanceTo(rM));
      const restAcross = rI.clone().sub(rP);
      const restUp = rM.clone().sub(rW).normalize();
      // Palm normal pointing OUT of the palm (consistent with live palm normal!)
      const restPalmN = idx
        ? restAcross.clone().cross(restUp).normalize()
        : restUp.clone().cross(restAcross).normalize();

      // Precompute inverse rest orthonormal basis for each bone
      for (const [bName, , childName] of BONE_MAP) {
        if (!bones[bName]) continue;
        let fwd;
        if (childName && restPos[childName]) {
          fwd = restPos[childName].clone().sub(restPos[bName]);
        } else {
          // Tip bone: inherit direction from its parent phalanx!
          const prevIdx = BONE_MAP.findIndex(([n]) => n === bName) - 1;
          const prevName = BONE_MAP[Math.max(0, prevIdx)][0];
          fwd = restPos[bName].clone().sub(restPos[prevName]);
        }
        const q = basisQuat(fwd, restPalmN, new T.Quaternion());
        restBasisInv[bName] = q.invert();
      }

      group.add(model);
      h.rig = { model, bones, restPos, restQuat, restBasisInv, restScale };
    }).catch((e) => console.warn('hand GLB load error:', url, e));

    return h;
  });

  let webcamActive = false;
  let virtualPreview = false;
  let activeSpellId = 0;
  let activeGesture = 'NONE';
  let castCharge = 0;
  let castActive = false;
  let lastPulseKey = '';
  const spellCol = new T.Color('#ff7a2e');
  const targetCol = new T.Color('#ff7a2e');
  let fxEmitAcc = 0;

  function setMode(on) {
    webcamActive = on; syncVisibility();
    for (const h of hands) { h.ribbon.clear(); h.ribbon2.clear(); h.frame = null; h.weight = 0; h.tracked = false; h.hasInit = false; }
    bridge.hide();
  }
  function setVirtualPreview(on) { virtualPreview = on; syncVisibility(); }
  function syncVisibility() {
    const show = webcamActive || virtualPreview;
    root.visible = show;
    if (!show) { for (const h of hands) { h.ribbon.clear(); h.ribbon2.clear(); } bridge.hide(); }
  }
  function track(frames) {
    if (!webcamActive) return;
    const now = performance.now();
    for (const h of hands) {
      const f = frames.find((fr) => fr.side === h.side);
      h.frame = f?.points ?? null;
      if (h.frame) h.lastTracked = now;
    }
  }
  function setSpellState({ spellId = 0, gesture = 'NONE', charge = 0, casting = false, pulse = false }) {
    activeSpellId = Math.max(0, Math.min(GESTURE_SPELLS.length - 1, spellId));
    activeGesture = gesture; castCharge = charge; castActive = casting;
    const info = GESTURE_SPELLS[activeSpellId] || GESTURE_SPELLS[0];
    targetCol.set(info.colour);
    const key = `${activeGesture}:${casting}`;
    if (pulse || (casting && key !== lastPulseKey)) { pulseAge = 0; pulseRing.material.color.set(info.colour); }
    lastPulseKey = key;
  }

  const tmpQ = new T.Quaternion(), tmpDeltaQ = new T.Quaternion();

  function update(dt) {
    if (!root.visible) return;
    const now = performance.now(), time = now * 0.001;
    root.position.copy(camera.position);
    root.quaternion.copy(camera.quaternion);

    spellCol.lerp(targetCol, Math.min(1, dt * 10));
    const spellInfo = GESTURE_SPELLS[activeSpellId] || GESTURE_SPELLS[0];
    const sides = [3, 6, 4, 5, 8, 7, 9, 12, 2][activeSpellId] ?? 6;
    const vertical = Math.tan((camera.fov * Math.PI) / 360);
    const depth = 0.70, aspect = camera.aspect;
    const handSize = Math.min(0.145, aspect * 0.138);

    const virtualGesture = castActive ? spellInfo.gesture : (activeGesture !== 'NONE' ? activeGesture : spellInfo.gesture);
    const poseArr = POSE_CACHE[virtualGesture] || POSE_CACHE.NONE;

    for (const h of hands) {
      const seen = webcamActive && h.frame && now - h.lastTracked < 420;
      h.tracked = Boolean(seen);
      h.weight = T.MathUtils.damp(h.weight, seen ? 1 : 0, 14, dt);

      const isRight = h.side === 'Right';
      const activeHand = seen || isRight || virtualGesture === 'BOTH_PALMS';
      const liftY = activeHand && castActive ? 0.13 + castCharge * 0.045 : 0;
      const swayX = Math.sin(time * 1.8 + h.sign) * 0.011;
      const swayY = Math.cos(time * 2.2 + h.sign) * 0.009;
      const baseX = h.sign * depth * vertical * aspect * (virtualGesture === 'BOTH_PALMS' && castActive ? 0.36 : 0.52) + swayX;
      const baseY = -depth * vertical * 0.72 + liftY + swayY;
      const usePose = (!seen && (isRight || virtualGesture === 'BOTH_PALMS')) ? poseArr : POSE_CACHE.NONE;

      for (let j = 0; j < 21; j++) {
        const r = usePose[j];
        const p = V().set(
          baseX - h.sign * r[0] * handSize,
          baseY + r[1] * handSize,
          -depth - 0.025 * r[1] + (r[2] || 0) * handSize * 0.72
        );
        if (seen) {
          const f = h.frame[j], w = h.frame[0];
          const span = Math.max(0.05, Math.hypot(w.x - h.frame[9].x, w.y - h.frame[9].y));
          const scale = handSize / span;
          const depthShift = T.MathUtils.clamp((span - 0.18) * 0.85, -0.14, 0.14);
          const z = T.MathUtils.clamp(-depth - depthShift - f.z * scale * 0.85, -1.04, -0.44);
          const target = V().set((0.5 - f.x) * 2 * (-z) * vertical * aspect * 0.88, (0.5 - f.y) * 2 * (-z) * vertical * 0.84, z);
          p.lerp(target, h.weight);
        }
        const damp = h.hasInit ? 1 - Math.exp(-dt * 28) : 1;
        h.points[j].lerp(p, damp);
      }
      h.hasInit = true;

      // Update SSS skin shader uniforms
      h.skinMat.userData.uTime.value = time;
      h.skinMat.userData.uGlow.value.copy(spellCol);
      h.skinMat.userData.uCharge.value = castActive ? Math.max(0.35, castCharge) : 0.05;

      const pts = h.points;
      const palmWidth = Math.max(0.072, pts[5].distanceTo(pts[17]));
      const across = pts[5].clone().sub(pts[17]);
      const upDir = pts[9].clone().sub(pts[0]).normalize();
      // Consistent palm normal pointing toward camera (+Z in view space)
      const normal = isRight ? across.clone().cross(upDir).normalize() : upDir.clone().cross(across).normalize();
      if (normal.z < 0) normal.negate();

      // Drive the real 25-bone SkinnedMesh hand seamlessly!
      if (h.rig) {
        const { model, bones, restQuat, restBasisInv, restScale } = h.rig;
        const liveScale = Math.max(0.04, pts[0].distanceTo(pts[9]));
        const meshScale = liveScale / restScale;
        model.position.copy(pts[0]);
        model.scale.setScalar(meshScale);

        const invS = 1 / meshScale;
        const localPt = (spec) => {
          if (spec === null) return V();
          if (Array.isArray(spec)) {
            const [a, b, t] = spec;
            return pts[a].clone().lerp(pts[b], t).sub(pts[0]).multiplyScalar(invS);
          }
          return pts[spec].clone().sub(pts[0]).multiplyScalar(invS);
        };

        // Resolve all 25 bone local positions first
        const livePosMap = {};
        for (const [bName, spec] of BONE_MAP) livePosMap[bName] = localPt(spec);

        // Apply exact zero-twist position + quaternion to every bone in the flat WebXR Armature!
        for (let bi = 0; bi < BONE_MAP.length; bi++) {
          const [bName, , childName] = BONE_MAP[bi];
          const bone = bones[bName];
          if (!bone) continue;
          const pos = livePosMap[bName];
          bone.position.copy(pos);

          let fwd;
          if (childName && livePosMap[childName]) {
            fwd = livePosMap[childName].clone().sub(pos);
          } else {
            const prevName = BONE_MAP[Math.max(0, bi - 1)][0];
            fwd = pos.clone().sub(livePosMap[prevName]);
          }
          if (fwd.lengthSq() > 1e-8 && restBasisInv[bName]) {
            basisQuat(fwd, normal, tmpQ);
            tmpDeltaQ.copy(tmpQ).multiply(restBasisInv[bName]);
            bone.quaternion.copy(tmpDeltaQ).multiply(restQuat[bName]);
          }
        }
      }

      // Layered Wizard Sleeves (velvet + lace inner cuff + embroidered gold trim + floating charm ring)
      const wrist = pts[0];
      const elbow = wrist.clone().add(V().set(h.sign * 0.085, -0.24, 0.12));
      orientSeg(h.sleeve, elbow, wrist.clone().lerp(elbow, 0.14), palmWidth * 0.54);
      orientSeg(h.laceCuff, wrist.clone().lerp(elbow, 0.05), wrist.clone().lerp(elbow, 0.16), palmWidth * 0.47);
      orientSeg(h.goldBand, wrist.clone().lerp(elbow, 0.13), wrist.clone().lerp(elbow, 0.25), palmWidth * 0.53);
      h.charmRing.position.copy(wrist).lerp(elbow, 0.18);
      h.charmRing.quaternion.copy(h.goldBand.quaternion);
      h.charmRing.rotateX(Math.PI * 0.5);
      h.charmRing.rotateZ(time * 2.4 * h.sign);
      h.charmRing.scale.setScalar(palmWidth * 0.66 + (castActive ? 0.007 * Math.sin(time * 9) : 0));

      // Floating GLSL Rune Magic Circle in front of palm
      const palmCenter = pts[0].clone().lerp(pts[9], 0.52);
      const sigilOn = activeHand ? (castActive ? 0.85 + 0.35 * castCharge : (seen ? 0.34 : 0.18)) : 0.08;
      h.sigil.visible = sigilOn > 0.04;
      h.sigil.position.copy(palmCenter).addScaledVector(normal, 0.085 + castCharge * 0.03);
      h.sigil.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), normal);
      h.sigil.scale.setScalar(0.095 + (castActive ? 0.085 * Math.max(0.35, castCharge) : 0.02));
      const su = h.sigil.material.uniforms;
      su.uNow.value = time * (castActive ? 2.4 : 0.9) * h.sign;
      su.uCol.value.copy(spellCol); su.uSides.value = sides;
      su.uWritten.value = castActive ? Math.min(1, 0.45 + castCharge * 0.75) : 0.75;
      su.uOn.value = sigilOn;

      const tipIdx = virtualGesture === 'THUMBS_UP' ? 4 : virtualGesture === 'FIST' ? 9 : 8;
      h.worldTip.copy(pts[tipIdx]).applyQuaternion(root.quaternion).add(root.position);
      h.worldPalm.copy(palmCenter).applyQuaternion(root.quaternion).add(root.position);

      h.ribbon.setColor(spellCol);
      const ribbonPower = (seen || castActive) ? (castActive ? 1.15 : 0.52) : 0.16;
      h.ribbon.push(h.worldTip, now, castActive ? 0.022 : 0.012, camera.position, ribbonPower);

      if (['PEACE', 'HORNS', 'THREE', 'BOTH_PALMS'].includes(virtualGesture) && (seen || castActive)) {
        const secIdx = virtualGesture === 'HORNS' ? 20 : 12;
        const secWorld = pts[secIdx].clone().applyQuaternion(root.quaternion).add(root.position);
        h.ribbon2.setColor(spellCol);
        h.ribbon2.push(secWorld, now, 0.016, camera.position, ribbonPower * 0.85);
      } else {
        h.ribbon2.clear();
      }
    }

    // Per-spell 3D channeling core
    const primary = hands.find((h) => h.tracked && h.side === 'Right') || hands.find((h) => h.tracked) || hands[1];
    const bothTracked = hands[0].tracked && hands[1].tracked;
    const isDouble = virtualGesture === 'BOTH_PALMS';
    const corePos = isDouble
      ? hands[0].points[9].clone().lerp(hands[1].points[9], 0.5).add(V().set(0, 0.05, -0.04))
      : primary.points[virtualGesture === 'THUMBS_UP' ? 4 : virtualGesture === 'OK_SIGN' ? 8 : 9].clone().add(V().set(0, 0.055, -0.04));

    coreGroup.visible = castActive || (webcamActive && activeGesture !== 'NONE');
    coreGroup.position.copy(corePos);
    const coreStrength = Math.max(0.35, castCharge);
    coreOrbMat.uniforms.uCol.value.copy(spellCol);
    coreOrbMat.uniforms.uTime.value = time;
    coreOrbMat.uniforms.uDark.value = spellInfo.key === 'singularity' ? 1.0 : 0.0;
    coreOrbMat.uniforms.uPower.value = coreGroup.visible ? (0.7 + 0.6 * coreStrength) : 0;
    coreOrb.scale.setScalar((isDouble ? 1.5 : 0.95) * (0.55 + 0.85 * coreStrength));
    coreOrb.rotation.set(time * 2.5, time * 3.8, 0);

    coreRings.forEach((r, i) => {
      r.material.color.copy(spellCol).lerp(new T.Color('#ffffff'), 0.4);
      r.rotation.set(time * (2.2 + i) * (i % 2 ? -1 : 1), time * (1.7 + i * 0.7), i * 1.1);
      r.scale.setScalar((0.068 + i * 0.022) * (0.7 + 0.65 * coreStrength));
    });

    cleaveBlade.visible = coreGroup.visible && spellInfo.key === 'cleave';
    if (cleaveBlade.visible) {
      cleaveBlade.position.set(0, 0.01, -0.02);
      cleaveBlade.rotation.set(-0.35, 0, -0.25 + Math.sin(time * 14) * 0.04);
      cleaveBlade.scale.set(1, 0.8 + 0.6 * coreStrength, 1);
    }

    if (pulseAge < 0.45) {
      pulseAge += dt;
      const u = pulseAge / 0.45;
      pulseRing.visible = true; pulseRing.position.copy(corePos);
      pulseRing.scale.setScalar(0.05 + u * 0.34);
      pulseRing.material.opacity = (1 - u) * (1 - u) * 0.95;
      pulseRing.rotation.z = u * 3.0;
    } else {
      pulseRing.visible = false;
    }

    const bridgePower = (bothTracked || (isDouble && castActive)) ? (isDouble ? 1.25 : 0.65) : 0;
    bridge.update(hands[0].worldPalm, hands[1].worldPalm, camera.position, time, spellCol, bridgePower);

    if (fx && (castActive || hands.some((h) => h.tracked))) {
      fxEmitAcc += dt * (castActive ? 34 + 34 * castCharge : 9);
      while (fxEmitAcc >= 1) {
        fxEmitAcc -= 1;
        const src = coreGroup.visible ? corePos.clone().applyQuaternion(root.quaternion).add(root.position) : primary.worldTip;
        const colArr = [spellCol.r, spellCol.g, spellCol.b];
        if (spellInfo.key === 'growth') {
          const petal = Math.random() < 0.5 ? [1.0, 0.68, 0.84] : [1.0, 0.92, 0.55];
          fx.spawn({ kind: 4, x: src.x + fx.rnd(0.06), y: src.y + fx.rnd(0.06), z: src.z + fx.rnd(0.06), vx: fx.rnd(0.45), vy: 0.35 + Math.random() * 0.5, vz: fx.rnd(0.45), life: 0.65 + Math.random() * 0.5, size: [0.025, 0.04], colour: petal, grav: -0.35, drag: 1.4, spin: fx.rnd(8) });
        } else {
          fx.spawn({ kind: Math.random() < 0.45 ? 3 : 1, x: src.x + fx.rnd(0.05), y: src.y + fx.rnd(0.05), z: src.z + fx.rnd(0.05), vx: fx.rnd(0.5), vy: 0.25 + Math.random() * 0.55, vz: fx.rnd(0.5), life: 0.32 + Math.random() * 0.38, size: [0.032 + 0.02 * castCharge, 0.008], colour: Math.random() < 0.3 ? [1.0, 0.97, 0.9] : colArr, drag: 2.2 });
        }
      }
    }
  }

  function tip(out) {
    const tracked = hands.filter((h) => h.tracked);
    const used = tracked.length ? tracked : [hands[1]];
    out.copy(used[0].worldTip);
    if (used.length === 2) out.lerp(used[1].worldTip, 0.5);
    return out;
  }

  return {
    setMode, setVirtualPreview, track, setSpellState, update, tip,
    get active() { return webcamActive; },
    get visible() { return root.visible; },
  };
}
