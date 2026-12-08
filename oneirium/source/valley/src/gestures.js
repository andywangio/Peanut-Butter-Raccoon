// Small-Magic Grade Precision 9-Gesture Webcam Engine with Real-Time Hand Z-Depth Sensing!
// Features:
//  - 9 mutually exclusive 1-to-1 hand seals (zero overlap, anti-jitter hysteresis)
//  - True Hand Near ↔ Far Depth Sensing (palm apparent scale -> 0..1 cast distance 6m..52m)
//  - Full 3D directional aiming (hand X/Y steers 3D aim ray + subtle edge pan)
//  - HiDPI (640x480) Small-Magic precision sensor overlay: translucent palm mesh, dual-pass glow skeleton,
//    live fingertip motion trail, rotating rune charge ring, 5-finger telemetry LEDs, and depth meter!

export const GESTURE_SPELLS = [
  { id: 0, key: 'fire',        gesture: 'FIST',       icon: '✊→🖐️', badge: '握拳蓄力→張掌', name: '炎星火球', colour: '#ff7a2e', rgb: [1.0, 0.48, 0.18], tip: '握拳凝聚火球，張掌推射爆裂（手前後調遠近）' },
  { id: 1, key: 'frost',       gesture: 'INDEX',      icon: '☝️',    badge: '單指食指',      name: '霜晶冰流', colour: '#7be3ff', rgb: [0.48, 0.89, 1.0], tip: '伸出食指瞄準各方向噴射寒冰與物理冰晶' },
  { id: 2, key: 'wind',        gesture: 'OPEN_PALM',  icon: '🖐️',    badge: '單掌展開',      name: '蒼風衝擊', colour: '#aefae0', rgb: [0.68, 0.98, 0.88], tip: '張開單掌聚風，前推或揮掃釋放狂風衝擊' },
  { id: 3, key: 'growth',      gesture: 'PEACE',      icon: '✌️',    badge: '剪刀手 V',      name: '繁花星露', colour: '#9dff8c', rgb: [0.62, 1.0, 0.55], tip: '比出 V 字喚醒花海、星菇與史萊姆花冠' },
  { id: 4, key: 'explosion',   gesture: 'BOTH_PALMS', icon: '🙌',    badge: '雙手張掌',      name: '紅蓮大爆裂', colour: '#ff4848', rgb: [1.0, 0.28, 0.28], tip: '高舉雙掌蓄滿天空法陣，依手部遠近引發大爆裂' },
  { id: 5, key: 'singularity', gesture: 'OK_SIGN',    icon: '👌',    badge: 'OK 圓環',       name: '虛空奇點', colour: '#b882ff', rgb: [0.72, 0.51, 1.0], tip: '比出 OK 在指定遠近開啟黑洞吸捲萬物，鬆開彈射' },
  { id: 6, key: 'tornado',     gesture: 'HORNS',      icon: '🤘',    badge: '搖滾手勢',      name: '翠風龍捲', colour: '#66f0e8', rgb: [0.40, 0.94, 0.91], tip: '比出搖滾手勢召喚並以手部上下左右前後牽引龍捲' },
  { id: 7, key: 'time',        gesture: 'THUMBS_UP',  icon: '👍',    badge: '豎起大拇指',    name: '時光逆流', colour: '#ffe08a', rgb: [1.0, 0.88, 0.54], tip: '豎起大拇指凍結並倒帶所有剛體與巫術道具軌跡' },
  { id: 8, key: 'cleave',      gesture: 'THREE',      icon: '🤟',    badge: '三指劍指揮斬',  name: '次元斬',   colour: '#fff0bf', rgb: [1.0, 0.94, 0.75], tip: '伸出三指進入時緩，橫揮手刀斬裂眼前一切' },
];

export const GESTURE_BY_KEY = Object.fromEntries(GESTURE_SPELLS.map((s) => [s.gesture, s]));

const BONE_CHAINS = [
  [0, 1, 2, 3, 4],
  [0, 5, 6, 7, 8],
  [0, 9, 10, 11, 12],
  [0, 13, 14, 15, 16],
  [0, 17, 18, 19, 20],
  [5, 9, 13, 17],
];
const PALM_POLY = [0, 1, 2, 5, 9, 13, 17];

const dist2 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const dist3 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z - b.z) * 0.65);

