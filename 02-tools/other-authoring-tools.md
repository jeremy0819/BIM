# 其他主流工具地圖

Revit 之外,各領域還有許多主力工具。**挑工具看領域與在地生態**,不是誰「最強」。

## 建模(Authoring)

| 工具 | 廠商 | 強項領域 | 備註 |
|---|---|---|---|
| ArchiCAD | Graphisoft | 建築設計 | 歷史最久的 BIM 工具之一;GDL 描述語言;建築師圈愛用 |
| Tekla Structures | Trimble | 鋼構/RC 深化 | 加工圖等級 (LOD 400) 的業界標準;鋼構廠必備 |
| Civil 3D | Autodesk | 土木/道路/管線 | 走廊 (Corridor)、曲面、宗地;與 Revit 互補 |
| OpenRoads / OpenBuildings | Bentley | 基礎設施 | 公路、軌道大型專案;台灣部分公共工程指定 |
| Rhino + Grasshopper | McNeel | 自由曲面/參數化設計 | 透過 **Rhino.Inside.Revit** 可直接驅動 Revit |
| SketchUp | Trimble | 概念設計 | 快速量體;非嚴格意義的 BIM 工具 |
| Blender + Bonsai | 開源社群 | openBIM 建模 | 免費;原生以 IFC 為核心(前名 BlenderBIM) |
| Vectorworks | Nemetschek | 建築/景觀/舞台 | 歐美中小事務所常見 |

## 檢核與審閱(Checking / Review)

| 工具 | 用途 |
|---|---|
| Navisworks | 聯集、衝突、4D(見 [專篇](navisworks.md)) |
| Solibri Office | **規則式模型品質檢核**(IFC):法規、無障礙、資訊完整性;規則引擎是其招牌 |
| BIMcollab Zoom | IFC 檢視 + 議題管理,與 BCF 整合佳 |
| Open IFC Viewer / BIMvision | 免費 IFC 檢視器 |
| Trimble Connect | 雲端檢視與協作(免費額度佛心) |

## 機電與專業深化

| 工具 | 用途 |
|---|---|
| Revit MEP | 機電建模主流 |
| CADmep / ESTmep / CAMduct | Autodesk 機電預製鏈 |
| MagiCAD | 北歐系機電外掛,選型資料庫豐富 |

## 分析與模擬

| 領域 | 常見工具 |
|---|---|
| 結構分析 | ETABS、SAP2000、midas、SCIA(與 BIM 模型雙向程度不一) |
| 能耗/物理 | Insight、IES VE、EnergyPlus/OpenStudio、Ladybug Tools(Grasshopper) |
| 人流/疏散 | MassMotion、Pathfinder |

## 怎麼選(決策樹)

```
你的角色?
├─ 建築設計 → Revit 或 ArchiCAD(看事務所/合作夥伴生態)
├─ 結構技師 → Revit(整合)+ 分析軟體;深化交給 Tekla
├─ 機電顧問/承商 → Revit MEP;預製走 CADmep 或 MagiCAD
├─ 土木/基礎設施 → Civil 3D 或 Bentley 系(看業主要求)
├─ 營造廠 BIM 工程師 → Revit + Navisworks 是基本盤
└─ 預算有限/開源愛好者 → Blender + Bonsai + IfcOpenShell
```

台灣現實:**Revit 生態系(人才、範本、外掛、教學)最完整**,求職以 Revit + Navisworks 為主流組合;ArchiCAD 在部分建築師事務所、Tekla 在鋼構深化各有穩固地盤。

## 互通的關鍵

跨工具協作必然遇到格式問題 → 這正是 [第 03 章 openBIM](../03-openbim/ifc.md) 存在的理由。原則:**同專業內用原生格式,跨專業/跨組織交換用 IFC + BCF。**
