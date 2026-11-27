"use strict";
/* Views */

/* ---------- Views ---------- */
function tracker() {
  var steps = [["inputs", "Ingredients", true], ["results", "Dishes", !!S.results], ["cook", "Cook", !!S.recipe]];
  var order = ["inputs", "results", "cook"], cur = order.indexOf(S.view);
  $("tracker").innerHTML = steps.map(function (s, i) {
    return '<button data-act="goto" data-v="' + s[0] + '" class="' + (i === cur ? "on" : i < cur ? "done" : "") + '"' + (s[2] ? "" : " disabled") + '>' + s[1] + '</button>';
  }).join("");
}

function pantryHtml() {
  if (!S.pantry.length) return '<p class="hint">Nothing added yet.</p>';
  return '<div class="chips pad">' + S.pantry.map(function (p) {
    return '<span class="chip have' + (S.pop === p ? " pop" : "") + (CATALOG.indexOf(p) === -1 ? " custom" : "") + '" title="' + (CATALOG.indexOf(p) === -1 ? "Matches online recipes" : "") + '">' + esc(title(p)) + '<button type="button" data-act="remove" data-k="' + esc(p) + '" aria-label="Remove ' + esc(p) + '">' + ic("x") + '</button></span>';
  }).join("") + '</div>';
}

function sugHtml() {
  var flat = S.query.trim(), q = canon(S.query);
  function chip(c) { return '<button type="button" class="chip sug" data-act="quick" data-k="' + esc(c) + '">+ ' + esc(title(c)) + '</button>'; }
  if (flat) {
    var m = CATALOG.filter(function (c) { return S.pantry.indexOf(c) === -1 && (c.indexOf(q) > -1 || title(c).toLowerCase().indexOf(q) > -1); }).slice(0, 16);
    if (!m.length) return '<p class="hint">Press Add to include “' + esc(flat) + '”.</p>';
    return '<div class="chips pad">' + m.map(chip).join("") + '</div>';
  }
  var needs = COMMON.some(function (c) { return S.pantry.indexOf(c) === -1; }), h = "";
  GROUPS.forEach(function (g) {
    var items = g[1].filter(function (c) { return S.pantry.indexOf(c) === -1; });
    if (!items.length) return;
    h += '<div class="gh"><span>' + ({"Staples":"🧂 ","Vegetables":"🥕 ","Dairy & eggs":"🥚 ","Grains & pulses":"🌾 ","Meat & fruit":"🍋 "}[g[0]]||"") + g[0] + '</span>' + (g[0] === "Staples" && needs ? '<button type="button" class="ghost" data-act="staples">Add common staples</button>' : '') + '</div><div class="chips">' + items.map(chip).join("") + '</div>';
  });
  return h;
}

function refreshIngredients() {
  var p = $("pantryBox"), g = $("sugBox"), c = $("count");
  if (p) p.innerHTML = pantryHtml();
  if (g) g.innerHTML = sugHtml();
  if (c) c.textContent = S.pantry.length + " added";
  refreshLive();
  tracker(); bar(); save();
}

function submitAdd() {
  var raw = S.query.trim();
  if (!raw) return;
  var k = canon(raw);

  addIngredient(k);
  var q = $("q"); if (q) { q.value = ""; q.focus(); }
  refreshIngredients();
}

