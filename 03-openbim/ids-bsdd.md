# IDS 與 bSDD:讓資訊需求「機器可驗證」

## 問題背景

BEP 裡寫「所有防火牆需有防火時效屬性」——然後呢?人工抽查 5%?
**IDS 的目標:把這類需求寫成機器可讀的規格,軟體自動檢核 100% 的元件。**

## IDS(Information Delivery Specification)

buildingSMART 的開放標準,一個 IDS 檔(XML)由多條規格 (Specification) 組成,每條規格 =「**適用範圍 (Applicability)** + **要求 (Requirements)**」:

```
規格:外牆必須有防火時效
├─ 適用範圍:IfcWall 且 Pset_WallCommon.IsExternal = TRUE
└─ 要求:Pset_WallCommon.FireRating 必須存在且非空
```

可檢核的面向 (facets):

| Facet | 例子 |
|---|---|
| Entity(實體類別) | 必須是 `IfcDoor` |
| Property(屬性) | `FireRating` 存在、值在允許清單內 |
| Classification(分類) | 必須掛 Uniclass/OmniClass 某代碼 |
| Material(材料) | 材料名稱符合規定 |
| Attribute(內建屬性) | `Name` 符合命名格式(可用正規表示式) |
| PartOf(從屬關係) | 必須屬於某樓層/系統 |

### 工作流

```
業主資訊需求 (EIR/AIR)
   → 寫成 IDS 檔
   → 建模團隊匯出 IFC
   → 驗證工具自動比對 → 合格/不合格報告(到元件層級)
```

### 支援工具

- **IfcTester**(IfcOpenShell 家族,開源,可出 HTML/BCF 報告)
- Solibri、BIMcollab Zoom 等商業工具陸續支援
- buildingSMART 官方提供 IDS 文件與範例(GitHub:buildingSMART/IDS)

## bSDD(buildingSMART Data Dictionary)

線上**資料字典服務**:統一定義「分類、屬性、允許值」並給每個定義一個全域 URI。

解決的問題:你叫「防火時效」、我叫 `FireRating`、他叫 `FIRE_RES`——機器無法知道是同一件事。bSDD 讓大家引用**同一個定義的 URI**。

- 內容來源:buildingSMART 官方(IFC 綱要本身)+ 各國分類系統 + 廠商/組織發布的字典
- 用法:IDS 與建模工具外掛可直接引用 bSDD 的分類與屬性定義,確保拼字與資料型別一致

## 與 MVD 的關係

舊思路(MVD):為每種交換情境定義 IFC 綱要子集 → 太複雜、軟體實作慢。
新思路:**IFC(資料)+ IDS(需求)+ bSDD(語意)** 三件套,輕量且可自動驗證——這是 buildingSMART 現行的主推方向。

## 上手建議

1. 從 buildingSMART 官方範例改一條最簡單的規格(如:所有門要有 `FireRating`)。
2. 用 IfcTester 跑自己匯出的 IFC,看驗證報告。
3. 在下個專案的 BEP 附上 IDS 檔作為交付驗收標準——「驗收自動化」是 openBIM 目前最實際的紅利之一。
