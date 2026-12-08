// 3D Adjustable-Depth Spell Aiming System & Glowing Ground Target Reticle
// Supports:
//  - Smooth Near ↔ Far spell range control (6m .. 52m) via Mouse Wheel, Q/C keys, OR Webcam Hand Z-Depth!
//  - Full 3D directional aiming (screen center in Mouse FPS mode, OR live 3D hand ray in Webcam mode!)
//  - Glowing GLSL Arcane Rune Reticle projected onto the terrain/object at the exact impact point

import * as T from 'three';

export function createAimController({ scene, world, ruin }) {
  const MIN_DIST = 5.5;
  const MAX_DIST = 52.0;

  let desiredRange = 17.5;
  let smoothRange = 17.5;
  let handOffsetX = 0; // -1..1 NDC offset in webcam mode
  let handOffsetY = 0;
  let useHandRay = false;

  const target = new T.Vector3();
  const rayDir = new T.Vector3(0, 0, -1);
  const ndc = new T.Vector2(0, 0);
  const raycaster = new T.Raycaster();
  const spellCol = new T.Color('#ff7a2e');

  // --- Glowing 3D Ground Arcane Reticle ---
  const group = new T.Group();
  scene.add(group);

  const ringUniforms = {
    uCol: { value: new T.Color('#ff7a2e') },
    uTime: { value: 0 },
    uCharge: { value: 0 },
  };
  const disc = new T.Mesh(
    new T.PlaneGeometry(2, 2).rotateX(-Math.PI / 2),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      uniforms: ringUniforms,
      vertexShader: `varying vec2 vC; void main(){ vC = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        varying vec2 vC;
        uniform vec3 uCol;
        uniform float uTime;
        uniform float uCharge;
        void main() {
          float r = length(vC);
          if (r > 1.0) discard;
          float a = atan(vC.y, vC.x);
          float outer = exp(-pow((r - 0.90) / 0.032, 2.0));
          float inner = exp(-pow((r - 0.56) / 0.025, 2.0)) * 0.72;
          float center = exp(-r * r * 38.0) * 0.85;
          // Rotating dial ticks & 4 compass chevrons
          float ticks = step(0.45, fract((a + uTime * 0.75) / 6.2832 * 24.0)) * smoothstep(0.72, 0.75, r) * (1.0 - smoothstep(0.84, 0.87, r)) * 0.65;
          float cross4 = exp(-pow(abs(sin((a - uTime * 0.45) * 2.0)), 1.6) * 28.0) * smoothstep(0.28, 0.36, r) * (1.0 - smoothstep(0.50, 0.56, r)) * 0.85;
          float intensity = (outer + inner + center + ticks + cross4) * (0.72 + 0.55 * uCharge);
          vec3 col = mix(uCol * 1.9, vec3(1.0, 0.97, 0.9) * 2.4, clamp(outer * 0.65 + center, 0.0, 1.0));
          gl_FragColor = vec4(col * intensity, min(intensity, 1.0));
        }`,
    })
  );
  disc.renderOrder = 10;
  group.add(disc);

  // Delicate translucent vertical star-beacon thread rising from target point
  const pillarMat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending,
    uniforms: ringUniforms,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      varying vec2 vUv; uniform vec3 uCol; uniform float uCharge;
      void main() {
        float fade = pow(1.0 - vUv.y, 1.8) * smoothstep(0.0, 0.08, vUv.y);
        float a = fade * (0.28 + 0.35 * uCharge);
        gl_FragColor = vec4(uCol * 1.8 * a, a);
      }`,
  });
  const pillar = new T.Mesh(new T.CylinderGeometry(0.03, 0.14, 2.2, 12, 1, true).translate(0, 1.1, 0), pillarMat);
  pillar.renderOrder = 10;
  group.add(pillar);

  function adjustRange(delta) {
    desiredRange = T.MathUtils.clamp(desiredRange + delta, MIN_DIST, MAX_DIST);
  }

  function setRangeNormalized(norm01) {
    desiredRange = T.MathUtils.lerp(MIN_DIST, MAX_DIST, T.MathUtils.clamp(norm01, 0, 1));
  }

  function setHandAim(active, nx = 0, ny = 0, depth01 = null) {
    useHandRay = active;
    if (active) {
      handOffsetX = T.MathUtils.clamp(nx * 0.68, -0.78, 0.78);
      handOffsetY = T.MathUtils.clamp(ny * 0.56, -0.62, 0.62);
      if (depth01 !== null) setRangeNormalized(depth01);
    } else {
      handOffsetX *= 0.85;
      handOffsetY *= 0.85;
    }
  }

  function update(dt, { camera, colour, charge = 0, keys = null }) {
    // Keyboard fine near/far control (Q = pull nearer, C = push farther)
    if (keys) {
      if (keys.has('KeyQ')) adjustRange(-22 * dt);
      if (keys.has('KeyC')) adjustRange(22 * dt);
    }

    smoothRange += (desiredRange - smoothRange) * Math.min(1, dt * 11);

    // Compute true 3D aim ray (from screen center in mouse mode, or hand pointer in webcam mode!)
    if (useHandRay) {
      ndc.set(handOffsetX, handOffsetY);
      raycaster.setFromCamera(ndc, camera);
      rayDir.copy(raycaster.ray.direction).normalize();
    } else {
      camera.getWorldDirection(rayDir);
    }

    // Intersect terrain/ruins up to smoothRange, OR project onto terrain at smoothRange!
    const worldHit = world.aim(camera.position, rayDir, smoothRange);
    const blockDist = ruin ? ruin.ray(camera.position, rayDir, Math.min(worldHit.dist, smoothRange)) : null;

    if (blockDist !== null && blockDist <= smoothRange) {
      target.copy(camera.position).addScaledVector(rayDir, blockDist);
    } else if (!worldHit.none && worldHit.dist <= smoothRange) {
      target.copy(worldHit.point);
    } else {
      // Exact point at user's chosen cast distance, snapped gracefully onto the meadow surface
      target.copy(camera.position).addScaledVector(rayDir, smoothRange);
      const gy = Math.max(world.ground(target.x, target.z), world.water);
      // If looking sharply upward into the sky, keep target slightly elevated; otherwise snap to ground
      target.y = rayDir.y > 0.28 ? Math.max(gy + 0.5, target.y) : gy;
    }

    // Update 3D reticle visual
    const gy = Math.max(world.ground(target.x, target.z), world.water);
    group.position.set(target.x, gy + 0.14, target.z);
    const scale = (1.1 + smoothRange * 0.032) * (1 + charge * 0.35);
    disc.scale.setScalar(scale);
    pillar.scale.set(1 + charge * 0.5, 0.8 + charge * 1.1, 1 + charge * 0.5);

    spellCol.lerp(new T.Color(colour || '#ff7a2e'), Math.min(1, dt * 12));
    ringUniforms.uCol.value.copy(spellCol);
    ringUniforms.uTime.value = performance.now() * 0.001;
    ringUniforms.uCharge.value = charge;
  }

  return {
    target,
    dir: rayDir,
    adjustRange,
    setRangeNormalized,
    setHandAim,
    update,
    get range() { return smoothRange; },
    get normalized() { return (smoothRange - MIN_DIST) / (MAX_DIST - MIN_DIST); },
    get minRange() { return MIN_DIST; },
    get maxRange() { return MAX_DIST; },
  };
}
