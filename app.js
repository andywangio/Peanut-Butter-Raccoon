(() => {
  'use strict';

  /* ========================================================================
     1. Complete Repository Catalog (Strict Priority Order)
        Top Priority : 日式小鎮.html & Lunch Run v6-v17.html
        Main Feed    : Mountain Fuji, Grand Onsen Station, Japanese Street,
                       Fishing Port, Oneirium, Christmas Tree v3 & v2
        Rear Section : Ghibli Valley, Howl's Moving Castle, Ghibli Archives 01-03
     ======================================================================== */
  const WORKS = [
    {
      id: 'japanese-town',
      section: 'spotlight',
      category: 'diorama',
      priorityLabel: '旗艦優先 · 雙世界 50×',
      isHot: true,
      title: '日式小鎮 · 雙世界 50× 典藏版',
      filename: '日式小鎮.html',
      href: './%E6%97%A5%E5%BC%8F%E5%B0%8F%E9%8E%AE.html',
      size: '5.7 MB',
      badgeTone: 'gold',
      emblem: '町',
      summary: '集結六面立體「星球模式」與五區全景「平地模式」兩大可切換世界，包含雙向新幹線、高架電車、交通連貫系統、動態行人與高密度日式街景。',
      tags: ['星球模式 × 平地模式', '50× 細節強化', '雙向軌道交通', 'Three.js'],
      highlights: [
        '開啟後直接進入雙世界啟動頁，自由切換六面環繞「星球模式」或五區「平地模式」',
        '高架新幹線、路面電車、公車與一般車輛雙向運行，紅綠燈與路口動線完整連貫',
        '支援自由漫遊、視角切換、駕駛跟隨與豐富日式街景互動細節'
      ],
      photos: [
        { src: './assets/previews/japanese-town-1.jpg', caption: '星球模式 · 六面立體環繞城鎮與高架雙向新幹線' },
        { src: './assets/previews/japanese-town-2.jpg', caption: '平地模式 · 五區全景高密度商業街、高架車站與河岸碼頭' },
        { src: './assets/previews/japanese-town-3.jpg', caption: '雙世界選擇大廳 · 一鍵出發探索兩套完整微縮地圖' }
      ]
    },
    {
      id: 'lunch-run',
      section: 'spotlight',
      category: 'game',
      priorityLabel: '旗艦優先 · 12 代可玩典藏',
      isHot: true,
      title: '午餐大逃亡 · Lunch Run v6–v17 版本典藏',
      filename: 'Lunch Run v6-v17.html',
      href: './Lunch%20Run%20v6-v17.html',
      size: '8.3 MB',
      badgeTone: 'coral',
      emblem: '逃',
      summary: '完整收錄 V6 至 V17 共 12 代可遊玩版本！在台北夜街與河岸展開極速送餐大逃亡，含 10 款車輛自訂車庫、滑翔尾翼、雙向跳台與幽浮戰機空襲。',
      tags: ['V6–V17 全收錄', '10 款車輛車庫', '台北街景追逐', '可玩遊戲'],
      highlights: [
        '內建版本典藏大廳，點選 V6 到最新 V17 任一版本即可馬上開玩，還能直接匯出 V17 單檔',
        'V17 逃亡車庫提供 10 款車型塗裝、滑翔尾翼與動物角色自訂，極速與耐久數值各異',
        '包含台灣鬧區看板、夜市、雙向跳台、飛碟光束掃描與紅圈空襲閃避機制'
      ],
      photos: [
        { src: './assets/previews/lunch-run-1.jpg', caption: '主視覺封面 · 台北夜街警車圍捕與外送極速狂飆' },
        { src: './assets/previews/lunch-run-3.jpg', caption: 'V17 實戰街頭追逐 · 台北鬧區、警車圍捕、撞開標語與即時雷達 HUD' },
        { src: './assets/previews/lunch-run-2.jpg', caption: '版本典藏大廳 · V6 至 V17 共 12 個演化版本任選暢玩' }
      ]
    },
    {
      id: 'mountain-fuji',
      section: 'main',
      category: 'diorama',
      priorityLabel: '20× 日式地景',
      title: '富士山 · 河口湖與富士急鐵道 20× 微縮世界',
      filename: 'Mountain Fuji.html',
      href: './Mountain%20Fuji.html',
      size: '1.1 MB',
      badgeTone: 'teal',
      emblem: '富',
      summary: '20 倍細節打造的實體富士山全景沙盤：四面雙向環山鐵道、斯巴魯線高架公路直達五合目展望台、忠靈塔、河口湖波紋遊船、白糸瀑布與赤富士／夏夜光龍光影。',
      tags: ['四面雙向鐵道', '9 組特寫機位', '四季與赤富士', 'Three.js'],
      highlights: [
        '高聳不透明富士主峰與地質層積岩底座，整合忠靈塔、西側多寶塔與北麓白糸瀑布',
        '四面閉合雙線富士急鐵道搭配山洞隧道，斯巴魯線公路載著觀光巴士直上五合目展望台',
        '支援晴天、赤富士、鑽石富士、夏夜光龍四種光影與春／秋／冬三季自由切換'
      ],
      photos: [
        { src: './assets/previews/mount-fuji-1.jpg', caption: '全景沙盤 · 實體富士雪頂、河口湖遊船與四面雙向鐵道' },
        { src: './assets/previews/mount-fuji-2.jpg', caption: '忠靈塔與五合目 · 朱紅五重塔、櫻吹雪與山頂觀光展望平台' },
        { src: './assets/previews/mount-fuji-4.jpg', caption: '夏夜光龍 · 夜間登山燈火、全區街燈與層積岩底座' }
      ]
    },
    {
      id: 'onsen-station',
      section: 'main',
      category: 'diorama',
      priorityLabel: '鐵道微縮',
      title: '湯之原中央駅 JY-12 · 日系大溫泉車站',
      filename: 'Japanese Grand Onsen Station.html',
      href: './Japanese%20Grand%20Onsen%20Station.html',
      size: '776 KB',
      badgeTone: 'gold',
      emblem: '駅',
      summary: '高密度日系大車站與溫泉街區沙盤：雙向列車進站停靠、透明玻璃觀光電梯、跨站天橋、站前圓環公車計程車、溫泉足湯鳥居與可切換雨夜／晴晝氛圍。',
      tags: ['列車調速與暫停', '透明電梯與天橋', '雨夜／白晝切換', '溫泉足湯'],
      highlights: [
        '內建運行／暫停、速度調節、6 組景點機位與復位功能，雙向列車由隧道穩定進出',
        '站前廣場結合透明玻璃電梯、自動剪票口、月台小賣部展示櫃、公車與計程車動線',
        '細緻雨滴與路面波紋可獨立開關，搭配天然溫泉鳥居與夜間暖色燈籠氛圍'
      ],
      photos: [
        { src: './assets/previews/onsen-station-2.jpg', caption: '雨夜全景 · 湯之原中央駅 JY-12、高架天橋與多棟站後大樓' },
        { src: './assets/previews/onsen-station-1.jpg', caption: '雨夜互動介面 · 站前圓環、特急月台與相機機位控制列' },
        { src: './assets/previews/onsen-station-3.jpg', caption: '晴朗白晝模式 · 清楚展現溫泉街區、車站架構與層積岩底座' }
      ]
    },
    {
      id: 'japanese-street',
      section: 'main',
      category: 'diorama',
      priorityLabel: '三渲二街景',
      title: '雨夜日本商業街口 · 三渲二微縮鬧區',
      filename: 'Japanese street.html',
      href: './Japanese%20street.html',
      size: '693 KB',
      badgeTone: 'teal',
      emblem: '街',
      summary: '日式二次元動畫風格雨夜商業鬧區：大面積透視便利商店（含貨架與自動門）、多層鉛筆大樓、拉麵店、居酒屋、遊戲中心、交番派出所、地鐵出口與高架電車。',
      tags: ['全建築立體內裝', '霓虹倒影積水', '紅綠燈與撐傘行人', '三渲二'],
      highlights: [
        '便利商店、拉麵店、居酒屋、藥妝店與遊戲中心皆含立體室內陳設與冷暖色溫對比',
        '完整日式街道細節：導盲磚、凸面鏡、投幣停車場翻板鎖、駐輪場腳踏車、架空電線',
        '持續微雨、積水波紋、自動門開合、撐傘行人過馬路與計程車／貨車臨停動態'
      ],
      photos: [
        { src: './assets/previews/japanese-street-3.jpg', caption: '高架電車與層積岩 · 雙節通勤電車、投幣停車場、駐輪場與地質底座' },
        { src: './assets/previews/japanese-street-1.jpg', caption: '正面全景俯瞰 · 24H 便利商店、鉛筆大樓霓虹燈箱與地鐵出口' },
        { src: './assets/previews/japanese-street-2.jpg', caption: '鬧區街角特寫 · 溫暖店內透視、雨夜濕地反光與斑馬線號誌' }
      ]
    },
    {
      id: 'fishing-port',
      section: 'main',
      category: 'diorama',
      priorityLabel: '經典風格原點',
      title: '潮見漁港 · 夏日驟雨微縮港灣',
      filename: 'fishing port.html',
      href: './fishing%20port.html',
      size: '656 KB',
      badgeTone: 'teal',
      emblem: '港',
      summary: 'Andy Wang Studio 微縮三渲二美學的經典代表作！雨夜港灣中旋轉的紅白燈塔光束、隨波起伏的漁船、熱鬧漁市棚架、海上養殖箱網與山坡鳥居。',
      tags: ['旋轉燈塔光束', '動態海浪與驟雨', '漁市人物互動', '層積底座'],
      highlights: [
        '紅白條紋燈塔持續旋轉投射暖黃光束，照亮細雨中的潮見港與泊岸漁船',
        '岸邊設有漁貨吊車、彩條帳篷朝市攤位、貨車裝卸與撐傘／穿雨衣的人物動態',
        '半透明海床斷面底座呈現礁石與養殖箱網，支援 360° 自由旋轉與縮放欣賞'
      ],
      photos: [
        { src: './assets/previews/fishing-port-2.jpg', caption: '燈塔與朝市 · 旋轉探照光束、港邊市集與雨中泊船' },
        { src: './assets/previews/fishing-port-3.jpg', caption: '背面港灣視角 · 海上圓形箱網養殖場、防波堤與山坡聚落' },
        { src: './assets/previews/fishing-port-1.jpg', caption: '經典俯瞰視角 · 夏日驟雨氛圍與海床剖面底座細節' }
      ]
    },
    {
      id: 'oneirium',
      section: 'main',
      category: 'game',
      priorityLabel: '3D 魔法動作',
      title: 'Oneirium · 星隕谷 3D 魔法原野',
      filename: 'oneirium/index.html',
      href: './oneirium/index.html',
      extraLink: { label: 'Garden 入口', href: './oneirium/garden.html' },
      size: 'WebGL 專案',
      badgeTone: 'coral',
      emblem: '星',
      summary: '療癒奇幻風格的 3D 開放花海原野與法術對決體驗！漫步於微風吹拂的野花草地，施放火焰、雷電、護盾、石牆與瞬移衝刺等符文法術（含 garden.html 入口）。',
      tags: ['開放草地花海', '符文法術施放', '3D 即時渲染', '互動戰鬥'],
      highlights: [
        '廣闊的三維手繪風格花海原野、遠方雪峰與古代石陣遺址，光影柔和夢幻',
        '內建多種元素符文（烈焰、閃電、護盾、岩壁與衝刺），支援鍵盤滑鼠與互動操作',
        '同時收錄 companion 路由 oneirium/garden.html，點選直接無縫載入星隕谷主場'
      ],
      photos: [
        { src: './assets/previews/oneirium-1.jpg', caption: '星隕谷原野實景 · 繁花草地、遠方雪山與法師對決光束' },
        { src: './assets/previews/oneirium-2.jpg', caption: '實機探索視角 · 小魔法師漫步野花小徑與浮動魔晶史萊姆' },
        { src: './assets/previews/oneirium-3.jpg', caption: '奇幻林間生態 · 飛翔紅金剛鸚鵡、寶箱藥水桌與晴空山谷' }
      ]
    },
    {
      id: 'christmas-v3',
      section: 'main',
      category: 'seasonal',
      priorityLabel: '節慶互動 v3',
      title: 'Raccoon Christmas Tree v3 · 互動星光聖誕樹',
      filename: 'Andy-Christmas-Tree-v3.html',
      href: './Andy-Christmas-Tree-v3.html',
      size: '9.3 MB',
      badgeTone: 'gold',
      emblem: '樹',
      summary: '第三代旗艦版浣熊星光聖誕樹！滿樹立體小浣熊吊飾與香檳金螺旋星塵粒子，支援鏡頭手勢控制、自訂聖誕祝福標語、多主題配色與夢幻散景切換。',
      tags: ['立體浣熊吊飾', '鏡頭手勢控制', '自訂祝福文字', '粒子光效'],
      highlights: [
        '數十隻精細立體小浣熊環繞成璀璨聖誕樹，搭配旋轉星芒樹頂與微光雪花',
        '支援開關攝影機手勢互動，或直接以滑鼠拖曳旋轉、縮放、散開與凝聚粒子',
        '內建香檳金與松煙綠等高級配色切換，可輸入個人化節慶祝福文字'
      ],
      photos: [
        { src: './assets/previews/christmas-v3-1.jpg', caption: '正面全景 · 滿滿立體浣熊吊飾、螺旋星塵與璀璨樹頂星芒' },
        { src: './assets/previews/christmas-v3-2.jpg', caption: '限定滿屏開場動畫 · 花生醬浣熊 LIMITED EDITION 溫馨冬夜影片' },
        { src: './assets/previews/christmas-v3-3.jpg', caption: '環繞細節 · 柔焦星塵散景與溫潤香檳金光暈' }
      ]
    },

    /* ==================== REAR SECTION: GHIBLI COLLECTION ==================== */
    {
      id: 'ghibli-valley',
      section: 'ghibli',
      category: 'ghibli',
      priorityLabel: '吉卜力特輯 · 104× 細作新版',
      title: '吉普力山谷 · 1:1 第三人稱建築與山水細作版',
      filename: 'Valley-Detail.html',
      href: './Valley-Detail.html',
      size: '45.6 MB',
      badgeTone: 'teal',
      emblem: '谷',
      summary: '全新升級 104 倍幾何細節（展開逾 1,626 萬三角面）的離線單檔吉普力山谷！完整內嵌 9 座經典地標「完整＋廢墟」共 18 組 GLB 模型，支援帽店／小屋室內第一人稱漫步與午後／夕陽／星夜切換。',
      tags: ['104× 細作 GLB', '9 大地標完整／遺跡', '室內第一人稱漫步', '離線單檔直開'],
      highlights: [
        '按 1–9 一鍵傳送至油屋、移動城堡、神明街隧道、哈特帽子店、海上電車、錢婆婆小屋、秘密花園、皇宮與港灣',
        '按 4→I 或 6→I 走進帽子店與錢婆婆小屋室內探索；按 V 全景、F 查看三處建築細節、R 切換遺跡狀態、T 切換天色',
        '單一 HTML 完整封裝 18 組高精細 GLB 與碰撞網格，免安裝直接點開即玩（Q 鍵可切換省電／精細模式）'
      ],
      photos: [
        { src: './assets/previews/valley-detail-1.jpg', caption: '油屋與朱紅拱橋 · 104× 細作立體屋瓦、燈籠群與石階造景' },
        { src: './assets/previews/valley-detail-2.jpg', caption: '霍爾的移動城堡 · 山谷實景機械巨口、鉚釘鐵板與齒輪步行腿' },
        { src: './assets/previews/valley-detail-3.jpg', caption: '海上電車與沼底第六站 · 石拱橋鐵道與海面微光實機畫面' },
        { src: './assets/previews/valley-detail-4.jpg', caption: '錢婆婆沼澤木屋 · 星夜螢火、煙囪炊煙與可進入室內探索' },
        { src: './assets/previews/valley-detail-5.jpg', caption: '蘇菲的哈特帽子店 · 歐風木構櫥窗與第一人稱室內陳列漫步' }
      ]
    },
    {
      id: 'howl-castle',
      section: 'ghibli',
      category: 'ghibli',
      priorityLabel: '吉卜力特輯 · 獨立 3D 機械展示',
      title: '霍爾的移動城堡 · 程式化 3D 互動展示',
      filename: 'howl-castle/howl-castle-standalone.html',
      href: './howl-castle/howl-castle-standalone.html',
      size: '590 KB',
      badgeTone: 'coral',
      emblem: '城',
      summary: '純程式化建構的霍爾移動城堡獨立互動展示！精細還原銅綠圓頂、木構塔樓、鉚釘鐵甲巨口、轉動齒輪、冒煙煙囪與四隻機械步行腿，附多組特寫機位。',
      tags: ['程式化 3D 結構', '齒輪與步行腿動畫', '多機位特寫', '獨立直開'],
      highlights: [
        '直連 howl-castle-standalone.html 獨立版，快速載入零外部依賴',
        '內建「3/4 視角」「正面」「巨口特寫」「仰望」等一鍵鏡頭切換與自由旋繞縮放',
        '即時動態包含機械腿步態、齒輪轉動與屋頂緩緩升起的蒸汽白煙'
      ],
      photos: [
        { src: './assets/previews/howl-castle-1.jpg', caption: '經典 3/4 視角 · 銅綠穹頂、木構群屋、大齒輪與機械步行腿' },
        { src: './assets/previews/howl-castle-2.jpg', caption: '正面對稱構圖 · 雙側吊臂、煙囪白煙與正面炮口結構' },
        { src: './assets/previews/howl-castle-3.jpg', caption: '巨口特寫鏡頭 · 鉚釘鐵板、磚紋巨口與金屬管線細節' },
        { src: './assets/previews/howl-castle-4.jpg', caption: '低角仰望視角 · 感受移動城堡層層堆疊的建築量感' },
        { src: './assets/previews/howl-castle-5.jpg', caption: '背面機械側視 · 石造圓塔、木質階梯、雙側吊臂與背部渦輪' }
      ]
    },
    {
      id: 'ghibli-archives',
      section: 'ghibli',
      category: 'ghibli',
      priorityLabel: '吉卜力特輯 · 完整專案與 GLB 套件',
      title: '吉普力山谷完整專案與 18 組細作 GLB 建模包',
      filename: 'Valley-Detail-Project.zip',
      href: './Valley-Detail-Project.zip',
      isArchive: true,
      archiveFiles: [
        { label: 'Valley-Detail-Project.zip', desc: '完整原始碼 + 18 組 104× 細作 GLB 建築模型 + 離線 HTML', size: '42.1 MB', href: './Valley-Detail-Project.zip' }
      ],
      size: '42.1 MB',
      badgeTone: 'teal',
      emblem: '藏',
      summary: '新版吉普力山谷完整專案壓縮檔！內含 03_glb_models 全部 18 個完整／廢墟 104× 細作 GLB 建築模型、Three.js 原始碼（地形、湖面、材質著色器、第三人稱控制器）、模型審計表與建置腳本。',
      tags: ['18 組細作 GLB 模型', '完整 Three.js 原始碼', '完整／遺跡雙版本', '一鍵下載 ZIP'],
      highlights: [
        '03_glb_models/ 收錄 9 大吉卜力地標之完整版與廢墟版共 18 個 .glb 模型，支援 EXT_mesh_gpu_instancing',
        '附完整 Vite + Three.js 開發原始碼（terrain、shore、lake、ghibliMaterials、tpsController）與 build-standalone.mjs',
        '內附 README.md 操作指南與 model-audit.json 精確三角面展開審計資料'
      ],
      photos: [
        { src: './assets/previews/valley-detail-6.jpg', caption: '03_glb_models · 神明飲食街與紅磚鐘樓隧道細作 GLB 實景' },
        { src: './assets/previews/valley-detail-7.jpg', caption: '03_glb_models · 秘密花園木屋、溪流石橋與歐風涼亭建模' },
        { src: './assets/previews/valley-detail-8.jpg', caption: '完整／廢墟雙態 · 金斯伯里皇宮遺跡版 GLB 破窗與殘牆細節' },
        { src: './assets/previews/valley-detail-9.jpg', caption: '03_glb_models · 波特海文港灣石造鐘塔與重型木架吊臂' },
        { src: './assets/previews/valley-detail-1.jpg', caption: '主力地標 GLB · 油屋與朱紅拱橋完整建築立體構件展開' },
        { src: './assets/previews/valley-detail-2.jpg', caption: '主力地標 GLB · 移動城堡山谷版完整／廢墟雙模型收錄' }
      ]
    }
  ];

  const CATEGORIES = [
    { id: 'all', label: '全部作品', icon: 'home' },
    { id: 'priority', label: '優先精選', icon: 'spark' },
    { id: 'diorama', label: '日式微縮 3D', icon: 'cube' },
    { id: 'game', label: '互動遊戲與原野', icon: 'gamepad' },
    { id: 'seasonal', label: '節慶典藏', icon: 'star' },
    { id: 'ghibli', label: '吉卜力特輯（後排）', icon: 'archive' }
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
     2. Application State
     ======================================================================== */
  const state = {
    category: 'all',
    query: '',
    wideMode: false,
    theme: 'dark',
    slideIndex: Object.create(null),
    lightboxWorkId: null,
    lightboxIndex: 0
  };

  /* ========================================================================
     3. DOM References
     ======================================================================== */
  const el = {
    intro: document.getElementById('studio-intro'),
    skipIntro: document.getElementById('skip-intro'),
    replayIntro: document.getElementById('btn-replay-intro'),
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
    btnTheme: document.getElementById('btn-theme'),
    iconSun: document.getElementById('theme-icon-sun'),
    iconMoon: document.getElementById('theme-icon-moon'),
    btnGrid3: document.getElementById('view-grid-3'),
    btnGrid2: document.getElementById('view-grid-2'),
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
    lbFooter: document.getElementById('lb-footer')
  };

  /* ========================================================================
     4. Andy Wang Studio Opening Animation & Authentic Chime Synth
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
    document.body.classList.remove('no-scroll');
  }

  function startIntro() {
    if (!el.intro) return;
    if (introTimer) clearTimeout(introTimer);
    // Restart keyframe animations cleanly on replay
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
     5. Filtering & Helpers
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
      work.filename,
      work.summary,
      work.priorityLabel,
      ...work.tags,
      ...work.highlights,
      ...work.photos.map((p) => p.caption)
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
     6. Render Sidebar & Filter Chips
     ======================================================================== */
  function renderNavAndChips() {
    el.sideNav.innerHTML = CATEGORIES.map((cat) => `
      <button class="side-item ${state.category === cat.id ? 'active' : ''}" type="button" data-cat="${cat.id}">
        <span class="side-icon" aria-hidden="true">${ICONS[cat.icon]}</span>
        <span class="side-label">${escapeHtml(cat.label)}</span>
        <span class="side-count">${countForCategory(cat.id)}</span>
      </button>
    `).join('');

    el.chipsTrack.innerHTML = CATEGORIES.map((cat) => `
      <button
        class="chip ${state.category === cat.id ? 'active' : ''}"
        type="button"
        role="tab"
        aria-selected="${state.category === cat.id ? 'true' : 'false'}"
        data-cat="${cat.id}"
      >
        <span>${escapeHtml(cat.label)}</span>
        <span class="chip-num">${countForCategory(cat.id)}</span>
      </button>
    `).join('');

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
    el.sideQuickList.innerHTML = WORKS.map((work) => {
      const cls = work.section === 'spotlight' ? 'is-priority' : (work.section === 'ghibli' ? 'is-ghibli' : '');
      const downloadAttr = work.isArchive ? ' download' : '';
      return `
        <a class="side-quick-link ${cls}" href="${work.href}"${downloadAttr} title="直接開啟 ${escapeHtml(work.filename)}">
          <span class="side-quick-dot" aria-hidden="true"></span>
          <span class="side-quick-text">${escapeHtml(work.title.split(' · ')[0])}</span>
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
     7. Card Builder (YouTube Structure × Instagram Swipeable Photo Carousel)
     ======================================================================== */
  function buildCard(work) {
    const curIdx = state.slideIndex[work.id] || 0;
    const total = work.photos.length;
    const isSpotlight = work.section === 'spotlight';
    const card = document.createElement('article');
    card.className = `work-card${isSpotlight ? ' is-spotlight' : ''}`;
    card.dataset.workId = work.id;

    const slidesHtml = work.photos.map((photo, idx) => `
      <div class="ig-slide">
        <a
          class="ig-slide-link"
          href="${work.href}"
          ${work.isArchive ? 'download' : ''}
          aria-label="開啟 ${escapeHtml(work.title)}（預覽圖 ${idx + 1}）"
        >
          <img src="${photo.src}" alt="${escapeHtml(work.title)} — ${escapeHtml(photo.caption)}" decoding="async">
        </a>
      </div>
    `).join('');

    const dotsHtml = total > 1
      ? `<div class="ig-dots" role="tablist" aria-label="切換預覽照片">
          ${work.photos.map((_, idx) => `
            <button
              class="ig-dot${idx === curIdx ? ' active' : ''}"
              type="button"
              data-dot="${idx}"
              aria-label="顯示第 ${idx + 1} 張照片"
            ></button>
          `).join('')}
        </div>`
      : '';

    const footerActionsHtml = work.isArchive && work.archiveFiles.length > 1
      ? `
        <div class="archive-links">
          ${work.archiveFiles.map((f) => `
            <a class="btn-zip" href="${f.href}" download title="${escapeHtml(f.desc)} (${escapeHtml(f.size)})">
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
            <span>下載專案 ZIP (${escapeHtml(work.size)})</span>
          </a>
          <button class="btn-preview" type="button" data-open-lightbox="${work.id}" title="全螢幕滑動看大圖">
            ${ICONS.images}
            <span>大圖 (${total})</span>
          </button>
        `
        : `
          <a class="btn-open" href="${work.href}">
            <span>開啟互動網頁</span>
            ${ICONS.arrowRight}
          </a>
          <button class="btn-preview" type="button" data-open-lightbox="${work.id}" title="全螢幕滑動看大圖">
            ${ICONS.images}
            <span>大圖 (${total})</span>
          </button>
        `;

    card.innerHTML = `
      <div class="ig-carousel" data-carousel="${work.id}">
        <div class="ig-track" style="transform: translate3d(-${curIdx * 100}%, 0, 0);">
          ${slidesHtml}
        </div>
        <div class="ig-gradient" aria-hidden="true"></div>

        <span class="ig-badge-left${work.isHot ? ' is-hot' : ''}">${escapeHtml(work.priorityLabel)}</span>

        <div class="ig-top-right">
          <span class="ig-counter" data-counter>${curIdx + 1} / ${total}</span>
          <button class="ig-expand-btn" type="button" data-open-lightbox="${work.id}" title="放大預覽全部照片" aria-label="全螢幕檢視 ${escapeHtml(work.title)} 照片">
            ${ICONS.expand}
          </button>
        </div>

        ${total > 1 ? `
          <button class="ig-nav prev" type="button" data-nav="prev" aria-label="上一張預覽圖" ${curIdx === 0 ? 'disabled' : ''}>${ICONS.prev}</button>
          <button class="ig-nav next" type="button" data-nav="next" aria-label="下一張預覽圖" ${curIdx === total - 1 ? 'disabled' : ''}>${ICONS.next}</button>
        ` : ''}

        <div class="ig-bottom-bar">
          <span class="ig-caption" data-caption>${escapeHtml(work.photos[curIdx].caption)}</span>
          ${dotsHtml}
        </div>
      </div>

      <div class="card-body">
        <div class="card-head">
          <div class="card-emblem tone-${work.badgeTone}" aria-hidden="true">${escapeHtml(work.emblem)}</div>
          <div class="card-titles">
            <a class="card-title-link" href="${work.href}" ${work.isArchive ? 'download' : ''}>${escapeHtml(work.title)}</a>
            <div class="card-meta-line">
              <span class="card-filename">${escapeHtml(work.filename)}</span>
              <span>·</span>
              <span>${escapeHtml(work.size)}</span>
              ${work.extraLink ? `<a class="card-extra-link" href="${work.extraLink.href}" title="另含 ${escapeHtml(work.extraLink.href)}">${escapeHtml(work.extraLink.label)} ↗</a>` : ''}
            </div>
          </div>
        </div>

        <p class="card-summary">${escapeHtml(work.summary)}</p>

        <div class="card-tags">
          ${work.tags.map((t) => `<span class="feature-tag">${escapeHtml(t)}</span>`).join('')}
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
     8. Instagram-Style Swipe / Drag / Arrow / Dot Carousel Interaction
     ======================================================================== */
  function attachCarousel(card, work) {
    const carousel = card.querySelector('.ig-carousel');
    const track = card.querySelector('.ig-track');
    const counterEl = card.querySelector('[data-counter]');
    const captionEl = card.querySelector('[data-caption]');
    const prevBtn = card.querySelector('[data-nav="prev"]');
    const nextBtn = card.querySelector('[data-nav="next"]');
    const dots = Array.from(card.querySelectorAll('[data-dot]'));
    const total = work.photos.length;

    function goTo(nextIndex) {
      const clamped = Math.max(0, Math.min(total - 1, nextIndex));
      state.slideIndex[work.id] = clamped;
      track.classList.remove('is-dragging');
      track.style.transform = `translate3d(-${clamped * 100}%, 0, 0)`;
      if (counterEl) counterEl.textContent = `${clamped + 1} / ${total}`;
      if (captionEl) captionEl.textContent = work.photos[clamped].caption;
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

    // Touch & mouse horizontal swipe support (Instagram feel)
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

    // Prevent link navigation if user was swiping photos horizontally
    carousel.addEventListener('click', (e) => {
      if (suppressNextClick) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  /* ========================================================================
     9. Render Entire Feed (Maintaining Strict Priority & Rear Ghibli Section)
     ======================================================================== */
  function renderFeed() {
    const filtered = WORKS.filter(matchesFilter);
    const spotlights = filtered.filter((w) => w.section === 'spotlight');
    const mains = filtered.filter((w) => w.section === 'main');
    const ghiblis = filtered.filter((w) => w.section === 'ghibli');

    el.resultMeta.textContent = `顯示 ${filtered.length} / ${WORKS.length} 項作品`;

    // Spotlight section
    el.spotlightGrid.innerHTML = '';
    if (spotlights.length > 0) {
      el.spotlightSection.hidden = false;
      spotlights.forEach((w) => el.spotlightGrid.appendChild(buildCard(w)));
    } else {
      el.spotlightSection.hidden = true;
    }

    // Main works section
    el.mainWorksGrid.innerHTML = '';
    el.mainWorksGrid.classList.toggle('wide-mode', state.wideMode);
    if (mains.length > 0) {
      el.mainWorksSection.hidden = false;
      el.mainWorksCount.textContent = `${mains.length} 件作品`;
      mains.forEach((w) => el.mainWorksGrid.appendChild(buildCard(w)));
    } else {
      el.mainWorksSection.hidden = true;
    }

    // Rear Ghibli section
    el.ghibliWorksGrid.innerHTML = '';
    el.ghibliWorksGrid.classList.toggle('wide-mode', state.wideMode);
    if (ghiblis.length > 0) {
      el.ghibliSection.hidden = false;
      el.ghibliWorksCount.textContent = `${ghiblis.length} 項收錄`;
      ghiblis.forEach((w) => el.ghibliWorksGrid.appendChild(buildCard(w)));
    } else {
      el.ghibliSection.hidden = true;
    }

    // Empty state
    el.emptyState.hidden = filtered.length > 0;
  }

  /* ========================================================================
     10. Full-Screen Instagram Photo Lightbox Modal
     ======================================================================== */
  function renderLightboxSlide() {
    const work = WORKS.find((w) => w.id === state.lightboxWorkId);
    if (!work) return;
    const total = work.photos.length;
    const idx = Math.max(0, Math.min(total - 1, state.lightboxIndex));
    state.lightboxIndex = idx;
    const photo = work.photos[idx];

    el.lbImg.src = photo.src;
    el.lbImg.alt = `${work.title} — ${photo.caption}`;
    el.lbCaptionIndex.textContent = `截圖預覽 ${idx + 1} / ${total}`;
    el.lbCaptionText.textContent = photo.caption;
    el.lbPrev.disabled = idx === 0;
    el.lbNext.disabled = idx === total - 1;

    el.lbThumbs.querySelectorAll('.lb-thumb').forEach((btn, i) => {
      btn.classList.toggle('active', i === idx);
    });
  }

  function openLightbox(workId, startIdx) {
    const work = WORKS.find((w) => w.id === workId);
    if (!work) return;
    state.lightboxWorkId = workId;
    state.lightboxIndex = startIdx || 0;

    el.lbTitle.textContent = work.title;
    el.lbFilename.textContent = work.filename;
    el.lbSize.textContent = work.size;
    el.lbDesc.textContent = work.summary;

    el.lbHighlights.innerHTML = work.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    el.lbTags.innerHTML = work.tags
      .map((t) => `<span class="feature-tag">${escapeHtml(t)}</span>`)
      .join('');

    el.lbThumbs.innerHTML = work.photos.map((p, i) => `
      <button class="lb-thumb${i === state.lightboxIndex ? ' active' : ''}" type="button" data-lb-thumb="${i}" aria-label="切換至第 ${i + 1} 張">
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
          <span>下載 ${escapeHtml(f.label)} (${escapeHtml(f.size)})</span>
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
          <span>立即開啟此互動網頁</span>
          ${ICONS.arrowRight}
        </a>
        ${work.extraLink ? `<a class="btn-preview" style="justify-content:center" href="${work.extraLink.href}">另可前往 ${escapeHtml(work.extraLink.label)} (${escapeHtml(work.extraLink.href)})</a>` : ''}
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
    document.body.classList.remove('no-scroll');
    setTimeout(() => {
      el.lightbox.hidden = true;
      state.lightboxWorkId = null;
    }, 220);
  }

  /* ========================================================================
     11. Sidebar, Theme, Search & Keyboard Wiring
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
    el.iconSun.hidden = nextTheme === 'light';
    el.iconMoon.hidden = nextTheme !== 'light';
    try { localStorage.setItem('aws-showcase-theme', nextTheme); } catch (_) {}
  }

  function syncSearchUi() {
    const hasVal = el.searchInput.value.length > 0;
    el.searchClear.hidden = !hasVal;
    el.searchKbd.hidden = hasVal;
  }

  function initEvents() {
    // Intro controls
    el.skipIntro.addEventListener('click', () => dismissIntro(true));
    el.replayIntro.addEventListener('click', () => startIntro());

    // Sidebar toggle
    el.sidebarToggle.addEventListener('click', toggleSidebar);
    el.sidebarBackdrop.addEventListener('click', closeMobileSidebar);

    // Brand Home reset
    el.brandHome.addEventListener('click', (e) => {
      e.preventDefault();
      state.query = '';
      el.searchInput.value = '';
      syncSearchUi();
      setCategory('all');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Search live filter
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

    // Theme switcher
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

      if (e.key === '/' && document.activeElement !== el.searchInput) {
        e.preventDefault();
        el.searchInput.focus();
      }
    });
  }

  /* ========================================================================
     12. Boot
     ======================================================================== */
  try {
    const saved = localStorage.getItem('aws-showcase-theme');
    if (saved === 'light' || saved === 'dark') applyTheme(saved);
  } catch (_) {}

  renderNavAndChips();
  renderQuickList();
  renderFeed();
  initEvents();
  startIntro();
})();
