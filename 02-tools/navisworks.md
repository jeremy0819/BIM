# Navisworks 與整合檢核

Autodesk Navisworks 的定位:**輕量化整合審閱平台**——把各專業的大模型聯集起來看、查、量、排程,但**不做建模**。

## 三種檔案格式(必懂)

| 格式 | 全名 | 角色 |
|---|---|---|
| `.nwc` | Cache | 從 Revit/CAD 匯出的**輕量快取**,單一來源檔對應一個 nwc |
| `.nwf` | File set | **工作檔**:只存「連結了哪些 nwc + 檢核設定 + 視點 + 註記」,不含幾何 |
| `.nwd` | Document | **發布檔**:幾何 + 設定全打包,給別人看的快照(可設密碼/期限) |

實務流程:各專業定期匯出 nwc → 協調者維護一個 nwf(來源更新自動帶入)→ 開會前發布 nwd 存證。

## 兩個版本

- **Navisworks Manage**:完整功能,含 Clash Detective。
- **Navisworks Simulate**:無衝突檢查,其餘相同。
- 免費的 **Freedom** 只能看 nwd。

## Clash Detective(衝突檢查)核心流程

1. **選集 (Selection Sets / Search Sets)**:用搜尋條件定義「結構」「風管」等集合。**Search Set 會隨模型更新自動套用**,優先用。
2. **建立測試**:A 集合 vs B 集合,類型:
   - **Hard**:實體交疊
   - **Clearance**:間距不足(如維修空間、保溫層)
   - **Duplicate**:重複元件
3. **容差 (Tolerance)**:過濾微小交疊(例:設 10 mm 忽略施工可吸收的誤差)。
4. **分組 (Group)**:同一根管打到同一面牆的 50 個點 = 1 個議題,不是 50 個。
5. **指派與狀態**:New → Active → Reviewed → Approved/Resolved。
6. **報告**:輸出 HTML/XML,或走 [BCF](../03-openbim/bcf.md) 進議題平台。

> 詳細的檢核矩陣與會議節奏,見 [衝突檢查實務](../06-practice/clash-detection.md)。

## TimeLiner(4D)

把選集連結到進度任務(可匯入 Microsoft Project、Primavera P6 或 CSV),設定任務類型(構築/拆除/暫設),播放模擬。詳見 [4D 施工模擬](../06-practice/4d-simulation.md)。

## Quantification(數量)

由模型萃取數量並依工項目錄整理。實務上多輔以 Revit 明細表與估價系統,見 [數量計算與 5D](../06-practice/qto-5d.md)。

## 其他常用功能

- **量測與註記**:Redline、視點 (Viewpoint) 保存
- **漫遊 (Walk/Gravity)**:第三人稱檢查淨高與動線
- **Appearance Profiler**:依屬性把元件上色(例:依系統別、依狀態)
- **Section**:剖切盒查看局部

## 與雲端的關係

Autodesk Construction Cloud 的 **Model Coordination** 模組提供雲端自動衝突偵測,逐步取代部分 Navisworks 桌面流程;但複雜規則、4D、大型聯集仍以 Navisworks 為主力。

## 新手練習清單

- [ ] 從 Revit 匯出 nwc(裝 Navisworks 後 Revit 會多出匯出選項)
- [ ] 聯集建築 + 結構兩個模型,存成 nwf
- [ ] 建立 Search Set:所有「機械設備」類別
- [ ] 跑一次 Hard clash(容差 10 mm),分組並輸出 HTML 報告
- [ ] 存 5 個問題視點,發布成 nwd
