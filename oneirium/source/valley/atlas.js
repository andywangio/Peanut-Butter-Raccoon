// Gesture-to-Spell Orchestrator, 3D Hand Depth Aiming, Live 9-Spell Dock & Grimoire UI

import { createGestureController, GESTURE_SPELLS } from './src/gestures.js';

export function setupAtlas({ pages, spells, walker, input, cleave, time, aimCtrl, canvas, firstHands, onWebcamMode, onReset }) {
  const dialog = document.querySelector('#atlas');
  const pagesBox = dialog?.querySelector('.pages');
  const statusEl = document.querySelector('#status');
  const rangeHudEl = document.querySelector('#rangePill');
  const dockEl = document.querySelector('#gestureDock');
  const btnHands = document.querySelector('#handsToggle');
  const btnReset = document.querySelector('#resetBtn');

  let statusStamp = 0;
  const notify = (msg) => {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusStamp = performance.now();
  };

  // Interactive 9-Spell Gesture Dock
  const dockButtons = [];
  if (dockEl) {
    dockEl.replaceChildren();
    pages.forEach((s, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'g-slot';
      btn.style.setProperty('--c', s.colour);
      btn.title = `${s.name}（${s.badge}）— ${s.tip}`;
      btn.innerHTML = `
        <span class="g-key">${i + 1}</span>
        <img src="ui/${i + 1}.webp" alt="" draggable="false" />
        <span class="g-pose">${s.icon}</span>
        <span class="g-label">${s.name}</span>
        <span class="g-bar"><i></i></span>
      `;
      btn.onclick = () => choose(i);
      dockEl.appendChild(btn);
      dockButtons.push(btn);
    });
  }

  function refreshDialog() {
    if (!pagesBox) return;
    pagesBox.replaceChildren();
    pages.forEach((s, i) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'grimoire-card' + (i === spells.selected ? ' current' : '');
      card.style.setProperty('--tone', s.colour);
      card.innerHTML = `
        <div class="gc-top">
          <img src="ui/${i + 1}.webp" alt="" />
          <div>
            <strong>${i + 1}. ${s.name}</strong>
            <span class="gc-gesture">${s.icon} ${s.badge}</span>
          </div>
        </div>
        <small>${s.tip}</small>
      `;
      card.onclick = () => { choose(i); dialog.close(); };
      pagesBox.appendChild(card);
    });
  }

  function choose(i) {
    spells.release();
    spells.select(i);
    canvas.focus();
    const s = pages[spells.selected];
    if (s) notify(`${s.icon} ${s.name} · ${s.badge}`);
  }

  function openDialog() {
    document.exitPointerLock?.();
    input.keys.clear();
    spells.release();
    refreshDialog();
    dialog?.showModal();
  }

  document.querySelector('#atlasBtn')?.addEventListener('click', openDialog);
  dialog?.querySelector('.close')?.addEventListener('click', () => dialog.close());
  if (dialog) dialog.onclose = () => { input.keys.clear(); canvas.focus(); };
  if (btnReset) btnReset.onclick = () => { onReset?.(); notify('✨ 草甸、巫術小物與物理場已復原'); };

  // First-person sculpted hands toggle
  let virtualHandsOn = true;
  firstHands.setVirtualPreview(virtualHandsOn);
  const syncHandsBtn = () => {
    if (!btnHands) return;
    btnHands.setAttribute('aria-pressed', String(virtualHandsOn || firstHands.active));
    btnHands.textContent = (virtualHandsOn || firstHands.active) ? '✦ 寫實雙手：開' : '✧ 寫實雙手：關';
  };
  syncHandsBtn();
  if (btnHands) {
    btnHands.onclick = () => {
      virtualHandsOn = !virtualHandsOn;
      firstHands.setVirtualPreview(virtualHandsOn);
      syncHandsBtn();
      notify(virtualHandsOn ? '✦ 已開啟第一人稱法師雙手特寫' : '已切換為第三人稱法師視角');
    };
  }

  const heldSources = new Set();
  function pressSource(id) {
    if (dialog?.open) return;
    heldSources.add(id);
    spells.press();
  }
  function releaseSource(id) {
    heldSources.delete(id);
    if (!heldSources.size) spells.release();
  }

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Tab') {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (dialog?.open) dialog.close(); else openDialog();
      return;
    }
    if (dialog?.open) { e.stopImmediatePropagation(); return; }
    if (e.code === 'KeyE' && !e.repeat) pressSource('keyE');
  }, true);
  window.addEventListener('keyup', (e) => { if (e.code === 'KeyE') releaseSource('keyE'); });
  window.addEventListener('blur', () => { heldSources.clear(); spells.release(); });

  const castBtn = document.querySelector('#invoke');
  if (castBtn) {
    castBtn.onpointerdown = (e) => { castBtn.setPointerCapture(e.pointerId); pressSource('btn'); };
    castBtn.onpointerup = castBtn.onpointercancel = () => releaseSource('btn');
  }
  for (const b of document.querySelectorAll('[data-move]')) {
    b.onpointerdown = (e) => { b.setPointerCapture(e.pointerId); input.keys.add(b.dataset.move); };
    b.onpointerup = b.onpointercancel = () => input.keys.delete(b.dataset.move);
  }

  // --- Small-Magic Precision 9-Gesture + Depth Webcam Control ---
  let camGesture = 'NONE';
  let lastCamSpell = -1;
  let cleaveArmedByHand = false;
  let windPulseAt = 0;
  let lastAimX = 0, lastAimY = 0;

  const gestureCtrl = createGestureController({
    onNotify: notify,
    onMode: (on) => {
      if (on) document.exitPointerLock?.();
      heldSources.clear();
      spells.release();
      camGesture = 'NONE';
      lastCamSpell = -1;
      cleaveArmedByHand = false;
      aimCtrl?.setHandAim(false);
      onWebcamMode?.(on);
      syncHandsBtn();
      if (on) notify('📷 鏡頭精準手勢啟動：手上下左右瞄準、前後控制遠近！');
    },
    onState: (st) => {
      firstHands.track(st.hands);
      if (!st.active || dialog?.open) return;

      // Feed live 3D hand ray + Near↔Far Z-depth directly into AimController!
      if (st.handCount > 0) {
        aimCtrl?.setHandAim(true, st.aimX, st.aimY, st.depth01);
      } else {
        aimCtrl?.setHandAim(false);
      }

      if (st.fireThrowPulse) {
        if (spells.selected !== 0) spells.select(0);
        releaseSource('gesture');
        notify(`🔥 炎星火球發射（${aimCtrl?.range.toFixed(0) ?? 18}m）！`);
        camGesture = 'NONE';
        lastCamSpell = -1;
        return;
      }

      const g = st.gesture;
      camGesture = g;
      const dxAim = st.aimX - lastAimX;
      const dyAim = st.aimY - lastAimY;
      lastAimX = st.aimX;
      lastAimY = st.aimY;

      if (g === 'THREE' && cleave?.locked) {
        cleave.steer(dxAim * 1.45, -dyAim * 1.35);
      } else if (st.handCount > 0) {
        // Gentle edge-pan camera turn when hand approaches left/right/top/bottom edges of sensor!
        const edge = (v) => (Math.abs(v) < 0.42 ? 0 : Math.sign(v) * (Math.abs(v) - 0.42));
        walker.targetYaw -= edge(st.aimX) * 0.048;
        walker.targetPitch = Math.max(-1.1, Math.min(1.1, walker.targetPitch - edge(st.aimY) * 0.032));
      }

      if (g === 'NONE') {
        if (cleaveArmedByHand) { cleaveArmedByHand = false; releaseSource('gesture'); }
        else if (heldSources.has('gesture')) releaseSource('gesture');
        if (lastCamSpell === 7 && time && time.phase !== 'idle') time.end();
        lastCamSpell = -1;
        return;
      }

      const targetId = st.spellId;
      if (targetId < 0) return;

      if (spells.selected !== targetId) {
        releaseSource('gesture');
        spells.select(targetId);
        const s = pages[targetId];
        notify(`${s.icon} ${s.name}`);
      }

      if (g === 'THREE') {
        if (!cleaveArmedByHand) {
          cleaveArmedByHand = true;
          spells.press();
          setTimeout(() => {
            if (cleaveArmedByHand && cleave?.phase === 'aim') {
              spells.release();
              setTimeout(() => { if (cleaveArmedByHand) pressSource('gesture'); }, 55);
            }
          }, 55);
        }
      } else if (g === 'OPEN_PALM') {
        const now = performance.now();
        if (!heldSources.has('gesture') && now - windPulseAt > 650) {
          pressSource('gesture');
          windPulseAt = now;
        } else if (heldSources.has('gesture') && (now - windPulseAt > 480 || Math.hypot(st.velX, st.velY) > 2.2)) {
          releaseSource('gesture');
          windPulseAt = now;
        }
      } else {
        if (!heldSources.has('gesture')) pressSource('gesture');
      }
      lastCamSpell = targetId;
    },
  });

  let lastSel = -1;
  return function updateAtlas(chargeVal = 0) {
    const sel = spells.selected;
    if (sel !== lastSel) {
      lastSel = sel;
      dockButtons.forEach((b, i) => b.classList.toggle('on', i === sel));
    }
    const activeBtn = dockButtons[sel];
    if (activeBtn) {
      const bar = activeBtn.querySelector('.g-bar i');
      if (bar) bar.style.width = `${Math.round(Math.min(1, Math.max(0, chargeVal)) * 100)}%`;
    }

    const meters = aimCtrl ? aimCtrl.range : 18;
    gestureCtrl.setVisualState(chargeVal, meters);

    if (rangeHudEl) {
      rangeHudEl.textContent = `🎯 施法距離 ${meters.toFixed(1)} m`;
      rangeHudEl.style.setProperty('--p', `${Math.round((aimCtrl?.normalized ?? 0.3) * 100)}%`);
    }

    const s = pages[sel] || GESTURE_SPELLS[0];
    firstHands.setSpellState({
      spellId: sel,
      gesture: firstHands.active ? camGesture : s.gesture,
      charge: chargeVal,
      casting: Boolean(spells.cast.active || heldSources.size > 0),
    });

    if (statusEl && statusStamp && performance.now() - statusStamp > 3400) {
      statusEl.textContent = '';
      statusStamp = 0;
    }
    const posEl = document.querySelector('#position');
    if (posEl) posEl.textContent = `${Math.round(walker.feet.x)} / ${Math.round(walker.feet.z)} m`;
    if (castBtn) castBtn.textContent = `${s.icon} ${s.name} · 施法`;
  };
}
