/* ============================================================================
   Andy Wang Studio — Official Reusable Cat Opening Animation Bumper
   Drop-in standalone module for Peanut Butter Raccoon & future web projects.

   Quick Usage (Programmatic):
     <script src="./assets/studio-intro/andy-wang-studio-intro.js"></script>
     <script>
       AndyWangStudioIntro.play({
         subtitle: 'Peanut Butter Raccoon · Golden Sunflower TH002',
         tabbySrc: './assets/studio-tabby.gif',
         duration: 4800,
         onComplete: ({ skipped, userInteracted }) => {
           // Start BGM or reveal interactive experience
         }
       });
     </script>

   Zero-JS Auto-Play Usage (HTML data attributes):
     <script
       src="./assets/studio-intro/andy-wang-studio-intro.js"
       data-auto="true"
       data-subtitle="Peanut Butter Raccoon · Interactive Showcase"
       data-tabby="./assets/studio-tabby.gif">
     </script>
   ============================================================================ */
(function (global) {
  'use strict';

  const STAGE_PNG_DATA_URI =
    'data:image/png;base64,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';

  const SCOOTER_PNG_DATA_URI =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAeCAYAAACv1gdQAAACC0lEQVR42mNkIBOUbV/xH5t4l2cEIwOVACO5DgtQ08AQ33DrBlUdyEitEKNFCDLRwmGkqqWK4+gNSAp68/QskkPj5MxpZEcvCyEF1xZmwB20QMyOIeHVAQZZLWWsas3ytzEwMDAwnJroxfDs6BkG9YKVjHSL1oRXB0gy/OaE8P83J4T/p1nIkQJOTfTC6UgGBgaSQxKn4xan+/+PnbmRomihNFoZ/z9cQDDYrx84gcLHlebQAa9pKSMDAwPD+uO74XYEWroyUjVazx57zsDAwMBgbCXJwMDAwPD42l0Uea34GYw0K0ruzoj7z8DAwCBpb8PAwMDA8PzgEbiCY+c/YmiCOZIUx8FCj5SQI6sQhoUkrQFBx6GHEgzIiQnhdeSX7VVY0/KfZwv+o2Oi0hxydBLjwMAAbaIcBYtSlaVzGBiqPMmrvr4eaCG5wPz//RuGGI9nGyO641SWzkFRozuFcDFDseOQHYnuKAYGBobLOfhrCHyOxJB4MTOVJAdKpM/GaTghhxFyIEqa2xEb9P/CkbeDpslE0/bcnegUotThCmFG9JAj1uLvWZlEqUPPCKREL9a4ltQ0+s/AwMBQ314BF2us7IAUN9fPYdSXhBynO2UlIzFmEswQ6IasX76ZITDSlyjDcAFyzRzUfYih18EhJ32QGrVkpTlkg7ABSh1HipmMxBpIrqPoYeaAAAD3yPS+a7y5WgAAAABJRU5ErkJggg==';

  const STYLE_ID = 'andy-wang-studio-intro-style';
  const OVERLAY_ID = 'studio-intro';

  const INTRO_CSS = `
#${OVERLAY_ID} {
  --studio-motion-duration: 4.8s;
  --stage-width: min(90vw, 32rem, 102vh);
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: grid;
  grid-template-columns: var(--stage-width);
  grid-template-rows: auto auto auto;
  justify-content: center;
  align-content: center;
  justify-items: center;
  row-gap: 0.5rem;
  background: radial-gradient(ellipse at 50% 48%, #33444a 0%, #1c3038 45%, #131f29 85%);
  transition: opacity 0.48s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.48s cubic-bezier(0.22, 1, 0.36, 1);
  overflow: hidden;
  font-family: system-ui, -apple-system, "PingFang TC", "Microsoft JhengHei", sans-serif;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
#${OVERLAY_ID}::before {
  content: "";
  inset: 0;
  position: absolute;
  background-image: radial-gradient(#d5f3ad2a 1px, transparent 1px);
  background-size: 23px 23px;
  mask-image: radial-gradient(ellipse at center, #000, transparent 71%);
  -webkit-mask-image: radial-gradient(ellipse at center, #000, transparent 71%);
  opacity: 0.45;
  pointer-events: none;
}
#${OVERLAY_ID}.ended {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}
#${OVERLAY_ID} .studio-stage {
  width: var(--stage-width);
  aspect-ratio: 260 / 88;
  background: url("${STAGE_PNG_DATA_URI}") center/100% 100% no-repeat;
  image-rendering: pixelated;
  position: relative;
  grid-area: 1 / 1;
}
#${OVERLAY_ID} .studio-tabby {
  image-rendering: pixelated;
  object-fit: contain;
}
#${OVERLAY_ID} .studio-stage + .studio-tabby {
  grid-area: 1 / 1;
  align-self: end;
  position: relative;
  width: calc(var(--stage-width) * 0.22);
  height: auto;
  transform: translate(-7%, -26%);
  pointer-events: none;
}
#${OVERLAY_ID} .studio-scooter {
  position: absolute;
  width: 15%;
  aspect-ratio: 39 / 30;
  left: 12%;
  bottom: 13%;
  background: url("${SCOOTER_PNG_DATA_URI}") center/contain no-repeat;
  animation: aws-studio-delivery var(--studio-motion-duration) cubic-bezier(0.27, 0.57, 0.38, 1) both;
}
#${OVERLAY_ID} .studio-receipt {
  position: absolute;
  left: 38%;
  bottom: 42%;
  width: 2.5%;
  aspect-ratio: 3 / 4;
  background: repeating-linear-gradient(#a78e75 0 1px, transparent 1px 3px) center 58%/58% 50% no-repeat, #ffe9ba;
  border-bottom: 2px dotted #b49874;
  animation: aws-studio-bill var(--studio-motion-duration) ease-out both;
}
#${OVERLAY_ID} .intro-name {
  color: #f8faee;
  font-weight: 900;
  font-size: clamp(30px, 6vw, 62px);
  letter-spacing: -0.06em;
  white-space: nowrap;
  text-align: center;
  position: relative;
  margin-top: 7px;
  animation: aws-name-in 0.95s 1.35s both;
}
#${OVERLAY_ID} .intro-name em {
  color: #ffb752;
  font-style: normal;
  font-size: 0.62em;
  letter-spacing: 0.045em;
}
#${OVERLAY_ID} .intro-subtitle {
  color: rgba(244, 240, 228, 0.76);
  font-size: clamp(11px, 2.8vw, 13px);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-align: center;
  padding: 0 16px;
  margin-top: 2px;
  animation: aws-name-in 0.8s 1.75s both;
}
#${OVERLAY_ID} .intro-skip {
  position: absolute;
  right: max(16px, env(safe-area-inset-right));
  bottom: max(16px, env(safe-area-inset-bottom));
  border: 1px solid #726584;
  background: #272540;
  color: #ede3f2;
  padding: 8px 14px;
  min-height: 40px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease, transform 0.18s ease;
}
#${OVERLAY_ID} .intro-skip:hover {
  background: #353257;
  border-color: #9e8cb8;
  transform: translateY(-1px);
}
#${OVERLAY_ID} .intro-skip:active {
  transform: scale(0.96);
}
#${OVERLAY_ID} .intro-skip svg {
  width: 15px !important;
  height: 15px !important;
  flex-shrink: 0;
}
@keyframes aws-name-in {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes aws-studio-delivery {
  0% { transform: translateX(-150%); }
  35% { transform: translateX(15%) rotate(-5deg); }
  60% { transform: translateX(70%); }
  100% { transform: translateX(92%); }
}
@keyframes aws-studio-bill {
  0%, 20% { opacity: 0; transform: translate(-460%, 170%) rotate(9deg); }
  35% { opacity: 1; transform: translate(-160%, -90%) rotate(-26deg); }
  60% { transform: translate(96%, -185%) rotate(30deg); }
  100% { transform: translate(250%, 45%) rotate(-13deg); }
}
@media (prefers-reduced-motion: reduce) {
  #${OVERLAY_ID} .studio-scooter,
  #${OVERLAY_ID} .studio-receipt,
  #${OVERLAY_ID} .intro-name,
  #${OVERLAY_ID} .intro-subtitle {
    animation-duration: 1ms !important;
    animation-delay: 0s !important;
  }
}
`;

  let introEl = null;
  let introTimer = null;
  let currentOpts = {};
  let userInteracted = false;
  let completedOnce = false;

  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = INTRO_CSS;
    document.head.appendChild(style);
  }

  // Authentic Andy Wang Studio Chime Synth (C6 E6 G6 C7)
  function playChime() {
    try {
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const notes = [1046.5, 1318.5, 1567.98, 2093.0];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.085);
        gain.gain.setValueAtTime(0.0001, now + i * 0.085);
        gain.gain.exponentialRampToValueAtTime(0.11 / (1 + i * 0.15), now + i * 0.085 + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.085 + 0.72);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.085);
        osc.stop(now + i * 0.085 + 0.76);
      });
    } catch (_) {
      // Silently ignore autoplay constraints
    }
  }

  function ensureOverlay(opts) {
    ensureStyles();
    let el = document.getElementById(OVERLAY_ID);
    if (!el) {
      el = document.createElement('div');
      el.id = OVERLAY_ID;
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      el.setAttribute('aria-label', opts.ariaLabel || 'Andy Wang Studio 開場動畫');
      el.innerHTML = `
        <div class="studio-stage" aria-hidden="true">
          <i class="studio-scooter"></i>
          <i class="studio-receipt"></i>
        </div>
        <img
          class="studio-tabby"
          width="172"
          height="112"
          alt="Andy Wang Studio 正在舔爪的胖橘貓"
        >
        <div class="intro-name">Andy Wang <em>Studio</em></div>
        <div class="intro-subtitle"></div>
        <button id="skip-intro" class="intro-skip" type="button">
          <span id="skip-intro-text"></span>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
            <path d="m5 5 10 7-10 7zM18 5v14"/>
          </svg>
        </button>
      `;
      document.body.prepend(el);

      const skipBtn = el.querySelector('#skip-intro');
      skipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        userInteracted = true;
        if (typeof currentOpts.onUserGesture === 'function') currentOpts.onUserGesture();
        dismiss(true, true);
      });

      // Clicking anywhere on the stage also unlocks audio gestures cleanly
      el.addEventListener('pointerdown', () => {
        userInteracted = true;
        if (typeof currentOpts.onUserGesture === 'function') currentOpts.onUserGesture();
      }, { passive: true });
    }

    const tabby = el.querySelector('.studio-tabby');
    tabby.src = opts.tabbySrc || './assets/studio-tabby.gif';

    const sub = el.querySelector('.intro-subtitle');
    sub.textContent = opts.subtitle || 'Peanut Butter Raccoon · Interactive Showcase';

    const skipTxt = el.querySelector('#skip-intro-text');
    skipTxt.textContent = opts.skipText || (opts.lang === 'en' ? 'Skip Intro & Play Chime' : '略過開場並播放鈴聲');

    const motionSec = ((opts.duration || 4800) / 1000).toFixed(2) + 's';
    el.style.setProperty('--studio-motion-duration', motionSec);

    introEl = el;
    return el;
  }

  function dismiss(withChime = false, skipped = false) {
    if (!introEl || introEl.classList.contains('ended')) return;
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    if (withChime) playChime();
    introEl.classList.add('ended');
    introEl.setAttribute('aria-hidden', 'true');
    if (!completedOnce) {
      completedOnce = true;
      if (typeof currentOpts.onComplete === 'function') {
        currentOpts.onComplete({ skipped, userInteracted });
      }
    }
  }

  function play(options = {}) {
    currentOpts = Object.assign({
      subtitle: 'Peanut Butter Raccoon · Interactive Showcase',
      tabbySrc: './assets/studio-tabby.gif',
      skipText: '',
      lang: 'zh',
      duration: 4800,
      autoDismissDelay: 5000,
      onStart: null,
      onUserGesture: null,
      onComplete: null
    }, options);

    userInteracted = false;
    completedOnce = false;
    const el = ensureOverlay(currentOpts);

    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }

    // Restart CSS keyframe animations cleanly on replay
    const animated = el.querySelectorAll('.studio-scooter, .studio-receipt, .intro-name, .intro-subtitle');
    animated.forEach((node) => {
      node.style.animation = 'none';
      void node.offsetWidth;
      node.style.animation = '';
    });

    el.classList.remove('ended');
    el.removeAttribute('aria-hidden');

    if (typeof currentOpts.onStart === 'function') currentOpts.onStart();

    const waitMs = currentOpts.autoDismissDelay || (currentOpts.duration + 200);
    introTimer = setTimeout(() => dismiss(false, false), waitMs);
  }

  function setLanguage(lang) {
    if (!introEl) return;
    const skipTxt = introEl.querySelector('#skip-intro-text');
    if (skipTxt) {
      skipTxt.textContent = lang === 'en' ? 'Skip Intro & Play Chime' : '略過開場並播放鈴聲';
    }
    introEl.setAttribute('aria-label', lang === 'en' ? 'Andy Wang Studio Opening Animation' : 'Andy Wang Studio 開場動畫');
  }

  const API = {
    play,
    replay: () => play(currentOpts),
    dismiss,
    playChime,
    setLanguage,
    isVisible: () => Boolean(introEl && !introEl.classList.contains('ended'))
  };

  global.AndyWangStudioIntro = API;

  // Optional zero-JS auto-start via <script data-auto="true" ...>
  const me = document.currentScript;
  if (me && me.dataset && me.dataset.auto === 'true') {
    const startAuto = () => play({
      subtitle: me.dataset.subtitle || 'Peanut Butter Raccoon · Interactive Showcase',
      tabbySrc: me.dataset.tabby || './assets/studio-tabby.gif',
      skipText: me.dataset.skipText || '',
      duration: Number(me.dataset.duration) || 4800,
      autoDismissDelay: Number(me.dataset.delay) || 5000
    });
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', startAuto, { once: true });
    } else {
      startAuto();
    }
  }
})(window);
