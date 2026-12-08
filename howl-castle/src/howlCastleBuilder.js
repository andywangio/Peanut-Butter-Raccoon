import * as THREE from 'three';
import { createCastleMaterials } from './textures.js';

/**
 * Helper to create a real 3D toothed gear wheel with spokes and recessed hub.
 */
function createGearMesh(outerR, innerR, teethCount, thickness, mat, darkMat) {
  const group = new THREE.Group();
  const shape = new THREE.Shape();
  const toothDepth = outerR * 0.14;
  const baseR = outerR - toothDepth;
  const step = (Math.PI * 2) / teethCount;

  for (let i = 0; i < teethCount; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.66;
    const a4 = a0 + step * 0.78;
    const pts = [
      [Math.cos(a0) * baseR, Math.sin(a0) * baseR],
      [Math.cos(a1) * baseR, Math.sin(a1) * baseR],
      [Math.cos(a2) * outerR, Math.sin(a2) * outerR],
      [Math.cos(a3) * outerR, Math.sin(a3) * outerR],
      [Math.cos(a4) * baseR, Math.sin(a4) * baseR],
    ];
    if (i === 0) shape.moveTo(pts[0][0], pts[0][1]);
    for (const [px, py] of pts) shape.lineTo(px, py);
  }
  shape.closePath();

  // Inner cutout hole for spoked look
  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: thickness * 0.12,
    bevelSize: thickness * 0.1,
    bevelSegments: 2,
  });
  geo.center();
  const rim = new THREE.Mesh(geo, mat);
  rim.castShadow = true;
  rim.receiveShadow = true;
  group.add(rim);

  // 6 radial spokes
  const spokeCount = teethCount > 18 ? 6 : 5;
  for (let i = 0; i < spokeCount; i++) {
    const a = (i / spokeCount) * Math.PI * 2;
    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(innerR * 1.95, outerR * 0.13, thickness * 0.72),
      darkMat
    );
    spoke.rotation.z = a;
    spoke.castShadow = true;
    group.add(spoke);
  }

  // Center hub & axle bolt
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(outerR * 0.25, outerR * 0.27, thickness * 1.4, 16), mat);
  hub.rotation.x = Math.PI / 2;
  hub.castShadow = true;
  group.add(hub);

  const bolt = new THREE.Mesh(new THREE.CylinderGeometry(outerR * 0.11, outerR * 0.11, thickness * 1.8, 6), darkMat);
  bolt.rotation.x = Math.PI / 2;
  group.add(bolt);

  return group;
}

/**
 * Creates a recessed multi-pane storybook window with protruding wooden frame, sill, and optional shutters.
 */
function createWindow({ w = 0.75, h = 0.95, shutters = false, arched = false, mats }) {
  const g = new THREE.Group();
  const frameT = 0.08;
  const depth = 0.14;

  // Recessed dark glass backing
  const glass = new THREE.Mesh(
    arched ? new THREE.CylinderGeometry(w * 0.46, w * 0.46, depth * 0.4, 12) : new THREE.BoxGeometry(w - 0.06, h - 0.06, 0.04),
    mats.windowGlassMat
  );
  if (arched) {
    glass.rotation.x = Math.PI / 2;
    glass.position.y = h * 0.15;
    const lowerGlass = new THREE.Mesh(new THREE.BoxGeometry(w * 0.92, h * 0.65, 0.04), mats.windowGlassMat);
    lowerGlass.position.set(0, -h * 0.15, -0.02);
    g.add(lowerGlass);
  }
  glass.position.z = -0.02;
  g.add(glass);

  // Outer timber frame (4 bars protruding forward for real recessed relief)
  const top = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, frameT, depth), mats.timberMat);
  top.position.set(0, h / 2, depth * 0.2);
  const bot = new THREE.Mesh(new THREE.BoxGeometry(w + 0.18, frameT * 1.25, depth * 1.45), mats.timberMat);
  bot.position.set(0, -h / 2, depth * 0.35);
  const left = new THREE.Mesh(new THREE.BoxGeometry(frameT, h, depth), mats.timberMat);
  left.position.set(-w / 2, 0, depth * 0.2);
  const right = new THREE.Mesh(new THREE.BoxGeometry(frameT, h, depth), mats.timberMat);
  right.position.set(w / 2, 0, depth * 0.2);
  g.add(top, bot, left, right);

  // Inner cross mullions
  const vMul = new THREE.Mesh(new THREE.BoxGeometry(0.045, h - 0.04, 0.06), mats.timberMat);
  vMul.position.z = 0.02;
  const hMul = new THREE.Mesh(new THREE.BoxGeometry(w - 0.04, 0.045, 0.06), mats.timberMat);
  hMul.position.z = 0.02;
  g.add(vMul, hMul);

  if (shutters) {
    for (const side of [-1, 1]) {
      const sh = new THREE.Mesh(new THREE.BoxGeometry(w * 0.44, h * 0.94, 0.055), mats.woodPlankMat);
      sh.position.set(side * (w * 0.75), 0, 0.06);
      sh.rotation.y = -side * 0.22;
      sh.castShadow = true;
      g.add(sh);
    }
  }
  return g;
}

/**
 * Creates a detailed half-timbered wall panel with protruding dark oak beams & diagonal braces.
 */
function addTimberFraming(parent, w, h, d, mats, { front = true, back = true, left = true, right = true } = {}) {
  const b = 0.13;
  const pro = 0.055; // physical protrusion out of plaster wall

  const addFace = (faceW, rotY, posX, posZ) => {
    const fg = new THREE.Group();
    fg.position.set(posX, 0, posZ);
    fg.rotation.y = rotY;

    // Top, mid, bottom horizontal beams
    for (const py of [-h / 2 + b / 2, 0, h / 2 - b / 2]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(faceW + b, b, pro * 2), mats.timberMat);
      beam.position.set(0, py, pro * 0.3);
      beam.castShadow = true;
      fg.add(beam);
    }
    // Vertical posts
    const cols = Math.max(2, Math.round(faceW / 1.35));
    for (let i = 0; i <= cols; i++) {
      const px = -faceW / 2 + (i / cols) * faceW;
      const post = new THREE.Mesh(new THREE.BoxGeometry(b, h, pro * 2), mats.timberMat);
      post.position.set(px, 0, pro * 0.3);
      post.castShadow = true;
      fg.add(post);
    }
    // Corner diagonal braces
    const diagLen = Math.hypot(faceW / cols, h * 0.45) * 0.72;
    for (const s of [-1, 1]) {
      const brace = new THREE.Mesh(new THREE.BoxGeometry(b * 0.78, diagLen, pro * 1.6), mats.timberMat);
      brace.position.set(s * (faceW / 2 - faceW / (cols * 2)), -h * 0.24, pro * 0.25);
      brace.rotation.z = s * 0.58;
      fg.add(brace);
    }
    parent.add(fg);
  };

  if (front) addFace(w, 0, 0, d / 2);
  if (back) addFace(w, Math.PI, 0, -d / 2);
  if (right) addFace(d, Math.PI / 2, w / 2, 0);
  if (left) addFace(d, -Math.PI / 2, -w / 2, 0);
}

/**
 * Creates a pitched gabled roof with overhanging eaves, timber bargeboards, ridge cap, and optional dormer.
 */
