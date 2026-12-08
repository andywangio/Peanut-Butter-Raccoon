// Ghibli Architecture Map & Destructible Building Controller for Oneirium
// Drop into: Oneirium/valley/src/meadow/ghibli-buildings.js
// Assets in: Oneirium/public/props/ghibli/*.glb + ghibli-asset-manifest.json

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const GRAVITY = -22.0;

export async function createGhibliBuildings({
  scene,
  world,
  fx = null,
  manifestUrl = '/props/ghibli/ghibli-asset-manifest.json',
} = {}) {
  const root = new THREE.Group();
  root.name = 'ghibli_architecture_root';
  root.visible = false; // starts hidden until setMapMode('ghibli')
  scene.add(root);

  const debrisGroup = new THREE.Group();
  debrisGroup.name = 'ghibli_debris_group';
  root.add(debrisGroup);

  const loader = new GLTFLoader();
  const manifest = await fetch(manifestUrl).then((r) => r.json());
  const basePath = manifest.basePath || '/props/ghibli/';

  const entries = [];
  const fallingChunks = [];
  let mode = 'default';
  let elapsed = 0;

  const groundAt = (x, z) => (typeof world?.ground === 'function' ? world.ground(x, z) : 0);

  async function loadEntry(cfg) {
    const [intactGltf, ruinedGltf] = await Promise.all([
      loader.loadAsync(basePath + cfg.intactGlb),
      loader.loadAsync(basePath + cfg.ruinedGlb),
    ]);

    const holder = new THREE.Group();
    holder.name = cfg.id;
    const [x, yOff, z] = cfg.position;
    const gy = groundAt(x, z) + (yOff || 0) - 0.35;
    holder.position.set(x, gy, z);
    holder.rotation.y = cfg.rotationY || 0;
    holder.scale.setScalar(cfg.scale || 1);

    const intact = intactGltf.scene;
    const ruined = ruinedGltf.scene;
    ruined.visible = false;

    for (const model of [intact, ruined]) {
      model.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = true;
          o.receiveShadow = true;
        }
      });
    }

    holder.add(intact, ruined);
    root.add(holder);

    const hitRadius = Math.max(cfg.footprint[0], cfg.footprint[1]) * 0.58;
    const entry = {
      cfg,
      holder,
      intact,
      ruined,
      hp: cfg.maxHp,
      maxHp: cfg.maxHp,
      destroyed: false,
      shakeTimer: 0,
      collapseAnim: 0,
      hitRadius,
      detached: new Set(),
      baseY: gy,
    };
    entries.push(entry);
    return entry;
  }

  await Promise.all(manifest.buildings.map((cfg) => loadEntry(cfg).catch((e) => {
    console.warn('[ghibli-buildings] failed loading', cfg.id, e);
  })));

  function spawnDetachedChunk(entry, nodeName, origin, power) {
    if (entry.detached.has(nodeName)) return;
    const target = entry.intact.getObjectByName(nodeName);
    if (!target) return;
    entry.detached.add(nodeName);

    // Clone visual chunk at exact world transform and launch as rigid-body debris
    const worldPos = new THREE.Vector3();
    const worldQuat = new THREE.Quaternion();
    const worldScale = new THREE.Vector3();
    target.getWorldPosition(worldPos);
    target.getWorldQuaternion(worldQuat);
    target.getWorldScale(worldScale);

    const chunk = target.clone(true);
    chunk.position.copy(worldPos);
    chunk.quaternion.copy(worldQuat);
    chunk.scale.copy(worldScale);
    debrisGroup.add(chunk);
    target.visible = false;

    const dir = worldPos.clone().sub(origin);
    if (dir.lengthSq() < 0.01) dir.set(Math.random() - 0.5, 1, Math.random() - 0.5);
    dir.normalize();
    const spd = Math.min(26, 7 + power * 0.45);
    const vel = new THREE.Vector3(
      dir.x * spd + (Math.random() - 0.5) * 4,
      Math.max(4.5, dir.y * spd * 0.8 + 5.0),
      dir.z * spd + (Math.random() - 0.5) * 4,
    );
    const angVel = new THREE.Vector3(
      (Math.random() - 0.5) * 4.2,
      (Math.random() - 0.5) * 4.2,
      (Math.random() - 0.5) * 4.2,
    );
    fallingChunks.push({ mesh: chunk, vel, angVel, age: 0, life: 16.0, settled: false });
  }

  function collapseBuilding(entry, origin, power) {
    if (entry.destroyed) return;
    entry.destroyed = true;
    entry.collapseAnim = 1.0;

    // Launch remaining named destructible sub-nodes outward before revealing ruined mesh
    for (const n of entry.cfg.destructibleNodes) {
      if (!entry.detached.has(n)) {
        spawnDetachedChunk(entry, n, origin, power * 1.15);
      }
    }
    entry.intact.visible = false;
    entry.ruined.visible = true;
    fx?.dust?.(entry.holder.position, entry.hitRadius * 1.1);
  }

  function applyBlast(pos, radius = 18, power = 40) {
    if (mode !== 'ghibli' || !pos) return;
    const p = pos.isVector3 ? pos : new THREE.Vector3(pos.x, pos.y, pos.z);

    for (const entry of entries) {
      const center = entry.holder.position;
      const dx = center.x - p.x;
      const dz = center.z - p.z;
      const dist = Math.hypot(dx, dz);
      const effRange = radius + entry.hitRadius;
      if (dist > effRange) continue;

      const falloff = Math.max(0.15, 1 - dist / effRange);
      const dmg = power * 3.8 * falloff;
      entry.hp = Math.max(0, entry.hp - dmg);
      entry.shakeTimer = Math.max(entry.shakeTimer, 0.55);

      if (!entry.destroyed) {
        // Detach nearest destructible sub-node on heavy partial hit
        const ratio = 1 - entry.hp / entry.maxHp;
        const nodes = entry.cfg.destructibleNodes;
        const targetDetached = Math.floor(ratio * nodes.length);
        if (targetDetached > entry.detached.size) {
          let best = null, bestD = Infinity;
          const tmp = new THREE.Vector3();
          for (const n of nodes) {
            if (entry.detached.has(n)) continue;
            const obj = entry.intact.getObjectByName(n);
            if (!obj) continue;
            obj.getWorldPosition(tmp);
            const d = tmp.distanceTo(p);
            if (d < bestD) { bestD = d; best = n; }
          }
          if (best) spawnDetachedChunk(entry, best, p, power * falloff);
        }

        if (entry.hp <= 0) {
          collapseBuilding(entry, p, power);
        }
      }
    }
  }

  function applyCleave(pos, _dir, radius = 14) {
    applyBlast(pos, radius, 52);
  }

  function applyTornado(pos, radius = 16, dt = 0.016) {
    if (mode !== 'ghibli' || !pos) return;
    applyBlast(pos, radius, 18 * Math.max(0.05, dt * 8));
  }

  function applySingularity(pos, radius = 20) {
    applyBlast(pos, radius, 34);
  }

  function update(dt = 0.016) {
    if (mode !== 'ghibli') return;
    elapsed += dt;

    for (const entry of entries) {
      // Subtle idle sway for Howl's Moving Castle when intact
      if (entry.cfg.id === '02_howl_moving_castle' && !entry.destroyed) {
        entry.holder.position.y = entry.baseY + Math.sin(elapsed * 1.4) * 0.14;
        entry.holder.rotation.z = Math.sin(elapsed * 0.9) * 0.018;
      }

      // Impact shake feedback
      if (entry.shakeTimer > 0) {
        entry.shakeTimer = Math.max(0, entry.shakeTimer - dt);
        const s = entry.shakeTimer * 0.32;
        entry.holder.position.x = entry.cfg.position[0] + (Math.random() - 0.5) * s;
        entry.holder.position.z = entry.cfg.position[2] + (Math.random() - 0.5) * s;
      } else {
        entry.holder.position.x = entry.cfg.position[0];
        entry.holder.position.z = entry.cfg.position[2];
      }

      // Ruined settle-drop animation
      if (entry.collapseAnim > 0) {
        entry.collapseAnim = Math.max(0, entry.collapseAnim - dt * 2.4);
        entry.ruined.scale.y = 1.0 + entry.collapseAnim * 0.16;
      }
    }

    // Step tumbling debris chunks with gravity & ground bounce
    for (let i = fallingChunks.length - 1; i >= 0; i--) {
      const c = fallingChunks[i];
      c.age += dt;
      if (c.age >= c.life) {
        debrisGroup.remove(c.mesh);
        fallingChunks.splice(i, 1);
        continue;
      }
      if (!c.settled) {
        c.vel.y += GRAVITY * dt;
        c.mesh.position.addScaledVector(c.vel, dt);
        c.mesh.rotation.x += c.angVel.x * dt;
        c.mesh.rotation.y += c.angVel.y * dt;
        c.mesh.rotation.z += c.angVel.z * dt;
        const gy = groundAt(c.mesh.position.x, c.mesh.position.z) + 0.6;
        if (c.mesh.position.y < gy) {
          c.mesh.position.y = gy;
          c.vel.y *= -0.28;
          c.vel.x *= 0.65;
          c.vel.z *= 0.65;
          c.angVel.multiplyScalar(0.55);
          if (Math.abs(c.vel.y) < 0.8 && c.vel.lengthSq() < 1.2) c.settled = true;
        }
      }
      if (c.age > c.life - 1.5) {
        const fade = Math.max(0.01, (c.life - c.age) / 1.5);
        c.mesh.scale.multiplyScalar(0.96 + 0.04 * fade);
      }
    }
  }

  function reset() {
    for (const c of fallingChunks.splice(0)) debrisGroup.remove(c.mesh);
    for (const entry of entries) {
      entry.hp = entry.maxHp;
      entry.destroyed = false;
      entry.shakeTimer = 0;
      entry.collapseAnim = 0;
      entry.detached.clear();
      entry.intact.visible = true;
      entry.ruined.visible = false;
      entry.ruined.scale.set(1, 1, 1);
      entry.intact.traverse((o) => { o.visible = true; });
    }
  }

  function setMapMode(nextMode) {
    mode = nextMode === 'ghibli' ? 'ghibli' : 'default';
    root.visible = (mode === 'ghibli');
    return mode;
  }

  return {
    root,
    entries,
    setMapMode,
    getMapMode: () => mode,
    applyBlast,
    applyCleave,
    applyTornado,
    applySingularity,
    update,
    reset,
  };
}
