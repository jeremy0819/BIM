# IfcOpenShell 與開源 openBIM 生態

## 為什麼學

商業軟體把 IFC 當「匯出格式」;開源生態把 IFC 當**一等公民資料庫**。會用程式直接處理 IFC,你就能:批次驗檢、抽資料、做報表、改模型——**不需要任何商業授權**。

## IfcOpenShell(核心函式庫)

開源 (LGPL) 的 IFC 讀寫與幾何引擎,Python / C++ 介面。

```python
import ifcopenshell
import ifcopenshell.util.element as ue

model = ifcopenshell.open("project.ifc")

# 列出所有牆與其防火時效
for wall in model.by_type("IfcWall"):
    psets = ue.get_psets(wall)
    fire = psets.get("Pset_WallCommon", {}).get("FireRating", "(未填)")
    print(wall.GlobalId, wall.Name, fire)

# 統計各樓層的門數量
from collections import Counter
c = Counter(ue.get_container(d).Name for d in model.by_type("IfcDoor")
            if ue.get_container(d))
print(c)
```

幾行程式就能做到「全模型 100% 檢查」——這是人工抽查永遠做不到的。

## 家族工具(同一生態系)

| 工具 | 用途 |
|---|---|
| **Bonsai**(前 BlenderBIM) | Blender 上的原生 IFC 建模/編輯環境,免費的 openBIM 工作站 |
| **IfcTester** | 用 [IDS](../03-openbim/ids-bsdd.md) 規格自動驗證 IFC,出 HTML/BCF 報告 |
| IfcCSV | IFC 屬性 ↔ 試算表 雙向批次編輯 |
| IfcDiff | 比較兩版 IFC 的差異 |
| IfcPatch | 常用模型修補配方(改座標、拆分、清理) |
| IfcConvert | IFC → OBJ/glTF/SVG 等格式命令列轉換 |

## Web 端

| 專案 | 說明 |
|---|---|
| **web-ifc / That Open Company** | 瀏覽器裡解析與顯示 IFC(WASM),前身 IFC.js;做網頁模型應用的基石 |
| xeokit | 高效能 Web 模型瀏覽 SDK,大模型表現佳 |

## Speckle(跨工具資料平台)

開源的 AEC 資料協作平台:把 Revit/Rhino/Blender 等工具的物件**以物件層級(非檔案層級)** 推送到伺服器,版本控制、diff、跨工具接收,並有完整 API。可以理解為「AEC 界的 Git」。適合:跨工具工作流、自動化管線、自建儀表板。

## 社群

- **OSArch**(osarch.org):開源 AEC 軟體社群,論壇活躍
- IfcOpenShell 官方文件與 GitHub
- buildingSMART 的 GitHub(標準、範例、IDS)

## 實戰練習

1. 用 IfcOpenShell 印出模型的空間樹(Project → Site → Building → Storey)。
2. 匯出「所有門窗 + 樓層 + 尺寸」成 CSV,跟 Revit 明細表核對。
3. 寫一條 IDS 規格(門要有 FireRating),用 IfcTester 驗證並看報告。
4. 用 IfcDiff 比較改版前後的模型,列出被刪除的元件 GlobalId。

> 職涯註記:台灣會「商業軟體操作」的人多,會「程式化處理 IFC」的人極少——這是 BIM 工程師往資料工程/自動化方向升級的捷徑。