function createGabledRoof({ w, d, ridgeH, roofMat, mats, dormerSide = null }) {
  const g = new THREE.Group();
  const overhangX = 0.32;
  const overhangZ = 0.36;
  const halfW = w / 2 + overhangX;
  const slopeLen = Math.hypot(halfW, ridgeH);
  const slopeAngle = Math.atan2(ridgeH, halfW);

  // Two thick roof slopes
  for (const side of [-1, 1]) {
    const slope = new THREE.Mesh(
      new THREE.BoxGeometry(slopeLen, 0.18, d + overhangZ * 2),
      roofMat
    );
    slope.position.set(side * (halfW / 2), ridgeH / 2, 0);
    slope.rotation.z = -side * slopeAngle;
    slope.castShadow = true;
    slope.receiveShadow = true;
    g.add(slope);

    // Protruding wooden eaves rafters along bottom edge
    const rafterCount = Math.max(3, Math.floor(d / 0.65));
    for (let i = 0; i <= rafterCount; i++) {
      const rz = -d / 2 + (i / rafterCount) * d;
      const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, 0.09), mats.timberMat);
      rafter.position.set(side * (halfW - 0.1), 0.02, rz);
      g.add(rafter);
    }
  }

  // Ridge beam cap
  const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, d + overhangZ * 2.1, 6), roofMat);
  ridge.rotation.x = Math.PI / 2;
  ridge.position.y = ridgeH + 0.05;
  ridge.castShadow = true;
  g.add(ridge);

  // Front & back plaster gable triangles with protruding timber bargeboards
  const triShape = new THREE.Shape();
  triShape.moveTo(-w / 2, 0);
  triShape.lineTo(w / 2, 0);
  triShape.lineTo(0, ridgeH);
  triShape.closePath();
  const triGeo = new THREE.ExtrudeGeometry(triShape, { depth: d, bevelEnabled: false });
  triGeo.translate(0, 0, -d / 2);
  const gableFill = new THREE.Mesh(triGeo, mats.plasterMat);
  gableFill.castShadow = true;
  gableFill.receiveShadow = true;
  g.add(gableFill);

  // Gable timber king-post & bargeboards
  for (const sz of [-d / 2 - 0.02, d / 2 + 0.02]) {
    const king = new THREE.Mesh(new THREE.BoxGeometry(0.13, ridgeH, 0.1), mats.timberMat);
    king.position.set(0, ridgeH / 2, sz);
    g.add(king);
    for (const s of [-1, 1]) {
      const barge = new THREE.Mesh(new THREE.BoxGeometry(slopeLen * 0.96, 0.14, 0.12), mats.timberMat);
      barge.position.set(s * (w / 4), ridgeH / 2, sz + Math.sign(sz) * 0.18);
      barge.rotation.z = -s * slopeAngle;
      g.add(barge);
    }
  }

  // Optional cute gabled dormer window
  if (dormerSide !== null) {
    const dg = new THREE.Group();
    const dw = 1.1;
    const dh = 1.05;
    const dd = 1.2;
    dg.position.set(dormerSide * (w * 0.28), ridgeH * 0.42, 0);
    dg.rotation.y = dormerSide > 0 ? Math.PI / 2 : -Math.PI / 2;

    const dBox = new THREE.Mesh(new THREE.BoxGeometry(dw, dh, dd), mats.plasterMat);
    dBox.castShadow = true;
    dg.add(dBox);

    const dRoof = createGabledRoof({ w: dw, d: dd + 0.1, ridgeH: 0.65, roofMat, mats, dormerSide: null });
    dRoof.position.y = dh / 2;
    dg.add(dRoof);

    const win = createWindow({ w: 0.62, h: 0.68, mats });
    win.position.set(0, -0.02, dd / 2 + 0.01);
    dg.add(win);

    g.add(dg);
  }

  return g;
}

/**
 * Creates a riveted iron crenellated battlement ring + dome + 2 protruding circular portholes.
 */
function createCrenellatedDome({
  radius,
  drumH,
  merlonCount,
  domeMat,
  mats,
  portholeAngles = [-0.34, 0.34],
  portholeElev = 0.42,
}) {
  const g = new THREE.Group();

  // Lower iron drum collar
  const drum = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.96, radius * 1.02, drumH, 28),
    mats.ironMat
  );
  drum.position.y = drumH / 2;
  drum.castShadow = true;
  drum.receiveShadow = true;
  g.add(drum);

  // Underside corbel brackets supporting the battlement lip
  const corbelCount = merlonCount * 2;
  for (let i = 0; i < corbelCount; i++) {
    const a = (i / corbelCount) * Math.PI * 2;
    const corb = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.55, 0.38), mats.darkIronMat);
    corb.position.set(Math.sin(a) * (radius * 0.96), 0.18, Math.cos(a) * (radius * 0.96));
    corb.rotation.y = a;
    corb.rotation.x = 0.25;
    g.add(corb);
  }

  // Thick beveled battlement parapet wall
  const parapetR = radius * 1.06;
  const parapetH = 0.72;
  const parapet = new THREE.Mesh(
    new THREE.CylinderGeometry(parapetR, parapetR * 0.99, parapetH, 32),
    mats.ironMat
  );
  parapet.position.y = drumH + parapetH / 2;
  parapet.castShadow = true;
  parapet.receiveShadow = true;
  g.add(parapet);

  // Raised circular iron bosses & merlons (battlement teeth) around parapet
  const merlonW = (Math.PI * 2 * parapetR) / (merlonCount * 1.75);
  for (let i = 0; i < merlonCount; i++) {
    const a = (i / merlonCount) * Math.PI * 2 + 0.12;
    const mx = Math.sin(a) * (parapetR - 0.08);
    const mz = Math.cos(a) * (parapetR - 0.08);

    const merlon = new THREE.Mesh(new THREE.BoxGeometry(merlonW, 0.62, 0.36), mats.ironMat);
    merlon.position.set(mx, drumH + parapetH + 0.28, mz);
    merlon.rotation.y = a;
    merlon.castShadow = true;
    merlon.receiveShadow = true;
    g.add(merlon);

    // Decorative round iron boss stud on parapet below merlon
    const boss = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.14, 12), mats.darkIronMat);
    boss.position.set(Math.sin(a) * (parapetR + 0.03), drumH + parapetH * 0.45, Math.cos(a) * (parapetR + 0.03));
    boss.rotation.y = a;
    boss.rotation.x = Math.PI / 2;
    g.add(boss);
  }

  // Riveted Dome Hemisphere
  const domeR = radius * 0.93;
  const domeBaseY = drumH + parapetH * 0.85;
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(domeR, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.54),
    domeMat
  );
  dome.position.y = domeBaseY;
  dome.castShadow = true;
  dome.receiveShadow = true;
  g.add(dome);

  // Raised meridian iron rib bands + 3D rivets along dome gores
  const ribCount = 8;
  for (let i = 0; i < ribCount; i++) {
    const a = (i / ribCount) * Math.PI * 2;
    const rib = new THREE.Mesh(
      new THREE.TorusGeometry(domeR + 0.025, 0.045, 6, 18, Math.PI * 0.52),
      mats.darkIronMat
    );
    rib.position.y = domeBaseY;
    rib.rotation.y = a;
    g.add(rib);
  }

  // Protruding circular porthole eyes with deep dark glass recess
  for (const pa of portholeAngles) {
    const pg = new THREE.Group();
    const px = Math.sin(pa) * Math.cos(portholeElev) * domeR;
    const py = domeBaseY + Math.sin(portholeElev) * domeR;
    const pz = Math.cos(pa) * Math.cos(portholeElev) * domeR;
    pg.position.set(px, py, pz);
    pg.lookAt(px * 2, py + Math.sin(portholeElev) * 2, pz * 2);

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.11, 12, 20), mats.darkIronMat);
    outerRing.position.z = 0.14;
    outerRing.castShadow = true;
    pg.add(outerRing);

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.54, 0.28, 20), mats.ironMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.z = 0.04;
    pg.add(collar);

    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 16), mats.darkRecessMat);
    lens.rotation.x = Math.PI / 2;
    lens.position.z = 0.08;
    pg.add(lens);

    g.add(pg);
  }

  return g;
}

