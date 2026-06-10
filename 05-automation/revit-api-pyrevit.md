# Revit API 與 pyRevit

## 學習路線總覽

```
Dynamo(視覺化)→ pyRevit(Python 腳本)→ C# Add-in(完整開發)
        低門檻 ──────────────────────────────→ 高自由度
```

三者底層呼叫的是**同一套 Revit API**,觀念完全相通。

## Revit API 核心觀念(不分語言都要懂)

| 概念 | 說明 |
|---|---|
| `Document` | 開啟的專案/族群文件 |
| `Element` / `ElementId` | 一切皆元件;ID 是查找句柄 |
| **`FilteredElementCollector`** | 取元件的標準方式:`.OfCategory()`、`.OfClass()` 過濾 |
| `Parameter` | 讀寫參數;注意內建參數 (BuiltInParameter) 與共用參數的差異 |
| **`Transaction`** | **任何修改模型的動作都必須包在交易中**:Start → 改 → Commit |
| 單位 | API 內部用英制呎!讀寫要經 `UnitUtils` 換算 |

```python
# pyRevit 腳本範例:把所有牆的「備註」填上類型名稱
from pyrevit import revit, DB

walls = DB.FilteredElementCollector(revit.doc)\
          .OfCategory(DB.BuiltInCategory.OST_Walls)\
          .WhereElementIsNotElementType().ToElements()

with revit.Transaction('Fill wall comments'):
    for w in walls:
        wtype = revit.doc.GetElement(w.GetTypeId())
        w.LookupParameter('備註').Set(wtype.get_Parameter(
            DB.BuiltInParameter.SYMBOL_NAME_PARAM).AsString())
```

## pyRevit

開源框架,讓你**用 Python 腳本直接擴充 Revit 工具列**,免編譯、改完即用。

- **安裝即戰力**:本身附帶大量實用工具(批次出圖、選取、檢核)。
- **自建擴充**:一個資料夾結構 = 一個工具列;一支 `script.py` = 一顆按鈕。
- 適合:公司內部自動化、快速原型、個人效率工具。
- 內建 `pyrevit` 函式庫把常用 API 包得更好寫(如上例的 `revit.Transaction`)。

## C# Add-in(正規軍路線)

- 環境:Visual Studio + Revit SDK(含 API 文件與範例)。
- 形式:實作 `IExternalCommand`(按鈕命令)或 `IExternalApplication`(開機載入、事件監聽),以 `.addin` 檔註冊。
- 適合:要上架、要 UI(WPF)、要效能、要事件驅動(DocumentChanged、Updater)的正式工具。
- 偵錯神器:**RevitLookup**(開源)——即時窺看任何元件的 API 屬性,學 API 必裝。

## 三者怎麼選

| 情境 | 用什麼 |
|---|---|
| 一次性批次處理、探索想法 | Dynamo |
| 公司內部日常工具、團隊共用 | pyRevit |
| 正式產品、複雜 UI、效能關鍵、事件驅動 | C# Add-in |

## 注意事項

1. **API 隨版本變動**:每年版次有 API 增刪,寫工具要標明支援版本;升版要回歸測試。
2. **先查再寫**:你想做的事 95% 有人寫過——The Building Coder(Jeremy Tammik 的部落格)是 Revit API 的維基百科。
3. 大量修改前先在**模型副本**測試;Transaction 沒 Commit 就不會生效,善用這點做 dry-run。

## 學習資源

- Revit API 官方文件 + SDK 範例
- The Building Coder(部落格)、Autodesk 開發者論壇
- pyRevit 官方文件與 GitHub(pyrevitlabs)
- RevitLookup(GitHub:jeremytammik/RevitLookup)
