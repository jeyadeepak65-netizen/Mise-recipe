"use strict";
/* Photos + online recipes */

/* ---------- Photos + online recipes ---------- */
function dishPlaceholder(){return '<div class="dish-placeholder">'+ic("plate")+'</div>';}
function imgTag(u,illustrative){return '<img class="ph" src="'+esc(u)+'" alt="'+(illustrative?'AI-generated serving suggestion':'Recipe photo')+'" loading="lazy" onerror="this.remove()">'+(illustrative?'<span class="food-credit">Serving suggestion · AI image</span>':'');}
function photoImg(r){if(r.online)return r.img?imgTag(r.img,false):'';var i=FOOD_MAP[r.id];return i===undefined?heroSvg(r)+'<span class="food-credit">Illustration</span>':imgTag(EMBEDDED_FOOD[i],true);}
function loadPhotos(list){}

var BASICS = ["salt","sea salt","pepper","black pepper","ground black pepper","ground pepper","water","cold water","hot water","warm water","boiling water","cooking oil","oil","vegetable oil"];
var SKIP_SEED = ["salt","black pepper","sugar","cooking oil","olive oil","ghee"];
var DBALIAS = { chili: ["chilli","green chilli","red chilli"], yogurt: ["yoghurt","greek yogurt"], tomatoes: ["tomato"], "chicken breast": ["chicken breast","chicken"], "bell pepper": ["green pepper","red pepper","yellow pepper"], potatoes: ["potato"], "coriander leaves": ["coriander","cilantro"], "cumin seeds": ["cumin"], "red chili powder": ["chili powder","paprika"], flour: ["plain flour","flour"], "mustard seeds": ["mustard seeds","mustard"], lentils: ["lentils","red lentils","green lentils"], besan: ["gram flour"], tea: ["tea"], "garam masala": ["garam masala"], eggs: ["eggs","egg"], beans: ["kidney beans","black beans","beans"], tortilla: ["tortillas","flour tortilla"] };
var tok = 0, ingIdx = null;

function hasIng(n) { return owned(n); }
function isBasic(n) { return BASICS.includes(n.toLowerCase().trim()); }
var controller=null, failures=[];
async function getJSON(u) { const signal=(controller||new AbortController()).signal; const local=new AbortController(); const abort=()=>local.abort(); signal.addEventListener('abort',abort,{once:true}); const timeout=setTimeout(abort,10000); try { if(signal.aborted) throw Error('Cancelled'); const r=await fetch(u,{signal:local.signal}); if(!r.ok){const e=Error('HTTP '+r.status);e.status=r.status;throw e;} return await r.json(); } catch(e){if(!signal.aborted) failures.push(e);throw e;} finally {clearTimeout(timeout);signal.removeEventListener('abort',abort);} }
async function pool(items,fn){const out=[];for(let i=0;i<items.length;i+=4) out.push(...await Promise.all(items.slice(i,i+4).map(fn)));return out;}
function assumption(){return '<p class="hint">Salt, black pepper, water and cooking oil are assumed available. Onion, garlic, spices and other flavourings are marked optional. If a dish needs cooked rice or lentils, we add a step to cook them. Quantities are not verified.</p>';}

function buildSteps(text, req) {
  text = text || "";
  var parts = text.split(/\r?\n+/).map(function (x) { return x.trim().replace(/^\d+[.)]\s*/, ""); })
    .filter(function (x) { return x.length > 3 && !/^step\s*\d+\s*[:.\-]?$/i.test(x); });
  if (parts.length < 3) {
    var sent = text.replace(/\s+/g, " ").match(/[^.!?]+[.!?]+/g) || (text ? [text] : []);
    parts = [];
    for (var i = 0; i < sent.length; i += 2) parts.push(sent.slice(i, i + 2).join(" ").trim());
  }
  if (text.trim().length < 40 || !parts.length) return [];
  return parts.map(function (t, i) {
    var low = t.toLowerCase(), ings = [];
    (req || []).forEach(function (q) {
      var lw = q[0].split(" ").pop(), stem = lw.length > 4 ? lw.slice(0, -1) : lw;
      if (stem.length >= 3 && low.indexOf(stem) > -1 && ings.length < 4 && q[3]) ings.push({ n: q[0], img: q[3] });
    });
    var m = low.match(/(\d+)(?:\s*(?:-|to)\s*\d+)?\s*(hours?|hrs?|minutes?|mins?)/), mins = 0;
    if (m) { mins = +m[1] * (/^h/.test(m[2]) ? 60 : 1); if (mins > 180) mins = 0; }
    return ["Step " + (i + 1), t, mins, null, "", ings];
  });
}