/**
 * Creates a detailed articulated steampunk mechanical chicken leg with hip socket,
 * hydraulic piston, riveted knee drum, shin rings, and 3-toed talon foot + rear spur.
 */
function createMechanicalLeg({ hipPos, kneePos, anklePos, footYaw, mats }) {
  const g = new THREE.Group();

  // 1. Recessed armored hip socket embedded on hull
  const socket = new THREE.Group();
  socket.position.copy(hipPos);
  const outward = new THREE.Vector3().subVectors(kneePos, hipPos).normalize();
  socket.lookAt(hipPos.clone().add(outward));

  const outerSocket = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.22, 12, 22), mats.ironMat);
  outerSocket.castShadow = true;
  socket.add(outerSocket);

  const innerRecess = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.32, 18), mats.darkRecessMat);
  innerRecess.rotation.x = Math.PI / 2;
  innerRecess.position.z = -0.14;
  socket.add(innerRecess);

  const ballJoint = new THREE.Mesh(new THREE.SphereGeometry(0.52, 14, 12), mats.darkIronMat);
  ballJoint.position.z = 0.1;
  socket.add(ballJoint);
  g.add(socket);

  // Helper to orient a strut between two 3D points
  const addStrut = (p0, p1, r0, r1, mat, bands = 3) => {
    const dir = new THREE.Vector3().subVectors(p1, p0);
    const len = dir.length();
    const mid = new THREE.Vector3().addVectors(p0, p1).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());

    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, len, 14), mat);
    cyl.position.copy(mid);
    cyl.quaternion.copy(quat);
    cyl.castShadow = true;
    cyl.receiveShadow = true;
    g.add(cyl);

    for (let i = 1; i <= bands; i++) {
      const t = i / (bands + 1);
      const bp = new THREE.Vector3().lerpVectors(p0, p1, t);
      const br = THREE.MathUtils.lerp(r0, r1, t) * 1.18;
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(br, br, 0.16, 14), mats.darkIronMat);
      ring.position.copy(bp);
      ring.quaternion.copy(quat);
      g.add(ring);
    }
  };

  // 2. Upper femur strut + parallel chrome hydraulic piston underneath
  addStrut(hipPos, kneePos, 0.42, 0.34, mats.ironMat, 3);
  const pHip = hipPos.clone().add(new THREE.Vector3(0, -0.58, 0));
  const pKnee = kneePos.clone().add(new THREE.Vector3(0, -0.45, 0));
  addStrut(pHip, pKnee, 0.11, 0.11, mats.chromePistonMat, 0);
  const pMid = new THREE.Vector3().lerpVectors(pHip, pKnee, 0.42);
  addStrut(pHip, pMid, 0.19, 0.19, mats.darkIronMat, 1);

  // 3. Riveted circular knee joint drum
  const kneeDrum = new THREE.Group();
  kneeDrum.position.copy(kneePos);
  const drumMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.72, 18), mats.ironMat);
  drumMesh.rotation.x = Math.PI / 2;
  drumMesh.castShadow = true;
  kneeDrum.add(drumMesh);
  for (const s of [-0.38, 0.38]) {
    const cap = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.08, 8, 16), mats.darkIronMat);
    cap.position.z = s;
    kneeDrum.add(cap);
  }
  g.add(kneeDrum);

  // 4. Lower shin strut
  addStrut(kneePos, anklePos, 0.36, 0.28, mats.ironMat, 4);

  // 5. Articulated 3-Toed Bird Foot + Rear Spur Claw flat on y = 0
  const foot = new THREE.Group();
  foot.position.set(anklePos.x, 0, anklePos.z);
  foot.rotation.y = footYaw;

  const ankleHub = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.56, 0.62, 12), mats.darkIronMat);
  ankleHub.position.y = 0.36;
  ankleHub.castShadow = true;
  foot.add(ankleHub);

  const toeAngles = [0, -0.68, 0.68, Math.PI];
  toeAngles.forEach((ta, idx) => {
    const isRear = idx === 3;
    const len = isRear ? 0.95 : (idx === 0 ? 1.55 : 1.38);
    const tg = new THREE.Group();
    tg.rotation.y = ta;

    // Knuckle 1
    const k1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, len * 0.55), mats.ironMat);
    k1.position.set(0, 0.22, len * 0.32);
    k1.castShadow = true;
    tg.add(k1);

    // Joint ring
    const j1 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.36, 10), mats.darkIronMat);
    j1.rotation.z = Math.PI / 2;
    j1.position.set(0, 0.24, len * 0.6);
    tg.add(j1);

    // Curved forged iron talon tip gripping the ground
    const claw = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.72, 8), mats.darkIronMat);
    claw.position.set(0, 0.17, len * 0.88);
    claw.rotation.x = Math.PI * 0.44;
    claw.castShadow = true;
    tg.add(claw);

    foot.add(tg);
  });

  g.add(foot);
  return g;
}

/**
 * Creates a triangular open-truss iron lattice crane boom with pulley, cable, and forged hook.
 */
function createLatticeCrane(length, mats) {
  const g = new THREE.Group();
  const baseH = 0.95;

  // Top & bottom chords
  const topChord = new THREE.Mesh(new THREE.BoxGeometry(length, 0.09, 0.09), mats.darkIronMat);
  topChord.position.set(length / 2, baseH * 0.42, 0);
  topChord.rotation.z = -Math.atan2(baseH * 0.5, length);
  g.add(topChord);

  const botChord = new THREE.Mesh(new THREE.BoxGeometry(length, 0.09, 0.09), mats.darkIronMat);
  botChord.position.set(length / 2, 0, 0);
  botChord.rotation.z = Math.atan2(baseH * 0.34, length);
  g.add(botChord);

  // Diagonal lattice struts
  const bays = 6;
  for (let i = 0; i < bays; i++) {
    const t0 = i / bays;
    const t1 = (i + 1) / bays;
    const xMid = ((t0 + t1) * 0.5) * length;
    const hHere = baseH * (1 - t0 * 0.72);
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.06, hHere, 0.06), mats.darkIronMat);
    strut.position.set(xMid, hHere * 0.35, 0);
    strut.rotation.z = i % 2 === 0 ? 0.52 : -0.52;
    g.add(strut);
  }

  // Tip pulley wheel
  const pulley = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.055, 8, 16), mats.ironMat);
  pulley.position.set(length, baseH * 0.16, 0);
  g.add(pulley);

  // Hanging cable + hook assembly
  const hookGroup = new THREE.Group();
  hookGroup.position.set(length + 0.08, baseH * 0.16, 0);

  const cableLen = 2.1;
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, cableLen, 6), mats.darkIronMat);
  cable.position.y = -cableLen / 2;
  hookGroup.add(cable);

  const block = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.32, 0.16), mats.rustyIronMat);
  block.position.y = -cableLen;
  hookGroup.add(block);

  const hook = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.04, 8, 12, Math.PI * 1.35), mats.darkIronMat);
  hook.position.set(0, -cableLen - 0.28, 0);
  hook.rotation.z = Math.PI * 0.8;
  hookGroup.add(hook);

  g.add(hookGroup);
  return { group: g, hookGroup };
}

/**
 * Creates a sagging clothesline rope with tiny colorful hanging laundry pieces.
 */
function createClothesline(p0, p1, colors, mats) {
  const g = new THREE.Group();
  const pts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const p = new THREE.Vector3().lerpVectors(p0, p1, t);
    p.y -= Math.sin(t * Math.PI) * 0.28;
    pts.push(p);
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const rope = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.018, 5, false), mats.darkIronMat);
  g.add(rope);

  const pieces = [];
  colors.forEach((col, i) => {
    const t = (i + 1) / (colors.length + 1);
    const pos = curve.getPoint(t);
    const cloth = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.52, 0.03),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.92 })
    );
    cloth.position.set(pos.x, pos.y - 0.26, pos.z);
    cloth.castShadow = true;
    g.add(cloth);
    pieces.push(cloth);
  });

  return { group: g, pieces };
}

