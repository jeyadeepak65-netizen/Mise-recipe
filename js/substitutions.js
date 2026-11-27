"use strict";
/* ---------- Substitutions: general swaps for ingredients you might be missing (guidance, not tested per recipe) ---------- */
var SWAPS = {
  "ginger": ["¼ tsp dry ginger powder for every 1 tsp fresh", "Or skip it, the dish will taste a little milder"],
  "garlic": ["¼ tsp garlic powder for every clove", "Or skip it and add a little extra onion"],
  "garam masala": ["For ½ tsp: ¼ tsp cumin powder + ¼ tsp coriander powder + a pinch of black pepper", "Or leave it out and finish with a pinch of black pepper"],
  "turmeric": ["Skip it, the dish will be paler but still good", "A pinch of paprika or chili powder gives some colour"],
  "red chili powder": ["Black pepper or a chopped fresh chili, start with less and taste", "Or skip it for a mild dish"],
  "coriander powder": ["Cumin powder, use about ¾ of the amount", "Or a little extra garam masala"],
  "cumin seeds": ["Cumin powder, use half the amount and add it with the other spices", "Or mustard seeds, same amount"],
  "mustard seeds": ["Cumin seeds, same amount", "Or skip and add them at the end as a pinch of black pepper"],
  "curry leaves": ["Skip them, the flavour will be simpler", "Finish with a few fresh coriander leaves"],
  "coriander leaves": ["Parsley or spring onion greens", "Or skip the garnish"],
  "chili": ["½ tsp red chili powder or black pepper instead", "Or skip for a mild dish"],
  "onion": ["Spring onions or shallots, about the same amount", "Or 1 tsp onion powder for each onion"],
  "tomatoes": ["Canned chopped tomatoes, about ½ cup for each fresh tomato", "Or 2 tbsp tomato puree for each tomato, with a splash of water"],
  "yogurt": ["Buttermilk, same amount", "Or milk with 1 tsp lemon juice per cup, rested for 10 minutes"],
  "milk": ["Oat or soy milk, same amount", "Or water, the result will be less creamy"],
  "butter": ["Ghee or cooking oil, same amount"],
  "ghee": ["Butter, same amount", "Or cooking oil, with a little extra salt"],
  "sugar": ["Jaggery or honey, use a little less"],
  "lemon": ["Lime, same amount", "Or ½ tsp vinegar for each ½ lemon"],
  "paneer": ["Firm tofu, pressed dry first", "Or boiled potato cubes for a simple version"],
  "tofu": ["Paneer, same weight", "Or boiled chickpeas"],
  "chicken breast": ["Chicken thigh, add about 5 minutes of cooking time", "For a vegetarian version, use paneer or firm tofu and cook it for less time"],
  "potatoes": ["Sweet potato, it cooks a little faster", "Or raw plantain or yam, the same amount"],
  "sweet potato": ["Regular potato, it takes a few minutes longer", "Or pumpkin"],
  "lentils": ["Another split lentil such as moong or masoor, which cook faster", "Check the pack for timing"],
  "spinach": ["Any leafy green such as kale, fenugreek leaves or amaranth", "Frozen spinach works, use about half the weight"],
  "cauliflower": ["Broccoli, same amount", "Or potato cubes"],
  "peas": ["Green beans or sweetcorn, same amount"],
  "carrots": ["Sweet potato or pumpkin, same amount", "Or beetroot, which will colour the dish"],
  "bell pepper": ["Carrot, beans or zucchini, same amount"],
  "green beans": ["Peas, cabbage or carrot, same amount"],
  "corn": ["Peas, same amount"],
  "cabbage": ["Cauliflower or spinach, same amount"],
  "mushrooms": ["Zucchini or paneer, the dish will be milder"],
  "beetroot": ["Carrot, same amount"],
  "coconut": ["Desiccated coconut soaked in warm water for 5 minutes", "Or skip it"],
  "black pepper": ["A little red chili powder, start with half"],
  "cheese": ["Paneer, or skip it"],
  "pasta": ["Any pasta shape, or noodles"],
  "noodles": ["Any thin pasta such as spaghetti"],
  "besan": ["Fine rice flour or plain flour, the texture will differ"],
  "flour": ["Wheat flour (atta) or any plain flour, same amount"],
  "bread": ["Any flatbread, roti or toast"]
};
function swapsHtml(r) {
  var it = assess(r), rows = [], note = [];
  function add(n, essential) {
    var o = SWAPS[canon(n)];
    if (!o) { if (essential) note.push(title(n)); return; }
    rows.push('<li><div class="sw-h"><b>' + esc(title(n)) + '</b><span class="sw-tag' + (essential ? " ess" : "") + '">' + (essential ? "Needed" : "Optional") + '</span></div><ul>' + o.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></li>');
  }
  it.miss.forEach(function (n) { add(n, true); });
  it.optMiss.forEach(function (n) { add(n, false); });
  if (!rows.length && !note.length) return "";
  return '<section class="swaps" aria-labelledby="swh"><div class="label"><span id="swh">Missing something?</span></div><p class="hint">Easy swaps for what you do not have. General cooking guidance, not tested in this recipe, so taste as you go.</p><ul class="sw-list">' + rows.join("") + '</ul>' + (note.length ? '<p class="hint">No easy swap for ' + esc(note.join(", ")) + '. You will need it for this dish.</p>' : '') + '</section>';
}
function nextDishes(r) {
  try { if (!S.results) return []; return choices().filter(function (it) { return it.r.id !== r.id && !it.r.online && !(it.miss && it.miss.length); }).slice(0, 3); } catch (e) { return []; }
}
function finishHtml(r, n, total) {
  if (n < total) return '<div class="finish pre"><span>Finished cooking?</span><button class="btn primary sm" data-act="cooked">I cooked it</button></div>';
  var c = cookedCount(), next = nextDishes(r);
  return '<div class="finish done" role="status"><div class="fd-top"><i class="fd-badge">' + ic("check") + '</i><div><b>You cooked ' + esc(r.name) + '</b><span>' + (c ? "That is " + c + (c === 1 ? " dish" : " dishes") + " cooked with Mise." : "Enjoy your meal.") + '</span></div></div>' +
    (next.length ? '<div class="label"><span>Cook next, from what you have</span></div><div class="fd-next">' + next.map(function (it) {
      return '<button type="button" class="fd-card" data-act="cook" data-id="' + esc(it.r.id) + '"><div class="tile" data-photo="' + esc(it.r.id) + '">' + dishPlaceholder() + photoImg(it.r) + '</div><span><b>' + esc(it.r.name) + '</b><small>' + etime(it.r) + ' min</small></span></button>';
    }).join("") + '</div>' : '') +
    '<div class="fd-actions"><button class="btn sm" data-act="goto" data-v="results">Back to dishes</button><button class="btn sm" data-act="goto" data-v="inputs">Add more ingredients</button></div></div>';
}
function showFinish() { var f = document.querySelector(".finish.done"); if (f && f.scrollIntoView) f.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" }); }
