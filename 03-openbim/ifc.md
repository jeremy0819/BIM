# IFC(Industry Foundation Classes)

## IFC 是什麼

IFC 是 **buildingSMART International** 制定的開放資料綱要 (schema),即國際標準 **ISO 16739**,用來在不同軟體間交換建築與基礎設施的模型資料。

> 重要心態:IFC 首先是一套**資料綱要**(定義「世界上有哪些東西、有哪些屬性、彼此什麼關係」),`.ifc` 檔案只是它的序列化結果之一。

## 版本怎麼選

| 版本 | 狀態 | 適用 |
|---|---|---|
| IFC2x3 TC1 | 老而彌堅 | **軟體支援最廣**,一般建築專案交換的安全牌 |
| IFC4(ADD2 TC1) | 現行 | 幾何與屬性表達更佳,支援度已成熟 |
| **IFC4.3** | ISO 16739-1:2024 | 擴及**基礎設施**:道路、鐵路、橋梁、港口;新專案的方向 |

原則:**跟著接收方軟體的支援程度走**,並在 BEP 中明文約定版本與 MVD。

## 核心結構:空間階層

每個 IFC 模型都有一棵空間樹:

```
IfcProject(專案:單位、座標系)
 └─ IfcSite(基地)
     └─ IfcBuilding(建築物)
         └─ IfcBuildingStorey(樓層)★ 構件歸屬樓層的依據
             └─ IfcSpace(空間/房間)
```

構件(`IfcWall`、`IfcColumn`、`IfcDoor`、`IfcDuctSegment`…)透過「包含關係」掛在樓層之下。**樓層歸屬錯誤是最常見的匯出問題**——下游算數量、做 FM 全會出錯。

## 屬性:Pset 與 Qto

| 種類 | 前綴 | 例子 |
|---|---|---|
| 標準屬性集 | `Pset_` | `Pset_WallCommon.FireRating`(防火時效)、`.IsExternal`(是否外牆) |
| 標準數量集 | `Qto_` | `Qto_WallBaseQuantities.NetVolume`(淨體積) |
| 自訂屬性集 | 自訂名 | 公司或專案自定義(在 BEP 約定) |

**GlobalId**:每個元件的全域唯一碼(22 字元)。跨版次追蹤、BCF 議題定位全靠它——**重新匯出時不應改變**(建模軟體通常會保留,但「刪掉重建」的元件 ID 就變了)。

## MVD(Model View Definition)

IFC 綱要很大,實際交換只取子集,這個子集定義就是 MVD:

| MVD | 用途 |
|---|---|
| Coordination View 2.0 | IFC2x3 時代的協調用主流 |
| **Reference View** | IFC4:供參照/協調(下游不改模型)→ 最常用 |
| Design Transfer View | IFC4:供下游接手編輯(支援度有限,期望別太高) |

> 新方向:IFC4.3 之後 buildingSMART 逐步以「IDS + 較單純的視圖」取代複雜的 MVD 機制,見 [IDS 與 bSDD](ids-bsdd.md)。

## 檔案格式

| 副檔名 | 說明 |
|---|---|
| `.ifc` | STEP 純文字(SPF),最通用;可用文字編輯器打開看 |
| `.ifcZIP` | 上者壓縮,體積約省 60–80% |
| `.ifcXML` | XML 序列化,少用 |

## Revit 匯出 IFC 的實務要點

1. 用**官方 IFC 匯出外掛**的最新版(Autodesk 在 GitHub 開源,更新比 Revit 本體勤)。
2. 選對 MVD(協調交換 → IFC4 Reference View 或 IFC2x3 CV2.0)。
3. **對應表**:Revit 類別 ↔ IFC 類別的 mapping 要檢查(尤其通用模型),必要時用「IFC 匯出類型」參數逐族群指定。
4. 勾選匯出共用參數/指定 Pset 的設定,確保自訂屬性有跟著出去。
5. 匯出後**一定要驗證**:用免費檢視器抽查樓層樹、屬性、座標。

## 驗證與檢視工具

| 工具 | 說明 |
|---|---|
| Open IFC Viewer、BIMvision | 免費檢視器 |
| Solibri Anywhere | 免費檢視 + 基本資訊查詢 |
| buildingSMART Validation Service | 官方線上綱要驗證 |
| IfcOpenShell / IfcTester | 程式化檢核(見 [開源生態](../05-automation/ifcopenshell.md)) |

## 心法

- IFC 交換失敗,九成是「**匯出設定**」與「**建模習慣**」問題,不是 IFC 本身爛。
- 交換前先做小範圍試交換 (pilot exchange),雙方確認 OK 再全面開跑——寫進 BEP。
