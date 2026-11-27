"use strict";
/* Data audit: dedupe, status tags, quantity clean-up, food-safety notes */

/* ---------- Data audit: dedupe, status tags, quantity clean-up, food-safety notes ---------- */
var SAFETY = [
  [/^(chicken|chicken breast|chicken thigh)$/, "Cook chicken until no pink remains and the juices run clear (75 °C / 165 °F inside). Wash hands and board after touching raw chicken."],
  [/^(fish|salmon|prawns|shrimp)$/, "Cook fish or prawns until opaque and flaking (63 °C / 145 °F). Keep it chilled until you cook it."],
  [/^(eggs|egg)$/, "Cook eggs until the whites are set and the yolks are firm. Wash hands after cracking raw eggs."]
];
function auditData() {
  var seen = {}, out = [], dropped = [], bare = 0, tagged = 0;
  RECIPES.forEach(function (r) {
    var k = family(r);
    if (seen[k]) { dropped.push(r.id + " (duplicate of " + seen[k] + ")"); return; }
    seen[k] = r.id; out.push(r);
    r.status = r.gen ? "generated" : "curated";
    r.tier = (r.gen || /^simple-|^pantry-plus-/.test(r.id)) ? "basic" : "best";
    r.source = r.gen ? "Mise template (auto-generated, not tested)" : "Mise recipe (not independently verified)";
    r.req.forEach(function (q) { if (/^\d+$/.test((q[1] || "").trim())) { q[1] = q[1].trim() + " whole"; bare++; } });
    var notes = [];
    SAFETY.forEach(function (sf) { if (r.req.some(function (q) { return sf[0].test(q[0]); })) { notes.push(sf[1]); tagged++; } });
    if (notes.length) r.safety = notes;
  });
  RECIPES.length = 0; Array.prototype.push.apply(RECIPES, out);
  window.__audit = { best: out.filter(function (r) { return r.tier === "best"; }).length, basic: out.filter(function (r) { return r.tier === "basic"; }).length, dropped: dropped, bareFixed: bare, safetyTagged: tagged, generated: out.filter(function (r) { return r.gen; }).length, total: out.length };
}
/* Basic dishes appear only to fill the list when fewer than 6 best dishes match */
function tierTrim(items) {
  function best(it) { return it.r.tier === "best" || it.r.online; }
  var nb = items.filter(best).length; if (nb >= 6) return items.filter(best);
  var room = 6 - nb;
  return items.filter(function (it) { return best(it) || room-- > 0; });
}
function rankCmp(a, b) { return b.used.length - a.used.length || b.optHave.length - a.optHave.length || (a.r.tier === "best" || a.r.online ? 0 : 1) - (b.r.tier === "best" || b.r.online ? 0 : 1) || etime(a.r) - etime(b.r) || a.r.name.localeCompare(b.r.name); }
/* One matching path: the live counter and the results screen both use this list */
function matchList() {
  var ready = [];
  RECIPES.forEach(function (r) { if (!eligible(r)) return; var it = assess(r); if (it.used.length) ready.push(it); });
  ready.sort(rankCmp);
  return tierTrim(distinct(ready));
}

function evaluate() {
  var ready = [];
  RECIPES.forEach(function (r) { if (!eligible(r)) return; var it = assess(r); if (it.used.length) ready.push(it); });
  ready.sort(rankCmp);
  S.results = { ready: ready, near: [] };
}

function subCount(r){return r.req.filter(q=>!isBasic(q[0])&&!S.pantry.includes(canon(q[0]))&&owned(q[0])).length;}
function quantity(q,r){let text=q[1].replace(/[½¼¾⅓⅔]/g,c=>({'½':' 0.5','¼':' 0.25','¾':' 0.75','⅓':' 0.333','⅔':' 0.667'})[c]).trim();let m=text.match(/^(\d+(?:\.\d+)?)(?:\s+(\d*\.\d+))?(?:\s*\/\s*(\d+))?(.*)$/);if(!m||!r.serves||/^\s*[–-]/.test(m[4]))return null;let n=(+m[1]+(+(m[2]||0)))/(+(m[3]||1))*S.people/r.serves;return {n:Math.round(n*1000)/1000,unit:m[4].trim()};}
function scaled(q,r){let a=quantity(q,r);return a?a.n+(a.unit?' '+a.unit:''):q[1]+(r.serves&&S.people!==r.serves?' (adjust manually)':'');}
function canGo() { return S.pantry.length > 0 && S.meal; }