/**
 * Creates a wooden balcony deck with vertical balusters, railing, and diagonal underside brackets.
 */
function createBalcony({ w, d, mats, frontRail = true, leftRail = true, rightRail = true }) {
  const g = new THREE.Group();
  const deck = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), mats.woodPlankMat);
  deck.castShadow = true;
  deck.receiveShadow = true;
  g.add(deck);

  const railH = 0.92;
  const addRail = (len, px, pz, rotY) => {
    const rg = new THREE.Group();
    rg.position.set(px, 0, pz);
    rg.rotation.y = rotY;
    const top = new THREE.Mesh(new THREE.BoxGeometry(len, 0.09, 0.09), mats.timberMat);
    top.position.y = railH;
    rg.add(top);
    const count = Math.max(2, Math.round(len / 0.28));
    for (let i = 0; i <= count; i++) {
      const bx = -len / 2 + (i / count) * len;
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.065, railH, 0.065), mats.timberMat);
      post.position.set(bx, railH / 2, 0);
      post.castShadow = true;
      rg.add(post);
    }
    g.add(rg);
  };

  if (frontRail) addRail(w, 0, d / 2 - 0.06, 0);
  if (leftRail) addRail(d, -w / 2 + 0.06, 0, Math.PI / 2);
  if (rightRail) addRail(d, w / 2 - 0.06, 0, Math.PI / 2);

  // Diagonal underside support corbels
  const corbs = Math.max(2, Math.round(w / 1.4));
  for (let i = 0; i < corbs; i++) {
    const cx = -w / 2 + 0.3 + (i / Math.max(1, corbs - 1)) * (w - 0.6);
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.35, 0.14), mats.timberMat);
    brace.position.set(cx, -0.58, 0);
    brace.rotation.x = -0.52;
    g.add(brace);
  }
  return g;
}

/**
 * Builds the complete, museum-grade 1:1 detailed Howl's Moving Castle matching
 * front.jpg, side.jpg, back.jpg, and 02_howl_moving_castle_3d_hero.jpg.
 */
