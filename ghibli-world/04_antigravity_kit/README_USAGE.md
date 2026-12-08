# 吉卜力建築 2D／3D 完整資產包（神隱少女 × 霍爾的移動城堡）

## 資料夾結構
- `01_reference_sheets/`：全 9 棟建築共 18 張 2K 高解析原始圖紙（3D 完整／殘骸對照圖 ＋ 2D 無透視正交視圖與俯視圖）。
- `02_multiview_crops_for_ai3d/`：已自動裁切並去除文字標籤的單獨視角圖（`front.jpg`, `side.jpg`, `back.jpg`, `top_intact.jpg`, `top_ruined.jpg`, `3d_intact.jpg`, `3d_ruined.jpg`），可直接拖進 **Tripo3D / Meshy / Hyper3D Rodin（Multi-View to 3D）** 生成 95 分照片級貼圖模型。
- `03_glb_models/`：18 份已通過 glTF 2.0 驗證的二進位 `.glb` 3D 模型（9 棟完整版 `_intact.glb` ＋ 9 棟廢墟版 `_ruined.glb`），皆內嵌真實建築貼圖並依破壞拆件規則切好獨立子節點（例如 `leg_fl`、`chimney_brick`、`bridge_red`、`dome_copper`、`iron_crane`）。
- `04_antigravity_kit/`：專為 `Oneirium-SmallMagic-v3` 寫好的即插即用程式碼與省 Token 設定檔。

## 無縫升級高精度 3D 模型（不用改任何程式碼）
若之後想把任一棟建築換成 Tripo3D / Meshy / Rodin 產出的高面數模型：
1. 到 `02_multiview_crops_for_ai3d/<建築ID>/` 拿裁切好的正／側／俯視圖丟進 AI 3D 工具匯出 `.glb`。
2. 直接以相同檔名（如 `01_aburaya_bathhouse_intact.glb`）覆蓋 `Oneirium/public/props/ghibli/` 內檔案即可，完全不需要修改任何程式碼或呼叫 Antigravity。
