import * as THREE from 'three';

export const ghibliUniforms = {
  uTime: { value: 0 },
  uSunDir: { value: new THREE.Vector3(0.55, 0.72, 0.42).normalize() },
  uShadowTint: { value: new THREE.Color(0.34, 0.40, 0.56) },
  uRimColor: { value: new THREE.Color(1.0, 0.94, 0.78) },
  uRimStrength: { value: 0.28 },
  uSkyTop: { value: new THREE.Color(0x2c79c8) },
  uSkyHorizon: { value: new THREE.Color(0xd4eefc) },
  uSkySun: { value: new THREE.Color(0xfff6d1) },
  uWaterShallow: { value: new THREE.Color(0x5bc8c2) },
  uWaterDeep: { value: new THREE.Color(0x26749a) },
};

/**
 * Enhances a MeshStandardMaterial with Studio Ghibli hand-painted watercolor/cel shading,
 * cool-tinted shadows, subtle painterly grain, and warm rim light while preserving all
 * original GLB textures and details.
 */
export function applyGhibliPainterlyShader(material, { doubleSide = false, rimScale = 1.0 } = {}) {
  if (!material || material.userData._ghibliPatched) return material;
  material.userData._ghibliPatched = true;

  if (doubleSide) {
    material.side = THREE.DoubleSide;
  }

  // Keep materials warm & matte-painterly rather than plastic/metallic
  if ('roughness' in material) {
    material.roughness = Math.max(material.roughness ?? 0.7, 0.62);
  }
  if ('metalness' in material) {
    material.metalness = Math.min(material.metalness ?? 0.0, 0.25);
  }

  const prevCompile = material.onBeforeCompile;
  material.onBeforeCompile = (shader) => {
    if (prevCompile) prevCompile(shader);

    shader.uniforms.uSunDir = ghibliUniforms.uSunDir;
    shader.uniforms.uShadowTint = ghibliUniforms.uShadowTint;
    shader.uniforms.uRimColor = ghibliUniforms.uRimColor;
    shader.uniforms.uRimStrength = ghibliUniforms.uRimStrength;
    shader.uniforms.uRimScale = { value: rimScale };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vGhibliWorldPos;
        varying vec3 vGhibliWorldNormal;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vec4 gWp = modelMatrix * vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          gWp = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
        #endif
        vGhibliWorldPos = gWp.xyz;
        mat3 gNm = mat3(modelMatrix);
        #ifdef USE_INSTANCING
          gNm = mat3(modelMatrix * instanceMatrix);
        #endif
        vGhibliWorldNormal = normalize(gNm * objectNormal);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uSunDir;
        uniform vec3 uShadowTint;
        uniform vec3 uRimColor;
        uniform float uRimStrength;
        uniform float uRimScale;
        varying vec3 vGhibliWorldPos;
        varying vec3 vGhibliWorldNormal;

        float ghibliHash(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        float ghibliBrushNoise(vec3 p) {
          vec3 i = floor(p);
          vec3 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(ghibliHash(i + vec3(0,0,0)), ghibliHash(i + vec3(1,0,0)), f.x),
                mix(ghibliHash(i + vec3(0,1,0)), ghibliHash(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(ghibliHash(i + vec3(0,0,1)), ghibliHash(i + vec3(1,0,1)), f.x),
                mix(ghibliHash(i + vec3(0,1,1)), ghibliHash(i + vec3(1,1,1)), f.x), f.y),
            f.z
          );
        }`
      )
      .replace(
        '#include <dithering_fragment>',
        `
        // Studio Ghibli soft painterly cel shading + cool shadow tint + warm rim light
        vec3 gN = normalize(vGhibliWorldNormal);
        if (!gl_FrontFacing) gN = -gN;
        vec3 gV = normalize(cameraPosition - vGhibliWorldPos);
        float ndl = dot(gN, normalize(uSunDir));

        // Soft 3-step watercolor ramp (preserves gentle gradients, avoids harsh plastic bands)
        float cel = smoothstep(-0.18, 0.14, ndl) * 0.55 + smoothstep(0.28, 0.62, ndl) * 0.45;
        float brush = ghibliBrushNoise(vGhibliWorldPos * 1.45) * 0.08 - 0.04;
        float shadeFactor = clamp(cel + brush, 0.0, 1.0);

        // Cool painterly shadow lift + warm sunlit boost
        vec3 shadowMix = mix(uShadowTint * 0.45 + gl_FragColor.rgb * 0.72, gl_FragColor.rgb * 1.08, shadeFactor);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, shadowMix, 0.48);

        // Gentle Rim Light on sunlit silhouettes
        float fresnel = pow(1.0 - max(dot(gN, gV), 0.0), 3.0);
        float sunSide = smoothstep(-0.2, 0.6, ndl);
        gl_FragColor.rgb += uRimColor * fresnel * uRimStrength * uRimScale * (0.35 + 0.65 * sunSide);

        #include <dithering_fragment>`
      );
  };

  material.customProgramCacheKey = () => `ghibli-painterly-${rimScale.toFixed(2)}`;
  material.needsUpdate = true;
  return material;
}

