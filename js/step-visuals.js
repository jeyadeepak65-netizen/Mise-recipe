"use strict";
/* Step illustrations: vessel, ingredients, tool, heat, timer */

/* ---------- Step illustrations: vessel, ingredients, tool, heat, timer ---------- */
function fxSvg(fx, rnd, id) {
  var o = "", sh = ' filter="url(#' + id + 's)"';
  if (fx.lid) o += '<g' + sh + '><circle cx="120" cy="75" r="60" fill="#C9D3D8" fill-opacity=".82" stroke="#8F989D" stroke-width="2"/><circle cx="120" cy="75" r="48" fill="none" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="2"/><circle cx="120" cy="75" r="7" fill="#5B656A"/><ellipse cx="100" cy="52" rx="16" ry="6" fill="#FFFFFF" fill-opacity=".5" transform="rotate(-30 100 52)"/></g>';
  if (fx.steam) o += [92, 120, 148].map(function (x, k) { return '<path d="M' + x + ' ' + (82 - k * 4) + ' q-8 -10 0 -20 t0 -20 t0 -16" fill="none" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="3.4" stroke-linecap="round"/>'; }).join("");
  if (fx.tool === "knife") o += '<g' + sh + ' transform="rotate(-24 150 98)"><path d="M92 92 L168 88 Q178 90 178 95 L178 99 L92 102 Z" fill="#E4E8EB" stroke="#98A1A6" stroke-width="1.4"/><path d="M96 98 L170 95" stroke="#FFFFFF" stroke-width="1.6" opacity=".8"/><rect x="176" y="90" width="44" height="12" rx="6" fill="#5E3F25"/><circle cx="188" cy="96" r="1.6" fill="#D8C9A6"/><circle cx="204" cy="96" r="1.6" fill="#D8C9A6"/></g>';
  if (fx.tool === "spoon") o += '<g' + sh + ' transform="rotate(-28 150 100)"><rect x="132" y="96" width="92" height="8" rx="4" fill="#B98A57"/><ellipse cx="128" cy="100" rx="19" ry="11" fill="#C99B66" stroke="#9C6F3F" stroke-width="1.2"/><ellipse cx="124" cy="98" rx="9" ry="4" fill="#E0B988" opacity=".7"/></g><path d="M64 50 q14 -18 40 -10" fill="none" stroke="#FFFFFF" stroke-opacity=".75" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="1 6"/>';
  if (fx.sprinkle) { for (var i = 0; i < 16; i++) { var x = 150 + rnd() * 46, y = 14 + rnd() * 46; o += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (1 + rnd() * 1.1).toFixed(1) + '" fill="' + (i % 3 ? "#FFFFFF" : "#3A3330") + '" stroke="#00000022" stroke-width=".3"/>'; } o += '<path d="M168 8 l-8 14 M184 6 l-6 12" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="1.4" stroke-linecap="round"/>'; }
  if (fx.heat) {
    o += '<g><rect x="8" y="112" width="' + (14 + fx.heat * 15) + '" height="30" rx="15" fill="#24292B" fill-opacity=".88"/>';
    for (var f = 0; f < fx.heat; f++) { var fx0 = 24 + f * 15; o += '<g transform="translate(' + fx0 + ' 127)"><path d="M0 -9 C6 -3 7 3 0 8 C-7 3 -6 -3 0 -9Z" fill="#F08A24"/><path d="M0 -3 C3 0 3 3 0 6 C-3 3 -3 0 0 -3Z" fill="#FFD966"/></g>'; }
    o += '</g>';
  }
  if (fx.mins) { var bw = Math.round(34 + (String(fx.mins).length + 4) * 7.4), bx = 232 - bw; o += '<g><rect x="' + bx + '" y="116" width="' + bw + '" height="26" rx="13" fill="#244C3A" fill-opacity=".92"/><circle cx="' + (bx + 15) + '" cy="129" r="6.4" fill="none" stroke="#FFFFFF" stroke-width="1.6"/><path d="M' + (bx + 15) + ' 125.5 v3.8 l3 1.8" stroke="#FFFFFF" stroke-width="1.5" fill="none" stroke-linecap="round"/><text x="' + (bx + 26) + '" y="133.5" fill="#FFFFFF" font-family="DM Sans,Arial,sans-serif" font-size="12" font-weight="700">' + fx.mins + ' min</text></g>'; }
  return o;
}
var STEMX = { bellpepper: /bell pepper|capsicum/, oil: /\boil\b/ };
function stepVessel(t) {
  var heat = /heat|cook|fry|sauté|saute|sear|melt|warm|soften|toast|caramelis|brown|crisp|simmer|boil|steam/.test(t);
  if (/\bpot\b|boil|simmer|steam/.test(t) && !/\bpan\b|skillet|frying/.test(t)) return "pot";
  if (heat) return "pan";
  if (/\b(serve|plate|enjoy|assemble|spread|layer|spoon over|garnish)\b/.test(t)) return "plate";
  if (/\b(chop|cut|slice|dice|shred|peel|mince|grate|trim|deseed|break into|wash|rinse|drain|pat |halve|scoop)\b/.test(t)) return "board";
  if (/\b(mix|whisk|beat|combine|marinat|mash|fold|stir|toss|chill|rest|cool|season|coat)\b/.test(t)) return "bowl";
  return "pan";
}
function stepMentions(r, t) {
  var out = [], seen = {}, main = [];
  r.req.forEach(function (q) {
    if (isBasic(q[0])) return;
    var k = itemKey(q[0]);
    if (seen[k]) return; seen[k] = 1; main.push(k);
    var re = STEMX[k];
    if (!re) {
      var ws = canon(q[0]).replace(/\(.*?\)/g, "").split(" ").map(function (w) { return w.replace(/(es|s)$/, ""); }).filter(function (w) { return w.length > 2 && !/^(black|red|green|sweet|cooked|fresh|ground|seed|powder|leaf|leave)$/.test(w); });
      re = ws.length ? new RegExp("\\b(" + ws.join("|") + ")") : null;
    }
    if (re && re.test(t)) out.push(k);
  });
  if (/everything|the vegetables|the filling|all the|together/.test(t) && !out.length) out = main.filter(function (k) { return !/^(turmeric|cumin|mustard|masala|coriander|sugar|flour|tea)$/.test(k); }).slice(0, 3);
  return out;
}
function stepInfo(r, i) {
  var st = r.steps[i], t = (st[0] + " " + st[1]).toLowerCase(), vessel = stepVessel(t), spec = st[3];
  var heatWord = /heat|cook|fry|sauté|saute|sear|melt|toast|boil|simmer|steam|warm|soften/.test(t) && (vessel === "pan" || vessel === "pot");
  var heat = !heatWord ? 0 : /high heat|boil|sear|on high/.test(t) ? 3 : /low heat|simmer|gently|cover/.test(t) ? 1 : 2;
  var fx = { heat: heat, mins: st[2] || 0, lid: /\bcover\b|\blid\b/.test(t) && vessel !== "bowl", sprinkle: /season|sprinkle|scatter|dust|garnish|pinch/.test(t) };
  fx.tool = vessel === "board" ? (/chop|cut|slice|dice|shred|peel|mince|trim|deseed|halve/.test(t) ? "knife" : "") : (vessel !== "plate" && /stir|toss|cook|fry|sauté|saute|add|mash|mix|whisk|beat|fold|combine|turn|flip|sear|soften|break up|coat|caramelis/.test(t) ? "spoon" : "");
  fx.steam = (vessel === "pot" && heat) || (vessel === "pan" && /cover|boil|steam/.test(t)) || (vessel === "plate" && /hot|warm/.test(t));
  var items = [];
  if (!spec) {
    var set = {}, order = [], fam = vessel === "plate" ? "any" : vessel;
    for (var j = 0; j <= i; j++) {
      var tj = (r.steps[j][0] + " " + r.steps[j][1]).toLowerCase(), vj = stepVessel(tj);
      if (j === i || (vj === fam && fam !== "board") || (fam === "any" && vj !== "board")) stepMentions(r, tj).forEach(function (k) { if (!set[k]) { set[k] = 1; order.push(k); } });
    }
    if (!order.length) { var core = coreOf(r).slice(0, 2); core.forEach(function (q) { var k = itemKey(q[0]); if (!set[k]) { set[k] = 1; order.push(k); } }); }
    var CLS = function (k) { return /^(turmeric|cumin|mustard|masala|coriander|sugar|flour|tea|currylf|herb)$/.test(k) ? 2 : /^(garlic|chili|ginger|onion|lemon)$/.test(k) ? 1 : 0; };
    order = order.map(function (k, n) { return [k, n]; }).sort(function (x, y) { return CLS(x[0]) - CLS(y[0]) || x[1] - y[1]; }).map(function (x) { return x[0]; });
    var earlier = r.steps.slice(0, i).some(function (x) { return /golden|crisp|brown|sear|toast/.test((x[0] + " " + x[1]).toLowerCase()); });
    var state = vessel === "board" ? "raw" : /golden|brown|crisp|sear|char|toast|caramel/.test(t) || (vessel === "plate" && earlier) ? "golden" : vessel === "bowl" && !/cooked|cooled|warm|hot|tender/.test(t) ? "raw" : "soft";
    var tk = [];
    if (vessel === "pot" && /water|boil|simmer|soup|steam/.test(t)) tk.push(/soup/.test(r.name.toLowerCase()) && /simmer/.test(t) ? "soup:" + (SOUPCOL[order[0]] || "E7D9A8") : "water");
    if (vessel === "pan" && /oil|fry|sauté|saute|heat|sear|toast/.test(t)) tk.push("oil");
    order.slice(0, 4).forEach(function (k) { var stt = k === "egg" ? (state === "raw" ? "raw" : state === "golden" ? "golden" : "soft") : (k === "bread" ? (state === "golden" ? "toasted" : "raw") : state); tk.push(k + ":" + stt); });
    spec = vessel + "|" + tk.join(",");
    items = order.slice(0, 4);
  } else {
    vessel = spec.split("|")[0];
    items = (spec.split("|")[1] || "").split(",").map(function (x) { return x.split(":")[0]; }).filter(function (k) { return k && k !== "oil" && k !== "water"; });
  }
  var VN = { board: "On the board", pan: "In the pan", pot: "In the pot", bowl: "In the bowl", plate: "On the plate" };
  var nm = items.map(function (k) { var q = r.req.filter(function (q) { return itemKey(q[0]) === k; })[0]; return q ? title(canon(q[0])) : ""; }).filter(Boolean).filter(function (x, p, a) { return a.indexOf(x) === p; });
  return { spec: spec, fx: fx, vessel: vessel, cap: { where: VN[vessel] || "", heat: heat ? ["", "Low heat", "Medium heat", "High heat"][heat] : "", items: nm.join(", ") } };
}
function stepVisual(r, i) {
  var inf = stepInfo(r, i), c = inf.cap;
  return '<figure class="step-art">' + sceneOf(inf.spec, r.id + i, { dense: true, fx: inf.fx }).replace('class=""', 'class="stepsvg" role="img" aria-label="' + esc(c.where + (c.items ? ": " + c.items : "")) + '"').replace('aria-hidden="true"', "") +
    '<figcaption><b>' + esc(c.where) + '</b>' + (c.heat ? '<span class="hot">' + esc(c.heat) + '</span>' : '') + (c.items ? '<span>' + esc(c.items) + '</span>' : '') + '</figcaption></figure>';
}

