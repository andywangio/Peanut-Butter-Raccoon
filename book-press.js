(() => {
  'use strict';

  const API = window.AWS_PORTFOLIO;
  const THREE = window.THREE;
  if (!API || !THREE) return;

  const WORKS = API.works || [];
  const CATEGORIES = API.categories || [];
  const SPREADS_PER_BOOK = 4; // 00·01, 02·03, 04·05, 06·07 (8 crisp concise pages per book)

  /* ========================================================================
     1. 13 Bespoke Stripe Press Color & Hardcover Material Themes (One per Work)
     ======================================================================== */
  const BOOK_THEMES = {
    'taiwan-town': {
      surfaceBg: '#E2E2E2', surfaceFg: '#504F4F', surfaceStrong: '#1f201f',
      washA: 'rgba(182, 192, 188, 0.20)', washB: 'rgba(62, 74, 78, 0.56)',
      coverBg: '#1c323a', coverBg2: '#102128', coverInk: '#f4eed8', coverFoil: '#efc470',
      spineBg: '#16282f', spineInk: '#efc470', ribbon: '#c74d56', lightTint: '#fff4dc',
      cloth: 'Wibalin Slate Teal', clothZh: '深青灰布面精裝'
    },
    'japanese-town': {
      surfaceBg: '#4D1A28', surfaceFg: '#EBADCB', surfaceStrong: '#ffe2f0',
      washA: 'rgba(164, 96, 122, 0.24)', washB: 'rgba(54, 18, 30, 0.66)',
      coverBg: '#642031', coverBg2: '#3c111d', coverInk: '#fbe9f1', coverFoil: '#f6c78c',
      spineBg: '#4d1826', spineInk: '#f6c78c', ribbon: '#e6a855', lightTint: '#ffe8dc',
      cloth: 'Burgundy Linen', clothZh: '酒紅麻布精裝'
    },
    'lunch-run': {
      surfaceBg: '#143199', surfaceFg: '#d6e0ff', surfaceStrong: '#ffffff',
      washA: 'rgba(84, 118, 224, 0.24)', washB: 'rgba(14, 30, 108, 0.68)',
      coverBg: '#1b2c7c', coverBg2: '#0f184a', coverInk: '#f0f4ff', coverFoil: '#ffbe55',
      spineBg: '#132161', spineInk: '#ffbe55', ribbon: '#ff5d6c', lightTint: '#e6efff',
      cloth: 'Cobalt Press Buckram', clothZh: '鈷藍典藏布面'
    },
    'marionette': {
      surfaceBg: '#292432', surfaceFg: '#DBC895', surfaceStrong: '#f7eac2',
      washA: 'rgba(110, 96, 134, 0.22)', washB: 'rgba(28, 22, 38, 0.72)',
      coverBg: '#231e2c', coverBg2: '#131018', coverInk: '#f2e4bd', coverFoil: '#e5be67',
      spineBg: '#1b1723', spineInk: '#e5be67', ribbon: '#d99a4e', lightTint: '#fff0d2',
      cloth: 'Obsidian Velvet Cloth', clothZh: '暮紫絨布精裝'
    },
    'mount-fuji': {
      surfaceBg: '#e2e9f0', surfaceFg: '#2c343d', surfaceStrong: '#14191f',
      washA: 'rgba(202, 218, 234, 0.24)', washB: 'rgba(72, 92, 116, 0.54)',
      coverBg: '#233b59', coverBg2: '#15263b', coverInk: '#f2f6fb', coverFoil: '#d8e4f2',
      spineBg: '#1b2f47', spineInk: '#e6eef7', ribbon: '#cf534b', lightTint: '#eef5ff',
      cloth: 'Alpine Indigo Weave', clothZh: '富士靛青織布'
    },
    'onsen-station': {
      surfaceBg: '#442C25', surfaceFg: '#E99B62', surfaceStrong: '#ffd3ad',
      washA: 'rgba(162, 104, 72, 0.24)', washB: 'rgba(46, 26, 20, 0.70)',
      coverBg: '#4f3126', coverBg2: '#2e1b14', coverInk: '#fae8d4', coverFoil: '#f3b770',
      spineBg: '#3c241b', spineInk: '#f3b770', ribbon: '#d96e3b', lightTint: '#ffe8cc',
      cloth: 'Hinoki Cedar Cloth', clothZh: '檜木茶褐精裝'
    },
    'rainy-street': {
      surfaceBg: '#0d121f', surfaceFg: '#CBD2DD', surfaceStrong: '#f3f7ff',
      washA: 'rgba(64, 92, 134, 0.24)', washB: 'rgba(8, 12, 22, 0.78)',
      coverBg: '#152033', coverBg2: '#0b111c', coverInk: '#dce6f5', coverFoil: '#67d8e6',
      spineBg: '#101827', spineInk: '#67d8e6', ribbon: '#48c3d4', lightTint: '#ddf2ff',
      cloth: 'Midnight Rain Linen', clothZh: '雨夜深靛布面'
    },
    'fishing-port': {
      surfaceBg: '#96DCED', surfaceFg: '#24343c', surfaceStrong: '#101b21',
      washA: 'rgba(168, 224, 238, 0.24)', washB: 'rgba(46, 98, 118, 0.56)',
      coverBg: '#1e4a5f', coverBg2: '#112f3e', coverInk: '#eef9fc', coverFoil: '#ffd98a',
      spineBg: '#163a4b', spineInk: '#ffd98a', ribbon: '#eb6c4e', lightTint: '#edfaff',
      cloth: 'Harbor Canvas', clothZh: '潮汐港灣帆布'
    },
    'oneirium': {
      surfaceBg: '#303328', surfaceFg: '#F5C65B', surfaceStrong: '#ffe59c',
      washA: 'rgba(122, 132, 92, 0.22)', washB: 'rgba(32, 36, 24, 0.72)',
      coverBg: '#27382b', coverBg2: '#162219', coverInk: '#f6edd1', coverFoil: '#f5c65b',
      spineBg: '#1e2c21', spineInk: '#f5c65b', ribbon: '#e2a93c', lightTint: '#fff5d1',
      cloth: 'Verdant Grimoire Cloth', clothZh: '森野金箔精裝'
    },
    'christmas-tree': {
      surfaceBg: '#18185E', surfaceFg: '#D8CA8C', surfaceStrong: '#fff4c4',
      washA: 'rgba(92, 94, 182, 0.24)', washB: 'rgba(16, 16, 68, 0.72)',
      coverBg: '#6b1c26', coverBg2: '#3f0f15', coverInk: '#fbf2d6', coverFoil: '#f1cc74',
      spineBg: '#51141c', spineInk: '#f1cc74', ribbon: '#e9bd5c', lightTint: '#fff0d4',
      cloth: 'Holiday Crimson Cloth', clothZh: '冬夜緋紅典藏'
    },
    'ghibli-valley': {
      surfaceBg: '#93935F', surfaceFg: '#24251d', surfaceStrong: '#12130e',
      washA: 'rgba(166, 170, 120, 0.24)', washB: 'rgba(66, 70, 44, 0.58)',
      coverBg: '#3f4c34', coverBg2: '#252f1e', coverInk: '#f4f0dc', coverFoil: '#e2d291',
      spineBg: '#313c28', spineInk: '#e2d291', ribbon: '#c76846', lightTint: '#f9f6dc',
      cloth: 'Botanical Moss Linen', clothZh: '山谷苔綠麻布'
    },
    'howl-castle': {
      surfaceBg: '#6E665B', surfaceFg: '#F3DFAC', surfaceStrong: '#fff4d4',
      washA: 'rgba(154, 142, 126, 0.22)', washB: 'rgba(62, 54, 46, 0.66)',
      coverBg: '#463f38', coverBg2: '#27231e', coverInk: '#f5ead0', coverFoil: '#e8b96a',
      spineBg: '#352f2a', spineInk: '#e8b96a', ribbon: '#cc5c47', lightTint: '#ffefd6',
      cloth: 'Steampunk Bronze Cloth', clothZh: '蒸氣銅褐布面'
    },
    'valley-assets': {
      surfaceBg: '#222222', surfaceFg: '#FF7066', surfaceStrong: '#ffa8a1',
      washA: 'rgba(104, 72, 72, 0.22)', washB: 'rgba(18, 18, 18, 0.76)',
      coverBg: '#1e1f22', coverBg2: '#111214', coverInk: '#f5f2ed', coverFoil: '#ff6d62',
      spineBg: '#161719', spineInk: '#ff6d62', ribbon: '#ff5c52', lightTint: '#ffece8',
      cloth: 'Archival Monolith', clothZh: '建築檔案黑布'
    }
  };

  function themeFor(work) {
    return BOOK_THEMES[work.id] || BOOK_THEMES['taiwan-town'];
  }

  function hexToRgb(hex) {
    const clean = String(hex).replace('#', '');
    const n = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function rgba(hex, a) {
    const c = hexToRgb(hex);
    return `rgba(${c.r}, ${c.g}, ${c.b}, ${a})`;
  }

  function isLightColor(hex) {
    const c = hexToRgb(hex);
    return (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) > 145;
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ========================================================================
     2. DOM References & Reader State
     ======================================================================== */
  const dom = {
    reader: document.getElementById('stripe-book-reader'),
    body: document.getElementById('sp-body'),
    btnWorks: document.getElementById('sp-btn-works'),
    worksCount: document.getElementById('sp-works-count-label'),
    btnLang: document.getElementById('sp-btn-lang'),
    langCode: document.getElementById('sp-lang-code'),
    subbarTag: document.getElementById('sp-subbar-tag'),
    btnReturn: document.getElementById('sp-btn-return'),
    btnReturnMobile: document.getElementById('sp-btn-return-mobile'),
    returnDesktop: document.getElementById('sp-return-desktop'),
    returnMobile: document.getElementById('sp-return-mobile'),
    btnTheme: document.getElementById('sp-btn-theme'),
    iconMoon: document.getElementById('sp-icon-moon'),
    iconSun: document.getElementById('sp-icon-sun'),
    titleCarousel: document.getElementById('sp-title-carousel'),
    titleTrack: document.getElementById('sp-title-track'),
    backdropCard: document.getElementById('sp-backdrop-card'),
    backdropA: document.getElementById('sp-backdrop-art-a'),
    backdropB: document.getElementById('sp-backdrop-art-b'),
    canvas: document.getElementById('sp-webgl-canvas'),
    floatMag: document.getElementById('sp-float-mag'),
    peekOpen: document.getElementById('sp-peek-open'),
    peekOpenLabel: document.getElementById('sp-peek-open-label'),
    gestureHintText: document.getElementById('sp-gesture-hint-text'),
    scrollRail: document.getElementById('sp-scroll-rail'),
    bookPrev: document.getElementById('sp-book-prev'),
    bookNext: document.getElementById('sp-book-next'),
    bookCounterBtn: document.getElementById('sp-book-counter-btn'),
    bookNum: document.getElementById('sp-book-num'),
    bookTotal: document.getElementById('sp-book-total'),
    btnOpenBook: document.getElementById('sp-btn-open-book'),
    btnOpenBookLabel: document.getElementById('sp-btn-open-book-label'),
    btnFlick: document.getElementById('sp-btn-flick'),
    btnFlickLabel: document.getElementById('sp-btn-flick-label'),
    barLaunch: document.getElementById('sp-bar-launch'),
    barLaunchLabel: document.getElementById('sp-bar-launch-label'),
    prevPage: document.getElementById('sp-prev'),
    nextPage: document.getElementById('sp-next'),
    spreadLink: document.getElementById('sp-spread-link'),
    folioLeft: document.getElementById('sp-folio-left'),
    folioRight: document.getElementById('sp-folio-right'),
    btnMag: document.getElementById('sp-btn-mag'),
    hlPink: document.getElementById('sp-hl-pink'),
    hlYellow: document.getElementById('sp-hl-yellow'),
    closeBook: document.getElementById('sp-close-book'),
    msCol: document.getElementById('sp-manuscript-col'),
    msKicker: document.getElementById('sp-ms-kicker'),
    msTitle: document.getElementById('sp-ms-title'),
    msByline: document.getElementById('sp-ms-byline'),
    msDescLabel: document.getElementById('sp-ms-desc-label'),
    msDesc: document.getElementById('sp-ms-desc'),
    msTags: document.getElementById('sp-ms-tags'),
    msActions: document.getElementById('sp-ms-actions'),
    msColophon: document.getElementById('sp-ms-colophon-grid'),
    indexDrawer: document.getElementById('sp-index-drawer'),
    indexHeading: document.getElementById('sp-index-heading'),
    indexClose: document.getElementById('sp-index-close'),
    indexList: document.getElementById('sp-index-list'),
    tourToggle: document.getElementById('sp-tour-toggle'),
    tourIcon: document.getElementById('sp-tour-icon'),
    transportTitle: document.getElementById('sp-transport-title'),
    copyToast: document.getElementById('sp-copy-toast'),
    btnIndex: document.getElementById('sp-btn-index')
  };

  if (!dom.reader || !dom.canvas) return;

  const st = {
    overlayOpen: false,
    bookIndex: 0,
    mode: 'closed', // 'closed' | 'opening' | 'open' | 'closing'
    spreadIndex: 0, // 0..SPREADS_PER_BOOK - 1 (inside current book)
    mobileSide: 'left', // 'left' | 'right' for mobile single-page framing
    nightOverride: false,
    zoom: false,
    highlighter: 'none', // 'none' | 'pink' | 'yellow'
    highlights: Object.create(null), // key: `${bookId}:${pageNum}:${regionId}` -> 'pink'|'yellow'
    indexOpen: false,
    backdropSlot: 'a',
    tourTimer: null,
    copyTimer: null,

    // 3D Closed Book Physics
    rotY: -0.34,
    rotX: 0.08,
    velY: 0,
    velX: 0,
    dragging: false,
    dragAxis: null,
    coverPeek: 0,
    coverPeekVel: 0,
    flickCooldown: 0,

    // Scroll-between-books Transition State
    wheelAccum: 0,
    wheelTimer: null,
    scrollHintOffset: 0,
    bookSwitch: null, // { fromIdx, toIdx, dir, startTime, duration, swapped }

    // Open / Close Choreography
    openAnim: null, // { dir: 1|-1, startTime, duration }

    // 3D Curved Page Turn State
    pageTurn: null, // { fromSpread, toSpread, dir, startTime, duration }

    // Render loop activity control
    rafId: null,
    lastFrameTime: 0,
    activeUntil: 0
  };

  function isMobileLayout() {
    return window.innerWidth <= 900;
  }

  function wake(ms = 1400) {
    st.activeUntil = Math.max(st.activeUntil, performance.now() + ms);
    if (st.overlayOpen && !st.rafId) {
      st.lastFrameTime = performance.now();
      st.rafId = requestAnimationFrame(tick);
    }
  }

  /* ========================================================================
     3. Audio Synthesis (Subtle Paper Flutter & Page Turn Rustle)
     ======================================================================== */
  let sharedAudioCtx = null;

  function getAudioCtx() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
      if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume().catch(() => {});
      return sharedAudioCtx;
    } catch (_) {
      return null;
    }
  }

  function playPaperSfx(kind) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const dur = kind === 'flutter' ? 0.11 : kind === 'open' ? 0.24 : 0.19;
      const len = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const u = i / len;
        const env = Math.sin(u * Math.PI) * (kind === 'flutter' ? (0.65 + 0.35 * Math.sin(u * 38)) : 1);
        ch[i] = (Math.random() * 2 - 1) * env * 0.22;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(kind === 'flutter' ? 1950 : 1380, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(kind === 'flutter' ? 980 : 540, ctx.currentTime + dur);
      filter.Q.value = kind === 'flutter' ? 1.8 : 1.25;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(kind === 'flutter' ? 0.08 : 0.14, ctx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
      src.stop(ctx.currentTime + dur + 0.02);
    } catch (_) {}
  }

  /* ========================================================================
     4. Image Preloader & Texture Caches (Covers, Spines, Pages)
     ======================================================================== */
  const imgCache = Object.create(null);
  const coverTexCache = Object.create(null);
  const pageTexCache = Object.create(null);
  const pageHitRegions = Object.create(null); // `${workId}:${pageNum}` -> array of { id, type, u0, v0, u1, v1, payload }

  function loadPreviewImg(src, onReady) {
    if (!src) return null;
    if (imgCache[src]) {
      const entry = imgCache[src];
      if (entry.loaded) return entry.img;
      if (onReady) entry.cbs.push(onReady);
      return null;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const entry = { img, loaded: false, failed: false, cbs: onReady ? [onReady] : [] };
    imgCache[src] = entry;
    img.onload = () => {
      entry.loaded = true;
      entry.cbs.forEach((fn) => fn(img));
      entry.cbs.length = 0;
    };
    img.onerror = () => {
      entry.failed = true;
      entry.cbs.length = 0;
    };
    img.src = src;
    return null;
  }

  function createClothBumpTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#808080';
    g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 4) {
      for (let x = 0; x < 256; x += 4) {
        const checker = ((x + y) / 4) % 2 === 0;
        g.fillStyle = checker ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.20)';
        g.fillRect(x, y, 2, 4);
        g.fillStyle = checker ? 'rgba(0,0,0,0.14)' : 'rgba(255,255,255,0.16)';
        g.fillRect(x + 2, y, 2, 2);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 9);
    return tex;
  }

  function createPageEdgeTexture(horizontal) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#ece6d2';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 256; i += 2) {
      const shade = 216 + Math.floor(Math.sin(i * 0.73) * 14 + Math.cos(i * 1.9) * 8);
      g.fillStyle = `rgb(${shade + 12}, ${shade + 6}, ${shade - 10})`;
      if (horizontal) g.fillRect(0, i, 256, 1.3);
      else g.fillRect(i, 0, 1.3, 256);
    }
    // Subtle organic shadow near the book edges
    const grad = horizontal
      ? g.createLinearGradient(0, 0, 256, 0)
      : g.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, 'rgba(32, 36, 30, 0.28)');
    grad.addColorStop(0.14, 'rgba(255, 255, 240, 0.05)');
    grad.addColorStop(0.86, 'rgba(255, 255, 240, 0.04)');
    grad.addColorStop(1, 'rgba(32, 36, 30, 0.24)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  function wrapLines(ctx, text, maxW, maxLines) {
    const str = String(text || '').trim();
    if (!str) return [];
    const lines = [];
    // Support both CJK character wrapping and space-delimited English words
    const hasSpaces = /\s/.test(str) && !/[\u4e00-\u9fff]/.test(str.slice(0, 18));
    const tokens = hasSpaces ? str.split(/\s+/) : Array.from(str);
    let cur = '';
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      const next = cur ? (hasSpaces ? `${cur} ${tok}` : cur + tok) : tok;
      if (ctx.measureText(next).width > maxW && cur) {
        lines.push(cur);
        cur = tok;
        if (maxLines && lines.length >= maxLines) {
          lines[lines.length - 1] = lines[lines.length - 1].replace(/.$/, '…');
          return lines;
        }
      } else {
        cur = next;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function drawCoverArt(ctx, img, x, y, w, h, radius) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
    ctx.clip();

    const iw = img.naturalWidth || img.width || 1;
    const ih = img.naturalHeight || img.height || 1;
    const scale = Math.max(w / iw, h / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    ctx.restore();
  }

  function buildCoverTextures(workIdx) {
    const work = WORKS[workIdx];
    const lang = API.getLang();
    const key = `${work.id}:${lang}`;
    if (coverTexCache[key]) return coverTexCache[key];

    const wt = API.workText(work);
    const th = themeFor(work);
    const edNo = pad2(workIdx + 1);

    // --- 1. FRONT COVER (1024 x 1480) ---
    const fc = document.createElement('canvas');
    fc.width = 1024;
    fc.height = 1480;
    const frontTex = new THREE.CanvasTexture(fc);
    frontTex.encoding = THREE.sRGBEncoding;
    frontTex.anisotropy = 8;

    function paintFront(photoImg) {
      const g = fc.getContext('2d');
      const bgGrad = g.createLinearGradient(0, 0, 1024, 1480);
      bgGrad.addColorStop(0, th.coverBg);
      bgGrad.addColorStop(1, th.coverBg2);
      g.fillStyle = bgGrad;
      g.fillRect(0, 0, 1024, 1480);

      // Subtle cloth weave diagonal micro-texture
      g.strokeStyle = 'rgba(255,255,255,0.035)';
      g.lineWidth = 1;
      for (let i = -1480; i < 1480; i += 14) {
        g.beginPath();
        g.moveTo(i, 0);
        g.lineTo(i + 1480, 1480);
        g.stroke();
      }

      // Spine hinge groove highlight on left side
      const groove = g.createLinearGradient(0, 0, 74, 0);
      groove.addColorStop(0, 'rgba(0,0,0,0.42)');
      groove.addColorStop(0.45, 'rgba(0,0,0,0.06)');
      groove.addColorStop(0.58, 'rgba(0,0,0,0.32)');
      groove.addColorStop(0.72, 'rgba(255,255,255,0.12)');
      groove.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = groove;
      g.fillRect(0, 0, 74, 1480);

      // Blind-debossed Swiss frame border
      g.strokeStyle = rgba(th.coverFoil, 0.45);
      g.lineWidth = 2.5;
      g.strokeRect(76, 68, 876, 1344);

      // Top metadata row
      g.fillStyle = th.coverFoil;
      g.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace';
      g.textAlign = 'left';
      g.fillText(`ANDY WANG PRESS`, 112, 128);
      g.textAlign = 'right';
      g.fillText(`EDITION ${edNo}`, 912, 128);

      // Hairline divider
      g.fillStyle = rgba(th.coverFoil, 0.42);
      g.fillRect(112, 150, 800, 2);

      // Book Title (Crisp Editorial Serif)
      g.fillStyle = th.coverInk;
      g.textAlign = 'left';
      const titleFontSize = lang === 'en' ? 68 : 74;
      g.font = `700 ${titleFontSize}px "Noto Serif TC", "Songti TC", Georgia, serif`;
      const titleLines = wrapLines(g, wt.shortTitle, 790, 2);
      let ty = 248;
      titleLines.forEach((line) => {
        g.fillText(line, 112, ty);
        ty += titleFontSize * 1.18;
      });

      // Concise Subtitle / Priority Label
      g.fillStyle = rgba(th.coverFoil, 0.92);
      g.font = 'italic 29px "Noto Serif TC", Georgia, serif';
      const subLines = wrapLines(g, wt.priorityLabel, 790, 1);
      g.fillText(subLines[0] || '', 112, ty + 14);

      // Framed Exhibition Art Plate (Center Hero of Hardcover)
      const plateX = 112;
      const plateY = 470;
      const plateW = 800;
      const plateH = 620;

      // Subtle recessed deboss shadow
      g.fillStyle = 'rgba(0,0,0,0.36)';
      g.fillRect(plateX - 5, plateY - 5, plateW + 10, plateH + 10);

      if (photoImg) {
        drawCoverArt(g, photoImg, plateX, plateY, plateW, plateH, 6);
        // Subtle painterly vignette on plate edges
        const vig = g.createLinearGradient(plateX, plateY, plateX, plateY + plateH);
        vig.addColorStop(0, 'rgba(0,0,0,0.12)');
        vig.addColorStop(0.5, 'rgba(0,0,0,0)');
        vig.addColorStop(1, 'rgba(0,0,0,0.24)');
        g.fillStyle = vig;
        g.fillRect(plateX, plateY, plateW, plateH);
      } else {
        const wipGrad = g.createRadialGradient(
          plateX + plateW / 2, plateY + plateH / 2, 40,
          plateX + plateW / 2, plateY + plateH / 2, 420
        );
        wipGrad.addColorStop(0, rgba(th.coverFoil, 0.25));
        wipGrad.addColorStop(1, 'rgba(10,12,16,0.92)');
        g.fillStyle = wipGrad;
        g.fillRect(plateX, plateY, plateW, plateH);
        g.font = '148px sans-serif';
        g.textAlign = 'center';
        g.fillText(work.emblem || '✦', plateX + plateW / 2, plateY + plateH / 2 + 44);
      }

      // Fine foil border around plate
      g.strokeStyle = rgba(th.coverFoil, 0.62);
      g.lineWidth = 2.5;
      g.strokeRect(plateX, plateY, plateW, plateH);

      // Bottom Publisher Colophon Block
      g.fillStyle = rgba(th.coverFoil, 0.42);
      g.fillRect(112, 1148, 800, 2);

      g.textAlign = 'left';
      g.fillStyle = th.coverInk;
      g.font = '500 24px ui-monospace, SFMono-Regular, Menlo, monospace';
      g.fillText(work.filename.slice(0, 34), 112, 1206);

      g.fillStyle = rgba(th.coverInk, 0.72);
      g.font = 'italic 28px "Noto Serif TC", Georgia, serif';
      g.fillText('+ by Andy Wang Studio +', 112, 1264);

      g.fillStyle = th.coverFoil;
      g.font = '600 21px ui-monospace, SFMono-Regular, Menlo, monospace';
      g.fillText('PEANUT BUTTER RACCOON ARCHIVE', 112, 1344);
      g.textAlign = 'right';
      g.fillText(wt.size, 912, 1344);

      frontTex.needsUpdate = true;
      wake(350);
    }

    const firstPhoto = work.photos && work.photos[0] ? work.photos[0].src : null;
    const loadedImg = loadPreviewImg(firstPhoto, (img) => paintFront(img));
    paintFront(loadedImg);

    // --- 2. SPINE (256 x 1480) ---
    const sc = document.createElement('canvas');
    sc.width = 256;
    sc.height = 1480;
    const sg = sc.getContext('2d');
    const spGrad = sg.createLinearGradient(0, 0, 256, 0);
    spGrad.addColorStop(0, rgba('#000000', 0.25));
    spGrad.addColorStop(0.25, th.spineBg);
    spGrad.addColorStop(0.5, th.coverBg);
    spGrad.addColorStop(0.78, th.spineBg);
    spGrad.addColorStop(1, rgba('#000000', 0.30));
    sg.fillStyle = th.spineBg;
    sg.fillRect(0, 0, 256, 1480);
    sg.fillStyle = spGrad;
    sg.fillRect(0, 0, 256, 1480);

    // Decorative foil spine ribs
    sg.fillStyle = rgba(th.spineInk, 0.75);
    sg.fillRect(28, 120, 200, 4);
    sg.fillRect(28, 136, 200, 2);
    sg.fillRect(28, 1324, 200, 2);
    sg.fillRect(28, 1340, 200, 4);

    // Edition number at top of spine
    sg.fillStyle = th.spineInk;
    sg.font = '700 32px ui-monospace, SFMono-Regular, Menlo, monospace';
    sg.textAlign = 'center';
    sg.fillText(edNo, 128, 86);

    // Rotated vertical book title along spine
    sg.save();
    sg.translate(128, 728);
    sg.rotate(Math.PI / 2);
    sg.fillStyle = th.coverInk;
    sg.font = '700 44px "Noto Serif TC", "Songti TC", Georgia, serif';
    sg.textAlign = 'center';
    sg.textBaseline = 'middle';
    const spineTitle = wt.shortTitle.length > 22 ? `${wt.shortTitle.slice(0, 21)}…` : wt.shortTitle;
    sg.fillText(spineTitle, 0, 0);
    sg.restore();

    // Publisher mark at bottom of spine
    sg.fillStyle = th.spineInk;
    sg.font = '700 28px ui-monospace, SFMono-Regular, Menlo, monospace';
    sg.textAlign = 'center';
    sg.fillText('AWP', 128, 1412);

    const spineTex = new THREE.CanvasTexture(sc);
    spineTex.encoding = THREE.sRGBEncoding;
    spineTex.anisotropy = 8;

    // --- 3. BACK COVER (1024 x 1480) ---
    const bc = document.createElement('canvas');
    bc.width = 1024;
    bc.height = 1480;
    const bg = bc.getContext('2d');
    const backGrad = bg.createLinearGradient(0, 0, 1024, 1480);
    backGrad.addColorStop(0, th.coverBg2);
    backGrad.addColorStop(1, th.coverBg);
    bg.fillStyle = backGrad;
    bg.fillRect(0, 0, 1024, 1480);

    bg.strokeStyle = rgba(th.coverFoil, 0.36);
    bg.lineWidth = 2.5;
    bg.strokeRect(76, 68, 876, 1344);

    bg.fillStyle = th.coverFoil;
    bg.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace';
    bg.textAlign = 'center';
    bg.fillText(`[ EDITION ${edNo} · ANDY WANG PRESS ]`, 512, 168);

    bg.fillStyle = th.coverInk;
    bg.font = '400 32px "Noto Serif TC", Georgia, serif';
    const blurbLines = wrapLines(bg, wt.summary, 720, 6);
    let by = 360;
    blurbLines.forEach((line) => {
      bg.fillText(line, 512, by);
      by += 54;
    });

    // Feature tags neatly spaced
    bg.fillStyle = rgba(th.coverFoil, 0.88);
    bg.font = '600 22px ui-monospace, SFMono-Regular, Menlo, monospace';
    bg.fillText(wt.tags.slice(0, 3).join('  ·  '), 512, by + 68);

    // ISBN-style monograph barcode at bottom right
    const barX = 636;
    const barY = 1196;
    bg.fillStyle = '#f4f2da';
    bg.fillRect(barX, barY, 260, 148);
    bg.fillStyle = '#181a18';
    for (let i = 0; i < 42; i++) {
      const w = (i * 7 + workIdx * 3) % 3 === 0 ? 4 : 2;
      bg.fillRect(barX + 18 + i * 5.3, barY + 18, w, 92);
    }
    bg.font = '600 17px ui-monospace, Menlo, monospace';
    bg.textAlign = 'center';
    bg.fillText(`ISBN 978-986-AWP-${edNo}`, barX + 130, barY + 132);

    bg.fillStyle = rgba(th.coverInk, 0.72);
    bg.textAlign = 'left';
    bg.font = '500 21px ui-monospace, Menlo, monospace';
    bg.fillText('ANDY WANG STUDIO', 128, 1260);
    bg.fillText(`UPDATED 12/26/2026`, 128, 1296);
    bg.fillText(lang === 'en' ? th.cloth : th.clothZh, 128, 1332);

    const backTex = new THREE.CanvasTexture(bc);
    backTex.encoding = THREE.sRGBEncoding;
    backTex.anisotropy = 8;

    const bundle = { frontTex, spineTex, backTex };
    coverTexCache[key] = bundle;
    return bundle;
  }

  /* ========================================================================
     5. Concise Book Page Canvas Renderer (1024 x 1440) + Highlighter Regions
     ======================================================================== */
  function paintPaperBase(g, W, H, isVerso) {
    g.fillStyle = '#f4f2da';
    g.fillRect(0, 0, W, H);

    // Delicate paper warmth gradient + authentic spine ambient shadow
    const grad = isVerso
      ? g.createLinearGradient(0, 0, W, 0)
      : g.createLinearGradient(W, 0, 0, 0);
    grad.addColorStop(0, 'rgba(66, 76, 68, 0.08)');
    grad.addColorStop(0.18, 'rgba(255, 253, 224, 0.14)');
    grad.addColorStop(0.76, 'rgba(176, 192, 180, 0.08)');
    grad.addColorStop(0.92, 'rgba(72, 92, 82, 0.24)');
    grad.addColorStop(1, 'rgba(24, 34, 30, 0.48)');
    g.fillStyle = grad;
    g.fillRect(0, 0, W, H);

    // Fine organic speckle texture
    g.fillStyle = 'rgba(42, 48, 40, 0.025)';
    for (let i = 0; i < 420; i++) {
      const px = ((i * 239) % W);
      const py = ((i * 397) % H);
      g.fillRect(px, py, 2, 2);
    }
  }

  function drawHighlightableParagraph(g, text, x, y, maxW, fontSize, lineH, regionId, regions, hlMap, maxLines) {
    g.font = `400 ${fontSize}px "Noto Serif TC", "Songti TC", Georgia, serif`;
    const lines = wrapLines(g, text, maxW, maxLines || 8);
    const totalH = lines.length * lineH;
    const hlColor = hlMap[regionId];

    if (hlColor === 'pink' || hlColor === 'yellow') {
      g.save();
      g.fillStyle = hlColor === 'pink' ? 'rgba(232, 76, 147, 0.30)' : 'rgba(238, 224, 48, 0.44)';
      lines.forEach((line, idx) => {
        const lw = Math.min(maxW, g.measureText(line).width + 12);
        const ly = y + idx * lineH - fontSize * 0.84;
        g.fillRect(x - 6, ly, lw, fontSize * 1.12);
      });
      g.restore();
    }

    g.fillStyle = '#1b201c';
    g.textAlign = 'left';
    lines.forEach((line, idx) => {
      g.fillText(line, x, y + idx * lineH);
    });

    regions.push({
      id: regionId,
      type: 'highlight',
      u0: Math.max(0, (x - 16) / 1024),
      u1: Math.min(1, (x + maxW + 16) / 1024),
      v0: Math.max(0, 1 - (y + totalH + 14) / 1440),
      v1: Math.min(1, 1 - (y - fontSize - 10) / 1440)
    });

    return y + totalH;
  }

  function getPageTexture(workIdx, pageNum, forceRedraw = false) {
    const work = WORKS[workIdx];
    const lang = API.getLang();
    const cacheKey = `${work.id}:${lang}:${pageNum}`;
    if (!forceRedraw && pageTexCache[cacheKey]) {
      return pageTexCache[cacheKey];
    }

    let entry = pageTexCache[cacheKey];
    if (!entry) {
      const c = document.createElement('canvas');
      c.width = 1024;
      c.height = 1440;
      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      tex.anisotropy = 8;
      entry = { canvas: c, tex };
      pageTexCache[cacheKey] = entry;
    }

    const wt = API.workText(work);
    const th = themeFor(work);
    const W = 1024;
    const H = 1440;
    const isVerso = pageNum % 2 === 0;
    const folio = pad2(pageNum);
    const edNo = pad2(workIdx + 1);
    const hlPrefix = `${work.id}:${pageNum}:`;
    const hlMap = Object.create(null);
    Object.keys(st.highlights).forEach((k) => {
      if (k.startsWith(hlPrefix)) hlMap[k.slice(hlPrefix.length)] = st.highlights[k];
    });

    const regions = [];
    pageHitRegions[`${work.id}:${pageNum}`] = regions;

    function paintPage(photoImg) {
      regions.length = 0;
      const g = entry.canvas.getContext('2d');
      paintPaperBase(g, W, H, isVerso);

      // Running Header & Folio (Exact Stripe Press proportions)
      const padL = isVerso ? 86 : 118;
      const padR = isVerso ? 118 : 86;
      const innerW = W - padL - padR;

      g.fillStyle = '#222723';
      g.font = '500 22px ui-monospace, SFMono-Regular, Menlo, monospace';
      if (isVerso) {
        g.textAlign = 'left';
        g.fillText(folio, padL, 96);
        g.fillStyle = 'rgba(26, 32, 28, 0.72)';
        g.fillRect(padL + 220, 88, innerW - 220, 2);
      } else {
        g.textAlign = 'right';
        g.fillText(folio, W - padR, 96);
        g.font = 'italic 23px "Noto Serif TC", Georgia, serif';
        g.textAlign = 'center';
        g.fillText(wt.shortTitle.slice(0, 28), padL + innerW / 2, 96);
      }

      // --- PAGE 00: Minimalist Edition Frontispiece (Verso) ---
      if (pageNum === 0) {
        g.fillStyle = '#2a302b';
        g.textAlign = 'left';
        g.font = '700 21px ui-monospace, SFMono-Regular, Menlo, monospace';
        g.fillText(`ANDY WANG PRESS`, padL, 260);
        g.fillStyle = 'rgba(26, 32, 28, 0.36)';
        g.fillRect(padL, 282, 260, 2);

        g.fillStyle = '#181c19';
        g.font = 'italic 30px "Noto Serif TC", Georgia, serif';
        g.fillText(lang === 'en' ? `Monograph No. ${edNo}` : `典藏冊次 第 ${edNo} 號`, padL, 344);

        // Concise bottom colophon block (generous book whitespace!)
        g.fillStyle = 'rgba(26, 32, 28, 0.42)';
        g.fillRect(padL, 1086, innerW, 2);
        g.fillStyle = '#333b35';
        g.font = '500 20px ui-monospace, SFMono-Regular, Menlo, monospace';
        g.fillText(`EDITION        ${edNo} / ${pad2(WORKS.length)}`, padL, 1146);
        g.fillText(`BINDING        ${lang === 'en' ? th.cloth : th.clothZh}`, padL, 1188);
        g.fillText(`ARCHIVE        ${work.filename}`, padL, 1230);
        g.fillText(`FORMAT         THREE.JS WEBGL · ${wt.size}`, padL, 1272);
        g.fillText(`UPDATED        12/26/2026`, padL, 1314);
      }

      // --- PAGE 01: Opening Title & Concise Overview (Recto) ---
      else if (pageNum === 1) {
        g.textAlign = 'center';
        g.fillStyle = '#2d342f';
        g.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
        g.fillText(`CHAPTER ${edNo}  ·  ${work.emblem || '✦'}`, padL + innerW / 2, 256);

        g.fillStyle = '#141715';
        g.font = '700 54px "Noto Serif TC", "Songti TC", Georgia, serif';
        const hLines = wrapLines(g, wt.title, innerW - 24, 3);
        let y = 344;
        hLines.forEach((line) => {
          g.fillText(line, padL + innerW / 2, y);
          y += 70;
        });

        g.fillStyle = '#3b433d';
        g.font = 'italic 28px "Noto Serif TC", Georgia, serif';
        g.fillText('+ by Andy Wang Studio +', padL + innerW / 2, y + 26);

        g.fillStyle = 'rgba(26, 32, 28, 0.45)';
        g.fillRect(padL + innerW / 2 - 90, y + 72, 180, 2);

        // Concise breathable overview paragraph (highlightable!)
        const nextY = drawHighlightableParagraph(
          g,
          wt.summary,
          padL + 24,
          y + 150,
          innerW - 48,
          31,
          56,
          'overview',
          regions,
          hlMap,
          7
        );

        // Subtle feature line at bottom
        g.fillStyle = '#3f4741';
        g.font = '500 21px ui-monospace, SFMono-Regular, Menlo, monospace';
        g.textAlign = 'center';
        g.fillText(wt.tags.slice(0, 3).join('  ·  '), padL + innerW / 2, Math.max(nextY + 86, 1268));
      }

      // --- PAGES 02, 04, 06: Asymmetric 2-Column Editorial Notes (Verso) ---
      else if (isVerso) {
        const hiIdx = Math.floor(pageNum / 2) - 1; // 0, 1, 2
        const roman = ['I', 'II', 'III'][hiIdx] || 'I';
        const noteText = wt.highlights[hiIdx] || wt.summary;
        const marginW = 216;
        const mainX = padL + marginW + 34;
        const mainW = innerW - marginW - 34;

        // Left Margin Glossary Note (Matches Stripe Press step_42_shot_1!)
        g.textAlign = 'left';
        g.fillStyle = '#181c19';
        g.font = '700 19px ui-monospace, SFMono-Regular, Menlo, monospace';
        const tagLabel = wt.tags[hiIdx] || wt.priorityLabel;
        g.fillText(`NOTE 0${hiIdx + 1}`, padL, 1072);
        g.fillStyle = '#333b35';
        g.font = '400 22px "Noto Serif TC", Georgia, serif';
        const mLines = wrapLines(g, tagLabel, marginW, 4);
        mLines.forEach((line, i) => g.fillText(line, padL, 1112 + i * 34));

        // Right Main Editorial Column (Airy, concise)
        g.textAlign = 'center';
        g.fillStyle = '#242a25';
        g.font = '700 22px ui-monospace, SFMono-Regular, Menlo, monospace';
        g.fillText(`SECTION ${roman}`, mainX + mainW / 2, 260);

        g.fillStyle = '#151916';
        g.font = '700 38px "Noto Serif TC", "Songti TC", Georgia, serif';
        const secTitle = wt.tags[hiIdx] || wt.shortTitle;
        const stLines = wrapLines(g, secTitle, mainW, 2);
        let cy = 330;
        stLines.forEach((line) => {
          g.fillText(line, mainX + mainW / 2, cy);
          cy += 52;
        });

        drawHighlightableParagraph(
          g,
          `${roman}.  ${noteText}`,
          mainX,
          cy + 78,
          mainW,
          31,
          56,
          `note-${hiIdx}`,
          regions,
          hlMap,
          9
        );
      }

      // --- PAGES 03, 05, 07: Exhibition Plate + Captions + Launch Card (Recto) ---
      else {
        const plateIdx = Math.floor(pageNum / 2) - 1; // 0, 1, 2
        const photos = work.photos || [];
        const photo = photos[plateIdx] || photos[0] || null;

        const frameX = padL;
        const frameY = 196;
        const frameW = innerW;
        const frameH = 540;

        g.fillStyle = '#161a18';
        g.fillRect(frameX, frameY, frameW, frameH);

        if (photoImg) {
          drawCoverArt(g, photoImg, frameX, frameY, frameW, frameH, 2);
        } else {
          g.fillStyle = '#191f1d';
          g.fillRect(frameX, frameY, frameW, frameH);
          g.fillStyle = '#f4f2da';
          g.font = '120px sans-serif';
          g.textAlign = 'center';
          g.fillText(work.emblem || '✦', frameX + frameW / 2, frameY + frameH / 2 + 34);
          g.font = '500 22px ui-monospace, Menlo, monospace';
          g.fillText(work.filename, frameX + frameW / 2, frameY + frameH / 2 + 124);
        }

        g.strokeStyle = 'rgba(24, 30, 26, 0.55)';
        g.lineWidth = 2.5;
        g.strokeRect(frameX, frameY, frameW, frameH);

        if (photo) {
          regions.push({
            id: `plate-${plateIdx}`,
            type: 'plate',
            payload: { workId: work.id, photoIndex: Math.min(plateIdx, photos.length - 1) },
            u0: frameX / W,
            u1: (frameX + frameW) / W,
            v0: 1 - (frameY + frameH) / H,
            v1: 1 - frameY / H
          });
        }

        // Italic Figure Caption
        const capPrefix = lang === 'en' ? `Plate ${plateIdx + 1} — ` : `圖版 ${plateIdx + 1} — `;
        const capBody = photo ? API.photoCaption(photo) : (lang === 'en' ? 'Interactive WebGL preview' : '互動 3D 預覽作品');
        g.fillStyle = '#2d352f';
        g.textAlign = 'left';
        g.font = 'italic 24px "Noto Serif TC", Georgia, serif';
        const capLines = wrapLines(g, capPrefix + capBody, frameW, 3);
        capLines.forEach((line, i) => g.fillText(line, frameX, frameY + frameH + 46 + i * 38));

        // Subtle interactive hint or Final Launch Card on Page 07
        if (pageNum === 7) {
          const btnX = frameX;
          const btnY = 1146;
          const btnW = frameW;
          const btnH = 104;
          g.fillStyle = '#1b201d';
          g.fillRect(btnX, btnY, btnW, btnH);
          g.fillStyle = '#f4f2da';
          g.textAlign = 'center';
          g.font = '700 27px ui-monospace, SFMono-Regular, Menlo, monospace';
          const ctaLabel = work.isArchive
            ? (lang === 'en' ? `↓  DOWNLOAD ARCHIVE (${wt.size})` : `↓  下載完整檔案 (${wt.size})`)
            : (lang === 'en' ? `↗  LAUNCH INTERACTIVE EXPERIENCE` : `↗  開啟完整互動網頁`);
          g.fillText(ctaLabel, btnX + btnW / 2, btnY + 62);

          regions.push({
            id: 'launch-cta',
            type: 'launch',
            u0: btnX / W,
            u1: (btnX + btnW) / W,
            v0: 1 - (btnY + btnH) / H,
            v1: 1 - btnY / H
          });
        } else {
          g.fillStyle = 'rgba(28, 34, 30, 0.36)';
          g.fillRect(frameX, 1252, frameW, 2);
          g.fillStyle = '#404a43';
          g.textAlign = 'left';
          g.font = '500 19px ui-monospace, SFMono-Regular, Menlo, monospace';
          g.fillText(
            lang === 'en' ? 'CLICK PLATE TO EXPAND · TURN PAGE →' : '點擊圖版放大檢視 · 翻閱下一跨頁 →',
            frameX,
            1296
          );
        }
      }

      entry.tex.needsUpdate = true;
      wake(350);
    }

    const plateIdx = Math.floor(pageNum / 2) - 1;
    const photos = work.photos || [];
    const needPhoto = !isVerso && pageNum >= 3 && photos.length > 0;
    const src = needPhoto ? (photos[plateIdx] || photos[0]).src : null;
    const loaded = src ? loadPreviewImg(src, (img) => paintPage(img)) : null;
    paintPage(loaded);
    return entry;
  }

  /* ========================================================================
     6. Three.js WebGL Scene, Articulated 3D Hardcover Book & Curved Page Curl
     ======================================================================== */
  const CW = 2.38;
  const CH = 3.44;
  const CT = 0.072;
  const PW = 2.26;
  const PH = 3.30;
  const PT = 0.42;
  const HALF_T = PT / 2 + CT / 2;

  let renderer = null;
  let scene = null;
  let camera = null;
  let keyLight = null;
  let rimLight = null;
  let raycaster = null;

  // Closed Book Rig Handles
  let stageGroup = null;
  let closedRig = null;
  let frontCoverPivot = null;
  let frontBoardMat = null;
  let backBoardMat = null;
  let spineMat = null;
  let ribbonMat = null;
  let fanLeaves = [];
  let firstFanLeafMat = null;
  let clothBumpTex = null;
  let edgeHorizTex = null;
  let edgeVertTex = null;
  let closedShadowPlane = null;

  // Open Book Rig Handles
  let openRig = null;
  let leftPageMesh = null;
  let rightPageMesh = null;
  let leftPageMat = null;
  let rightPageMat = null;
  let openCoverLeftMat = null;
  let openCoverRightMat = null;
  let openSpineMat = null;
  let leftStackMesh = null;
  let rightStackMesh = null;
  let openRibbonMesh = null;
  let turnFrontMesh = null;
  let turnBackMesh = null;
  let turnFrontMat = null;
  let turnBackMat = null;
  let turnBaseUVs = null;
  let curlShadowMesh = null;
  let curlShadowMat = null;

  function createSoftShadowTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(128, 128, 18, 128, 128, 124);
    grad.addColorStop(0, 'rgba(10, 14, 16, 0.44)');
    grad.addColorStop(0.55, 'rgba(10, 14, 16, 0.16)');
    grad.addColorStop(1, 'rgba(10, 14, 16, 0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }

  function createCurlShadowTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 64;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 256, 0);
    grad.addColorStop(0, 'rgba(12, 18, 16, 0)');
    grad.addColorStop(0.32, 'rgba(12, 18, 16, 0.42)');
    grad.addColorStop(0.50, 'rgba(12, 18, 16, 0.56)');
    grad.addColorStop(0.72, 'rgba(12, 18, 16, 0.24)');
    grad.addColorStop(1, 'rgba(12, 18, 16, 0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 64);
    return new THREE.CanvasTexture(c);
  }

  function buildCurvedSpineGeometry(height, thickness, curveOut) {
    const segs = 14;
    const geom = new THREE.BufferGeometry();
    const positions = [];
    const uvs = [];
    const indices = [];

    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const angle = (u - 0.5) * Math.PI; // -PI/2 (back) to +PI/2 (front)
      const z = Math.sin(angle) * (thickness / 2);
      const x = -Math.cos(angle) * curveOut;
      positions.push(x, height / 2, z);
      positions.push(x, -height / 2, z);
      uvs.push(u, 1);
      uvs.push(u, 0);
    }

    for (let i = 0; i < segs; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }

    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geom.setIndex(indices);
    geom.computeVertexNormals();
    return geom;
  }

  function buildArchedPageGeometry(width, height, isLeft) {
    const segX = 30;
    const segY = 14;
    const geom = new THREE.PlaneGeometry(width, height, segX, segY);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i); // -width/2 .. +width/2
      const uFromSpine = isLeft ? (width / 2 - px) / width : (px + width / 2) / width;
      const arch = Math.sin(Math.pow(Math.max(0, Math.min(1, uFromSpine)), 0.7) * Math.PI) * 0.23;
      const gutterDip = -0.045 * Math.pow(1 - uFromSpine, 2.2);
      pos.setZ(i, arch + gutterDip);
    }
    geom.computeVertexNormals();
    return geom;
  }

  function initThree() {
    if (renderer) return;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: dom.canvas,
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputEncoding = THREE.sRGBEncoding;
      dom.reader.setAttribute('data-sp-diag', 'webgl-ok');
    } catch (err) {
      renderer = null;
      dom.reader.setAttribute('data-sp-diag', 'webgl-err:' + (err && err.message ? err.message : String(err)));
      return;
    }

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(34, 1.35, 0.1, 60);
    camera.position.set(0, 0.08, 7.45);
    camera.lookAt(0, 0, 0);

    raycaster = new THREE.Raycaster();

    // Calibrated Studio Stripe Press Lighting: Warm upper-left key + cool sage fill + crisp rim
    const hemi = new THREE.HemisphereLight(0xfff8e6, 0x677d75, 0.56);
    scene.add(hemi);

    keyLight = new THREE.DirectionalLight(0xfff4dc, 0.78);
    keyLight.position.set(-4.6, 5.2, 6.4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xb2c9c0, 0.28);
    fillLight.position.set(5.4, -1.2, 4.2);
    scene.add(fillLight);

    rimLight = new THREE.DirectionalLight(0xffffff, 0.24);
    rimLight.position.set(1.6, 4.8, -5.2);
    scene.add(rimLight);

    clothBumpTex = createClothBumpTexture();
    edgeHorizTex = createPageEdgeTexture(true);
    edgeVertTex = createPageEdgeTexture(false);

    stageGroup = new THREE.Group();
    stageGroup.position.y = 0.10;
    scene.add(stageGroup);

    // =====================================================================
    // A. CLOSED HARDCOVER BOOK RIG (360° Spinnable + Fast-Flick Crack Open!)
    // =====================================================================
    closedRig = new THREE.Group();
    stageGroup.add(closedRig);

    const clothMatOpts = {
      roughness: 0.76,
      metalness: 0.08,
      bumpMap: clothBumpTex,
      bumpScale: 0.016
    };

    frontBoardMat = new THREE.MeshStandardMaterial({ color: 0xffffff, ...clothMatOpts });
    backBoardMat = new THREE.MeshStandardMaterial({ color: 0xffffff, ...clothMatOpts });
    spineMat = new THREE.MeshStandardMaterial({ color: 0xffffff, ...clothMatOpts });
    const innerBoardMat = new THREE.MeshStandardMaterial({ color: 0x262b28, roughness: 0.88, metalness: 0.04 });
    const endpaperMat = new THREE.MeshStandardMaterial({ color: 0xe9e3cd, roughness: 0.92, metalness: 0.0 });
    const edgeVertMat = new THREE.MeshStandardMaterial({ map: edgeVertTex, roughness: 0.88, metalness: 0.0 });
    const edgeHorizMat = new THREE.MeshStandardMaterial({ map: edgeHorizTex, roughness: 0.88, metalness: 0.0 });
    ribbonMat = new THREE.MeshStandardMaterial({ color: 0xc74d56, roughness: 0.58, metalness: 0.06, side: THREE.DoubleSide });

    // Back Cover Board
    const backBoard = new THREE.Mesh(
      new THREE.BoxGeometry(CW, CH, CT),
      [innerBoardMat, innerBoardMat, innerBoardMat, innerBoardMat, endpaperMat, backBoardMat]
    );
    backBoard.position.set(0, 0, -HALF_T);
    closedRig.add(backBoard);

    // Curved Sewn Spine
    const spineGeo = buildCurvedSpineGeometry(CH, PT + CT * 2, 0.13);
    const spineMesh = new THREE.Mesh(spineGeo, spineMat);
    spineMesh.position.set(-CW / 2, 0, 0);
    closedRig.add(spineMesh);

    // Thick Striated Cream Page Block
    const pageBlock = new THREE.Mesh(
      new THREE.BoxGeometry(PW, PH, PT),
      [edgeVertMat, innerBoardMat, edgeHorizMat, edgeHorizMat, endpaperMat, endpaperMat]
    );
    pageBlock.position.set(-0.02, 0, 0);
    closedRig.add(pageBlock);

    // Woven Headband & Tailband tucked at top/bottom of spine
    const bandMat = new THREE.MeshStandardMaterial({ color: 0xba4850, roughness: 0.82 });
    const bandGeo = new THREE.BoxGeometry(0.14, 0.045, PT * 0.94);
    const headbandTop = new THREE.Mesh(bandGeo, bandMat);
    headbandTop.position.set(-CW / 2 + 0.07, PH / 2 - 0.01, 0);
    closedRig.add(headbandTop);
    const headbandBot = new THREE.Mesh(bandGeo, bandMat);
    headbandBot.position.set(-CW / 2 + 0.07, -PH / 2 + 0.01, 0);
    closedRig.add(headbandBot);

    // Silk Bookmark Ribbon peeking below the bottom edge
    const ribbonGeo = new THREE.PlaneGeometry(0.085, 0.34, 1, 6);
    const rPos = ribbonGeo.attributes.position;
    for (let i = 0; i < rPos.count; i++) {
      const y = rPos.getY(i);
      rPos.setZ(i, Math.sin((0.17 - y) * 9) * 0.025);
    }
    ribbonGeo.computeVertexNormals();
    const closedRibbon = new THREE.Mesh(ribbonGeo, ribbonMat);
    closedRibbon.position.set(-CW / 2 + 0.42, -PH / 2 - 0.12, 0.04);
    closedRibbon.rotation.z = 0.06;
    closedRig.add(closedRibbon);

    // Articulated Front Cover Pivot (hinged on left spine axis)
    frontCoverPivot = new THREE.Group();
    frontCoverPivot.position.set(-CW / 2, 0, HALF_T);
    closedRig.add(frontCoverPivot);

    const frontBoard = new THREE.Mesh(
      new THREE.BoxGeometry(CW, CH, CT),
      [innerBoardMat, innerBoardMat, innerBoardMat, innerBoardMat, frontBoardMat, endpaperMat]
    );
    frontBoard.position.set(CW / 2, 0, 0);
    frontCoverPivot.add(frontBoard);

    // 7 Articulated Fanning Pages inside the front cover (flutter open on fast flick!)
    firstFanLeafMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.88,
      metalness: 0.0,
      side: THREE.DoubleSide
    });
    const creamLeafMat = new THREE.MeshStandardMaterial({
      color: 0xf4f0d8,
      roughness: 0.9,
      metalness: 0.0,
      side: THREE.DoubleSide
    });

    fanLeaves = [];
    for (let i = 0; i < 7; i++) {
      const pivot = new THREE.Group();
      pivot.position.set(-CW / 2 + 0.05, 0, PT / 2 - 0.012 - i * 0.018);
      const geo = new THREE.PlaneGeometry(PW - 0.03, PH - 0.04, 12, 1);
      geo.translate((PW - 0.03) / 2, 0, 0);
      const mesh = new THREE.Mesh(geo, i === 0 ? firstFanLeafMat : creamLeafMat);
      pivot.add(mesh);
      closedRig.add(pivot);
      fanLeaves.push({ pivot, geo, mesh, index: i });
    }

    // Soft grounded floor contact shadow behind book
    closedShadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 5.2),
      new THREE.MeshBasicMaterial({ map: createSoftShadowTexture(), transparent: true, opacity: 0.72, depthWrite: false })
    );
    closedShadowPlane.position.set(0.28, -0.32, -1.15);
    stageGroup.add(closedShadowPlane);

    // =====================================================================
    // B. OPEN 3D BOOK RIG + 36x24 CYLINDRICAL CURVED PAGE-TURN MESH
    // =====================================================================
    openRig = new THREE.Group();
    openRig.visible = false;
    stageGroup.add(openRig);

    openCoverLeftMat = new THREE.MeshStandardMaterial({ color: 0x262e2a, ...clothMatOpts });
    openCoverRightMat = new THREE.MeshStandardMaterial({ color: 0x262e2a, ...clothMatOpts });
    openSpineMat = new THREE.MeshStandardMaterial({ color: 0x191f1c, ...clothMatOpts });

    // Open Hardcover Outer Boards
    const openBoardW = CW + 0.05;
    const openBoardH = CH + 0.06;
    const openLeftBoard = new THREE.Mesh(new THREE.BoxGeometry(openBoardW, openBoardH, CT), openCoverLeftMat);
    openLeftBoard.position.set(-openBoardW / 2 - 0.03, 0, -0.14);
    openLeftBoard.rotation.y = 0.035;
    openRig.add(openLeftBoard);

    const openRightBoard = new THREE.Mesh(new THREE.BoxGeometry(openBoardW, openBoardH, CT), openCoverRightMat);
    openRightBoard.position.set(openBoardW / 2 + 0.03, 0, -0.14);
    openRightBoard.rotation.y = -0.035;
    openRig.add(openRightBoard);

    const openSpineBridge = new THREE.Mesh(new THREE.BoxGeometry(0.22, openBoardH, CT * 1.1), openSpineMat);
    openSpineBridge.position.set(0, 0, -0.17);
    openRig.add(openSpineBridge);

    // Dynamic Left & Right Page Stack Thickness Blocks
    const stackMats = [edgeVertMat, edgeVertMat, edgeHorizMat, edgeHorizMat, endpaperMat, endpaperMat];
    leftStackMesh = new THREE.Mesh(new THREE.BoxGeometry(PW, PH, 0.14), stackMats);
    leftStackMesh.position.set(-PW / 2 - 0.01, 0, -0.06);
    openRig.add(leftStackMesh);

    rightStackMesh = new THREE.Mesh(new THREE.BoxGeometry(PW, PH, 0.14), stackMats);
    rightStackMesh.position.set(PW / 2 + 0.01, 0, -0.06);
    openRig.add(rightStackMesh);

    // Signature Rose/Gold Ribbon Stripe peeking along left fore-edge & bottom
    openRibbonMesh = new THREE.Mesh(new THREE.BoxGeometry(0.035, PH + 0.22, 0.02), ribbonMat);
    openRibbonMesh.position.set(-PW - 0.025, -0.09, -0.02);
    openRig.add(openRibbonMesh);

    // Sculpted Arched 3D Static Spread Pages
    leftPageMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.86, metalness: 0.02 });
    rightPageMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.86, metalness: 0.02 });

    leftPageMesh = new THREE.Mesh(buildArchedPageGeometry(PW, PH, true), leftPageMat);
    leftPageMesh.position.set(-PW / 2, 0, 0.015);
    leftPageMesh.userData.side = 'left';
    openRig.add(leftPageMesh);

    rightPageMesh = new THREE.Mesh(buildArchedPageGeometry(PW, PH, false), rightPageMat);
    rightPageMesh.position.set(PW / 2, 0, 0.015);
    rightPageMesh.userData.side = 'right';
    openRig.add(rightPageMesh);

    // 36 x 20 High-Subdivision Cylindrical-Curl Turning Leaf (Front + Back Faces)
    const turnGeoFront = new THREE.PlaneGeometry(PW, PH, 36, 20);
    const turnGeoBack = new THREE.PlaneGeometry(PW, PH, 36, 20);
    // Flip back-face UVs horizontally so printed text reads cleanly on reverse side
    const bUv = turnGeoBack.attributes.uv;
    for (let i = 0; i < bUv.count; i++) {
      bUv.setX(i, 1 - bUv.getX(i));
    }
    turnBaseUVs = {
      u: new Float32Array(turnGeoFront.attributes.uv.count),
      v: new Float32Array(turnGeoFront.attributes.uv.count)
    };
    const fUv = turnGeoFront.attributes.uv;
    for (let i = 0; i < fUv.count; i++) {
      turnBaseUVs.u[i] = fUv.getX(i);
      turnBaseUVs.v[i] = fUv.getY(i);
    }

    turnFrontMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.82,
      metalness: 0.02,
      side: THREE.FrontSide
    });
    turnBackMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.82,
      metalness: 0.02,
      side: THREE.BackSide
    });

    turnFrontMesh = new THREE.Mesh(turnGeoFront, turnFrontMat);
    turnBackMesh = new THREE.Mesh(turnGeoBack, turnBackMat);
    turnFrontMesh.visible = false;
    turnBackMesh.visible = false;
    turnFrontMesh.position.z = 0.022;
    turnBackMesh.position.z = 0.022;
    openRig.add(turnFrontMesh);
    openRig.add(turnBackMesh);

    // Dynamic Moving Soft-Gradient Cast Shadow Under Curling Page
    curlShadowMat = new THREE.MeshBasicMaterial({
      map: createCurlShadowTexture(),
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    curlShadowMesh = new THREE.Mesh(new THREE.PlaneGeometry(PW * 1.12, PH * 0.99), curlShadowMat);
    curlShadowMesh.position.set(0, 0, 0.26);
    curlShadowMesh.visible = false;
    openRig.add(curlShadowMesh);

    resizeRenderer();
  }

  function resizeRenderer() {
    if (!renderer || !dom.backdropCard) return;
    const rect = dom.backdropCard.getBoundingClientRect();
    const w = Math.max(120, Math.round(rect.width));
    const h = Math.max(120, Math.round(rect.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    wake(400);
  }

  function applyBookMaterialsTo3D(workIdx) {
    if (!renderer) return;
    const work = WORKS[workIdx];
    const th = themeFor(work);
    const { frontTex, spineTex, backTex } = buildCoverTextures(workIdx);

    frontBoardMat.map = frontTex;
    frontBoardMat.needsUpdate = true;
    spineMat.map = spineTex;
    spineMat.needsUpdate = true;
    backBoardMat.map = backTex;
    backBoardMat.needsUpdate = true;
    ribbonMat.color.set(th.ribbon);

    // Inner open-book cloth boards match each book's unique cloth color!
    openCoverLeftMat.color.set(th.coverBg);
    openCoverRightMat.color.set(th.coverBg);
    openSpineMat.color.set(th.spineBg);

    // First fanning leaf inside the closed book displays Page 01 title page
    const p1 = getPageTexture(workIdx, 1);
    firstFanLeafMat.map = p1.tex;
    firstFanLeafMat.needsUpdate = true;

    // Tint studio key light subtly to harmonize with each book's world
    keyLight.color.set(th.lightTint || '#fff4dc');
  }

  function applyOpenSpreadTextures(workIdx, spreadIdx) {
    if (!renderer) return;
    const leftNum = spreadIdx * 2;
    const rightNum = spreadIdx * 2 + 1;
    const leftEntry = getPageTexture(workIdx, leftNum);
    const rightEntry = getPageTexture(workIdx, rightNum);
    leftPageMat.map = leftEntry.tex;
    leftPageMat.needsUpdate = true;
    rightPageMat.map = rightEntry.tex;
    rightPageMat.needsUpdate = true;

    // Update physical left/right page stack thickness based on spread progression
    const progress = spreadIdx / (SPREADS_PER_BOOK - 1);
    const leftThick = 0.07 + progress * 0.12;
    const rightThick = 0.19 - progress * 0.12;
    leftStackMesh.scale.z = leftThick / 0.14;
    leftStackMesh.position.z = -0.11 + leftThick / 2;
    rightStackMesh.scale.z = rightThick / 0.14;
    rightStackMesh.position.z = -0.11 + rightThick / 2;
  }

  /* ========================================================================
     7. 36 x 20 True Cylindrical-Curl Vertex Deformation (High-Craft Page Turn)
     ======================================================================== */
  function smoothstep(x) {
    const t = Math.max(0, Math.min(1, x));
    return t * t * (3 - 2 * t);
  }

  function updateCylindricalCurlMesh(rawProgress, dir) {
    // dir = +1: right page turns forward across to left (theta: 0 -> PI)
    // dir = -1: left page turns backward across to right (theta: PI -> 0)
    const p = smoothstep(rawProgress);
    const fPos = turnFrontMesh.geometry.attributes.position;
    const bPos = turnBackMesh.geometry.attributes.position;
    const count = fPos.count;
    const lagSpan = 0.34;

    for (let i = 0; i < count; i++) {
      const uRaw = turnBaseUVs.u[i]; // 0..1 across width
      const v = turnBaseUVs.v[i];    // 0 (bottom) .. 1 (top)
      // Distance from spine (0 at spine, 1 at outer fore-edge)
      const u = dir > 0 ? uRaw : (1 - uRaw);

      // Progressive diagonal corner-peel lag: bottom outer corner lifts first!
      const lag = u * 0.24 + (1 - v) * 0.10;
      const localP = smoothstep((p * (1 + lagSpan) - lag) / 1.0);
      const theta = dir > 0 ? localP * Math.PI : (1 - localP) * Math.PI;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      // Resting 3D paper arch at both ends + cylindrical lift & corner curl mid-turn
      const restArch = Math.sin(Math.pow(u, 0.7) * Math.PI) * 0.23 - 0.045 * Math.pow(1 - u, 2.2);
      const curlRadiusBoost = sinT * (0.44 * Math.sin(u * Math.PI) + 0.18 * u);
      const cornerPeel = sinT * u * (1 - v) * 0.17;

      // Subtle foreshortening when paper curls into cylinder arc
      const r = u * PW * (1 - 0.055 * sinT * Math.sin(u * Math.PI));
      const x = cosT * r;
      const y = (v - 0.5) * PH;
      const z = restArch * Math.abs(cosT) + sinT * (u * PW * 0.42) + curlRadiusBoost + cornerPeel;

      fPos.setXYZ(i, x, y, z);
      bPos.setXYZ(i, x, y, z - 0.0025);
    }

    fPos.needsUpdate = true;
    bPos.needsUpdate = true;
    turnFrontMesh.geometry.computeVertexNormals();
    turnBackMesh.geometry.computeVertexNormals();

    // Dynamic sweeping shadow on the revealed page underneath
    const shadowPeak = Math.sin(p * Math.PI);
    curlShadowMesh.visible = shadowPeak > 0.02;
    curlShadowMat.opacity = shadowPeak * 0.34;
    const sweepX = dir > 0 ? (0.5 - p) * PW * 1.15 : (p - 0.5) * PW * 1.15;
    curlShadowMesh.position.x = sweepX;
  }

  /* ========================================================================
     8. Fast-Flick Fanning Leaf Deformation (Closed Book Crack-Open Physics)
     ======================================================================== */
  function updateClosedBookPhysics(dt) {
    // Inertial 360° spin decay when not actively dragging
    if (!st.dragging && !st.openAnim && !st.bookSwitch) {
      st.rotY += st.velY;
      st.rotX += st.velX;
      st.velY *= Math.pow(0.935, dt * 60);
      st.velX *= Math.pow(0.90, dt * 60);
      // Softly restore vertical tilt toward slight showcase angle
      st.rotX += (0.075 - st.rotX) * Math.min(1, dt * 3.8);
      if (Math.abs(st.velY) < 0.00025) st.velY = 0;
      if (Math.abs(st.velX) < 0.00025) st.velX = 0;
    }

    // Clamp vertical tilt gently; horizontal rotY is completely unbounded 360°!
    st.rotX = Math.max(-0.56, Math.min(0.56, st.rotX));

    // Fast-swipe / flick cracks open the front cover & fans the 7 outer pages!
    const speed = Math.abs(st.velY);
    let targetPeek = 0;
    if (speed > 0.018 && st.mode === 'closed') {
      targetPeek = Math.min(0.56, (speed - 0.015) * 4.4);
      if (targetPeek > 0.14 && st.flickCooldown <= 0) {
        playPaperSfx('flutter');
        st.flickCooldown = 0.28;
      }
    }
    if (st.flickCooldown > 0) st.flickCooldown -= dt;

    // Spring-damper dynamics on coverPeek so opening feels crisp & closing has subtle physical settle
    const stiffness = targetPeek > st.coverPeek ? 150 : 72;
    const damping = targetPeek > st.coverPeek ? 15 : 11;
    const force = (targetPeek - st.coverPeek) * stiffness - st.coverPeekVel * damping;
    st.coverPeekVel += force * dt;
    st.coverPeek = Math.max(0, Math.min(0.68, st.coverPeek + st.coverPeekVel * dt));

    // Apply cover crack-open angle & staggered curved page fanning
    if (!st.openAnim) {
      frontCoverPivot.rotation.y = -st.coverPeek;
      for (let i = 0; i < fanLeaves.length; i++) {
        const leaf = fanLeaves[i];
        const frac = 1 - i / (fanLeaves.length + 0.4);
        leaf.pivot.rotation.y = -st.coverPeek * (0.12 + 0.78 * frac);
        if (st.coverPeek > 0.003) {
          const pos = leaf.geo.attributes.position;
          const bendAmp = st.coverPeek * (0.045 + 0.055 * frac);
          for (let v = 0; v < pos.count; v++) {
            const x = pos.getX(v);
            const u = x / (PW - 0.03);
            pos.setZ(v, Math.sin(u * Math.PI) * bendAmp);
          }
          pos.needsUpdate = true;
        }
      }
    }

    // Smoothly decay scroll anticipation tilt
    st.scrollHintOffset *= Math.pow(0.86, dt * 60);
  }

  /* ========================================================================
     9. Main Three.js Animation Loop (Closed 360°, Scroll Switch, Open, Curl)
     ======================================================================== */
  function tick(now) {
    if (!st.overlayOpen || !renderer) {
      st.rafId = null;
      return;
    }

    try {
    const dt = Math.min(0.05, Math.max(0.001, (now - st.lastFrameTime) / 1000));
    st.lastFrameTime = now;
    const mobile = isMobileLayout();

    // Update closed physics whenever in closed mode
    if (st.mode === 'closed') {
      updateClosedBookPhysics(dt);
    }

    // Target camera framing per mode & viewport
    let targetCamX = 0;
    let targetCamY = 0.08;
    let targetCamZ = mobile ? 7.95 : (st.zoom ? 6.35 : 7.45);

    if (st.mode === 'open' || st.mode === 'opening') {
      if (mobile) {
        // Mobile Look Inside: mathematically frame full single page + cloth border + ribbon with zero edge clipping
        const halfTan = Math.tan((camera.fov * Math.PI) / 360);
        const halfWFactor = Math.max(0.12, halfTan * camera.aspect);
        const neededZ = ((PW + 0.44) / 2) / halfWFactor + 0.35;
        targetCamX = st.mobileSide === 'left' ? -PW * 0.50 : PW * 0.50;
        targetCamY = 0.04;
        targetCamZ = Math.max(6.2, Math.min(9.6, neededZ));
      } else {
        targetCamX = 0;
        targetCamY = 0.06;
        targetCamZ = st.zoom ? 6.15 : 7.25;
      }
    }

    camera.position.x += (targetCamX - camera.position.x) * Math.min(1, dt * 7.5);
    camera.position.y += (targetCamY - camera.position.y) * Math.min(1, dt * 7.5);
    camera.position.z += (targetCamZ - camera.position.z) * Math.min(1, dt * 7.5);
    camera.lookAt(camera.position.x, 0.06, 0);

    const clockNow = performance.now();

    // 1) Handle Book-to-Book Vertical Scroll Transition Choreography
    if (st.bookSwitch) {
      const sw = st.bookSwitch;
      const t = Math.max(0, Math.min(1, (clockNow - sw.startTime) / sw.duration));
      const dir = sw.dir; // +1 scroll down (next book), -1 scroll up (prev book)

      if (t < 0.44) {
        const u = smoothstep(t / 0.44);
        closedRig.position.y = dir * u * 5.2;
        closedRig.position.z = -u * 0.9;
        closedRig.rotation.y = st.rotY + dir * u * 1.15;
        closedRig.rotation.x = st.rotX - dir * u * 0.28;
        const sc = 1 - 0.14 * u;
        closedRig.scale.set(sc, sc, sc);
        frontCoverPivot.rotation.y = -0.22 * u;
      } else {
        if (!sw.swapped) {
          sw.swapped = true;
          st.bookIndex = sw.toIdx;
          st.spreadIndex = 0;
          st.mobileSide = 'left';
          st.rotY = 0.36;
          st.rotX = 0.075;
          st.velY = 0;
          st.velX = 0;
          applyBookMaterialsTo3D(st.bookIndex);
        }
        const u = smoothstep((t - 0.44) / 0.56);
        const inv = 1 - u;
        closedRig.position.y = -dir * inv * 5.0;
        closedRig.position.z = -inv * 0.85;
        closedRig.rotation.y = st.rotY - dir * inv * 0.95;
        closedRig.rotation.x = st.rotX + dir * inv * 0.22;
        const sc = 0.86 + 0.14 * u;
        closedRig.scale.set(sc, sc, sc);
        frontCoverPivot.rotation.y = -0.18 * inv;
      }

      if (t >= 1) {
        closedRig.position.set(0, 0, 0);
        closedRig.scale.set(1, 1, 1);
        frontCoverPivot.rotation.y = 0;
        st.bookSwitch = null;
      }
      wake(300);
    }

    // 2) Handle Seamless 3D Open / Close Hardcover Choreography
    else if (st.openAnim) {
      const anim = st.openAnim;
      const raw = Math.max(0, Math.min(1, (clockNow - anim.startTime) / anim.duration));
      const u = smoothstep(raw);

      if (anim.dir > 0) {
        // Opening: closed hardcover swings front cover 175° open and hands off to openRig
        if (u < 0.56) {
          const p = smoothstep(u / 0.56);
          closedRig.visible = true;
          openRig.visible = false;
          closedRig.rotation.y = st.rotY * (1 - p);
          closedRig.rotation.x = st.rotX + (0.08 - st.rotX) * p;
          closedRig.position.x = p * (CW / 2);
          closedRig.position.y = 0;
          frontCoverPivot.rotation.y = -p * Math.PI * 0.96;
          for (let i = 0; i < fanLeaves.length; i++) {
            const frac = 1 - i / (fanLeaves.length + 0.5);
            fanLeaves[i].pivot.rotation.y = -p * Math.PI * (0.2 + 0.72 * frac);
          }
        } else {
          const p = smoothstep((u - 0.56) / 0.44);
          closedRig.visible = false;
          openRig.visible = true;
          openRig.rotation.x = 0.16 - 0.08 * p;
          openRig.rotation.y = 0;
          const sc = 0.94 + 0.06 * p;
          openRig.scale.set(sc, sc, sc);
        }
        if (raw >= 1) {
          st.openAnim = null;
          st.mode = 'open';
          closedRig.visible = false;
          closedRig.position.set(0, 0, 0);
          openRig.visible = true;
          openRig.scale.set(1, 1, 1);
          openRig.rotation.set(0.08, 0, 0);
          dom.reader.setAttribute('data-sp-mode', 'open');
          syncOpenControls();
        }
      } else {
        // Closing: openRig folds cleanly back into closed 360° hardcover
        if (u < 0.42) {
          const p = smoothstep(u / 0.42);
          openRig.visible = true;
          closedRig.visible = false;
          openRig.rotation.x = 0.08 + 0.10 * p;
          const sc = 1 - 0.06 * p;
          openRig.scale.set(sc, sc, sc);
        } else {
          const p = smoothstep((u - 0.42) / 0.58);
          openRig.visible = false;
          closedRig.visible = true;
          closedRig.position.x = (1 - p) * (CW / 2);
          closedRig.rotation.y = 0.36 * p;
          closedRig.rotation.x = 0.075;
          frontCoverPivot.rotation.y = -(1 - p) * Math.PI * 0.96;
          for (let i = 0; i < fanLeaves.length; i++) {
            const frac = 1 - i / (fanLeaves.length + 0.5);
            fanLeaves[i].pivot.rotation.y = -(1 - p) * Math.PI * (0.2 + 0.72 * frac);
          }
        }
        if (raw >= 1) {
          st.openAnim = null;
          st.mode = 'closed';
          st.rotY = 0.36;
          st.rotX = 0.075;
          st.velY = 0;
          st.velX = 0;
          st.coverPeek = 0;
          openRig.visible = false;
          closedRig.visible = true;
          closedRig.position.set(0, 0, 0);
          frontCoverPivot.rotation.y = 0;
          fanLeaves.forEach((l) => { l.pivot.rotation.y = 0; });
          dom.reader.setAttribute('data-sp-mode', 'closed');
        }
      }
      wake(300);
    }

    // 3) Closed Idle / Dragging State
    else if (st.mode === 'closed') {
      closedRig.visible = true;
      openRig.visible = false;
      const idleFloat = Math.sin(now * 0.0014) * 0.045;
      closedRig.position.y = idleFloat - st.scrollHintOffset * 0.55;
      closedRig.position.x = 0;
      closedRig.position.z = 0;
      closedRig.rotation.y = st.rotY;
      closedRig.rotation.x = st.rotX + st.scrollHintOffset * 0.14;
      closedRig.scale.set(1, 1, 1);
      closedShadowPlane.visible = true;
      closedShadowPlane.scale.set(0.96 + st.coverPeek * 0.16, 1.0, 1);
    }

    // 4) Open Book Look Inside + 36x20 Curved Page Turn Curl
    else if (st.mode === 'open') {
      closedRig.visible = false;
      openRig.visible = true;
      closedShadowPlane.visible = true;
      closedShadowPlane.scale.set(1.55, 1.08, 1);

      if (st.pageTurn) {
        const pt = st.pageTurn;
        const raw = Math.max(0, Math.min(1, (clockNow - pt.startTime) / pt.duration));
        updateCylindricalCurlMesh(raw, pt.dir);

        if (raw >= 1) {
          st.spreadIndex = pt.toSpread;
          st.pageTurn = null;
          turnFrontMesh.visible = false;
          turnBackMesh.visible = false;
          curlShadowMesh.visible = false;
          applyOpenSpreadTextures(st.bookIndex, st.spreadIndex);
          syncOpenControls();
        }
        wake(300);
      }
    }

    renderer.render(scene, camera);

    const stillMoving =
      st.dragging ||
      Math.abs(st.velY) > 0.0003 ||
      Math.abs(st.velX) > 0.0003 ||
      st.coverPeek > 0.002 ||
      Math.abs(st.scrollHintOffset) > 0.002 ||
      Boolean(st.bookSwitch) ||
      Boolean(st.openAnim) ||
      Boolean(st.pageTurn) ||
      Math.abs(camera.position.x - targetCamX) > 0.005 ||
      Math.abs(camera.position.z - targetCamZ) > 0.005 ||
      now < st.activeUntil;

    if (stillMoving) {
      st.rafId = requestAnimationFrame(tick);
    } else {
      st.rafId = null;
    }
    } catch (err) {
      st.rafId = null;
      dom.reader.setAttribute('data-sp-diag', 'tick-err:' + (err && err.message ? err.message : String(err)));
    }
  }

  /* ========================================================================
     10. Scene Color Theme, Backdrop Crossfade, Carousel & Manuscript UI
     ======================================================================== */
  function applySurfacePalette(workIdx) {
    const work = WORKS[workIdx];
    const th = themeFor(work);
    const r = dom.reader;
    r.style.setProperty('--sp-bg', th.surfaceBg);
    r.style.setProperty('--sp-fg', th.surfaceFg);
    r.style.setProperty('--sp-fg-strong', th.surfaceStrong);
    r.style.setProperty('--sp-rule', rgba(th.surfaceFg, 0.42));
    r.style.setProperty('--sp-border', rgba(th.surfaceFg, 0.28));
    r.style.setProperty('--sp-muted', rgba(th.surfaceFg, 0.74));
    r.style.setProperty('--sp-wash-a', th.washA);
    r.style.setProperty('--sp-wash-b', th.washB);

    const lightBg = isLightColor(th.surfaceBg);
    r.style.setProperty('--sp-pill-bg', lightBg ? 'rgba(255, 255, 255, 0.90)' : 'rgba(20, 22, 26, 0.84)');
    r.style.setProperty('--sp-pill-fg', lightBg ? '#1c1f1d' : '#f7f7ef');
  }

  function crossfadeBackdrop(workIdx) {
    const work = WORKS[workIdx];
    const src = (work.photos && work.photos[0] && work.photos[0].src) || (WORKS[0].photos[0] && WORKS[0].photos[0].src) || '';
    const incoming = st.backdropSlot === 'a' ? dom.backdropB : dom.backdropA;
    const outgoing = st.backdropSlot === 'a' ? dom.backdropA : dom.backdropB;
    st.backdropSlot = st.backdropSlot === 'a' ? 'b' : 'a';

    if (src) incoming.style.backgroundImage = `url("${src}")`;
    incoming.classList.add('is-active');
    outgoing.classList.remove('is-active');
  }

  function renderTitleCarousel() {
    const lang = API.getLang();
    const supLabel = lang === 'en' ? '(Hardcover)' : '(精裝本)';
    dom.titleTrack.innerHTML = WORKS.map((w, idx) => {
      const wt = API.workText(w);
      return `
        <button
          class="sp-carousel-item${idx === st.bookIndex ? ' is-active' : ''}"
          type="button"
          data-sp-carousel="${idx}"
        >
          <span>${escapeHtml(wt.shortTitle)}</span>
          <span class="sp-carousel-sup">${supLabel}</span>
        </button>
      `;
    }).join('');

    dom.titleTrack.querySelectorAll('[data-sp-carousel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.spCarousel);
        if (idx !== st.bookIndex) switchToBook(idx);
      });
    });

    centerCarouselItem();
  }

  function centerCarouselItem() {
    if (!dom.titleCarousel || !dom.titleTrack) return;
    const activeBtn = dom.titleTrack.querySelector(`.sp-carousel-item[data-sp-carousel="${st.bookIndex}"]`);
    if (!activeBtn) return;
    const containerW = dom.titleCarousel.clientWidth || 640;
    const offset = activeBtn.offsetLeft + activeBtn.offsetWidth / 2 - containerW * 0.44;
    dom.titleTrack.style.transform = `translate3d(${Math.round(-offset)}px, 0, 0)`;
  }

  function renderScrollRail() {
    dom.scrollRail.innerHTML = WORKS.map((w, idx) => {
      const wt = API.workText(w);
      return `
        <button
          class="sp-rail-dot${idx === st.bookIndex ? ' is-active' : ''}"
          type="button"
          data-sp-rail="${idx}"
          title="${pad2(idx + 1)} · ${escapeHtml(wt.shortTitle)}"
          aria-label="${pad2(idx + 1)} · ${escapeHtml(wt.shortTitle)}"
        ></button>
      `;
    }).join('');

    dom.scrollRail.querySelectorAll('[data-sp-rail]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.spRail);
        if (idx !== st.bookIndex) switchToBook(idx);
      });
    });
  }

  function renderManuscript(workIdx, animateSwap) {
    const work = WORKS[workIdx];
    const wt = API.workText(work);
    const th = themeFor(work);
    const lang = API.getLang();
    const isEn = lang === 'en';

    const paint = () => {
      dom.msKicker.textContent = '[ MANUSCRIPT + EDITION ]';
      dom.msDescLabel.textContent = '[ DESCRIPTION ]';
      dom.msTitle.textContent = wt.title;
      dom.msByline.textContent = '+ by Andy Wang Studio +';
      dom.msDesc.textContent = wt.summary;
      dom.msTags.innerHTML = wt.tags
        .map((tag) => `<span class="sp-ms-tag">${escapeHtml(tag)}</span>`)
        .join('');

      const rows = [];
      if (work.isArchive && work.archiveFiles && work.archiveFiles.length) {
        work.archiveFiles.forEach((f) => {
          rows.push(`
            <a class="sp-ms-action-row" href="${f.href}" download>
              <span>${escapeHtml(isEn ? `Download ${f.label}` : `下載 ${f.label}`)}</span>
              <span class="sp-ms-action-meta">${escapeHtml(f.size)} ↓</span>
            </a>
          `);
        });
      } else {
        rows.push(`
          <a class="sp-ms-action-row" href="${work.href}">
            <span>${escapeHtml(isEn ? 'Hardcover — Launch Interactive Page' : '開啟完整互動網頁')}</span>
            <span class="sp-ms-action-meta">${escapeHtml(wt.size)} ↗</span>
          </a>
        `);
        if (work.extraLink) {
          rows.push(`
            <a class="sp-ms-action-row" href="${work.extraLink.href}">
              <span>${escapeHtml(wt.extraLinkLabel)}</span>
              <span class="sp-ms-action-meta">HTML ↗</span>
            </a>
          `);
        }
      }

      rows.push(`
        <button class="sp-ms-action-row" type="button" data-sp-ms-open="1">
          <span>${escapeHtml(isEn ? 'Look Inside — Open 3D Book Pages' : '翻開立體書頁預覽')}</span>
          <span class="sp-ms-action-meta">8 PAGES</span>
        </button>
      `);

      if (work.photos && work.photos.length) {
        rows.push(`
          <button class="sp-ms-action-row" type="button" data-sp-ms-lb="${work.id}">
            <span>${escapeHtml(isEn ? 'Exhibition Plates — Fullscreen Gallery' : '全螢幕實機大圖圖庫')}</span>
            <span class="sp-ms-action-meta">${work.photos.length} PLATES</span>
          </button>
        `);
      }

      dom.msActions.innerHTML = rows.join('');
      dom.msActions.querySelectorAll('[data-sp-ms-open]').forEach((b) => {
        b.addEventListener('click', () => {
          if (st.mode === 'closed') openCurrentBook();
        });
      });
      dom.msActions.querySelectorAll('[data-sp-ms-lb]').forEach((b) => {
        b.addEventListener('click', () => API.openLightbox(b.dataset.spMsLb, 0));
      });

      dom.msColophon.innerHTML = `
        <div class="sp-colophon-kv"><span>EDITION</span>${pad2(workIdx + 1)} / ${pad2(WORKS.length)}</div>
        <div class="sp-colophon-kv"><span>CLOTH</span>${escapeHtml(isEn ? th.cloth : th.clothZh)}</div>
        <div class="sp-colophon-kv"><span>FILE</span>${escapeHtml(work.filename)}</div>
        <div class="sp-colophon-kv"><span>DATE</span>12/26/2026</div>
      `;

      // Update closed bar launch link & counter
      dom.bookNum.textContent = pad2(workIdx + 1);
      dom.bookTotal.textContent = pad2(WORKS.length);
      dom.bookPrev.disabled = false;
      dom.bookNext.disabled = false;

      if (work.isArchive && work.archiveFiles && work.archiveFiles.length) {
        dom.barLaunch.href = work.archiveFiles[0].href;
        dom.barLaunch.setAttribute('download', '');
        dom.barLaunchLabel.textContent = isEn ? 'ZIP ↓' : '下載 ↓';
      } else {
        dom.barLaunch.href = work.href;
        dom.barLaunch.removeAttribute('download');
        dom.barLaunchLabel.textContent = isEn ? 'Open ↗' : '開啟 ↗';
      }

      dom.transportTitle.textContent = `${pad2(workIdx + 1)} / ${pad2(WORKS.length)} · ${wt.shortTitle.toUpperCase()}`;
    };

    if (animateSwap) {
      dom.msCol.classList.add('is-swapping');
      setTimeout(() => {
        paint();
        dom.msCol.classList.remove('is-swapping');
      }, 150);
    } else {
      paint();
    }
  }

  function renderLibraryDrawer() {
    const isEn = API.getLang() === 'en';
    dom.indexHeading.textContent = isEn
      ? `[ LIBRARY · ${WORKS.length} HARDCOVER BOOKS ]`
      : `[ 作品書架 · 共 ${WORKS.length} 本獨立精裝書 ]`;

    dom.indexList.innerHTML = WORKS.map((w, idx) => {
      const wt = API.workText(w);
      const th = themeFor(w);
      return `
        <button
          class="sp-index-item${idx === st.bookIndex ? ' active' : ''}"
          type="button"
          data-sp-lib-goto="${idx}"
        >
          <span class="sp-index-item-left">
            <span class="sp-index-swatch" style="background:${th.coverBg}; border-color:${th.coverFoil};"></span>
            <span>${pad2(idx + 1)} · ${w.emblem || ''} ${escapeHtml(wt.shortTitle)}</span>
          </span>
          <span class="sp-index-item-folio">${escapeHtml(wt.size)}</span>
        </button>
      `;
    }).join('');

    dom.indexList.querySelectorAll('[data-sp-lib-goto]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.dataset.spLibGoto);
        toggleIndexDrawer(false);
        if (st.mode === 'open') {
          closeCurrentBook(() => switchToBook(target));
        } else {
          switchToBook(target);
        }
      });
    });
  }

  function syncOpenControls() {
    const leftNum = st.spreadIndex * 2;
    const rightNum = st.spreadIndex * 2 + 1;
    dom.folioLeft.textContent = pad2(leftNum);
    dom.folioRight.textContent = pad2(rightNum);

    if (isMobileLayout()) {
      const atFirst = st.spreadIndex === 0 && st.mobileSide === 'left';
      const atLast = st.spreadIndex === SPREADS_PER_BOOK - 1 && st.mobileSide === 'right';
      dom.prevPage.disabled = atFirst;
      dom.nextPage.disabled = atLast;
    } else {
      dom.prevPage.disabled = st.spreadIndex <= 0;
      dom.nextPage.disabled = st.spreadIndex >= SPREADS_PER_BOOK - 1;
    }
  }

  function syncLanguageUI() {
    const isEn = API.getLang() === 'en';
    dom.worksCount.textContent = `WORKS ${WORKS.length}`;
    dom.langCode.textContent = isEn ? 'EN' : 'ZH';
    dom.subbarTag.textContent = isEn ? '[ NEW & FEATURED RELEASES ]' : '[ 典藏精選 · 13 本獨立 3D 精裝書 ]';
    dom.returnDesktop.textContent = isEn ? '[ESC] TO GALLERY' : '[ESC] 返回作品館';
    dom.returnMobile.textContent = isEn ? 'RETURN TO GALLERY' : '返回作品館';
    dom.peekOpenLabel.textContent = isEn ? 'Open book' : '翻開內頁';
    dom.btnOpenBookLabel.textContent = isEn ? '+ Open book +' : '+ 翻開內頁 +';
    dom.btnFlickLabel.textContent = isEn ? '↻ Spin 360°' : '↻ 360° 甩轉';
    dom.gestureHintText.textContent = isEn
      ? 'Drag to spin 360° · Flick fast to peek pages · Scroll down for next book'
      : '左右拖曳 360° 旋轉 · 快速滑動微開書頁 · 下滑切換下一本書';
    dom.btnIndex.textContent = isEn ? '[ LIBRARY ]' : '[ 書架 ]';

    if (st.overlayOpen) {
      renderTitleCarousel();
      renderManuscript(st.bookIndex, false);
      renderLibraryDrawer();
      if (renderer) {
        applyBookMaterialsTo3D(st.bookIndex);
        if (st.mode === 'open') applyOpenSpreadTextures(st.bookIndex, st.spreadIndex);
      }
      wake(500);
    }
  }

  /* ========================================================================
     11. High-Level Actions: Book Switch, Fast Flick, Open Book, 3D Page Turn
     ======================================================================== */
  function switchToBook(targetIdx, explicitDir) {
    const wrapped = ((targetIdx % WORKS.length) + WORKS.length) % WORKS.length;
    if (wrapped === st.bookIndex && !st.bookSwitch) return;
    if (st.mode !== 'closed') return;

    const dir = explicitDir || (wrapped > st.bookIndex ? 1 : -1);
    playPaperSfx('flutter');

    // Immediately transition full-scene color palette, backdrop art, carousel, rail, & manuscript!
    applySurfacePalette(wrapped);
    crossfadeBackdrop(wrapped);

    // Update UI indicators right away so the transition feels lush and cohesive
    const prevIdx = st.bookIndex;
    st.bookIndex = wrapped;
    renderTitleCarousel();
    renderScrollRail();
    renderManuscript(wrapped, true);
    renderLibraryDrawer();

    try {
      window.history.replaceState(null, '', `#book=${wrapped + 1}`);
    } catch (_) {}

    // Launch choreographed 3D book glide-tumble transition
    st.bookSwitch = {
      fromIdx: prevIdx,
      toIdx: wrapped,
      dir,
      startTime: performance.now(),
      duration: 680,
      swapped: false
    };
    wake(1100);
  }

  function triggerQuickFlick() {
    if (st.mode !== 'closed' || st.bookSwitch) return;
    // Inject brisk angular velocity so book spins ~360° and cracks open its front cover & fanned leaves!
    st.velY = 0.21;
    st.velX = 0.014;
    playPaperSfx('flutter');
    wake(2200);
  }

  function openCurrentBook() {
    if (st.mode !== 'closed' || st.openAnim) return;
    if (st.bookSwitch) {
      st.bookSwitch = null;
      if (closedRig) {
        closedRig.position.set(0, 0, 0);
        closedRig.scale.set(1, 1, 1);
      }
      applyBookMaterialsTo3D(st.bookIndex);
    }
    st.mode = 'opening';
    st.spreadIndex = 0;
    st.mobileSide = 'left';
    applyOpenSpreadTextures(st.bookIndex, 0);
    dom.reader.setAttribute('data-sp-mode', 'open');
    syncOpenControls();
    playPaperSfx('open');
    st.openAnim = {
      dir: 1,
      startTime: performance.now(),
      duration: 780
    };
    wake(1200);
  }

  function closeCurrentBook(onDone) {
    if (st.mode !== 'open' || st.openAnim) return;
    if (st.pageTurn) {
      st.pageTurn = null;
      turnFrontMesh.visible = false;
      turnBackMesh.visible = false;
      curlShadowMesh.visible = false;
    }
    toggleHighlighter('none');
    if (st.zoom) toggleZoom(false);
    st.mode = 'closing';
    playPaperSfx('open');
    st.openAnim = {
      dir: -1,
      startTime: performance.now(),
      duration: 680
    };
    wake(1100);
    if (typeof onDone === 'function') {
      setTimeout(onDone, 710);
    }
  }

  function turnPage(delta) {
    if (st.mode !== 'open' || st.openAnim || st.pageTurn) return;

    // On mobile single-page framing, step verso -> recto before curling to next spread
    if (isMobileLayout()) {
      if (delta > 0 && st.mobileSide === 'left') {
        st.mobileSide = 'right';
        syncOpenControls();
        playPaperSfx('flutter');
        wake(750);
        return;
      }
      if (delta < 0 && st.mobileSide === 'right') {
        st.mobileSide = 'left';
        syncOpenControls();
        playPaperSfx('flutter');
        wake(750);
        return;
      }
    }

    const nextSpread = st.spreadIndex + (delta > 0 ? 1 : -1);
    if (nextSpread < 0 || nextSpread >= SPREADS_PER_BOOK) return;

    const dir = delta > 0 ? 1 : -1;
    const curL = st.spreadIndex * 2;
    const curR = curL + 1;
    const nxtL = nextSpread * 2;
    const nxtR = nxtL + 1;

    if (dir > 0) {
      // Forward turn: right page (curR) curls left revealing nxtR underneath; back of curling leaf is nxtL
      turnFrontMat.map = getPageTexture(st.bookIndex, curR).tex;
      turnBackMat.map = getPageTexture(st.bookIndex, nxtL).tex;
      rightPageMat.map = getPageTexture(st.bookIndex, nxtR).tex;
      rightPageMat.needsUpdate = true;
      if (isMobileLayout()) st.mobileSide = 'left';
    } else {
      // Backward turn: left page (curL) curls right revealing nxtL underneath; back of curling leaf is nxtR
      turnFrontMat.map = getPageTexture(st.bookIndex, curL).tex;
      turnBackMat.map = getPageTexture(st.bookIndex, nxtR).tex;
      leftPageMat.map = getPageTexture(st.bookIndex, nxtL).tex;
      leftPageMat.needsUpdate = true;
      if (isMobileLayout()) st.mobileSide = 'right';
    }

    turnFrontMat.needsUpdate = true;
    turnBackMat.needsUpdate = true;
    turnFrontMesh.visible = true;
    turnBackMesh.visible = true;
    updateCylindricalCurlMesh(0, dir);

    playPaperSfx('turn');
    st.pageTurn = {
      fromSpread: st.spreadIndex,
      toSpread: nextSpread,
      dir,
      startTime: performance.now(),
      duration: 840
    };
    dom.folioLeft.textContent = pad2(nxtL);
    dom.folioRight.textContent = pad2(nxtR);
    wake(1200);
  }

  function setNightMode(enabled) {
    st.nightOverride = Boolean(enabled);
    dom.reader.setAttribute('data-sp-theme', st.nightOverride ? 'night' : 'book');
    dom.iconMoon.toggleAttribute('hidden', st.nightOverride);
    dom.iconSun.toggleAttribute('hidden', !st.nightOverride);
    try { localStorage.setItem('aws-book-night', st.nightOverride ? '1' : '0'); } catch (_) {}
    wake(300);
  }

  function toggleZoom(forceVal) {
    st.zoom = typeof forceVal === 'boolean' ? forceVal : !st.zoom;
    dom.reader.setAttribute('data-sp-zoom', String(st.zoom));
    dom.btnMag.setAttribute('aria-pressed', String(st.zoom));
    dom.floatMag.setAttribute('aria-pressed', String(st.zoom));
    setTimeout(resizeRenderer, 40);
    wake(600);
  }

  function toggleHighlighter(color) {
    if (color === 'none' || st.highlighter === color) st.highlighter = 'none';
    else st.highlighter = color;
    dom.reader.setAttribute('data-sp-hl', st.highlighter);
    dom.hlPink.setAttribute('aria-pressed', String(st.highlighter === 'pink'));
    dom.hlYellow.setAttribute('aria-pressed', String(st.highlighter === 'yellow'));
  }

  function toggleIndexDrawer(forceVal) {
    st.indexOpen = typeof forceVal === 'boolean' ? forceVal : !st.indexOpen;
    dom.indexDrawer.hidden = !st.indexOpen;
    if (st.indexOpen) renderLibraryDrawer();
  }

  function stopTour() {
    if (st.tourTimer) {
      clearInterval(st.tourTimer);
      st.tourTimer = null;
    }
    dom.tourIcon.textContent = '[ ▶ ]';
    dom.tourToggle.setAttribute('aria-pressed', 'false');
  }

  function toggleTour() {
    if (st.tourTimer) {
      stopTour();
      return;
    }
    dom.tourIcon.textContent = '[ ❚❚ ]';
    dom.tourToggle.setAttribute('aria-pressed', 'true');
    st.tourTimer = setInterval(() => {
      if (!st.overlayOpen) {
        stopTour();
        return;
      }
      if (st.mode === 'open') {
        if (st.spreadIndex < SPREADS_PER_BOOK - 1) turnPage(1);
        else closeCurrentBook(() => switchToBook(st.bookIndex + 1, 1));
      } else {
        switchToBook(st.bookIndex + 1, 1);
      }
    }, 4500);
  }

  function copyCurrentLink() {
    const isEn = API.getLang() === 'en';
    const hash = `#book=${st.bookIndex + 1}`;
    const url = `${window.location.origin}${window.location.pathname}${hash}`;
    try { window.history.replaceState(null, '', hash); } catch (_) {}
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    dom.copyToast.textContent = isEn ? '[ BOOK LINK COPIED ]' : '[ 已複製書冊連結 ]';
    dom.copyToast.classList.add('show');
    if (st.copyTimer) clearTimeout(st.copyTimer);
    st.copyTimer = setTimeout(() => dom.copyToast.classList.remove('show'), 2200);
  }

  /* ========================================================================
     12. Raycasted Clicks on 3D Open Pages (Highlighter, Plates, Launch CTA)
     ======================================================================== */
  function handleOpenPageClick(clientX, clientY) {
    if (!renderer || !camera || !raycaster) return;
    const rect = dom.canvas.getBoundingClientRect();
    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera({ x: ndcX, y: ndcY }, camera);

    const hits = raycaster.intersectObjects([leftPageMesh, rightPageMesh], false);
    if (!hits.length) return;

    const hit = hits[0];
    const side = hit.object.userData.side;
    const uv = hit.uv;
    const work = WORKS[st.bookIndex];
    const pageNum = st.spreadIndex * 2 + (side === 'right' ? 1 : 0);
    const regions = pageHitRegions[`${work.id}:${pageNum}`] || [];

    // 1) Active Pink/Yellow Highlighter: paint directly onto 3D curved paper!
    if (st.highlighter !== 'none') {
      const target = regions.find(
        (r) => r.type === 'highlight' && uv.x >= r.u0 && uv.x <= r.u1 && uv.y >= r.v0 && uv.y <= r.v1
      );
      if (target) {
        const hlKey = `${work.id}:${pageNum}:${target.id}`;
        if (st.highlights[hlKey] === st.highlighter) delete st.highlights[hlKey];
        else st.highlights[hlKey] = st.highlighter;
        const redrawn = getPageTexture(st.bookIndex, pageNum, true);
        if (side === 'left') { leftPageMat.map = redrawn.tex; leftPageMat.needsUpdate = true; }
        else { rightPageMat.map = redrawn.tex; rightPageMat.needsUpdate = true; }
        playPaperSfx('flutter');
        wake(400);
      }
      return;
    }

    // 2) Interactive Plate or Launch CTA hit
    const interactive = regions.find(
      (r) => (r.type === 'plate' || r.type === 'launch') && uv.x >= r.u0 && uv.x <= r.u1 && uv.y >= r.v0 && uv.y <= r.v1
    );
    if (interactive) {
      if (interactive.type === 'plate') {
        API.openLightbox(interactive.payload.workId, interactive.payload.photoIndex);
        return;
      }
      if (interactive.type === 'launch') {
        if (work.isArchive && work.archiveFiles && work.archiveFiles.length) {
          const a = document.createElement('a');
          a.href = work.archiveFiles[0].href;
          a.download = '';
          a.click();
        } else {
          window.location.href = work.href;
        }
        return;
      }
    }

    // 3) Outer page edge clicks turn pages naturally
    if (side === 'left' && uv.x < 0.32) turnPage(-1);
    else if (side === 'right' && uv.x > 0.68) turnPage(1);
  }

  /* ========================================================================
     13. Pointer, Fast-Flick, Scroll-Wheel & Keyboard Event Wiring
     ======================================================================== */
  function initInteractions() {
    let pDown = false;
    let pStartX = 0;
    let pStartY = 0;
    let pLastX = 0;
    let pLastY = 0;
    let pMoved = 0;
    let pLastTime = 0;

    dom.canvas.addEventListener('pointerdown', (e) => {
      if (e.button && e.button !== 0) return;
      pDown = true;
      st.dragging = true;
      st.dragAxis = null;
      pStartX = pLastX = e.clientX;
      pStartY = pLastY = e.clientY;
      pMoved = 0;
      pLastTime = performance.now();
      dom.canvas.setPointerCapture(e.pointerId);
      wake(800);
    });

    dom.canvas.addEventListener('pointermove', (e) => {
      if (!pDown) return;
      const now = performance.now();
      const dx = e.clientX - pLastX;
      const dy = e.clientY - pLastY;
      const totalDx = e.clientX - pStartX;
      const totalDy = e.clientY - pStartY;
      pMoved += Math.hypot(dx, dy);

      if (!st.dragAxis && Math.hypot(totalDx, totalDy) > 10) {
        st.dragAxis = Math.abs(totalDx) >= Math.abs(totalDy) * 0.85 ? 'x' : 'y';
      }

      if (st.mode === 'closed' && !st.bookSwitch) {
        if (st.dragAxis === 'x' || !isMobileLayout()) {
          // 360° free rotation + velocity tracking for fast-flick crack-open!
          const rotDeltaY = dx * 0.0115;
          const rotDeltaX = dy * 0.0052;
          st.rotY += rotDeltaY;
          st.rotX += rotDeltaX;
          const dtMs = Math.max(8, now - pLastTime);
          const instantVelY = (rotDeltaY / dtMs) * 16.6;
          st.velY = st.velY * 0.45 + instantVelY * 0.55;
          st.velX = (rotDeltaX / dtMs) * 10;
        } else if (isMobileLayout() && st.dragAxis === 'y') {
          // Subtle vertical drag anticipation on mobile before book switch
          st.scrollHintOffset = Math.max(-1, Math.min(1, -totalDy / 140));
        }
      }

      pLastX = e.clientX;
      pLastY = e.clientY;
      pLastTime = now;
      wake(900);
    });

    function endPointer(e) {
      if (!pDown) return;
      pDown = false;
      st.dragging = false;
      const totalDx = e.clientX - pStartX;
      const totalDy = e.clientY - pStartY;

      if (st.mode === 'closed' && !st.bookSwitch) {
        if (isMobileLayout() && st.dragAxis === 'y' && Math.abs(totalDy) > 54) {
          // Vertical swipe switches smoothly to next/previous book!
          switchToBook(st.bookIndex + (totalDy < 0 ? 1 : -1), totalDy < 0 ? 1 : -1);
        } else if (pMoved < 9) {
          // Crisp single click on closed book -> small inviting cover peek or double-click open
          st.velY = 0.075;
          wake(1000);
        } else {
          // Boost inertial spin slightly on deliberate flicks
          st.velY = Math.max(-0.34, Math.min(0.34, st.velY * 1.18));
          wake(2000);
        }
      } else if (st.mode === 'open') {
        if (Math.abs(totalDx) > 48 && Math.abs(totalDx) > Math.abs(totalDy) * 1.2) {
          turnPage(totalDx < 0 ? 1 : -1);
        } else if (pMoved < 10) {
          handleOpenPageClick(e.clientX, e.clientY);
        }
      }
      st.dragAxis = null;
    }

    dom.canvas.addEventListener('pointerup', endPointer);
    dom.canvas.addEventListener('pointercancel', endPointer);
    dom.canvas.addEventListener('dblclick', () => {
      if (st.mode === 'closed') openCurrentBook();
    });

    // Wheel Down / Up switches smoothly between the 13 Books (Stripe Press Interaction!)
    dom.reader.addEventListener('wheel', (e) => {
      if (!st.overlayOpen || st.indexOpen) return;
      // Allow normal vertical scroll inside right manuscript column when scrollable
      const inMs = e.target.closest('#sp-manuscript-col');
      if (inMs && inMs.scrollHeight > inMs.clientHeight + 6) {
        const atTop = inMs.scrollTop <= 1 && e.deltaY < 0;
        const atBot = inMs.scrollTop + inMs.clientHeight >= inMs.scrollHeight - 2 && e.deltaY > 0;
        if (!atTop && !atBot) return;
      }

      if (st.mode === 'open') {
        // Horizontal or vertical wheel turns pages inside open book
        e.preventDefault();
        if (st.pageTurn) return;
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        st.wheelAccum += delta;
        if (Math.abs(st.wheelAccum) >= 95) {
          const dir = st.wheelAccum > 0 ? 1 : -1;
          st.wheelAccum = 0;
          turnPage(dir);
        }
        return;
      }

      if (st.mode !== 'closed') return;
      e.preventDefault();
      if (st.bookSwitch) return;

      st.wheelAccum += e.deltaY;
      st.scrollHintOffset = Math.max(-0.9, Math.min(0.9, st.wheelAccum / 145));
      wake(600);

      clearTimeout(st.wheelTimer);
      st.wheelTimer = setTimeout(() => { st.wheelAccum = 0; }, 220);

      if (Math.abs(st.wheelAccum) >= 80) {
        const dir = st.wheelAccum > 0 ? 1 : -1;
        st.wheelAccum = 0;
        st.scrollHintOffset = 0;
        switchToBook(st.bookIndex + dir, dir);
      }
    }, { passive: false });

    // UI Button Controls
    dom.btnReturn.addEventListener('click', closeOverlay);
    dom.btnReturnMobile.addEventListener('click', closeOverlay);
    dom.btnWorks.addEventListener('click', () => toggleIndexDrawer());
    dom.btnIndex.addEventListener('click', () => toggleIndexDrawer());
    dom.transportTitle.addEventListener('click', () => toggleIndexDrawer());
    dom.bookCounterBtn.addEventListener('click', () => toggleIndexDrawer());
    dom.indexClose.addEventListener('click', () => toggleIndexDrawer(false));

    dom.btnLang.addEventListener('click', () => API.toggleLang());
    dom.btnTheme.addEventListener('click', () => setNightMode(!st.nightOverride));
    dom.floatMag.addEventListener('click', () => toggleZoom());
    dom.btnMag.addEventListener('click', () => toggleZoom());

    dom.bookPrev.addEventListener('click', () => switchToBook(st.bookIndex - 1, -1));
    dom.bookNext.addEventListener('click', () => switchToBook(st.bookIndex + 1, 1));
    dom.peekOpen.addEventListener('click', openCurrentBook);
    dom.btnOpenBook.addEventListener('click', openCurrentBook);
    dom.btnFlick.addEventListener('click', triggerQuickFlick);

    dom.prevPage.addEventListener('click', () => turnPage(-1));
    dom.nextPage.addEventListener('click', () => turnPage(1));
    dom.closeBook.addEventListener('click', () => closeCurrentBook());
    dom.spreadLink.addEventListener('click', copyCurrentLink);
    dom.hlPink.addEventListener('click', () => toggleHighlighter('pink'));
    dom.hlYellow.addEventListener('click', () => toggleHighlighter('yellow'));
    dom.tourToggle.addEventListener('click', toggleTour);

    if (typeof ResizeObserver === 'function' && dom.backdropCard) {
      const ro = new ResizeObserver(() => {
        if (st.overlayOpen) {
          resizeRenderer();
          centerCarouselItem();
          if (st.mode === 'open') syncOpenControls();
        }
      });
      ro.observe(dom.backdropCard);
    }
    window.addEventListener('resize', () => {
      if (st.overlayOpen) {
        resizeRenderer();
        centerCarouselItem();
      }
    });
  }

  /* ========================================================================
     14. Overlay Open / Close & Public Controller API
     ======================================================================== */
  function openOverlay(bookIdx) {
    API.closeMobileSidebar();
    if (typeof bookIdx === 'number' && Number.isFinite(bookIdx)) {
      st.bookIndex = Math.max(0, Math.min(WORKS.length - 1, bookIdx));
    }

    st.overlayOpen = true;
    st.mode = 'closed';
    st.spreadIndex = 0;
    st.mobileSide = 'left';
    st.rotY = 0.36;
    st.rotX = 0.075;
    st.velY = -0.045; // Subtle welcoming spin on entrance
    st.velX = 0;
    st.coverPeek = 0;
    st.bookSwitch = null;
    st.openAnim = null;
    st.pageTurn = null;

    dom.reader.hidden = false;
    dom.reader.setAttribute('data-sp-mode', 'closed');
    document.body.classList.add('no-scroll');

    applySurfacePalette(st.bookIndex);
    crossfadeBackdrop(st.bookIndex);
    syncLanguageUI();
    renderScrollRail();

    requestAnimationFrame(() => {
      dom.reader.classList.add('open');
      initThree();
      resizeRenderer();
      applyBookMaterialsTo3D(st.bookIndex);
      centerCarouselItem();
      wake(1800);
    });

    try {
      window.history.replaceState(null, '', `#book=${st.bookIndex + 1}`);
    } catch (_) {}
  }

  function closeOverlay() {
    if (!st.overlayOpen) return;
    stopTour();
    toggleIndexDrawer(false);
    toggleHighlighter('none');
    st.overlayOpen = false;
    st.bookSwitch = null;
    st.openAnim = null;
    st.pageTurn = null;
    if (st.rafId) {
      cancelAnimationFrame(st.rafId);
      st.rafId = null;
    }
    dom.reader.classList.remove('open');
    if (!API.isLightboxOpen() && !API.isIntroVisible()) {
      document.body.classList.remove('no-scroll');
    }
    setTimeout(() => {
      if (!st.overlayOpen) dom.reader.hidden = true;
    }, 280);
    try {
      if (window.location.hash.startsWith('#book')) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } catch (_) {}
  }

  function handleKeydown(e) {
    if (!st.overlayOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      if (st.indexOpen) toggleIndexDrawer(false);
      else if (st.mode === 'open') closeCurrentBook();
      else closeOverlay();
      return;
    }
    if (st.mode === 'open') {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); turnPage(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); turnPage(-1); }
    } else if (st.mode === 'closed') {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); switchToBook(st.bookIndex + 1, 1); }
      else if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); switchToBook(st.bookIndex - 1, -1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); st.velY = 0.19; wake(1800); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); st.velY = -0.19; wake(1800); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCurrentBook(); }
    }
  }

  // Restore saved night preference
  try {
    if (localStorage.getItem('aws-book-night') === '1') setNightMode(true);
  } catch (_) {}

  initInteractions();

  window.AWSBookPress = {
    open: openOverlay,
    close: closeOverlay,
    isOpen: () => st.overlayOpen,
    syncLanguage: syncLanguageUI,
    handleKeydown,
    switchToBook,
    openBook: openCurrentBook,
    closeBook: closeCurrentBook,
    flick: triggerQuickFlick,
    turnPage,
    getState: () => ({
      overlayOpen: st.overlayOpen,
      bookIndex: st.bookIndex,
      mode: st.mode,
      spreadIndex: st.spreadIndex,
      rotY: st.rotY,
      coverPeek: st.coverPeek,
      theme: themeFor(WORKS[st.bookIndex]).surfaceBg
    })
  };

  // Auto-open if URL has #book or #book=N, and respond to live hash navigation
  function syncFromHash() {
    const m = window.location.hash.match(/^#book(?:=(\d+))?$/);
    if (!m) return;
    const idx = m[1] ? Math.max(0, Math.min(WORKS.length - 1, Number(m[1]) - 1)) : 0;
    if (!st.overlayOpen) {
      openOverlay(idx);
    } else if (idx !== st.bookIndex) {
      if (st.mode === 'open') closeCurrentBook(() => switchToBook(idx));
      else switchToBook(idx);
    }
  }

  window.addEventListener('hashchange', syncFromHash);
  syncFromHash();
})();
