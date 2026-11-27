"use strict";
/* Events */

/* ---------- Events ---------- */
document.addEventListener("click", function (e) {
  var t = e.target.closest("[data-act]");
  if (!t) return;
  var a = t.getAttribute("data-act");
  if (a === "staples") { COMMON.forEach(function (c) { if (S.pantry.indexOf(c) === -1) S.pantry.push(c); }); invalidate(); refreshIngredients(); }
  else if (a === "quick") { addIngredient(t.getAttribute("data-k")); var qi = $("q"); if (qi) { qi.value = ""; } refreshIngredients(); }
  else if (a === "theme") { var nt = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"; applyTheme(nt); try { localStorage.setItem("mise-theme", nt); } catch (err) {} }
  else if (a === "remove") { S.pantry = S.pantry.filter(function (p) { return p !== t.getAttribute("data-k"); }); invalidate(); refreshIngredients(); }
  else if(a==="people"){S.people=+t.dataset.n;invalidate();render();}
  else if (a === "meal") { S.meal = t.getAttribute("data-id"); invalidate(); render(); }
  else if (a === "time") { S.maxTime = +t.getAttribute("data-t"); invalidate(); render(); }
  else if (a === "find") { if (canGo()) { evaluate(); S.online = { status: "loading", list: [] }; go("results"); fetchOnline(); } }
  else if (a === "goto") { var v = t.getAttribute("data-v"); if (v === "results" && !S.results || v === "cook" && !S.recipe) return; go(v); }
  else if(a==='more'){S.limit=(S.limit||24)+24;render();}
  else if(a==='focus'){S.focus=t.dataset.k;render();}
  else if(a==='surprise'){let list=choices();if(!list.length)return;let pool=list.filter(it=>it.r.id!==S.lastPick);if(!pool.length)pool=list;S.recipe=withPrep(pool[Math.floor(Math.random()*pool.length)].r);S.lastPick=S.recipe.id;stopTimer();S.checked={};S.amounts={};S.done=S.recipe.steps.map(()=>false);go('cook');}
  else if (a === "cook") { let selected=find(t.getAttribute("data-id"));if(!eligible(selected))return;stopTimer(); S.recipe = withPrep(selected); S.checked={}; S.amounts={}; S.done = S.recipe.steps.map(function () { return false; }); go("cook"); }
  else if (a === "done") { var i = +t.getAttribute("data-i"); S.done[i] = !S.done[i]; if (S.done[i]) { stopTimer(i); buzz(10); } render(); if (S.done.length && S.done.every(Boolean)) { celebrate(); showFinish(); } }
  else if (a === "cooked") { S.done = S.recipe.steps.map(function (_, k) { stopTimer(k); return true; }); render(); celebrate(); showFinish(); }
  else if (a === "timer") { unlockAudio(); toggleTimer(+t.getAttribute("data-i")); }
  else if(a==="retry") fetchOnline();
  else if(a==="heroTry"){["rice","cabbage","mushrooms"].forEach(function(k){addIngredient(k);});refreshIngredients();buzz(12);svScroll("#liveBox");}
  else if(a==="heroToss"){svToss(t);}
  else if(a==="heroStart"){svScroll("#q",true);}
  else if(a==="example"){["rice","cabbage","mushrooms"].forEach(function(k){addIngredient(k);});refreshIngredients();buzz(12);}
  else if(a==="fopen"){openFocus();}
  else if(a==="fclose"){closeFocus();}
  else if(a==="fnext"){focusMove(1);}
  else if(a==="fprev"){focusMove(-1);}
  else if(a==="timerreset"){stopTimer(+t.dataset.i);render();}
  else if (a === "reset") { invalidate(); stopTimer(); closeFocus(); S = { view: "inputs", pantry: [], meal: "any", maxTime: 0, query: "", results: null, recipe: null, done: [], checked: {}, timer: null, online: { status: "idle", list: [] }, onlineMap: {}, photos: S.photos,people:2,amounts:{},timers:{} }; render(); window.scrollTo(0, 0); }
});

document.addEventListener("change", function (e) {
  var t = e.target;
  if (t.getAttribute && t.getAttribute("data-act") === "tick") { S.checked[S.recipe.id + t.getAttribute("data-i")] = t.checked; save(); }
});

document.addEventListener("input", function (e) {
  if(e.target.hasAttribute("data-qty")){let i=+e.target.dataset.qty,v=e.target.value;S.amounts[i]=v;let a=quantity(S.recipe.req[i],S.recipe);$("qty-"+i).textContent=qtyStatus(a,v);save();}
  if (e.target.id === "q") { S.query = e.target.value; var g = $("sugBox"); if (g) g.innerHTML = sugHtml(); }
});

document.addEventListener("submit", function (e) {
  if (e.target.getAttribute("data-form") !== "add") return;
  e.preventDefault();
  submitAdd();
});

function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  var b = $("themeBtn");
  if (b) {
    b.innerHTML = ic(t === "dark" ? "sun" : "moon") + '<span class="lbl">' + (t === "dark" ? "Light" : "Dark") + '</span>';
    b.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
}
applyTheme(document.documentElement.getAttribute("data-theme") || "light");
