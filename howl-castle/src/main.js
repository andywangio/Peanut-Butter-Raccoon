import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { buildHowlMovingCastle } from './howlCastleBuilder.js';

const viewport = document.getElementById('viewport');
const statsPill = document.getElementById('stats-pill');
const btnLight = document.getElementById('btn-light');
const btnAnim = document.getElementById('btn-anim');
const btnHuman = document.getElementById('btn-human');
const btnWire = document.getElementById('btn-wire');
const btnExport = document.getElementById('btn-export');
const camBtns = document.querySelectorAll('.cam-btn');

// --- Renderer ---
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.outputColorSpace = THREE.SRGBColorSpace;
viewport.appendChild(renderer.domElement);

// --- Scene & Studio Backdrop ---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xdadbd9);

const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 400);
camera.position.set(22, 13.5, 25);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.target.set(0, 10.5, 0);
controls.minDistance = 3.5;
controls.maxDistance = 85;
controls.maxPolarAngle = Math.PI * 0.52;

// Soft studio floor catching contact shadow
const floorGeo = new THREE.CircleGeometry(65, 64);
floorGeo.rotateX(-Math.PI / 2);
const floorMat = new THREE.ShadowMaterial({ opacity: 0.24 });
const shadowFloor = new THREE.Mesh(floorGeo, floorMat);
shadowFloor.position.y = -0.72;
shadowFloor.receiveShadow = true;
scene.add(shadowFloor);

// --- 3-Point Studio Lighting ---
const hemi = new THREE.HemisphereLight(0xf6f8fa, 0x9b9288, 1.05);
scene.add(hemi);

const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.35);
keyLight.position.set(22, 34, 24);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.near = 5;
keyLight.shadow.camera.far = 110;
keyLight.shadow.camera.left = -22;
keyLight.shadow.camera.right = 22;
keyLight.shadow.camera.top = 28;
keyLight.shadow.camera.bottom = -12;
keyLight.shadow.bias = -0.0005;
keyLight.shadow.normalBias = 0.03;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0xbcd8ff, 0.9);
rimLight.position.set(-26, 18, -22);
scene.add(rimLight);

const bounceLight = new THREE.DirectionalLight(0xf5d6b0, 0.55);
bounceLight.position.set(-14, 4, 18);
scene.add(bounceLight);

// --- Build High-Detail Howl's Moving Castle ---
const castle = buildHowlMovingCastle();
scene.add(castle.root);

// Count triangles & meshes for stats display
let meshCount = 0;
let triCount = 0;
castle.root.traverse((o) => {
  if (o.isMesh) {
    meshCount++;
    const geo = o.geometry;
    const count = geo.index ? geo.index.count / 3 : geo.attributes.position.count / 3;
    triCount += count * (o.isInstancedMesh ? o.count : 1);
  }
});
statsPill.textContent = `高 22.8m · ${meshCount} 零件 · ${Math.round(triCount).toLocaleString()} 三角面`;

// --- Camera Viewpoint Presets (1:1 Reference Match) ---
const VIEWS = {
  hero: { pos: [21, 13.5, 25], target: [0.3, 10.6, 0.0] },
  front: { pos: [0, 11.2, 33], target: [0, 10.8, 0] },
  side: { pos: [33, 11.2, 0], target: [0, 10.8, 0] },
  back: { pos: [0, 11.2, -33], target: [0, 10.8, 0] },
  'detail-face': { pos: [5.5, 8.2, 14.5], target: [0, 7.2, 4.5] },
  'detail-houses': { pos: [14.5, 13.8, 3.2], target: [2.2, 12.6, -0.5] },
  'scale-up': { pos: [3.2, 1.7, 13.5], target: [0, 10.2, 1.0] },
};

let camLerp = null;
function goToView(key) {
  const v = VIEWS[key];
  if (!v) return;
  camLerp = {
    fromPos: camera.position.clone(),
    toPos: new THREE.Vector3(...v.pos),
    fromTarget: controls.target.clone(),
    toTarget: new THREE.Vector3(...v.target),
    t: 0,
  };
  if (key === 'scale-up') {
    castle.scaleHuman.visible = true;
    btnHuman.classList.add('active');
  }
  camBtns.forEach((b) => b.classList.toggle('active', b.dataset.view === key));
}