var SV_REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
function heroHtml() {
  var pi = 9, SHORT = { any: "Any", quick: "Quick" };
  var pills = MEALS.map(function (m) {
    var on = S.meal === m.id;
    return '<button type="button" class="sv-pill' + (on ? " on" : "") + '" data-act="meal" data-id="' + m.id + '" aria-pressed="' + on + '"><span class="pi">' + ic(m.icon) + '</span>' + (SHORT[m.id] || m.name) + '</button>';
  }).join("");
  var ART = {
    spinach: '<svg viewBox="0 0 60 60"><path d="M8 52C6 22 24 6 54 6c0 30-16 48-46 46Z" fill="#5FA06C"/><path d="M8 52C20 34 32 22 46 14" stroke="#2F6A42" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>',
    tomatoes: '<svg viewBox="0 0 60 60"><circle cx="30" cy="33" r="23" fill="#D9482F"/><path d="M18 22q12-8 24 0" stroke="#F58A6F" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/><path d="M30 12l5 8 8-3-4 8-9 0-9 0-4-8 8 3z" fill="#4E8F5F"/></svg>',
    mushrooms: '<svg viewBox="0 0 60 60"><path d="M6 30C6 14 18 6 30 6s24 8 24 24c0 3-3 5-6 5H12c-3 0-6-2-6-5Z" fill="#C9A27A"/><path d="M22 35h16l-2 18q-6 3-12 0Z" fill="#F1E3CC"/><circle cx="22" cy="20" r="3" fill="#E4C8A4"/><circle cx="37" cy="17" r="2.4" fill="#E4C8A4"/></svg>',
    chili: '<svg viewBox="0 0 60 60"><path d="M12 14c20-6 40 6 38 30-1 8-6 10-8 6-2-16-14-22-30-20Z" fill="#CF3A2A"/><path d="M12 14l-6-6" stroke="#4E8F5F" stroke-width="4" stroke-linecap="round"/><path d="M20 16c14 0 24 8 26 22" stroke="#F0735E" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/></svg>',
    lemon: '<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" fill="#F4D03F"/><circle cx="30" cy="30" r="20" fill="#FBE98C"/><g stroke="#F4D03F" stroke-width="2.6" stroke-linecap="round"><path d="M30 12v36M12 30h36M17 17l26 26M43 17L17 43"/></g><circle cx="30" cy="30" r="3.2" fill="#F4D03F"/></svg>'
  };
  /* [ingredient, size px, position, parallax depth, float seconds, float delay] */
  var TOSS = [["spinach", 44, "top:6%;left:3%", 34, 6, -1], ["tomatoes", 42, "top:58%;left:1%", -26, 7, -2], ["mushrooms", 38, "top:5%;left:72%", 40, 5.5, -1], ["chili", 46, "bottom:7%;right:7%", -34, 6.5, -3], ["lemon", 36, "bottom:4%;left:19%", 22, 8, -4]];
  var toss = TOSS.map(function (t) {
    var on = S.pantry.indexOf(t[0]) > -1;
    return '<button type="button" class="sv-p' + (on ? " on" : "") + '" data-act="heroToss" data-k="' + t[0] + '" aria-label="Toss ' + t[0] + ' into the bowl" aria-pressed="' + on + '" style="--d:' + t[3] + ';--w:' + t[1] + 'px"><span style="display:block">' + ART[t[0]].replace("<svg", '<svg style="--t:' + t[4] + 's;--dl:' + t[5] + 's"') + '</span><em>' + t[0] + '</em></button>';
  }).join("");
  var bd = svBadge(), word = S.meal === "any" ? "Mise" : mealName(S.meal);
  return '<section class="sv-hero" aria-labelledby="svh"><div class="sv-copy">' +
    '<h1 id="svh">Cook more with what you already have.</h1>' +
    '<p class="sv-sub">pantry first · no shopping trip</p>' +
    '<div class="sv-pills" role="group" aria-label="Meal">' + pills + '</div>' +
    '<div class="sv-cta"><button type="button" class="sv-btn" data-act="heroTry">Try an example <b aria-hidden="true">→</b></button><button type="button" class="sv-link" data-act="heroStart">Add my own</button></div></div>' +
    '<div class="sv-art"><i class="sv-disc"></i><span class="sv-word" aria-hidden="true" style="--n:' + word.length + '">' + esc(word) + '</span>' +
    '<div class="sv-plate"><img src="' + EMBEDDED_FOOD[pi] + '" alt="" aria-hidden="true"></div>' + toss +
    '<div class="sv-badge" aria-live="polite"><b id="svN">' + bd.n + '</b><span id="svL">' + bd.l + '</span></div></div></section>' +
    '<div class="sv-tool-h" id="tool"><h2>Start with <em>your pantry</em></h2><span>Dishes appear as you add</span></div>';
}
document.addEventListener("pointermove", function (e) {
  if (e.pointerType === "touch" || SV_REDUCE) return;
  var a = document.querySelector(".sv-hero"); if (!a) return;
  var r = a.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  if (x < -.6 || x > .6 || y < -.6 || y > .6) return;
  cancelAnimationFrame(window.__svr);
  window.__svr = requestAnimationFrame(function () { a.style.setProperty("--px", x.toFixed(3)); a.style.setProperty("--py", y.toFixed(3)); });
}, { passive: true });
function svScroll(sel, focus) {
  var el = document.querySelector(sel); if (!el) return;
  el.scrollIntoView({ behavior: SV_REDUCE ? "auto" : "smooth", block: "center" });
  if (focus) setTimeout(function () { try { el.focus({ preventScroll: true }); } catch (x) {} }, SV_REDUCE ? 0 : 450);
}

