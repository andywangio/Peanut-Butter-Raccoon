import * as THREE from 'three';
import { computeBoundsTree, disposeBoundsTree, acceleratedRaycast } from 'three-mesh-bvh';
import { BUILDINGS, PLAYER_HEIGHT, TIME_PRESETS } from './world/worldConfig.js';
import {
  ghibliUniforms,
  createGhibliSky,
  createGhibliClouds,
  createGhibliWater,
} from './shaders/ghibliMaterials.js';
import { createTerrainMesh, createValleyEnvironment } from './world/terrain.js';
import { loadGhibliBuildings } from './world/buildings.js';
import { createGhibliCharacter } from './player/character.js';
import { createTPSController } from './player/tpsController.js';

// Enable three-mesh-bvh acceleration on all BufferGeometries & Meshes
THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
THREE.BufferGeometry.prototype.disposeBoundsTree = disposeBoundsTree;
THREE.Mesh.prototype.raycast = acceleratedRaycast;

// --- DOM Elements ---
const container = document.getElementById('canvas-container');
const loadingScreen = document.getElementById('loading-screen');
const loadingBar = document.getElementById('loading-bar');
const loadingStatus = document.getElementById('loading-status');
const startOverlay = document.getElementById('start-overlay');
const enterBtn = document.getElementById('enter-btn');
const hud = document.getElementById('hud');
const hudTimeLabel = document.getElementById('hud-time-label');
const hudModeLabel = document.getElementById('hud-mode-label');
const hudCamDist = document.getElementById('hud-cam-dist');
const landmarkBanner = document.getElementById('landmark-banner');
const bannerFilm = document.getElementById('banner-film');
const bannerTitle = document.getElementById('banner-title');
const bannerMeta = document.getElementById('banner-meta');
const landmarkDock = document.getElementById('landmark-dock');
const btnTime = document.getElementById('btn-time');
const btnRuined = document.getElementById('btn-ruined');
const btnCamera = document.getElementById('btn-camera');
const btnHelp = document.getElementById('btn-help');

// --- Renderer & Scene ---
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
renderer.outputColorSpace = THREE.SRGBColorSpace;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xcfe8f7, 0.0026);

const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.12, 900);

// --- Lighting ---
const hemiLight = new THREE.HemisphereLight(0x8ad0ff, 0x5c7c48, 1.05);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff3d4, 2.35);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 10;
sunLight.shadow.camera.far = 260;
const shadowExtent = 78;
sunLight.shadow.camera.left = -shadowExtent;
sunLight.shadow.camera.right = shadowExtent;
sunLight.shadow.camera.top = shadowExtent;
sunLight.shadow.camera.bottom = -shadowExtent;
sunLight.shadow.bias = -0.0005;
sunLight.shadow.normalBias = 0.04;
scene.add(sunLight);
scene.add(sunLight.target);

// --- Sky, Clouds, Water, Terrain, Environment ---
const sky = createGhibliSky();
scene.add(sky);

const clouds = createGhibliClouds();
scene.add(clouds);

const water = createGhibliWater();
scene.add(water);

const terrainMesh = createTerrainMesh();
scene.add(terrainMesh);

const environment = createValleyEnvironment();
scene.add(environment.group);

// --- Player Character ---
const character = createGhibliCharacter();
scene.add(character.root);

// --- Time-of-Day System ---
let timeIdx = 0;
let activeSunDir = new THREE.Vector3(0.55, 0.72, 0.42).normalize();

function applyTimePreset(idx) {
  timeIdx = ((idx % TIME_PRESETS.length) + TIME_PRESETS.length) % TIME_PRESETS.length;
  const p = TIME_PRESETS[timeIdx];

  activeSunDir.set(...p.sunDir).normalize();
  ghibliUniforms.uSunDir.value.copy(activeSunDir);
  ghibliUniforms.uShadowTint.value.setRGB(...p.shadowTint);
  ghibliUniforms.uRimColor.value.setRGB(...p.rimColor);
  ghibliUniforms.uRimStrength.value = p.rimStrength;
  ghibliUniforms.uSkyTop.value.setHex(p.skyTop);
  ghibliUniforms.uSkyHorizon.value.setHex(p.skyHorizon);
  ghibliUniforms.uSkySun.value.setHex(p.skySun);
  ghibliUniforms.uWaterShallow.value.setHex(p.waterShallow);
  ghibliUniforms.uWaterDeep.value.setHex(p.waterDeep);

  sunLight.color.setHex(p.sunColor);
  sunLight.intensity = p.sunIntensity;
  hemiLight.color.setHex(p.hemiSky);
  hemiLight.groundColor.setHex(p.hemiGround);
  hemiLight.intensity = p.hemiIntensity;
  scene.fog.color.setHex(p.fogColor);
  scene.fog.density = p.fogDensity;

  environment.setLanternIntensity(p.lanternIntensity);
  hudTimeLabel.textContent = p.name;
}

applyTimePreset(0);