export function buildHowlMovingCastle() {
  const mats = createCastleMaterials();
  const root = new THREE.Group();
  root.name = 'howl_moving_castle_detailed';

  // --- 0. Flagstone Stone Pedestal Base (matching hero_3d_intact.jpg) ---
  const plinthGroup = new THREE.Group();
  plinthGroup.name = 'stone_plinth';
  const baseSlab = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.72, 16.4), mats.stoneMat);
  baseSlab.position.y = -0.36;
  baseSlab.receiveShadow = true;
  baseSlab.castShadow = true;
  plinthGroup.add(baseSlab);

  // Raised individual bevelled cobblestones around plinth perimeter
  for (let gx = -6.8; gx <= 6.8; gx += 1.7) {
    for (let gz = -7.4; gz <= 7.4; gz += 1.85) {
      const h = 0.1 + ((Math.sin(gx * 3.1 + gz * 2.7) * 0.5 + 0.5) * 0.08);
      const stone = new THREE.Mesh(new THREE.BoxGeometry(1.56, h, 1.7), mats.stoneMat);
      stone.position.set(gx, h * 0.35 - 0.04, gz);
      stone.receiveShadow = true;
      plinthGroup.add(stone);
    }
  }
  root.add(plinthGroup);

  // --- 1. Four Articulated Mechanical Chicken Legs ---
  const legsGroup = new THREE.Group();
  legsGroup.name = 'mechanical_legs';
  legsGroup.add(
    // Front-Starboard (+X, +Z)
    createMechanicalLeg({
      hipPos: new THREE.Vector3(3.4, 4.7, 2.5),
      kneePos: new THREE.Vector3(5.3, 3.65, 3.0),
      anklePos: new THREE.Vector3(4.1, 0.55, 2.7),
      footYaw: 0.25,
      mats,
    }),
    // Front-Port (-X, +Z)
    createMechanicalLeg({
      hipPos: new THREE.Vector3(-3.4, 4.7, 2.5),
      kneePos: new THREE.Vector3(-5.3, 3.65, 3.0),
      anklePos: new THREE.Vector3(-4.1, 0.55, 2.7),
      footYaw: -0.25,
      mats,
    }),
    // Back-Starboard (+X, -Z)
    createMechanicalLeg({
      hipPos: new THREE.Vector3(3.2, 4.6, -2.5),
      kneePos: new THREE.Vector3(4.9, 3.45, -4.3),
      anklePos: new THREE.Vector3(3.9, 0.55, -3.5),
      footYaw: 0.15,
      mats,
    }),
    // Back-Port (-X, -Z)
    createMechanicalLeg({
      hipPos: new THREE.Vector3(-3.2, 4.6, -2.5),
      kneePos: new THREE.Vector3(-4.9, 3.45, -4.3),
      anklePos: new THREE.Vector3(-3.9, 0.55, -3.5),
      footYaw: -0.15,
      mats,
    })
  );
  root.add(legsGroup);

  // Upper moving body group (for subtle living mechanical breath sway)
  const castleBody = new THREE.Group();
  castleBody.name = 'castle_upper_body';
  root.add(castleBody);

  // --- 2. Main Bulbous Riveted Boiler Hull ---
  const hullGroup = new THREE.Group();
  hullGroup.name = 'hull_core';

  const mainHull = new THREE.Mesh(new THREE.SphereGeometry(5.1, 36, 26), mats.ironMat);
  mainHull.scale.set(1.0, 0.78, 1.22);
  mainHull.position.set(0, 7.0, 0.1);
  mainHull.castShadow = true;
  mainHull.receiveShadow = true;
  hullGroup.add(mainHull);

  // Raised armored waist belt & vertical seam straps with real 3D rivets!
  const rivetGeo = new THREE.SphereGeometry(0.068, 6, 5);
  const rivetMatrices = [];
  const dummy = new THREE.Object3D();

  // Waist armor band
  const waistBand = new THREE.Mesh(new THREE.TorusGeometry(5.12, 0.13, 8, 36), mats.darkIronMat);
  waistBand.rotation.x = Math.PI / 2;
  waistBand.scale.set(1.0, 1.22, 1.0);
  waistBand.position.set(0, 7.0, 0.1);
  hullGroup.add(waistBand);

  // Instanced 3D rivets ringing hull latitudes & front plates
  for (let lat = -0.55; lat <= 0.65; lat += 0.3) {
    const rY = 7.0 + Math.sin(lat) * 5.1 * 0.78;
    const rHoriz = Math.cos(lat) * 5.13;
    const count = 34;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      dummy.position.set(Math.sin(a) * rHoriz, rY, 0.1 + Math.cos(a) * rHoriz * 1.22);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      rivetMatrices.push(dummy.matrix.clone());
    }
  }

  const rivetInst = new THREE.InstancedMesh(rivetGeo, mats.rivetMat, rivetMatrices.length);
  rivetMatrices.forEach((m, i) => rivetInst.setMatrixAt(i, m));
  rivetInst.instanceMatrix.needsUpdate = true;
  hullGroup.add(rivetInst);

  // Underbelly exhaust pipe (port) & slatted circular vent drum (starboard)
  const bellyPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 1.15, 12), mats.darkIronMat);
  bellyPipe.position.set(-1.95, 3.25, 2.35);
  bellyPipe.rotation.set(0.28, 0, -0.35);
  hullGroup.add(bellyPipe);

  const bellyVent = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.68, 0.72, 16), mats.darkIronMat);
  bellyVent.position.set(1.85, 3.2, 2.55);
  bellyVent.rotation.set(0.2, 0, 0.32);
  hullGroup.add(bellyVent);
  const bellyVentHole = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.1, 14), mats.darkRecessMat);
  bellyVentHole.position.set(1.96, 2.86, 2.62);
  bellyVentHole.rotation.set(0.2, 0, 0.32);
  hullGroup.add(bellyVentHole);

  // --- 3. FRONT FACE: Recessed Mouth Cavern, Peaked Snout, 5 Teeth, Lower Jaw, Hinge Drums ---
  const mouthGroup = new THREE.Group();
  mouthGroup.name = 'mouth_assembly';

  // Deep concave dark mouth interior
  const mouthCavity = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.65, 1.8), mats.darkRecessMat);
  mouthCavity.position.set(0, 5.75, 5.35);
  mouthGroup.add(mouthCavity);

  // Inner ribbed mechanical jaw rollers (left & right inside mouth)
  for (const sx of [-1.45, 1.45]) {
    const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1.25, 14), mats.rustyIronMat);
    roller.position.set(sx, 5.75, 5.72);
    mouthGroup.add(roller);
  }
  // Inner metal tongue floor
  const tongue = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.38, 1.4), mats.ironMat);
  tongue.position.set(0, 5.15, 5.65);
  mouthGroup.add(tongue);

  // Protruding peaked triangular snout armor visor
  const snoutShape = new THREE.Shape();
  snoutShape.moveTo(-2.1, 0);
  snoutShape.lineTo(2.1, 0);
  snoutShape.lineTo(2.1, 0.78);
  snoutShape.lineTo(0, 1.45);
  snoutShape.lineTo(-2.1, 0.78);
  snoutShape.closePath();
  const snoutGeo = new THREE.ExtrudeGeometry(snoutShape, { depth: 0.75, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08 });
  const snout = new THREE.Mesh(snoutGeo, mats.ironMat);
  snout.position.set(0, 6.25, 5.75);
  snout.castShadow = true;
  mouthGroup.add(snout);

  // 2 small recessed nostrils on snout
  for (const nx of [-0.68, 0.68]) {
    const nRing = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.06, 8, 14), mats.darkIronMat);
    nRing.position.set(nx, 6.82, 6.56);
    mouthGroup.add(nRing);
    const nHole = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.1, 12), mats.darkRecessMat);
    nHole.rotation.x = Math.PI / 2;
    nHole.position.set(nx, 6.82, 6.52);
    mouthGroup.add(nHole);
  }

  // 5 protruding irregular forged-iron upper teeth hanging over mouth cavity
  const toothSpecs = [
    [-1.45, 0.45, 0.42],
    [-0.78, 0.38, 0.28],
    [0.0, 0.46, 0.34],
    [0.82, 0.38, 0.30],
    [1.48, 0.44, 0.48],
  ];
  for (const [tx, tw, th] of toothSpecs) {
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(tw, th, 0.32), mats.ironMat);
    tooth.position.set(tx, 6.25 - th * 0.45, 6.28);
    tooth.castShadow = true;
    mouthGroup.add(tooth);
  }

  // Thick curved riveted lower jaw lip
  const lowerJaw = new THREE.Mesh(
    new THREE.TorusGeometry(3.45, 0.46, 10, 20, Math.PI * 0.68),
    mats.rustyIronMat
  );
  lowerJaw.position.set(0, 5.02, 3.15);
  lowerJaw.rotation.set(Math.PI / 2 + 0.18, 0, Math.PI * 0.16);
  lowerJaw.castShadow = true;
  mouthGroup.add(lowerJaw);

  // Circular jaw hinge pivot drums at mouth corners
  for (const sx of [-1, 1]) {
    const hinge = new THREE.Group();
    hinge.position.set(sx * 3.45, 5.65, 4.7);
    hinge.rotation.y = sx * 0.72;
    const hDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.66, 0.35, 16), mats.ironMat);
    hDrum.rotation.x = Math.PI / 2;
    hinge.add(hDrum);
    const hRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.08, 8, 16), mats.darkIronMat);
    hRing.position.z = 0.18;
    hinge.add(hRing);
    mouthGroup.add(hinge);
  }
  hullGroup.add(mouthGroup);

  // --- 4. FRONT FACE: 2 Heavy Steampunk Cannons ---
  for (const sx of [-1, 1]) {
    const cg = new THREE.Group();
    cg.position.set(sx * 2.25, 8.35, 5.15);
    cg.rotation.set(-0.22, sx * 0.28, 0);

    const mount = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.86, 0.45, 16), mats.darkIronMat);
    mount.rotation.x = Math.PI / 2;
    cg.add(mount);

    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.56, 2.25, 18), mats.ironMat);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.z = 1.1;
    barrel.castShadow = true;
    cg.add(barrel);

    const midRing = new THREE.Mesh(new THREE.TorusGeometry(0.51, 0.09, 8, 18), mats.darkIronMat);
    midRing.position.z = 1.15;
    cg.add(midRing);

    const muzzle = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.12, 10, 18), mats.darkIronMat);
    muzzle.position.z = 2.2;
    cg.add(muzzle);

    const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.25, 16), mats.darkRecessMat);
    bore.rotation.x = Math.PI / 2;
    bore.position.z = 2.15;
    cg.add(bore);

    hullGroup.add(cg);
  }

  // --- 5. STARBOARD (+X) SIDE DETAILS: Large + Small Meshing Cogwheels & Twin Steam Pipes ---
  const bigGear = createGearMesh(1.92, 1.32, 26, 0.34, mats.ironMat, mats.darkIronMat);
  bigGear.position.set(5.12, 6.85, -1.65);
  bigGear.rotation.y = Math.PI / 2;
  hullGroup.add(bigGear);

  const smallGear = createGearMesh(0.88, 0.52, 14, 0.3, mats.rustyIronMat, mats.darkIronMat);
  smallGear.position.set(5.14, 6.1, 0.85);
  smallGear.rotation.y = Math.PI / 2;
  hullGroup.add(smallGear);

  // Twin curved vertical iron steam pipes on +X side
  const pipeCurve1 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(4.6, 10.2, 2.15),
    new THREE.Vector3(5.35, 9.7, 2.15),
    new THREE.Vector3(5.45, 7.1, 2.15),
    new THREE.Vector3(4.8, 6.4, 2.55),
  ]);
  const pipe1 = new THREE.Mesh(new THREE.TubeGeometry(pipeCurve1, 18, 0.26, 10, false), mats.ironMat);
  pipe1.castShadow = true;
  hullGroup.add(pipe1);

  const pipeCurve2 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(4.6, 9.5, 2.75),
    new THREE.Vector3(5.22, 9.1, 2.75),
    new THREE.Vector3(5.28, 7.3, 2.75),
    new THREE.Vector3(4.7, 6.95, 3.05),
  ]);
  const pipe2 = new THREE.Mesh(new THREE.TubeGeometry(pipeCurve2, 16, 0.2, 10, false), mats.darkIronMat);
  pipe2.castShadow = true;
  hullGroup.add(pipe2);

  // Port (-X) side curved pipe
  const portPipeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-4.5, 9.8, 2.4),
    new THREE.Vector3(-5.35, 8.8, 2.4),
    new THREE.Vector3(-5.35, 6.7, 2.4),
    new THREE.Vector3(-4.6, 6.1, 2.8),
  ]);
  hullGroup.add(new THREE.Mesh(new THREE.TubeGeometry(portPipeCurve, 16, 0.22, 10, false), mats.ironMat));

  // --- 6. BACK (-Z) DETAILS: Giant Fish-Fin Tail & Rear Pipe Network ---
  const tailGroup = new THREE.Group();
  tailGroup.name = 'tail_fin';
  tailGroup.position.set(0, 6.85, -5.85);

  const tailHub = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.35, 1.2, 14), mats.darkIronMat);
  tailHub.rotation.x = Math.PI / 2;
  tailHub.scale.set(0.65, 1.0, 1.45);
  tailGroup.add(tailHub);

  // 5 heavy radiating iron fin ribs + sheet-iron webbing panels
  const ribAngles = [-0.52, -0.26, 0, 0.26, 0.52];
  const finLen = 4.6;
  for (let i = 0; i < ribAngles.length; i++) {
    const a = ribAngles[i];
    const rLen = finLen * (i === 0 || i === 4 ? 1.05 : 0.96);
    const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.22, rLen, 8), mats.darkIronMat);
    rib.rotation.x = Math.PI / 2 - a;
    rib.position.set(0, Math.sin(a) * (rLen * 0.5), -Math.cos(a) * (rLen * 0.5) - 0.25);
    rib.castShadow = true;
    tailGroup.add(rib);

    // Webbing plate between rib i and i+1
    if (i < ribAngles.length - 1) {
      const aNext = ribAngles[i + 1];
      const wShape = new THREE.Shape();
      wShape.moveTo(0, Math.sin(a) * 0.7);
      wShape.lineTo(Math.cos(a) * (rLen - 0.15), Math.sin(a) * (rLen - 0.15));
      wShape.lineTo(Math.cos((a + aNext) / 2) * (rLen - 0.45), Math.sin((a + aNext) / 2) * (rLen - 0.45));
      wShape.lineTo(Math.cos(aNext) * (rLen - 0.15), Math.sin(aNext) * (rLen - 0.15));
      wShape.lineTo(0, Math.sin(aNext) * 0.7);
      wShape.closePath();

      const webGeo = new THREE.ExtrudeGeometry(wShape, { depth: 0.12, bevelEnabled: false });
      webGeo.translate(0, 0, -0.06);
      const web = new THREE.Mesh(webGeo, mats.rustyIronMat);
      web.rotation.y = Math.PI / 2;
      web.position.z = -0.25;
      web.castShadow = true;
      web.receiveShadow = true;
      tailGroup.add(web);
    }
  }
  hullGroup.add(tailGroup);

  // Rear curved pipes on back (-Z) hull
  const backPipe1 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.8, 9.6, -5.2),
    new THREE.Vector3(-2.4, 8.8, -5.9),
    new THREE.Vector3(-2.4, 7.6, -5.9),
    new THREE.Vector3(-1.9, 7.4, -5.4),
  ]);
  hullGroup.add(new THREE.Mesh(new THREE.TubeGeometry(backPipe1, 14, 0.24, 10, false), mats.ironMat));

  castleBody.add(hullGroup);

  // --- 7. FRONT LOWER IRON DOME TURRET ---
  const lowerDome = createCrenellatedDome({
    radius: 3.1,
    drumH: 1.0,
    merlonCount: 10,
    domeMat: mats.ironMat,
    mats,
    portholeAngles: [-0.36, 0.36],
    portholeElev: 0.42,
  });
  lowerDome.position.set(0, 10.1, 3.15);
  castleBody.add(lowerDome);

  // --- 8. UPPER VERDIGRIS OXIDIZED COPPER DOME TURRET ---
  const upperDome = createCrenellatedDome({
    radius: 3.55,
    drumH: 1.85,
    merlonCount: 12,
    domeMat: mats.copperDomeMat,
    mats,
    portholeAngles: [-0.34, 0.34],
    portholeElev: 0.38,
  });
  upperDome.position.set(0, 13.3, 1.55);
  castleBody.add(upperDome);

  // Small iron vent chimney rising from port side of copper dome
  const domeVent = new THREE.Group();
  domeVent.position.set(-2.65, 17.6, 0.45);
  domeVent.rotation.z = 0.14;
  domeVent.add(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 2.3, 10), mats.darkIronMat));
  const domeVentCap = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.25, 10), mats.darkIronMat);
  domeVentCap.position.y = 1.25;
  domeVent.add(domeVentCap);
  castleBody.add(domeVent);

  // Tall stone-and-brick chimney with twin clay pots behind copper dome
  const domeBrickChimney = new THREE.Group();
  domeBrickChimney.position.set(-1.15, 18.6, -0.35);
  const cBase = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.6, 1.05), mats.stoneMat);
  const cTop = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.4, 0.9), mats.brickMat);
  cTop.position.y = 1.4;
  const cCrown = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.22, 1.06), mats.stoneMat);
  cCrown.position.y = 2.15;
  domeBrickChimney.add(cBase, cTop, cCrown);
  for (const px of [-0.22, 0.22]) {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.65, 8), mats.terracottaMat);
    pot.position.set(px, 2.52, 0);
    domeBrickChimney.add(pot);
  }
  castleBody.add(domeBrickChimney);

  // --- 9. STORYBOOK HALF-TIMBERED HOUSES & WATCHTOWER ---
  const housesGroup = new THREE.Group();
  housesGroup.name = 'storybook_houses';

  // A. TOP CENTER-BACK GRAND TUDOR MANOR (Slate Roof + Dormer + Brick Chimney)
  const manor = new THREE.Group();
  manor.position.set(0.65, 16.4, -1.95);
  const manorBox = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.1, 4.6), mats.plasterMat);
  manorBox.castShadow = true;
  manorBox.receiveShadow = true;
  manor.add(manorBox);
  addTimberFraming(manor, 4.4, 3.1, 4.6, mats);

  // Windows on starboard (+X) side of manor
  for (const wz of [-1.1, 1.05]) {
    const w = createWindow({ w: 0.76, h: 1.05, mats });
    w.position.set(2.22, -0.1, wz);
    w.rotation.y = Math.PI / 2;
    manor.add(w);
  }
  const manorRoof = createGabledRoof({
    w: 4.4,
    d: 4.6,
    ridgeH: 2.85,
    roofMat: mats.slateMat,
    mats,
    dormerSide: 1,
  });
  manorRoof.position.y = 1.55;
  manor.add(manorRoof);

  // Manor stone chimney with twin clay pots
  const manorChimney = new THREE.Mesh(new THREE.BoxGeometry(0.78, 2.2, 0.78), mats.plasterMat);
  manorChimney.position.set(0.45, 4.1, -0.8);
  manor.add(manorChimney);
  for (const cz of [-0.95, -0.65]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.45, 8), mats.terracottaMat);
    p.position.set(0.45, 5.4, cz);
    manor.add(p);
  }
  housesGroup.add(manor);

  // Top clothesline between brick chimney and Tudor manor gable peak
  const topClothesline = createClothesline(
    new THREE.Vector3(-0.7, 20.1, -0.35),
    new THREE.Vector3(0.65, 20.4, 0.35),
    [0x6b88a8, 0xeae2cf],
    mats
  );
  housesGroup.add(topClothesline.group);

  // B. STARBOARD (+X) MID-FRONT HALF-TIMBER COTTAGE (Terracotta Roof + Dormer + Shutters)
  const midCottage = new THREE.Group();
  midCottage.position.set(3.45, 11.75, 2.15);
  const mcBox = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.25, 4.1), mats.plasterMat);
  mcBox.castShadow = true;
  mcBox.receiveShadow = true;
  midCottage.add(mcBox);
  addTimberFraming(midCottage, 2.6, 2.25, 4.1, mats);

  const mcWin1 = createWindow({ w: 0.65, h: 0.78, mats });
  mcWin1.position.set(1.32, 0.05, 1.05);
  mcWin1.rotation.y = Math.PI / 2;
  midCottage.add(mcWin1);

  const mcWin2 = createWindow({ w: 0.72, h: 0.78, shutters: true, mats });
  mcWin2.position.set(1.32, 0.05, -0.75);
  mcWin2.rotation.y = Math.PI / 2;
  midCottage.add(mcWin2);

  const mcRoof = createGabledRoof({
    w: 2.6,
    d: 4.1,
    ridgeH: 1.75,
    roofMat: mats.terracottaMat,
    mats,
    dormerSide: 1,
  });
  mcRoof.position.y = 1.12;
  midCottage.add(mcRoof);

  const mcChim = new THREE.Mesh(new THREE.BoxGeometry(0.68, 2.2, 0.68), mats.plasterMat);
  mcChim.position.set(0.5, 2.6, 1.35);
  midCottage.add(mcChim);

  // Heavy wooden underside corbel brackets
  for (const cz of [-1.5, 0, 1.5]) {
    const corb = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.5, 0.18), mats.timberMat);
    corb.position.set(0.85, -1.65, cz);
    corb.rotation.z = -0.45;
    midCottage.add(corb);
  }
  housesGroup.add(midCottage);

  // C. STARBOARD (+X) LOWER 2-STORY WOODEN PORCH CABIN + CLOTHESLINE + EXTERIOR STAIRS
  const woodCabin = new THREE.Group();
  woodCabin.position.set(3.55, 11.4, -1.75);

  const cabinLower = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.5, 3.6), mats.woodPlankMat);
  cabinLower.castShadow = true;
  cabinLower.receiveShadow = true;
  woodCabin.add(cabinLower);

  const cabinUpper = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.85, 3.3), mats.woodPlankMat);
  cabinUpper.position.set(-0.2, 2.1, 0);
  cabinUpper.castShadow = true;
  woodCabin.add(cabinUpper);

  // Sloped terracotta upper roof & slate lower porch roof
  const cabRoofTop = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.16, 3.9), mats.terracottaMat);
  cabRoofTop.position.set(0.05, 3.15, 0);
  cabRoofTop.rotation.z = -0.34;
  cabRoofTop.castShadow = true;
  woodCabin.add(cabRoofTop);

  const cabPorchRoof = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.14, 3.9), mats.slateMat);
  cabPorchRoof.position.set(1.2, 1.35, 0);
  cabPorchRoof.rotation.z = -0.28;
  cabPorchRoof.castShadow = true;
  woodCabin.add(cabPorchRoof);

  // Recessed wooden door + warm glowing porch lantern + window
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.55, 0.85), mats.timberMat);
  door.position.set(1.32, -0.42, 0.65);
  woodCabin.add(door);

  const porchLantern = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.26, 0.18),
    new THREE.MeshStandardMaterial({ color: 0xffdf99, emissive: 0xff9b38, emissiveIntensity: 1.6 })
  );
  porchLantern.position.set(1.42, 0.15, -0.05);
  woodCabin.add(porchLantern);

  const cabWin = createWindow({ w: 0.62, h: 0.65, mats });
  cabWin.position.set(1.32, -0.1, -0.95);
  cabWin.rotation.y = Math.PI / 2;
  woodCabin.add(cabWin);

  // Wooden porch balcony
  const porchBalc = createBalcony({ w: 3.9, d: 1.25, mats });
  porchBalc.position.set(1.55, -1.25, 0);
  porchBalc.rotation.y = Math.PI / 2;
  woodCabin.add(porchBalc);

  // Clothesline with 3 colorful shirts on cabin upper front
  const cabClothes = createClothesline(
    new THREE.Vector3(1.05, 2.25, 1.4),
    new THREE.Vector3(1.05, 2.25, -1.5),
    [0xd28574, 0x5c8ab5, 0xeae3d2],
    mats
  );
  woodCabin.add(cabClothes.group);

  // Exterior stepped wooden staircase climbing toward rear watchtower
  const stairGroup = new THREE.Group();
  stairGroup.position.set(1.55, -1.25, -1.95);
  const stepCount = 11;
  for (let i = 0; i < stepCount; i++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.12, 0.34), mats.woodPlankMat);
    step.position.set(0, i * 0.22, -i * 0.26);
    step.castShadow = true;
    stairGroup.add(step);
    const bal = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.06), mats.timberMat);
    bal.position.set(0.42, i * 0.22 + 0.45, -i * 0.26);
    stairGroup.add(bal);
  }
  const handrail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 3.85), mats.timberMat);
  handrail.position.set(0.42, 2.05, -1.35);
  handrail.rotation.x = 0.7;
  stairGroup.add(handrail);
  woodCabin.add(stairGroup);

  housesGroup.add(woodCabin);

  // D. PORT (-X) OVERHANGING BALCONY HOUSE (Left side in front.jpg)
  const portHouse = new THREE.Group();
  portHouse.position.set(-3.7, 11.7, 1.35);
  const phBox = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.35, 3.4), mats.plasterMat);
  phBox.castShadow = true;
  portHouse.add(phBox);
  addTimberFraming(portHouse, 2.6, 2.35, 3.4, mats);

  const phWin = createWindow({ w: 0.72, h: 0.85, mats });
  phWin.position.set(0, 0.05, 1.72);
  portHouse.add(phWin);

  const phRoof = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.16, 4.0), mats.terracottaMat);
  phRoof.position.set(-0.15, 1.65, 0);
  phRoof.rotation.z = 0.42;
  phRoof.castShadow = true;
  portHouse.add(phRoof);

  const phBalc = createBalcony({ w: 2.9, d: 1.35, mats });
  phBalc.position.set(-0.55, -1.18, 1.95);
  portHouse.add(phBalc);

  const phPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 2.1, 8), mats.darkIronMat);
  phPipe.position.set(-0.85, 2.45, 0.2);
  portHouse.add(phPipe);

  const portClothes = createClothesline(
    new THREE.Vector3(-0.8, 2.9, 0.2),
    new THREE.Vector3(0.9, 2.65, 0.2),
    [0xc59a7a, 0x62809a],
    mats
  );
  portHouse.add(portClothes.group);
  housesGroup.add(portHouse);

  // E. REAR (-Z) HALF-TIMBERED COTTAGES & BALCONY (matching back.jpg)
  const backHouse = new THREE.Group();
  backHouse.position.set(-0.55, 11.9, -4.35);
  const bhBox = new THREE.Mesh(new THREE.BoxGeometry(3.7, 2.4, 2.3), mats.plasterMat);
  bhBox.castShadow = true;
  backHouse.add(bhBox);
  addTimberFraming(backHouse, 3.7, 2.4, 2.3, mats);

  for (const wx of [-0.9, 0.9]) {
    const bw = createWindow({ w: 0.65, h: 0.82, mats });
    bw.position.set(wx, 0.05, -1.17);
    bw.rotation.y = Math.PI;
    backHouse.add(bw);
  }
  const bhRoof = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.16, 2.9), mats.terracottaMat);
  bhRoof.position.set(0, 1.62, -0.1);
  bhRoof.rotation.x = -0.42;
  bhRoof.castShadow = true;
  backHouse.add(bhRoof);

  const bhChim = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.75, 0.65), mats.plasterMat);
  bhChim.position.set(-1.1, 2.1, -0.5);
  backHouse.add(bhChim);

  // Rear left porch annex & balcony
  const backBalc = createBalcony({ w: 3.4, d: 1.25, mats });
  backBalc.position.set(2.3, -1.15, -1.05);
  backBalc.rotation.y = Math.PI;
  backHouse.add(backBalc);
  housesGroup.add(backHouse);

  // F. REAR-STARBOARD (+X, -Z) STONE WATCHTOWER TURRET & CONICAL SLATE SPIRE
  const turret = new THREE.Group();
  turret.position.set(2.85, 10.6, -4.85);

  const tLower = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.65, 4.4, 18), mats.stoneMat);
  tLower.position.y = 2.2;
  tLower.castShadow = true;
  tLower.receiveShadow = true;
  turret.add(tLower);

  // Corbel ring transition
  const tCorbel = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.48, 0.62, 18), mats.stoneMat);
  tCorbel.position.y = 4.55;
  turret.add(tCorbel);

  const tUpper = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.56, 3.15, 18), mats.plasterMat);
  tUpper.position.y = 6.35;
  tUpper.castShadow = true;
  turret.add(tUpper);

  // Recessed arched watchtower window
  const tWin = createWindow({ w: 0.64, h: 0.88, arched: true, mats });
  tWin.position.set(1.5, 6.45, -0.1);
  tWin.rotation.y = Math.PI / 2;
  turret.add(tWin);

  // Steep conical blue-slate spire + forged iron finial
  const tSpire = new THREE.Mesh(new THREE.ConeGeometry(1.88, 3.85, 22), mats.slateMat);
  tSpire.position.y = 9.75;
  tSpire.castShadow = true;
  turret.add(tSpire);

  const tFinial = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.08, 0.95, 6), mats.darkIronMat);
  tFinial.position.y = 12.0;
  turret.add(tFinial);

  // Cantilevered cylindrical metal water-tank pod on outer side of turret
  const tank = new THREE.Group();
  tank.position.set(0.3, 4.4, -1.85);
  const tCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.72, 1.55, 14), mats.rustyIronMat);
  const tBot = new THREE.Mesh(new THREE.ConeGeometry(0.72, 0.95, 14), mats.darkIronMat);
  tBot.rotation.x = Math.PI;
  tBot.position.y = -1.25;
  const tCap = new THREE.Mesh(new THREE.SphereGeometry(0.76, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mats.copperDomeMat);
  tCap.position.y = 0.75;
  tank.add(tCyl, tBot, tCap);
  turret.add(tank);

  // Angled exhaust chimney jutting from rear turret
  const tChimCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.4, 5.5, -1.3),
    new THREE.Vector3(0.65, 6.2, -2.05),
    new THREE.Vector3(0.75, 8.6, -2.45),
  ]);
  turret.add(new THREE.Mesh(new THREE.TubeGeometry(tChimCurve, 12, 0.28, 10, false), mats.ironMat));
  const tChimCap = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.35, 10), mats.darkIronMat);
  tChimCap.position.set(0.78, 8.95, -2.5);
  turret.add(tChimCap);

  housesGroup.add(turret);

  // G. MASSIVE TALL IRON MAIN SMOKESTACK (matching side.jpg & back.jpg)
  const mainStack = new THREE.Group();
  mainStack.position.set(0.45, 11.2, -4.45);

  const stStone = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, 2.4, 14), mats.stoneMat);
  stStone.position.y = 1.2;
  const stLower = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 2.6, 16), mats.rustyIronMat);
  stLower.position.y = 3.6;
  const stShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.86, 6.1, 16), mats.ironMat);
  stShaft.position.y = 7.9;
  stShaft.castShadow = true;
  const stCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.72, 0.65, 16), mats.darkIronMat);
  stCrown.position.y = 11.15;
  const stHole = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.2, 14), mats.darkRecessMat);
  stHole.position.y = 11.42;

  // Flanged iron rings up the smokestack
  for (const ry of [4.8, 6.8, 8.8, 10.6]) {
    const fl = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.08, 8, 16), mats.darkIronMat);
    fl.rotation.x = Math.PI / 2;
    fl.position.y = ry;
    mainStack.add(fl);
  }
  mainStack.add(stStone, stLower, stShaft, stCrown, stHole);
  housesGroup.add(mainStack);

  // H. TWIN IRON LATTICE BOOM CRANES (Starboard rear + Port mid-front)
  const craneR = createLatticeCrane(3.6, mats);
  craneR.group.position.set(3.5, 14.3, -4.6);
  craneR.group.rotation.y = -0.45;
  housesGroup.add(craneR.group);

  const craneL = createLatticeCrane(3.5, mats);
  craneL.group.position.set(-4.6, 13.6, 0.8);
  craneL.group.rotation.y = Math.PI - 0.18;
  housesGroup.add(craneL.group);

  castleBody.add(housesGroup);

  // --- Chimney Steam Puffs ---
  const steamGroup = new THREE.Group();
  const steamGeo = new THREE.IcosahedronGeometry(0.6, 1);
  const steamMat = new THREE.MeshStandardMaterial({
    color: 0xf6f3ee,
    transparent: true,
    opacity: 0.45,
    roughness: 1.0,
    depthWrite: false,
  });
  const steamOrigins = [
    new THREE.Vector3(0.45, 22.8, -4.45),
    new THREE.Vector3(-1.15, 21.5, -0.35),
    new THREE.Vector3(3.63, 19.7, -7.35),
  ];
  const steamPuffs = [];
  for (const orig of steamOrigins) {
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(steamGeo, steamMat);
      steamGroup.add(m);
      steamPuffs.push({ mesh: m, orig, age: i / 6 });
    }
  }
  castleBody.add(steamGroup);

  // --- 1:1 Scale Human Reference Silhouette (1.68m tall next to front claw!) ---
  const scaleHuman = new THREE.Group();
  scaleHuman.name = 'human_scale_reference_168cm';
  const hMat = new THREE.MeshStandardMaterial({ color: 0xc94a38, roughness: 0.7 });
  const hBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.92, 6, 10), hMat);
  hBody.position.y = 0.68;
  hBody.castShadow = true;
  const hHead = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), hMat);
  hHead.position.y = 1.48;
  hHead.castShadow = true;
  const hHat = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.30, 0.04, 14), new THREE.MeshStandardMaterial({ color: 0xe6c87d }));
  hHat.position.y = 1.62;
  scaleHuman.add(hBody, hHead, hHat);
  scaleHuman.position.set(1.3, 0.04, 6.2);
  scaleHuman.visible = false;
  root.add(scaleHuman);

  // --- Living Animation Loop ---
  let elapsed = 0;
  function update(dt, animate = true) {
    if (!animate) return;
    elapsed += dt;

    // Spin meshing side cogwheels in opposite directions
    bigGear.rotation.z = elapsed * 0.55;
    smallGear.rotation.z = -elapsed * 1.02;

    // Gentle living breathing heave of the massive iron hull
    castleBody.position.y = Math.sin(elapsed * 1.45) * 0.14;
    castleBody.rotation.z = Math.sin(elapsed * 0.85) * 0.012;

    // Subtle pendulum sway on crane hooks & hanging laundry
    craneR.hookGroup.rotation.z = Math.sin(elapsed * 1.7) * 0.08;
    craneL.hookGroup.rotation.z = Math.sin(elapsed * 1.5 + 1.1) * 0.08;
    for (const p of [...topClothesline.pieces, ...cabClothes.pieces, ...portClothes.pieces]) {
      p.rotation.x = Math.sin(elapsed * 3.2 + p.position.x * 2.0) * 0.18;
    }

    // Rising chimney steam
    for (const sp of steamPuffs) {
      sp.age = (sp.age + dt * 0.18) % 1.0;
      const t = sp.age;
      sp.mesh.position.set(
        sp.orig.x + t * 2.2 + Math.sin(t * 6.0) * 0.3,
        sp.orig.y + t * 4.5,
        sp.orig.z - t * 1.4
      );
      sp.mesh.scale.setScalar(0.55 + t * 1.85);
    }
  }

  return {
    root,
    plinthGroup,
    scaleHuman,
    steamGroup,
    update,
  };
}