function svBadge() { var has = S.pantry.length > 0; return { n: has ? liveScan().ready.length : RECIPES.length, l: has ? "dishes ready" : "dishes" }; }
function svSync() {
  var n = document.getElementById("svN"); if (!n) return;
  var b = svBadge(); n.textContent = b.n; document.getElementById("svL").textContent = b.l;
  document.querySelectorAll(".sv-p").forEach(function (p) { var on = S.pantry.indexOf(p.getAttribute("data-k")) > -1; p.classList.toggle("on", on); p.setAttribute("aria-pressed", on); });
}
function svToss(btn) {
  var k = btn.getAttribute("data-k"), has = S.pantry.indexOf(k) > -1, plate = document.querySelector(".sv-plate");
  if (has) { S.pantry = S.pantry.filter(function (p) { return p !== k; }); invalidate(); buzz(6); }
  else {
    addIngredient(k); buzz(14);
    var sv = btn.querySelector("svg");
    if (sv && plate && !SV_REDUCE && sv.animate) {
      var a = sv.getBoundingClientRect(), b = plate.getBoundingClientRect(), c = sv.cloneNode(true);
      c.style.cssText = "position:fixed;z-index:60;pointer-events:none;margin:0;animation:none;left:" + a.left + "px;top:" + a.top + "px;width:" + a.width + "px;height:" + a.height + "px";
      document.body.appendChild(c);
      var dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
      var an = c.animate([{ transform: "translate(0,0) scale(1) rotate(0)", opacity: 1 }, { transform: "translate(" + dx * .5 + "px," + (dy * .5 - 60) + "px) scale(1.25) rotate(120deg)", opacity: 1, offset: .5 }, { transform: "translate(" + dx + "px," + dy + "px) scale(.25) rotate(300deg)", opacity: 0 }], { duration: 650, easing: "cubic-bezier(.4,0,.2,1)" });
      an.onfinish = function () { c.remove(); plate.classList.remove("hit"); void plate.offsetWidth; plate.classList.add("hit"); };
    }
  }
  refreshIngredients(); svSync();
}
function svTilt(e) {
  if (e.pointerType === "touch" || SV_REDUCE) return;
  var c = e.target.closest && e.target.closest(".dish"); if (!c) return;
  var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  c.style.transform = "perspective(900px) rotateX(" + (-y * 4).toFixed(2) + "deg) rotateY(" + (x * 5).toFixed(2) + "deg) translateY(-3px)";
}
document.addEventListener("pointermove", svTilt, { passive: true });
document.addEventListener("pointerout", function (e) { var c = e.target.closest && e.target.closest(".dish"); if (c && !c.contains(e.relatedTarget)) c.style.transform = ""; });
function viewInputs() {
  var h = heroHtml();

  h += '<section class="block ingredient-panel"><div class="label"><span>Your ingredients</span><span id="count">' + S.pantry.length + ' added</span></div>' +
    '<form class="addrow" data-form="add" autocomplete="off"><label class="field">' + ic("search") +
    '<input id="q" type="text" placeholder="Search or add an ingredient" value="' + esc(S.query) + '" aria-label="Ingredient"></label>' +
    '<button class="btn primary" type="submit">' + ic("plus") + 'Add</button></form>' +
    '<div id="pantryBox">' + pantryHtml() + '</div><div id="liveBox">' + liveHtml() + '</div><div class="browse-title">Browse ingredients <span>Tap to add</span></div><div id="sugBox">' + sugHtml() + '</div></section>';

  h += '<section class="block"><div class="label"><span>Meal</span></div><div class="meals">' + MEALS.map(function (m) {
    return '<button class="meal' + (S.meal === m.id ? " on" : "") + '" data-act="meal" data-id="' + m.id + '" aria-pressed="' + (S.meal === m.id) + '"><span class="ic">' + ic(m.icon) + '</span><span><b>' + m.name + '</b><small>' + m.when + '</small></span></button>';
  }).join("") + '</div></section>';

  h += '<section class="block"><div class="label"><span>Time limit</span></div><div class="seg">' + TIMES.map(function (t) {
    return '<button data-act="time" data-t="' + t[0] + '" class="' + (S.maxTime === t[0] ? "on" : "") + '">' + t[1] + '</button>';
  }).join("") + '</div></section>';
  h += '<section class="block"><div class="label">Cooking for</div><div class="seg">'+[1,2,3,4,5,6,8].map(n=>'<button data-act="people" data-n="'+n+'" class="'+(S.people===n?"on":"")+'">'+n+' people</button>').join("")+'</div></section>'; return h + aboutHtml();
}