function fingerState(pts, mcp, pip, dip, tip) {
  const w = pts[0], a = pts[mcp], b = pts[pip], d = pts[tip];
  const tipD = dist3(d, w);
  const pipD = dist3(b, w);
  const v1x = b.x - a.x, v1y = b.y - a.y, v1z = (b.z - a.z) * 0.5;
  const v2x = d.x - b.x, v2y = d.y - b.y, v2z = (d.z - b.z) * 0.5;
  const l1 = Math.hypot(v1x, v1y, v1z) || 1e-5;
  const l2 = Math.hypot(v2x, v2y, v2z) || 1e-5;
  const cos = (v1x * v2x + v1y * v2y + v1z * v2z) / (l1 * l2);
  const ratio = tipD / Math.max(pipD, 1e-4);
  const ext = ratio > 1.11 && cos > 0.22;
  return { ext, ratio, cos };
}

export function classifyHand(pts) {
  // Stable palm scale invariant to finger curl (average of wrist->index/middle/pinky MCP)
  const scale = Math.max(0.055, (dist2(pts[0], pts[5]) + dist2(pts[0], pts[9]) + dist2(pts[0], pts[17])) / 3);
  const idx = fingerState(pts, 5, 6, 7, 8);
  const mid = fingerState(pts, 9, 10, 11, 12);
  const rng = fingerState(pts, 13, 14, 15, 16);
  const pnk = fingerState(pts, 17, 18, 19, 20);

  const thumbOut = dist2(pts[4], pts[17]) / scale > 1.05 && dist2(pts[4], pts[5]) / scale > 0.48;
  const thumbDy = (pts[2].y - pts[4].y) / scale;
  const thumbAboveIndex = (pts[5].y - pts[4].y) / scale;
  const thumbUp = thumbDy > 0.34 && thumbAboveIndex > 0.14 && dist2(pts[4], pts[5]) / scale > 0.42;
  const pinchRatio = dist2(pts[4], pts[8]) / scale;

  const fingers = {
    thumb: thumbOut || thumbUp,
    index: idx.ext,
    middle: mid.ext,
    ring: rng.ext,
    pinky: pnk.ext,
  };
  const openCount = (idx.ext ? 1 : 0) + (mid.ext ? 1 : 0) + (rng.ext ? 1 : 0) + (pnk.ext ? 1 : 0);

  let gesture = 'NONE';
  let confidence = 0;

  if (pinchRatio < 0.44 && mid.ext && rng.ext && (pnk.ext || pnk.ratio > 1.02)) {
    gesture = 'OK_SIGN';
    confidence = Math.min(1, (0.48 - pinchRatio) * 3.2);
  } else if (idx.ext && pnk.ext && !mid.ext && !rng.ext) {
    gesture = 'HORNS'; confidence = 0.94;
  } else if (idx.ext && mid.ext && rng.ext && !pnk.ext) {
    gesture = 'THREE'; confidence = 0.92;
  } else if (idx.ext && mid.ext && !rng.ext && !pnk.ext) {
    gesture = 'PEACE'; confidence = 0.95;
  } else if (idx.ext && !mid.ext && !rng.ext && !pnk.ext) {
    gesture = 'INDEX'; confidence = 0.95;
  } else if (openCount === 0 && thumbUp) {
    gesture = 'THUMBS_UP'; confidence = Math.min(1, 0.7 + thumbDy * 0.5);
  } else if (openCount === 0 && !thumbUp) {
    gesture = 'FIST'; confidence = 0.92;
  } else if (openCount >= 4) {
    gesture = 'OPEN_PALM'; confidence = 0.95;
  }

  // Hand Near ↔ Far normalized depth (0 = pulled back close-range, 1 = pushed forward long-range!)
  // Typical palm scale at arm's length is ~0.10..0.30 of image height
  const depth01 = Math.max(0, Math.min(1, (scale - 0.105) / 0.185));

  const cx = (pts[0].x + pts[9].x) * 0.5;
  const cy = (pts[0].y + pts[9].y) * 0.5;
  const aimX = (0.5 - pts[8].x) * 2;
  const aimY = (0.5 - pts[8].y) * 2;
  const palmX = (0.5 - cx) * 2;
  const palmY = (0.5 - cy) * 2;

  return { gesture, confidence, fingers, openCount, scale, depth01, aimX, aimY, palmX, palmY };
}