/**
 * Hand-painted Ghibli Sky Dome with atmospheric gradient & warm solar halo
 */
export function createGhibliSky() {
  const geo = new THREE.SphereGeometry(520, 32, 20);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uSunDir: ghibliUniforms.uSunDir,
      uSkyTop: ghibliUniforms.uSkyTop,
      uSkyHorizon: ghibliUniforms.uSkyHorizon,
      uSkySun: ghibliUniforms.uSkySun,
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uSunDir;
      uniform vec3 uSkyTop;
      uniform vec3 uSkyHorizon;
      uniform vec3 uSkySun;
      varying vec3 vDir;

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);
        // Painterly zenith-to-horizon blend
        vec3 col = mix(uSkyHorizon, uSkyTop, pow(h, 0.52));

        // Warm atmospheric band right at the horizon
        float horizonGlow = exp(-abs(d.y) * 9.0);
        col = mix(col, mix(uSkyHorizon, uSkySun, 0.35), horizonGlow * 0.45);

        // Sun disc + soft Ghibli watercolor halo
        float sunCos = max(dot(d, normalize(uSunDir)), 0.0);
        float halo = pow(sunCos, 8.0) * 0.42 + pow(sunCos, 64.0) * 0.55;
        float disc = smoothstep(0.9985, 0.9995, sunCos);
        col += uSkySun * (halo + disc * 1.4);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'ghibli_sky_dome';
  return mesh;
}

/**
 * Volumetric-style sculpted Ghibli cumulus cloud banks slowly drifting overhead
 */