function aboutHtml() {
  var steps = 0, best = 0; RECIPES.forEach(function (r) { steps += r.steps.length; if (r.tier === "best") best++; });
  var links = (ABOUT.links || []).filter(function (l) { return l && /^https:\/\//.test(l.url || ""); }).map(function (l) { return '<a class="ab-link" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label || l.url) + ' ↗</a>'; }).join("");
  var by = ABOUT.name ? '<div class="ab-by"><div><b>Built by ' + esc(ABOUT.name) + '</b>' + (ABOUT.role ? '<span>' + esc(ABOUT.role) + '</span>' : '') + (ABOUT.note ? '<p>' + esc(ABOUT.note) + '</p>' : '') + '</div>' + (links ? '<div class="ab-links">' + links + '</div>' : '') + '</div>' : '';
  return '<section class="about" id="about" aria-labelledby="abt"><div class="ab-head"><div class="eyebrow">ABOUT THIS PROJECT</div><h2 id="abt">Cooking starts in the kitchen, <em>not in a search box.</em></h2></div>' +
    '<div class="ab-grid">' +
    '<article><i>01</i><h3>The problem</h3><p>Recipe sites and videos start from a dish, then send you shopping. Most home cooks start the other way round, with whatever is already in the kitchen.</p></article>' +
    '<article><i>02</i><h3>The idea</h3><p>Add what you have. Mise lists dishes you can cook right now, shows what one extra ingredient would unlock, and guides each step with a picture and a timer.</p></article>' +
    '<article><i>03</i><h3>How it matches</h3><p>Plain rules, no AI guessing. Essential and optional ingredients are separate, raw and cooked rice are different, and names like curd and brinjal are understood. The live counter and the results use the same match list.</p></article></div>' +
    '<div class="ab-facts"><div><b>' + RECIPES.length + '</b><span>dishes</span></div><div><b>' + best + '</b><span>best dishes shown first</span></div><div><b>' + steps + '</b><span>illustrated steps</span></div><div><b>0</b><span>accounts needed</span></div></div>' + by + '</section>';
}

function metaHtml(r) {
  var m = "";
  if (r.time) m += '<span>' + ic("clock") + (r.gen ? '~' : '') + etime(r) + (r.gen ? ' min (estimate)' : ' min') + '</span>';
  if (r.serves) m += '<span>' + ic("users") + S.people + " servings (adjusted)" + '</span>'; m+='<span>'+esc(r.role||"Dish type unverified")+'</span>';
  if (r.note) m += '<span>' + esc(r.note) + '</span>';
  return m;
}

function dishCard(it, i, near) {
  var r = it.r, core = coreOf(r), best = !near && i === 0, pre = prepOf(r);
  var chips = r.req.filter(function (q) { return !isBasic(q[0]); }).map(function (q) {
    var has = owned(q[0]), c = core.indexOf(q) > -1;
    return '<span class="chip small ' + (has ? "plain" : "miss") + (c ? "" : " opt") + '">' + (has ? ic("check") : ic("plus")) + esc(derive(q[0]) ? title(derive(q[0]).from) + " (cook first)" : title(q[0])) + (c ? "" : " · optional") + '</span>';
  }).join("");
  var why = r.online ? "All listed ingredients matched · Meal and time unverified" : "Uses " + it.used.map(function(u){return title(derive(u)?derive(u).from:u);}).join(", ") + " · " + mealName(S.meal) + " · " + etime(r) + " min";
  var notes = [];
  pre.forEach(function (p) { notes.push("Cook the " + p.d.from + " first (+" + p.d.mins + " min)"); });
  core.forEach(function (q) { if (!S.pantry.includes(canon(q[0])) && !isBasic(q[0]) && !derive(q[0]) && SUBS[canon(q[0])]) { var u = SUBS[canon(q[0])].find(function (x) { return S.pantry.includes(x); }); if (u) notes.push(u + " used for " + q[0]); } });
  if (it.optMiss.length) notes.push("Optional, skip if you lack: " + it.optMiss.map(title).join(", "));
  return '<article style="--i:' + Math.min(i, 10) + '" class="dish' + (best ? " best" : "") + (near ? " near" : "") + '">' +
    '<div class="tile" data-photo="' + r.id + '">' + dishPlaceholder() + photoImg(r) + '</div>' +
    '<div><h3>' + esc(r.name) + (best ? '<span class="tag">Best match</span>' : '') + (r.gen ? '<span class="tag unv" title="A generated combination. Not a tested recipe.">Auto-suggested</span>' : '') + '</h3>' +
    '<div class="meta">' + metaHtml(r) + '</div>' +
    '<div class="chips">' + chips + '</div><p class="hint">' + esc(why) + '</p><p class="hint">' + esc(notes.join(" · ")) + '</p></div>' +
    '<div class="go">' + (near ? '<button class="btn sm" data-act="cook" data-id="' + r.id + '">View recipe</button>' : '<button class="btn primary sm" data-act="cook" data-id="' + r.id + '">Cook' + ic("arrow") + '</button>') + '</div></article>';
}
