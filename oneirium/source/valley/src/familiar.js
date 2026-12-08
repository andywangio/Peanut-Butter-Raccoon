// "Mochi-Wisp" (星塵小團子) — Subtly Cute Spring-Physics Arcane Familiar!
// Tasteful Studio Ghibli / Frieren charm: a warm cream-gold glowing star-spirit wearing a
// miniature crooked wizard hat that tilts via genuine 2nd-order spring-damper physics,
// orbiting mini-stars, and crisp expressive faces reacting to every spell gesture!

import * as T from 'three';

function drawExpression(ctx, mood, blink) {
  const W = 256, H = 128;
  ctx.clearRect(0, 0, W, H);
  // Warm rosy blush cheeks
  const cheek = (x, y, col = 'rgba(255, 138, 168, 0.55)') => {
    const g = ctx.createRadialGradient(x, y, 2, x, y, 20);
    g.addColorStop(0, col);
    g.addColorStop(1, 'rgba(255,138,168,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, 20, 0, Math.PI * 2); ctx.fill();
  };
  cheek(78, 82, mood === 'fierce' ? 'rgba(255,105,80,0.68)' : 'rgba(255,142,175,0.58)');
  cheek(178, 82, mood === 'fierce' ? 'rgba(255,105,80,0.68)' : 'rgba(255,142,175,0.58)');

  ctx.strokeStyle = '#33223e';
  ctx.fillStyle = '#33223e';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const drawSparkle = (cx, cy, r) => {
    ctx.fillStyle = '#fff9df';
    ctx.beginPath();
    ctx.moveTo(cx, cy - r); ctx.quadraticCurveTo(cx, cy, cx + r, cy);
    ctx.quadraticCurveTo(cx, cy, cx, cy + r); ctx.quadraticCurveTo(cx, cy, cx - r, cy);
    ctx.quadraticCurveTo(cx, cy, cx, cy - r);
    ctx.fill();
  };

  if (blink && mood === 'idle') {
    // Soft happy blink
    ctx.beginPath(); ctx.arc(96, 62, 10, Math.PI * 0.12, Math.PI * 0.88); ctx.stroke();
    ctx.beginPath(); ctx.arc(160, 62, 10, Math.PI * 0.12, Math.PI * 0.88); ctx.stroke();
  } else if (mood === 'happy') {
    // ^ ▽ ^
    ctx.beginPath(); ctx.arc(96, 66, 11, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
    ctx.beginPath(); ctx.arc(160, 66, 11, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
  } else if (mood === 'fierce') {
    // > < excited determination
    ctx.beginPath(); ctx.moveTo(84, 52); ctx.lineTo(106, 62); ctx.lineTo(84, 72); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(172, 52); ctx.lineTo(150, 62); ctx.lineTo(172, 72); ctx.stroke();
  } else if (mood === 'starry') {
    // ✦ ✦ starry wonder (Frost / Cleave)
    ctx.fillStyle = '#2d1c42';
    ctx.beginPath(); ctx.arc(96, 60, 12, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(160, 60, 12, 0, Math.PI * 2); ctx.fill();
    drawSparkle(96, 60, 9);
    drawSparkle(160, 60, 9);
  } else if (mood === 'dizzy') {
    // @ @ spiral eyes (Tornado / Singularity)
    for (const ex of [96, 160]) {
      ctx.beginPath();
      for (let t = 0; t < 16; t++) {
        const a = t * 0.72, r = t * 0.82;
        const x = ex + Math.cos(a) * r, y = 62 + Math.sin(a) * r;
        if (t === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  } else if (mood === 'shock') {
    // ° o ° (Time rewind)
    ctx.beginPath(); ctx.arc(96, 60, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(160, 60, 9, 0, Math.PI * 2); ctx.stroke();
  } else {
    // Idle: glossy round cute eyes • ◡ •
    for (const ex of [96, 160]) {
      ctx.fillStyle = '#2d1f3a';
      ctx.beginPath(); ctx.ellipse(ex, 60, 8.5, 10.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(ex - 3, 55, 3.6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(ex + 3, 64, 1.8, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Mouth
  ctx.strokeStyle = '#33223e';
  ctx.lineWidth = 4.8;
  if (mood === 'happy' || mood === 'fierce') {
    ctx.fillStyle = '#ff7e9d';
    ctx.beginPath(); ctx.arc(128, 76, 9, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (mood === 'shock') {
    ctx.beginPath(); ctx.ellipse(128, 82, 6, 8, 0, 0, Math.PI * 2); ctx.stroke();
  } else if (mood === 'dizzy') {
    ctx.beginPath(); ctx.moveTo(118, 82); ctx.quadraticCurveTo(123, 76, 128, 82); ctx.quadraticCurveTo(133, 88, 138, 82); ctx.stroke();
  } else {
    // Cute cat-w smile
    ctx.beginPath();
    ctx.moveTo(118, 77); ctx.quadraticCurveTo(123, 84, 128, 78); ctx.quadraticCurveTo(133, 84, 138, 77);
    ctx.stroke();
  }
}

export function createFamiliar(scene, fx) {
  const root = new T.Group();
  scene.add(root);

  // Soft glowing pearlescent Mochi-Star body shader
  const bodyUniforms = {
    uTint: { value: new T.Color('#fff1d6') },
    uRim: { value: new T.Color('#ffd37a') },
    uTime: { value: 0 },
  };
  const bodyMat = new T.ShaderMaterial({
    uniforms: bodyUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uTint; uniform vec3 uRim; uniform float uTime;
      varying vec3 vN; varying vec3 vV;
      void main() {
        float ndv = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
        float rim = pow(1.0 - ndv, 2.1);
        float top = 0.72 + 0.28 * normalize(vN).y;
        vec3 col = uTint * top + uRim * rim * (1.2 + 0.25 * sin(uTime * 4.5));
        gl_FragColor = vec4(col, 1.0);
      }`,
  });

  const body = new T.Mesh(new T.SphereGeometry(0.155, 24, 20), bodyMat);
  body.scale.set(1.06, 0.94, 0.98);
  root.add(body);

  // Tiny stubby rounded star-ears
  const earGeo = new T.ConeGeometry(0.048, 0.095, 12);
  for (const s of [-1, 1]) {
    const ear = new T.Mesh(earGeo, bodyMat);
    ear.position.set(s * 0.095, 0.115, 0.01);
    ear.rotation.z = -s * 0.42;
    root.add(ear);
  }

  // Expressive canvas face sticker curved slightly over front of body
  const faceCanvas = document.createElement('canvas');
  faceCanvas.width = 256; faceCanvas.height = 128;
  const faceCtx = faceCanvas.getContext('2d');
  drawExpression(faceCtx, 'idle', false);
  const faceTex = new T.CanvasTexture(faceCanvas);
  faceTex.colorSpace = T.SRGBColorSpace;
  const facePlane = new T.Mesh(
    new T.PlaneGeometry(0.22, 0.11),
    new T.MeshBasicMaterial({ map: faceTex, transparent: true, depthWrite: false })
  );
  facePlane.position.set(0, -0.005, 0.152);
  root.add(facePlane);

  // Miniature crooked twilight-indigo Wizard Hat with golden ribbon & star pom-pom!
  const hatPivot = new T.Group();
  hatPivot.position.set(0, 0.135, 0);
  root.add(hatPivot);

  const hatCloth = new T.MeshStandardMaterial({ color: 0x2c244d, roughness: 0.72, metalness: 0.1 });
  const hatGold = new T.MeshStandardMaterial({ color: 0xffd77a, metalness: 0.6, roughness: 0.28, emissive: 0x6b4710, emissiveIntensity: 0.55 });
  const brim = new T.Mesh(new T.CylinderGeometry(0.14, 0.155, 0.022, 20), hatCloth);
  hatPivot.add(brim);
  const band = new T.Mesh(new T.CylinderGeometry(0.088, 0.096, 0.028, 18), hatGold);
  band.position.y = 0.022;
  hatPivot.add(band);
  const cone1 = new T.Mesh(new T.ConeGeometry(0.088, 0.19, 16), hatCloth);
  cone1.position.set(0.012, 0.11, -0.006);
  cone1.rotation.z = -0.18;
  hatPivot.add(cone1);
  const pom = new T.Mesh(new T.OctahedronGeometry(0.028, 0), new T.MeshBasicMaterial({ color: 0xfff0b2 }));
  pom.position.set(0.044, 0.20, -0.01);
  hatPivot.add(pom);

  // 3 tiny orbiting pastel star charms
  const charmGeo = new T.OctahedronGeometry(0.022, 0);
  const charms = [0xffe094, 0xffb3d9, 0x99f0ff].map((hex) => {
    const m = new T.Mesh(charmGeo, new T.MeshBasicMaterial({ color: hex }));
    root.add(m);
    return m;
  });

  // 2nd-order spring-damper physics state
  const pos = new T.Vector3();
  const vel = new T.Vector3();
  const desired = new T.Vector3();
  const hatTilt = new T.Vector2();
  const hatVel = new T.Vector2();
  const targetRim = new T.Color('#ffd37a');

  let initialized = false;
  let currentMood = 'idle';
  let blinkTimer = 2.8;
  let isBlinking = false;
  let sparkleAcc = 0;
  let squash = 0;

  function setMood(mood, blink) {
    if (mood === currentMood && blink === isBlinking) return;
    currentMood = mood;
    isBlinking = blink;
    drawExpression(faceCtx, mood, blink);
    faceTex.needsUpdate = true;
  }

  const fwd = new T.Vector3(), right = new T.Vector3(), up = new T.Vector3();

  function update(dt, { camera, walker, third, firstHandsActive, spellKey, spellColour, casting, charge }) {
    const t = performance.now() * 0.001;
    bodyUniforms.uTime.value = t;
    targetRim.set(spellColour || '#ffd37a');
    bodyUniforms.uRim.value.lerp(targetRim, Math.min(1, dt * 8));

    // Decide adorable perch location (either beside shoulder in 3rd person, or floating softly at upper-left in 1st person)
    camera.getWorldDirection(fwd);
    right.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
    up.setFromMatrixColumn(camera.matrixWorld, 1).normalize();

    if (third && !firstHandsActive) {
      const sy = Math.sin(walker.yaw), cy = Math.cos(walker.yaw);
      desired.set(
        walker.feet.x - cy * 0.72 + sy * 0.18 + Math.sin(t * 1.8) * 0.1,
        walker.feet.y + 1.55 + Math.sin(t * 2.9) * 0.12 + (casting ? 0.2 : 0),
        walker.feet.z + sy * 0.72 + cy * 0.18 + Math.cos(t * 1.5) * 0.1
      );
      root.scale.setScalar(1.0);
    } else {
      desired.copy(camera.position)
        .addScaledVector(fwd, 1.28 - (casting ? 0.14 * charge : 0))
        .addScaledVector(right, -0.56 + Math.sin(t * 1.7) * 0.04)
        .addScaledVector(up, 0.25 + Math.sin(t * 2.8) * 0.045 + (casting ? 0.05 : 0));
      root.scale.setScalar(0.58);
    }

    if (!initialized) { pos.copy(desired); initialized = true; }

    // Genuine 2nd-order spring-damper integration (k=48, c=9.5)
    const k = casting ? 68 : 42;
    const c = 8.8;
    vel.x += ((desired.x - pos.x) * k - vel.x * c) * dt;
    vel.y += ((desired.y - pos.y) * k - vel.y * c) * dt;
    vel.z += ((desired.z - pos.z) * k - vel.z * c) * dt;
    pos.addScaledVector(vel, dt);
    root.position.copy(pos);

    // Always keep Mochi-Wisp's adorable expressive face oriented toward the viewer (with playful slight lean toward cast!)
    const lookTarget = camera.position.clone().addScaledVector(right, casting ? 0.25 : 0);
    root.lookAt(lookTarget);

    // Velocity-driven squash-and-stretch + bouncy cheer on casting
    const speed = vel.length();
    const targetSquash = Math.min(0.22, speed * 0.035) + (casting ? Math.sin(t * 18) * 0.06 : 0);
    squash += (targetSquash - squash) * Math.min(1, dt * 14);
    body.scale.set(1.06 + squash * 0.5, 0.94 - squash * 0.45, 0.98 + squash * 0.3);

    // Secondary spring physics on the little wizard hat!
    const goalTiltX = T.MathUtils.clamp(-vel.z * 0.16, -0.45, 0.45);
    const goalTiltZ = T.MathUtils.clamp(vel.x * 0.16 + Math.sin(t * 3.1) * 0.08, -0.45, 0.45);
    hatVel.x += ((goalTiltX - hatTilt.x) * 80 - hatVel.x * 8) * dt;
    hatVel.y += ((goalTiltZ - hatTilt.y) * 80 - hatVel.y * 8) * dt;
    hatTilt.addScaledVector(hatVel, dt);
    hatPivot.rotation.set(hatTilt.x, 0, hatTilt.y);
    pom.rotation.set(t * 3, t * 4, 0);

    // Orbiting mini-stars
    charms.forEach((m, i) => {
      const a = t * (casting ? 4.8 : 2.1) + i * 2.094;
      const r = casting ? 0.24 + 0.05 * charge : 0.21;
      m.position.set(Math.cos(a) * r, Math.sin(a * 1.4) * 0.08 + 0.02, Math.sin(a) * r);
      m.rotation.set(t * 3 + i, t * 2, 0);
    });

    // Mood + natural blinking
    blinkTimer -= dt;
    if (blinkTimer <= 0) blinkTimer = isBlinking ? (2.6 + Math.random() * 2.4) : 0.14;
    const blinkNow = blinkTimer < 0.14 && !casting;

    let mood = 'idle';
    if (casting) {
      if (spellKey === 'fire' || spellKey === 'explosion') mood = 'fierce';
      else if (spellKey === 'growth') mood = 'happy';
      else if (spellKey === 'frost' || spellKey === 'cleave') mood = 'starry';
      else if (spellKey === 'tornado' || spellKey === 'singularity') mood = 'dizzy';
      else if (spellKey === 'time') mood = 'shock';
      else mood = 'happy';
    }
    setMood(mood, blinkNow);

    // Soft glowing fairy-dust trail into fx.js
    if (fx) {
      sparkleAcc += dt * (casting ? 16 : 5);
      while (sparkleAcc >= 1) {
        sparkleAcc -= 1;
        fx.spawn({
          kind: 3,
          x: pos.x + fx.rnd(0.08), y: pos.y + fx.rnd(0.08), z: pos.z + fx.rnd(0.08),
          vx: fx.rnd(0.18), vy: 0.15 + Math.random() * 0.25, vz: fx.rnd(0.18),
          life: 0.55 + Math.random() * 0.4,
          size: [0.055, 0.01],
          colour: [targetRim.r * 0.6 + 0.4, targetRim.g * 0.6 + 0.4, targetRim.b * 0.6 + 0.4],
          drag: 1.8,
        });
      }
    }
  }

  return { root, update };
}
