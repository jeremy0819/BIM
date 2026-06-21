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
    { id: "arch",       name: "建築建模",      icon: "🏛️", desc: "牆、樓板、屋頂、門窗、樓梯、帷幕牆" },
    { id: "structure",  name: "結構建模",      icon: "🏗️", desc: "結構柱、樑、樓板、基礎、鋼構" },
    { id: "massing",    name: "量體與場地",    icon: "⛰️", desc: "概念量體、由量體生成建築、地形" },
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
    {
      id: "modeling-workflow",
      category: "basics",
      title: "從零開始：把一棟建築蓋起來的順序",
      level: "新手",
      keywords: ["建模順序","怎麼開始","從零開始","流程","起手式","新專案","蓋房子","建構建築","建模流程","步驟","first model","workflow","怎麼建模","建築怎麼做","樓蓋起來"],
      summary: "第一次建模不知從何下手?照這個順序做:標高 → 軸網 → 柱 → 樑/基礎 → 牆 → 樓板 → 門窗 → 屋頂 → 樓梯/天花板 → 機電。",
      steps: [
        "① 標高 (Level):先在立面/剖面定義每一層的樓高(見「標高 Level」)。",
        "② 軸網 (Grid):在平面拉出柱列定位線,結構與牆都對著它走(見「軸網 Grid」)。",
        "③ 結構柱 (Column):放在軸線交點上,設定底部/頂部標高(見「結構柱」)。",
        "④ 結構樑 / 基礎:柱與柱之間架樑,地面層配置基礎(見「結構樑」「基礎」)。",
        "⑤ 牆 (Wall):沿軸網與隔間畫外牆與內牆(見「牆 Wall」)。",
        "⑥ 樓板 (Floor):每層畫樓板,草圖封閉後完成(見「樓板 Floor」)。",
        "⑦ 門窗 (Door / Window):放在牆上,會自動開洞(見「放置門」「放置窗」)。",
        "⑧ 屋頂 (Roof):最頂層用跡線建立屋頂(見「屋頂 Roof」)。",
        "⑨ 樓梯 / 天花板 / 房間:補上垂直動線與室內元素(見「樓梯」「天花板」「房間」)。",
        "⑩ 機電 (MEP):建築/結構底定後再進機電管線(見「MEP 建模前準備」)。"
      ],
      tips: [
        "口訣:先定位(標高、軸網),再骨架(柱、樑、基礎),後皮殼(牆、板、屋頂),最後填充(門窗、樓梯、機電)。",
        "標高與軸網是所有元件的「定位基準」,務必最先建立、確認無誤後再往下做。"
      ],
      warnings: [
        "順序顛倒(例如先畫牆才補軸網)會讓後面對位很痛苦,且不易維護。"
      ],
      related: ["levels","grids","structural-column","create-wall","create-floor","mep-prep"]
    },
    {
      id: "levels",
      category: "basics",
      title: "標高 / 樓層 Level(設定樓高)",
      level: "新手",
      shortcut: "LL",
      path: "建築 (Architecture) / 結構 (Structure) → 基準面 (Datum) → 標高 (Level)",
      keywords: ["標高","樓層","Level","LL","樓高","層高","FL","1F","2F","建立樓層","樓地板高度","樓層高度","datum","新增樓層","加一層"],
      summary: "標高代表每一層樓的高度基準,是所有建築/結構元件的垂直定位依據,要在「立面」或「剖面」視圖裡建立。",
      steps: [
        "打開任一「立面 (Elevation)」或「剖面 (Section)」視圖(平面看不到標高)。",
        "點「建築 / 結構」頁籤 → 基準面 → 標高 (Level),或鍵盤輸入 LL。",
        "在既有標高上方/下方點兩點畫出新標高線,可直接輸入與下層的高差。",
        "雙擊標高名稱與數值改名(例:2F、RF)與調整高程。",
        "藍色的標高頭代表「有對應的樓層平面視圖」;黑色代表沒有。"
      ],
      tips: [
        "用「複製 / 陣列」產生的標高不會自動建立平面視圖 — 到「視圖 (View) → 平面視圖 (Plan Views) → 樓層平面 (Floor Plan)」把它補上。",
        "命名與專案瀏覽器一致(1F、2F…)後續排序、出圖都比較整齊。"
      ],
      warnings: [
        "刪除標高會連帶刪掉「依附在該標高上」的視圖與元件,刪除前務必確認。"
      ],
      related: ["grids","modeling-workflow","view-range","structural-column"]
    },
    {
      id: "grids",
      category: "basics",
      title: "軸網 / 軸線 Grid(柱列定位)",
      level: "新手",
      shortcut: "GR",
      path: "建築 (Architecture) / 結構 (Structure) → 基準面 (Datum) → 軸網 (Grid)",
      keywords: ["軸網","軸線","格線","Grid","GR","定位線","柱列","1 2 3","A B C","建立軸網","對齊軸線","datum","柱中心線"],
      summary: "軸網是平面上的定位骨架,柱、樑、牆都對著軸線配置,協調與標註時也靠它溝通位置。",
      steps: [
        "切換到要建立的「樓層平面」視圖。",
        "點「建築 / 結構」頁籤 → 基準面 → 軸網 (Grid),或鍵盤輸入 GR。",
        "點起點 → 終點畫出第一條軸線,Revit 會自動編號(1、2、3 或 A、B、C)。",
        "繼續畫其餘軸線;用「複製 (CO)」搭配輸入間距可快速排出等距柱列。",
        "雙擊軸線頭可改編號(數字向上、英文字母向左是常見慣例)。"
      ],
      tips: [
        "拖曳軸線端點的圈圈可調整「3D 影響範圍」,讓各層平面/立面都能看到同一條軸線。",
        "先把軸網建好鎖定,之後柱、樑、牆對齊軸線就會又快又準。"
      ],
      warnings: [
        "軸線在某些視圖看不到時,多半是端點 2D 範圍被拉到視圖外,或被「可見性/圖形」關掉。"
      ],
      related: ["levels","modeling-workflow","structural-column","structural-beam"]
    },

    /* ---------- 建築建模 ---------- */
    {
      id: "create-wall",
      category: "arch",
      title: "如何建立牆 Wall",
      level: "新手",
      shortcut: "WA",
      path: "建築 (Architecture) → 建立 (Build) → 牆 (Wall)",
      keywords: ["牆","wall","WA","隔間","外牆","內牆","建立牆","畫牆","牆壁","隔間牆","基本牆","疊牆","牆體","怎麼畫牆"],
      summary: "牆是建築最基本的構件。選好牆類型與高度後沿著軸網/隔間線畫出即可,門窗會以它為宿主。",
      steps: [
        "切換到要畫牆的樓層平面。",
        "點「建築」頁籤 → 牆 (Wall) → 建築牆,或鍵盤輸入 WA。",
        "在性質面板選「牆類型」(例:外牆、隔間),不合用可「編輯類型 → 複製」改厚度與材料。",
        "設定「底部限制」(放在哪一層)與「頂部限制」(連到上層標高,或設未連接高度)。",
        "選「定位線 (Location Line)」(牆中心線 / 面層面…),沿軸網點起點 → 終點繪製。",
        "畫完按 Esc;需要時按空白鍵可翻轉牆的內外方向。"
      ],
      tips: [
        "「編輯結構 (Edit Structure)」可調整牆的各層材料與厚度(疊合牆)。",
        "外牆建議連到上層標高,牆高才會隨樓高自動變動。"
      ],
      warnings: [
        "門窗、插座等需要「牆」當宿主;沒有牆就放不上去,見「放置門」「放置窗」。"
      ],
      related: ["place-door","place-window","create-floor","curtain-wall","grids"]
    },
    {
      id: "create-floor",
      category: "arch",
      title: "如何建立樓板 Floor",
      level: "新手",
      path: "建築 (Architecture) → 建立 (Build) → 樓板 (Floor)",
      keywords: ["樓板","floor","板","地板","建立樓板","畫樓板","樓地板","建築樓板","怎麼畫樓板","slab","樓面"],
      summary: "樓板用「草圖邊界」建立:畫一圈封閉的輪廓線,完成後就生成該層的板。",
      steps: [
        "切換到要放樓板的樓層平面。",
        "點「建築」頁籤 → 樓板 (Floor) → 建築樓板。",
        "進入草圖模式,用「邊界線 (Boundary Line)」沿外牆內緣/軸網畫出一圈「封閉」輪廓(可用「拾取牆」快速貼牆)。",
        "在性質面板確認樓板類型、所在標高與「自標高的高度偏移」。",
        "按綠色勾勾「完成編輯模式」生成樓板。",
        "到 3D / 剖面確認厚度與高度。"
      ],
      tips: [
        "用「拾取線 / 拾取牆」可快速描邊,比一條條畫快很多。",
        "做洩水坡(如陽台、衛浴)可用「修改子元素」或加「分割線」調整局部高程。"
      ],
      warnings: [
        "草圖輪廓必須完全封閉、不能交叉或有缺口,否則無法完成。"
      ],
      related: ["create-wall","structural-floor","create-roof","modeling-workflow"]
    },
    {
      id: "create-roof",
      category: "arch",
      title: "如何建立屋頂 Roof",
      level: "新手",
      path: "建築 (Architecture) → 建立 (Build) → 屋頂 (Roof) → 跡線屋頂 (Roof by Footprint)",
      keywords: ["屋頂","roof","RF","斜屋頂","平屋頂","建立屋頂","跡線屋頂","坡頂","屋面","怎麼做屋頂","roof by footprint"],
      summary: "最常用「跡線屋頂」:在最頂層畫一圈封閉邊界,設定哪幾邊有坡度,即生成屋頂。",
      steps: [
        "切換到屋頂所在的樓層平面(通常是最高層或女兒牆層)。",
        "點「建築」頁籤 → 屋頂 → 「跡線建立屋頂 (Roof by Footprint)」。",
        "沿外牆畫出封閉的屋頂邊界。",
        "選取邊界線,在選項列勾/取消「定義坡度 (Defines Slope)」,並設定坡度角度。",
        "設定屋頂類型、底部標高與自標高偏移。",
        "按勾勾完成;3D 檢視造型,需要可用「接合/不接合屋頂」與牆「附著至屋頂」收邊。"
      ],
      tips: [
        "要做平屋頂:把所有邊界線都取消「定義坡度」即可。",
        "牆要貼齊斜屋頂:選牆 → 「附著頂部/底部 (Attach Top/Base)」再點屋頂。"
      ],
      warnings: [
        "邊界沒封閉或多條坡度線打架會做不出屋頂或造型錯亂。"
      ],
      related: ["create-wall","create-floor","conceptual-mass"]
    },
    {
      id: "place-door",
      category: "arch",
      title: "放置門 Door",
      level: "新手",
      shortcut: "DR",
      path: "建築 (Architecture) → 建立 (Build) → 門 (Door)",
      keywords: ["門","door","DR","放置門","開門","門洞","裝門","怎麼放門","門扇","載入門","place door"],
      summary: "門是「以牆為宿主」的元件,點在牆上會自動開洞並放入門。",
      steps: [
        "切換到平面視圖,點「建築」頁籤 → 門 (Door),或輸入 DR。",
        "在性質面板選門的類型/尺寸;沒有想要的就「載入族群 (Load Family)」匯入。",
        "把游標移到「牆」上,Revit 會預覽開口位置,點一下放置。",
        "放置時按空白鍵可切換開門方向(左右/內外)。",
        "輸入暫時尺寸或加「對齊標註」鎖定門到軸線/牆邊的距離。"
      ],
      tips: [
        "要編號可用「標記 (Tag)」;批次放置時先決定好類型再連續點。"
      ],
      warnings: [
        "門必須放在牆上 — 沒有牆當宿主就無法放置(這也是複製到沒牆的樓層會遺失的原因)。"
      ],
      related: ["place-window","create-wall","place-component","mep-copy-issues"]
    },
    {
      id: "place-window",
      category: "arch",
      title: "放置窗 Window",
      level: "新手",
      shortcut: "WN",
      path: "建築 (Architecture) → 建立 (Build) → 窗 (Window)",
      keywords: ["窗","window","WN","放置窗","開窗","窗戶","窗洞","裝窗","怎麼放窗","載入窗","place window","窗台高"],
      summary: "窗和門一樣以牆為宿主,點在牆上自動開洞;窗台高度用「台度高度 (Sill Height)」控制。",
      steps: [
        "平面視圖點「建築」頁籤 → 窗 (Window),或輸入 WN。",
        "選窗類型/尺寸,沒有就「載入族群」匯入。",
        "移到牆上預覽,點一下放置。",
        "在性質面板設定「台度高度 (Sill Height)」決定窗台離樓板的高度。",
        "用暫時尺寸/對齊標註鎖定水平位置。"
      ],
      tips: [
        "立面或剖面視圖比較容易精準調整窗台與窗高。"
      ],
      warnings: [
        "窗一樣需要牆當宿主;牆刪掉,窗會跟著消失。"
      ],
      related: ["place-door","create-wall","place-component"]
    },
    {
      id: "create-ceiling",
      category: "arch",
      title: "如何建立天花板 Ceiling",
      level: "新手",
      path: "建築 (Architecture) → 建立 (Build) → 天花板 (Ceiling)",
      keywords: ["天花板","ceiling","建立天花板","輕鋼架","天花","平頂","自動天花板","ceiling plan","天花高度","怎麼做天花板"],
      summary: "天花板可在「天花板平面」自動偵測房間範圍生成,或自行畫草圖;高度用離樓層的偏移設定。",
      steps: [
        "在專案瀏覽器打開該層的「天花板平面 (Ceiling Plan)」。",
        "點「建築」頁籤 → 天花板 (Ceiling)。",
        "用「自動天花板」時,把游標移到由牆圍成的房間內,點一下即自動生成。",
        "或改用「繪製天花板」自己畫封閉邊界。",
        "在性質面板設定天花板類型與「自標高的高度偏移」(天花板高度)。"
      ],
      tips: [
        "輕鋼架天花的格柵方向/原點可進入草圖用「旋轉/對齊」調整。",
        "灑水頭、燈具常以天花板為宿主,天花板要先建立好。"
      ],
      warnings: [
        "自動天花板找不到房間,通常是牆沒有完全圍合 — 補牆或改用手動繪製。"
      ],
      related: ["create-wall","create-room","place-component","create-fire-pipe"]
    },
    {
      id: "create-stairs",
      category: "arch",
      title: "如何建立樓梯 Stair",
      level: "新手",
      path: "建築 (Architecture) → 樓梯坡道 (Circulation) → 樓梯 (Stair)",
      keywords: ["樓梯","stair","樓梯間","建立樓梯","畫樓梯","梯段","級高","級深","怎麼做樓梯","stair by component","樓梯做法"],
      summary: "用「依元件建立樓梯」設定起訖標高與寬度,直接拉出梯段,欄杆會一併自動產生。",
      steps: [
        "切換到下層的樓層平面。",
        "點「建築」頁籤 → 樓梯 (Stair)(依元件)。",
        "在性質面板設定「底部標高」與「頂部標高」,Revit 會依樓高算出需要的階數。",
        "選「梯段 (Run)」工具,設定梯寬,在平面上點起點 → 拖到出現「剩餘 0」即一個梯段完成。",
        "需要轉折就再拉一段或加「平台 (Landing)」。",
        "按勾勾完成;欄杆會自動沿樓梯生成(見「欄杆」)。"
      ],
      tips: [
        "級高/級深、梯寬等規則在「編輯類型」裡調整,符合法規後再大量套用。",
        "到剖面檢查「樓梯淨高(頭頂淨空)」是否足夠。"
      ],
      warnings: [
        "起訖標高設錯,階數會算錯,梯段會接不到上層樓板。"
      ],
      related: ["railing","create-floor","levels"]
    },
    {
      id: "railing",
      category: "arch",
      title: "如何建立欄杆 Railing",
      level: "新手",
      path: "建築 (Architecture) → 樓梯坡道 (Circulation) → 欄杆 (Railing)",
      keywords: ["欄杆","railing","扶手","護欄","建立欄杆","樓梯欄杆","陽台欄杆","怎麼做欄杆","handrail","guardrail"],
      summary: "欄杆可在建立樓梯時自動產生,也能單獨「放在主體上」(樓梯/樓板)或自行繪製路徑。",
      steps: [
        "點「建築」頁籤 → 欄杆 (Railing)。",
        "「放置在主體上 (Place on Host)」:直接點樓梯或樓板邊,欄杆即依附生成。",
        "或選「繪製路徑 (Sketch Path)」自己畫欄杆走向,完成後設定主體。",
        "在性質面板/編輯類型選欄杆類型、扶手高度與立柱間距。"
      ],
      tips: [
        "樓梯自帶的欄杆可直接選取後換類型,不必刪掉重做。"
      ],
      warnings: [
        "繪製路徑必須連續;路徑與主體沒對好,欄杆會浮空或高度怪異。"
      ],
      related: ["create-stairs","create-floor"]
    },
    {
      id: "curtain-wall",
      category: "arch",
      title: "帷幕牆 Curtain Wall(玻璃帷幕)",
      level: "進階",
      path: "建築 (Architecture) → 牆 (Wall) → 類型:帷幕牆 (Curtain Wall)",
      keywords: ["帷幕牆","curtain wall","玻璃帷幕","幕牆","帷幕系統","豎框","mullion","curtain grid","分割","建立帷幕牆","玻璃牆"],
      summary: "帷幕牆是一種特殊牆類型,由帷幕嵌板組成,再用「帷幕網格」分割、用「豎框」加上框料。",
      steps: [
        "點「建築」頁籤 → 牆 (Wall),牆類型選「帷幕牆 (Curtain Wall)」,像畫牆一樣畫出範圍。",
        "用「帷幕網格 (Curtain Grid)」在帷幕牆上加水平/垂直分割線,切出嵌板。",
        "用「豎框 (Mullion)」點網格線,加上鋁框料。",
        "選單一嵌板可換成玻璃、實心板,或「嵌入一道門/窗」。"
      ],
      tips: [
        "規則的分割可在「編輯類型」設定固定間距,系統自動均分。",
        "也能用「面帷幕系統 (Curtain System by Face)」貼在量體曲面上(見「由量體生成建築」)。"
      ],
      warnings: [
        "嵌板要先解鎖才能單獨替換;直接刪嵌板可能影響整片網格。"
      ],
      related: ["create-wall","mass-to-building","place-window"]
    },
    {
      id: "place-component",
      category: "arch",
      title: "放置元件 / 載入族群 Component & Family",
      level: "新手",
      shortcut: "CM",
      path: "建築 (Architecture) → 建立 (Build) → 元件 (Component) → 放置元件 / 載入族群",
      keywords: ["元件","族群","family","component","CM","載入族群","load family","放置家具","設備","傢俱","rfa","怎麼放東西","放模型","族庫"],
      summary: "家具、設備、衛浴等都是「族群 (Family)」;沒有想要的就先「載入族群」,再用「放置元件」擺上去。",
      steps: [
        "點「建築」頁籤 → 元件 (Component) → 放置元件,或輸入 CM。",
        "在類型選擇器找要的族群;找不到就點「載入族群 (Load Family)」匯入 .rfa。",
        "在視圖中點一下放置;按空白鍵可旋轉方向。",
        "用暫時尺寸/對齊標註定位。"
      ],
      tips: [
        "區分宿主類型:有些族群要放在牆/天花/樓板上(以宿主為基準),有些是自由放置的。",
        "Revit 內建族庫 + 廠商提供的 .rfa,是擴充模型內容最快的方式。"
      ],
      warnings: [
        "以牆/天花為宿主的設備,複製到沒有宿主的樓層會出現 Host Missing 而遺失,見「MEP 複製常見問題」。"
      ],
      related: ["place-door","place-window","mep-copy-issues","create-ceiling"]
    },
    {
      id: "create-room",
      category: "arch",
      title: "房間與面積 Room",
      level: "新手",
      shortcut: "RM",
      path: "建築 (Architecture) → 房間與面積 (Room & Area) → 房間 (Room)",
      keywords: ["房間","room","RM","面積","空間","建立房間","房間標記","坪數","面積計算","怎麼算面積","room tag","空間名稱"],
      summary: "房間用「房間邊界元件」(牆等)圍出範圍,自動計算面積,並可標記名稱與編號、做面積統計。",
      steps: [
        "確認周圍牆是「房間邊界 (Room Bounding)」(牆性質可開關)。",
        "點「建築」頁籤 → 房間 (Room),或輸入 RM。",
        "把游標移到由牆圍成的空間,點一下放置房間。",
        "雙擊房間標記輸入名稱與編號(例:客廳、101)。",
        "之後可用「房間標記 (Tag Room)」補標記,或建明細表統計面積。"
      ],
      tips: [
        "缺少邊界時可用「房間分隔線 (Room Separation Line)」手動補界線(例如開放空間)。"
      ],
      warnings: [
        "牆沒圍合或邊界沒設好,房間會「溢出 (Not Enclosed)」,面積算不出來。"
      ],
      related: ["create-wall","create-ceiling"]
    },

    /* ---------- 結構建模 ---------- */
    {
      id: "structural-column",
      category: "structure",
      title: "結構柱 Structural Column",
      level: "新手",
      path: "結構 (Structure) → 結構 (Structure) → 柱 (Column) → 結構柱",
      keywords: ["結構柱","柱","column","structural column","RC柱","鋼柱","建立柱","放柱","軸線交點","怎麼放柱","建築柱差異","柱子"],
      summary: "結構柱承重,通常放在「軸線交點」上,設定底部與頂部標高即可一次貫穿多層。",
      steps: [
        "切換到要放柱的樓層平面,先確認軸網已建立。",
        "點「結構」頁籤 → 柱 (Column) → 結構柱。",
        "在類型選擇器選柱型(RC 方柱/圓柱、H 型鋼…),沒有就載入族群。",
        "選項列設「深度/高度」與底部、頂部標高(讓柱跨越需要的樓層)。",
        "用「在軸網處 (At Grids)」可框選軸網交點,一次批次放滿所有柱位。",
        "Esc 結束,到 3D 確認。"
      ],
      tips: [
        "「結構柱」會被干涉檢查視為結構;「建築柱 (Architectural Column)」只是裝飾/包覆用,別搞混。",
        "用「在軸網處」放柱最快又最準,免得一根根點。"
      ],
      warnings: [
        "底部/頂部標高設錯,柱會太短或穿樓;放完到剖面檢查。"
      ],
      related: ["structural-beam","grids","steel-frame","structural-foundation"]
    },
    {
      id: "structural-beam",
      category: "structure",
      title: "結構樑 Beam",
      level: "新手",
      shortcut: "BM",
      path: "結構 (Structure) → 結構 (Structure) → 樑 (Beam)",
      keywords: ["樑","beam","BM","結構樑","大樑","小樑","建立樑","架樑","梁","怎麼放樑","H型鋼樑","RC樑","framing"],
      summary: "樑連接柱與柱,承載樓板。用「樑」工具沿軸線或在兩柱之間繪製;高度依所在標高的工作平面。",
      steps: [
        "切換到該層的「結構平面」,輸入 BM 或點「結構」頁籤 → 樑 (Beam)。",
        "選樑的類型/斷面(RC 樑、H 型鋼…),沒有就載入族群。",
        "點起點 → 終點繪製;對著軸線或抓柱中心,接頭會自動對齊。",
        "用「在軸網上 (On Grids)」可沿選取的軸線批次生成樑。",
        "需要時在性質調整「起點/終點標高偏移」做降樑。"
      ],
      tips: [
        "大面積規則的次樑可用「樑系統 (Beam System)」自動均佈(見「樑系統與斜撐」)。",
        "結構平面的顯示是看「結構」用的,畫樑請在結構平面而非建築平面。"
      ],
      warnings: [
        "樑端點沒抓到柱/軸線會懸空或對位不準,放大確認端點。"
      ],
      related: ["structural-column","beam-system","grids","steel-frame"]
    },
    {
      id: "beam-system",
      category: "structure",
      title: "樑系統與斜撐 Beam System & Brace",
      level: "進階",
      path: "結構 (Structure) → 結構 (Structure) → 樑系統 (Beam System) / 斜撐 (Brace)",
      keywords: ["樑系統","beam system","次樑","均佈","斜撐","brace","支撐","結構系統","桁架","建立樑系統","自動排樑"],
      summary: "「樑系統」用來在一個區域自動均佈次樑;「斜撐」用於抗側力,通常在框架立面/剖面繪製。",
      steps: [
        "樑系統:點「結構」→ 樑系統,框出一個由樑/牆圍成的封閉區域。",
        "設定樑的方向、間距(固定間距或固定數量)與樑類型,完成後自動均佈次樑。",
        "斜撐:打開該榀框架的立面或剖面視圖。",
        "點「結構」→ 斜撐 (Brace),在柱與樑之間斜向點兩點繪製。"
      ],
      tips: [
        "斜撐要在立面/剖面畫,平面上不易抓正確的起訖點。"
      ],
      warnings: [
        "樑系統的邊界區域必須封閉,否則無法生成。"
      ],
      related: ["structural-beam","structural-column","steel-frame"]
    },
    {
      id: "structural-floor",
      category: "structure",
      title: "結構樓板 / 板 Structural Floor",
      level: "新手",
      path: "結構 (Structure) → 結構 (Structure) → 樓板 (Floor: Structural)",
      keywords: ["結構樓板","結構板","樓板","slab","structural floor","RC板","建立結構板","樓承板","怎麼做結構板","deck"],
      summary: "結構樓板做法和建築樓板一樣是畫封閉草圖,但屬於結構類別,可承載並參與結構分析。",
      steps: [
        "切換到該層結構平面。",
        "點「結構」頁籤 → 樓板 (Floor) → 結構樓板。",
        "畫一圈封閉邊界(可拾取樑/牆),確認板類型與厚度。",
        "設定所在標高與高度偏移,按勾勾完成。"
      ],
      tips: [
        "和建築樓板的差別:結構板帶有結構屬性(鋼筋保護層、可做分析),會被干涉檢查當結構物件。"
      ],
      warnings: [
        "邊界必須封閉;與建築樓板重疊放置會造成版面重複,擇一即可。"
      ],
      related: ["create-floor","structural-foundation","structural-beam"]
    },
    {
      id: "structural-foundation",
      category: "structure",
      title: "基礎 Foundation(獨立 / 連續 / 筏基)",
      level: "新手",
      path: "結構 (Structure) → 基礎 (Foundation) → 獨立 (Isolated) / 牆基礎 (Wall) / 板基礎 (Slab)",
      keywords: ["基礎","foundation","獨立基礎","footing","連續基礎","條形基礎","wall foundation","筏基","板基礎","mat","pile cap","建立基礎","地基","怎麼做基礎"],
      summary: "Revit 有三種基礎:獨立基礎(放柱下)、連續/牆基礎(沿牆)、板基礎(筏式基礎)。",
      steps: [
        "切換到「基礎平面」或地面層結構平面。",
        "獨立基礎:點「結構」→ 基礎 → 獨立 (Isolated),選類型後點在「結構柱」下方放置。",
        "連續基礎:點 基礎 → 牆 (Wall),再點「結構牆」即沿牆生成條形基礎。",
        "板基礎(筏基):點 基礎 → 板 (Slab),畫封閉邊界生成整片基礎板。",
        "設定底部標高/深度,到 3D 與剖面確認入土深度。"
      ],
      tips: [
        "獨立基礎要放在「結構柱」上才會對位;先放柱、再放基礎。"
      ],
      warnings: [
        "牆基礎需要的是「結構牆」;一般建築牆不一定能掛載牆基礎。"
      ],
      related: ["structural-column","structural-floor","steel-frame"]
    },
    {
      id: "steel-frame",
      category: "structure",
      title: "鋼構建模 Steel Framing(鋼柱 / 鋼樑 / 桁架 / 節點)",
      level: "進階",
      keywords: ["鋼構","鋼結構","steel","steel framing","鋼柱","鋼樑","H型鋼","SRC","桁架","truss","鋼骨","節點","連接","connection","建立鋼構","怎麼做鋼構"],
      summary: "鋼構沿用結構柱/樑工具,但載入鋼骨斷面族群(H 型鋼等);桁架用桁架族群,節點用「鋼 (Steel)」頁籤加連接。",
      steps: [
        "建議用「結構樣板」開檔,或先「載入族群」匯入鋼骨斷面(W/H 型鋼、角鋼、槽鋼)。",
        "鋼柱:用「結構柱」選 H 型鋼斷面,放在軸線交點(見「結構柱」)。",
        "鋼樑:用「樑 (BM)」選鋼骨斷面,在柱間架設(見「結構樑」)。",
        "桁架:點「結構」→ 桁架 (Truss),選桁架族群沿跨度繪製,自動產生上下弦與腹桿。",
        "節點 / 連接:在「鋼 (Steel)」頁籤(新版 Revit)選元件後加上鋼結構連接(端板、螺栓、銲接等)與切割。"
      ],
      tips: [
        "鋼骨斷面靠族群提供;先把專案要用的型號載齊,建模時就不必中斷找族群。",
        "深化設計(節點、螺栓、開孔)在「鋼」頁籤處理,或匯出到 Advance Steel / Tekla。"
      ],
      warnings: [
        "鋼結構連接 (Steel Connections) 需要對應的 Revit 版本/模組;舊版可能沒有「鋼」頁籤。"
      ],
      related: ["structural-column","structural-beam","beam-system","structural-foundation"]
    },

    /* ---------- 量體與場地 ---------- */
    {
      id: "conceptual-mass",
      category: "massing",
      title: "概念量體 Conceptual Mass",
      level: "進階",
      path: "量體與場地 (Massing & Site) → 概念量體 (Conceptual Mass) → 內建量體 (In-Place Mass)",
      keywords: ["量體","mass","massing","概念量體","conceptual mass","內建量體","in-place mass","體塊","造型","推敲量體","怎麼做量體","形體","building massing"],
      summary: "量體用來在初期推敲建築外形與體積;畫好輪廓後「建立形狀」即可拉出 3D 體塊。",
      steps: [
        "點「量體與場地」頁籤 → 「顯示量體 (Show Mass)」先開啟量體顯示。",
        "點「內建量體 (In-Place Mass)」並命名,進入量體編輯環境。",
        "用「線/矩形」畫出底面輪廓,選取後點「建立形狀 (Create Form)」拉出立體。",
        "拖曳面/邊/點調整造型;可再加輪廓做更複雜的形體。",
        "完成量體;之後可用「量體樓板」與「面模型」轉成實際建築(見「由量體生成建築」)。"
      ],
      tips: [
        "也可用「量體與場地 → 放置量體」載入外部量體族群 (.rfa)。",
        "量體適合方案比較階段:快速量算樓地板面積、體積與外型。"
      ],
      warnings: [
        "若關閉「顯示量體」量體會看不到(它預設不出圖),不是模型不見了。"
      ],
      related: ["mass-to-building","create-roof","curtain-wall"]
    },
    {
      id: "mass-to-building",
      category: "massing",
      title: "由量體生成建築(面模型 by Face)",
      level: "進階",
      path: "量體與場地 (Massing & Site) → 面模型 (Model by Face)",
      keywords: ["面模型","model by face","面牆","wall by face","面樓板","floor by face","面屋頂","roof by face","量體樓板","mass floor","量體生成建築","by face","帷幕系統"],
      summary: "量體定案後,用「面模型」把量體表面轉成真正的牆、樓板、屋頂、帷幕系統,量體一改、建築可跟著更新。",
      steps: [
        "選取量體,點「量體樓板 (Mass Floors)」勾選要產生樓板的標高(供面樓板使用)。",
        "在「量體與場地 → 面模型」選工具:",
        "「面牆 (Wall by Face)」點量體的側面 → 生成牆。",
        "「面樓板 (Floor by Face)」點量體樓板 → 生成樓板。",
        "「面屋頂 (Roof by Face)」點頂面 → 生成屋頂;「面帷幕系統」點面 → 生成帷幕。",
        "量體形狀調整後,用「更新成面 (Update to Face)」讓建築構件跟著更新。"
      ],
      tips: [
        "曲面外牆用「面帷幕系統」最方便,自動沿曲面分割嵌板。"
      ],
      warnings: [
        "面樓板要先建立「量體樓板 (Mass Floors)」才能用面樓板生成。"
      ],
      related: ["conceptual-mass","curtain-wall","create-wall","create-roof"]
    },
    {
      id: "toposurface",
      category: "massing",
      title: "地形 / 場地 Toposurface",
      level: "進階",
      path: "量體與場地 (Massing & Site) → 場地建模 (Model Site) → 地形表面 (Toposurface)",
      keywords: ["地形","場地","toposurface","基地","建立地形","高程點","等高線","建築地坪","building pad","site","整地","怎麼做地形","地形表面"],
      summary: "地形表面用「放置高程點」或匯入等高線/點檔建立基地;再用「建築地坪」挖出平整的建築基面。",
      steps: [
        "點「量體與場地」頁籤 → 地形表面 (Toposurface)。",
        "用「放置點」逐點輸入高程,或「建立自匯入」用 CAD 等高線/點雲產生地形。",
        "完成地形表面。",
        "用「建築地坪 (Building Pad)」在地形上畫範圍,挖出平整的基礎/車道平台。",
        "可用「子區域 (Subregion)」劃分鋪面材質,或「基地元件」放樹木、人車。"
      ],
      tips: [
        "有測量 CAD/座標檔時,用「建立自匯入」最快、最準。"
      ],
      warnings: [
        "匯入 CAD 建地形前,先確認單位與座標正確(見「CAD 匯入後看不到」相關座標、單位條目)。"
      ],
      related: ["conceptual-mass","cad-coordinate","cad-units"]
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
