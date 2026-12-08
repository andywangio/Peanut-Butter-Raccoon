import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { StaticGeometryGenerator } from 'three-mesh-bvh';
import { BUILDINGS } from './worldConfig.js';
import { applyGhibliPainterlyShader } from '../shaders/ghibliMaterials.js';

export async function loadGhibliBuildings({
  scene,
  terrainMesh,
  bridgeGroup,
  onProgress = () => {},
}) {
  const root = new THREE.Group();
  root.name = 'ghibli_buildings_root';
  scene.add(root);

  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
  loader.setDRACOLoader(dracoLoader);

  const totalModels = BUILDINGS.length * 2;
  let loadedCount = 0;

  const entries = [];

  async function loadSingleBuilding(cfg) {
    const [intactGltf, ruinedGltf] = await Promise.all([
      loader.loadAsync(cfg.intactGlb).then((g) => {
        loadedCount++;
        onProgress(loadedCount / totalModels, `載入 ${cfg.titleZh} (完整版)`);
        return g;
      }),
      loader.loadAsync(cfg.ruinedGlb).then((g) => {
        loadedCount++;
        onProgress(loadedCount / totalModels, `載入 ${cfg.titleZh} (遺跡版)`);
        return g;
      }),
    ]);

    const holder = new THREE.Group();
    holder.name = cfg.id;

    const intact = intactGltf.scene;
    const ruined = ruinedGltf.scene;
    ruined.visible = false;

    // Inspect raw local bounding box to verify 1:1 scale & ground alignment
    intact.updateMatrixWorld(true);
    const rawBox = new THREE.Box3().setFromObject(intact);
    const rawSize = new THREE.Vector3();
    rawBox.getSize(rawSize);

    // Auto-normalize if a future replacement model was exported in cm/mm
    let unitFix = 1.0;
    if (rawSize.y > 120) unitFix = 0.01;
    else if (rawSize.y < 1.2) unitFix = 10.0;

    const finalScale = cfg.scale * unitFix;
    const groundY = cfg.plateauY + (cfg.yOffset || 0) - rawBox.min.y * finalScale;

    holder.position.set(cfg.position[0], groundY, cfg.position[2]);
    holder.rotation.y = cfg.rotationY || 0;
    holder.scale.setScalar(finalScale);

    // Apply Ghibli painterly shader + DoubleSide to prevent interior wall culling
    for (const model of [intact, ruined]) {
      model.traverse((obj) => {
        if (obj.isMesh) {
          obj.castShadow = true;
          obj.receiveShadow = true;
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of mats) {
            if (m) {
              applyGhibliPainterlyShader(m, { doubleSide: true, rimScale: 0.9 });
            }
          }
        }
      });
    }

    holder.add(intact, ruined);
    root.add(holder);
    holder.updateMatrixWorld(true);

    const worldBox = new THREE.Box3().setFromObject(intact);
    const worldSize = new THREE.Vector3();
    worldBox.getSize(worldSize);

    entries.push({
      cfg,
      holder,
      intact,
      ruined,
      baseY: groundY,
      worldBox,
      worldSize,
    });
  }

  await Promise.all(BUILDINGS.map((cfg) => loadSingleBuilding(cfg)));
  dracoLoader.dispose();

  onProgress(0.96, '正在建置精準室內外 BVH 碰撞網格...');

  function buildCollider(useRuined) {
    const colliderTargets = [terrainMesh, bridgeGroup];
    for (const e of entries) {
      e.intact.visible = !useRuined;
      e.ruined.visible = useRuined;
      e.holder.updateMatrixWorld(true);
      colliderTargets.push(useRuined ? e.ruined : e.intact);
    }

    const generator = new StaticGeometryGenerator(colliderTargets);
    generator.attributes = ['position'];
    const mergedGeometry = generator.generate();
    mergedGeometry.computeBoundsTree();

    const colliderMesh = new THREE.Mesh(
      mergedGeometry,
      new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })
    );
    colliderMesh.name = useRuined ? 'bvh_collider_ruined' : 'bvh_collider_intact';
    return colliderMesh;
  }

  const intactCollider = buildCollider(false);
  const ruinedCollider = buildCollider(true);

  // Restore intact visibility
  let isRuined = false;
  for (const e of entries) {
    e.intact.visible = true;
    e.ruined.visible = false;
  }

  function setRuinedMode(nextRuined) {
    isRuined = !!nextRuined;
    for (const e of entries) {
      e.intact.visible = !isRuined;
      e.ruined.visible = isRuined;
    }
    return isRuined ? ruinedCollider : intactCollider;
  }

  let elapsed = 0;
  function update(dt) {
    elapsed += dt;
    // Gentle living mechanical breath for Howl's Moving Castle when intact
    for (const e of entries) {
      if (e.cfg.id === '02_howl_moving_castle' && !isRuined) {
        e.holder.position.y = e.baseY + Math.sin(elapsed * 1.25) * 0.16;
        e.holder.rotation.z = Math.sin(elapsed * 0.8) * 0.012;
      } else {
        e.holder.position.y = e.baseY;
        e.holder.rotation.z = 0;
      }
    }
  }

  return {
    root,
    entries,
    getActiveCollider: () => (isRuined ? ruinedCollider : intactCollider),
    setRuinedMode,
    isRuined: () => isRuined,
    update,
  };
}
