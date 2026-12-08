// Sculpted Flesh-and-Blood 3D Wizard Hands with Subsurface Scattering (SSS) Skin Shader
// Features:
//  - Warm realistic human skin GLSL shader with wrap-diffuse Subsurface Scattering (SSS),
//    rosy knuckle/fingertip translucency, satin skin specular, and delicate elemental casting glow
//  - Full anatomical palm: rounded metacarpal palm, plush thenar (thumb) & hypothenar muscle pads,
//    knuckle ridge bridge, and smooth tapered wrist
//  - Custom LatheGeometry organic tapered finger phalanges + glossy pearl-pink fingernails + gold star ring
//  - Twilight-velvet wizard sleeves with gold embroidered cuffs & orbiting star-charm rings
//  - Floating GLSL Rune Magic Circles (sigil.js), volumetric plasma ribbon trails, and 9 in-hand spell cores

import * as T from 'three';
import { SIGIL } from './src/sigil.js';
import { GESTURE_SPELLS } from './src/gestures.js';

const CHAINS = [
  [0, 1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
  [17, 18, 19, 20],
];

// Realistic relative finger thickness per chain (thumb thickest, pinky slender)
const FINGER_THICK = [
  [1.36, 1.24, 1.12, 1.02], // thumb
  [1.08, 0.96, 0.84],       // index
  [1.12, 0.98, 0.86],       // middle
  [1.04, 0.92, 0.80],       // ring
  [0.92, 0.80, 0.70],       // pinky
];

const UP = new T.Vector3(0, 1, 0);
const V = () => new T.Vector3();

// Natural anatomical resting pose (slightly fuller palm width & realistic proportions)
const OPEN_POSE = [
  [0.0, 0.0, 0.0],
  [0.34, 0.16, 0.05], [0.54, 0.36, 0.08], [0.70, 0.54, 0.09], [0.84, 0.68, 0.09],
  [0.28, 0.66, 0.0],  [0.33, 1.00, -0.02], [0.36, 1.21, -0.04], [0.38, 1.38, -0.05],
  [0.06, 0.72, 0.0],  [0.07, 1.11, -0.02], [0.08, 1.35, -0.04], [0.09, 1.53, -0.05],
  [-0.16, 0.68, 0.0], [-0.20, 1.04, -0.02], [-0.23, 1.25, -0.04], [-0.25, 1.41, -0.05],
  [-0.36, 0.54, 0.0], [-0.44, 0.82, -0.02], [-0.49, 0.99, -0.03], [-0.53, 1.13, -0.04],
];

function buildPose(gesture) {
  const pts = OPEN_POSE.map(([x, y, z]) => [x, y, z]);
  const curl = (baseIdx, amt = 1.0) => {
    const mcp = pts[baseIdx];
    pts[baseIdx + 1] = [mcp[0] * 0.97, mcp[1] + 0.16 * (1 - amt * 0.52), mcp[2] + 0.14 * amt];
    pts[baseIdx + 2] = [mcp[0] * 0.92, mcp[1] - 0.03 * amt + 0.21 * (1 - amt), mcp[2] + 0.25 * amt];
    pts[baseIdx + 3] = [mcp[0] * 0.86, mcp[1] - 0.22 * amt + 0.28 * (1 - amt), mcp[2] + 0.19 * amt];
  };
  const tuckThumb = () => {
    pts[2] = [0.38, 0.30, 0.13];
    pts[3] = [0.22, 0.44, 0.24];
    pts[4] = [0.04, 0.46, 0.28];
  };
  const thumbUpPose = () => {
    pts[2] = [0.36, 0.36, 0.05];
    pts[3] = [0.40, 0.72, 0.04];
    pts[4] = [0.42, 1.06, 0.02];
  };

  if (gesture === 'FIST') {
    curl(5, 1); curl(9, 1); curl(13, 1); curl(17, 1); tuckThumb();
  } else if (gesture === 'INDEX') {
    curl(9, 1); curl(13, 1); curl(17, 1); tuckThumb();
    pts[7][1] += 0.04; pts[8][1] += 0.08;
  } else if (gesture === 'PEACE') {
    curl(13, 1); curl(17, 1); tuckThumb();
    pts[6][0] += 0.06; pts[7][0] += 0.10; pts[8][0] += 0.14;
    pts[10][0] -= 0.04; pts[11][0] -= 0.08; pts[12][0] -= 0.10;
  } else if (gesture === 'THREE') {
    curl(17, 1); tuckThumb();
    pts[6][0] = 0.22; pts[7][0] = 0.21; pts[8][0] = 0.20;
    pts[10][0] = 0.05; pts[11][0] = 0.05; pts[12][0] = 0.05;
    pts[14][0] = -0.11; pts[15][0] = -0.12; pts[16][0] = -0.13;
  } else if (gesture === 'HORNS') {
    curl(9, 1); curl(13, 1); tuckThumb();
    pts[8][1] += 0.05; pts[20][1] += 0.07;
  } else if (gesture === 'OK_SIGN') {
    pts[2] = [0.35, 0.34, 0.10];
    pts[3] = [0.32, 0.56, 0.16];
    pts[4] = [0.22, 0.75, 0.18];
    pts[6] = [0.32, 0.90, 0.08];
    pts[7] = [0.30, 0.88, 0.17];
    pts[8] = [0.23, 0.77, 0.19];
  } else if (gesture === 'THUMBS_UP') {
    curl(5, 1); curl(9, 1); curl(13, 1); curl(17, 1); thumbUpPose();
  }
  return pts;
}

const POSE_CACHE = Object.fromEntries(
  ['NONE', 'FIST', 'INDEX', 'OPEN_PALM', 'PEACE', 'BOTH_PALMS', 'OK_SIGN', 'HORNS', 'THUMBS_UP', 'THREE'].map((g) => [g, buildPose(g)])
);

/** Builds an organic, fleshy sculpted finger phalanx geometry (plump base, soft pad, smooth ends). */
function createOrganicPhalanxGeo(isTip = false) {
  const pts = [];
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 bottom .. 1 top
    const y = t - 0.5;
    let r;
    if (isTip) {
      // Rounded fleshy fingertip dome at top, smoothly joining base at bottom
      if (t > 0.72) {
        const u = (t - 0.72) / 0.28;
        r = Math.sqrt(Math.max(0.001, 1 - u * u)) * 0.88;
      } else {
        r = 1.02 - 0.14 * t + 0.06 * Math.sin(t * Math.PI);
      }
    } else {
      // Organic slightly pinched middle with plump knuckle cushions at both ends
      const cap = Math.sin(Math.min(1, t * 7) * Math.PI * 0.5) * Math.sin(Math.min(1, (1 - t) * 7) * Math.PI * 0.5);
      r = (0.98 - 0.12 * t + 0.08 * Math.cos(t * Math.PI * 2)) * (0.85 + 0.15 * cap);
    }
    pts.push(new T.Vector2(Math.max(0.02, r), y));
  }
  return new T.LatheGeometry(pts, 16);
}