camBtns.forEach((b) => b.addEventListener('click', () => goToView(b.dataset.view)));

// --- Lighting Presets ---
const LIGHTS = [
  { name: '攝影棚', bg: 0xdadbd9, key: 0xfff5e4, keyI: 2.35, hemiS: 0xf6f8fa, hemiG: 0x9b9288, rim: 0xbcd8ff },
  { name: '吉普力晴空', bg: 0x9ecae8, key: 0xfff3cf, keyI: 2.6, hemiS: 0x98d6ff, hemiG: 0x6d8752, rim: 0xfff1c8 },
  { name: '夕陽暖光', bg: 0xe3b18a, key: 0xffa65c, keyI: 2.7, hemiS: 0xffbe94, hemiG: 0x5c464a, rim: 0xffc88a },
];
let lightIdx = 0;

btnLight.addEventListener('click', () => {
  lightIdx = (lightIdx + 1) % LIGHTS.length;
  const L = LIGHTS[lightIdx];
  scene.background.setHex(L.bg);
  keyLight.color.setHex(L.key);
  keyLight.intensity = L.keyI;
  hemi.color.setHex(L.hemiS);
  hemi.groundColor.setHex(L.hemiG);
  rimLight.color.setHex(L.rim);
  btnLight.textContent = `☀ 光影：${L.name}`;
});

// --- Toggles ---
let animateOn = true;
btnAnim.addEventListener('click', () => {
  animateOn = !animateOn;
  btnAnim.classList.toggle('active', animateOn);
  btnAnim.textContent = animateOn ? '⚙ 動態：開啟' : '⚙ 動態：暫停';
});

btnHuman.addEventListener('click', () => {
  castle.scaleHuman.visible = !castle.scaleHuman.visible;
  btnHuman.classList.toggle('active', castle.scaleHuman.visible);
});

let wireOn = false;
btnWire.addEventListener('click', () => {
  wireOn = !wireOn;
  btnWire.classList.toggle('active', wireOn);
  castle.root.traverse((o) => {
    if (o.isMesh && o.material) {
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      ms.forEach((m) => { m.wireframe = wireOn; });
    }
  });
});

// --- Export High-Detail .GLB ---
btnExport.addEventListener('click', () => {
  btnExport.textContent = '⏳ 匯出中...';
  const prevHuman = castle.scaleHuman.visible;
  const prevSteam = castle.steamGroup.visible;
  castle.scaleHuman.visible = false;
  castle.steamGroup.visible = false;

  const exporter = new GLTFExporter();
  exporter.parse(
    castle.root,
    (glb) => {
      castle.scaleHuman.visible = prevHuman;
      castle.steamGroup.visible = prevSteam;
      const blob = new Blob([glb], { type: 'model/gltf-binary' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'howl_moving_castle_high_detail.glb';
      a.click();
      URL.revokeObjectURL(url);
      btnExport.textContent = '⬇ 匯出 .GLB';
    },
    (err) => {
      console.error(err);
      castle.scaleHuman.visible = prevHuman;
      castle.steamGroup.visible = prevSteam;
      btnExport.textContent = '⬇ 匯出 .GLB';
    },
    { binary: true }
  );
});

// --- Resize & Animation Loop ---
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
function tick() {
  requestAnimationFrame(tick);
  const dt = Math.min(clock.getDelta(), 0.05);

  if (camLerp) {
    camLerp.t = Math.min(1, camLerp.t + dt * 2.2);
    const e = 1 - Math.pow(1 - camLerp.t, 3);
    camera.position.lerpVectors(camLerp.fromPos, camLerp.toPos, e);
    controls.target.lerpVectors(camLerp.fromTarget, camLerp.toTarget, e);
    if (camLerp.t >= 1) camLerp = null;
  }

  controls.update();
  castle.update(dt, animateOn);
  renderer.render(scene, camera);
}
tick();
