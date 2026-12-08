# Antigravity 省 Token 手術刀整合指令

## 第一步（零 Token 前置部署）
先手動將檔案複製到你的 `Oneirium/` 專案對應路徑，**完全不要讓 Antigravity 幫你搬檔或讀圖**：
1. `04_antigravity_kit/.antigravityignore` → `Oneirium/.antigravityignore`
2. `03_glb_models/*.glb` + `04_antigravity_kit/ghibli-asset-manifest.json` → `Oneirium/public/props/ghibli/`
3. `04_antigravity_kit/ghibli-buildings.js` → `Oneirium/valley/src/meadow/ghibli-buildings.js`

---

## 第二步（直接貼給 Antigravity 的極短指令）

```text
只讀取 @valley/src/main.js 與 @valley/src/blast.js（不要掃描其他資料夾或任何 .glb / 圖片）。

請完成以下 4 處最小改動，讓地圖支援「原版地圖 / 吉卜力建築地圖」切換與破壞倒塌：
1. 在 @valley/src/main.js 頂部 import { createGhibliBuildings } from './meadow/ghibli-buildings.js';
2. 在 createVfxPhysics 之後（約 L150）建立：
   const ghibli = await createGhibliBuildings({ scene, world, fx });
   並將 ghibli 掛上 window.lab（約 L376），同時於主迴圈 vfxPhys.update 附近（約 L343）呼叫 ghibli.update(dt * pace)，於 reset()（約 L216）呼叫 ghibli.reset()。
3. 在地圖／選單 UI 新增一個切換按鈕「吉卜力風格地圖 / 原版地圖」，點擊時呼叫 ghibli.setMapMode('ghibli' | 'default')，切到 'ghibli' 時隱藏原版 ruin 建築、切回 'default' 時恢復。
4. 在 @valley/src/blast.js 的爆炸觸發點（約 L181 vfxPhys?.applyBlast 旁）以及其他破壞法術（cleave / twister / hole）同步呼叫 ghibli?.applyBlast(...) / applyCleave(...) / applyTornado(...)。

嚴格禁止修改角色、雙手手勢、既有法術特效與原版地形高度演算法。
```