/** Realistic Warm Flesh-and-Blood Skin Shader with Subsurface Scattering (SSS) & soft casting rune rim! */
function createSkinMaterial() {
  return new T.ShaderMaterial({
    uniforms: {
      uSkinLight: { value: new T.Color('#f7d5bc') },   // sunlit warm peach-ivory
      uSkinMid:   { value: new T.Color('#e3ac8e') },   // natural flesh midtone
      uSkinSSS:   { value: new T.Color('#e86f58') },   // rosy subsurface blood scattering
      uSkinShade: { value: new T.Color('#8e5c52') },   // soft warm shadow
      uSunDir:    { value: new T.Vector3(0.45, 0.75, 0.48).normalize() },
      uGlow:      { value: new T.Color('#ffaa55') },
      uCharge:    { value: 0.0 },
      uTime:      { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vN;
      varying vec3 vV;
      varying vec3 vPos;
      void main() {
        vPos = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uSkinLight;
      uniform vec3 uSkinMid;
      uniform vec3 uSkinSSS;
      uniform vec3 uSkinShade;
      uniform vec3 uSunDir;
      uniform vec3 uGlow;
      uniform float uCharge;
      uniform float uTime;
      varying vec3 vN;
      varying vec3 vV;
      varying vec3 vPos;

      float hash3(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      void main() {
        vec3 N = normalize(vN);
        vec3 V = normalize(vV);
        vec3 L = normalize(uSunDir);

        // Subtle organic skin micro-variation (no harsh stripes!)
        float grain = (hash3(floor(vPos * 48.0)) - 0.5) * 0.025;
        float ndl = dot(N, L);
        float wrap = clamp((ndl + 0.55) / 1.55, 0.0, 1.0);
        // Subsurface blood scattering peaks softly near the shadow terminator
        float sssBand = exp(-pow((ndl + 0.12) / 0.42, 2.0)) * 0.42;
        // Backlit / rim translucent peach-pink skin glow
        float ndv = clamp(abs(dot(N, V)), 0.0, 1.0);
        float fresnel = pow(1.0 - ndv, 2.5);

        // Blend shadow -> mid -> sunlit skin + warm rosy SSS
        vec3 base = mix(uSkinShade, uSkinMid, smoothstep(0.0, 0.48, wrap));
        base = mix(base, uSkinLight, smoothstep(0.45, 0.96, wrap));
        base += uSkinSSS * (sssBand + fresnel * 0.24) + grain;

        // Soft natural skin sheen (broad low-intensity specular)
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), 22.0) * 0.16;
        base += vec3(1.0, 0.94, 0.88) * spec;

        // Delicate warm sky bounce from above
        base += vec3(0.11, 0.12, 0.16) * (N.y * 0.5 + 0.5);

        // Subtle magical elemental rim illumination ONLY when actively casting/charging!
        float magicPulse = 0.85 + 0.15 * sin(uTime * 5.0);
        vec3 magicRim = uGlow * fresnel * (0.18 + 1.35 * uCharge) * magicPulse;
        vec3 col = base + magicRim;

        gl_FragColor = vec4(col, 1.0);
      }`,
  });
}

/** Volumetric tapered GLSL plasma ribbon trail behind casting fingertips. */
function createPlasmaRibbon(scene, maxPts = 28) {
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
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; uniform float uTime; uniform float uPower; varying vec2 vUv;
      void main() {
        float u = vUv.x, v = abs(vUv.y);
        float fade = pow(u, 1.35) * smoothstep(1.0, 0.92, u);
        float ripple = 0.8 + 0.2 * sin(u * 24.0 - uTime * 15.0);
        float core = exp(-v * v * 11.0);
        float glow = exp(-v * v * 2.8) * 0.6;
        vec3 col = mix(uColor * 1.9, vec3(1.0, 0.98, 0.94) * 2.8, core * 0.85);
        float a = (core + glow) * fade * ripple * uPower;
        if (a < 0.01) discard;
        gl_FragColor = vec4(col * a, a);
      }`,
  });

  const mesh = new T.Mesh(geo, mat);
  mesh.frustumCulled = false; mesh.renderOrder = 14; mesh.visible = false;
  scene.add(mesh);

  const history = [];
  const tmpDir = V(), tmpSide = V(), tmpCam = V();

  return {
    mesh,
    setColor(c) { uniforms.uColor.value.copy(c); },
    clear() { history.length = 0; mesh.visible = false; },
    push(worldPos, now, width, cameraPos, power) {
      uniforms.uTime.value = now * 0.001;
      uniforms.uPower.value = power;
      if (!history.length || history[history.length - 1].p.distanceTo(worldPos) > 0.006 || now - history[history.length - 1].t > 24) {
        history.push({ p: worldPos.clone(), t: now });
      }
      while (history.length > maxPts || (history.length && now - history[0].t > 520)) history.shift();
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
      tRunes: { value: worldAtlas ?? null },
      uNow: { value: 0 },
      uCol: { value: new T.Color('#7be3ff') },
      uSides: { value: 6 },
      uWritten: { value: 1 },
      uOn: { value: 0 },
    },
    vertexShader: `varying vec2 vC; void main(){ vC = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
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
        float bolt = exp(-d * d * 28.0);
        float glow = exp(-v * v * 3.5) * 0.55;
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
        const f = i / SEGS;
        p.copy(a).lerp(b, f);
        const swell = Math.sin(f * Math.PI);
        p.y += Math.sin(time * 9 + f * 12) * 0.015 * swell;
        perp.copy(camPos).sub(p).cross(dir).normalize();
        const w = (0.014 + 0.032 * power) * (0.4 + 0.8 * swell);
        const o = i * 6;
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

  // Sculpted organic reusable geometries
  const phalanxGeo = createOrganicPhalanxGeo(false);
  const fingertipGeo = createOrganicPhalanxGeo(true);
  const knuckleGeo = new T.SphereGeometry(1, 16, 12);
  const palmGeo = new T.SphereGeometry(1, 24, 18);
  const nailGeo = new T.SphereGeometry(1, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const sleeveGeo = new T.CylinderGeometry(0.84, 1.32, 1, 22);
  const cuffGeo = new T.CylinderGeometry(0.96, 1.12, 1, 22);
  const ringGeo = new T.TorusGeometry(1, 0.045, 8, 48);
  const fingerRingGeo = new T.TorusGeometry(1, 0.14, 10, 24);

  const sleeveMat = new T.MeshStandardMaterial({ color: 0x2a2346, roughness: 0.78, metalness: 0.1 });
  const laceMat = new T.MeshStandardMaterial({ color: 0xfff3de, roughness: 0.72, metalness: 0.05 });
  const cuffGoldMat = new T.MeshStandardMaterial({ color: 0xffd78a, metalness: 0.7, roughness: 0.24, emissive: 0x623d10, emissiveIntensity: 0.45 });
  const nailMat = new T.MeshStandardMaterial({ color: 0xffdfd4, roughness: 0.22, metalness: 0.08 });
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
                       mix(vec3(0.02, 0.0, 0.05), uCol * 3.5, rim),
                       uDark);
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
  function orientSegment(obj, a, b, width, stretch = 1.12) {
    const d = b.clone().sub(a);
    const len = d.length();
    if (len < 1e-5) { obj.scale.setScalar(0); return; }
    obj.position.copy(a).lerp(b, 0.5);
    obj.scale.set(width, len * stretch, width * 0.92);
    obj.quaternion.setFromUnitVectors(UP, d.divideScalar(len));
  }

  const hands = ['Left', 'Right'].map((side, idx) => {
    const group = new T.Group();
    root.add(group);
    const skinMat = createSkinMaterial();
    const gemMat = new T.MeshBasicMaterial({ color: idx ? 0xffc67d : 0x7ef0e6 });

    // Anatomical knuckle spheres seamlessly filling joints
    const joints = Array.from({ length: 21 }, (_, j) => addMesh(knuckleGeo, skinMat, group));

    // Sculpted organic phalanges (thicker fleshy proportions, rounded fingertips!)
    const segments = CHAINS.flatMap((row, fi) =>
      row.slice(1).map((b, j) => {
        const isTip = j === row.length - 2;
        const thick = FINGER_THICK[fi][Math.min(j, FINGER_THICK[fi].length - 1)];
        return { a: row[j], b, thick, isTip, o: addMesh(isTip ? fingertipGeo : phalanxGeo, skinMat, group) };
      })
    );

    // Glossy delicate fingernails on the 5 fingertips
    const nails = [4, 8, 12, 16, 20].map((tipIdx, fi) => ({
      tipIdx, prevIdx: tipIdx - 1, fi, o: addMesh(nailGeo, nailMat, group),
    }));

    // Full anatomical palm: main palm body + thenar thumb pad + hypothenar muscle pad + knuckle bridge + wrist
    const palm = addMesh(palmGeo, skinMat, group);
    const thenar = addMesh(palmGeo, skinMat, group);
    const hypothenar = addMesh(palmGeo, skinMat, group);
    const knuckleBar = addMesh(palmGeo, skinMat, group);
    const wristBridge = addMesh(palmGeo, skinMat, group);

    // Delicate gold star-gem wizard ring on the ring finger!
    const wizardRing = addMesh(fingerRingGeo, cuffGoldMat, group);
    const ringGem = addMesh(new T.OctahedronGeometry(0.008, 0), gemMat, group);

    // Layered wizard sleeve: twilight velvet + white lace inner cuff + embroidered gold band + floating charm ring
    const sleeve = addMesh(sleeveGeo, sleeveMat, group);
    const laceCuff = addMesh(cuffGeo, laceMat, group);
    const goldBand = addMesh(cuffGeo, cuffGoldMat, group);
    const charmRing = addMesh(ringGeo, charmMat, group);
    const sigil = createPalmSigil(atlas);
    group.add(sigil);

    const ribbon = createPlasmaRibbon(scene, 26);
    const ribbon2 = createPlasmaRibbon(scene, 18);

    return {
      side, sign: idx ? 1 : -1, group, skinMat, gemMat, joints, segments, nails,
      palm, thenar, hypothenar, knuckleBar, wristBridge, wizardRing, ringGem,
      sleeve, laceCuff, goldBand, charmRing, sigil, ribbon, ribbon2,
      points: Array.from({ length: 21 }, V),
      worldTip: V(), worldPalm: V(),
      frame: null, lastTracked: 0, tracked: false, weight: 0, hasInit: false,
    };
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
    webcamActive = on;
    syncVisibility();
    for (const h of hands) {
      h.ribbon.clear(); h.ribbon2.clear();
      h.frame = null; h.weight = 0; h.tracked = false; h.hasInit = false;
    }
    bridge.hide();
  }
  function setVirtualPreview(on) { virtualPreview = on; syncVisibility(); }
  function syncVisibility() {
    const show = webcamActive || virtualPreview;
    root.visible = show;
    if (!show) {
      for (const h of hands) { h.ribbon.clear(); h.ribbon2.clear(); }
      bridge.hide();
    }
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
    activeGesture = gesture;
    castCharge = charge;
    castActive = casting;
    const info = GESTURE_SPELLS[activeSpellId] || GESTURE_SPELLS[0];
    targetCol.set(info.colour);
    const key = `${activeGesture}:${casting}`;
    if (pulse || (casting && key !== lastPulseKey)) {
      pulseAge = 0;
      pulseRing.material.color.set(info.colour);
    }
    lastPulseKey = key;
  }

  function update(dt) {
    if (!root.visible) return;
    const now = performance.now();
    const time = now * 0.001;
    root.position.copy(camera.position);
    root.quaternion.copy(camera.quaternion);

    spellCol.lerp(targetCol, Math.min(1, dt * 10));
    const spellInfo = GESTURE_SPELLS[activeSpellId] || GESTURE_SPELLS[0];
    const sides = [3, 6, 4, 5, 8, 7, 9, 12, 2][activeSpellId] ?? 6;
    const vertical = Math.tan((camera.fov * Math.PI) / 360);
    const depth = 0.70;
    const aspect = camera.aspect;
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
          const f = h.frame[j];
          const w = h.frame[0];
          const span = Math.max(0.05, Math.hypot(w.x - h.frame[9].x, w.y - h.frame[9].y));
          const scale = handSize / span;
          // Responsive hand depth Z visually pushes/pulls your 3D hands too!
          const depthShift = T.MathUtils.clamp((span - 0.18) * 0.85, -0.14, 0.14);
          const z = T.MathUtils.clamp(-depth - depthShift - f.z * scale * 0.85, -1.04, -0.44);
          const target = V().set(
            (0.5 - f.x) * 2 * (-z) * vertical * aspect * 0.88,
            (0.5 - f.y) * 2 * (-z) * vertical * 0.84,
            z
          );
          p.lerp(target, h.weight);
        }
        const damp = h.hasInit ? 1 - Math.exp(-dt * 28) : 1;
        h.points[j].lerp(p, damp);
      }
      h.hasInit = true;

      // Update warm realistic SSS skin shader uniforms
      h.skinMat.uniforms.uTime.value = time;
      h.skinMat.uniforms.uGlow.value.copy(spellCol);
      h.skinMat.uniforms.uCharge.value = castActive ? Math.max(0.35, castCharge) : 0.06;
      h.gemMat.color.copy(spellCol).lerp(new T.Color('#ffffff'), 0.3);

      const pts = h.points;
      const palmWidth = Math.max(0.072, pts[5].distanceTo(pts[17]));
      const palmLen = Math.max(0.088, pts[0].distanceTo(pts[9]));
      const baseFingerR = Math.max(0.0145, palmWidth * 0.165);

      // Compute clean anatomical palm basis (xx across, yy up, normal out of palm)
      const across = pts[5].clone().sub(pts[17]);
      const upDir = pts[9].clone().sub(pts[0]).normalize();
      const normal = across.clone().cross(upDir).normalize();
      if (normal.z < 0) normal.negate();
      const xx = upDir.clone().cross(normal).normalize();
      const palmQuat = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(xx, upDir, normal));

      // 1. Main fleshy anatomical palm
      h.palm.position.copy(pts[0]).lerp(pts[9], 0.50).addScaledVector(normal, -0.004);
      h.palm.quaternion.copy(palmQuat);
      h.palm.scale.set(palmWidth * 0.64, palmLen * 0.56, Math.max(0.025, palmWidth * 0.28));

      // 2. Plush Thenar muscle pad (thumb mound) — eliminates gap between thumb and palm!
      h.thenar.position.copy(pts[0]).lerp(pts[2], 0.54).lerp(pts[5], 0.24).addScaledVector(normal, 0.008);
      h.thenar.quaternion.copy(palmQuat);
      h.thenar.scale.set(palmWidth * 0.34, palmLen * 0.36, palmWidth * 0.25);

      // 3. Soft Hypothenar muscle pad (outer pinky edge of palm)
      h.hypothenar.position.copy(pts[0]).lerp(pts[17], 0.52).addScaledVector(normal, 0.005);
      h.hypothenar.quaternion.copy(palmQuat);
      h.hypothenar.scale.set(palmWidth * 0.26, palmLen * 0.42, palmWidth * 0.22);

      // 4. Fleshy knuckle ridge seamlessly bridging all 4 finger bases
      h.knuckleBar.position.copy(pts[5]).lerp(pts[17], 0.5).lerp(pts[9], 0.25);
      h.knuckleBar.quaternion.copy(palmQuat);
      h.knuckleBar.scale.set(palmWidth * 0.62, palmWidth * 0.22, palmWidth * 0.22);

      // 5. Smooth fleshy wrist joint
      h.wristBridge.position.copy(pts[0]).addScaledVector(upDir, -0.015);
      h.wristBridge.quaternion.copy(palmQuat);
      h.wristBridge.scale.set(palmWidth * 0.42, palmWidth * 0.28, palmWidth * 0.25);

      // 6. Sculpted organic finger phalanges & seamless knuckles
      for (const { o, a, b, thick, isTip } of h.segments) {
        orientSegment(o, pts[a], pts[b], baseFingerR * thick, isTip ? 1.15 : 1.18);
      }
      for (let j = 0; j < 21; j++) {
        const fi = j === 0 ? 0 : Math.floor((j - 1) / 4);
        const step = j === 0 ? 0 : (j - 1) % 4;
        const r = j === 0 ? baseFingerR * 1.1 : baseFingerR * (FINGER_THICK[fi][Math.min(step, FINGER_THICK[fi].length - 1)] || 0.85) * 0.98;
        h.joints[j].position.copy(pts[j]);
        h.joints[j].scale.setScalar(r);
      }

      // 7. Glossy delicate fingernails on distal fingertips
      for (const { tipIdx, prevIdx, fi, o } of h.nails) {
        const segDir = pts[tipIdx].clone().sub(pts[prevIdx]);
        const len = segDir.length() || 0.02;
        segDir.divideScalar(len);
        const w = baseFingerR * (fi === 0 ? 0.82 : 0.68);
        o.position.copy(pts[tipIdx]).addScaledVector(segDir, -len * 0.14).addScaledVector(normal, -w * 0.95);
        o.quaternion.setFromUnitVectors(UP, normal.clone().negate());
        o.scale.set(w * 0.82, w * 0.32, w * 1.12);
      }

      // 8. Delicate golden star-gem wizard ring on ring finger (between 13 & 14)
      const rDir = pts[14].clone().sub(pts[13]).normalize();
      h.wizardRing.position.copy(pts[13]).lerp(pts[14], 0.36);
      h.wizardRing.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), rDir);
      h.wizardRing.scale.setScalar(baseFingerR * 1.06);
      h.ringGem.position.copy(h.wizardRing.position).addScaledVector(normal, -baseFingerR * 1.15);
      h.ringGem.rotation.set(time * 2, time * 2.5, 0);

      // 9. Layered Wizard Sleeves (velvet + lace inner cuff + embroidered gold trim + floating charm ring)
      const wrist = pts[0];
      const elbow = wrist.clone().add(V().set(h.sign * 0.085, -0.24, 0.12));
      orientSegment(h.sleeve, elbow, wrist.clone().lerp(elbow, 0.14), palmWidth * 0.56, 1.0);
      orientSegment(h.laceCuff, wrist.clone().lerp(elbow, 0.05), wrist.clone().lerp(elbow, 0.16), palmWidth * 0.49, 1.0);
      orientSegment(h.goldBand, wrist.clone().lerp(elbow, 0.13), wrist.clone().lerp(elbow, 0.25), palmWidth * 0.55, 1.0);
      h.charmRing.position.copy(wrist).lerp(elbow, 0.18);
      h.charmRing.quaternion.copy(h.goldBand.quaternion);
      h.charmRing.rotateX(Math.PI * 0.5);
      h.charmRing.rotateZ(time * 2.4 * h.sign);
      h.charmRing.scale.setScalar(palmWidth * 0.68 + (castActive ? 0.007 * Math.sin(time * 9) : 0));

      // 10. Floating GLSL Rune Magic Circle (only blazing bright when casting or tracked!)
      const sigilOn = activeHand ? (castActive ? 0.85 + 0.35 * castCharge : (seen ? 0.36 : 0.20)) : 0.10;
      h.sigil.visible = sigilOn > 0.04;
      h.sigil.position.copy(h.palm.position).addScaledVector(normal, 0.085 + castCharge * 0.03);
      h.sigil.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), normal);
      h.sigil.scale.setScalar(0.095 + (castActive ? 0.085 * Math.max(0.35, castCharge) : 0.02));
      const su = h.sigil.material.uniforms;
      su.uNow.value = time * (castActive ? 2.4 : 0.9) * h.sign;
      su.uCol.value.copy(spellCol);
      su.uSides.value = sides;
      su.uWritten.value = castActive ? Math.min(1, 0.45 + castCharge * 0.75) : 0.75;
      su.uOn.value = sigilOn;

      // World tip & ribbons
      const tipIdx = virtualGesture === 'THUMBS_UP' ? 4 : virtualGesture === 'FIST' ? 9 : 8;
      h.worldTip.copy(pts[tipIdx]).applyQuaternion(root.quaternion).add(root.position);
      h.worldPalm.copy(h.palm.position).applyQuaternion(root.quaternion).add(root.position);

      h.ribbon.setColor(spellCol);
      const ribbonPower = (seen || castActive) ? (castActive ? 1.15 : 0.55) : 0.18;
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

    // Per-spell 3D channeling core on primary hand (or between both hands for Explosion!)
    const primary = hands.find((h) => h.tracked && h.side === 'Right') || hands.find((h) => h.tracked) || hands[1];
    const bothTracked = hands[0].tracked && hands[1].tracked;
    const isDouble = virtualGesture === 'BOTH_PALMS';
    const corePos = isDouble
      ? hands[0].palm.position.clone().lerp(hands[1].palm.position, 0.5).add(V().set(0, 0.07, -0.04))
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
      pulseRing.visible = true;
      pulseRing.position.copy(corePos);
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
          fx.spawn({
            kind: Math.random() < 0.45 ? 3 : 1,
            x: src.x + fx.rnd(0.05), y: src.y + fx.rnd(0.05), z: src.z + fx.rnd(0.05),
            vx: fx.rnd(0.5), vy: 0.25 + Math.random() * 0.55, vz: fx.rnd(0.5),
            life: 0.32 + Math.random() * 0.38,
            size: [0.032 + 0.02 * castCharge, 0.008],
            colour: Math.random() < 0.3 ? [1.0, 0.97, 0.9] : colArr,
            drag: 2.2,
          });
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