export function createGhibliClouds() {
  const group = new THREE.Group();
  group.name = 'ghibli_clouds';

  const puffGeo = new THREE.IcosahedronGeometry(1, 2);
  const puffMat = new THREE.ShaderMaterial({
    uniforms: {
      uSunDir: ghibliUniforms.uSunDir,
      uSkySun: ghibliUniforms.uSkySun,
      uSkyHorizon: ghibliUniforms.uSkyHorizon,
      uShadowTint: ghibliUniforms.uShadowTint,
    },
    vertexShader: `
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix * instanceMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uSunDir;
      uniform vec3 uSkySun;
      uniform vec3 uSkyHorizon;
      uniform vec3 uShadowTint;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;

      void main() {
        float ndl = dot(normalize(vNormalW), normalize(uSunDir)) * 0.5 + 0.5;
        float up = clamp(vNormalW.y * 0.5 + 0.5, 0.0, 1.0);
        float lit = smoothstep(0.28, 0.78, ndl * 0.65 + up * 0.35);

        vec3 cloudLit = mix(vec3(1.0, 0.99, 0.96), uSkySun, 0.32);
        vec3 cloudShadow = mix(uShadowTint * 1.45, uSkyHorizon, 0.55);
        vec3 col = mix(cloudShadow, cloudLit, lit);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  // Deterministic pseudo-random cloud clusters ringing the valley sky
  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const clusters = 24;
  const puffsPerCluster = 7;
  const total = clusters * puffsPerCluster;
  const instanced = new THREE.InstancedMesh(puffGeo, puffMat, total);
  const dummy = new THREE.Object3D();

  let idx = 0;
  for (let c = 0; c < clusters; c++) {
    const angle = (c / clusters) * Math.PI * 2 + (rand() - 0.5) * 0.25;
    const dist = 165 + rand() * 145;
    const cx = Math.cos(angle) * dist;
    const cz = Math.sin(angle) * dist;
    const cy = 62 + rand() * 48;
    const baseScale = 12 + rand() * 14;

    for (let p = 0; p < puffsPerCluster; p++) {
      const ox = (rand() - 0.5) * baseScale * 2.4;
      const oz = (rand() - 0.5) * baseScale * 1.6;
      const oy = (p === 0 ? 0.45 : (rand() - 0.25) * 0.65) * baseScale;
      const sx = baseScale * (0.7 + rand() * 0.7);
      const sy = baseScale * (0.48 + rand() * 0.42);
      const sz = baseScale * (0.65 + rand() * 0.65);

      dummy.position.set(cx + ox, cy + oy, cz + oz);
      dummy.scale.set(sx, sy, sz);
      dummy.rotation.set(0, rand() * Math.PI, 0);
      dummy.updateMatrix();
      instanced.setMatrixAt(idx++, dummy.matrix);
    }
  }
  instanced.instanceMatrix.needsUpdate = true;
  group.add(instanced);
  return group;
}

/**
 * Stylized Ghibli Water Plane for the shallow Sea Railway lagoon, Spirit River, and Harbor
 */
export function createGhibliWater() {
  const geo = new THREE.PlaneGeometry(760, 760, 1, 1);
  geo.rotateX(-Math.PI / 2);

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: ghibliUniforms.uTime,
      uSunDir: ghibliUniforms.uSunDir,
      uSkyHorizon: ghibliUniforms.uSkyHorizon,
      uSkySun: ghibliUniforms.uSkySun,
      uWaterShallow: ghibliUniforms.uWaterShallow,
      uWaterDeep: ghibliUniforms.uWaterDeep,
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSkyHorizon;
      uniform vec3 uSkySun;
      uniform vec3 uWaterShallow;
      uniform vec3 uWaterDeep;
      varying vec3 vWorldPos;

      float wave(vec2 p, float t) {
        return sin(p.x * 0.42 + t * 1.1) * cos(p.y * 0.38 - t * 0.85)
             + 0.5 * sin(p.x * 0.95 - p.y * 0.72 + t * 1.7);
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float w1 = wave(p * 0.65, uTime);
        float w2 = wave(p * 1.35 + vec2(3.1, 1.7), uTime * 1.25);

        vec3 n = normalize(vec3((w1 - w2) * 0.06, 1.0, (w1 + w2) * 0.06));
        vec3 v = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(n, v), 0.0), 3.2);

        float distFromCenter = length(p);
        float depthMix = smoothstep(35.0, 175.0, distFromCenter);
        vec3 baseCol = mix(uWaterShallow, uWaterDeep, depthMix);

        // Painterly wave bands & sunlit sparkles
        float crest = smoothstep(0.62, 1.05, w1 * 0.6 + w2 * 0.4);
        baseCol = mix(baseCol, vec3(0.95, 0.99, 1.0), crest * 0.22);

        vec3 h = normalize(normalize(uSunDir) + v);
        float spec = pow(max(dot(n, h), 0.0), 96.0);
        vec3 col = mix(baseCol, uSkyHorizon, fresnel * 0.62) + uSkySun * spec * 0.9;

        // Atmospheric distance blend into horizon
        float fogDist = length(cameraPosition - vWorldPos);
        float fogFactor = 1.0 - exp(-pow(fogDist * 0.0028, 2.0));
        col = mix(col, uSkyHorizon, clamp(fogFactor, 0.0, 0.92));

        gl_FragColor = vec4(col, 0.88);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 0.0;
  mesh.name = 'ghibli_water';
  return mesh;
}
