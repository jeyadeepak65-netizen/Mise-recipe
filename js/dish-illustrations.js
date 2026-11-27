"use strict";
/* Dish illustrations for recipes without a photo */

/* ---------- Dish illustrations for recipes without a photo ---------- */
var SOUPCOL = { cabbage: "DCE8B0", brinjal: "D8C49C", beetroot: "B02D5C", tomato: "D9482E", carrot: "EFA23A", spinach: "6BA04A", peas: "9CC66A", mushroom: "C9AE8A", cauliflower: "EDE3C2", potato: "EBDDA8", sweetpotato: "F0A24B", corn: "F2D272", okra: "B9CF8A", gbeans: "B6D07F", bellpepper: "E0653A" };
var NOITEM = { yogurt: 1, milk: 1, flour: 1, sugar: 1, turmeric: 1, mustard: 1, tea: 1, chilipowder: 1, masala: 1, coriander: 1, salt: 1, lemon: 1, ginger: 1 };
var heroCache = {};
function heroSpec(r) {
  var nm = r.name.toLowerCase(), core = coreOf(r), keys = [], seen = {}, hasCheese = false, hasEgg = false, soupKey = "";
  r.req.forEach(function (q) {
    if (isBasic(q[0])) return;
    var k = itemKey(q[0]);
    if (k === "cheese") hasCheese = true;
    if (k === "egg") hasEgg = true;
    var isCore = core.indexOf(q) > -1;
    if (!isCore && !/^(tomatoes|chili)$/.test(q[0])) return;
    if (seen[k] || NOITEM[k] || /^o\d+$/.test(k) || k === "butter" || k === "cheese" || k === "egg" || k === "bread" || k === "pasta" || k === "noodles" || k === "rice") return;
    seen[k] = 1; keys.push(k);
    if (!soupKey && SOUPCOL[k]) soupKey = k;
  });
  keys = keys.slice(0, 3);
  var has = function (re) { return re.test(nm); };
  var anyKey = function (k) { return r.req.some(function (q) { return itemKey(q[0]) === k; }); };
  var spec, st = "soft";
  function toks(state) { return keys.map(function (k) { return k + ":" + state; }); }
  if (has(/soup/)) spec = "bowl|soup:" + (SOUPCOL[soupKey] || "E7D9A8") + "," + toks("soft").slice(0, 1).join(",");
  else if (has(/\bdal\b/)) spec = "bowl|dal," + toks("soft").join(",");
  else if (has(/curry|masala|kootu|chickpea masala/)) spec = "bowl|sauce," + toks("soft").join(",");
  else if (has(/raita|dip|guacamole|yogurt bowl|yogurt noodle/)) spec = has(/guacamole/) ? "bowl|avocado:mash" : "bowl|yogurt," + (anyKey("noodles") ? "noodles:soft," : "") + (anyKey("chickpeas") ? "chickpeas:soft," : "") + toks("raw").join(",");
  else if (has(/salad|sauté with|sauté$/) && !anyKey("bread")) spec = "bowl|" + toks("raw").join(",") + (anyKey("chickpeas") ? ",chickpeas:raw" : "") + (anyKey("avocado") ? ",avocado:raw" : "");
  else if (anyKey("bread")) spec = "plate|bread:toasted," + toks("golden").join(",") + (hasCheese ? ",cheese:melted" : "");
  else if (anyKey("pasta")) spec = "bowl|pasta:sauced," + toks("soft").join(",") + (hasCheese ? ",cheese:melted" : "");
  else if (anyKey("noodles")) spec = "bowl|noodles:golden," + toks("golden").join(",");
  else if (anyKey("rice")) spec = "bowl|rice:" + (has(/fried|jeera|pulao|lemon|tomato/) ? "golden" : "soft") + "," + toks("soft").join(",") + (hasEgg ? ",egg:bits" : "");
  else if (hasEgg) spec = "plate|egg:bits," + toks("soft").join(",");
  else if (has(/porridge|oat/)) spec = "bowl|porridge," + toks("soft").join(",");
  else if (has(/skillet|stir-fry|fry|sauté|melt|pan|bake|roast/) || true) spec = "pan|oil," + toks("golden").join(",") + (hasCheese ? ",cheese:melted" : "");
  if (anyKey("banana")) spec += ",banana:raw";
  if (anyKey("avocado") && spec.indexOf("avocado") < 0) spec += ",avocado:raw";
  if (anyKey("lentils") && spec.indexOf("dal") < 0) spec += ",lentils:soft";
  if (anyKey("chickpeas") && spec.indexOf("chickpeas") < 0) spec += ",chickpeas:soft";
  if (anyKey("tofu") && spec.indexOf("tofu") < 0) spec += ",tofu:golden";
  if (anyKey("paneer") && spec.indexOf("paneer") < 0) spec += ",paneer:golden";
  if (anyKey("chicken") && spec.indexOf("chicken") < 0) spec += ",chicken:golden";
  spec = spec.replace(/,+/g, ",").replace(/\|,/, "|").replace(/,$/, "");
  return spec + ",herb:raw";
}
function heroSvg(r) { return heroCache[r.id] || (heroCache[r.id] = sceneOf(heroSpec(r), r.id, { hero: true })); }
function stepPic(r, i) { var st = r.steps[i]; return sceneOf(st[3] || autoScene(r, i), r.id + i); }
