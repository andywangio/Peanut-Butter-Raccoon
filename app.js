(() => {
  'use strict';

  /* ========================================================================
     1. Bilingual UI Dictionary (Traditional Chinese / English)
     ======================================================================== */
  const UI_TEXT = {
    zh: {
      htmlLang: 'zh-Hant',
      pageTitle: 'Andy Wang Studio — Peanut Butter Raccoon 互動作品館',
      skipIntro: '略過開場並播放鈴聲',
      introAria: 'Andy Wang Studio 開場動畫',
      brandSub: 'Peanut Butter Raccoon · 作品典藏館',
      searchPlaceholder: '搜尋作品名稱、風格標籤或 HTML 檔名（例如：台式小鎮、日式小鎮、富士山）',
      searchAria: '搜尋作品',
      searchClearAria: '清除搜尋',
      replayIntro: '重播開場',
      replayIntroTitle: '重播 Andy Wang Studio 開場動畫',
      langBtnLabel: 'EN',
      langBtnTitle: 'Switch to English (切換為英文介面)',
      themeBtnTitle: '切換深色／淺色畫廊模式',
      githubBtnTitle: '前往 GitHub 原始碼倉庫',
      dateLabel: '更新',
      dateTitle: '最後更新日期',
      sidebarToggleAria: '切換左側導覽列',
      sideQuickTitle: '所有檔案直接開啟',
      sideFooter: '收錄 Peanut-Butter-Raccoon 倉庫全部 13 項作品與素材包。每張卡片皆可左右滑動預覽實機截圖，點擊立即進入網頁。',
      grid3Title: '標準三欄式瀏覽',
      grid2Title: '寬幅雙欄畫廊模式',
      heroTitle: 'Peanut Butter Raccoon 互動作品館',
      heroDesc: '完整收錄倉庫內所有 Three.js 微縮世界、互動遊戲與 3D 典藏檔案。每張卡片均配有可左右滑動的多角度實機截圖，先預覽畫面再一鍵直達完整互動網頁。',
      heroHintHtml: '卡片照片支援 <strong>左右拖曳滑動</strong> 與 <strong>全螢幕大圖預覽</strong>',
      bookBtnTitle: '立體書頁瀏覽',
      bookBtnSub: '3D PRESS BOOK',
      bookBtnTooltip: '切換為 Stripe Press 風格 3D 立體書頁瀏覽模式',
      spotlightHeading: '優先主打精選',
      spotlightSub: '最新旗艦三作 · 優先推薦體驗',
      mainHeading: '精選互動世界與微縮景觀',
      mainSub: '台日微縮 3D · 互動遊戲 · 開放原野魔法 · 互動聖誕典藏',
      ghibliHeading: '吉卜力特輯 · 延伸檔案與素材庫',
      ghibliSub: '獨立 3D 互動網頁與 2D/3D 建築參考模型壓縮檔',
      emptyTitle: '找不到符合條件的作品',
      emptyDesc: '試著更換關鍵字，或點選下方按鈕重設篩選檢視全部 13 項收錄。',
      emptyReset: '顯示全部作品',
      footerRightHtml: '全部作品均直接連結至倉庫內對應 HTML / ZIP 檔案 · 更新日期 <strong>12/26/2026</strong>',
      lbHighlightsTitle: '點進去可以體驗什麼',
      lbPrevAria: '上一張預覽照片',
      lbNextAria: '下一張預覽照片',
      lbCloseAria: '關閉預覽',
      openWeb: '開啟互動網頁',
      openWebNow: '立即開啟此互動網頁',
      galleryBtn: (n) => `大圖 (${n})`,
      galleryTitle: '全螢幕滑動看大圖',
      expandTitle: '放大預覽全部照片',
      downloadZip: (size) => `下載專案 ZIP (${size})`,
      downloadFile: (label, size) => `下載 ${label} (${size})`,
      extraRouteHint: (label, href) => `另可前往 ${label} (${href})`,
      resultMeta: (shown, total) => `顯示 ${shown} / ${total} 項作品`,
      mainCount: (n) => `${n} 件作品`,
      ghibliCount: (n) => `${n} 項收錄`,
      lbPreviewIndex: (i, total) => `截圖預覽 ${i} / ${total}`,
      quickLinkTitle: (fn) => `直接開啟 ${fn}`,
      prevSlideAria: '上一張預覽圖',
      nextSlideAria: '下一張預覽圖',
      dotAria: (n) => `顯示第 ${n} 張照片`,
      wipTag: '待開發',
      wipSub: '已收錄於倉庫並可直接搶先試玩 · 預覽照片待補上',
      // Stripe Press 3D Book Reader UI
      spReturnDesktop: '[ESC] 返回作品館',
      spReturnMobile: '返回作品館',
      spSubbarTag: '[ 典藏精選 · 3D 立體書頁版 ]',
      spWorksCount: (n) => `WORKS ${n}`,
      spIndexHeading: (n) => `[ 章節目錄 · 共 ${n} 跨頁 ]`,
      spCopied: '[ 已複製書頁連結 ]',
      spManuscriptKicker: '[ MANUSCRIPT + EDITION ]',
      spDescLabel: '[ DESCRIPTION ]',
      spByline: '+ by Andy Wang Studio +',
      spTocKicker: 'TABLE OF CONTENTS',
      spTocTitle: '作品典藏目錄',
      spPrefaceTitle: 'Peanut Butter Raccoon 互動作品典藏集',
      spPrefaceBody: '本冊完整收錄 Andy Wang Studio 創作的 13 件 Three.js 互動微縮世界、可玩遊戲與 3D 建築典藏。使用左右翻頁鍵、書角點擊或觸控滑動即可翻閱每一跨頁，亦可點選下方螢光筆標記段落或直達完整互動網頁。',
      spColophonTerm: 'COLOPHON',
      spColophonText: 'ANDY WANG PRESS · 精裝立體書頁介面\n尺寸比例 15.88 × 23.50 cm · Munken Cream 紙質光影\n收錄作品 13 項 · 更新日期 12/26/2026',
      spArchiveTerm: 'ARCHIVE FILE',
      spTagsTerm: 'KEY FEATURES',
      spCategoryTerm: 'COLLECTION',
      spLaunchAction: '開啟完整互動網頁',
      spDownloadAction: '下載專案壓縮檔',
      spGalleryAction: '全螢幕大圖預覽',
      spIndexAction: '檢視全書章節目錄',
      spIndexBtn: '[ 目錄 ]',
      spFigurePrefix: (ch, fig) => `圖 ${ch}.${fig} — `,
      spMobilePlateLink: '放大圖庫',
      spTourPlaying: '導覽中'
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'Andy Wang Studio — Peanut Butter Raccoon Interactive Portfolio',
      skipIntro: 'Skip Intro & Play Chime',
      introAria: 'Andy Wang Studio Opening Animation',
      brandSub: 'Peanut Butter Raccoon · Interactive Archive',
      searchPlaceholder: 'Search works, tags, or HTML filenames (e.g., Taiwan Town, Marionette, Japanese Town)',
      searchAria: 'Search portfolio works',
      searchClearAria: 'Clear search',
      replayIntro: 'Replay Intro',
      replayIntroTitle: 'Replay Andy Wang Studio opening animation',
      langBtnLabel: '中文',
      langBtnTitle: '切換為繁體中文介面 (Switch to Chinese)',
      themeBtnTitle: 'Toggle Dark / Light Gallery Mode',
      githubBtnTitle: 'Open GitHub Repository',
      dateLabel: 'Updated',
      dateTitle: 'Last Updated Date',
      sidebarToggleAria: 'Toggle navigation sidebar',
      sideQuickTitle: 'Direct File Launch',
      sideFooter: 'Complete archive of all 13 interactive works and asset packs in Peanut-Butter-Raccoon. Swipe any card to preview screenshots before launching.',
      grid3Title: '3-Column Standard Grid',
      grid2Title: '2-Column Wide Gallery',
      heroTitle: 'Peanut Butter Raccoon Interactive Portfolio',
      heroDesc: 'Explore every Three.js miniature world, playable web game, and 3D archive in this repository. Swipe multi-angle screenshots on each card before launching directly into the live HTML experience.',
      heroHintHtml: 'Cards support <strong>horizontal swipe</strong> &amp; <strong>fullscreen lightbox preview</strong>',
      bookBtnTitle: '3D Book Reader',
      bookBtnSub: '3D PRESS BOOK',
      bookBtnTooltip: 'Open Stripe Press–style 3D open-book reading mode',
      spotlightHeading: 'Featured Spotlight',
      spotlightSub: 'Latest flagship trio · Recommended first',
      mainHeading: 'Interactive Worlds & 3D Dioramas',
      mainSub: 'TW & JP 3D miniatures · Interactive games · Open-world magic · Holiday edition',
      ghibliHeading: 'Ghibli Collection · Standalone & 3D Assets',
      ghibliSub: 'Standalone 3D worlds & 18-model GLB project archive',
      emptyTitle: 'No matching works found',
      emptyDesc: 'Try a different keyword or reset the filters below to browse all 13 works.',
      emptyReset: 'Show All Works',
      footerRightHtml: 'Every work links directly to its HTML / ZIP file in this repository · Updated <strong>12/26/2026</strong>',
      lbHighlightsTitle: 'What You Can Experience Inside',
      lbPrevAria: 'Previous preview photo',
      lbNextAria: 'Next preview photo',
      lbCloseAria: 'Close preview',
      openWeb: 'Launch Experience',
      openWebNow: 'Launch Interactive Page',
      galleryBtn: (n) => `Gallery (${n})`,
      galleryTitle: 'Open fullscreen swipeable gallery',
      expandTitle: 'Expand all preview photos',
      downloadZip: (size) => `Download ZIP (${size})`,
      downloadFile: (label, size) => `Download ${label} (${size})`,
      extraRouteHint: (label, href) => `Also available via ${label} (${href})`,
      resultMeta: (shown, total) => `Showing ${shown} / ${total} works`,
      mainCount: (n) => `${n} works`,
      ghibliCount: (n) => `${n} items`,
      lbPreviewIndex: (i, total) => `Preview ${i} / ${total}`,
      quickLinkTitle: (fn) => `Open ${fn} directly`,
      prevSlideAria: 'Previous slide',
      nextSlideAria: 'Next slide',
      dotAria: (n) => `Show photo ${n}`,
      wipTag: 'In Dev',
      wipSub: 'Live prototype in repository · Preview screenshots coming soon',
      // Stripe Press 3D Book Reader UI
      spReturnDesktop: '[ESC] TO GALLERY',
      spReturnMobile: 'RETURN TO GALLERY',
      spSubbarTag: '[ NEW & FEATURED RELEASES ]',
      spWorksCount: (n) => `WORKS ${n}`,
      spIndexHeading: (n) => `[ TABLE OF CONTENTS · ${n} SPREADS ]`,
      spCopied: '[ SPREAD LINK COPIED ]',
      spManuscriptKicker: '[ MANUSCRIPT + EDITION ]',
      spDescLabel: '[ DESCRIPTION ]',
      spByline: '+ by Andy Wang Studio +',
      spTocKicker: 'TABLE OF CONTENTS',
      spTocTitle: 'Archive Contents',
      spPrefaceTitle: 'Peanut Butter Raccoon: Interactive Monograph',
      spPrefaceBody: 'This hardcover edition collects all 13 Three.js miniature worlds, playable web games, and 3D archives created by Andy Wang Studio. Turn pages with arrows, page corners, or swipe gestures, highlight favorite notes with the pink & yellow marker, or launch any live WebGL work directly from the page.',
      spColophonTerm: 'COLOPHON',
      spColophonText: 'ANDY WANG PRESS · Hardcover 3D Edition\nTrim 15.88 × 23.50 cm · Munken Print Cream shading\n13 Interactive Works · Updated 12/26/2026',
      spArchiveTerm: 'ARCHIVE FILE',
      spTagsTerm: 'KEY FEATURES',
      spCategoryTerm: 'COLLECTION',
      spLaunchAction: 'Hardcover — Launch Interactive Page',
      spDownloadAction: 'Download Full Project Archive',
      spGalleryAction: 'Open Fullscreen Lightbox Plates',
      spIndexAction: 'Browse Table of Contents',
      spIndexBtn: '[ INDEX ]',
      spFigurePrefix: (ch, fig) => `Fig. ${ch}.${fig} — `,
      spMobilePlateLink: 'Plates',
      spTourPlaying: 'TOURING'
    }
  };

  /* ========================================================================
     2. Complete Repository Catalog (Strict Priority Order + Full Bilingual
        Data + Thematic Emoji Badges)
     ======================================================================== */
  const WORKS = [
    {
      id: 'taiwan-town',
      section: 'spotlight',
      category: 'diorama',
      priorityLabel: '最新旗艦 · 島嶼都心雙世界',
      priorityLabelEn: 'LATEST FLAGSHIP · Island Metropolis',
      isHot: true,
      title: '台式小鎮・島嶼都心 · 十二面環島都會 × 六面巷弄漫遊',
      titleEn: 'Taiwan Town · Island Metropolis (12-Face × 6-Face)',
      shortTitleEn: 'Taiwan Town · Metropolis',
      filename: '台式小鎮・島嶼都心.html',
      href: './%E5%8F%B0%E5%BC%8F%E5%B0%8F%E9%8E%AE%E3%83%BB%E5%B3%B6%E5%B6%BC%E9%83%BD%E5%BF%83.html',
      size: '1.4 MB',
      badgeTone: 'teal',
      emblem: '🏝️',
      summary: '全新升級《台式小鎮・島嶼都心》— 從城市上空看見島嶼的日常！在「十二面・環島都會」以七條捷運、兩條台鐵與高鐵串聯十二座台灣城市並支援城際軌道路網與列車跟拍，或走進「六面・巷弄漫遊」刷悠遊卡搭捷運、展開街角尋寶與城市轉乘體驗。',
      summaryEn: 'The newly upgraded Taiwan Town · Island Metropolis! Explore 12 Taiwanese cities linked by 7 MRT lines, 2 TRA lines, HSR, grass light-rail, and train follow-cam in the foldable 12-Face Metropolis, or stroll street corners with EasyCard transit taps, transfer guides, and street-level quests in the 6-Face Cube.',
      tags: ['十二面展開', '七線捷運與雙向列車', '城際路網與跟拍', '六面巷弄與悠遊卡'],
      tagsEn: ['12-Face Unfold', '7 MRT & Rail Lines', 'Transit Map & Follow', '6-Face & EasyCard'],
      highlights: [
        '「十二面・環島都會」以七條捷運、兩條台鐵、高鐵與草地輕軌串起十二座台灣城市，內建「城際軌道路網」一覽並支援雙向列車即時跟拍與十二面平滑展開',
        '「六面・巷弄漫遊」提供第一／三人稱街頭散步、刷悠遊卡搭捷運從貓空直達高雄港灣、傍晚廟口小吃、城市轉乘指南與街角尋寶互動',
        '完整內建 Andy Wang Studio 開場動畫、日夜與天氣切換、雙語介面、島嶼圖鑑搜尋以及針對手機觸控最佳化的無重疊漫遊操作介面'
      ],
      highlightsEn: [
        '12-Face Island Metropolis links 12 cities via 7 MRT lines, 2 TRA lines, HSR, and grass light-rail with an interactive intercity rail map, bidirectional train follow-cam, and smooth unfolding',
        '6-Face Street Walk supports 1st/3rd-person strolling, EasyCard MRT tap rides from Maokong to Kaohsiung Harbor, temple-front street food, city transfer guide, and corner treasure hunts',
        'Complete with Andy Wang Studio intro, day/night & weather modes, bilingual UI, searchable island atlas, and mobile-optimized touch controls'
      ],
      photos: [
        {
          src: './assets/previews/taiwan-town-1.jpg',
          caption: '十二面・環島都會 · 台北 101 夜景、七條捷運高架軌道路網與雙向列車',
          captionEn: '12-Face Island Metropolis · Illuminated Taipei 101 skyline, 7 elevated MRT lines & bidirectional rail'
        },
        {
          src: './assets/previews/taiwan-town-2.jpg',
          caption: '六面・巷弄漫遊 · 升級版六面折疊台灣都會、立體軌道與街頭漫步',
          captionEn: '6-Face Street Walk · Upgraded foldable Taiwanese city cube with elevated rails & EasyCard transit'
        },
        {
          src: './assets/previews/taiwan-town-3.jpg',
          caption: '雙世界入口大廳 · 一鍵啟程十二面環島都會或六面巷弄漫遊',
          captionEn: 'Dual-World Launcher · Start in either the 12-Face Island Metropolis or 6-Face Street Walk'
        }
      ]
    },
    {
      id: 'japanese-town',
      section: 'spotlight',
      category: 'diorama',
      priorityLabel: '旗艦優先 · 雙世界 50×',
      priorityLabelEn: 'TOP PRIORITY · Dual-World 50×',
      isHot: true,
      title: '日式小鎮 · 雙世界 50× 典藏版',
      titleEn: 'Japanese Town · Dual-World 50× Edition',
      shortTitleEn: 'Japanese Town',
      filename: '日式小鎮.html',
      href: './%E6%97%A5%E5%BC%8F%E5%B0%8F%E9%8E%AE.html',
      size: '5.7 MB',
      badgeTone: 'gold',
      emblem: '🏯',
      summary: '集結六面立體「星球模式」與五區全景「平地模式」兩大可切換世界，包含雙向新幹線、高架電車、交通連貫系統、動態行人與高密度日式街景。',
      summaryEn: 'Two switchable 3D worlds in one experience: a 6-face wrap-around Planet Mode and a 5-district Flat Mode featuring bidirectional Shinkansen trains, elevated trams, continuous traffic, lively pedestrians, and dense Japanese streetscapes.',
      tags: ['星球模式 × 平地模式', '50× 細節強化', '雙向軌道交通', 'Three.js'],
      tagsEn: ['Planet × Flat Mode', '50× Detail Upgrade', 'Bidirectional Rail', 'Three.js'],
      highlights: [
        '開啟後直接進入雙世界啟動頁，自由切換六面環繞「星球模式」或五區「平地模式」',
        '高架新幹線、路面電車、公車與一般車輛雙向運行，紅綠燈與路口動線完整連貫',
        '支援自由漫遊、視角切換、駕駛跟隨與豐富日式街景互動細節'
      ],
      highlightsEn: [
        'Opens with a dual-world launcher to freely explore either the 6-face Planet Mode or the 5-district Flat Mode',
        'Elevated Shinkansen, streetcars, buses, and city traffic flow continuously across synchronized intersections',
        'Supports free camera orbit, viewpoint switching, follow-drive mode, and richly detailed Japanese town life'
      ],
      photos: [
        {
          src: './assets/previews/japanese-town-1.jpg',
          caption: '星球模式 · 六面立體環繞城鎮與高架雙向新幹線',
          captionEn: 'Planet Mode · 6-face miniature globe wrapped with elevated bidirectional Shinkansen tracks'
        },
        {
          src: './assets/previews/japanese-town-2.jpg',
          caption: '平地模式 · 五區全景高密度商業街、高架車站與河岸碼頭',
          captionEn: 'Flat Mode · 5-district panorama with commercial streets, elevated station, and riverside pier'
        },
        {
          src: './assets/previews/japanese-town-3.jpg',
          caption: '雙世界選擇大廳 · 一鍵出發探索兩套完整微縮地圖',
          captionEn: 'Dual-World Launcher · Jump directly into either complete miniature world'
        }
      ]
    },
    {
      id: 'lunch-run',
      section: 'spotlight',
      category: 'game',
      priorityLabel: '旗艦優先 · 12 代可玩典藏',
      priorityLabelEn: 'TOP PRIORITY · 12 Playable Builds',
      isHot: true,
      title: '午餐大逃亡 · Lunch Run v6–v17 版本典藏',
      titleEn: 'Lunch Run · v6–v17 Complete Archive',
      shortTitleEn: 'Lunch Run v6–v17',
      filename: 'Lunch Run v6-v17.html',
      href: './Lunch%20Run%20v6-v17.html',
      size: '8.3 MB',
      badgeTone: 'coral',
      emblem: '🏎️',
      summary: '完整收錄 V6 至 V17 共 12 代可遊玩版本！在台北夜街與河岸展開極速送餐大逃亡，含 10 款車輛自訂車庫、滑翔尾翼、雙向跳台與幽浮戰機空襲。',
      summaryEn: 'Play all 12 evolutionary builds from V6 through V17 in one hub! Tear through Taipei night streets and riverfront ramps with a 10-car custom garage, gliding wings, stunt jumps, and UFO airstrikes.',
      tags: ['V6–V17 全收錄', '10 款車輛車庫', '台北街景追逐', '可玩遊戲'],
      tagsEn: ['V6–V17 Archive', '10-Car Garage', 'Taipei Street Chase', 'Playable Game'],
      highlights: [
        '內建版本典藏大廳，點選 V6 到最新 V17 任一版本即可馬上開玩，還能直接匯出 V17 單檔',
        'V17 逃亡車庫提供 10 款車型塗裝、滑翔尾翼與動物角色自訂，極速與耐久數值各異',
        '包含台灣鬧區看板、夜市、雙向跳台、飛碟光束掃描與紅圈空襲閃避機制'
      ],
      highlightsEn: [
        'Built-in version hall lets you launch any build from V6 to V17 immediately or export standalone V17 HTML',
        'V17 Getaway Garage includes 10 customizable vehicles, gliding wings, and animal drivers with distinct stats',
        'Features Taiwanese street signage, night markets, dual ramps, UFO scanning beams, and red-zone airstrike dodges'
      ],
      photos: [
        {
          src: './assets/previews/lunch-run-1.jpg',
          caption: '主視覺封面 · 台北夜街警車圍捕與外送極速狂飆',
          captionEn: 'Key Visual · High-speed delivery escape through neon-lit Taipei night streets'
        },
        {
          src: './assets/previews/lunch-run-3.jpg',
          caption: 'V17 實戰街頭追逐 · 台北鬧區、警車圍捕、撞開標語與即時雷達 HUD',
          captionEn: 'V17 Live Chase Gameplay · Smashing street signs past police cruisers with real-time radar HUD'
        },
        {
          src: './assets/previews/lunch-run-2.jpg',
          caption: '版本典藏大廳 · V6 至 V17 共 12 個演化版本任選暢玩',
          captionEn: 'Version Archive Hall · Pick and play any release from V6 through V17'
        }
      ]
    },
    {
      id: 'marionette',
      section: 'main',
      category: 'game',
      isWip: true,
      priorityLabel: '待開發 · 50× 3D 懸絲木偶對戰',
      priorityLabelEn: 'IN DEVELOPMENT · 50× 3D Puppet Duel',
      title: 'Marionette 3D · 懸絲決戰（50× 精修版）',
      titleEn: 'Marionette 3D · Puppet Arena (50× Edition)',
      shortTitleEn: 'Marionette 3D (In Dev)',
      filename: 'Marionette.html',
      href: './Marionette.html',
      size: '3.4 MB · 待開發',
      sizeEn: '3.4 MB · In Dev',
      badgeTone: 'coral',
      emblem: '🎭',
      summary: '【待開發方案 · 50× 3D 全面精修】採用 Three.js 即時 3D 劇院與 myassetroom.com 真實骨骼 GLB 模型（6 位 3D 木偶鬥士＋雙座 3D 水晶吊燈＋PBR 實木／天鵝絨／金箔材質），結合 Webcam 4 手粒子偵測、極簡工作坊介面、3 分頁圖解大全與 6 關實戰互動教學。',
      summaryEn: '[In Development · 50× 3D Overhaul] Powered by a real-time Three.js 3D theatre with rigged GLB fighters, Crystal Chandeliers, and PBR wood/velvet/gold materials from myassetroom.com, paired with 4-hand webcam particle tracking, minimalist studio UI, a 3-tab illustrated guide, and a 6-step interactive bootcamp.',
      tags: ['待開發', 'Three.js 3D GLB', '4 手同鏡頭對戰', '6 關互動教學'],
      tagsEn: ['In Development', 'Three.js 3D GLB', '4-Hand 2P Webcam', '6-Step Bootcamp'],
      highlights: [
        '6 隻真實骨骼動畫 3D GLB 木偶（聖輝女騎士、戲班丑角、禁衛長戟、緋夜伯爵、血鐵狂戰、黃金隊長）＋ 實時骨骼牽引 3D 發光絲線與水晶吊燈劇院',
        '極簡暗橄欖＋萊姆綠工作坊介面：側滑設定抽屜整合血量／回合／選角／4 座 3D 舞台，內建 3 分頁 SVG 完整教學與 6 關實戰互動教學關卡',
        '支援 1P 雙手完整操偶、2P 同鏡頭四手對戰、2P 同鏡頭單手對戰與鍵盤滑鼠即時體驗，右側提供 60 FPS 粒子手勢偵測窗與 6 大手勢速覽'
      ],
      highlightsEn: [
        '6 rigged 3D GLB puppet fighters with real-time bone-anchored 3D silk strings, carved wooden crossbars, Crystal Chandeliers, and PBR wood/velvet/gold theatre stages',
        'Minimalist dark charcoal-olive & lime studio UI with slide-over Settings Drawer, 3-tab SVG visual tutorial modal, and a live 6-step guided interactive bootcamp',
        'Supports 1P Dual-Hand, 2P 4-Hand shared-camera, 2P Single-Hand, and Keyboard/Mouse play with a live 60 FPS particle hand sensor and 6-row reactive gesture cheat-sheet'
      ],
      photos: []
    },
    {
      id: 'mountain-fuji',
      section: 'main',
      category: 'diorama',
      priorityLabel: '20× 日式地景',
      priorityLabelEn: '20× Japanese Landscape',
      title: '富士山 · 河口湖與富士急鐵道 20× 微縮世界',
      titleEn: 'Mount Fuji · Lake Kawaguchi & Fujikyu 20× Diorama',
      shortTitleEn: 'Mount Fuji',
      filename: 'Mountain Fuji.html',
      href: './Mountain%20Fuji.html',
      size: '1.1 MB',
      badgeTone: 'teal',
      emblem: '🗻',
      summary: '20 倍細節打造的實體富士山全景沙盤：四面雙向環山鐵道、斯巴魯線高架公路直達五合目展望台、忠靈塔、河口湖波紋遊船、白糸瀑布與赤富士／夏夜光龍光影。',
      summaryEn: 'A 20× detail solid Mount Fuji diorama featuring a 4-sided bidirectional loop railway, the Subaru Line viaduct up to the 5th Station, Chureito Pagoda, Lake Kawaguchi boats, Shiraito Falls, and seasonal/lighting modes.',
      tags: ['四面雙向鐵道', '9 組特寫機位', '四季與赤富士', 'Three.js'],
      tagsEn: ['4-Sided Double Rail', '9 Camera Presets', 'Seasons & Red Fuji', 'Three.js'],
      highlights: [
        '高聳不透明富士主峰與地質層積岩底座，整合忠靈塔、西側多寶塔與北麓白糸瀑布',
        '四面閉合雙線富士急鐵道搭配山洞隧道，斯巴魯線公路載著觀光巴士直上五合目展望台',
        '支援晴天、赤富士、鑽石富士、夏夜光龍四種光影與春／秋／冬三季自由切換'
      ],
      highlightsEn: [
        'Solid towering Mount Fuji on a sedimentary rock plinth with Chureito Pagoda, West Temple, and Shiraito Waterfalls',
        'Closed 4-sided double-track Fujikyu railway with tunnels plus Subaru Line tour buses climbing to the 5th Station',
        'Switch between Clear Sky, Red Fuji, Diamond Fuji, Summer Night Climb, and Spring / Autumn / Winter seasons'
      ],
      photos: [
        {
          src: './assets/previews/mount-fuji-1.jpg',
          caption: '全景沙盤 · 實體富士雪頂、河口湖遊船與四面雙向鐵道',
          captionEn: 'Full Diorama Overview · Snow-capped Fuji peak, Lake Kawaguchi boats, and 4-sided double-track railway'
        },
        {
          src: './assets/previews/mount-fuji-2.jpg',
          caption: '忠靈塔與五合目 · 朱紅五重塔、櫻吹雪與山頂觀光展望平台',
          captionEn: 'Chureito Pagoda & 5th Station · Vermilion pagoda, drifting cherry blossoms, and mountain observatory'
        },
        {
          src: './assets/previews/mount-fuji-4.jpg',
          caption: '夏夜光龍 · 夜間登山燈火、全區街燈與層積岩底座',
          captionEn: 'Summer Night Climb · Glowing summit trail lights, illuminated town streets, and layered rock plinth'
        }
      ]
    },
    {
      id: 'onsen-station',
      section: 'main',
      category: 'diorama',
      priorityLabel: '鐵道微縮',
      priorityLabelEn: 'Railway Diorama',
      title: '湯之原中央駅 JY-12 · 日系大溫泉車站',
      titleEn: 'Yunohara Central Station JY-12 · Grand Onsen Hub',
      shortTitleEn: 'Grand Onsen Station',
      filename: 'Japanese Grand Onsen Station.html',
      href: './Japanese%20Grand%20Onsen%20Station.html',
      size: '776 KB',
      badgeTone: 'gold',
      emblem: '🚉',
      summary: '高密度日系大車站與溫泉街區沙盤：雙向列車進站停靠、透明玻璃觀光電梯、跨站天橋、站前圓環公車計程車、溫泉足湯鳥居與可切換雨夜／晴晝氛圍。',
      summaryEn: 'A dense Japanese grand railway station & hot-spring plaza diorama with bidirectional trains, glass elevators, pedestrian overpass, bus/taxi roundabout, onsen footbath torii, and rainy-night/daylight toggle.',
      tags: ['列車調速與暫停', '透明電梯與天橋', '雨夜／白晝切換', '溫泉足湯'],
      tagsEn: ['Train Speed & Pause', 'Glass Elevators', 'Rainy Night / Day', 'Onsen Footbath'],
      highlights: [
        '內建運行／暫停、速度調節、6 組景點機位與復位功能，雙向列車由隧道穩定進出',
        '站前廣場結合透明玻璃電梯、自動剪票口、月台小賣部展示櫃、公車與計程車動線',
        '細緻雨滴與路面波紋可獨立開關，搭配天然溫泉鳥居與夜間暖色燈籠氛圍'
      ],
      highlightsEn: [
        'Includes play/pause, speed slider, 6 camera presets, and camera reset with trains smoothly entering/exiting tunnels',
        'Features glass elevators, automatic ticket gates, detailed platform kiosks, buses, and rotating taxi plaza traffic',
        'Toggleable rain & puddle ripples paired with warm onsen lanterns and a bright daylight inspection mode'
      ],
      photos: [
        {
          src: './assets/previews/onsen-station-2.jpg',
          caption: '雨夜全景 · 湯之原中央駅 JY-12、高架天橋與多棟站後大樓',
          captionEn: 'Rainy Night Overview · Yunohara Central Station JY-12, footbridge, and skyline towers'
        },
        {
          src: './assets/previews/onsen-station-1.jpg',
          caption: '雨夜互動介面 · 站前圓環、特急月台與相機機位控制列',
          captionEn: 'Interactive Controls · Station rotary, express platform, and preset camera toolbar'
        },
        {
          src: './assets/previews/onsen-station-3.jpg',
          caption: '晴朗白晝模式 · 清楚展現溫泉街區、車站架構與層積岩底座',
          captionEn: 'Daylight Mode · Crisp view of the onsen plaza, station concourse, and geological base'
        }
      ]
    },
    {
      id: 'japanese-street',
      section: 'main',
      category: 'diorama',
      priorityLabel: '三渲二街景',
      priorityLabelEn: 'Anime-Shaded Street',
      title: '雨夜日本商業街口 · 三渲二微縮鬧區',
      titleEn: 'Rainy Night Japanese Commercial District',
      shortTitleEn: 'Japanese Street',
      filename: 'Japanese street.html',
      href: './Japanese%20street.html',
      size: '693 KB',
      badgeTone: 'teal',
      emblem: '🏮',
      summary: '日式二次元動畫風格雨夜商業鬧區：大面積透視便利商店（含貨架與自動門）、多層鉛筆大樓、拉麵店、居酒屋、遊戲中心、交番派出所、地鐵出口與高架電車。',
      summaryEn: 'An anime-styled rainy night Tokyo commercial intersection packed with full 3D interiors: a glowing 24H konbini with sliding doors, pencil buildings, ramen shop, izakaya, arcade, koban police box, subway entrance, and elevated commuter train.',
      tags: ['全建築立體內裝', '霓虹倒影積水', '紅綠燈與撐傘行人', '三渲二'],
      tagsEn: ['Full 3D Interiors', 'Neon Wet Asphalt', 'Umbrella Pedestrians', 'Toon Shading'],
      highlights: [
        '便利商店、拉麵店、居酒屋、藥妝店與遊戲中心皆含立體室內陳設與冷暖色溫對比',
        '完整日式街道細節：導盲磚、凸面鏡、投幣停車場翻板鎖、駐輪場腳踏車、架空電線',
        '持續微雨、積水波紋、自動門開合、撐傘行人過馬路與計程車／貨車臨停動態'
      ],
      highlightsEn: [
        'Every storefront—konbini, ramen shop, izakaya, drugstore, and arcade—features detailed 3D interiors and warm/cool lighting',
        'Authentic street props: tactile paving, convex mirrors, coin parking flap locks, bike shelter, and overhead power lines',
        'Animated rain, puddle ripples, sliding automatic doors, umbrella pedestrians crossing signals, and parked delivery trucks'
      ],
      photos: [
        {
          src: './assets/previews/japanese-street-3.jpg',
          caption: '高架電車與層積岩 · 雙節通勤電車、投幣停車場、駐輪場與地質底座',
          captionEn: 'Elevated Train & Plinth · Commuter rail, coin parking lot, bike shelter, and layered rock base'
        },
        {
          src: './assets/previews/japanese-street-1.jpg',
          caption: '正面全景俯瞰 · 24H 便利商店、鉛筆大樓霓虹燈箱與地鐵出口',
          captionEn: 'Full Intersection Overview · 24H konbini, glowing pencil-building signs, and subway exit'
        },
        {
          src: './assets/previews/japanese-street-2.jpg',
          caption: '鬧區街角特寫 · 溫暖店內透視、雨夜濕地反光與斑馬線號誌',
          captionEn: 'Corner Close-Up · Warm shop interiors contrasting against neon-lit wet crosswalks'
        }
      ]
    },
    {
      id: 'fishing-port',
      section: 'main',
      category: 'diorama',
      priorityLabel: '經典風格原點',
      priorityLabelEn: 'Signature Style Origin',
      title: '潮見漁港 · 夏日驟雨微縮港灣',
      titleEn: 'Shiomi Fishing Port · Summer Shower Diorama',
      shortTitleEn: 'Fishing Port',
      filename: 'fishing port.html',
      href: './fishing%20port.html',
      size: '656 KB',
      badgeTone: 'teal',
      emblem: '⛵',
      summary: 'Andy Wang Studio 微縮三渲二美學的經典代表作！雨夜港灣中旋轉的紅白燈塔光束、隨波起伏的漁船、熱鬧漁市棚架、海上養殖箱網與山坡鳥居。',
      summaryEn: 'The signature aesthetic origin of Andy Wang Studio’s miniature dioramas: a sweeping lighthouse beam over a rainy harbor, bobbing fishing boats, bustling fish-market stalls, offshore aquaculture pens, and a hillside torii.',
      tags: ['旋轉燈塔光束', '動態海浪與驟雨', '漁市人物互動', '層積底座'],
      tagsEn: ['Sweeping Lighthouse', 'Animated Waves & Rain', 'Harbor Market Life', 'Seabed Plinth'],
      highlights: [
        '紅白條紋燈塔持續旋轉投射暖黃光束，照亮細雨中的潮見港與泊岸漁船',
        '岸邊設有漁貨吊車、彩條帳篷朝市攤位、貨車裝卸與撐傘／穿雨衣的人物動態',
        '半透明海床斷面底座呈現礁石與養殖箱網，支援 360° 自由旋轉與縮放欣賞'
      ],
      highlightsEn: [
        'Red-and-white striped lighthouse sweeps a warm volumetric beam across rain-drenched fishing boats',
        'Pier features a cargo crane, striped morning-market canopies, delivery trucks, and raincoat/umbrella figures',
        'Translucent ocean cross-section reveals seabed rocks and circular aquaculture cages from every 360° orbit angle'
      ],
      photos: [
        {
          src: './assets/previews/fishing-port-2.jpg',
          caption: '燈塔與朝市 · 旋轉探照光束、港邊市集與雨中泊船',
          captionEn: 'Lighthouse & Market · Sweeping searchlight beam, dockside stalls, and moored trawlers'
        },
        {
          src: './assets/previews/fishing-port-3.jpg',
          caption: '背面港灣視角 · 海上圓形箱網養殖場、防波堤與山坡聚落',
          captionEn: 'Rear Harbor View · Offshore circular fish pens, breakwater pier, and hillside village'
        },
        {
          src: './assets/previews/fishing-port-1.jpg',
          caption: '經典俯瞰視角 · 夏日驟雨氛圍與海床剖面底座細節',
          captionEn: 'Classic Isometric Angle · Summer shower atmosphere and translucent seabed plinth'
        }
      ]
    },
    {
      id: 'oneirium',
      section: 'main',
      category: 'game',
      priorityLabel: '3D 魔法動作',
      priorityLabelEn: '3D Magic Action',
      title: 'Oneirium · 星隕谷 3D 魔法原野',
      titleEn: 'Oneirium · Starfall Valley 3D Magic Meadow',
      shortTitleEn: 'Oneirium',
      filename: 'oneirium/index.html',
      href: './oneirium/index.html',
      extraLink: { label: 'Garden 入口', labelEn: 'Garden Entry', href: './oneirium/garden.html' },
      size: 'WebGL 專案',
      sizeEn: 'WebGL App',
      badgeTone: 'coral',
      emblem: '🪄',
      summary: '療癒奇幻風格的 3D 開放花海原野與法術對決體驗！漫步於微風吹拂的野花草地，施放火焰、雷電、護盾、石牆與瞬移衝刺等符文法術（含 garden.html 入口）。',
      summaryEn: 'A whimsical 3D open-meadow spellcasting adventure! Roam sun-dappled wildflower hills casting fire, lightning, ward shields, stone walls, and dash runes (also accessible via garden.html).',
      tags: ['開放草地花海', '符文法術施放', '3D 即時渲染', '互動戰鬥'],
      tagsEn: ['Open Flower Meadow', 'Rune Spellcasting', 'Real-Time 3D', 'Magic Combat'],
      highlights: [
        '廣闊的三維手繪風格花海原野、遠方雪峰與古代石陣遺址，光影柔和夢幻',
        '內建多種元素符文（烈焰、閃電、護盾、岩壁與衝刺），支援鍵盤滑鼠與互動操作',
        '同時收錄 companion 路由 oneirium/garden.html，點選直接無縫載入星隕谷主場'
      ],
      highlightsEn: [
        'Expansive painterly wildflower meadow with distant snow peaks and ancient stone ruins',
        'Cast elemental runes—fire, lightning, protective wards, earth walls, and arcane dashes',
        'Includes the companion route oneirium/garden.html linking seamlessly into Starfall Valley'
      ],
      photos: [
        {
          src: './assets/previews/oneirium-1.jpg',
          caption: '星隕谷原野實景 · 繁花草地、遠方雪山與法師對決光束',
          captionEn: 'Starfall Valley · Wildflower meadow, distant peaks, and arcane duel beam'
        },
        {
          src: './assets/previews/oneirium-2.jpg',
          caption: '實機探索視角 · 小魔法師漫步野花小徑與浮動魔晶史萊姆',
          captionEn: 'Live Exploration · Young mage strolling the flower trail past floating crystal slimes'
        },
        {
          src: './assets/previews/oneirium-3.jpg',
          caption: '奇幻林間生態 · 飛翔紅金剛鸚鵡、寶箱藥水桌與晴空山谷',
          captionEn: 'Living Meadow · Soaring macaws, treasure potion table, and sunlit valley skies'
        }
      ]
    },
    {
      id: 'christmas-v3',
      section: 'main',
      category: 'seasonal',
      priorityLabel: '節慶互動 v3',
      priorityLabelEn: 'Holiday Edition v3',
      title: 'Raccoon Christmas Tree v3 · 互動星光聖誕樹',
      titleEn: 'Raccoon Christmas Tree v3 · Interactive Starlight Tree',
      shortTitleEn: 'Raccoon Christmas Tree v3',
      filename: 'Andy-Christmas-Tree-v3.html',
      href: './Andy-Christmas-Tree-v3.html',
      size: '9.3 MB',
      badgeTone: 'gold',
      emblem: '🎄',
      summary: '第三代旗艦版浣熊星光聖誕樹！滿樹立體小浣熊吊飾與香檳金螺旋星塵粒子，開場附限定滿屏動畫影片，支援鏡頭手勢控制、自訂聖誕祝福標語與多主題配色。',
      summaryEn: 'Flagship v3 Raccoon Christmas Tree featuring a fullscreen Limited Edition MP4 intro right after the Studio bumper, 3D raccoon ornaments, champagne-gold stardust spirals, webcam hand gestures, and custom greetings.',
      tags: ['滿屏限定開場影片', '立體浣熊吊飾', '鏡頭手勢控制', '自訂祝福文字'],
      tagsEn: ['Fullscreen Intro Video', '3D Raccoon Ornaments', 'Hand Gestures', 'Custom Greetings'],
      highlights: [
        'Studio 開場後銜接滿屏「花生醬浣熊 LIMITED EDITION」溫馨動畫影片（直立手機自動完整不裁切），播畢自動進入 3D 聖誕樹',
        '數十隻精細立體小浣熊環繞成璀璨聖誕樹，支援鏡頭手勢互動、滑鼠拖曳與手機單指環繞／雙指捏合縮放及行動端流暢最佳化',
        '內建香檳金與松煙綠等高級配色切換，可輸入個人化節慶祝福標語、自由配置樹上與地面動物並匯出紀念海報'
      ],
      highlightsEn: [
        'Plays the Peanut Butter Raccoon LIMITED EDITION intro film (full uncropped framing on portrait phones) before entering the 3D tree',
        'Dozens of 3D raccoon ornaments orbit in sparkling stardust with webcam gestures, smooth mouse orbit, and mobile touch/pinch-zoom optimization',
        'Includes Champagne Gold & Pine Smoke themes, custom holiday greeting text, customizable animals, and high-res poster export'
      ],
      photos: [
        {
          src: './assets/previews/christmas-v3-1.jpg',
          caption: '正面全景 · 滿滿立體浣熊吊飾、螺旋星塵與璀璨樹頂星芒',
          captionEn: 'Front Panorama · 3D raccoon ornaments, spiraling stardust, and glowing star topper'
        },
        {
          src: './assets/previews/christmas-v3-2.jpg',
          caption: '限定滿屏開場動畫 · 花生醬浣熊 LIMITED EDITION 溫馨冬夜影片',
          captionEn: 'Limited Edition Fullscreen Video · Cozy winter Peanut Butter Raccoon intro film'
        },
        {
          src: './assets/previews/christmas-v3-3.jpg',
          caption: '環繞細節 · 柔焦星塵散景與溫潤香檳金光暈',
          captionEn: 'Orbital Detail · Soft bokeh stardust particles and warm champagne-gold glow'
        }
      ]
    },

    /* ==================== REAR SECTION: GHIBLI COLLECTION ==================== */
    {
      id: 'ghibli-valley',
      section: 'ghibli',
      category: 'ghibli',
      priorityLabel: '吉卜力特輯 · 九扇門新版',
      priorityLabelEn: 'Ghibli Special · Nine Doors Edition',
      title: '吉普力山谷・九扇門 · 28 層室內探索與手記版',
      titleEn: 'Ghibli Valley · Nine Doors & 28-Floor Field Journal',
      shortTitleEn: 'Ghibli Valley · Nine Doors',
      filename: '吉普力山谷・九扇門.html',
      href: './%E5%90%89%E6%99%AE%E5%8A%9B%E5%B1%B1%E8%B0%B7%E3%83%BB%E4%B9%9D%E6%89%87%E9%96%80.html',
      size: '11.0 MB',
      badgeTone: 'teal',
      emblem: '🚪',
      summary: '全新精修「九扇門」離線單檔版吉普力山谷！循著水聲走過朱橋、推開 9 座經典地標大門深入共 28 層立體室內空間，帶著隨行橘貓與每層居民交談、操作機關、蒐集 9 枚旅行印章解鎖「山谷飛船巡遊」，支援朱橋晴光／黃金時刻／藍調暮色與完整／遺跡切換。',
      summaryEn: 'The all-new Nine Doors standalone Ghibli Valley! Cross the vermilion bridge and open all 9 landmark doors across 28 enterable interior floors with a following orange tabby cat, meet residents, trigger mechanisms, collect all 9 Field Journal stamps to unlock the Valley Airship tour, and switch between 3 lighting moods and intact/ruined states.',
      tags: ['九扇門 28 層室內', '山谷手記與九印飛船', '隨行橘貓與居民互動', '11 MB 精巧單檔'],
      tagsEn: ['9 Enterable Doors · 28 Floors', 'Field Journal & Airship', 'Tabby Companion & NPCs', '11 MB Standalone'],
      highlights: [
        '九座經典地標大門全數可推開進入，含多層樓梯與 Poly Haven 細緻室內家具陳設，共 28 層可自由漫遊（B 鍵切換第一／第三人稱）',
        '每座建築一樓皆藏有旅行印章，每層可拜訪居民交談與操作機關；集滿 9 枚印章可按 G 搭乘飛船從空中俯瞰整座山谷',
        '支援朱橋晴光／黃金時刻／藍調暮色三大光影、R 鍵完整／遺跡切換、V 全景、F 三處建築細節、P 旅人特寫、無介面存照與手機觸控搖桿'
      ],
      highlightsEn: [
        'Open all 9 iconic landmark doors and climb stairs across 28 richly furnished interior floors (press B to toggle 1st/3rd person)',
        'Collect 1 stamp per building, chat with floor residents, and interact with mechanisms; gather all 9 stamps to unlock the aerial Airship tour (G)',
        'Includes 3 lighting presets (Sunlit Bridge / Golden Hour / Blue Dusk), Intact/Ruined toggle (R), Overview (V), 3 Detail views (F), clean photo capture, and mobile touch joystick'
      ],
      photos: [
        {
          src: './assets/previews/valley-detail-1.jpg',
          caption: '油屋與朱紅拱橋 · 推開九扇門展開 28 層室內與山谷手記之旅',
          captionEn: 'Aburaya Bathhouse & Red Bridge · Open all 9 doors across 28 floors in the Field Journal'
        },
        {
          src: './assets/previews/valley-detail-2.jpg',
          caption: '霍爾的移動城堡 · 山谷實景機械巨口、齒輪步行腿與可進入室內樓層',
          captionEn: "Howl's Moving Castle · In-valley mechanical walking legs, gears, and enterable interior"
        },
        {
          src: './assets/previews/valley-detail-3.jpg',
          caption: '海上電車與沼底第六站 · 朱橋晴光、黃金時刻與藍調暮色自由切換',
          captionEn: 'Sea Railway & Sixth Station · Switch freely between Sunlit Bridge, Golden Hour & Blue Dusk'
        },
        {
          src: './assets/previews/valley-detail-4.jpg',
          caption: '錢婆婆沼澤木屋 · 拜訪居民、蒐集印章與隨行橘貓探索',
          captionEn: "Zeniba's Cottage · Meet residents, stamp your Field Journal, and explore with the orange tabby"
        },
        {
          src: './assets/previews/valley-detail-5.jpg',
          caption: '蘇菲的哈特帽子店 · 歐風木構櫥窗、室內家具陳設與第一人稱漫步',
          captionEn: "Sophie's Hat Shop · Half-timbered storefront with furnished interior walkthrough"
        }
      ]
    },
    {
      id: 'howl-castle',
      section: 'ghibli',
      category: 'ghibli',
      priorityLabel: '吉卜力特輯 · 獨立 3D 機械展示',
      priorityLabelEn: 'Ghibli Special · Standalone 3D Model',
      title: '霍爾的移動城堡 · 程式化 3D 互動展示',
      titleEn: "Howl's Moving Castle · Procedural 3D Showcase",
      shortTitleEn: "Howl's Moving Castle",
      filename: 'howl-castle/howl-castle-standalone.html',
      href: './howl-castle/howl-castle-standalone.html',
      size: '590 KB',
      badgeTone: 'coral',
      emblem: '🏰',
      summary: '純程式化建構的霍爾移動城堡獨立互動展示！精細還原銅綠圓頂、木構塔樓、鉚釘鐵甲巨口、轉動齒輪、冒煙煙囪與四隻機械步行腿，附多組特寫機位。',
      summaryEn: "A standalone procedural 3D showcase of Howl's Moving Castle featuring its verdigris dome, half-timbered turrets, riveted iron jaw, turning gears, smoking chimney, animated walking legs, and preset camera angles.",
      tags: ['程式化 3D 結構', '齒輪與步行腿動畫', '多機位特寫', '獨立直開'],
      tagsEn: ['Procedural 3D', 'Animated Gears & Legs', 'Close-Up Cameras', 'Standalone HTML'],
      highlights: [
        '直連 howl-castle-standalone.html 獨立版，快速載入零外部依賴',
        '內建「3/4 視角」「正面」「巨口特寫」「仰望」等一鍵鏡頭切換與自由旋繞縮放',
        '即時動態包含機械腿步態、齒輪轉動與屋頂緩緩升起的蒸汽白煙'
      ],
      highlightsEn: [
        'Links directly to howl-castle-standalone.html with fast startup and zero external dependencies',
        'Includes one-click camera presets (3/4 Hero, Front, Jaw Close-Up, Low Angle) plus free 360° orbit and zoom',
        'Real-time animation for mechanical walking gait, interlocking gears, and rising chimney steam'
      ],
      photos: [
        {
          src: './assets/previews/howl-castle-1.jpg',
          caption: '經典 3/4 視角 · 銅綠穹頂、木構群屋、大齒輪與機械步行腿',
          captionEn: 'Classic 3/4 Hero View · Verdigris dome, timber houses, giant gears, and walking legs'
        },
        {
          src: './assets/previews/howl-castle-2.jpg',
          caption: '正面對稱構圖 · 雙側吊臂、煙囪白煙與正面炮口結構',
          captionEn: 'Front Elevation · Twin crane booms, chimney steam, and symmetrical turret cannons'
        },
        {
          src: './assets/previews/howl-castle-3.jpg',
          caption: '巨口特寫鏡頭 · 鉚釘鐵板、磚紋巨口與金屬管線細節',
          captionEn: 'Jaw Close-Up · Riveted iron plating, brick mouth archway, and piping detail'
        },
        {
          src: './assets/previews/howl-castle-4.jpg',
          caption: '低角仰望視角 · 感受移動城堡層層堆疊的建築量感',
          captionEn: 'Low-Angle Silhouette · Dramatic upward view of the stacked mechanical superstructure'
        },
        {
          src: './assets/previews/howl-castle-5.jpg',
          caption: '背面機械側視 · 石造圓塔、木質階梯、雙側吊臂與背部渦輪',
          captionEn: 'Rear Mechanical View · Stone turret, exterior wooden stairs, cranes, and rear turbine'
        }
      ]
    },
    {
      id: 'ghibli-archives',
      section: 'ghibli',
      category: 'ghibli',
      priorityLabel: '吉卜力特輯 · 完整專案與 GLB 套件',
      priorityLabelEn: 'Ghibli Special · Full Project & GLB Pack',
      title: '吉普力山谷完整專案與 18 組細作 GLB 建模包',
      titleEn: 'Ghibli Valley Full Project & 18 Detailed GLB Models',
      shortTitleEn: 'Valley-Detail Project ZIP',
      filename: 'Valley-Detail-Project.zip',
      href: './Valley-Detail-Project.zip',
      isArchive: true,
      archiveFiles: [
        {
          label: 'Valley-Detail-Project.zip',
          desc: '完整原始碼 + 18 組 104× 細作 GLB 建築模型 + 離線 HTML',
          descEn: 'Complete source code + 18 detailed 104× GLB models + standalone HTML',
          size: '42.1 MB',
          href: './Valley-Detail-Project.zip'
        }
      ],
      size: '42.1 MB',
      badgeTone: 'teal',
      emblem: '📦',
      summary: '新版吉普力山谷完整專案壓縮檔！內含 03_glb_models 全部 18 個完整／廢墟 104× 細作 GLB 建築模型、Three.js 原始碼（地形、湖面、材質著色器、第三人稱控制器）、模型審計表與建置腳本。',
      summaryEn: 'Complete downloadable project archive for the new Ghibli Valley! Contains all 18 intact & ruined 104× GLB models in 03_glb_models, full Three.js source code (terrain, lake, shaders, TPS controller), model audit JSON, and standalone build script.',
      tags: ['18 組細作 GLB 模型', '完整 Three.js 原始碼', '完整／遺跡雙版本', '一鍵下載 ZIP'],
      tagsEn: ['18 Detailed GLBs', 'Full Three.js Source', 'Intact & Ruined Pairs', 'Direct ZIP Download'],
      highlights: [
        '03_glb_models/ 收錄 9 大吉卜力地標之完整版與廢墟版共 18 個 .glb 模型，支援 EXT_mesh_gpu_instancing',
        '附完整 Vite + Three.js 開發原始碼（terrain、shore、lake、ghibliMaterials、tpsController）與 build-standalone.mjs',
        '內附 README.md 操作指南與 model-audit.json 精確三角面展開審計資料'
      ],
      highlightsEn: [
        '03_glb_models/ includes 18 .glb landmark pairs (intact & ruined) with EXT_mesh_gpu_instancing support',
        'Full Vite + Three.js source code (terrain, shore, lake, ghibliMaterials, tpsController) plus build-standalone.mjs',
        'Includes README.md controls guide and model-audit.json triangle expansion metrics'
      ],
      photos: [
        {
          src: './assets/previews/valley-detail-6.jpg',
          caption: '03_glb_models · 神明飲食街與紅磚鐘樓隧道細作 GLB 實景',
          captionEn: '03_glb_models · Spirit World Street & red-brick clocktower tunnel GLB'
        },
        {
          src: './assets/previews/valley-detail-7.jpg',
          caption: '03_glb_models · 秘密花園木屋、溪流石橋與歐風涼亭建模',
          captionEn: '03_glb_models · Secret Garden cottage, stone bridge, and gazebo GLB'
        },
        {
          src: './assets/previews/valley-detail-8.jpg',
          caption: '完整／廢墟雙態 · 金斯伯里皇宮遺跡版 GLB 破窗與殘牆細節',
          captionEn: 'Intact / Ruined Pairs · Kingsbury Palace ruined GLB with boarded columns & cracked glass'
        },
        {
          src: './assets/previews/valley-detail-9.jpg',
          caption: '03_glb_models · 波特海文港灣石造鐘塔與重型木架吊臂',
          captionEn: '03_glb_models · Porthaven Harbor stone clocktower and heavy timber crane'
        },
        {
          src: './assets/previews/valley-detail-1.jpg',
          caption: '主力地標 GLB · 油屋與朱紅拱橋完整建築立體構件展開',
          captionEn: 'Flagship GLB · Aburaya Bathhouse & Red Bridge full 3D architectural assembly'
        },
        {
          src: './assets/previews/valley-detail-2.jpg',
          caption: '主力地標 GLB · 移動城堡山谷版完整／廢墟雙模型收錄',
          captionEn: "Flagship GLB · Howl's Moving Castle valley edition (both intact & ruined included)"
        }
      ]
    }
  ];

  const CATEGORIES = [
    { id: 'all', label: '全部作品', labelEn: 'All Works', icon: 'home' },
    { id: 'priority', label: '優先精選', labelEn: 'Top Priority', icon: 'spark' },
    { id: 'diorama', label: '台日微縮 3D', labelEn: 'TW & JP 3D', icon: 'cube' },
    { id: 'game', label: '互動遊戲與原野', labelEn: 'Games & Worlds', icon: 'gamepad' },
    { id: 'seasonal', label: '節慶典藏', labelEn: 'Holiday Edition', icon: 'star' },
    { id: 'ghibli', label: '吉卜力特輯（後排）', labelEn: 'Ghibli Collection', icon: 'archive' }
  ];

  const ICONS = {
    home: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    spark: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/></svg>',
    cube: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    gamepad: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/></svg>',
    star: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    archive: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>',
    arrowRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>',
    expand: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    prev: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    next: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    images: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10.5" r="1.5"/><path d="m21 15-5-5L5 19"/></svg>',
    download: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>'
  };

  /* ========================================================================
     3. Application State & Localization Helpers
     ======================================================================== */
  const state = {
    category: 'all',
    query: '',
    wideMode: false,
    theme: 'dark',
    lang: 'zh',
    slideIndex: Object.create(null),
    lightboxWorkId: null,
    lightboxIndex: 0
  };

  const bookState = {
    open: false,
    spreadIndex: 1,
    plateIndex: Object.create(null),
    theme: 'day',
    zoom: false,
    highlighter: 'none',
    highlights: Object.create(null),
    flipping: false,
    flipTimer: null,
    tourTimer: null,
    copyTimer: null,
    indexOpen: false
  };

  function ui() {
    return UI_TEXT[state.lang] || UI_TEXT.zh;
  }

  function pick(zhVal, enVal) {
    return state.lang === 'en' && enVal ? enVal : zhVal;
  }

  function workText(work) {
    const isEn = state.lang === 'en';
    return {
      priorityLabel: isEn && work.priorityLabelEn ? work.priorityLabelEn : work.priorityLabel,
      title: isEn && work.titleEn ? work.titleEn : work.title,
      shortTitle: isEn && work.shortTitleEn ? work.shortTitleEn : work.title.split(' · ')[0],
      size: isEn && work.sizeEn ? work.sizeEn : work.size,
      summary: isEn && work.summaryEn ? work.summaryEn : work.summary,
      tags: isEn && work.tagsEn ? work.tagsEn : work.tags,
      highlights: isEn && work.highlightsEn ? work.highlightsEn : work.highlights,
      extraLinkLabel: work.extraLink ? (isEn && work.extraLink.labelEn ? work.extraLink.labelEn : work.extraLink.label) : ''
    };
  }

  function photoCaption(photo) {
    return state.lang === 'en' && photo.captionEn ? photo.captionEn : photo.caption;
  }

  /* ========================================================================
     4. DOM References
     ======================================================================== */
  const el = {
    topbar: document.querySelector('.topbar'),
    intro: document.getElementById('studio-intro'),
    skipIntro: document.getElementById('skip-intro'),
    skipIntroText: document.getElementById('skip-intro-text'),
    replayIntro: document.getElementById('btn-replay-intro'),
    btnLang: document.getElementById('btn-lang'),
    langLabel: document.getElementById('lang-label'),
    btnTheme: document.getElementById('btn-theme'),
    btnGithub: document.getElementById('btn-github'),
    dateBadge: document.getElementById('date-badge'),
    iconSun: document.getElementById('theme-icon-sun'),
    iconMoon: document.getElementById('theme-icon-moon'),
    sidebar: document.getElementById('sidebar'),
    sidebarToggle: document.getElementById('btn-sidebar-toggle'),
    sidebarBackdrop: document.getElementById('sidebar-backdrop'),
    sideNav: document.getElementById('side-nav'),
    sideQuickList: document.getElementById('side-quick-list'),
    chipsTrack: document.getElementById('chips-track'),
    searchInput: document.getElementById('search-input'),
    searchKbd: document.getElementById('search-kbd'),
    searchClear: document.getElementById('search-clear'),
    resultMeta: document.getElementById('result-meta'),
    btnGrid3: document.getElementById('view-grid-3'),
    btnGrid2: document.getElementById('view-grid-2'),
    btnBookMode: document.getElementById('btn-book-mode'),
    heroHintText: document.getElementById('hero-hint-text'),
    footerRightText: document.getElementById('footer-right-text'),
    spotlightSection: document.getElementById('spotlight-section'),
    spotlightGrid: document.getElementById('spotlight-grid'),
    mainWorksSection: document.getElementById('main-works-section'),
    mainWorksCount: document.getElementById('main-works-count'),
    mainWorksGrid: document.getElementById('main-works-grid'),
    ghibliSection: document.getElementById('ghibli-section'),
    ghibliWorksCount: document.getElementById('ghibli-works-count'),
    ghibliWorksGrid: document.getElementById('ghibli-works-grid'),
    emptyState: document.getElementById('empty-state'),
    btnResetFilters: document.getElementById('btn-reset-filters'),
    brandHome: document.getElementById('brand-home'),
    lightbox: document.getElementById('lightbox'),
    lbStage: document.getElementById('lb-stage'),
    lbImg: document.getElementById('lb-img'),
    lbPrev: document.getElementById('lb-prev'),
    lbNext: document.getElementById('lb-next'),
    lbThumbs: document.getElementById('lb-thumbs'),
    lbClose: document.getElementById('lb-close'),
    lbTitle: document.getElementById('lb-title'),
    lbFilename: document.getElementById('lb-filename'),
    lbSize: document.getElementById('lb-size'),
    lbCaptionIndex: document.getElementById('lb-caption-index'),
    lbCaptionText: document.getElementById('lb-caption-text'),
    lbDesc: document.getElementById('lb-desc'),
    lbHighlights: document.getElementById('lb-highlights'),
    lbTags: document.getElementById('lb-tags'),
    lbFooter: document.getElementById('lb-footer'),
    // Stripe Press 3D Book Reader elements
    spReader: document.getElementById('stripe-book-reader'),
    spBtnWorks: document.getElementById('sp-btn-works'),
    spWorksCountLabel: document.getElementById('sp-works-count-label'),
    spBtnLang: document.getElementById('sp-btn-lang'),
    spLangCode: document.getElementById('sp-lang-code'),
    spBtnReturn: document.getElementById('sp-btn-return'),
    spReturnDesktop: document.getElementById('sp-return-desktop'),
    spReturnMobile: document.getElementById('sp-return-mobile'),
    spSubbarTag: document.getElementById('sp-subbar-tag'),
    spBtnTheme: document.getElementById('sp-btn-theme'),
    spIconMoon: document.getElementById('sp-icon-moon'),
    spIconSun: document.getElementById('sp-icon-sun'),
    spBackdropArt: document.getElementById('sp-backdrop-art'),
    spFloatMag: document.getElementById('sp-float-mag'),
    spBookScene: document.getElementById('sp-book-scene'),
    spBookRig: document.getElementById('sp-book-rig'),
    spVersoContent: document.getElementById('sp-verso-content'),
    spRectoContent: document.getElementById('sp-recto-content'),
    spEdgePrev: document.getElementById('sp-edge-prev'),
    spEdgeNext: document.getElementById('sp-edge-next'),
    spFlipLayer: document.getElementById('sp-flip-layer'),
    spTurnLeaf: document.getElementById('sp-turn-leaf'),
    spLeafFrontContent: document.getElementById('sp-leaf-front-content'),
    spLeafBackContent: document.getElementById('sp-leaf-back-content'),
    spPrev: document.getElementById('sp-prev'),
    spNext: document.getElementById('sp-next'),
    spSpreadLink: document.getElementById('sp-spread-link'),
    spFolioLeft: document.getElementById('sp-folio-left'),
    spFolioRight: document.getElementById('sp-folio-right'),
    spBtnMag: document.getElementById('sp-btn-mag'),
    spHlPink: document.getElementById('sp-hl-pink'),
    spHlYellow: document.getElementById('sp-hl-yellow'),
    spClose: document.getElementById('sp-close'),
    spMsKicker: document.getElementById('sp-ms-kicker'),
    spMsTitle: document.getElementById('sp-ms-title'),
    spMsByline: document.getElementById('sp-ms-byline'),
    spMsDescLabel: document.getElementById('sp-ms-desc-label'),
    spMsDesc: document.getElementById('sp-ms-desc'),
    spMsTags: document.getElementById('sp-ms-tags'),
    spMsActions: document.getElementById('sp-ms-actions'),
    spIndexDrawer: document.getElementById('sp-index-drawer'),
    spIndexHeading: document.getElementById('sp-index-heading'),
    spIndexClose: document.getElementById('sp-index-close'),
    spIndexList: document.getElementById('sp-index-list'),
    spTourToggle: document.getElementById('sp-tour-toggle'),
    spTourIcon: document.getElementById('sp-tour-icon'),
    spTransportTitle: document.getElementById('sp-transport-title'),
    spCopyToast: document.getElementById('sp-copy-toast'),
    spBtnIndex: document.getElementById('sp-btn-index')
  };

  /* ========================================================================
     5. Andy Wang Studio Opening Animation & Authentic Chime Synth
     ======================================================================== */
  let introTimer = null;

  function playStudioChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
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
      // Ignore audio autoplay constraints silently
    }
  }

  function dismissIntro(withChime) {
    if (!el.intro || el.intro.classList.contains('ended')) return;
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    if (withChime) playStudioChime();
    el.intro.classList.add('ended');
    el.intro.setAttribute('aria-hidden', 'true');
    if (!bookState.open) {
      document.body.classList.remove('no-scroll');
    }
  }

  function startIntro() {
    if (!el.intro) return;
    if (introTimer) clearTimeout(introTimer);
    const animated = el.intro.querySelectorAll('.studio-scooter, .studio-receipt, .intro-name, .intro-subtitle');
    animated.forEach((node) => {
      node.style.animation = 'none';
      void node.offsetWidth;
      node.style.animation = '';
    });
    el.intro.classList.remove('ended');
    el.intro.removeAttribute('aria-hidden');
    document.body.classList.add('no-scroll');
    introTimer = setTimeout(() => dismissIntro(false), 5000);
  }

  /* ========================================================================
     6. Filtering & Helpers (Searches Both Chinese & English Terms)
     ======================================================================== */
  function countForCategory(catId) {
    if (catId === 'all') return WORKS.length;
    if (catId === 'priority') return WORKS.filter((w) => w.section === 'spotlight').length;
    return WORKS.filter((w) => w.category === catId).length;
  }

  function matchesFilter(work) {
    if (state.category === 'priority' && work.section !== 'spotlight') return false;
    if (state.category !== 'all' && state.category !== 'priority' && work.category !== state.category) return false;
    const q = state.query.trim().toLowerCase();
    if (!q) return true;
    const hay = [
      work.title,
      work.titleEn || '',
      work.shortTitleEn || '',
      work.filename,
      work.summary,
      work.summaryEn || '',
      work.priorityLabel,
      work.priorityLabelEn || '',
      ...work.tags,
      ...(work.tagsEn || []),
      ...work.highlights,
      ...(work.highlightsEn || []),
      ...work.photos.map((p) => `${p.caption} ${p.captionEn || ''}`)
    ].join(' ').toLowerCase();
    return hay.includes(q);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ========================================================================
     7. Apply Language Across Static & Dynamic UI
     ======================================================================== */
  function applyLanguage(nextLang) {
    state.lang = nextLang === 'en' ? 'en' : 'zh';
    const t = ui();
    document.documentElement.lang = t.htmlLang;
    document.title = t.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.dataset.i18n;
      if (typeof t[key] === 'string') node.textContent = t[key];
    });

    if (el.skipIntroText) el.skipIntroText.textContent = t.skipIntro;
    if (el.intro) el.intro.setAttribute('aria-label', t.introAria);
    if (el.searchInput) {
      el.searchInput.placeholder = t.searchPlaceholder;
      el.searchInput.setAttribute('aria-label', t.searchAria);
    }
    if (el.searchClear) el.searchClear.setAttribute('aria-label', t.searchClearAria);
    if (el.replayIntro) el.replayIntro.title = t.replayIntroTitle;
    if (el.langLabel) el.langLabel.textContent = t.langBtnLabel;
    if (el.btnLang) {
      el.btnLang.title = t.langBtnTitle;
      el.btnLang.setAttribute('aria-label', t.langBtnTitle);
    }
    if (el.btnTheme) {
      el.btnTheme.title = t.themeBtnTitle;
      el.btnTheme.setAttribute('aria-label', t.themeBtnTitle);
    }
    if (el.btnGithub) {
      el.btnGithub.title = t.githubBtnTitle;
      el.btnGithub.setAttribute('aria-label', t.githubBtnTitle);
    }
    if (el.dateBadge) el.dateBadge.title = t.dateTitle;
    if (el.sidebarToggle) el.sidebarToggle.setAttribute('aria-label', t.sidebarToggleAria);
    if (el.btnGrid3) {
      el.btnGrid3.title = t.grid3Title;
      el.btnGrid3.setAttribute('aria-label', t.grid3Title);
    }
    if (el.btnGrid2) {
      el.btnGrid2.title = t.grid2Title;
      el.btnGrid2.setAttribute('aria-label', t.grid2Title);
    }
    if (el.btnBookMode) {
      el.btnBookMode.title = t.bookBtnTooltip;
    }
    if (el.heroHintText) el.heroHintText.innerHTML = t.heroHintHtml;
    if (el.footerRightText) el.footerRightText.innerHTML = t.footerRightHtml;
    if (el.lbPrev) el.lbPrev.setAttribute('aria-label', t.lbPrevAria);
    if (el.lbNext) el.lbNext.setAttribute('aria-label', t.lbNextAria);
    if (el.lbClose) el.lbClose.setAttribute('aria-label', t.lbCloseAria);

    try { localStorage.setItem('aws-showcase-lang', state.lang); } catch (_) {}

    renderNavAndChips();
    renderQuickList();
    renderFeed();
    if (state.lightboxWorkId) {
      openLightbox(state.lightboxWorkId, state.lightboxIndex);
    }
    if (typeof syncBookReaderLanguage === 'function') {
      syncBookReaderLanguage();
    }
  }

  /* ========================================================================
     8. Render Sidebar & Filter Chips
     ======================================================================== */
  function renderNavAndChips() {
    el.sideNav.innerHTML = CATEGORIES.map((cat) => {
      const label = pick(cat.label, cat.labelEn);
      return `
        <button class="side-item ${state.category === cat.id ? 'active' : ''}" type="button" data-cat="${cat.id}">
          <span class="side-icon" aria-hidden="true">${ICONS[cat.icon]}</span>
          <span class="side-label">${escapeHtml(label)}</span>
          <span class="side-count">${countForCategory(cat.id)}</span>
        </button>
      `;
    }).join('');

    el.chipsTrack.innerHTML = CATEGORIES.map((cat) => {
      const label = pick(cat.label, cat.labelEn);
      return `
        <button
          class="chip ${state.category === cat.id ? 'active' : ''}"
          type="button"
          role="tab"
          aria-selected="${state.category === cat.id ? 'true' : 'false'}"
          data-cat="${cat.id}"
        >
          <span>${escapeHtml(label)}</span>
          <span class="chip-num">${countForCategory(cat.id)}</span>
        </button>
      `;
    }).join('');

    el.sideNav.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setCategory(btn.dataset.cat);
        closeMobileSidebar();
      });
    });

    el.chipsTrack.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => setCategory(btn.dataset.cat));
    });
  }

  function renderQuickList() {
    const t = ui();
    el.sideQuickList.innerHTML = WORKS.map((work) => {
      const wt = workText(work);
      const cls = work.section === 'spotlight' ? 'is-priority' : (work.section === 'ghibli' ? 'is-ghibli' : '');
      const downloadAttr = work.isArchive ? ' download' : '';
      const wipSuffix = work.isWip ? ` (${t.wipTag})` : '';
      return `
        <a class="side-quick-link ${cls}" href="${work.href}"${downloadAttr} title="${escapeHtml(t.quickLinkTitle(work.filename))}">
          <span class="side-quick-dot" aria-hidden="true"></span>
          <span class="side-quick-text">${escapeHtml(wt.shortTitle + wipSuffix)}</span>
        </a>
      `;
    }).join('');
  }

  function setCategory(catId) {
    state.category = catId;
    renderNavAndChips();
    renderFeed();
    if (catId === 'ghibli' && el.ghibliSection && !el.ghibliSection.hidden) {
      el.ghibliSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ========================================================================
     9. Card Builder (YouTube Structure × Instagram Swipeable Photo Carousel)
     ======================================================================== */
  function buildCard(work) {
    const t = ui();
    const wt = workText(work);
    const curIdx = state.slideIndex[work.id] || 0;
    const total = work.photos.length;
    const hasPhotos = total > 0;
    const isSpotlight = work.section === 'spotlight';
    const card = document.createElement('article');
    card.className = `work-card${isSpotlight ? ' is-spotlight' : ''}`;
    card.dataset.workId = work.id;

    const slidesHtml = hasPhotos
      ? work.photos.map((photo, idx) => {
          const cap = photoCaption(photo);
          return `
            <div class="ig-slide">
              <a
                class="ig-slide-link"
                href="${work.href}"
                ${work.isArchive ? 'download' : ''}
                aria-label="${escapeHtml(wt.title)} (${idx + 1})"
              >
                <img src="${photo.src}" alt="${escapeHtml(wt.title)} — ${escapeHtml(cap)}" decoding="async">
              </a>
            </div>
          `;
        }).join('')
      : `
        <div class="ig-slide">
          <a class="ig-wip-placeholder" href="${work.href}" aria-label="${escapeHtml(wt.title)}">
            <span class="wip-emblem" aria-hidden="true">${escapeHtml(work.emblem)}</span>
            <span class="wip-status">${escapeHtml(t.wipTag)} · ${escapeHtml(work.filename)}</span>
            <span class="wip-sub">${escapeHtml(t.wipSub)}</span>
          </a>
        </div>
      `;

    const dotsHtml = total > 1
      ? `<div class="ig-dots" role="tablist">
          ${work.photos.map((_, idx) => `
            <button
              class="ig-dot${idx === curIdx ? ' active' : ''}"
              type="button"
              data-dot="${idx}"
              aria-label="${escapeHtml(t.dotAria(idx + 1))}"
            ></button>
          `).join('')}
        </div>`
      : '';

    const galleryBtnHtml = hasPhotos
      ? `
          <button class="btn-preview" type="button" data-open-lightbox="${work.id}" title="${escapeHtml(t.galleryTitle)}">
            ${ICONS.images}
            <span>${escapeHtml(t.galleryBtn(total))}</span>
          </button>
        `
      : '';

    const footerActionsHtml = work.isArchive && work.archiveFiles.length > 1
      ? `
        <div class="archive-links">
          ${work.archiveFiles.map((f) => `
            <a class="btn-zip" href="${f.href}" download title="${escapeHtml(pick(f.desc, f.descEn))} (${escapeHtml(f.size)})">
              ${ICONS.download}
              <span>${escapeHtml(f.label.replace('.zip', ''))}</span>
            </a>
          `).join('')}
        </div>
      `
      : work.isArchive
        ? `
          <a class="btn-open" href="${work.href}" download>
            ${ICONS.download}
            <span>${escapeHtml(t.downloadZip(wt.size))}</span>
          </a>
          ${galleryBtnHtml}
        `
        : `
          <a class="btn-open" href="${work.href}">
            <span>${escapeHtml(t.openWeb)}</span>
            ${ICONS.arrowRight}
          </a>
          ${galleryBtnHtml}
        `;

    const wipInlineHtml = work.isWip
      ? `<span class="wip-inline-tag">${escapeHtml(t.wipTag)}</span>`
      : '';

    card.innerHTML = `
      <div class="ig-carousel" data-carousel="${work.id}">
        <div class="ig-track" style="transform: translate3d(-${curIdx * 100}%, 0, 0);">
          ${slidesHtml}
        </div>
        ${hasPhotos ? '<div class="ig-gradient" aria-hidden="true"></div>' : ''}

        <span class="ig-badge-left${work.isHot ? ' is-hot' : ''}">${escapeHtml(wt.priorityLabel)}</span>

        ${hasPhotos ? `
          <div class="ig-top-right">
            <span class="ig-counter" data-counter>${curIdx + 1} / ${total}</span>
            <button class="ig-expand-btn" type="button" data-open-lightbox="${work.id}" title="${escapeHtml(t.expandTitle)}" aria-label="${escapeHtml(t.expandTitle)}">
              ${ICONS.expand}
            </button>
          </div>
        ` : ''}

        ${total > 1 ? `
          <button class="ig-nav prev" type="button" data-nav="prev" aria-label="${escapeHtml(t.prevSlideAria)}" ${curIdx === 0 ? 'disabled' : ''}>${ICONS.prev}</button>
          <button class="ig-nav next" type="button" data-nav="next" aria-label="${escapeHtml(t.nextSlideAria)}" ${curIdx === total - 1 ? 'disabled' : ''}>${ICONS.next}</button>
        ` : ''}

        ${hasPhotos ? `
          <div class="ig-bottom-bar">
            <span class="ig-caption" data-caption>${escapeHtml(photoCaption(work.photos[curIdx]))}</span>
            ${dotsHtml}
          </div>
        ` : ''}
      </div>

      <div class="card-body">
        <div class="card-head">
          <div class="card-emblem tone-${work.badgeTone}" aria-hidden="true">${escapeHtml(work.emblem)}</div>
          <div class="card-titles">
            <a class="card-title-link" href="${work.href}" ${work.isArchive ? 'download' : ''}>${escapeHtml(wt.title)}${wipInlineHtml}</a>
            <div class="card-meta-line">
              <span class="card-filename">${escapeHtml(work.filename)}</span>
              <span>·</span>
              <span>${escapeHtml(wt.size)}</span>
              ${work.extraLink ? `<a class="card-extra-link" href="${work.extraLink.href}" title="${escapeHtml(work.extraLink.href)}">${escapeHtml(wt.extraLinkLabel)} ↗</a>` : ''}
            </div>
          </div>
        </div>

        <p class="card-summary">${escapeHtml(wt.summary)}</p>

        <div class="card-tags">
          ${wt.tags.map((tag) => `<span class="feature-tag">${escapeHtml(tag)}</span>`).join('')}
        </div>

        <div class="card-actions">
          ${footerActionsHtml}
        </div>
      </div>
    `;

    attachCarousel(card, work);

    card.querySelectorAll('[data-open-lightbox]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openLightbox(work.id, state.slideIndex[work.id] || 0);
      });
    });

    return card;
  }

  /* ========================================================================
     10. Instagram-Style Swipe / Drag / Arrow / Dot Carousel Interaction
     ======================================================================== */
  function attachCarousel(card, work) {
    const total = work.photos.length;
    if (total === 0) return;
    const carousel = card.querySelector('.ig-carousel');
    const track = card.querySelector('.ig-track');
    const counterEl = card.querySelector('[data-counter]');
    const captionEl = card.querySelector('[data-caption]');
    const prevBtn = card.querySelector('[data-nav="prev"]');
    const nextBtn = card.querySelector('[data-nav="next"]');
    const dots = Array.from(card.querySelectorAll('[data-dot]'));

    function goTo(nextIndex) {
      const clamped = Math.max(0, Math.min(total - 1, nextIndex));
      state.slideIndex[work.id] = clamped;
      track.classList.remove('is-dragging');
      track.style.transform = `translate3d(-${clamped * 100}%, 0, 0)`;
      if (counterEl) counterEl.textContent = `${clamped + 1} / ${total}`;
      if (captionEl) captionEl.textContent = photoCaption(work.photos[clamped]);
      if (prevBtn) prevBtn.disabled = clamped === 0;
      if (nextBtn) nextBtn.disabled = clamped === total - 1;
      dots.forEach((d, i) => d.classList.toggle('active', i === clamped));
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        goTo((state.slideIndex[work.id] || 0) - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        goTo((state.slideIndex[work.id] || 0) + 1);
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        goTo(Number(dot.dataset.dot));
      });
    });

    if (total <= 1) return;

    let startX = 0;
    let startY = 0;
    let deltaX = 0;
    let pointerActive = false;
    let isHorizontalSwipe = false;
    let suppressNextClick = false;

    carousel.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      pointerActive = true;
      isHorizontalSwipe = false;
      suppressNextClick = false;
      startX = e.clientX;
      startY = e.clientY;
      deltaX = 0;
    });

    carousel.addEventListener('pointermove', (e) => {
      if (!pointerActive) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!isHorizontalSwipe && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        isHorizontalSwipe = true;
        suppressNextClick = true;
        track.classList.add('is-dragging');
        if (carousel.setPointerCapture) {
          try { carousel.setPointerCapture(e.pointerId); } catch (_) {}
        }
      }
      if (!isHorizontalSwipe) return;
      const cur = state.slideIndex[work.id] || 0;
      const edgeResistance = ((cur === 0 && dx > 0) || (cur === total - 1 && dx < 0)) ? 0.28 : 1;
      deltaX = dx * edgeResistance;
      const width = carousel.clientWidth || 1;
      const pct = (-cur * 100) + (deltaX / width) * 100;
      track.style.transform = `translate3d(${pct}%, 0, 0)`;
    });

    function finishDrag() {
      if (!pointerActive) return;
      pointerActive = false;
      if (!isHorizontalSwipe) return;
      const cur = state.slideIndex[work.id] || 0;
      const threshold = Math.min(54, (carousel.clientWidth || 320) * 0.14);
      if (deltaX <= -threshold && cur < total - 1) {
        goTo(cur + 1);
      } else if (deltaX >= threshold && cur > 0) {
        goTo(cur - 1);
      } else {
        goTo(cur);
      }
      setTimeout(() => { suppressNextClick = false; }, 60);
    }

    carousel.addEventListener('pointerup', finishDrag);
    carousel.addEventListener('pointercancel', finishDrag);

    carousel.addEventListener('click', (e) => {
      if (suppressNextClick) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  /* ========================================================================
     11. Render Entire Feed (Maintaining Strict Priority & Rear Ghibli Section)
     ======================================================================== */
  function renderFeed() {
    const t = ui();
    const filtered = WORKS.filter(matchesFilter);
    const spotlights = filtered.filter((w) => w.section === 'spotlight');
    const mains = filtered.filter((w) => w.section === 'main');
    const ghiblis = filtered.filter((w) => w.section === 'ghibli');

    el.resultMeta.textContent = t.resultMeta(filtered.length, WORKS.length);

    el.spotlightGrid.innerHTML = '';
    if (spotlights.length > 0) {
      el.spotlightSection.hidden = false;
      spotlights.forEach((w) => el.spotlightGrid.appendChild(buildCard(w)));
    } else {
      el.spotlightSection.hidden = true;
    }

    el.mainWorksGrid.innerHTML = '';
    el.mainWorksGrid.classList.toggle('wide-mode', state.wideMode);
    if (mains.length > 0) {
      el.mainWorksSection.hidden = false;
      el.mainWorksCount.textContent = t.mainCount(mains.length);
      mains.forEach((w) => el.mainWorksGrid.appendChild(buildCard(w)));
    } else {
      el.mainWorksSection.hidden = true;
    }

    el.ghibliWorksGrid.innerHTML = '';
    el.ghibliWorksGrid.classList.toggle('wide-mode', state.wideMode);
    if (ghiblis.length > 0) {
      el.ghibliSection.hidden = false;
      el.ghibliWorksCount.textContent = t.ghibliCount(ghiblis.length);
      ghiblis.forEach((w) => el.ghibliWorksGrid.appendChild(buildCard(w)));
    } else {
      el.ghibliSection.hidden = true;
    }

    el.emptyState.hidden = filtered.length > 0;
  }

  /* ========================================================================
     12. Full-Screen Instagram Photo Lightbox Modal
     ======================================================================== */
  function renderLightboxSlide() {
    const t = ui();
    const work = WORKS.find((w) => w.id === state.lightboxWorkId);
    if (!work) return;
    const wt = workText(work);
    const total = work.photos.length;
    const idx = Math.max(0, Math.min(total - 1, state.lightboxIndex));
    state.lightboxIndex = idx;
    const photo = work.photos[idx];
    const cap = photoCaption(photo);

    el.lbImg.src = photo.src;
    el.lbImg.alt = `${wt.title} — ${cap}`;
    el.lbCaptionIndex.textContent = t.lbPreviewIndex(idx + 1, total);
    el.lbCaptionText.textContent = cap;
    el.lbPrev.disabled = idx === 0;
    el.lbNext.disabled = idx === total - 1;

    el.lbThumbs.querySelectorAll('.lb-thumb').forEach((btn, i) => {
      btn.classList.toggle('active', i === idx);
    });
  }

  function openLightbox(workId, startIdx) {
    const t = ui();
    const work = WORKS.find((w) => w.id === workId);
    if (!work || !work.photos || work.photos.length === 0) return;
    const wt = workText(work);
    state.lightboxWorkId = workId;
    state.lightboxIndex = startIdx || 0;

    el.lbTitle.textContent = wt.title;
    el.lbFilename.textContent = work.filename;
    el.lbSize.textContent = wt.size;
    el.lbDesc.textContent = wt.summary;

    el.lbHighlights.innerHTML = wt.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    el.lbTags.innerHTML = wt.tags
      .map((tag) => `<span class="feature-tag">${escapeHtml(tag)}</span>`)
      .join('');

    el.lbThumbs.innerHTML = work.photos.map((p, i) => `
      <button class="lb-thumb${i === state.lightboxIndex ? ' active' : ''}" type="button" data-lb-thumb="${i}" aria-label="${escapeHtml(t.dotAria(i + 1))}">
        <img src="${p.src}" alt="">
      </button>
    `).join('');

    el.lbThumbs.querySelectorAll('[data-lb-thumb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lightboxIndex = Number(btn.dataset.lbThumb);
        renderLightboxSlide();
      });
    });

    if (work.isArchive && work.archiveFiles.length === 1) {
      const f = work.archiveFiles[0];
      el.lbFooter.innerHTML = `
        <a class="btn-open" href="${f.href}" download>
          ${ICONS.download}
          <span>${escapeHtml(t.downloadFile(f.label, f.size))}</span>
        </a>
      `;
    } else if (work.isArchive) {
      el.lbFooter.innerHTML = `
        <div class="archive-links">
          ${work.archiveFiles.map((f) => `
            <a class="btn-zip" href="${f.href}" download>
              ${ICONS.download}
              <span>${escapeHtml(f.label)} (${escapeHtml(f.size)})</span>
            </a>
          `).join('')}
        </div>
      `;
    } else {
      el.lbFooter.innerHTML = `
        <a class="btn-open" href="${work.href}">
          <span>${escapeHtml(t.openWebNow)}</span>
          ${ICONS.arrowRight}
        </a>
        ${work.extraLink ? `<a class="btn-preview" style="justify-content:center" href="${work.extraLink.href}">${escapeHtml(t.extraRouteHint(wt.extraLinkLabel, work.extraLink.href))}</a>` : ''}
      `;
    }

    renderLightboxSlide();
    el.lightbox.hidden = false;
    requestAnimationFrame(() => el.lightbox.classList.add('open'));
    document.body.classList.add('no-scroll');
  }

  function closeLightbox() {
    if (!state.lightboxWorkId) return;
    el.lightbox.classList.remove('open');
    if (!bookState.open) {
      document.body.classList.remove('no-scroll');
    }
    setTimeout(() => {
      el.lightbox.hidden = true;
      state.lightboxWorkId = null;
    }, 220);
  }

  /* ========================================================================
     13. Dynamic Topbar Height Sync & Mobile Sidebar Tools (Zero Overlap)
     ======================================================================== */
  function syncTopbarHeight() {
    if (!el.topbar) return;
    const h = Math.ceil(el.topbar.getBoundingClientRect().height);
    if (h > 0) {
      document.documentElement.style.setProperty('--topbar-actual-h', `${h}px`);
    }
  }

  function syncMobileSidebarTools() {
    if (!el.sidebar) return;
    const t = ui();
    let box = el.sidebar.querySelector('.side-mobile-tools');
    if (!box) {
      box = document.createElement('div');
      box.className = 'side-mobile-tools';
      box.innerHTML = `
        <button id="side-btn-replay" class="action-pill" type="button"></button>
        <a id="side-btn-github" class="action-pill" href="https://github.com/andywangio/Peanut-Butter-Raccoon" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      `;
      el.sidebar.insertBefore(box, el.sidebar.firstChild);
      const replayBtn = box.querySelector('#side-btn-replay');
      replayBtn.addEventListener('click', () => {
        closeMobileSidebar();
        startIntro();
      });
    }
    const replayBtn = box.querySelector('#side-btn-replay');
    const ghBtn = box.querySelector('#side-btn-github');
    if (replayBtn) {
      replayBtn.textContent = `▶ ${t.replayIntro}`;
      replayBtn.title = t.replayIntroTitle;
    }
    if (ghBtn) {
      ghBtn.title = t.githubBtnTitle;
    }
  }

  /* ========================================================================
     14. Stripe Press–Faithful 3D Open-Book Reader Controller
     ======================================================================== */
  const SPREAD_COUNT = WORKS.length + 1; // 0 = 00·01 Preface & TOC, 1..WORKS.length = works
  const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function isBookMobileView() {
    return window.innerWidth <= 900;
  }

  function categoryDisplayLabel(catId) {
    const found = CATEGORIES.find((c) => c.id === catId);
    return found ? pick(found.label, found.labelEn) : catId;
  }

  function hlClassFor(hlId) {
    const c = bookState.highlights[hlId];
    if (c === 'pink') return ' hl-pink';
    if (c === 'yellow') return ' hl-yellow';
    return '';
  }

  function playPageTurnSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const duration = 0.16;
      const sampleRate = ctx.sampleRate;
      const buffer = ctx.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        const env = Math.sin((i / data.length) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env * 0.22;
      }
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1450, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(620, ctx.currentTime + duration);
      filter.Q.value = 1.4;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.14, ctx.currentTime + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + duration);
      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();
      source.stop(ctx.currentTime + duration + 0.02);
    } catch (_) {
      // Audio playback blocked or unavailable; ignore gracefully
    }
  }

  function buildPlateHtml(work, spreadIdx, compact) {
    const t = ui();
    const wt = workText(work);
    const photos = work.photos || [];
    const pIdx = Math.max(0, Math.min(photos.length - 1, bookState.plateIndex[work.id] || 0));
    const photo = photos[pIdx];

    const mediaHtml = photo
      ? `<img src="${photo.src}" alt="${escapeHtml(photoCaption(photo))}" data-sp-open-lb="${work.id}" data-sp-lb-idx="${pIdx}">`
      : `
        <div class="sp-plate-wip">
          <span class="sp-plate-wip-emblem" aria-hidden="true">${work.emblem}</span>
          <span class="sp-plate-wip-note">${escapeHtml(t.wipTag)} · ${escapeHtml(work.filename)}</span>
        </div>
      `;

    const captionText = photo
      ? `${t.spFigurePrefix(spreadIdx, pIdx + 1)}${photoCaption(photo)}`
      : t.wipSub;

    const dotsHtml = photos.length > 1
      ? `<div class="sp-plate-dots" role="tablist">${photos.map((_, idx) => `
          <button
            class="sp-plate-dot${idx === pIdx ? ' active' : ''}"
            type="button"
            data-sp-plate-work="${work.id}"
            data-sp-plate-idx="${idx}"
            aria-label="${escapeHtml(t.dotAria(idx + 1))}"
          ></button>
        `).join('')}</div>`
      : '';

    let primaryCtaHtml = '';
    if (work.isArchive && work.archiveFiles && work.archiveFiles.length) {
      const f = work.archiveFiles[0];
      primaryCtaHtml = `<a class="sp-page-launch-btn" href="${f.href}" download><span>${escapeHtml(t.downloadZip(wt.size))}</span> ↓</a>`;
    } else {
      primaryCtaHtml = `<a class="sp-page-launch-btn" href="${work.href}"><span>${escapeHtml(t.openWeb)}</span> ↗</a>`;
    }

    const secCtaHtml = photos.length > 0
      ? `<button class="sp-page-sec-btn" type="button" data-sp-open-lb="${work.id}" data-sp-lb-idx="${pIdx}">${escapeHtml(compact ? t.spMobilePlateLink : t.galleryBtn(photos.length))}</button>`
      : '';

    return `
      <div class="sp-plate-frame">${mediaHtml}</div>
      <div class="sp-plate-bar">
        <div class="sp-plate-caption">${escapeHtml(captionText)}</div>
        ${dotsHtml}
      </div>
      ${compact
        ? `<div class="sp-page-cta-row">${primaryCtaHtml}${secCtaHtml}</div>`
        : `
          <div class="sp-recto-specs">
            <div class="sp-spec-row">
              <span>${escapeHtml(work.filename)}</span>
              <span>${escapeHtml(wt.size)}</span>
            </div>
            <div class="sp-page-cta-row">
              ${primaryCtaHtml}
              ${secCtaHtml}
            </div>
          </div>
        `
      }
    `;
  }

  function buildVersoHtml(spreadIdx) {
    const t = ui();

    // Spread 0: Colophon & Preface (Folio 00)
    if (spreadIdx === 0) {
      const colophonLines = t.spColophonText.split('\n').map((line) => escapeHtml(line)).join('<br>');
      const mobileTocRows = WORKS.map((w, idx) => {
        const wt = workText(w);
        const target = idx + 1;
        return `
          <button class="sp-toc-row" type="button" data-sp-goto="${target}">
            <span>${pad2(target)} · ${escapeHtml(wt.shortTitle)}</span>
            <span class="sp-toc-dots"></span>
            <span class="sp-toc-folio">${pad2(target * 2)}–${pad2(target * 2 + 1)}</span>
          </button>
        `;
      }).join('');

      return `
        <div class="sp-running-head is-verso">
          <span>00</span>
          <span class="sp-running-rule"></span>
        </div>
        <div class="sp-verso-grid">
          <div class="sp-margin-col">
            <div class="sp-glossary-item">
              <span class="sp-glossary-term">${escapeHtml(t.spColophonTerm)}</span>
              <span>${colophonLines}</span>
            </div>
            <div class="sp-glossary-item">
              <span class="sp-glossary-term">EDITION</span>
              <span>12/26/2026 · ${WORKS.length} WORKS</span>
            </div>
          </div>
          <div class="sp-main-col">
            <div class="sp-speaker-kicker">ANDY WANG STUDIO · MONOGRAPH</div>
            <h3 class="sp-book-h2">${escapeHtml(t.spPrefaceTitle)}</h3>
            <p class="sp-book-p sp-hl-target${hlClassFor('s0-preface')}" data-hl-id="s0-preface">${escapeHtml(t.spPrefaceBody)}</p>
            <div class="sp-mobile-plate-slot">
              <div class="sp-speaker-kicker" style="margin-top:4px;">${escapeHtml(t.spTocTitle)}</div>
              <div class="sp-toc-list">${mobileTocRows}</div>
            </div>
            <div class="sp-colophon-box">
              <div>← / → · ${escapeHtml(pick('鍵盤或書角翻頁 · 支援手勢滑動', 'Keyboard, corners & swipe paging'))}</div>
              <div>■ · ${escapeHtml(pick('點選下方雙色螢光筆標記閱讀重點', 'Use pink/yellow swatch to highlight prose'))}</div>
            </div>
          </div>
        </div>
      `;
    }

    // Spreads 1..WORKS.length: Editorial Manuscript Verso (Folios 02..26)
    const work = WORKS[spreadIdx - 1];
    const wt = workText(work);
    const folioLeft = pad2(spreadIdx * 2);
    const chapterNo = pad2(spreadIdx);

    const romanHtml = wt.highlights.map((item, idx) => {
      const hlId = `s${spreadIdx}-h${idx}`;
      return `
        <div class="sp-roman-row sp-hl-target${hlClassFor(hlId)}" data-hl-id="${hlId}">
          <span class="sp-roman-num">${ROMAN_NUMERALS[idx] || idx + 1}.</span>
          <span>${escapeHtml(item)}</span>
        </div>
      `;
    }).join('');

    return `
      <div class="sp-running-head is-verso">
        <span>${folioLeft}</span>
        <span class="sp-running-rule"></span>
      </div>
      <div class="sp-verso-grid">
        <div class="sp-margin-col">
          <div class="sp-glossary-item">
            <span class="sp-glossary-term">${escapeHtml(t.spCategoryTerm)}</span>
            <span>${escapeHtml(categoryDisplayLabel(work.category))} · ${escapeHtml(wt.priorityLabel)}</span>
          </div>
          <div class="sp-glossary-item">
            <span class="sp-glossary-term">${escapeHtml(t.spArchiveTerm)}</span>
            <span>${escapeHtml(work.filename)} (${escapeHtml(wt.size)})</span>
          </div>
          <div class="sp-glossary-item">
            <span class="sp-glossary-term">${escapeHtml(t.spTagsTerm)}</span>
            <span>${escapeHtml(wt.tags.join(' · '))}</span>
          </div>
        </div>
        <div class="sp-main-col">
          <div class="sp-speaker-kicker">CHAPTER ${chapterNo} · ${work.emblem}</div>
          <h3 class="sp-book-h2">${escapeHtml(wt.title)}</h3>
          <div class="sp-mobile-plate-slot">
            ${buildPlateHtml(work, spreadIdx, true)}
          </div>
          <p class="sp-book-p sp-hl-target${hlClassFor(`s${spreadIdx}-sum`)}" data-hl-id="s${spreadIdx}-sum">${escapeHtml(wt.summary)}</p>
          <div class="sp-roman-block">${romanHtml}</div>
        </div>
      </div>
    `;
  }

  function buildRectoHtml(spreadIdx) {
    const t = ui();

    // Spread 0: Interactive Table of Contents (Folio 01)
    if (spreadIdx === 0) {
      const rowsHtml = WORKS.map((w, idx) => {
        const wt = workText(w);
        const target = idx + 1;
        return `
          <button class="sp-toc-row" type="button" data-sp-goto="${target}">
            <span>${pad2(target)} · ${escapeHtml(wt.shortTitle)}</span>
            <span class="sp-toc-dots"></span>
            <span class="sp-toc-folio">${pad2(target * 2)}–${pad2(target * 2 + 1)}</span>
          </button>
        `;
      }).join('');

      return `
        <div class="sp-running-head">
          <span class="sp-running-title">${escapeHtml(t.spTocKicker)}</span>
          <span>01</span>
        </div>
        <div class="sp-recto-body">
          <div class="sp-speaker-kicker">${escapeHtml(t.spTocTitle)}</div>
          <div class="sp-toc-list">${rowsHtml}</div>
        </div>
      `;
    }

    // Spreads 1..WORKS.length: Exhibition Plate & Direct Launch Sheet (Folios 03..27)
    const work = WORKS[spreadIdx - 1];
    const wt = workText(work);
    const folioRight = pad2(spreadIdx * 2 + 1);

    return `
      <div class="sp-running-head">
        <span class="sp-running-title">${escapeHtml(wt.shortTitle)}</span>
        <span>${folioRight}</span>
      </div>
      <div class="sp-recto-body">
        ${buildPlateHtml(work, spreadIdx, false)}
      </div>
    `;
  }

  function wirePageInteractions(rootNode) {
    if (!rootNode) return;

    rootNode.querySelectorAll('[data-sp-goto]').forEach((btn) => {
      btn.addEventListener('click', () => {
        flipToSpread(Number(btn.dataset.spGoto));
      });
    });

    rootNode.querySelectorAll('[data-sp-plate-work]').forEach((dot) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        const workId = dot.dataset.spPlateWork;
        const idx = Number(dot.dataset.spPlateIdx);
        bookState.plateIndex[workId] = idx;
        renderBookSpread(bookState.spreadIndex);
      });
    });

    rootNode.querySelectorAll('[data-sp-open-lb]').forEach((node) => {
      node.addEventListener('click', (e) => {
        e.stopPropagation();
        const workId = node.dataset.spOpenLb;
        const idx = Number(node.dataset.spLbIdx || 0);
        openLightbox(workId, idx);
      });
    });

    rootNode.querySelectorAll('.sp-hl-target').forEach((node) => {
      node.addEventListener('click', (e) => {
        if (bookState.highlighter === 'none') return;
        e.stopPropagation();
        const hlId = node.dataset.hlId;
        if (!hlId) return;
        if (bookState.highlights[hlId] === bookState.highlighter) {
          delete bookState.highlights[hlId];
          node.classList.remove('hl-pink', 'hl-yellow');
        } else {
          bookState.highlights[hlId] = bookState.highlighter;
          node.classList.remove('hl-pink', 'hl-yellow');
          node.classList.add(bookState.highlighter === 'pink' ? 'hl-pink' : 'hl-yellow');
        }
      });
    });
  }

  function renderManuscriptPanel(spreadIdx) {
    const t = ui();
    el.spMsKicker.textContent = t.spManuscriptKicker;
    el.spMsDescLabel.textContent = t.spDescLabel;
    el.spMsByline.textContent = t.spByline;

    if (spreadIdx === 0) {
      el.spMsTitle.textContent = t.spPrefaceTitle;
      el.spMsDesc.textContent = t.spPrefaceBody;
      el.spMsTags.innerHTML = [
        'THREE.JS',
        'WEBGL 3D',
        `${WORKS.length} WORKS`,
        '12/26/2026'
      ].map((tag) => `<span class="sp-ms-tag">${escapeHtml(tag)}</span>`).join('');

      el.spMsActions.innerHTML = `
        <button class="sp-ms-action-row" type="button" data-sp-ms-goto="1">
          <span>${escapeHtml(pick('開始翻閱第一章 · 台式小鎮・島嶼都心', 'Start Chapter 01 — Taiwan Town Metropolis'))}</span>
          <span class="sp-ms-action-meta">02 · 03 →</span>
        </button>
        <button class="sp-ms-action-row" type="button" data-sp-ms-index="1">
          <span>${escapeHtml(t.spIndexAction)}</span>
          <span class="sp-ms-action-meta">${SPREAD_COUNT} SPREADS</span>
        </button>
      `;
    } else {
      const work = WORKS[spreadIdx - 1];
      const wt = workText(work);
      el.spMsTitle.textContent = wt.title;
      el.spMsDesc.textContent = wt.summary;
      el.spMsTags.innerHTML = wt.tags
        .map((tag) => `<span class="sp-ms-tag">${escapeHtml(tag)}</span>`)
        .join('');

      const rows = [];
      if (work.isArchive && work.archiveFiles && work.archiveFiles.length) {
        work.archiveFiles.forEach((f) => {
          rows.push(`
            <a class="sp-ms-action-row" href="${f.href}" download>
              <span>${escapeHtml(t.downloadFile(f.label, f.size))}</span>
              <span class="sp-ms-action-meta">ZIP ↓</span>
            </a>
          `);
        });
      } else {
        rows.push(`
          <a class="sp-ms-action-row" href="${work.href}">
            <span>${escapeHtml(t.spLaunchAction)}</span>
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

      if (work.photos && work.photos.length > 0) {
        const pIdx = bookState.plateIndex[work.id] || 0;
        rows.push(`
          <button class="sp-ms-action-row" type="button" data-sp-ms-lb="${work.id}" data-sp-ms-idx="${pIdx}">
            <span>${escapeHtml(t.spGalleryAction)}</span>
            <span class="sp-ms-action-meta">${work.photos.length} PLATES</span>
          </button>
        `);
      }

      el.spMsActions.innerHTML = rows.join('');
    }

    el.spMsActions.querySelectorAll('[data-sp-ms-goto]').forEach((btn) => {
      btn.addEventListener('click', () => flipToSpread(Number(btn.dataset.spMsGoto)));
    });
    el.spMsActions.querySelectorAll('[data-sp-ms-index]').forEach((btn) => {
      btn.addEventListener('click', () => toggleBookIndex(true));
    });
    el.spMsActions.querySelectorAll('[data-sp-ms-lb]').forEach((btn) => {
      btn.addEventListener('click', () => openLightbox(btn.dataset.spMsLb, Number(btn.dataset.spMsIdx || 0)));
    });
  }

  function renderBookIndex() {
    if (!el.spIndexList) return;
    const t = ui();
    el.spIndexHeading.textContent = t.spIndexHeading(SPREAD_COUNT);

    const items = [
      {
        spread: 0,
        title: `00 · ${t.spTocTitle}`,
        folio: '00–01'
      },
      ...WORKS.map((w, idx) => {
        const wt = workText(w);
        const s = idx + 1;
        return {
          spread: s,
          title: `${pad2(s)} · ${w.emblem} ${wt.shortTitle}`,
          folio: `${pad2(s * 2)}–${pad2(s * 2 + 1)}`
        };
      })
    ];

    el.spIndexList.innerHTML = items.map((item) => `
      <button
        class="sp-index-item${item.spread === bookState.spreadIndex ? ' active' : ''}"
        type="button"
        data-sp-index-goto="${item.spread}"
      >
        <span>${escapeHtml(item.title)}</span>
        <span class="sp-index-item-folio">${item.folio}</span>
      </button>
    `).join('');

    el.spIndexList.querySelectorAll('[data-sp-index-goto]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.dataset.spIndexGoto);
        toggleBookIndex(false);
        flipToSpread(target);
      });
    });
  }

  function syncBookStackThickness(spreadIdx) {
    if (!el.spBookRig) return;
    if (isBookMobileView()) {
      el.spBookRig.style.removeProperty('--left-stack');
      el.spBookRig.style.removeProperty('--right-stack');
      return;
    }
    const progress = SPREAD_COUNT > 1 ? spreadIdx / (SPREAD_COUNT - 1) : 0;
    const leftPx = 5 + Math.round(progress * 10);
    const rightPx = 15 - Math.round(progress * 10);
    el.spBookRig.style.setProperty('--left-stack', `${leftPx}px`);
    el.spBookRig.style.setProperty('--right-stack', `${rightPx}px`);
  }

  function renderBookSpread(spreadIdx) {
    if (!el.spReader) return;
    bookState.spreadIndex = Math.max(0, Math.min(SPREAD_COUNT - 1, spreadIdx));
    const idx = bookState.spreadIndex;

    el.spVersoContent.innerHTML = buildVersoHtml(idx);
    el.spRectoContent.innerHTML = buildRectoHtml(idx);
    el.spVersoContent.scrollTop = 0;
    el.spRectoContent.scrollTop = 0;

    wirePageInteractions(el.spVersoContent);
    wirePageInteractions(el.spRectoContent);

    syncBookStackThickness(idx);

    // Update soft painterly backdrop from active work's photo
    const backdropWork = idx === 0 ? WORKS[0] : WORKS[idx - 1];
    const photos = backdropWork && backdropWork.photos ? backdropWork.photos : [];
    const pIdx = Math.max(0, Math.min(photos.length - 1, bookState.plateIndex[backdropWork.id] || 0));
    const bgSrc = (photos[pIdx] && photos[pIdx].src) || (WORKS[0].photos[0] && WORKS[0].photos[0].src) || '';
    if (bgSrc && el.spBackdropArt) {
      el.spBackdropArt.style.backgroundImage = `url("${bgSrc}")`;
    }

    // Update folios & prev/next controls
    el.spFolioLeft.textContent = pad2(idx * 2);
    el.spFolioRight.textContent = pad2(idx * 2 + 1);

    const atStart = idx <= 0;
    const atEnd = idx >= SPREAD_COUNT - 1;
    el.spPrev.disabled = atStart;
    el.spNext.disabled = atEnd;
    el.spEdgePrev.disabled = atStart;
    el.spEdgeNext.disabled = atEnd;

    // Update bottom transport title
    const t = ui();
    if (idx === 0) {
      el.spTransportTitle.textContent = `PEANUT BUTTER RACCOON · ${t.spTocKicker}`;
    } else {
      const wt = workText(WORKS[idx - 1]);
      el.spTransportTitle.textContent = `PEANUT BUTTER RACCOON · ${pad2(idx)} / ${pad2(WORKS.length)} · ${wt.shortTitle}`;
    }

    renderManuscriptPanel(idx);
    renderBookIndex();
  }

  function flipToSpread(targetIdx, instant = false) {
    const clamped = Math.max(0, Math.min(SPREAD_COUNT - 1, targetIdx));
    if (clamped === bookState.spreadIndex) {
      if (instant) renderBookSpread(clamped);
      return;
    }

    if (bookState.flipping) {
      clearTimeout(bookState.flipTimer);
      bookState.flipping = false;
      el.spFlipLayer.classList.remove('active', 'dir-next', 'dir-prev');
    }

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (instant || reduceMotion || !bookState.open) {
      renderBookSpread(clamped);
      return;
    }

    const goingNext = clamped > bookState.spreadIndex;
    const currentIdx = bookState.spreadIndex;
    const mobile = isBookMobileView();

    bookState.flipping = true;
    playPageTurnSound();

    if (mobile) {
      if (goingNext) {
        // Current single page lifts from right and turns left, revealing target page underneath
        el.spLeafFrontContent.innerHTML = buildVersoHtml(currentIdx);
        el.spLeafBackContent.innerHTML = '';
        el.spVersoContent.innerHTML = buildVersoHtml(clamped);
      } else {
        // Target page sweeps smoothly back in from left over current page
        el.spLeafFrontContent.innerHTML = buildVersoHtml(clamped);
        el.spLeafBackContent.innerHTML = '';
      }
    } else if (goingNext) {
      // Right recto turns over to become target verso; underlying recto immediately displays target recto
      el.spLeafFrontContent.innerHTML = buildRectoHtml(currentIdx);
      el.spLeafBackContent.innerHTML = buildVersoHtml(clamped);
      el.spRectoContent.innerHTML = buildRectoHtml(clamped);
    } else {
      // Left verso turns back to become target recto; underlying verso immediately displays target verso
      el.spLeafFrontContent.innerHTML = buildVersoHtml(currentIdx);
      el.spLeafBackContent.innerHTML = buildRectoHtml(clamped);
      el.spVersoContent.innerHTML = buildVersoHtml(clamped);
    }

    // Force reflow so CSS keyframe animation restarts crisply every turn
    el.spFlipLayer.classList.remove('active', 'dir-next', 'dir-prev');
    void el.spFlipLayer.offsetWidth;
    el.spFlipLayer.classList.add('active', goingNext ? 'dir-next' : 'dir-prev');

    // Immediately update folios & sidebar metadata so controls feel snappy
    el.spFolioLeft.textContent = pad2(clamped * 2);
    el.spFolioRight.textContent = pad2(clamped * 2 + 1);
    syncBookStackThickness(clamped);
    renderManuscriptPanel(clamped);

    bookState.flipTimer = setTimeout(() => {
      bookState.flipping = false;
      el.spFlipLayer.classList.remove('active', 'dir-next', 'dir-prev');
      el.spLeafFrontContent.innerHTML = '';
      el.spLeafBackContent.innerHTML = '';
      renderBookSpread(clamped);
    }, 720);
  }

  function setBookTheme(nextTheme) {
    bookState.theme = nextTheme === 'night' ? 'night' : 'day';
    if (!el.spReader) return;
    el.spReader.setAttribute('data-sp-theme', bookState.theme);
    el.spIconMoon.toggleAttribute('hidden', bookState.theme === 'night');
    el.spIconSun.toggleAttribute('hidden', bookState.theme !== 'night');
    try { localStorage.setItem('aws-book-theme', bookState.theme); } catch (_) {}
  }

  function toggleBookZoom(forceState) {
    if (!el.spReader) return;
    bookState.zoom = typeof forceState === 'boolean' ? forceState : !bookState.zoom;
    el.spReader.setAttribute('data-sp-zoom', String(bookState.zoom));
    el.spBtnMag.setAttribute('aria-pressed', String(bookState.zoom));
    el.spFloatMag.setAttribute('aria-pressed', String(bookState.zoom));
  }

  function toggleBookHighlighter(color) {
    if (!el.spReader) return;
    bookState.highlighter = bookState.highlighter === color ? 'none' : color;
    el.spReader.setAttribute('data-sp-hl', bookState.highlighter);
    el.spHlPink.setAttribute('aria-pressed', String(bookState.highlighter === 'pink'));
    el.spHlYellow.setAttribute('aria-pressed', String(bookState.highlighter === 'yellow'));
  }

  function toggleBookIndex(forceState) {
    if (!el.spIndexDrawer) return;
    bookState.indexOpen = typeof forceState === 'boolean' ? forceState : !bookState.indexOpen;
    el.spIndexDrawer.hidden = !bookState.indexOpen;
    if (bookState.indexOpen) renderBookIndex();
  }

  function stopBookTour() {
    if (bookState.tourTimer) {
      clearInterval(bookState.tourTimer);
      bookState.tourTimer = null;
    }
    if (el.spTourIcon) el.spTourIcon.textContent = '[ ▶ ]';
    if (el.spTourToggle) el.spTourToggle.setAttribute('aria-pressed', 'false');
  }

  function toggleBookTour() {
    if (bookState.tourTimer) {
      stopBookTour();
      return;
    }
    el.spTourIcon.textContent = '[ ❚❚ ]';
    el.spTourToggle.setAttribute('aria-pressed', 'true');
    bookState.tourTimer = setInterval(() => {
      if (!bookState.open) {
        stopBookTour();
        return;
      }
      const next = bookState.spreadIndex >= SPREAD_COUNT - 1 ? 0 : bookState.spreadIndex + 1;
      flipToSpread(next);
    }, 4400);
  }

  function copySpreadLink() {
    const t = ui();
    const url = `${window.location.origin}${window.location.pathname}#book=${bookState.spreadIndex}`;
    try {
      window.history.replaceState(null, '', `#book=${bookState.spreadIndex}`);
    } catch (_) {}
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    if (el.spCopyToast) {
      el.spCopyToast.textContent = t.spCopied;
      el.spCopyToast.classList.add('show');
      if (bookState.copyTimer) clearTimeout(bookState.copyTimer);
      bookState.copyTimer = setTimeout(() => {
        el.spCopyToast.classList.remove('show');
      }, 2200);
    }
  }

  function syncBookReaderLanguage() {
    syncMobileSidebarTools();
    if (!el.spReader) return;
    const t = ui();
    el.spWorksCountLabel.textContent = t.spWorksCount(WORKS.length);
    el.spLangCode.textContent = state.lang === 'en' ? 'EN' : 'ZH';
    el.spReturnDesktop.textContent = t.spReturnDesktop;
    el.spReturnMobile.textContent = t.spReturnMobile;
    el.spSubbarTag.textContent = t.spSubbarTag;
    el.spBtnIndex.textContent = t.spIndexBtn;
    if (bookState.open) {
      renderBookSpread(bookState.spreadIndex);
    }
  }

  function openBookReader(startSpread) {
    if (!el.spReader) return;
    closeMobileSidebar();
    const target = typeof startSpread === 'number' && Number.isFinite(startSpread)
      ? Math.max(0, Math.min(SPREAD_COUNT - 1, startSpread))
      : bookState.spreadIndex;

    bookState.open = true;
    el.spReader.hidden = false;
    syncBookReaderLanguage();
    renderBookSpread(target);
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => el.spReader.classList.add('open'));

    try {
      window.history.replaceState(null, '', `#book=${bookState.spreadIndex}`);
    } catch (_) {}
  }

  function closeBookReader() {
    if (!bookState.open || !el.spReader) return;
    stopBookTour();
    toggleBookIndex(false);
    if (bookState.flipTimer) {
      clearTimeout(bookState.flipTimer);
      bookState.flipTimer = null;
      bookState.flipping = false;
      el.spFlipLayer.classList.remove('active', 'dir-next', 'dir-prev');
    }
    bookState.open = false;
    el.spReader.classList.remove('open');
    if (!state.lightboxWorkId && el.intro.classList.contains('ended')) {
      document.body.classList.remove('no-scroll');
    }
    setTimeout(() => {
      if (!bookState.open) el.spReader.hidden = true;
    }, 280);
    try {
      if (window.location.hash.startsWith('#book')) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } catch (_) {}
  }

  /* ========================================================================
     15. Sidebar, Theme, Language, Search, Book Reader & Keyboard Wiring
     ======================================================================== */
  function isMobile() {
    return window.innerWidth <= 960;
  }

  function closeMobileSidebar() {
    el.sidebar.classList.remove('mobile-open');
    el.sidebarBackdrop.hidden = true;
  }

  function toggleSidebar() {
    if (isMobile()) {
      const opening = !el.sidebar.classList.contains('mobile-open');
      el.sidebar.classList.toggle('mobile-open', opening);
      el.sidebarBackdrop.hidden = !opening;
      el.sidebarToggle.setAttribute('aria-expanded', String(opening));
    } else {
      const collapsed = el.sidebar.classList.toggle('collapsed');
      el.sidebarToggle.setAttribute('aria-expanded', String(!collapsed));
    }
  }

  function applyTheme(nextTheme) {
    state.theme = nextTheme;
    document.documentElement.setAttribute('data-theme', nextTheme);
    el.iconSun.toggleAttribute('hidden', nextTheme === 'light');
    el.iconMoon.toggleAttribute('hidden', nextTheme !== 'light');
    try { localStorage.setItem('aws-showcase-theme', nextTheme); } catch (_) {}
  }

  function syncSearchUi() {
    const hasVal = el.searchInput.value.length > 0;
    el.searchClear.hidden = !hasVal;
    el.searchKbd.hidden = hasVal;
  }

  function initEvents() {
    el.skipIntro.addEventListener('click', () => dismissIntro(true));
    el.replayIntro.addEventListener('click', () => startIntro());

    el.sidebarToggle.addEventListener('click', toggleSidebar);
    el.sidebarBackdrop.addEventListener('click', closeMobileSidebar);

    el.brandHome.addEventListener('click', (e) => {
      e.preventDefault();
      state.query = '';
      el.searchInput.value = '';
      syncSearchUi();
      setCategory('all');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    el.searchInput.addEventListener('input', () => {
      state.query = el.searchInput.value;
      syncSearchUi();
      renderFeed();
    });

    el.searchClear.addEventListener('click', () => {
      state.query = '';
      el.searchInput.value = '';
      syncSearchUi();
      renderFeed();
      el.searchInput.focus();
    });

    el.btnResetFilters.addEventListener('click', () => {
      state.query = '';
      el.searchInput.value = '';
      syncSearchUi();
      setCategory('all');
    });

    // Language switcher (zh <-> en)
    if (el.btnLang) {
      el.btnLang.addEventListener('click', () => {
        applyLanguage(state.lang === 'zh' ? 'en' : 'zh');
      });
    }

    // Theme switcher (dark <-> light)
    el.btnTheme.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Grid density toggle
    el.btnGrid3.addEventListener('click', () => {
      state.wideMode = false;
      el.btnGrid3.classList.add('active');
      el.btnGrid2.classList.remove('active');
      el.mainWorksGrid.classList.remove('wide-mode');
      el.ghibliWorksGrid.classList.remove('wide-mode');
    });

    el.btnGrid2.addEventListener('click', () => {
      state.wideMode = true;
      el.btnGrid2.classList.add('active');
      el.btnGrid3.classList.remove('active');
      el.mainWorksGrid.classList.add('wide-mode');
      el.ghibliWorksGrid.classList.add('wide-mode');
    });

    // Stripe Press 3D Book Reader Triggers & Controls
    if (el.btnBookMode) {
      el.btnBookMode.addEventListener('click', () => openBookReader(bookState.spreadIndex));
    }
    if (el.spBtnReturn) el.spBtnReturn.addEventListener('click', closeBookReader);
    if (el.spClose) el.spClose.addEventListener('click', closeBookReader);
    if (el.spBtnWorks) el.spBtnWorks.addEventListener('click', () => toggleBookIndex());
    if (el.spBtnIndex) el.spBtnIndex.addEventListener('click', () => toggleBookIndex());
    if (el.spTransportTitle) el.spTransportTitle.addEventListener('click', () => toggleBookIndex());
    if (el.spIndexClose) el.spIndexClose.addEventListener('click', () => toggleBookIndex(false));
    if (el.spBtnLang) {
      el.spBtnLang.addEventListener('click', () => {
        applyLanguage(state.lang === 'zh' ? 'en' : 'zh');
      });
    }
    if (el.spBtnTheme) {
      el.spBtnTheme.addEventListener('click', () => {
        setBookTheme(bookState.theme === 'day' ? 'night' : 'day');
      });
    }
    if (el.spPrev) el.spPrev.addEventListener('click', () => flipToSpread(bookState.spreadIndex - 1));
    if (el.spNext) el.spNext.addEventListener('click', () => flipToSpread(bookState.spreadIndex + 1));
    if (el.spEdgePrev) el.spEdgePrev.addEventListener('click', () => flipToSpread(bookState.spreadIndex - 1));
    if (el.spEdgeNext) el.spEdgeNext.addEventListener('click', () => flipToSpread(bookState.spreadIndex + 1));
    if (el.spSpreadLink) el.spSpreadLink.addEventListener('click', copySpreadLink);
    if (el.spBtnMag) el.spBtnMag.addEventListener('click', () => toggleBookZoom());
    if (el.spFloatMag) el.spFloatMag.addEventListener('click', () => toggleBookZoom());
    if (el.spHlPink) el.spHlPink.addEventListener('click', () => toggleBookHighlighter('pink'));
    if (el.spHlYellow) el.spHlYellow.addEventListener('click', () => toggleBookHighlighter('yellow'));
    if (el.spTourToggle) el.spTourToggle.addEventListener('click', toggleBookTour);

    // Swipe gesture on 3D book stage (with horizontal dominance guard for mobile scrolling)
    if (el.spBookScene) {
      let spStartX = 0;
      let spStartY = 0;
      el.spBookScene.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button, a')) return;
        spStartX = e.clientX;
        spStartY = e.clientY;
      });
      el.spBookScene.addEventListener('pointerup', (e) => {
        if (!spStartX && !spStartY) return;
        const dx = e.clientX - spStartX;
        const dy = e.clientY - spStartY;
        spStartX = 0;
        spStartY = 0;
        if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
          if (dx < 0) flipToSpread(bookState.spreadIndex + 1);
          else flipToSpread(bookState.spreadIndex - 1);
        }
      });
    }

    // Lightbox controls + touch swipe
    el.lbClose.addEventListener('click', closeLightbox);
    el.lightbox.addEventListener('click', (e) => {
      if (e.target === el.lightbox) closeLightbox();
    });
    el.lbPrev.addEventListener('click', () => {
      state.lightboxIndex--;
      renderLightboxSlide();
    });
    el.lbNext.addEventListener('click', () => {
      state.lightboxIndex++;
      renderLightboxSlide();
    });

    let lbStartX = 0;
    el.lbStage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      lbStartX = e.clientX;
    });
    el.lbStage.addEventListener('pointerup', (e) => {
      if (!lbStartX) return;
      const dx = e.clientX - lbStartX;
      lbStartX = 0;
      if (dx <= -42) { state.lightboxIndex++; renderLightboxSlide(); }
      else if (dx >= 42) { state.lightboxIndex--; renderLightboxSlide(); }
    });

    // Dynamic topbar & book stack sync on viewport resize
    syncTopbarHeight();
    if (typeof ResizeObserver === 'function' && el.topbar) {
      const ro = new ResizeObserver(syncTopbarHeight);
      ro.observe(el.topbar);
    }
    window.addEventListener('resize', () => {
      syncTopbarHeight();
      if (bookState.open) syncBookStackThickness(bookState.spreadIndex);
    });
    window.addEventListener('orientationchange', () => {
      setTimeout(syncTopbarHeight, 120);
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (!el.intro.classList.contains('ended')) {
        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          dismissIntro(true);
        }
        return;
      }

      if (state.lightboxWorkId) {
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') { state.lightboxIndex--; renderLightboxSlide(); }
        else if (e.key === 'ArrowRight') { state.lightboxIndex++; renderLightboxSlide(); }
        return;
      }

      if (bookState.open) {
        if (e.key === 'Escape') {
          e.preventDefault();
          if (bookState.indexOpen) toggleBookIndex(false);
          else closeBookReader();
        } else if (e.key === 'ArrowRight' || e.key === 'PageDown') {
          e.preventDefault();
          flipToSpread(bookState.spreadIndex + 1);
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          e.preventDefault();
          flipToSpread(bookState.spreadIndex - 1);
        }
        return;
      }

      if (e.key === '/' && document.activeElement !== el.searchInput) {
        e.preventDefault();
        el.searchInput.focus();
      }
    });
  }

  /* ========================================================================
     16. Boot (Restore Saved Preferences & Optional #book Deep-Link)
     ======================================================================== */
  try {
    const savedTheme = localStorage.getItem('aws-showcase-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') applyTheme(savedTheme);
    const savedLang = localStorage.getItem('aws-showcase-lang');
    if (savedLang === 'en' || savedLang === 'zh') state.lang = savedLang;
    const savedBookTheme = localStorage.getItem('aws-book-theme');
    if (savedBookTheme === 'day' || savedBookTheme === 'night') setBookTheme(savedBookTheme);
  } catch (_) {}

  applyLanguage(state.lang);
  initEvents();

  const bookHashMatch = window.location.hash.match(/^#book(?:=(\d+))?$/);
  if (bookHashMatch) {
    dismissIntro(false);
    const targetSpread = bookHashMatch[1] !== undefined ? Number(bookHashMatch[1]) : 1;
    openBookReader(targetSpread);
  } else {
    startIntro();
  }
})();
