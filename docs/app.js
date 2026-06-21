/* ===== Revit BIM 互動手冊 — 應用邏輯 ===== */
(function () {
  "use strict";

  var DATA = window.GUIDE_DATA || { categories: [], articles: [] };
  var CATS = DATA.categories || [];
  var ARTICLES = DATA.articles || [];
  var catMap = {};
  CATS.forEach(function (c) { catMap[c.id] = c; });
  var artMap = {};
  ARTICLES.forEach(function (a) { artMap[a.id] = a; });

  // 預先建立每篇的搜尋字串(全部轉小寫)
  ARTICLES.forEach(function (a) {
    var parts = [a.title, a.summary, a.shortcut, a.path,
                 (catMap[a.id] ? "" : ""), (catMap[a.category] ? catMap[a.category].name : "")];
    parts = parts.concat(a.keywords || []);
    parts = parts.concat(a.steps || []);
    if (a.table) {
      parts.push((a.table.headers || []).join(" "));
      (a.table.rows || []).forEach(function (r) { parts.push(r.join(" ")); });
    }
    a._haystack = parts.join("  ").toLowerCase();
    a._kw = (a.keywords || []).join(" ").toLowerCase();
  });

  var els = {
    app: document.getElementById("app"),
    search: document.getElementById("search"),
    chips: document.getElementById("chips"),
    clearBtn: document.getElementById("clearBtn"),
    stat: document.getElementById("statLine")
  };

  var state = { q: "", cat: "all" };

  // 套用 meta
  if (DATA.meta) {
    document.title = DATA.meta.title + " — 互動手冊";
    var bt = document.getElementById("brandTitle"), bs = document.getElementById("brandSub");
    if (bt && DATA.meta.title) bt.textContent = DATA.meta.title;
    if (bs && DATA.meta.subtitle) bs.textContent = DATA.meta.subtitle;
  }
  if (els.stat) {
    els.stat.textContent = "共 " + ARTICLES.length + " 篇教學" +
      (DATA.meta && DATA.meta.updated ? " · 更新於 " + DATA.meta.updated : "");
  }

  /* ---------- 工具 ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function tokens(q) {
    return q.toLowerCase().split(/\s+/).filter(Boolean);
  }
  function highlight(text, toks) {
    var out = esc(text);
    toks.forEach(function (t) {
      if (!t) return;
      var re = new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
      out = out.replace(re, "<mark>$1</mark>");
    });
    return out;
  }

  /* ---------- 搜尋 ---------- */
  function search(q, cat) {
    var toks = tokens(q);
    var list = ARTICLES.filter(function (a) {
      if (cat !== "all" && a.category !== cat) return false;
      return toks.every(function (t) { return a._haystack.indexOf(t) !== -1; });
    });
    if (toks.length) {
      list.forEach(function (a) {
        var score = 0;
        toks.forEach(function (t) {
          if (a.title.toLowerCase().indexOf(t) !== -1) score += 10;
          if (a._kw.indexOf(t) !== -1) score += 5;
          if (a.shortcut && a.shortcut.toLowerCase().indexOf(t) !== -1) score += 8;
        });
        a._score = score;
      });
      list.sort(function (x, y) { return (y._score || 0) - (x._score || 0); });
    }
    return list;
  }

  /* ---------- 渲染:分類膠囊 ---------- */
  function renderChips() {
    var html = '<button class="chip" role="tab" data-cat="all" aria-selected="' +
      (state.cat === "all") + '">全部</button>';
    CATS.forEach(function (c) {
      html += '<button class="chip" role="tab" data-cat="' + c.id + '" aria-selected="' +
        (state.cat === c.id) + '"><span>' + c.icon + "</span>" + esc(c.name) + "</button>";
    });
    els.chips.innerHTML = html;
  }

  /* ---------- 渲染:卡片 ---------- */
  function cardHTML(a, toks) {
    var cat = catMap[a.category] || { name: "", icon: "" };
    var lvl = a.level === "進階" ? '<span class="badge badge-level adv">進階</span>'
                                 : '<span class="badge badge-level">新手</span>';
    var sc = a.shortcut ? '<span class="badge badge-sc">' + esc(a.shortcut) + "</span>" : "";
    return '<button class="card" data-id="' + a.id + '">' +
      '<div class="card-top"><span class="badge badge-cat">' + cat.icon + " " + esc(cat.name) + "</span>" + sc + "</div>" +
      "<h3>" + highlight(a.title, toks) + "</h3>" +
      '<p class="summary">' + highlight(a.summary || "", toks) + "</p>" +
      '<div class="meta">' + lvl + "</div>" +
      "</button>";
  }

  /* ---------- 渲染:首頁(依分類分組) ---------- */
  function renderHome() {
    var html = "" +
      '<div class="hero-hint">💡 <b>怎麼用:</b>在上方搜尋框打你想做的事的關鍵字,中文、英文、快捷鍵都行。試試看:' +
      ['牆', '標高', '結構柱', '鋼構', '量體', '風管', 'CAD 看不到', '干涉檢查'].map(function (x) {
        return '<span class="ex" data-ex="' + esc(x) + '">' + esc(x) + "</span>";
      }).join("") + "</div>";

    CATS.forEach(function (c) {
      var items = ARTICLES.filter(function (a) { return a.category === c.id; });
      if (!items.length) return;
      html += '<h2 class="section-title">' + c.icon + " " + esc(c.name) +
        ' <span style="font-weight:400;color:var(--ink-soft)">· ' + esc(c.desc || "") + "</span></h2>";
      html += '<div class="grid">' + items.map(function (a) { return cardHTML(a, []); }).join("") + "</div>";
    });
    els.app.innerHTML = html;
  }

  /* ---------- 渲染:搜尋結果 ---------- */
  function renderResults() {
    var toks = tokens(state.q);
    var list = search(state.q, state.cat);
    if (!list.length) {
      els.app.innerHTML =
        '<div class="empty"><div class="big">🔍</div><h2>找不到「' + esc(state.q) + "」相關的教學</h2>" +
        "<p>換個關鍵字試試,或看看上方的分類。完整度持續擴充中 — 缺的功能可以再補進 <code>data.js</code>。</p></div>";
      return;
    }
    var label = state.q
      ? "找到 " + list.length + " 篇符合「" + esc(state.q) + "」"
      : (state.cat === "all" ? "全部教學" : (catMap[state.cat] ? catMap[state.cat].name : "")) + "(" + list.length + " 篇)";
    els.app.innerHTML = '<h2 class="section-title">' + label + "</h2>" +
      '<div class="grid">' + list.map(function (a) { return cardHTML(a, toks); }).join("") + "</div>";
  }

  /* ---------- 渲染:文章詳情 ---------- */
  function tableHTML(t) {
    var h = '<div class="tbl-wrap"><table class="data"><thead><tr>' +
      t.headers.map(function (x) { return "<th>" + esc(x) + "</th>"; }).join("") + "</tr></thead><tbody>";
    t.rows.forEach(function (r) {
      h += "<tr>" + r.map(function (x) { return "<td>" + esc(x) + "</td>"; }).join("") + "</tr>";
    });
    return h + "</tbody></table></div>";
  }

  function renderDetail(id) {
    var a = artMap[id];
    if (!a) { go(""); return; }
    var cat = catMap[a.category] || { name: "", icon: "" };
    var lvl = a.level === "進階" ? '<span class="badge badge-level adv">進階</span>'
                                 : '<span class="badge badge-level">新手</span>';
    var sc = a.shortcut ? '<span class="badge badge-sc">⌨ ' + esc(a.shortcut) + "</span>" : "";

    var h = '<article class="detail">';
    h += '<div class="detail-head">';
    h += '<button class="back-link" id="backBtn">← 返回</button>';
    h += "<h1>" + esc(a.title) + "</h1>";
    h += '<p class="summary">' + esc(a.summary || "") + "</p>";
    h += '<div class="detail-meta"><span class="badge badge-cat">' + cat.icon + " " + esc(cat.name) + "</span>" + lvl + sc + "</div>";
    h += "</div><div class='detail-body'>";

    if (a.path) {
      h += '<div class="path-row"><span class="label">📍 介面位置</span><span class="path">' + esc(a.path) + "</span></div>";
    }
    if (a.table) {
      h += tableHTML(a.table);
    }
    if (a.steps && a.steps.length) {
      h += '<div class="block-title">📝 操作步驟</div>';
      h += '<ol class="steps">' + a.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>";
    }
    if (a.tips && a.tips.length) {
      h += '<div class="block-title">💡 小技巧</div>';
      h += '<ul class="notes tips">' + a.tips.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>";
    }
    if (a.warnings && a.warnings.length) {
      h += '<div class="block-title">⚠️ 注意事項</div>';
      h += '<ul class="notes warns">' + a.warnings.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>";
    }
    if (a.related && a.related.length) {
      var rel = a.related.filter(function (r) { return artMap[r]; });
      if (rel.length) {
        h += '<div class="block-title">🔗 相關教學</div><div class="related">' +
          rel.map(function (r) { return '<a href="#/a/' + r + '">' + esc(artMap[r].title) + "</a>"; }).join("") + "</div>";
      }
    }
    h += "</div></article>";
    els.app.innerHTML = h;
    window.scrollTo({ top: 0, behavior: "smooth" });
    var back = document.getElementById("backBtn");
    if (back) back.addEventListener("click", function () { history.back(); });
  }

  /* ---------- 路由 ---------- */
  function go(hash) { location.hash = hash; }

  function route() {
    var hash = location.hash.replace(/^#/, "");
    if (hash.indexOf("/a/") === 0) {
      renderDetail(hash.slice(3));
      return;
    }
    // 首頁 / 搜尋
    if (state.q || state.cat !== "all") { renderResults(); }
    else { renderHome(); }
  }

  /* ---------- 事件 ---------- */
  var debounce;
  els.search.addEventListener("input", function () {
    state.q = els.search.value.trim();
    els.clearBtn.hidden = !els.search.value;
    clearTimeout(debounce);
    debounce = setTimeout(function () {
      if (location.hash.indexOf("/a/") === 0) go(""); // 從詳情退回列表
      else route();
    }, 120);
  });

  els.clearBtn.addEventListener("click", function () {
    els.search.value = ""; state.q = ""; els.clearBtn.hidden = true;
    els.search.focus(); go("");
  });

  els.chips.addEventListener("click", function (e) {
    var btn = e.target.closest(".chip");
    if (!btn) return;
    state.cat = btn.getAttribute("data-cat");
    renderChips();
    if (location.hash.indexOf("/a/") === 0) go("");
    else route();
  });

  els.app.addEventListener("click", function (e) {
    var card = e.target.closest(".card");
    if (card) { go("/a/" + card.getAttribute("data-id")); return; }
    var ex = e.target.closest(".ex");
    if (ex) {
      els.search.value = ex.getAttribute("data-ex");
      state.q = els.search.value;
      els.clearBtn.hidden = false;
      route();
    }
  });

  // 鍵盤: "/" 聚焦搜尋, Esc 清除 / 返回
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== els.search) {
      e.preventDefault(); els.search.focus();
    } else if (e.key === "Escape") {
      if (location.hash.indexOf("/a/") === 0) { history.back(); }
      else if (els.search.value) { els.clearBtn.click(); }
    }
  });

  window.addEventListener("hashchange", route);

  /* ---------- 啟動 ---------- */
  renderChips();
  route();
})();