// --- Main Async Boot ---
async function init() {
  const buildingsApi = await loadGhibliBuildings({
    scene,
    terrainMesh,
    bridgeGroup: environment.bridgeGroup,
    onProgress: (ratio, msg) => {
      loadingBar.style.width = `${Math.round(4 + ratio * 96)}%`;
      loadingStatus.textContent = msg;
    },
  });

  let activeCollider = buildingsApi.getActiveCollider();

  const controller = createTPSController({
    camera,
    domElement: renderer.domElement,
    character,
    getCollider: () => activeCollider,
    onCameraDistChange: (d) => {
      hudCamDist.textContent = d.toFixed(1);
    },
  });

  // Build Landmark Quick-Travel Dock
  const dockButtons = new Map();
  BUILDINGS.forEach((b, i) => {
    const btn = document.createElement('button');
    btn.className = 'dock-item';
    btn.innerHTML = `<span class="dock-num">${i + 1}</span>${b.shortName}`;
    btn.addEventListener('click', () => {
      controller.teleportTo(b.vantage[0], b.vantage[1], b.vantageYaw);
    });
    landmarkDock.appendChild(btn);
    dockButtons.set(b.id, btn);
  });

  // Toggle Intact / Ruined World
  function toggleRuined() {
    const next = !buildingsApi.isRuined();
    activeCollider = buildingsApi.setRuinedMode(next);
    hudModeLabel.textContent = next ? '戰後遺跡' : '完整世界';
    btnRuined.classList.toggle('active', next);
    btnRuined.textContent = next ? '🏛 復原' : '🏛 遺跡';
  }

  // UI Event Bindings
  enterBtn.addEventListener('click', () => {
    startOverlay.classList.add('hidden');
    hud.classList.remove('hidden');
    controller.requestPointerLock();
  });

  btnTime.addEventListener('click', () => applyTimePreset(timeIdx + 1));
  btnRuined.addEventListener('click', toggleRuined);
  btnCamera.addEventListener('click', () => controller.cycleCameraPreset());
  btnHelp.addEventListener('click', () => {
    startOverlay.classList.remove('hidden');
  });

  let hudHidden = false;
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyT') applyTimePreset(timeIdx + 1);
    if (e.code === 'KeyR') toggleRuined();
    if (e.code === 'KeyC') controller.cycleCameraPreset();
    if (e.code === 'KeyH') {
      hudHidden = !hudHidden;
      hud.classList.toggle('hidden', hudHidden);
    }
    if (e.code.startsWith('Digit')) {
      const idx = parseInt(e.code.replace('Digit', ''), 10) - 1;
      if (idx >= 0 && idx < BUILDINGS.length) {
        const b = BUILDINGS[idx];
        controller.teleportTo(b.vantage[0], b.vantage[1], b.vantageYaw);
      }
    }
  });

  // Finish loading transition
  loadingScreen.classList.add('hidden');
  startOverlay.classList.remove('hidden');

  // --- Proximity Landmark Banner ---
  let activeLandmarkId = null;

  function updateLandmarkBanner() {
    let closest = null;
    let closestDist = Infinity;

    for (const entry of buildingsApi.entries) {
      const bx = entry.cfg.position[0];
      const bz = entry.cfg.position[2];
      const d = Math.hypot(controller.position.x - bx, controller.position.z - bz);
      if (d < entry.cfg.plateauRadius + 18 && d < closestDist) {
        closestDist = d;
        closest = entry;
      }
    }

    const nextId = closest ? closest.cfg.id : null;
    if (nextId !== activeLandmarkId) {
      activeLandmarkId = nextId;
      dockButtons.forEach((btn, id) => btn.classList.toggle('current', id === nextId));

      if (closest) {
        const h = closest.worldSize.y;
        const ratio = Math.round(h / PLAYER_HEIGHT);
        bannerFilm.textContent = closest.cfg.film;
        bannerTitle.textContent = closest.cfg.titleZh;
        bannerMeta.textContent = `建築總高 ${h.toFixed(1)}m · 約為人物 ${ratio} 倍高`;
        landmarkBanner.classList.remove('hidden');
      } else {
        landmarkBanner.classList.add('hidden');
      }
    }
  }

  // --- Resize Handling ---
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // --- Animation Loop ---
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);

    ghibliUniforms.uTime.value += dt;
    clouds.rotation.y += dt * 0.0045;

    controller.update(dt);
    buildingsApi.update(dt);
    environment.update(dt);
    updateLandmarkBanner();

    // Keep shadow frustum centered around player for crisp 1:1 shadows
    sunLight.target.position.set(controller.position.x, controller.position.y, controller.position.z);
    sunLight.position.copy(sunLight.target.position).addScaledVector(activeSunDir, 110);

    renderer.render(scene, camera);
  }

  animate();
}

init().catch((err) => {
  console.error('[ghibli-world] Initialization error:', err);
  loadingStatus.textContent = `載入發生錯誤：${err.message}`;
});