export function createGestureController({ onState, onMode, onNotify }) {
  const panel = document.querySelector('#scan');
  const video = panel?.querySelector('video');
  const canvas = panel?.querySelector('canvas');
  const ctx = canvas?.getContext('2d');
  const caption = panel?.querySelector('.mirror-tip');
  const badgeIcon = panel?.querySelector('.g-icon');
  const badgeName = panel?.querySelector('.g-name');
  const depthFill = panel?.querySelector('.depth-fill');
  const depthLabel = panel?.querySelector('.depth-val');
  const fingerPills = panel ? [...panel.querySelectorAll('.f-led')] : [];
  const btnCam = document.querySelector('#cam');
  const btnNormal = document.querySelector('#normalMode');
  const btnRetry = document.querySelector('#retryCam');
  const helpBar = document.querySelector('#handHelp');

  let token = 0;
  let stream = null;
  let tracker = null;
  let running = false;

  let candidate = 'NONE';
  let candidateSince = 0;
  let activeGesture = 'NONE';
  let activeSince = 0;
  let lastSeenActive = 0;
  let lastFistAt = 0;
  let fistChargePeak = 0;
  let prevPalm = null;
  let smoothAimX = 0, smoothAimY = 0, smoothDepth = 0.35;
  let activeChargeVisual = 0;
  let activeRangeMeters = 18;
  const sensorTrail = [];

  function setVisualState(charge, meters) {
    activeChargeVisual = charge;
    if (meters != null) activeRangeMeters = meters;
  }

  async function stop() {
    running = false;
    token++;
    const old = tracker;
    tracker = null;
    stream?.getTracks().forEach((t) => t.stop());
    stream = null;
    if (video) video.srcObject = null;
    if (panel) panel.hidden = true;
    candidate = 'NONE';
    activeGesture = 'NONE';
    prevPalm = null;
    sensorTrail.length = 0;
    onState?.({
      active: false, hands: [], gesture: 'NONE', spellId: -1,
      fireThrowPulse: false, aimX: 0, aimY: 0, depth01: 0.35,
      velX: 0, velY: 0, handCount: 0,
    });
    if (old) await old.close().catch(() => {});
  }

  function selectMode(on) {
    onMode?.(on);
    btnNormal?.setAttribute('aria-pressed', String(!on));
    btnCam?.setAttribute('aria-pressed', String(on));
    if (helpBar) helpBar.hidden = !on;
    if (btnRetry) btnRetry.hidden = true;
  }

  function drawPrecisionSensor(rawHands, handMetas, currentSpell, charge) {
    if (!ctx || !canvas) return;
    const W = 640, H = 480;
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    ctx.clearRect(0, 0, W, H);
    const t = performance.now() * 0.001;
    const accent = currentSpell?.colour || '#9ee8ff';

    // 1. Subtle Small-Magic precision aiming grid & corner calibration brackets
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 232, 185, 0.22)';
    ctx.lineWidth = 1.5;
    // Center targeting reticle
    ctx.beginPath();
    ctx.arc(W * 0.5, H * 0.5, 42, 0, Math.PI * 2);
    ctx.setLineDash([4, 6]);
    ctx.stroke();
    ctx.setLineDash([]);
    // Delicate deadzone crosshair
    ctx.beginPath();
    ctx.moveTo(W * 0.5 - 14, H * 0.5); ctx.lineTo(W * 0.5 + 14, H * 0.5);
    ctx.moveTo(W * 0.5, H * 0.5 - 14); ctx.lineTo(W * 0.5, H * 0.5 + 14);
    ctx.stroke();
    // Edge pan frame brackets
    const m = 28, b = 22;
    ctx.strokeStyle = 'rgba(255, 224, 165, 0.42)';
    ctx.lineWidth = 2;
    for (const [cx, cy, sx, sy] of [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]]) {
      ctx.beginPath();
      ctx.moveTo(cx + sx * b, cy); ctx.lineTo(cx, cy); ctx.lineTo(cx, cy + sy * b);
      ctx.stroke();
    }
    ctx.restore();

    // 2. Smooth glowing fingertip motion trail
    if (sensorTrail.length > 2) {
      ctx.save();
      ctx.lineCap = 'round';
      for (let i = 1; i < sensorTrail.length; i++) {
        const a = sensorTrail[i - 1], bPt = sensorTrail[i];
        const f = i / sensorTrail.length;
        ctx.strokeStyle = accent;
        ctx.globalAlpha = f * 0.72;
        ctx.lineWidth = 1.5 + f * 6.5;
        ctx.shadowColor = accent;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(a.x * W, a.y * H);
        ctx.lineTo(bPt.x * W, bPt.y * H);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3. Detailed translucent palm mesh + dual-pass glow skeleton + rune lock-on ring per hand
    handMetas.forEach((meta, i) => {
      const pts = rawHands[i];
      const baseCol = currentSpell ? accent : (meta.side === 'Left' ? '#7ef0e6' : '#ffc985');

      // Translucent filled palm silhouette
      ctx.save();
      ctx.beginPath();
      PALM_POLY.forEach((idx, k) => {
        const x = pts[idx].x * W, y = pts[idx].y * H;
        if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.closePath();
      const px = ((pts[0].x + pts[9].x) * 0.5) * W;
      const py = ((pts[0].y + pts[9].y) * 0.5) * H;
      const palmR = Math.max(46, meta.scale * W * 0.65);
      const grad = ctx.createRadialGradient(px, py, 6, px, py, palmR);
      grad.addColorStop(0, baseCol + '55');
      grad.addColorStop(1, baseCol + '0a');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      // Concentric dual-rotating arcane lock-on ring around palm
      ctx.save();
      ctx.translate(px, py);
      // Outer dashed rune dial
      ctx.save();
      ctx.rotate(t * (meta.side === 'Left' ? 1.5 : -1.5));
      ctx.strokeStyle = baseCol;
      ctx.globalAlpha = 0.62;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([10, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, palmR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      // Inner counter-rotating fine ring with 12 ticks
      ctx.save();
      ctx.rotate(-t * 1.1);
      ctx.strokeStyle = '#fff5dc';
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, palmR * 0.78, 0, Math.PI * 2);
      ctx.stroke();
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * palmR * 0.72, Math.sin(a) * palmR * 0.72);
        ctx.lineTo(Math.cos(a) * palmR * 0.84, Math.sin(a) * palmR * 0.84);
        ctx.stroke();
      }
      ctx.restore();
      // HDR Charge progress arc
      if (charge > 0.02) {
        ctx.strokeStyle = baseCol;
        ctx.globalAlpha = 0.98;
        ctx.lineWidth = 5.2;
        ctx.shadowColor = baseCol;
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.arc(0, 0, palmR + 9, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, charge));
        ctx.stroke();
      }
      ctx.restore();

      // Dual-pass glowing skeleton (wide soft bloom + crisp white-gold core)
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (const pass of [0, 1]) {
        ctx.strokeStyle = pass === 0 ? baseCol : '#fffaf0';
        ctx.shadowColor = baseCol;
        ctx.shadowBlur = pass === 0 ? 14 : 4;
        ctx.lineWidth = pass === 0 ? 5.2 : 2.0;
        ctx.globalAlpha = pass === 0 ? 0.75 : 0.92;
        for (const chain of BONE_CHAINS) {
          ctx.beginPath();
          chain.forEach((n, j) => {
            const x = pts[n].x * W, y = pts[n].y * H;
            if (j === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          });
          ctx.stroke();
        }
      }

      // Detailed joint rings & glowing 4-point star fingertips when extended
      const tipFlags = { 4: meta.fingers.thumb, 8: meta.fingers.index, 12: meta.fingers.middle, 16: meta.fingers.ring, 20: meta.fingers.pinky };
      for (let j = 0; j < 21; j++) {
        const x = pts[j].x * W, y = pts[j].y * H;
        const isTip = j in tipFlags;
        const lit = isTip && tipFlags[j];
        if (lit) {
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = baseCol;
          ctx.shadowBlur = 16;
          ctx.beginPath();
          ctx.arc(x, y, 7.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = baseCol;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(x, y, 12 + Math.sin(t * 9 + j) * 2, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = isTip ? baseCol : '#fff3db';
          ctx.shadowBlur = 5;
          ctx.beginPath();
          ctx.arc(x, y, isTip ? 5.0 : 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    });

    // Update 5-finger telemetry pills + Depth bar + Gesture Badge
    const lead = handMetas[0];
    if (fingerPills.length === 5) {
      const states = lead ? [lead.fingers.thumb, lead.fingers.index, lead.fingers.middle, lead.fingers.ring, lead.fingers.pinky] : [false, false, false, false, false];
      fingerPills.forEach((el, k) => el.classList.toggle('lit', Boolean(states[k])));
    }
    if (depthFill && depthLabel) {
      const pct = Math.round(smoothDepth * 100);
      depthFill.style.width = `${pct}%`;
      depthFill.style.background = accent;
      depthLabel.textContent = `${activeRangeMeters.toFixed(1)} m`;
    }
    if (badgeIcon && badgeName && caption) {
      if (currentSpell) {
        badgeIcon.textContent = currentSpell.icon;
        badgeName.textContent = currentSpell.name;
        badgeName.style.color = currentSpell.colour;
        caption.textContent = currentSpell.tip;
      } else if (rawHands.length > 0) {
        badgeIcon.textContent = '✨';
        badgeName.textContent = `感應 ${rawHands.length} 手 · 手前後可調遠近`;
        badgeName.style.color = '#ffe8b8';
        caption.textContent = '比出任一專屬手印立即施法';
      } else {
        badgeIcon.textContent = '🖐️';
        badgeName.textContent = '等待法師手印…';
        badgeName.style.color = '#d2d8e6';
        caption.textContent = '將單手或雙手置於感應框內';
      }
    }
  }

  function processResults(res) {
    const now = performance.now();
    const rawHands = res.multiHandLandmarks || [];
    const frames = [];
    const metas = [];

    for (let i = 0; i < rawHands.length; i++) {
      const pts = rawHands[i];
      const side = res.multiHandedness?.[i]?.label === 'Left' ? 'Right' : 'Left';
      const info = classifyHand(pts);
      metas.push({ ...info, side });
      frames.push({ side, points: pts, ...info });
    }

    let rawGesture = 'NONE';
    if (metas.length >= 2) {
      const openHands = metas.filter((m) => m.openCount >= 3 || m.gesture === 'OPEN_PALM').length;
      if (openHands >= 2) rawGesture = 'BOTH_PALMS';
    }
    if (rawGesture === 'NONE' && metas.length >= 1) {
      const ranked = [...metas].sort((a, b) => {
        const score = (m) => (m.gesture !== 'NONE' ? 10 : 0) + (m.side === 'Right' ? 1 : 0) + m.confidence;
        return score(b) - score(a);
      });
      rawGesture = ranked[0].gesture;
    }

    let fireThrowPulse = false;
    if (activeGesture === 'FIST') {
      lastFistAt = now;
      fistChargePeak = Math.min(1, (now - activeSince) / 850);
    }

    if (rawGesture === activeGesture) {
      lastSeenActive = now;
      candidate = rawGesture;
    } else if (rawGesture === 'OPEN_PALM' && activeGesture === 'FIST' && now - lastFistAt < 500) {
      fireThrowPulse = true;
      activeGesture = 'NONE';
      candidate = 'NONE';
      candidateSince = now;
      lastSeenActive = 0;
    } else if (rawGesture !== 'NONE') {
      if (rawGesture !== candidate) { candidate = rawGesture; candidateSince = now; }
      const needMs = rawGesture === 'BOTH_PALMS' ? 105 : 80;
      if (now - candidateSince >= needMs) {
        activeGesture = rawGesture;
        activeSince = now;
        lastSeenActive = now;
      }
    } else {
      if (activeGesture !== 'NONE' && now - lastSeenActive > 190) activeGesture = 'NONE';
      candidate = 'NONE';
    }

    let aimX = smoothAimX, aimY = smoothAimY, velX = 0, velY = 0;
    if (metas.length > 0) {
      const primary = metas.length === 2 && activeGesture === 'BOTH_PALMS'
        ? {
            palmX: (metas[0].palmX + metas[1].palmX) * 0.5,
            palmY: (metas[0].palmY + metas[1].palmY) * 0.5,
            aimX: (metas[0].aimX + metas[1].aimX) * 0.5,
            aimY: (metas[0].aimY + metas[1].aimY) * 0.5,
            depth01: (metas[0].depth01 + metas[1].depth01) * 0.5,
            rawTip: rawHands[0][9],
          }
        : { ...metas[0], rawTip: rawHands[0][activeGesture === 'THUMBS_UP' ? 4 : 8] };

      const rawX = activeGesture === 'INDEX' || activeGesture === 'THREE' ? primary.aimX : primary.palmX;
      const rawY = activeGesture === 'INDEX' || activeGesture === 'THREE' ? primary.aimY : primary.palmY;
      smoothAimX += (rawX - smoothAimX) * 0.38;
      smoothAimY += (rawY - smoothAimY) * 0.38;
      smoothDepth += (primary.depth01 - smoothDepth) * 0.24;
      aimX = smoothAimX;
      aimY = smoothAimY;

      sensorTrail.push({ x: primary.rawTip.x, y: primary.rawTip.y, t: now });
      while (sensorTrail.length > 22 || (sensorTrail.length && now - sensorTrail[0].t > 450)) sensorTrail.shift();

      if (prevPalm) {
        const dtMs = Math.max(16, now - prevPalm.t);
        velX = (rawX - prevPalm.x) / (dtMs * 0.001);
        velY = (rawY - prevPalm.y) / (dtMs * 0.001);
      }
      prevPalm = { x: rawX, y: rawY, t: now };
    } else {
      prevPalm = null;
      sensorTrail.length = 0;
    }

    const spellInfo = GESTURE_BY_KEY[activeGesture] || null;
    drawPrecisionSensor(rawHands, metas, spellInfo, activeChargeVisual);

    onState?.({
      active: true,
      hands: frames,
      gesture: activeGesture,
      spellId: spellInfo ? spellInfo.id : -1,
      fireThrowPulse,
      fistChargePeak,
      aimX,
      aimY,
      depth01: smoothDepth,
      velX,
      velY,
      handCount: rawHands.length,
      heldMs: activeGesture !== 'NONE' ? now - activeSince : 0,
    });
  }

  async function begin() {
    if (running) return;
    const id = ++token;
    running = true;
    selectMode(true);
    if (panel) panel.hidden = false;
    if (badgeIcon) badgeIcon.textContent = '✨';
    if (badgeName) badgeName.textContent = '啟動精準感應鏡頭…';
    if (caption) caption.textContent = '請允許攝影機權限以施展遠近手勢魔法';

    try {
      const media = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user', frameRate: { ideal: 30 } },
        audio: false,
      });
      if (id !== token) { media.getTracks().forEach((t) => t.stop()); return; }
      stream = media;
      video.srcObject = media;
      await video.play();

      const base = './hands/';
      if (!window.Hands) {
        await new Promise((ok, fail) => {
          const s = document.createElement('script');
          s.src = base + 'hands.js';
          s.onload = () => ok();
          s.onerror = fail;
          document.head.appendChild(s);
        });
      }
      if (id !== token) return;

      tracker = new window.Hands({ locateFile: (f) => base + f });
      tracker.setOptions({
        maxNumHands: 2,
        modelComplexity: 1,
        minDetectionConfidence: 0.65,
        minTrackingConfidence: 0.58,
      });
      tracker.onResults((r) => { if (id === token) processResults(r); });

      if (badgeName) badgeName.textContent = '精準雙手與遠近感測中…';
      if (caption) caption.textContent = '手推近＝遠距施法 · 手拉遠＝近距施法';

      let lastSend = 0;
      const pump = async () => {
        if (id !== token || !tracker) return;
        const now = performance.now();
        if (now - lastSend >= 28 && video.readyState >= 2) {
          lastSend = now;
          try { await tracker.send({ image: video }); } catch {}
        }
        if (id === token) requestAnimationFrame(pump);
      };
      requestAnimationFrame(pump);
    } catch {
      if (id === token) {
        await stop();
        selectMode(false);
        if (btnRetry) btnRetry.hidden = false;
        onNotify?.('鏡頭未能啟動，請確認瀏覽器權限後重試（鍵鼠亦可完整體驗遠近施法！）');
      }
    }
  }

  if (btnNormal) btnNormal.onclick = () => { selectMode(false); void stop(); };
  if (btnCam) btnCam.onclick = () => { if (running) { selectMode(false); void stop(); } else void begin(); };
  if (btnRetry) btnRetry.onclick = () => void begin();
  window.addEventListener('pagehide', () => void stop());

  return { begin, stop, setVisualState, get running() { return running; } };
}