function getIndex() {
  if (ingIdx) return ingIdx;
  ingIdx = getJSON(mealUrl("list.php?i=list")).then(function (d) { return (d.meals || []).map(function (m) { return m.strIngredient; }); }).catch(function () { ingIdx = null; return []; });
  return ingIdx;
}
function matchIdx(p,idx){return idx.filter(n=>canon(n)===canon(p)).slice(0,3);}

function mealOk(cat) {
  if(S.meal==="any") return true;
  if (S.meal === "breakfast") return ["Breakfast","Starter","Side","Vegetarian","Vegan","Miscellaneous"].indexOf(cat) > -1;
  if (S.meal === "quick") return cat !== "Dessert";
  return cat !== "Breakfast" && cat !== "Dessert";
}
function eligible(r) {return !!r && Array.isArray(r.req) && r.req.length>0 && !assess(r).miss.length && (r.online ? !S.maxTime && S.meal!=="quick" : (S.meal==="any" || r.meals.includes(S.meal)) && (!S.maxTime || etime(r)<=S.maxTime) && (S.meal!=="quick" || etime(r)<=15));}
function family(r){return r.name.toLowerCase().replace(/[^a-z0-9 ]/g," ").replace(/\bomelet\b/g,"omelette").replace(/\s+/g," ").trim();}
function distinct(items,excluded=[]){let seen=new Set(excluded.map(it=>family(it.r)));return items.filter(it=>{let k=family(it.r);if(seen.has(k))return false;seen.add(k);return true;});}
function focused(items){return S.focus?items.filter(it=>it.r.req.some(q=>canon(q[0])===S.focus)):items;}
function choices(){return tierTrim(distinct(focused(S.results.ready.concat(S.online.list||[])).filter(it=>eligible(it.r))));}
function score(r) { return assess(r); }
function mealdb() {
  var generation=tok;
  var seeds = S.pantry.filter(function (p) { return SKIP_SEED.indexOf(p) === -1; }).slice(0, 24);
  if (!seeds.length) return Promise.resolve([]);
  return getIndex().then(function (idx) {
    if(generation!==tok) return []; var qs = [];
    seeds.forEach(function (p) { matchIdx(p, idx).forEach(function (n) { qs.push([p, n]); }); });
    var fails = 0;
    return pool(qs,function (q) {
      return getJSON(mealUrl("filter.php?i=" + encodeURIComponent(q[1].replace(/ /g, "_")))).then(function (d) { return { p: q[0], list: d.meals || [] }; }).catch(function () { fails++; return { p: q[0], list: [] }; });
    }).then(function (res) {
      if(generation!==tok) return []; if (qs.length && fails === qs.length) throw new Error("offline");
      var seen = {};
      res.forEach(function (x) { x.list.forEach(function (m) { (seen[m.idMeal] = seen[m.idMeal] || {})[x.p] = 1; }); });
      var ids = Object.keys(seen).sort(function (a, b) { return Object.keys(seen[b]).length - Object.keys(seen[a]).length; }).slice(0, 100);
      return pool(ids,function (id) { return getJSON(mealUrl("lookup.php?i=" + id)).then(function (d) { return d.meals && d.meals[0]; }).catch(function () { return null; }); });
    });
  }).then(function (meals) {
    var out = []; if(generation!==tok) return out;
    meals.filter(Boolean).forEach(function (m) {
      if (!mealOk(m.strCategory || "")) return;
      var req = [];
      for (var i = 1; i <= 20; i++) {
        var n = (m["strIngredient" + i] || "").trim();
        if (n) req.push([canon(/\bcooked\b/i.test(m["strMeasure"+i]||"") && canon(n)==="rice" ? "cooked rice" : n), (m["strMeasure" + i] || "").trim(), n, "https://www.themealdb.com/images/ingredients/" + encodeURIComponent(n.toLowerCase().replace(/ /g, "_")) + ".png/small"]);
      }
      if (!req.length) return;
      var r = { id: "web-" + m.idMeal, online: true, name: m.strMeal, time: 0, serves: 0, note: [m.strCategory, m.strArea].filter(Boolean).join(" · "), img: m.strMealThumb ? m.strMealThumb + "/medium" : "", req: req };
      r.steps = buildSteps(m.strInstructions, req); if(r.steps.length<2) return;
      var sc = score(r);
      if (eligible(r) && !sc.miss.length) { S.onlineMap[r.id] = r; out.push(sc); }
    });
    return out;
  });
}

