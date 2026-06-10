# BIM 學習資產庫

> 一套給工程背景自學者的 **BIM(Building Information Modeling,建築資訊模型)** 結構化知識庫。
> 從觀念、工具、開放標準、流程管理,一路到程式自動化與實務應用。

## 這個倉庫是什麼

- 📚 **知識筆記**:六大章節,循序漸進,每篇都是獨立可讀的主題筆記。
- 🗺️ **學習路線**:[ROADMAP.md](ROADMAP.md) 提供 12 週自學計畫與檢核清單。
- 📖 **名詞速查**:[GLOSSARY.md](GLOSSARY.md) 收錄常見縮寫與術語。
- 📋 **實務範本**:`templates/` 內含 BEP 大綱、命名規則、衝突報告等可直接套用的範本。
- ✍️ **個人筆記區**:`notes/` 用來累積自己的學習紀錄。

## 學習地圖

```mermaid
flowchart LR
    A[01 基礎概念] --> B[02 軟體工具]
    A --> C[03 開放標準 openBIM]
    B --> D[04 標準與流程]
    C --> D
    B --> E[05 自動化與程式開發]
    D --> F[06 實務應用]
    E --> F
```

## 章節目錄

### 01|基礎概念(必讀)
| 主題 | 內容 |
|---|---|
| [什麼是 BIM](01-foundations/what-is-bim.md) | 定義、BIM ≠ 3D 模型、生命週期視角、常見迷思 |
| [BIM 維度:3D 到 7D](01-foundations/bim-dimensions.md) | 4D 時間、5D 成本,以及 6D/7D 的定義爭議 |
| [LOD 發展程度](01-foundations/lod.md) | LOD 100–500、LOD vs LOI vs LOIN |
| [應用情境與效益](01-foundations/use-cases.md) | 各階段 BIM 用途、效益與導入成本 |

### 02|軟體工具
| 主題 | 內容 |
|---|---|
| [Revit 入門](02-tools/revit.md) | 元件/族群/參數核心觀念、工作共享、檔案格式 |
| [Navisworks 與整合檢核](02-tools/navisworks.md) | NWC/NWF/NWD、Clash Detective、TimeLiner |
| [其他主流工具](02-tools/other-authoring-tools.md) | ArchiCAD、Tekla、Civil 3D、Rhino/Grasshopper、Solibri |
| [雲端協作平台](02-tools/cloud-platforms.md) | Autodesk Construction Cloud、Trimble Connect、BIMcollab |

### 03|開放標準 openBIM
| 主題 | 內容 |
|---|---|
| [IFC](03-openbim/ifc.md) | 綱要結構、版本選擇、匯出品質實務 |
| [BCF](03-openbim/bcf.md) | 議題交換格式與協同工作流 |
| [COBie](03-openbim/cobie.md) | 設施管理交付資料 |
| [IDS 與 bSDD](03-openbim/ids-bsdd.md) | 機器可讀的資訊需求與資料字典 |

### 04|標準與流程
| 主題 | 內容 |
|---|---|
| [ISO 19650](04-standards-workflow/iso-19650.md) | 資訊管理框架:角色、資訊需求、交付流程 |
| [CDE 共同資料環境](04-standards-workflow/cde.md) | WIP/Shared/Published/Archive 狀態流 |
| [BEP 執行計畫](04-standards-workflow/bep.md) | 撰寫架構與重點,搭配範本 |
| [台灣 BIM 推動現況](04-standards-workflow/taiwan-bim.md) | 公共工程要求、學研與產業生態 |

### 05|自動化與程式開發
| 主題 | 內容 |
|---|---|
| [Dynamo](05-automation/dynamo.md) | 視覺化程式設計、清單邏輯、常用套件 |
| [Revit API 與 pyRevit](05-automation/revit-api-pyrevit.md) | C#/Python 開發路線、Transaction 概念 |
| [IfcOpenShell 與開源生態](05-automation/ifcopenshell.md) | 用 Python 處理 IFC、Bonsai、Speckle |
| [APS 與 Web 應用](05-automation/aps-web.md) | Autodesk Platform Services、網頁端模型瀏覽 |

### 06|實務應用
| 主題 | 內容 |
|---|---|
| [衝突檢查](06-practice/clash-detection.md) | 檢核矩陣、容差、議題管理與會議節奏 |
| [數量計算與 5D](06-practice/qto-5d.md) | 模型數量 vs 估價數量、分類編碼 |
| [4D 施工模擬](06-practice/4d-simulation.md) | 模型與進度的連結、拆模原則 |
| [設施管理與數位孿生](06-practice/fm-digital-twin.md) | 竣工交付、CMMS 整合、數位孿生概念 |

### 附錄
- [學習資源](resources/learning-resources.md) — 官方文件、課程、YouTube、書籍、社群
- [證照地圖](resources/certifications.md) — Autodesk、buildingSMART 與國內認證
- [範本:BEP 大綱](templates/bep-outline.md)
- [範本:命名規則](templates/naming-convention.md)
- [範本:衝突檢查報告](templates/clash-report.md)

## 如何使用

1. **零基礎**:照 [ROADMAP.md](ROADMAP.md) 的 12 週計畫走,從第 01 章開始。
2. **已會建模**:直接跳第 03、04 章補齊標準與流程,再進第 05 章學自動化。
3. **查名詞**:善用 [GLOSSARY.md](GLOSSARY.md)。
4. **做專案**:把 `templates/` 的範本複製出去改。

## 維護原則

- 內容以「觀念與方法」為主,軟體操作細節以官方教學為準(版本年年變)。
- 涉及法規與政策(尤其台灣公共工程)請以主管機關最新公告為準。
- 個人心得寫進 `notes/`,知識性內容才進章節。
