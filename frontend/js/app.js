// Ninaivu / Arivu Illam: three screens on one static page, switched by the URL hash.
//   #/            latest issue (Home)
//   #/issues      all issues, newest first
//   #/issue/<id>  one past issue
//   #/revise      revise counters + spaced-repetition review across all issues
//   #/map[/<key>] mind map of every class idea; a key selects one idea
// Progress is stored only in this browser (localStorage). No login, no server.
(function () {
  "use strict";

  var STORE_KEY = "arivu-illam-progress-v1";
  var INTERVALS = [0, 1, 3, 7, 14, 30]; // Leitner boxes: days until a card is due again
  var LEARNED_BOX = 2;                   // "Got it" twice in a row
  var DAY = 24 * 60 * 60 * 1000;

  // ----- Theme toggle (light / dark), remembered on this device -----
  var themeBtn = document.getElementById("theme-btn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var root = document.documentElement;
      var current = root.dataset.theme ||
        (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      var next = current === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("arivu-illam-theme", next); } catch (e) {}
    });
  }

  var issues = window.ARIVU_ISSUES || [];
  if (!issues.length) return;

  // ----- Progress -----
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveProgress() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) {}
  }
  var progress = loadProgress();

  // Every card from every issue, oldest class first.
  var allCards = [];
  issues.slice().reverse().forEach(function (iss) {
    (iss.cards || []).forEach(function (c) {
      allCards.push({ key: iss.id + ":" + c.id, issue: iss, card: c });
    });
  });
  var byKey = {};
  allCards.forEach(function (e) { byKey[e.key] = e; });

  function isDue(e) { var p = progress[e.key]; return !p || p.due <= Date.now(); }
  function isLearned(e) { var p = progress[e.key]; return !!p && p.box >= LEARNED_BOX; }
  function grade(e, gotIt) {
    var p = progress[e.key] || { box: 0 };
    p.box = gotIt ? Math.min(p.box + 1, INTERVALS.length - 1) : 0;
    p.due = Date.now() + INTERVALS[p.box] * DAY;
    progress[e.key] = p;
    saveProgress();
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function $(id) { return document.getElementById(id); }

  var LABELS = {
    ai: "narrow AI", rules: "rules vs learning", genai: "generative AI",
    modalities: "modalities", agent: "agents", agentic: "agentic AI",
    api: "APIs", nexttoken: "next-token prediction", big5: "the Big 5 LLMs",
    openclosed: "open vs closed", tokens: "tokens", context: "context window",
    temperature: "temperature"
  };
  function labelFor(c) { return c.label || LABELS[c.id] || c.topic; }

  // ----- View 1: one issue -----
  function renderIssue(iss) {
    var latest = iss === issues[0];
    $("issue-legend").textContent = latest
      ? "This week · for the Scaler AI-for-beginners class"
      : "From the archive · " + iss.title;
    $("issue-title").textContent = iss.title + (latest ? " · Latest" : "");
    $("issue-week").textContent = iss.week;
    $("issue-classes").textContent = (iss.classes || []).join(" · ");
    $("issue-intro").textContent = iss.intro;
    $("news-count").textContent = iss.news.length + " stories";

    var cardById = {};
    (iss.cards || []).forEach(function (c) { cardById[c.id] = c; });

    var list = $("news-list");
    list.innerHTML = "";
    if (!iss.news.length) list.appendChild(el("p", "muted", "This week's stories are on the way. The revision cards are ready now."));
    iss.news.forEach(function (item, i) {
      var art = el("article", "news");
      art.appendChild(el("span", "news-num", String(i + 1).padStart(2, "0")));
      var body = el("div", "news-body");
      var h = el("h3");
      var a = el("a", null, item.headline);
      a.href = item.url; a.target = "_blank"; a.rel = "noopener";
      h.appendChild(a);
      body.appendChild(h);
      body.appendChild(el("p", "news-what", item.what));
      var why = el("p", "news-why");
      why.appendChild(el("strong", null, "Why it matters to you: "));
      why.appendChild(document.createTextNode(item.why));
      body.appendChild(why);
      var meta = el("div", "news-meta");
      meta.appendChild(el("span", "news-src", item.source + " · " + item.date));
      item.cards.forEach(function (id) {
        var c = cardById[id]; if (!c) return;
        var chip = el("a", "chip", "Revise: " + labelFor(c));
        chip.href = "#/revise/" + encodeURIComponent(iss.id + ":" + id);
        meta.appendChild(chip);
      });
      body.appendChild(meta);
      art.appendChild(body);
      list.appendChild(art);
    });

    var after = $("after-list");
    after.innerHTML = "";
    (iss.after || []).forEach(function (t) { after.appendChild(el("li", null, t)); });

    var more = $("issue-more");
    more.textContent = latest ? "See all past issues →" : "← Back to this week";
    more.href = latest ? "#/issues" : "#/";
  }

  // ----- View 2: issue list -----
  function renderIssues() {
    $("issues-count").textContent = issues.length + (issues.length === 1 ? " issue" : " issues");
    var ol = $("issue-list");
    ol.innerHTML = "";
    issues.forEach(function (iss, i) {
      var li = el("li");
      var a = el("a");
      a.href = i === 0 ? "#/" : "#/issue/" + encodeURIComponent(iss.id);
      a.appendChild(el("span", "il-num", "#" + (iss.number || issues.length - i)));
      var mid = el("span");
      mid.appendChild(el("span", "il-title", iss.week));
      mid.appendChild(el("span", "il-sub", (iss.classes || []).join(" · ")));
      a.appendChild(mid);
      a.appendChild(el("span", "il-tag" + (i === 0 ? " on" : ""), i === 0 ? "Latest" : "Open →"));
      li.appendChild(a);
      ol.appendChild(li);
    });
  }

  // ----- View 3: revise -----
  var queue = [], idx = 0, known = 0, reviewing = false;
  var stage = $("review-stage");
  var statusEl = $("review-status");

  function dueCards() { return allCards.filter(isDue); }

  function renderCounters() {
    var total = allCards.length;
    var learned = allCards.filter(isLearned).length;
    var due = dueCards().length;
    $("c-done").textContent = learned;
    $("c-pending").textContent = total - learned;
    $("c-due").textContent = due;
    $("meter-bar").style.width = (total ? Math.round(learned / total * 100) : 0) + "%";
    $("meter-label").textContent = learned + " of " + total + " cards learned";
    if (!reviewing) statusEl.textContent = total + " cards so far";
  }

  function renderIdle() {
    reviewing = false;
    renderCounters();
    var due = dueCards();
    stage.innerHTML = "";
    var box = el("div", "idle");
    if (due.length > 0) {
      box.appendChild(el("p", "idle-big", due.length + (due.length === 1 ? " card is" : " cards are") + " due"));
      box.appendChild(el("p", "muted", "About " + Math.max(1, Math.round(due.length * 0.4)) + " minutes."));
      var b = el("button", "btn primary", "Start review (" + due.length + " due) →");
      b.type = "button";
      b.addEventListener("click", function () { startReview(dueCards()); });
      box.appendChild(b);
    } else {
      box.appendChild(el("p", "idle-big", "All caught up"));
      box.appendChild(el("p", "muted", "Come back tomorrow. Cards you knew return later, cards you missed come back sooner."));
      var again = el("button", "btn", "Practise all anyway");
      again.type = "button";
      again.addEventListener("click", function () { startReview(allCards.slice()); });
      box.appendChild(again);
    }
    stage.appendChild(box);
  }

  function startReview(entries) {
    queue = entries.slice(); idx = 0; known = 0; reviewing = true;
    showCard();
  }

  function showCard() {
    if (idx >= queue.length) { renderDone(); return; }
    var e = queue[idx], c = e.card;
    stage.innerHTML = "";
    statusEl.textContent = "Card " + (idx + 1) + " of " + queue.length;
    var card = el("div", "flash");
    card.appendChild(el("span", "flash-topic", c.topic));
    card.appendChild(el("p", "flash-q", c.q));
    var ans = el("p", "flash-a", c.a);
    ans.hidden = true;
    card.appendChild(ans);
    var actions = el("div", "flash-actions");
    var show = el("button", "btn primary", "Show answer");
    show.type = "button";
    show.addEventListener("click", function () {
      ans.hidden = false;
      actions.innerHTML = "";
      var miss = el("button", "btn", "Not yet");
      miss.type = "button";
      miss.addEventListener("click", function () { grade(e, false); renderCounters(); idx++; showCard(); });
      var got = el("button", "btn primary", "Got it");
      got.type = "button";
      got.addEventListener("click", function () { grade(e, true); renderCounters(); known++; idx++; showCard(); });
      actions.appendChild(miss); actions.appendChild(got);
      got.focus();
    });
    actions.appendChild(show);
    card.appendChild(actions);
    stage.appendChild(card);
  }

  function renderDone() {
    reviewing = false;
    renderCounters();
    stage.innerHTML = "";
    var box = el("div", "idle");
    box.appendChild(el("p", "idle-big", "Done: " + known + " of " + queue.length + " known"));
    box.appendChild(el("p", "muted", "Your progress is saved on this device."));
    var back = el("button", "btn", "Back");
    back.type = "button";
    back.addEventListener("click", renderIdle);
    box.appendChild(back);
    stage.appendChild(box);
  }


  // ----- View 4: mind map -----
  // Course -> class -> topic group -> idea (one idea per card). Built from data.js,
  // so the map grows each week with no separate editing. A card can set `cls`
  // (class number) when an issue covers several classes; otherwise it joins the
  // issue's first class.
  var openClasses = null; // class numbers that are expanded
  var selectedKey = null;

  function cap(t) { t = String(t || ""); return t.charAt(0).toUpperCase() + t.slice(1); }
  function classNum(label) { var m = /Class\s+(\d+)/i.exec(label || ""); return m ? +m[1] : 0; }
  function classTitle(label) { return String(label || "").replace(/^Class\s+\d+:\s*/i, ""); }

  function buildTree() {
    var classes = {};
    allCards.forEach(function (e) {
      var labels = e.issue.classes || [];
      var n = e.card.cls || classNum(labels[0]);
      var label = labels.filter(function (l) { return classNum(l) === n; })[0] || labels[0] || "";
      var c = classes[n] || (classes[n] = { num: n, title: classTitle(label), topics: [], byTopic: {} });
      var tname = e.card.topic || "Ideas";
      var t = c.byTopic[tname];
      if (!t) { t = c.byTopic[tname] = { name: tname, ideas: [] }; c.topics.push(t); }
      t.ideas.push(e);
    });
    return Object.keys(classes).map(Number).sort(function (a, b) { return a - b; })
      .map(function (k) { return classes[k]; });
  }

  function statusOf(e) {
    var p = progress[e.key];
    if (!p) return "new";
    return p.box >= LEARNED_BOX ? "learned" : "learning";
  }

  function newsFor(e) {
    var out = [];
    issues.forEach(function (iss) {
      (iss.news || []).forEach(function (n) {
        if (iss.id === e.issue.id && (n.cards || []).indexOf(e.card.id) !== -1) out.push({ iss: iss, n: n });
      });
    });
    return out;
  }

  function renderMap() {
    var tree = buildTree();
    if (!openClasses) {
      openClasses = {};
      // open every class covered by the latest issue (or the newest class)
      (issues[0].classes || []).forEach(function (l) { var n = classNum(l); if (n) openClasses[n] = true; });
      if (tree.length && !Object.keys(openClasses).length) openClasses[tree[tree.length - 1].num] = true;
    }
    var COL = [0, 170, 380, 580], W = [150, 190, 180, 190], ROW = 38, H = 30;
    var nodes = [], links = [], y = 0;

    function leaf() { var at = y; y += ROW; return at; }

    var clsNodes = tree.map(function (c) {
      var learned = 0, total = 0;
      c.topics.forEach(function (t) { t.ideas.forEach(function (e) { total++; if (statusOf(e) === "learned") learned++; }); });
      var cy;
      if (openClasses[c.num]) {
        var topicYs = c.topics.map(function (t) {
          var ideaYs = t.ideas.map(function (e) {
            var iy = leaf();
            nodes.push({ kind: "idea", e: e, x: COL[3], y: iy, w: W[3], label: cap(labelFor(e.card)) });
            return iy;
          });
          var ty = (ideaYs[0] + ideaYs[ideaYs.length - 1]) / 2;
          nodes.push({ kind: "topic", x: COL[2], y: ty, w: W[2], label: t.name });
          ideaYs.forEach(function (iy) { links.push([COL[2] + W[2], ty, COL[3], iy]); });
          return ty;
        });
        cy = (topicYs[0] + topicYs[topicYs.length - 1]) / 2;
        topicYs.forEach(function (ty) { links.push([COL[1] + W[1], cy, COL[2], ty]); });
        y += 10;
      } else {
        cy = leaf();
      }
      nodes.push({ kind: "cls", c: c, x: COL[1], y: cy, w: W[1], open: !!openClasses[c.num],
        label: "Class " + c.num, title: c.title, cnt: learned + "/" + total });
      return cy;
    });
    var ry = clsNodes.length ? (clsNodes[0] + clsNodes[clsNodes.length - 1]) / 2 : 0;
    nodes.push({ kind: "root", x: COL[0], y: ry, w: W[0], label: "AI for beginners" });
    clsNodes.forEach(function (cy) { links.push([COL[0] + W[0], ry, COL[1], cy]); });

    var height = Math.max(y, ROW), width = COL[3] + W[3];
    var canvas = $("map-canvas");
    canvas.innerHTML = "";
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("width", width); svg.setAttribute("height", height);
    links.forEach(function (l) {
      var x1 = l[0], y1 = l[1] + H / 2, x2 = l[2], y2 = l[3] + H / 2, mx = (x1 + x2) / 2;
      var path = document.createElementNS(NS, "path");
      path.setAttribute("d", "M" + x1 + " " + y1 + " C" + mx + " " + y1 + " " + mx + " " + y2 + " " + x2 + " " + y2);
      svg.appendChild(path);
    });
    canvas.appendChild(svg);

    nodes.forEach(function (n) {
      var b = el(n.kind === "idea" || n.kind === "cls" ? "button" : "div", "mnode " + n.kind);
      b.style.left = n.x + "px"; b.style.top = n.y + "px"; b.style.width = n.w + "px";
      if (n.kind === "cls") {
        b.type = "button";
        b.title = n.label + ": " + n.title;
        b.setAttribute("aria-expanded", n.open ? "true" : "false");
        b.appendChild(el("span", "tw", n.open ? "▾" : "▸"));
        b.appendChild(el("span", null, n.label));
        b.appendChild(el("span", "cnt", n.cnt));
        b.addEventListener("click", function () {
          openClasses[n.c.num] = !openClasses[n.c.num];
          renderMap();
        });
      } else if (n.kind === "idea") {
        var st = statusOf(n.e);
        b.type = "button";
        b.className += " " + st + (n.e.key === selectedKey ? " sel" : "");
        b.textContent = n.label;
        b.setAttribute("data-key", n.e.key);
        b.addEventListener("click", function () { location.hash = "#/map/" + encodeURIComponent(n.e.key); });
      } else {
        b.textContent = n.label;
      }
      canvas.appendChild(b);
    });

    var total = allCards.length;
    $("map-count").textContent = tree.length + (tree.length === 1 ? " class · " : " classes · ") + total + " ideas";
    renderPanel();
  }

  function renderPanel() {
    var panel = $("map-panel");
    var e = selectedKey && byKey[selectedKey];
    if (!e) { panel.hidden = true; panel.innerHTML = ""; return; }
    panel.hidden = false;
    panel.innerHTML = "";
    var st = statusOf(e);
    var stText = { learned: "Learned", learning: "Still learning", new: "Not started" }[st];
    panel.appendChild(el("span", "st", (e.card.topic || "") + " · " + stText));
    panel.appendChild(el("h3", null, cap(labelFor(e.card))));
    panel.appendChild(el("p", "q", e.card.q));
    var ans = el("p", "a", e.card.a); ans.hidden = true;
    panel.appendChild(ans);
    var row = el("div", "row");
    var show = el("button", "btn", "Show answer");
    show.type = "button";
    show.addEventListener("click", function () { ans.hidden = false; show.remove(); });
    row.appendChild(show);
    var rev = el("a", "btn primary", "Revise this card →");
    rev.href = "#/revise/" + encodeURIComponent(e.key);
    row.appendChild(rev);
    panel.appendChild(row);
    var news = newsFor(e);
    if (news.length) {
      panel.appendChild(el("span", "lbl", "In the news"));
      var ul = el("ul");
      news.forEach(function (x) {
        var li = el("li");
        var a = el("a", null, x.n.headline);
        a.href = x.n.url; a.target = "_blank"; a.rel = "noopener";
        li.appendChild(a);
        li.appendChild(document.createTextNode(" · " + x.iss.title));
        ul.appendChild(li);
      });
      panel.appendChild(ul);
    }
  }

  // ----- Router -----
  var views = { issue: $("view-issue"), issues: $("view-issues"), revise: $("view-revise"), map: $("view-map") };
  function show(name, navRoute) {
    Object.keys(views).forEach(function (k) { views[k].hidden = k !== name; });
    Array.prototype.forEach.call(document.querySelectorAll("#nav a"), function (a) {
      a.classList.toggle("on", a.getAttribute("data-route") === navRoute);
    });
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  function route() {
    var h = (location.hash || "#/").slice(1);
    var parts = h.split("/").filter(Boolean).map(decodeURIComponent);
    if (parts[0] === "issues") {
      renderIssues(); show("issues", "issues");
    } else if (parts[0] === "issue" && parts[1]) {
      var iss = issues.filter(function (x) { return x.id === parts[1]; })[0];
      if (!iss) { location.hash = "#/issues"; return; }
      renderIssue(iss); show("issue", iss === issues[0] ? "home" : "issues");
    } else if (parts[0] === "map") {
      var keyWas = selectedKey;
      selectedKey = parts[1] && byKey[parts[1]] ? parts[1] : null;
      if (selectedKey) {
        // make sure the selected idea's class is open
        var sel = byKey[selectedKey], tree = buildTree();
        tree.forEach(function (c) { c.topics.forEach(function (t) { t.ideas.forEach(function (x) {
          if (x === sel) { openClasses = openClasses || {}; openClasses[c.num] = true; }
        }); }); });
      }
      var wasMap = !views.map.hidden;
      renderMap();
      if (!wasMap) show("map", "map");
      if (selectedKey && selectedKey !== keyWas) {
        try { $("map-panel").scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (err) {}
      }
    } else if (parts[0] === "revise") {
      show("revise", "revise");
      var one = parts[1] && byKey[parts[1]];
      if (one) { renderCounters(); startReview([one]); } else { renderIdle(); }
    } else {
      renderIssue(issues[0]); show("issue", "home");
    }
  }

  window.addEventListener("hashchange", route);
  route();
})();
