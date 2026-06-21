/* ============================================================
   Revit BIM 互動手冊 — 內容資料庫
   ------------------------------------------------------------
   ★ 想新增一篇教學?照下面的格式在 articles[] 加一筆即可,
     存檔後重新整理網頁就會自動出現在搜尋與分類中。

   每篇文章欄位說明:
   id       : 唯一代號(英文小寫 + 連字號),不可重複
   category : 分類 id(對應 categories 內的 id)
   title    : 標題(使用者會看到的)
   level    : "新手" 或 "進階"
   keywords : 搜尋關鍵字陣列 — 越完整越好!
              中文、英文、快捷鍵、同義詞、口語問法都放進來
   shortcut : (選填)快捷鍵,例如 "DT"
   path     : (選填)功能在 Revit 介面的位置(頁籤 → 面板 → 按鈕)
   summary  : 一句話說明
   steps    : 操作步驟陣列(一步一個字串)
   tips     : (選填)小技巧陣列
   warnings : (選填)注意事項 / 常見錯誤陣列
   table    : (選填){ headers:[...], rows:[[...],[...]] } 用來放表格
   related  : (選填)相關文章 id 陣列
   ============================================================ */

window.GUIDE_DATA = {
  meta: {
    title: "Revit BIM 互動操作手冊",
    subtitle: "打關鍵字,看一步一步的新手教學",
    version: "1.0",
    updated: "2026-06-21"
  },

  categories: [
    { id: "basics",     name: "入門基礎",      icon: "🧭", desc: "第一次用 Revit 必懂的操作" },
    { id: "view",       name: "視圖與顯示",    icon: "👁️", desc: "看不到東西、顯示設定問題" },
    { id: "cad",        name: "CAD 匯入",      icon: "📐", desc: "匯入 / 連結 CAD 與疑難排解" },
    { id: "mep",        name: "MEP 機電建模",  icon: "🔧", desc: "風管、水管、電氣管線建模" },
    { id: "coord",      name: "管線協調 CSD",  icon: "🧩", desc: "綜合管線排佈原則與口訣" },
    { id: "qc",         name: "檢查與品管",    icon: "✅", desc: "干涉檢查與碰撞定位" },
    { id: "efficiency", name: "效率技巧",      icon: "⚡", desc: "複製、群組等加速技巧" }
  ],

  articles: [
    /* ---------- 入門基礎 ---------- */
    {
      id: "revit-shortcuts",
      category: "basics",
      title: "常用快捷鍵總覽",
      level: "新手",
      keywords: ["快捷鍵","捷徑","shortcut","keyboard","hotkey","按鍵","DT","PI","CT","CN","GP","VV","VG","ZA","常用指令"],
      summary: "把最常用的 Revit 快捷鍵整理成一張表,操作時隨手查。",
      table: {
        headers: ["快捷鍵", "功能", "說明"],
        rows: [
          ["VV / VG", "可見性 / 圖形", "控制這個視圖要顯示哪些東西"],
          ["ZA", "縮放至全部 (Zoom All)", "找不到圖元時按它,畫面拉回全部範圍"],
          ["ZF / ZE", "縮放至適合 (Zoom to Fit)", "把目前視圖內容填滿畫面"],
          ["DT", "風管 (Duct)", "建立空調風管"],
          ["PI", "管路 (Pipe)", "建立給排水 / 消防水管"],
          ["CT", "電纜架 (Cable Tray)", "建立強電線架"],
          ["CN", "導線管 (Conduit)", "建立弱電導線管"],
          ["GP", "建立群組 (Group)", "把多個元件打包成群組"],
          ["Ctrl + C / V", "複製 / 貼上", "搭配「貼上 → 對齊到選取的樓層」很好用"],
          ["MV", "移動 (Move)", "移動選取的元件"],
          ["CO / CC", "複製 (Copy)", "原地複製元件"],
          ["AL", "對齊 (Align)", "把元件對齊到某條線或面"],
          ["TR", "修剪 / 延伸 (Trim)", "修剪或延伸線段、管線"],
          ["EH", "隱藏元件 (Hide)", "暫時隱藏選取的元件"],
          ["RH / RV", "重置臨時隱藏", "把臨時隱藏的東西叫回來"]
        ]
      },
      tips: [
        "在 Revit 直接輸入兩個英文字母即可觸發,不用先點選單。",
        "想自訂快捷鍵:檔案 (File) → 選項 (Options) → 使用者介面 → 快捷鍵 (Keyboard Shortcuts)。"
      ],
      related: ["zoom-all","visibility-graphics","create-duct"]
    },
    {
      id: "zoom-all",
      category: "basics",
      title: "找不到圖元 / 縮放至全部 (ZA)",
      level: "新手",
      shortcut: "ZA",
      keywords: ["找不到","看不到東西","縮放","zoom","ZA","ZF","ZE","Zoom All","Zoom to Fit","畫面跑掉","拉回畫面","定位"],
      summary: "畫面一片空白、找不到模型或 CAD 時,先用縮放至全部把畫面拉回來。",
      steps: [
        "點一下繪圖區域,確認游標在你要操作的視圖內。",
        "鍵盤直接輸入 ZA(Zoom All to Fit,縮放至全部)。",
        "畫面會自動拉到「能看到全部內容」的範圍。",
        "若只想填滿目前視圖,可改用 ZF 或 ZE(Zoom to Fit)。"
      ],
      tips: [
        "也可用滑鼠滾輪縮放、按住滾輪平移、Shift + 按住滾輪旋轉 3D 視圖。"
      ],
      warnings: [
        "若 ZA 後只看到「一個很小的點」,代表有東西離專案原點非常遠 — 多半是 CAD 座標問題,見「CAD 座標離原點太遠」。"
      ],
      related: ["cad-coordinate","cad-not-visible"]
    },

    /* ---------- 視圖與顯示 ---------- */
    {
      id: "visibility-graphics",
      category: "view",
      title: "可見性 / 圖形設定 (VV / VG)",
      level: "新手",
      shortcut: "VV / VG",
      path: "視圖 (View) → 圖形 (Graphics) → 可見性/圖形 (Visibility/Graphics)",
      keywords: ["可見性","圖形","VV","VG","Visibility","Graphics","看不到","隱藏","圖層","顯示","關掉某類別","品類"],
      summary: "控制「這個視圖」要顯示或隱藏哪些類別(牆、風管、CAD…),是看不到東西時的第一檢查站。",
      steps: [
        "在要調整的視圖中,鍵盤輸入 VV(或 VG)。",
        "出現「可見性/圖形取代」視窗,上方有多個頁籤。",
        "「模型品類」頁籤:控制牆、風管、管路等模型元件是否顯示。",
        "「匯入的品類」頁籤:控制匯入 / 連結的 CAD 是否顯示 — 確認 CAD 已勾選,且底下圖層都打開。",
        "把要顯示的項目打勾、不要的取消勾選,按「確定」。"
      ],
      tips: [
        "可見性設定只影響「目前這個視圖」,不會動到其他視圖或模型本身。",
        "想一次套用到很多視圖:做成「視圖樣板 (View Template)」再套用。"
      ],
      warnings: [
        "若整個類別在這裡被關掉,該類別所有元件都會消失,常被誤以為「模型不見了」。"
      ],
      related: ["cad-not-visible","view-range"]
    },
    {
      id: "view-range",
      category: "view",
      title: "視圖範圍 View Range(平面看不到東西)",
      level: "新手",
      path: "性質面板 (Properties) → 視圖範圍 (View Range)",
      keywords: ["視圖範圍","View Range","平面看不到","切割平面","cut plane","頂部","底部","view depth","高度範圍","樓層高度顯示"],
      summary: "平面圖是用一個「水平切片」在看模型;東西若在切片範圍之外就不會顯示。",
      steps: [
        "選到目前的平面視圖(點空白處,不要選到元件)。",
        "在左側「性質」面板找到「視圖範圍 (View Range)」,點「編輯」。",
        "主要範圍:頂部 (Top)、切割平面 (Cut Plane)、底部 (Bottom)。",
        "看不到位於高處 / 低處的元件時,加大「頂部偏移」與「底部偏移」。",
        "「視圖深度 (View Depth)」設大一點,可看到底部以下更深的範圍。",
        "按「確定」後檢查是否顯示。"
      ],
      tips: [
        "天花板上方的風管常因為在切割平面之上看不到 — 加大頂部偏移即可。"
      ],
      warnings: [
        "也要檢查「裁剪視圖 (Crop View)」與「裁剪區域可見 (Crop Region Visible)」是否把畫面裁掉了。"
      ],
      related: ["visibility-graphics","cad-not-visible"]
    },

    /* ---------- CAD 匯入 ---------- */
    {
      id: "cad-not-visible",
      category: "cad",
      title: "CAD 匯入後看不到怎麼辦?(完整排查)",
      level: "新手",
      keywords: ["CAD看不到","匯入CAD看不到","import cad","link cad","dwg","CAD不見","CAD消失","CAD匯入","底圖看不到","dwg看不到"],
      summary: "CAD 匯入 / 連結後看不到,依序檢查:可見性 → 視圖範圍 → 座標 → 單位 → 匯入選項。",
      steps: [
        "① 可見性:輸入 VV → 「匯入的品類」頁籤,確認 CAD 已勾選、圖層都開啟。",
        "② 被樓板遮住:把視圖性質的「基底樣式 (Underlay)」設為全景,或把 CAD 的「繪製層 (Draw Layer)」改成「前景」。",
        "③ 視圖範圍:加大 View Range 的頂部 / 底部偏移(見「視圖範圍 View Range」)。",
        "④ 縮放至全部:輸入 ZA。若只看到一個極小的點 → 是座標問題(見下一條)。",
        "⑤ 座標:CAD 離原點太遠會看不到,回 AutoCAD 把圖移到 0,0,0 附近再重匯。",
        "⑥ 單位:匯入時單位選錯(mm 當成 m)會縮小 1000 倍,重匯時指定正確單位。",
        "⑦ 匯入選項:若勾了「僅目前視圖 (Current View Only)」,就只有匯入當下那張平面看得到。"
      ],
      tips: [
        "排查不出來時,先確認三件事:用 Import 還是 Link?有沒有勾 Current View Only?是哪一種視圖(平面 / 剖面 / 3D)看不到?"
      ],
      related: ["visibility-graphics","view-range","cad-coordinate","cad-units","import-vs-link-cad","zoom-all"]
    },
    {
      id: "import-vs-link-cad",
      category: "cad",
      title: "Import CAD 與 Link CAD 的差異",
      level: "新手",
      path: "插入 (Insert) → 匯入 CAD (Import CAD) / 連結 CAD (Link CAD)",
      keywords: ["import cad","link cad","匯入","連結","差異","DWG","底圖","哪個比較好","連結CAD","匯入CAD"],
      summary: "Link 會跟著外部檔案更新、可隨時卸載,通常較推薦;Import 是把圖塞進專案、之後不會更新。",
      table: {
        headers: ["比較", "連結 (Link CAD)", "匯入 (Import CAD)"],
        rows: [
          ["更新", "外部 DWG 改了,Revit 重載即同步", "塞進來後不會跟著更新"],
          ["管理", "可在「管理連結」隨時卸載 / 重載", "要手動刪除圖元"],
          ["檔案大小", "較小(只存連結)", "較大(圖塞進專案)"],
          ["建議", "當底圖追圖,建議用 Link", "確定不再變動才用 Import"]
        ]
      },
      tips: [
        "匯入 / 連結時記得設定:單位、定位方式(自動 — 原點對原點較穩定)、要放到哪個樓層。"
      ],
      warnings: [
        "兩者都建議勾「僅目前視圖」要看情況 — 若希望各樓層 / 3D 都看得到,就不要勾。"
      ],
      related: ["cad-not-visible","cad-units","cad-coordinate"]
    },
    {
      id: "cad-coordinate",
      category: "cad",
      title: "CAD 座標離原點太遠(只看到一個小點)",
      level: "新手",
      keywords: ["座標","原點","coordinate","0,0,0","20英里","太遠","小點","CAD跑很遠","定位錯誤","origin"],
      summary: "Revit 容許範圍約 20 英里;CAD 座標離原點太遠時會看起來縮成一個點,甚至無法正確顯示。",
      steps: [
        "在 Revit 視圖輸入 ZA,若全部內容縮成一個極小的點,代表有東西離原點非常遠。",
        "回到 AutoCAD 開啟原始 DWG。",
        "用 MOVE 指令,把整張圖移到接近 0,0,0 的位置。",
        "存檔後回 Revit 重新匯入 / 重載連結。",
        "匯入時定位方式建議用「自動 — 原點對原點」,避免又跑掉。"
      ],
      warnings: [
        "超過約 20 英里(約 32 公里)限制時,Revit 會出現精度警告甚至拒絕匯入。"
      ],
      related: ["cad-not-visible","import-vs-link-cad","zoom-all"]
    },
    {
      id: "cad-units",
      category: "cad",
      title: "CAD 匯入後縮小 1000 倍(單位錯誤)",
      level: "新手",
      keywords: ["單位","unit","縮小1000倍","mm","公尺","比例錯","scale","變很小","變很大","尺寸不對"],
      summary: "最常見是 mm 被當成 m,結果整張圖縮小 1000 倍(或放大)。重匯時指定正確單位即可。",
      steps: [
        "刪除 / 卸載剛剛匯入錯誤的 CAD。",
        "重新「插入 → 匯入 / 連結 CAD」。",
        "在對話框的「匯入單位 (Import units)」明確指定原始 DWG 的單位(常見為 mm)。",
        "匯入後量一段已知尺寸的線段,確認比例正確。"
      ],
      tips: [
        "不確定 DWG 是什麼單位?回 AutoCAD 量一條已知長度的線就知道了。"
      ],
      related: ["cad-not-visible","import-vs-link-cad"]
    },

    /* ---------- MEP 機電建模 ---------- */
    {
      id: "mep-prep",
      category: "mep",
      title: "MEP 建模前準備(視圖與系統類型)",
      level: "新手",
      keywords: ["建模前準備","MEP視圖","系統類型","mechanical plan","plumbing plan","electrical plan","規劃","開始建模","前置作業"],
      summary: "開始畫管線前,先建立各專業的對應視圖,並設定好系統類型,後續才好分類與檢查。",
      steps: [
        "建立各專業的工作視圖,例如:Mechanical Plan(機械)、Plumbing Plan(給排水)、Electrical Plan(電氣)。",
        "在專案瀏覽器 → 族群 → 管路系統 / 風管系統,複製並重新命名「系統類型」。",
        "管路系統範例:生活給水、污水排水、消防系統。",
        "電氣範例:線槽 (Cable Tray)、導線管 (Conduit)。",
        "為不同系統設定顏色 / 篩選器,畫圖時一眼就能分辨。"
      ],
      tips: [
        "系統分類清楚,之後做干涉檢查、配色、數量統計都會輕鬆很多。"
      ],
      related: ["five-systems","create-duct","create-pipe"]
    },
    {
      id: "five-systems",
      category: "mep",
      title: "五大管線分類 (P / M / F / E / T)",
      level: "新手",
      keywords: ["五大管線","分類","P","M","F","E","T","給排水","空調","消防","強電","弱電","縮寫","系統代號"],
      summary: "機電五大系統的代號與對應,是 MEP 建模與協調的共同語言。",
      table: {
        headers: ["系統", "縮寫", "建立工具", "快捷鍵"],
        rows: [
          ["空調通風", "M", "風管 Duct", "DT"],
          ["給排水", "P", "管路 Pipe", "PI"],
          ["消防", "F", "管路 Pipe(消防系統)", "PI"],
          ["強電", "E", "電纜架 Cable Tray", "CT"],
          ["弱電", "T", "導線管 Conduit", "CN"]
        ]
      },
      tips: [
        "配置順序口訣:先風管 → 後排水 → 再消防 → 最後線槽(見「管線整合口訣」)。"
      ],
      related: ["mep-order","mep-mnemonic","create-duct","create-pipe"]
    },
    {
      id: "create-duct",
      category: "mep",
      title: "如何建立風管 (Duct)",
      level: "新手",
      shortcut: "DT",
      path: "系統 (Systems) → HVAC → 風管 (Duct)",
      keywords: ["風管","duct","DT","空調","通風","HVAC","M","送風","排風","冷氣管","怎麼畫風管","開風管","建立風管","風管畫法"],
      summary: "建立空調通風用的風管。風管最大、最難閃避,通常要「最優先」配置。",
      steps: [
        "切換到機械視圖(例如 Mechanical Plan)。",
        "點「系統 (Systems)」頁籤 → HVAC 面板 → 「風管 (Duct)」,或直接鍵盤輸入 DT。",
        "在上方「性質 / 選項列」選擇風管「類型」與「系統類型」(送風 / 回風 / 排風)。",
        "設定寬 × 高(矩形)或直徑(圓形),以及「偏移 (Offset)」=安裝高度。",
        "在平面上點起點 → 拖到終點連續點按繪製;轉彎、變徑的接頭會自動產生。",
        "按 Esc 結束;到剖面或 3D 視圖確認高度正確。"
      ],
      tips: [
        "風管「最大、最難調整」,所以在綜合管線裡通常最先配置,其他管讓它。",
        "改安裝高度就改「偏移」值;善用對齊 (AL) 讓多支風管底部齊平。"
      ],
      warnings: [
        "畫之前先確認系統類型選對,否則之後篩選 / 配色 / 檢查會亂。"
      ],
      related: ["create-pipe","mep-order","interference-check","five-systems"]
    },
    {
      id: "create-pipe",
      category: "mep",
      title: "如何建立管路 (Pipe,給排水)",
      level: "新手",
      shortcut: "PI",
      path: "系統 (Systems) → 衛生與管路 (Plumbing & Piping) → 管路 (Pipe)",
      keywords: ["管路","pipe","PI","給水","排水","給排水","P","水管","怎麼畫水管","建立管路","壓力管","重力管"],
      summary: "建立給水 / 排水管。給水是壓力管(可較高),排水是重力管(要設坡度)。",
      steps: [
        "切換到給排水視圖(例如 Plumbing Plan)。",
        "點「系統 (Systems)」頁籤 → 管路 (Pipe),或鍵盤輸入 PI。",
        "選擇管路「類型」與「系統類型」(生活給水 / 污水排水…)。",
        "設定管徑與偏移(安裝高度)。",
        "排水管要在上方選項列設定「坡度 (Slope)」(見「排水管坡度設定」)。",
        "點起點 → 終點繪製,Esc 結束。"
      ],
      tips: [
        "給水屬壓力管,通常配置較高;排水屬重力管,靠坡度自然流。"
      ],
      related: ["pipe-slope","create-fire-pipe","mep-order","five-systems"]
    },
    {
      id: "pipe-slope",
      category: "mep",
      title: "排水管坡度設定",
      level: "新手",
      keywords: ["坡度","slope","排水坡度","重力管","1%","2%","1/100","1/50","洩水","找坡","管線坡度"],
      summary: "排水靠重力,必須設坡度。畫管時在上方「坡度」面板選坡度值即可。",
      steps: [
        "啟動管路工具 (PI) 或選取已畫好的排水管。",
        "在上方「修改 | 放置 管路」內容相關頁籤,找到「坡度 (Slope)」面板。",
        "選擇「向上坡度 / 向下坡度」並指定坡度值(例 1%、2%、1/100)。",
        "依水流方向繪製,Revit 會自動套用坡度。",
        "到剖面 / 3D 檢查坡度方向與接頭是否正確。"
      ],
      tips: [
        "常見坡度:污排水約 1%~2%;管徑越大坡度可越緩,依規範與現場為準。"
      ],
      warnings: [
        "複製到其他樓層後,務必回剖面確認坡度有沒有跑掉、接頭有沒有斷開。"
      ],
      related: ["create-pipe","mep-copy-issues"]
    },
    {
      id: "create-fire-pipe",
      category: "mep",
      title: "如何建立消防管 (Fire Protection)",
      level: "新手",
      shortcut: "PI",
      path: "系統 (Systems) → 管路 (Pipe) → 系統類型:消防 (Fire Protection)",
      keywords: ["消防","fire protection","消防管","F","灑水","撒水頭","sprinkler","消防系統","建立消防管"],
      summary: "消防管一樣用「管路 (Pipe)」工具,系統類型選消防;要配合灑水頭與天花板高度。",
      steps: [
        "切換到消防 / 機電視圖。",
        "啟動管路工具(輸入 PI)。",
        "系統類型選擇「消防 (Fire Protection)」。",
        "設定管徑與安裝高度(偏移)。",
        "沿主幹 → 支管繪製,於需要處放置灑水頭。",
        "確認灑水頭高度貼合天花板,主幹避讓風管。"
      ],
      tips: [
        "消防幹管管徑大,在協調順序中僅次於風管。"
      ],
      related: ["create-pipe","mep-order","csd-principles"]
    },
    {
      id: "create-cable-tray",
      category: "mep",
      title: "如何建立電纜架 / 線槽 (Cable Tray)",
      level: "新手",
      shortcut: "CT",
      path: "系統 (Systems) → 電氣 (Electrical) → 電纜架 (Cable Tray)",
      keywords: ["電纜架","線槽","cable tray","CT","強電","E","電線架","橋架","建立電纜架"],
      summary: "強電 (E) 走電纜架。用 Cable Tray 工具繪製,快捷鍵 CT。",
      steps: [
        "切換到電氣視圖。",
        "點「系統 (Systems)」頁籤 → 電氣面板 → 電纜架 (Cable Tray),或輸入 CT。",
        "選擇電纜架類型,設定寬 × 高與安裝高度(偏移)。",
        "點起點 → 終點繪製,轉角自動產生接頭。",
        "Esc 結束,到 3D 確認路徑與高度。"
      ],
      tips: [
        "強電(電纜架)與弱電(導線管)要保持距離,見「強弱電間距」。"
      ],
      related: ["create-conduit","strong-weak-distance","five-systems"]
    },
    {
      id: "create-conduit",
      category: "mep",
      title: "如何建立導線管 (Conduit)",
      level: "新手",
      shortcut: "CN",
      path: "系統 (Systems) → 電氣 (Electrical) → 導線管 (Conduit)",
      keywords: ["導線管","conduit","CN","弱電","T","電管","管線","建立導線管","弱電管"],
      summary: "弱電 (T) 走導線管。用 Conduit 工具繪製,快捷鍵 CN。",
      steps: [
        "切換到電氣 / 弱電視圖。",
        "點「系統 (Systems)」頁籤 → 電氣面板 → 導線管 (Conduit),或輸入 CN。",
        "選擇導線管類型與管徑,設定安裝高度(偏移)。",
        "點起點 → 終點繪製,Esc 結束。"
      ],
      tips: [
        "弱電易受干擾,與強電電纜架建議距離 ≥ 30 cm。"
      ],
      related: ["create-cable-tray","strong-weak-distance"]
    },

    /* ---------- 管線協調 CSD ---------- */
    {
      id: "mep-order",
      category: "coord",
      title: "五大管線配置順序原則",
      level: "新手",
      keywords: ["配置順序","排管順序","先後","誰先畫","風管優先","配置原則","排佈順序","管線順序"],
      summary: "依「大且難調整者優先」的順序配置,可大幅減少後續衝突。",
      steps: [
        "1. 空調風管 (M) — 體積最大、最難閃,最優先。",
        "2. 給排水 (P) — 尤其排水是重力管,坡度限制大,要早定。",
        "3. 消防 (F) — 幹管管徑大,配合灑水頭。",
        "4. 強電 (E) — 電纜架。",
        "5. 弱電 (T) — 導線管,最後配,彈性最高。"
      ],
      tips: [
        "口訣:先風管 → 後排水 → 再消防 → 最後線槽。"
      ],
      related: ["csd-principles","mep-mnemonic","create-duct","five-systems"]
    },
    {
      id: "csd-principles",
      category: "coord",
      title: "CSD 綜合管線排佈四原則",
      level: "進階",
      keywords: ["CSD","綜合管線","排佈","避讓原則","大管優先","有壓讓無壓","電在上水在下","協調原則","讓管"],
      summary: "綜合管線(CSD)避讓的四個核心原則,判斷誰該讓誰。",
      steps: [
        "原則一|大管優先,小管讓大管:風管 → 消防幹管 → 給水管,依序避讓。",
        "原則二|有壓管讓無壓管:給水、消防(有壓,可繞)避開排水(無壓重力管,不能亂繞)。",
        "原則三|常溫管讓高低溫管:避免冷凝水與熱脹冷縮的影響。",
        "原則四|電在上、水在下:防止漏水導致電氣短路。"
      ],
      tips: [
        "小管、有壓管、彈性大的管讓步成本最低,優先調整它們。"
      ],
      related: ["mep-order","strong-weak-distance","mep-mnemonic","interference-check"]
    },
    {
      id: "strong-weak-distance",
      category: "coord",
      title: "強弱電間距(避免電磁干擾)",
      level: "新手",
      keywords: ["強弱電","間距","距離","電磁干擾","30cm","強電","弱電","cable tray","conduit","干擾"],
      summary: "強電(電纜架)與弱電(導線管)平行時建議保持 ≥ 30 cm,避免電磁干擾。",
      steps: [
        "在平面 / 剖面檢查電纜架(強電)與導線管(弱電)的淨間距。",
        "平行段建議保持 ≥ 30 cm。",
        "必須交越時盡量垂直交越,縮短並行距離。"
      ],
      warnings: [
        "間距不足會造成弱電訊號受干擾(網路、消防、門禁等)。"
      ],
      related: ["create-cable-tray","create-conduit","csd-principles"]
    },
    {
      id: "mep-mnemonic",
      category: "coord",
      title: "BIM 管線整合口訣",
      level: "新手",
      keywords: ["口訣","整合口訣","記憶","順口溜","先風管","大管優先","電在上水在下","管線口訣"],
      summary: "把配置順序與避讓原則濃縮成兩句口訣,好記好用。",
      table: {
        headers: ["口訣", "意思"],
        rows: [
          ["先風管、後排水、再消防、最後線槽", "配置的先後順序"],
          ["大管優先", "小管讓大管"],
          ["有壓讓無壓", "給水 / 消防 讓 排水"],
          ["電在上、水在下", "避免漏水造成電氣短路"]
        ]
      },
      tips: [
        "遵循口訣排佈,可大幅降低後續衝突修改與施工問題。"
      ],
      related: ["mep-order","csd-principles"]
    },

    /* ---------- 檢查與品管 ---------- */
    {
      id: "interference-check",
      category: "qc",
      title: "管線衝突 / 干涉檢查 (Interference Check)",
      level: "新手",
      path: "協作 (Collaborate) → 座標 (Coordinate) → 干涉檢查 (Interference Check) → 執行干涉檢查",
      keywords: ["干涉檢查","衝突檢查","interference check","碰撞","clash","打架","檢查碰撞","碰撞報告","管線打架","品管"],
      summary: "用 Revit 內建干涉檢查,找出管線之間或管線與結構的碰撞,並一鍵定位。",
      steps: [
        "點「協作 (Collaborate)」頁籤 → 干涉檢查 → 「執行干涉檢查 (Run Interference Check)」。",
        "左欄選一組對象(例如:管路、風管 — 目前專案)。",
        "右欄選另一組對象(例如:結構柱、樑、樓板;若結構是連結檔,選 Revit Link)。",
        "按「確定」開始運算,完成後出現「干涉報告 (Interference Report)」。",
        "報告會列出所有碰撞位置;點選某一筆 → 按「顯示 (Show)」即可自動跳到該衝突處。",
        "逐一修正後,可重新執行檢查確認碰撞歸零。"
      ],
      tips: [
        "報告可「匯出」成 HTML 保存,作為協調會議與存證用。",
        "大型專案 / 跨公司協調,常改用 Navisworks 做更完整的衝突管理。"
      ],
      warnings: [
        "Revit 干涉檢查只比對你「選到的兩組對象」,記得分批把重要組合都跑過。"
      ],
      related: ["csd-principles","mep-order","create-duct"]
    },

    /* ---------- 效率技巧 ---------- */
    {
      id: "copy-standard-floor",
      category: "efficiency",
      title: "快速複製標準層管線(貼上 → 對齊到選取的樓層)",
      level: "新手",
      keywords: ["複製樓層","標準層","複製管線","paste aligned","對齊到選取的樓層","Ctrl C","Ctrl V","跨樓層複製","複製到其他樓層"],
      summary: "標準層(住宅 / 辦公 / 飯店)管線畫一層,用「對齊到選取的樓層」一次貼到多層。",
      steps: [
        "在來源樓層選取要複製的物件(可框選後用篩選器只留管線)。",
        "按 Ctrl + C 複製。",
        "在「修改」頁籤 → 貼上 (Paste) 下拉 → 選「與選取的樓層對齊 (Aligned to Selected Levels)」。",
        "在彈出的樓層清單選擇目標樓層(可按 Ctrl 多選、Shift 連續選)。",
        "按「確定」,管線就會貼到各樓層的相同平面位置。"
      ],
      tips: [
        "標準層很多時,搭配「群組 (Group)」效果更好,見「建立群組」。"
      ],
      warnings: [
        "立管(垂直管)不要跟水平管一起複製,容易重疊或斷開 — 見「MEP 複製常見問題」。"
      ],
      related: ["mep-copy-issues","create-group","pipe-slope"]
    },
    {
      id: "mep-copy-issues",
      category: "efficiency",
      title: "MEP 複製常見問題(立管 / 宿主 / 坡度)",
      level: "進階",
      keywords: ["複製問題","立管","host missing","宿主遺失","坡度跑掉","複製錯誤","重疊","斷開","複製注意"],
      summary: "跨樓層複製管線最容易出三種錯:立管重疊、設備宿主遺失、排水坡度跑掉。",
      steps: [
        "問題一|立管不要一起複製:水平管+立管一起複製會重疊或斷開。建議只複製水平管,最後再接立管。",
        "問題二|設備宿主 (Host):插座、燈具等需要牆 / 天花板當宿主,目標樓層若還沒建牆 / 天花板,會出現 Host Missing 而遺失。先建好宿主再複製。",
        "問題三|排水坡度:複製後到剖面 / 3D 檢查坡度是否維持、接頭是否斷開。"
      ],
      tips: [
        "複製前先想好:哪些是「每層都一樣」(適合複製 / 群組),哪些是「跨層連續」(立管,單獨處理)。"
      ],
      related: ["copy-standard-floor","pipe-slope","create-group"]
    },
    {
      id: "create-group",
      category: "efficiency",
      title: "建立群組 Group(標準層最佳做法)",
      level: "新手",
      shortcut: "GP",
      path: "修改 (Modify) → 建立 (Create) → 建立群組 (Create Group)",
      keywords: ["群組","group","GP","標準層","集合住宅","辦公大樓","飯店","打包","同步更新","建立群組"],
      summary: "把標準層管線做成群組,改一次、所有樓層同步更新,不用重複複製修改。",
      steps: [
        "選取要打包的元件(例如標準層的給水管線)。",
        "鍵盤輸入 GP,或「修改」頁籤 → 建立群組 (Create Group)。",
        "為群組命名(例:標準層給水、標準層消防、標準層電氣)。",
        "把同一個群組放到 / 複製到各標準層的相同位置。",
        "日後修改:編輯群組一次,所有放置該群組的樓層都會同步更新。"
      ],
      tips: [
        "適合集合住宅、辦公大樓、飯店等「每層幾乎一樣」的案子。"
      ],
      warnings: [
        "群組內若含需要宿主的設備,放置樓層也要有對應的牆 / 天花板。",
        "立管等跨樓層連續元件不適合放進單層群組。"
      ],
      related: ["copy-standard-floor","mep-copy-issues"]
    }
  ]
};
