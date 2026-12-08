import * as THREE from 'three';
import { PLAYER_HEIGHT, PLAYER_RADIUS, VALLEY_RADIUS, WATER_LEVEL } from '../world/worldConfig.js';
import { getTerrainHeight } from '../world/terrain.js';

const GRAVITY = -24.0;
const WALK_SPEED = 4.8;
const SPRINT_SPEED = 9.8;
const JUMP_SPEED = 9.4;
const PHYSICS_SUBSTEPS = 4;

export function createTPSController({
  camera,
  domElement,
  character,
  getCollider,
  onCameraDistChange = () => {},
}) {
  const position = new THREE.Vector3(0, getTerrainHeight(0, 6) + 0.2, 6);
  const velocity = new THREE.Vector3();

  let yaw = 0; // 0 looks toward -Z (North, facing Aburaya & Palace)
  let pitch = 0.16;
  let facingYaw = Math.PI; // Character faces -Z initially

  let targetCamDist = 5.2;
  let currentCamDist = 5.2;
  const camPresets = [2.6, 5.2, 9.5, 14.0];
  let camPresetIdx = 1;

  let grounded = false;
  let isPointerLocked = false;
  let isDragging = false;
  let lastMouseX = 0;
  let lastMouseY = 0;

  const keys = {
    forward: false,
    backward: false,
    left: false,
    right: false,
    sprint: false,
    jump: false,
  };

  // Reusable math objects (zero per-frame GC pressure)
  const tempBox = new THREE.Box3();
  const tempSegment = new THREE.Line3();
  const tempVector = new THREE.Vector3();
  const tempVector2 = new THREE.Vector3();
  const triPoint = new THREE.Vector3();
  const capsulePoint = new THREE.Vector3();
  const camPivot = new THREE.Vector3();
  const camDir = new THREE.Vector3();
  const raycaster = new THREE.Raycaster();
  raycaster.firstHitOnly = true;

  // --- Input Listeners ---
  function onKeyDown(e) {
    if (e.code === 'KeyW' || e.code === 'ArrowUp') keys.forward = true;
    if (e.code === 'KeyS' || e.code === 'ArrowDown') keys.backward = true;
    if (e.code === 'KeyA' || e.code === 'ArrowLeft') keys.left = true;
    if (e.code === 'KeyD' || e.code === 'ArrowRight') keys.right = true;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys.sprint = true;
    if (e.code === 'Space') {
      if (grounded) {
        velocity.y = JUMP_SPEED;
        grounded = false;
      }
      keys.jump = true;
    }
    if (e.code === 'BracketLeft') setCameraDistance(targetCamDist - 1.2);
    if (e.code === 'BracketRight') setCameraDistance(targetCamDist + 1.2);
  }

  function onKeyUp(e) {
    if (e.code === 'KeyW' || e.code === 'ArrowUp') keys.forward = false;
    if (e.code === 'KeyS' || e.code === 'ArrowDown') keys.backward = false;
    if (e.code === 'KeyA' || e.code === 'ArrowLeft') keys.left = false;
    if (e.code === 'KeyD' || e.code === 'ArrowRight') keys.right = false;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys.sprint = false;
    if (e.code === 'Space') keys.jump = false;
  }

  function onMouseMove(e) {
    if (isPointerLocked) {
      yaw -= e.movementX * 0.0024;
      pitch = Math.max(-0.55, Math.min(1.18, pitch + e.movementY * 0.0022));
    } else if (isDragging) {
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      yaw -= dx * 0.0045;
      pitch = Math.max(-0.55, Math.min(1.18, pitch + dy * 0.004));
    }
  }

  function onMouseDown(e) {
    if (e.target !== domElement) return;
    isDragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  }

  function onMouseUp() {
    isDragging = false;
  }

  function onWheel(e) {
    setCameraDistance(targetCamDist + Math.sign(e.deltaY) * 0.9);
  }

  function onPointerLockChange() {
    isPointerLocked = document.pointerLockElement === domElement;
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('mousemove', onMouseMove);
  domElement.addEventListener('mousedown', onMouseDown);
  window.addEventListener('mouseup', onMouseUp);
  window.addEventListener('wheel', onWheel, { passive: true });
  document.addEventListener('pointerlockchange', onPointerLockChange);

  function setCameraDistance(dist) {
    targetCamDist = Math.max(1.8, Math.min(15.0, dist));
    onCameraDistChange(targetCamDist);
  }

  function cycleCameraPreset() {
    camPresetIdx = (camPresetIdx + 1) % camPresets.length;
    setCameraDistance(camPresets[camPresetIdx]);
  }

  function requestPointerLock() {
    if (domElement.requestPointerLock) {
      domElement.requestPointerLock();
    }
  }

  function teleportTo(x, z, lookYaw = 0) {
    const ty = Math.max(getTerrainHeight(x, z), WATER_LEVEL - 0.35);
    position.set(x, ty + 0.35, z);
    velocity.set(0, 0, 0);
    yaw = lookYaw;
    facingYaw = lookYaw + Math.PI;
    pitch = 0.14;
    grounded = false;
  }

  function resolveCapsuleCollisions(collider) {
    if (!collider || !collider.geometry || !collider.geometry.boundsTree) {
      const ty = Math.max(getTerrainHeight(position.x, position.z), WATER_LEVEL - 0.45);
      if (position.y <= ty) {
        position.y = ty;
        velocity.y = 0;
        grounded = true;
      }
      return;
    }

    const r = PLAYER_RADIUS;
    // Capsule segment: bottom sphere center at footY + r, top sphere center at footY + height - r
    tempSegment.start.set(position.x, position.y + r, position.z);
    tempSegment.end.set(position.x, position.y + PLAYER_HEIGHT - r, position.z);

    tempBox.makeEmpty();
    tempBox.expandByPoint(tempSegment.start);
    tempBox.expandByPoint(tempSegment.end);
    tempBox.min.addScalar(-r);
    tempBox.max.addScalar(r);

    let hitGround = false;

    collider.geometry.boundsTree.shapecast({
      intersectsBounds: (box) => box.intersectsBox(tempBox),
      intersectsTriangle: (tri) => {
        const dist = tri.closestPointToSegment(tempSegment, triPoint, capsulePoint);
        if (dist < r) {
          const depth = r - dist;
          const dir = capsulePoint.sub(triPoint);
          if (dir.lengthSq() < 1e-10) {
            dir.set(0, 1, 0);
          } else {
            dir.normalize();
          }
          tempSegment.start.addScaledVector(dir, depth);
          tempSegment.end.addScaledVector(dir, depth);

          if (dir.y > 0.45) {
            hitGround = true;
          }
        }
      },
    });

    const newFootY = tempSegment.start.y - r;
    const dy = newFootY - position.y;
    position.set(tempSegment.start.x, newFootY, tempSegment.start.z);

    if (hitGround && velocity.y <= 0.1) {
      grounded = true;
      velocity.y = 0;
    } else if (dy < -0.01 && velocity.y > 0) {
      // Bumped ceiling
      velocity.y = 0;
    }

    // Safety floor so player never drops into void even on steep edges or water
    const minFloor = Math.max(getTerrainHeight(position.x, position.z) - 0.15, WATER_LEVEL - 0.48);
    if (position.y < minFloor) {
      position.y = minFloor;
      velocity.y = 0;
      grounded = true;
    }
  }

  function update(rawDt) {
    const dt = Math.min(rawDt, 0.05);
    const collider = getCollider();

    // Camera-relative movement direction on XZ plane
    const moveZ = (keys.forward ? 1 : 0) - (keys.backward ? 1 : 0);
    const moveX = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    const isMoving = moveX !== 0 || moveZ !== 0;
    const isSprinting = keys.sprint && isMoving;
    const maxSpeed = isSprinting ? SPRINT_SPEED : WALK_SPEED;

    const fwdX = -Math.sin(yaw);
    const fwdZ = -Math.cos(yaw);
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);

    let wishX = fwdX * moveZ + rightX * moveX;
    let wishZ = fwdZ * moveZ + rightZ * moveX;
    const wishLen = Math.hypot(wishX, wishZ);
    if (wishLen > 0.001) {
      wishX /= wishLen;
      wishZ /= wishLen;
    }

    // Smooth horizontal acceleration
    const accel = grounded ? 14.0 : 5.0;
    velocity.x = THREE.MathUtils.lerp(velocity.x, wishX * maxSpeed, Math.min(1, dt * accel));
    velocity.z = THREE.MathUtils.lerp(velocity.z, wishZ * maxSpeed, Math.min(1, dt * accel));

    // Sub-stepped physics & BVH capsule collision
    const subDt = dt / PHYSICS_SUBSTEPS;
    grounded = false;
    for (let s = 0; s < PHYSICS_SUBSTEPS; s++) {
      velocity.y += GRAVITY * subDt;
      position.addScaledVector(velocity, subDt);

      // Soft valley perimeter containment
      const r = Math.hypot(position.x, position.z);
      const maxR = VALLEY_RADIUS - 8;
      if (r > maxR) {
        const scale = maxR / r;
        position.x *= scale;
        position.z *= scale;
      }

      resolveCapsuleCollisions(collider);
    }

    // Update character transform & smooth facing rotation
    const horizSpeed = Math.hypot(velocity.x, velocity.z);
    if (isMoving && horizSpeed > 0.2) {
      const targetFacing = Math.atan2(wishX, wishZ);
      let diff = targetFacing - facingYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      facingYaw += diff * Math.min(1, dt * 11.0);
    }

    character.root.position.copy(position);
    character.root.rotation.y = facingYaw;
    character.update(dt, {
      speed: horizSpeed,
      isSprinting,
      grounded,
      verticalVel: velocity.y,
    });

    // --- TPS Spring-Arm Camera with BVH Anti-Clipping ---
    camPivot.set(position.x, position.y + 1.48, position.z);

    // Spherical offset behind player
    const cosP = Math.cos(pitch);
    camDir.set(
      Math.sin(yaw) * cosP,
      Math.sin(pitch),
      Math.cos(yaw) * cosP
    ).normalize();

    let desiredDist = targetCamDist;
    if (collider && collider.geometry && collider.geometry.boundsTree) {
      raycaster.set(camPivot, camDir);
      raycaster.near = 0.1;
      raycaster.far = targetCamDist + 0.35;
      const hits = raycaster.intersectObject(collider, false);
      if (hits.length > 0) {
        desiredDist = Math.max(0.8, hits[0].distance - 0.34);
      }
    }

    // Pull in quickly to avoid clipping, ease out smoothly when space opens
    const lerpRate = desiredDist < currentCamDist ? 18.0 : 6.5;
    currentCamDist = THREE.MathUtils.lerp(currentCamDist, desiredDist, Math.min(1, dt * lerpRate));

    tempVector.copy(camPivot).addScaledVector(camDir, currentCamDist);
    // Keep camera slightly above water surface
    if (tempVector.y < WATER_LEVEL + 0.35) {
      tempVector.y = WATER_LEVEL + 0.35;
    }
    camera.position.copy(tempVector);

    tempVector2.copy(camPivot);
    tempVector2.y += 0.15;
    camera.lookAt(tempVector2);
  }

  return {
    position,
    update,
    teleportTo,
    requestPointerLock,
    cycleCameraPreset,
    setCameraDistance,
    isPointerLocked: () => isPointerLocked,
  };
}