function fetchOnline(){
  if(!ONLINE_LOOKUP){ if(controller) controller.abort(); ++tok; S.online={status:'off',list:[]}; return; }
  if(controller) controller.abort(); controller=new AbortController(); ingIdx=null; failures=[]; var my=++tok;
  if(S.maxTime||S.meal==='quick'){S.online={status:'limited',list:[]};refreshOnline();return;}
  S.online={status:'loading',list:[]};refreshOnline();
  mealdb().then(all=>{if(my!==tok)return;all.sort((a,b)=>a.miss.length-b.miss.length||b.have.length-a.have.length);S.online={status:failures.length&&!all.length?'error':'done',list:all,msg:failures.length?'Some requests failed. Try again.':''};refreshOnline();}).catch(e=>{if(my!==tok)return;S.online={status:'error',list:[],msg:!navigator.onLine?'You are offline.':e.status===429?'Recipe source rate limit reached.':e.name==='AbortError'?'Request timed out.':'Recipe source unavailable. Check your connection.'};refreshOnline();});
}
function onlineHtml(){var o=S.online;if(!ONLINE_LOOKUP||o.status==='off')return '';var h='<div class="section-h">Online discovery</div>';if(o.status==='limited')return h+'<p class="hint">Online recipes have no verified cooking duration. Select Any time to include them (except Quick meals).</p>';if(o.status==='loading')return h+'<div role="status" class="list"><article class="dish skeleton"><div class="tile"></div><div><div class="skline"></div><div class="skline short"></div></div></article></div>';if(o.msg)h+='<p class="hint" role="status">'+esc(o.msg)+'</p><button class="btn sm" data-act="retry">Try again</button>';if(o.status==='error')return h;let list=choices().filter(it=>it.r.online);return h+(list.length?'<p class="hint">All listed ingredients match. Meal suitability is estimated; cooking time and servings are unknown.</p><div class="list">'+list.map(it=>dishCard(it,1,false)).join('')+'</div>':'<p class="hint">No additional distinct full matches found online.</p>');}
function refreshOnline(){if(S.view==='results')render();}
function viewResults(){let all=choices(),local=all.filter(it=>!it.r.online),total=focused(S.results.ready.concat(S.online.list||[])).filter(it=>eligible(it.r)).length;let h='<div class="eyebrow">YOUR PANTRY, YOUR POSSIBILITIES</div><h1>Cook what you have.</h1><p class="sub">Dishes you can cook with what you have. Optional extras are marked, and you can skip them.</p><p class="hint qnote">Quantities are not checked against what you have. Dishes marked Auto-suggested are generated combinations, not tested recipes.</p><div class="recap"><span class="chip">'+S.pantry.length+' ingredients</span><span class="chip">'+esc(mealName(S.meal))+'</span><button class="ghost" data-act="goto" data-v="inputs">Edit ingredients</button></div><section class="block"><div class="label">Use it up <span>Optional</span></div><p class="hint">Pick an ingredient you want to use first.</p><div class="chips"><button class="chip '+(!S.focus?'have':'sug')+'" data-act="focus" data-k="">Any ingredient</button>'+S.pantry.filter(p=>!isBasic(p)).map(p=>'<button class="chip '+(S.focus===p?'have':'sug')+'" data-act="focus" data-k="'+esc(p)+'">'+esc(title(p))+'</button>').join('')+'</div></section><section class="block"><div class="label">'+all.length+' distinct dishes <span>'+Math.max(0,total-all.length)+' duplicate names hidden</span></div><button class="btn primary" data-act="surprise" '+(!all.length?'disabled':'')+'>Pick a dish for me</button><p class="hint">Choose one of your eligible dishes when you cannot decide.</p></section>';if(local.length)h+='<div class="section-h">From your kitchen</div><div class="list">'+local.slice(0,S.limit||24).map((it,i)=>dishCard(it,i,false)).join('')+'</div>'+(local.length>(S.limit||24)?'<button class="btn" data-act="more" style="margin:14px 0 24px">Show '+Math.min(24,local.length-(S.limit||24))+' more dishes</button>':'');if(!all.length)h+='<div class="empty"><h3>'+(S.online.status==='loading'?'No local matches yet':'No full matches found')+'</h3><p>Try Any meal or a longer time limit to find more fully matched dishes. We never add missing ingredients.</p><button class="btn primary" data-act="goto" data-v="inputs">Edit ingredients</button></div>';return h+'<div id="onlineBox">'+onlineHtml()+'</div>';}

function fmt(sec) { var m = Math.floor(sec / 60), s = sec % 60; return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s; }
