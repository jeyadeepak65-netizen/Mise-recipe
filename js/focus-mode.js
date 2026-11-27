"use strict";
/* Focus mode: one step at a time, swipe to move */

/* ---------- Focus mode: one step at a time, swipe to move ---------- */
function focusEl() { var f = $("focusmount"); if (!f) { f = document.createElement("div"); f.id = "focusmount"; document.body.appendChild(f); } return f; }
function openFocus(i) {
  if (!S.recipe) return;
  var first = S.done.indexOf(false); S.fo = i != null ? i : (first < 0 ? 0 : first); S.fdir = "";
  unlockAudio(); keepAwake(true); document.body.style.overflow = "hidden"; renderFocus(); var b = focusEl().querySelector("[data-act=fclose]"); if (b) b.focus();
}
function closeFocus() { S.fo = null; keepAwake(false); document.body.style.overflow = ""; var f = $("focusmount"); if (f) f.innerHTML = ""; }
function renderFocus() {
  if (S.fo == null) return;
  if (!S.recipe) { closeFocus(); return; }
  var r = S.recipe, i = S.fo, st = r.steps[i], total = r.steps.length, run = S.timers[i], last = i === total - 1;
  var dots = r.steps.map(function (_, k) { return '<i class="' + (S.done[k] ? "on " : "") + (k === i ? "cur" : "") + '"></i>'; }).join("");
  focusEl().innerHTML = '<div class="focus" role="dialog" aria-modal="true" aria-label="Step by step cooking: ' + esc(r.name) + '"><div class="f-top"><button class="btn sm" data-act="fclose" aria-label="Close step by step mode">' + ic("x") + '</button><div class="f-dots" aria-hidden="true">' + dots + '</div><div class="f-count">' + (i + 1) + ' / ' + total + '</div></div>' +
    '<div class="f-body" id="fbody"><div class="f-card ' + (S.fdir || "") + '">' + stepVisual(r, i) + '<h2>' + esc(st[0]) + '</h2><p>' + esc(st[1]) + '</p>' + (st[4] ? '<div class="cue">' + ic("eye") + esc(st[4]) + '</div>' : '') +
    (st[2] ? '<div class="f-timer"><button class="btn" data-act="timer" data-i="' + i + '">' + ic(run && run.end ? "pause" : "play") + '<span class="timer-num" data-timer="' + i + '">' + fmt(run ? remaining(i) : st[2] * 60) + '</span></button>' + (run ? '<button class="btn" data-act="timerreset" data-i="' + i + '">Reset</button>' : '') + '</div>' : '') +
    '<p class="f-hint">Swipe or use the arrow keys to move between steps</p></div></div>' +
    '<div class="f-nav"><button class="btn" data-act="fprev"' + (i === 0 ? " disabled" : "") + '>' + ic("back") + 'Back</button><button class="btn primary" data-act="fnext">' + (last ? "Finish" : "Done, next step") + ic(last ? "check" : "arrow") + '</button></div></div>';
  S.fdir = "";
}
function focusMove(d) {
  if (S.fo == null || !S.recipe) return;
  var total = S.recipe.steps.length;
  if (d > 0) {
    S.done[S.fo] = true; stopTimer(S.fo);
    if (S.fo === total - 1) { var all = S.done.every(Boolean); closeFocus(); render(); if (all) { celebrate(); render(); } return; }
    S.fo++; S.fdir = "next"; buzz(10);
  } else if (S.fo > 0) { S.fo--; S.fdir = "prev"; }
  save(); render();
}
(function () {
  var x0 = 0, y0 = 0, on = false;
  document.addEventListener("touchstart", function (e) { if (S.fo == null || !e.target.closest(".f-body")) return; var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; on = true; }, { passive: true });
  document.addEventListener("touchend", function (e) { if (!on) return; on = false; var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) focusMove(dx < 0 ? 1 : -1); }, { passive: true });
  document.addEventListener("keydown", function (e) { if (S.fo == null) return; if (e.key === "Escape") closeFocus(); else if (e.key === "ArrowRight") focusMove(1); else if (e.key === "ArrowLeft") focusMove(-1); });
})();


function render(keepFocus) {
  tracker();
  var app = $("app");
  app.innerHTML = (S.view === "inputs" ? viewInputs() : S.view === "results" ? viewResults() : viewCook()) + assumption(); save();
  bar();
  if (S.view === "results" && S.results) loadPhotos(choices().map(function (it) { return it.r; }));
  if (S.view === "cook" && S.recipe) loadPhotos([S.recipe]);
  if (S.fo != null) renderFocus();
  if (S.view === "inputs") { var ln = $("liveN"); if (ln) liveShown = +ln.dataset.n; else liveShown = 0; }
  if (keepFocus && S.view === "inputs") {
    var q = $("q"); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
  }
}

function go(v) {
  var run = function () { S.view = v; render(); window.scrollTo(0, 0); };
  if (document.startViewTransition && !reduceMotion()) { try { document.startViewTransition(run); return; } catch (e) {} }
  run();
  var app = $("app"); if (app && !reduceMotion()) { app.classList.remove("enter"); void app.offsetWidth; app.classList.add("enter"); }
}