function quantityPanel(r){if(!r.serves)return '<p class="hint">Serving yield unknown; quantities cannot be scaled or verified.</p>';return '<details class="api"><summary>Optional: check ingredient quantities for '+S.people+' people</summary><div class="apibody">'+r.req.map((q,i)=>{let a=quantity(q,r),v=S.amounts[i];if(!a)return '<p>'+esc(q[0])+': verify manually ('+esc(q[1])+')</p>';return '<label class="qtyrow"><span>'+esc(title(q[0]))+' · need '+esc(scaled(q,r))+'</span><input type="number" min="0" step="any" data-qty="'+i+'" aria-label="Available '+esc(q[0])+' in same units" placeholder="Available" value="'+esc(v??'')+'"><small id="qty-'+i+'">'+qtyStatus(a,v)+'</small></label>';}).join('')+'<p class="hint">Enter amounts in the displayed units. Blank means unknown. Check assumed staples separately.</p></div></details>';}
function qtyStatus(a,v){return v===undefined||v===''?'Not checked':Number(v)>=a.n?'Enough':'Short by '+Math.round((a.n-Number(v))*1000)/1000;}
function viewCook() {
  var r = S.recipe, total = r.steps.length, n = S.done.filter(Boolean).length;
  var missing = r.req.filter(function (q) { return !hasIng(q[0]); }).map(function (q) { return q[0]; });
  var h = '<button class="ghost backrow" data-act="goto" data-v="results">' + ic("back") + 'Dishes</button>';
  h += '<div class="cook-head"><div><div class="eyebrow">LET’S COOK</div><h1>' + esc(r.name) + '</h1><div class="meta">' + metaHtml(r) +
       (missing.length ? '<span class="chip small miss">Needs ' + esc(missing.map(title).join(", ")) + '</span>' : '<span class="tag">All on hand</span>') + '</div></div></div>';
  if (r.gen) h += '<p class="hint trust">Auto-suggested dish: a generated combination, not a tested recipe. Times and amounts are estimates, so taste and adjust as you go.</p>';
  if (r.safety) h += '<div class="safety"><b>Food safety</b>' + r.safety.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>';
  h += '<div class="cook-actions"><button class="btn primary" data-act="fopen">' + ic("play") + 'Step-by-step mode</button></div>'; h += swapsHtml(r); h += quantityPanel(r); h += '<div class="cook-grid"><aside class="panel sticky"><div class="label"><span>Ingredients</span></div>' + r.req.map(function (q, i) {
    return '<label class="check"><input type="checkbox" data-act="tick" data-i="' + i + '"' + (S.checked[r.id + i] ? " checked" : "") + '><span class="box">' + ic("check") + '</span><span class="t"><b>' + esc(q[0]) + '</b><small>' + esc(scaled(q,r)) + '</small></span></label>';
  }).join("") + '<div class="label" style="margin:22px 0 10px"><span>Finished</span></div><div class="pic" data-photo="' + r.id + '">' + dishPlaceholder() + photoImg(r) + '</div></aside><section>' +
    '<div class="label"><span>Steps</span><span>' + n + ' / ' + total + '</span></div><div class="progress"><i style="width:' + (n / total * 100) + '%"></i></div><div class="steps">' +
    r.steps.map(function (s, i) {
      var run = S.timers[i];
      return '<div class="step' + (S.done[i] ? " done" : "") + '"><div class="n">' + (S.done[i] ? ic("check") : i + 1) + '</div><div class="sbody">' + stepVisual(r, i) + '<div class="stext"><h4>' + esc(s[0]) + '</h4><p>' + esc(s[1]) + '</p>' + (s[4] ? '<div class="cue">' + ic("eye") + esc(s[4]) + '</div>' : '') + '<div class="acts">' +
        (s[2] ? '<button class="btn sm" data-act="timer" data-i="' + i + '">' + ic(run && run.end ? "pause" : "play") + '<span class="timer-num" data-timer="' + i + '">' + fmt(run ? remaining(i) : s[2] * 60) + '</span></button>' + (run ? '<button class="btn sm" data-act="timerreset" data-i="' + i + '">Reset timer</button>' : '') : '') +
        '<button class="btn sm' + (S.done[i] ? "" : " primary") + '" data-act="done" data-i="' + i + '">' + (S.done[i] ? "Undo" : "Mark done") + '</button></div></div></div></div>';
    }).join("") + '</div>' +
    finishHtml(r, n, total) +
    '</section></div>';
  return h;
}

function bar() {
  var m = $("barmount");
  if (S.view !== "inputs") { m.innerHTML = ""; return; }
  m.innerHTML = '<div class="bar"><div class="wrap"><div class="sum">' +
    '<span><b>' + S.pantry.length + '</b> ' + (S.pantry.length === 1 ? 'ingredient' : 'ingredients') + '</span>' +
    '<span class="' + (S.meal ? "" : "todo") + '">' + (S.meal ? "<b>" + mealName(S.meal) + "</b>" : "Pick a meal") + '</span>' +
    '<span class="opt">' + (S.maxTime ? "<b>≤ " + S.maxTime + "</b> min" : "Any time") + '</span></div>' +
    '<button class="btn primary" data-act="find"' + (canGo() ? "" : " disabled") + '>Find dishes' + ic("arrow") + '</button></div></div>';
}

function $(id) { return document.getElementById(id); }
