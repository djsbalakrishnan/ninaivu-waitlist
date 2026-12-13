// Ninaivu / Arivu Illam: three screens on one static page, switched by the URL hash.
//   #/            latest issue (Home)
//   #/issues      all issues, newest first
//   #/issue/<id>  one past issue
//   #/revise      revise counters + spaced-repetition review across all issues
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
  function labelFor(c) { return LABELS[c.id] || c.topic; }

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

  // ----- Router -----
  var views = { issue: $("view-issue"), issues: $("view-issues"), revise: $("view-revise") };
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
