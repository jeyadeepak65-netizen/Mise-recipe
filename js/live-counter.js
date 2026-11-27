"use strict";
/* Live dish counter + "unlock" suggestions */

/* ---------- Live dish counter + "unlock" suggestions ---------- */
var liveShown = 0, liveTimer = 0, audioCtx = null;
var reduceMotion = function () { return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; };
function buzz(p) { try { if (navigator.vibrate && !reduceMotion()) navigator.vibrate(p); } catch (e) {} }
function liveScan() {
  var ready = [], unlock = {};
  if (!S.pantry.length) return { ready: ready, unlock: [] };
  RECIPES.forEach(function (r) {
    if (!(S.meal === "any" || r.meals.indexOf(S.meal) > -1) || (S.maxTime && etime(r) > S.maxTime) || (S.meal === "quick" && etime(r) > 15)) return;
    var it = assess(r);
    if (!it.miss.length) { if (it.used.length) ready.push(it); }
    else if (it.miss.length === 1 && it.have.length) { var k = canon(it.miss[0]); unlock[k] = (unlock[k] || 0) + 1; }
  });
  ready.sort(function (a, b) { return b.used.length - a.used.length || b.optHave.length - a.optHave.length || etime(a.r) - etime(b.r); });
  ready = matchList();
  var list = Object.keys(unlock).filter(function (k) { return CATALOG.indexOf(k) > -1 && S.pantry.indexOf(k) === -1 && !isBasic(k); })
    .sort(function (a, b) { return unlock[b] - unlock[a]; }).slice(0, 3).map(function (k) { return [k, unlock[k]]; });
  return { ready: ready, unlock: list };
}
function thumbHtml(r) {
  var i = FOOD_MAP[r.id];
  return '<span class="thumb" title="' + esc(r.name) + '">' + (i === undefined ? heroSvg(r) : imgTag(EMBEDDED_FOOD[i], true)) + '</span>';
}
function liveHtml() {
  if (!S.pantry.length) return '<div class="live"><div class="live-top"><div class="live-l"><b>See dishes appear as you add</b>Pick a few ingredients below, or start with an example.</div></div><button type="button" class="btn" data-act="example">' + ic("plus") + 'Try an example</button></div>';
  var L = liveScan(), n = L.ready.length;
  return '<div class="live" aria-live="polite"><div class="live-top"><div class="live-n" id="liveN" data-n="' + n + '">' + n + '</div><div class="live-l"><b>' + (n === 1 ? "dish" : "dishes") + ' you can cook now</b>' + (n ? "Matches your ingredients, meal and time." : "Add a main ingredient to get started.") + '</div><div class="thumbs">' + L.ready.slice(0, 3).map(function (it) { return thumbHtml(it.r); }).join("") + '</div></div>' +
    (L.unlock.length ? '<div class="unlock"><span>Unlock more:</span>' + L.unlock.map(function (u) { return '<button type="button" class="chip sug" data-act="quick" data-k="' + esc(u[0]) + '">+ ' + esc(title(u[0])) + '<em>+' + u[1] + '</em></button>'; }).join("") + '</div>' : '') + '</div>';
}
function countTo(el, to) {
  var from = liveShown; liveShown = to;
  if (reduceMotion() || from === to) { el.textContent = to; return; }
  el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
  var t0 = performance.now(), dur = 420;
  (function step(t) { var k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
}
function refreshLive() {
  var box = $("liveBox"); if (!box) return;
  clearTimeout(liveTimer);
  liveTimer = setTimeout(function () {
    var box2 = $("liveBox"); if (!box2) return;
    var before = liveShown; box2.innerHTML = liveHtml();
    var el = $("liveN"); if (el) { var to = +el.dataset.n; el.textContent = before; liveShown = before; countTo(el, to); } else liveShown = 0;
  }, 90);
}
