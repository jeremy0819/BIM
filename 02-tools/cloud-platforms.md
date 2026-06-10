# 雲端協作平台(CDE 平台)

雲端平台是 [CDE(共同資料環境)](../04-standards-workflow/cde.md) 概念的落地工具:文件管理、模型瀏覽、議題追蹤、權限與流程。

## 主流平台

| 平台 | 廠商 | 特點 |
|---|---|---|
| **Autodesk Construction Cloud (ACC)** | Autodesk | Revit 雲端工作共享原生整合;模組:Docs(文件)、Design Collaboration(設計協同)、Model Coordination(自動衝突)、Build(施工)、Takeoff(數量) |
| BIM 360 | Autodesk | ACC 前身,舊專案仍在用;觀念相通 |
| **Trimble Connect** | Trimble | 免費額度大;IFC 支援佳;與 Tekla 生態整合 |
| **BIMcollab** | KUBUS | 以 **BCF 議題管理**為核心,搭配各建模工具外掛 |
| Procore | Procore | 施工管理(進度、品質、安全)見長,北美強勢 |
| Dalux | Dalux | 北歐系,現場 App 與圖模對照體驗好 |
| **Speckle** | 開源 | 開發者導向的資料平台:物件級版本控制、跨工具串流、API 豐富 |

## 共同核心功能

1. **文件管理**:版本、修訂、狀態(對應 CDE 狀態流)、權限矩陣。
2. **模型瀏覽**:免裝軟體網頁看模型、量測、剖切、屬性查詢。
3. **議題 (Issues)**:建立、指派、到期、關閉;與 BCF 互通程度是選型重點。
4. **審核流程 (Approval workflow)**:Shared → Published 的把關機制。
5. **API**:串接報表、儀表板與自動化(見 [APS 與 Web 應用](../05-automation/aps-web.md))。

## 選型檢核清單

- [ ] 與主力建模工具的整合深度(Revit 雲端協同 → ACC 幾乎是唯一解)
- [ ] IFC/BCF 開放標準支援程度
- [ ] 權限模型是否能對應公司的保密需求(分包商只能看到自己範圍?)
- [ ] 報表與 API:能不能把資料拿出來?(避免被平台綁死)
- [ ] 計價方式:按人?按專案?按儲存量?
- [ ] 資料主權與在地法規:伺服器在哪個區域?專案結束資料怎麼帶走?

## 實務注意

- **平台 ≠ CDE**:CDE 是「流程 + 平台」。買了 ACC 但人人把檔案丟 LINE/Email,就沒有 CDE。
- **命名與資料夾結構先行**:開專案第一週就定好(用 [命名規則範本](../templates/naming-convention.md)),後補幾乎不可能。
- **專案結束的歸檔**:合約要寫清楚資料匯出格式與保存責任,訂閱到期資料就拿不到是真實風險。
