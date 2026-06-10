# APS 與 Web 應用(Autodesk Platform Services)

## APS 是什麼

**Autodesk Platform Services**(前名 Forge)是 Autodesk 的雲端 API 平台:不用安裝 Revit,就能在**網頁與後端服務**中轉換、瀏覽、讀取模型資料,並串接 ACC 專案資料。

典型成品:給業主看的**網頁模型瀏覽器**、自動化的**專案儀表板**、雲端跑的**模型批次處理**。

## 主要服務

| 服務 | 功能 | 典型用途 |
|---|---|---|
| Authentication (OAuth) | 權杖管理 | 一切的前提 |
| **Data Management** | 存取 ACC/BIM 360 的 hub、專案、資料夾、版本 | 列出專案模型清單 |
| **Model Derivative** | 轉換模型格式、**抽取屬性與幾何** | RVT → 瀏覽格式(SVF/SVF2);抽全部元件屬性做報表 |
| **Viewer** | 網頁 3D/2D 瀏覽器(JavaScript SDK) | 嵌入自家網站的模型檢視、上色、量測、客製外掛 |
| Design Automation | **雲端無頭跑 Revit/AutoCAD 引擎** | 批次出圖、批次改模、自動產 IFC,不佔本機 |
| ACC API 群 | Issues、RFIs、Submittals… | 把議題資料拉進自家系統 |
| Webhooks | 事件通知 | 模型一更新就觸發自動流程 |

## 入門路徑

1. 在 aps.autodesk.com 註冊開發者帳號,建立 App 取得 Client ID/Secret(有免費試用額度;Model Derivative 等服務按用量計費,留意 token 消耗)。
2. 跑官方教學(tutorials.autodesk.io):**Simple Viewer** 範例(Node.js 或 .NET)——上傳模型 → 轉換 → 網頁瀏覽,一天內可完成。
3. 學 Viewer SDK 基本功:載入模型、選取事件、依屬性上色、客製工具列。
4. 進階:Design Automation 把你的 Revit 外掛搬上雲端批次執行。

## 何時用 APS、何時用開源

| 情境 | 建議 |
|---|---|
| 資料都在 ACC 上、要跟 Autodesk 生態深度整合 | APS |
| 模型以 IFC 交付、想要完全自主與零授權費 | [web-ifc / xeokit + IfcOpenShell](ifcopenshell.md) |
| 要雲端跑 Revit 本體的邏輯(出圖、改模) | 只有 APS Design Automation 做得到 |
| 跨工具(Rhino+Revit+Blender)資料流 | Speckle |

## 實務注意

1. **成本模型先算清楚**:轉換與 API 呼叫按量計費,儀表板每天全量重抓會很痛——善用 Webhooks 增量更新。
2. **權限與資安**:三足 OAuth(代表使用者)vs 二足(伺服器對伺服器)要分清楚;Secret 不可進前端或 Git。
3. Viewer 顯示格式 (SVF2) 是瀏覽用,**不是交付格式**;契約交付仍以 RVT/IFC 為準。

## 學習資源

- aps.autodesk.com(文件)+ tutorials.autodesk.io(手把手教學)
- APS 官方部落格與 GitHub 範例庫(autodesk-platform-services)
