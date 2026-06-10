# Dynamo:視覺化程式設計

## 定位

Dynamo 是內建於 Revit 的**視覺化程式工具**:用「節點 (Node) + 連線 (Wire)」組合邏輯,不寫程式碼也能批次操作模型。它是 BIM 自動化的最佳入門磚。

適合的事:批次改參數、依 Excel 建構件、幾何運算、模型檢核、資料匯出。
不適合的事:需要 UI 的工具、事件驅動(模型一改就觸發)、效能敏感的大量操作——那些是 [pyRevit / Revit API](revit-api-pyrevit.md) 的領域。

## 核心觀念

### 1. 節點與資料流

```
[選取所有牆] → [取得參數值] → [篩選] → [寫回參數]
```

資料從左流到右。每個節點的輸出型別要接得上下一個節點的輸入型別——**型別對不上是新手 90% 的卡關原因**(看節點左下角的預覽確認資料長相)。

### 2. 清單 (List) 與層級

Revit 批次操作 = 操作「清單」。必懂三件事:

| 概念 | 說明 |
|---|---|
| List 結構 | 清單會巢狀:`[[牆1,牆2],[牆3]]` 是「清單的清單」 |
| **Lacing**(編織) | 兩條清單長度不同怎麼配對:Shortest / Longest / Cross Product |
| **List@Level** | 指定節點作用在哪一層級(`@L1`、`@L2`),取代大量攤平/重組 |

卡住時先用 `List.Flatten`、`List.Count` 看清楚資料結構再說。

### 3. 與 Revit 的橋接

- `Select Model Elements` / `Categories + All Elements of Category`:取元件
- `Element.GetParameterValueByName` / `SetParameterValueByName`:讀寫參數
- Dynamo 幾何 ≠ Revit 元件:幾何要透過 `XXX.ByGeometry` 類節點「實體化」進 Revit

## 常用套件(Package Manager 下載)

| 套件 | 用途 |
|---|---|
| Clockwork | 大量實用小節點(文件、元件、參數) |
| Data-Shapes | **做使用者輸入介面**(讓不會 Dynamo 的同事也能用你的圖元) |
| archi-lab (Grimshaw) | 進階文件與視圖操作 |
| Rhythm | 補足原生節點的縫隙 |
| BimorphNodes | 高效能衝突/幾何分析 |

> 紀律:套件版本要跟著 BEP 管理——換機器跑不動的圖元,多半是套件版本不一致。

## Dynamo Player

把做好的圖元放進指定資料夾,同事從 Revit 的 **Dynamo Player** 一鍵執行(可填輸入參數),不用打開 Dynamo 本體——這是自動化「交付」的正確姿勢。

## Python 節點

原生節點不夠用時,在 Dynamo 內嵌 Python Script 節點直接呼叫 Revit API(支援 IronPython 與 CPython,版本依 Dynamo 版次)。這是通往 [Revit API](revit-api-pyrevit.md) 的天然橋梁。

## 練習題(由易到難)

1. 列出全部視圖名稱,匯出 Excel。
2. 批次重新命名視圖:把「Level 1」前綴改成「1F」。
3. 從 Excel 讀房間清單,批次建立 `Room` 並填部門參數。
4. 找出所有「未放在任何圖紙上」的視圖。
5. 用 Data-Shapes 做輸入介面包裝第 3 題,交給同事用 Dynamo Player 跑。

## 學習資源

- **Dynamo Primer**(官方教材,有中文版,從零到一最完整)
- Dynamo 官方論壇(dynamobim.org)——搜尋力 = 戰鬥力
- 社群部落格與 YouTube 教學眾多,搜「Dynamo + 你要做的事」幾乎都有前人足跡
