import * as THREE from 'three';
import { applyGhibliPainterlyShader } from '../shaders/ghibliMaterials.js';

/**
 * Creates an articulated 1.68m Studio Ghibli traveler protagonist
 * with Idle, Walk, Run, and Jump/Fall procedural animation.
 */
export function createGhibliCharacter() {
  const root = new THREE.Group();
  root.name = 'ghibli_player_character';

  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const makeMat = (color, roughness = 0.78) =>
    applyGhibliPainterlyShader(
      new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.0 }),
      { doubleSide: true, rimScale: 1.1 }
    );

  const skinMat = makeMat(0xf7d6be, 0.75);
  const hairMat = makeMat(0x4a3123, 0.82);
  const hatMat = makeMat(0xe5c47c, 0.88);
  const ribbonMat = makeMat(0xc43b31, 0.7);
  const dressMat = makeMat(0x3f6f63, 0.84);
  const blouseMat = makeMat(0xf5efe2, 0.85);
  const leatherMat = makeMat(0x6b4428, 0.8);
  const bootMat = makeMat(0x4a2e1b, 0.82);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x241a15 });

  // --- Legs (hip at y = 0.74m, soles at y = 0.0m) ---
  function makeLeg(sideX) {
    const hip = new THREE.Group();
    hip.position.set(sideX, 0.74, 0);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.056, 0.44, 8), blouseMat);
    thigh.position.y = -0.22;
    thigh.castShadow = true;
    hip.add(thigh);

    const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.064, 0.30, 8), bootMat);
    boot.position.y = -0.57;
    boot.castShadow = true;
    hip.add(boot);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.075, 0.20), bootMat);
    foot.position.set(0, -0.70, 0.04);
    foot.castShadow = true;
    hip.add(foot);

    return hip;
  }

  const legL = makeLeg(-0.10);
  const legR = makeLeg(0.10);
  bodyPivot.add(legL, legR);

  // --- Torso & Flowing Traveling Coat/Dress ---
  const torso = new THREE.Group();
  torso.position.y = 0.74;
  bodyPivot.add(torso);

  // Skirt / Coat tail
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.27, 0.46, 12), dressMat);
  skirt.position.y = -0.10;
  skirt.castShadow = true;
  skirt.receiveShadow = true;
  torso.add(skirt);

  // Upper bodice
  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.145, 0.42, 10), dressMat);
  chest.position.y = 0.28;
  chest.castShadow = true;
  torso.add(chest);

  // Cream collar / apron front
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.142, 0.125, 0.11, 10), blouseMat);
  collar.position.y = 0.46;
  torso.add(collar);

  // Leather belt & satchel
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.152, 0.055, 12), leatherMat);
  belt.position.y = 0.11;
  torso.add(belt);

  const satchel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.17, 0.08), leatherMat);
  satchel.position.set(0.19, 0.04, -0.02);
  satchel.rotation.z = -0.15;
  satchel.castShadow = true;
  torso.add(satchel);

  // Crimson traveling scarf + fluttering tail
  const scarfWrap = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.045, 8, 14), ribbonMat);
  scarfWrap.rotation.x = Math.PI / 2;
  scarfWrap.position.y = 0.50;
  torso.add(scarfWrap);

  const scarfTail = new THREE.Group();
  scarfTail.position.set(0.05, 0.48, -0.12);
  const scarfMesh = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.36, 0.028), ribbonMat);
  scarfMesh.position.y = -0.18;
  scarfMesh.castShadow = true;
  scarfTail.add(scarfMesh);
  torso.add(scarfTail);

  // --- Arms ---
  function makeArm(sideX) {
    const shoulder = new THREE.Group();
    shoulder.position.set(sideX, 0.45, 0);

    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.044, 0.24, 8), blouseMat);
    sleeve.position.y = -0.12;
    sleeve.castShadow = true;
    shoulder.add(sleeve);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.22, 8), skinMat);
    forearm.position.y = -0.33;
    forearm.castShadow = true;
    shoulder.add(forearm);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), skinMat);
    hand.position.y = -0.45;
    shoulder.add(hand);

    return shoulder;
  }

  const armL = makeArm(-0.185);
  const armR = makeArm(0.185);
  torso.add(armL, armR);

  // --- Head & Straw Sunhat (top at y = 1.68m) ---
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.58;
  torso.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.145, 14, 12), skinMat);
  head.position.y = 0.14;
  head.castShadow = true;
  headGroup.add(head);

  // Eyes (facing +Z local forward)
  for (const ex of [-0.052, 0.052]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.017, 6, 6), eyeMat);
    eye.position.set(ex, 0.145, 0.132);
    headGroup.add(eye);
  }

  // Hair bob
  const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.155, 12, 10), hairMat);
  hairBack.position.set(0, 0.145, -0.028);
  hairBack.scale.set(1.02, 1.05, 1.02);
  hairBack.castShadow = true;
  headGroup.add(hairBack);

  // Straw sunhat (brim + dome + red ribbon)
  const hatGroup = new THREE.Group();
  hatGroup.position.set(0, 0.23, -0.01);
  hatGroup.rotation.x = -0.12;

  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.025, 18), hatMat);
  brim.castShadow = true;
  hatGroup.add(brim);

  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.165, 0.12, 14), hatMat);
  crown.position.y = 0.07;
  crown.castShadow = true;
  hatGroup.add(crown);

  const hatBand = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.168, 0.032, 14), ribbonMat);
  hatBand.position.y = 0.025;
  hatGroup.add(hatBand);

  headGroup.add(hatGroup);

  // --- Procedural Animation State ---
  let phase = 0;
  let idleTime = 0;

  function update(dt, { speed = 0, isSprinting = false, grounded = true, verticalVel = 0 } = {}) {
    idleTime += dt;
    const moveFactor = Math.min(1, speed / 3.8);
    const freq = isSprinting ? 12.0 : 8.2;

    if (grounded && speed > 0.15) {
      phase += dt * freq * Math.max(0.55, moveFactor);
      const swing = Math.sin(phase) * (isSprinting ? 0.78 : 0.52) * moveFactor;

      legL.rotation.x = swing;
      legR.rotation.x = -swing;
      armL.rotation.x = -swing * 0.85;
      armR.rotation.x = swing * 0.85;
      armL.rotation.z = 0.08;
      armR.rotation.z = -0.08;

      // Subtle bounce & sprint lean
      bodyPivot.position.y = Math.abs(Math.sin(phase)) * (isSprinting ? 0.07 : 0.04) * moveFactor;
      torso.rotation.x = (isSprinting ? 0.16 : 0.06) * moveFactor;
      torso.rotation.y = Math.sin(phase) * 0.06 * moveFactor;

      // Scarf trails behind when running
      scarfTail.rotation.x = 0.35 + (isSprinting ? 0.55 : 0.25) * moveFactor + Math.sin(idleTime * 9.0) * 0.12;
    } else if (!grounded) {
      // Jump / airborne pose
      const lift = Math.max(-0.5, Math.min(0.6, verticalVel * 0.08));
      legL.rotation.x = THREE.MathUtils.lerp(legL.rotation.x, -0.45 - lift * 0.3, dt * 10);
      legR.rotation.x = THREE.MathUtils.lerp(legR.rotation.x, 0.35, dt * 10);
      armL.rotation.x = THREE.MathUtils.lerp(armL.rotation.x, -0.5, dt * 10);
      armR.rotation.x = THREE.MathUtils.lerp(armR.rotation.x, -0.5, dt * 10);
      armL.rotation.z = THREE.MathUtils.lerp(armL.rotation.z, 0.45, dt * 10);
      armR.rotation.z = THREE.MathUtils.lerp(armR.rotation.z, -0.45, dt * 10);
      torso.rotation.x = THREE.MathUtils.lerp(torso.rotation.x, 0.08, dt * 8);
      scarfTail.rotation.x = THREE.MathUtils.lerp(scarfTail.rotation.x, 0.95, dt * 8);
    } else {
      // Idle gentle breathing
      const breathe = Math.sin(idleTime * 2.2);
      bodyPivot.position.y = THREE.MathUtils.lerp(bodyPivot.position.y, breathe * 0.015, dt * 8);
      legL.rotation.x = THREE.MathUtils.lerp(legL.rotation.x, 0, dt * 10);
      legR.rotation.x = THREE.MathUtils.lerp(legR.rotation.x, 0, dt * 10);
      armL.rotation.x = THREE.MathUtils.lerp(armL.rotation.x, 0, dt * 10);
      armR.rotation.x = THREE.MathUtils.lerp(armR.rotation.x, 0, dt * 10);
      armL.rotation.z = THREE.MathUtils.lerp(armL.rotation.z, 0.06 + breathe * 0.015, dt * 8);
      armR.rotation.z = THREE.MathUtils.lerp(armR.rotation.z, -0.06 - breathe * 0.015, dt * 8);
      torso.rotation.x = THREE.MathUtils.lerp(torso.rotation.x, 0, dt * 8);
      torso.rotation.y = THREE.MathUtils.lerp(torso.rotation.y, 0, dt * 8);
      scarfTail.rotation.x = 0.14 + Math.sin(idleTime * 3.1) * 0.08;
    }
  }

  return {
    root,
    update,
  };
}
