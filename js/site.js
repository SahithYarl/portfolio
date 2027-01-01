/* Draws the site from the files in data/. To add or change a project, edit
   those files, not this one. */
(function (root) {
  "use strict";
  var P = root.PROFILE, M = root.MODELS, T = root.TOOLS, S = root.STOREDESK, V = root.VIEWS, WORK = root.PROJECTS, WON = root.COMPETITIONS, DECKS = root.DECKS,
    ALL = WORK.concat(WON.filter(function (p) { return p.id; }), S); /* every page, in order */

  /* ---- words ---- */
  function esc(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function rich(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); }
  function each(list, f) { return list.map(f).join(""); }
  function out(u) { return u.charAt(0) === "#" ? "" : ' target="_blank" rel="noopener"'; }
  function link(l) { return '<a href="' + esc(l[1]) + '"' + out(l[1]) + ">" + esc(l[0]) + "</a>"; }
  function links(list) { return list && list.length ? '<p class="links">' + each(list, link) + "</p>" : ""; }
  function small(t) { return t ? '<p class="small">' + rich(t) + "</p>" : ""; }
  function items(list) { return "<ul>" + each(list, function (i) { return "<li>" + rich(i) + "</li>"; }) + "</ul>"; }
  function fold(title, html) { return "<details><summary>" + esc(title) + "</summary><div>" + html + "</div></details>"; }
  function buttons() {
    return '<p class="buttons">' + each(P.buttons, function (b) { return '<a class="go" href="' + esc(b.url) + '"' + out(b.url) + ">" + esc(b.label) + "</a>"; }) + "</p>";
  }
  function dollars(n) { return "$" + n.toFixed(2); }
  function money(c) {
    return (c < 0 ? "-$" : "$") + (Math.abs(c) / 100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  /* ---- pieces of a project's page ---- */
  function bars(b) {
    return '<div class="bars">' + each(b.items, function (i) {
      return "<div" + (i.on ? ' class="on"' : "") + "><span>" + esc(i.label) + " <strong>" + esc(i.show) +
        '</strong></span><i style="width:' + Math.max(1, Math.min(100, i.value / b.max * 100)).toFixed(1) + '%"></i></div>';
    }) + "</div>";
  }
  function picture(p) {
    return '<a class="pic" href="' + esc(p.src) + '" data-big><img src="' + esc(p.src) + '" width="' + p.w + '" height="' + p.h +
      '" loading="lazy" alt="' + esc(p.alt) + '"><span>' + esc(p.caption) + "</span></a>";
  }
  /* a deck, one slide at a time */
  function slide(deck, n) {
    var all = DECKS[deck], name = all[n];
    return { src: "slides/" + deck + "/" + (n < 9 ? "0" : "") + (n + 1) + ".webp", name: name, alt: "Slide " + (n + 1) + ": " + name, count: (n + 1) + " of " + all.length, last: all.length - 1 };
  }
  function steps() { return '<button type="button" data-step="-1">Previous</button><button type="button" data-step="1">Next</button>'; }
  function slides(b) {
    var s = slide(b.deck, 0);
    return '<div class="deck" data-deck="' + esc(b.deck) + '" data-at="0">' + picture({ src: s.src, w: 1600, h: 900, alt: s.alt, caption: s.name }) +
      '<div class="turn">' + steps().replace("<button", "<button disabled") + '<span aria-live="polite">' + s.count + '</span><a href="slides/' + esc(b.deck) + "/" + esc(b.deck) + '-slides.pdf" target="_blank" rel="noopener">Open the PDF</a></div></div>';
  }
  function facts(list) {
    return '<dl class="facts">' + each(list, function (i) { return "<div><dt>" + esc(i[0]) + "</dt><dd>" + esc(i[1]) + "</dd></div>"; }) + "</dl>";
  }
  var draw = {
    text: function (b) { return "<p>" + rich(b.text) + "</p>"; },
    list: function (b) { return items(b.items); },
    columns: function (b) {
      return '<div class="gives">' + each(b.items, function (i) { return "<div><b>" + esc(i[0]) + "</b><p>" + rich(i[1]) + "</p></div>"; }) + "</div>";
    },
    pictures: function (b) { return '<div class="pics' + (b.items.length === 1 ? " one" : "") + '">' + each(b.items, picture) + "</div>"; },
    bars: bars,
    slides: slides,
    links: function () { return ""; }
  };
  function block(b) {
    if (b.kind === "fold") return fold(b.title, each(b.blocks, block));
    return '<div class="block">' + (b.title ? "<h3>" + esc(b.title) + "</h3>" : "") + draw[b.kind](b) + small(b.small) + links(b.links) + "</div>";
  }

  /* ---- StoreDesk ---- */
  function models() {
    var anyRan = M.list.some(function (m) { return m.asked > 0; });
    var list = anyRan ? M.list.slice().sort(function (a, b) {
      return (b.asked > 0 ? b.right / b.asked : -1) - (a.asked > 0 ? a.right / a.asked : -1);
    }) : M.list;
    return '<table class="models"><thead><tr><th>Model</th><th>Why it\'s here</th><th>1,000 questions cost</th><th>Score</th></tr></thead><tbody>' +
      each(list, function (m) {
        return "<tr" + (m.live ? ' class="on"' : "") + '><th scope="row">' + esc(m.name) + " <span>" + esc(m.maker) + (m.live ? ", live now" : "") + "</span></th><td>" + esc(m.why) +
          '</td><td data-k="1,000 questions cost">' + dollars(m.cost) + '</td><td data-k="Score">' +
          (m.asked > 0 ? "<strong>" + m.right + " of " + m.asked + "</strong>" + (m.note ? "<br>" + esc(m.note) : "") : "Testing") + "</td></tr>";
      }) + "</tbody></table>" +
      small((anyRan ? "" : "**Testing under way.** No model has a score yet. ") + "Each one gets " + M.firstRound + " questions first, then the best two get all " + M.questions +
        ". Code marks the answers, not another AI. Code also does the sums behind them, and those matched " + (M.sums.right === M.sums.of ? "all " + M.sums.of : M.sums.right + " of " + M.sums.of) +
        " right answers. Cost is Cloudflare's price on " + M.updated + ", for a typical question.") +
      "<h3>Built with</h3><ul>" + each(T, function (t) { return "<li><strong>" + esc(t[0]) + "</strong> " + esc(t[1]) + "</li>"; }) + "</ul>";
  }
  function tool() {
    return '<form class="tool" id="tool"><div class="inputs">' +
      '<label>You pay <span>$<input id="cost" type="number" inputmode="decimal" min="0.01" step="0.01" value="4.90"></span></label>' +
      '<label>You charge <span>$<input id="price" type="number" inputmode="decimal" min="0.01" step="0.01" value="6.99"></span></label>' +
      '<label>Sold a week <span><input id="units" type="number" inputmode="numeric" min="0" step="1" value="85"></span></label>' +
      '<label class="wide">The supplier raises the price by <b id="rise-now">8%</b><input id="rise" type="range" min="0" max="30" step="1" value="8"></label>' +
      '</div><div id="answer" aria-live="polite">' + marginHtml(margin({ cost: 4.9, price: 6.99, rise: 8, units: 85 })) + '</div><p class="small">Made-up numbers. Change them to your own.</p></form>';
  }
  function storedesk() {
    return '<div class="in case desk">' + head(S) + '<div class="split"><div class="left">' + rows(S) + '<div class="test"><p class="small">One test question</p><p class="ask">' + esc(S.test.asks) +
      "</p><p><strong>Right answer:</strong> " + esc(S.test.right) + "</p>" + small(S.test.note) + "</div></div><div>" + picture(S.picture) + links(S.links) + '</div></div><div class="folds">' +
      fold(S.modelsTitle, models()) +
      fold(S.toolTitle, "<p>" + esc(S.toolLine) + "</p>" + tool() + links(S.toolSource)) +
      fold(S.caseTitle, facts(S.facts)) +
      fold(S.answersTitle, each(S.answers, function (a) { return "<div><h3>" + esc(a[0]) + "</h3><p>" + esc(a[1]) + "</p></div>"; })) +
      "</div>" + after(S) + "</div>";
  }

  /* ---- pages ---- */
  function find(id) { return ALL.filter(function (p) { return p.id === id; })[0]; }
  function view(id) { return V.filter(function (v) { return v.id === id; })[0]; }
  function head(p) { return '<header><h1 tabindex="-1">' + esc(p.title) + '</h1><p class="small">' + esc(p.kind) + "</p></header>"; }
  function rows(p) {
    return '<dl class="three">' + each([["Problem", p.problem], [p.label || "My decision", p.did], ["Result", p.result], ["What this shows", p.shows]], function (r) {
      return r[1] ? "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>" : "";
    }) + "</dl>";
  }
  function after(p) {
    var won = WON.indexOf(p) > -1;
    return '<p class="links next"><a href="#' + ALL[(ALL.indexOf(p) + 1) % ALL.length].id + '">Next</a><a href="#' + (won ? "competitions" : "projects") + '">' + (won ? "Case competitions" : "All projects") + "</a></p>";
  }
  function project(p) { return '<div class="in case">' + head(p) + (p.photo ? '<div class="split"><div class="left">' + rows(p) + "</div>" + picture(p.photo) + "</div>" : rows(p)) + each(p.blocks || [], block) + after(p) + "</div>"; }
  /* a card links to its page, or is plain when it has none */
  function tiles(list, look) {
    return '<div class="tiles' + (look ? " " + look : "") + '">' + each(list, function (p) {
      var inside = "<small>" + esc(p.type) + "</small><strong>" + esc(p.card || p.title) + "</strong><span>" + esc(p.short) + "</span>" + (p.slides ? "<u>See the slides</u>" : "");
      return p.id ? '<a class="tile" href="#' + p.id + '">' + inside + "</a>" : '<div class="tile">' + inside + "</div>";
    }) + "</div>";
  }
  function pick(v) { return v ? v.projects.map(find) : WORK; }
  function home(v) {
    return '<section class="band first"><div class="in"><div class="intro"><h1 tabindex="-1">' + esc(P.name) + '</h1><p class="role">' + esc(P.role) + "</p><p>" + esc(P.school) + "</p>" + buttons() +
      '</div><div class="about"><h2>About me</h2><p class="lead">' + esc(P.bio) + '</p><div class="results">' + small(P.resultsFrom) + "<dl>" + each(P.results, function (r) {
        return "<div><dt>" + esc(r[1]) + "</dt><dd>" + esc(r[0]) + "</dd></div>";
      }) + '</dl></div><section><h3>Experience</h3><ul class="jobs">' + each(P.jobs, function (b) {
        return "<li><p><strong>" + esc(b[0]) + "</strong><span>, </span><em>" + esc(b[1]) + "</em></p><p>" + esc(b[2]) + "</p></li>";
      }) + '</ul></section><div class="lists">' + each(P.lists, function (l) { return "<section><h3>" + esc(l[0]) + "</h3>" + items(l[1]) + "</section>"; }) +
      '</div></div></div></section><div class="band grey"><div class="in far"><section><h2>Projects</h2>' + tiles(pick(v)) + "</section><section><h2>Case competitions</h2>" + tiles(WON, "pair") +
      "</section><section><h2>StoreDesk</h2>" + tiles([S], "solo") + "</section></div></div>";
  }
  function projects(v) {
    return '<div class="band grey"><div class="in"><h1 tabindex="-1">Projects</h1><nav class="chips" aria-label="Show projects for">' + each([{ id: "", label: "All" }].concat(V), function (c) {
      return '<a href="#projects' + (c.id ? "-" + c.id : "") + '"' + (c.id === (v ? v.id : "") ? ' aria-current="true"' : "") + ">" + esc(c.label) + "</a>";
    }) + "</nav>" + tiles(pick(v)) + "</div></div>";
  }
  function competitions() {
    return '<div class="band grey"><div class="in"><h1 tabindex="-1">Case competitions</h1>' + tiles(WON, "pair") + "</div></div>";
  }
  function isList(id) { return /^projects(-|$)/.test(id); }
  /* what every page ends with */
  function end() {
    return '<div class="in"><p>' + esc(P.end) + "</p>" + links(P.buttons.map(function (b) { return [b.label, b.url]; }).concat([["GitHub", P.github]])) + "</div>";
  }
  /* the address after # says which page to draw: nothing for the home page,
     #<project>, #competitions, #projects-<view> for a list, #<view> for the
     home page with that list */
  function page(id) {
    var p = find(id), v = view(id.replace(/^projects-/, ""));
    if (isList(id)) return { title: "Projects", html: projects(v) };
    if (id === "competitions") return { title: "Case competitions", html: competitions() };
    if (p) return { title: p.title, html: '<div class="band">' + (p === S ? storedesk() : project(p)) + "</div>" };
    return { title: "", html: home(v) };
  }

  /* ---- the margin tool: all money in cents ---- */
  function margin(inp) {
    var cost = Math.round(inp.cost * 100), price = Math.round(inp.price * 100), rise = +inp.rise, units = Math.round(inp.units);
    if (!(cost > 0 && price > 0 && rise >= 0 && rise <= 100 && units >= 0) || cost > 1e7 || price > 1e7 || units > 1e6) return null;
    var now = Math.round(cost * (100 + rise) / 100), a = price - cost, b = price - now;
    return {
      cost: cost, price: price, rise: rise, units: units, newCost: now, before: a, after: b,
      beforePct: a / price * 100, afterPct: b / price * 100, week: (a - b) * units,
      keep: a > 0 ? Math.ceil(now * price / cost - 1e-9) : null
    };
  }
  function pct(n) { return n.toFixed(1) + "%"; }
  function marginHtml(m) {
    if (!m) return "<p>Put an amount above zero in each box.</p>";
    var width = function (n) { return Math.max(0, Math.min(100, n)).toFixed(1); };
    var say = m.before <= 0 ? "You already sell this for no more than it costs you."
      : m.after <= 0 ? "You'd now lose money on every one you sell."
      : m.week === 0 ? "No change."
      : "That's <b>" + money(m.week) + "</b> less profit a week.";
    return '<div class="bars two"><div><span>Kept from each dollar before <strong>' + pct(m.beforePct) + '</strong></span><i style="width:' + width(m.beforePct) +
      '%"></i></div><div class="on"><span>After <strong>' + pct(m.afterPct) + '</strong></span><i style="width:' + width(m.afterPct) + '%"></i></div></div>' +
      '<p class="say">' + say + (m.keep && m.keep > m.price ? " To keep the same margin, charge <b>" + money(m.keep) + "</b>." : "") + "</p>" +
      "<details><summary>Show the math</summary><div><ul>" +
      "<li>New cost: " + money(m.cost) + " plus " + m.rise + "% is " + money(m.newCost) + "</li>" +
      "<li>Profit on each: " + money(m.price) + " minus " + money(m.newCost) + " is " + money(m.after) + "</li>" +
      "<li>Before the rise: " + money(m.price) + " minus " + money(m.cost) + " was " + money(m.before) + "</li>" +
      "<li>A week: " + money(m.before - m.after) + " less on each, times " + m.units.toLocaleString("en-US") + " sold, is " + money(m.week) + "</li>" +
      (m.keep ? "<li>Same margin: " + money(m.price) + " times " + money(m.newCost) + ", divided by " + money(m.cost) + ", is " + money(m.keep) + ", rounded up</li>" : "") +
      "</ul></div></details>";
  }

  var site = { page: page, end: end, models: models, margin: margin, marginHtml: marginHtml };
  if (typeof module !== "undefined" && module.exports) { module.exports = site; return; }

  /* ---- putting it on the page ---- */
  var doc = root.document, main = doc.getElementById("view"), at = {}, now = null, deck = null, home_title = doc.title;
  function $(id) { return doc.getElementById(id); }
  function idOf(hash) { return hash.replace(/^#\/?/, "").toLowerCase(); }

  function show(hash, back) {
    var id = idOf(hash), p = page(id), menu = isList(id) ? "projects" : p.title ? id : "", first = now === null, same = !first && isList(id) && isList(now);
    if (!first) at[now] = root.scrollY;
    now = id; main.innerHTML = p.html; doc.body.className = p.title ? "" : "at-home"; doc.title = p.title ? p.title + " | " + P.name : home_title;
    doc.querySelectorAll("header nav a").forEach(function (a) {
      if (idOf(a.getAttribute("href")) === menu) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (first) return;
    main.querySelector(same ? ".chips [aria-current]" : "h1").focus({ preventScroll: true });
    root.scrollTo(0, back ? at[id] || 0 : same ? root.scrollY : 0);
  }
  /* the larger view: one picture, or a deck to page through */
  function enlarge(pic) {
    var im = pic.querySelector("img"), to = $("big").querySelector("img");
    to.src = im.getAttribute("src"); to.alt = im.alt;
    $("cap").textContent = pic.querySelector("span").textContent;
  }
  function ends(box, n, last) { /* no Previous on the first slide, no Next on the last */
    box.querySelectorAll("[data-step]").forEach(function (b) { b.disabled = b.getAttribute("data-step") < 0 ? n === 0 : n === last; });
  }
  function turn(box, by) {
    var id = box.getAttribute("data-deck"), n = +box.getAttribute("data-at") + by, im = box.querySelector("img"), pic = box.querySelector(".pic"), s;
    if (n < 0 || n >= DECKS[id].length) return;
    s = slide(id, n);
    box.setAttribute("data-at", n); im.src = s.src; im.alt = s.alt; pic.href = s.src;
    pic.querySelector("span").textContent = s.name; box.querySelector(".turn span").textContent = s.count;
    ends(box, n, s.last);
    if (deck === box) { enlarge(pic); ends($("big"), n, s.last); }
    if (n < s.last) new root.Image().src = slide(id, n + 1).src; /* ready for the next tap */
  }
  doc.addEventListener("click", function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    var step = e.target.closest("[data-step]"), big = e.target.closest("[data-big]"), dlg = $("big");
    if (step) { turn(step.closest(".deck") || deck, +step.getAttribute("data-step")); return; }
    if (big && dlg.showModal) {
      e.preventDefault(); deck = big.closest(".deck"); enlarge(big); $("step").hidden = !deck;
      if (deck) ends(dlg, +deck.getAttribute("data-at"), DECKS[deck.getAttribute("data-deck")].length - 1);
      dlg.showModal();
      return;
    }
    var a = e.target.closest('a[href^="#"]');
    if (a) {
      var h = a.getAttribute("href"); e.preventDefault();
      try { root.history.pushState(null, "", h); } catch (x) { /* the page still changes */ }
      show(h);
    }
  });
  doc.addEventListener("input", function (e) {
    if (!e.target.closest("#tool")) return;
    var open = !!doc.querySelector("#answer details[open]");
    $("rise-now").textContent = $("rise").value + "%";
    $("answer").innerHTML = marginHtml(margin({ cost: $("cost").value, price: $("price").value, rise: $("rise").value, units: $("units").value }));
    var d = doc.querySelector("#answer details"); if (d && open) d.open = true;
  });
  doc.addEventListener("submit", function (e) { e.preventDefault(); });
  root.addEventListener("popstate", moved);
  root.addEventListener("hashchange", moved);
  function moved() { if (idOf(root.location.hash) !== now) show(root.location.hash, true); }
  doc.addEventListener("keydown", function (e) {
    var by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0, box = $("big").open ? deck : e.target.closest(".deck");
    if (by && box && !e.target.closest(".pan")) { e.preventDefault(); turn(box, by); }
  });
  $("big").addEventListener("click", function (e) { if (e.target === this || e.target.closest("[data-close]")) this.close(); });
  $("end").innerHTML = end();
  show(root.location.hash);
})(typeof window !== "undefined" ? window : globalThis);
