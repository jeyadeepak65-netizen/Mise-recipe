"use strict";
/* Generated dishes: any main ingredient, alone or in pairs, gives something to cook */

/* ---------- Generated dishes: any main ingredient, alone or in pairs, gives something to cook ---------- */
function genRecipes() {
  var V = [
    ["cabbage","Cabbage","shred finely","2 cups, shredded",6,"until it wilts but keeps a little bite"],
    ["brinjal","Brinjal","cut into 2 cm cubes","1 large, cubed",10,"until soft, browned and collapsing at the edges"],
    ["mushrooms","Mushrooms","slice thickly","200 g, sliced",8,"until they release their water and turn golden"],
    ["cauliflower","Cauliflower","break into small florets","2 cups florets",10,"until tender with browned edges"],
    ["carrots","Carrots","cut into thin sticks","2 medium, sliced",8,"until tender"],
    ["potatoes","Potatoes","peel and cut into small cubes","2 medium, cubed",15,"covered, until a knife slides in easily"],
    ["spinach","Spinach","wash well and roughly chop","2 big handfuls",3,"until just wilted"],
    ["peas","Peas","rinse (thaw first if frozen)","1 cup",5,"until bright green and tender"],
    ["bell pepper","Bell pepper","deseed and cut into strips","1 large, sliced",6,"until softened with a few charred spots"],
    ["green beans","Green beans","trim and cut into 3 cm pieces","1½ cups",7,"until tender-crisp"],
    ["okra","Okra","wash, dry well and cut into rings","200 g, sliced",10,"until no longer sticky and lightly browned"],
    ["beetroot","Beetroot","peel and cut into small cubes","2 medium, cubed",14,"covered, until tender"],
    ["sweet potato","Sweet potato","peel and cut into small cubes","1 large, cubed",14,"covered, until tender"],
    ["corn","Corn","cut the kernels off the cob (or use frozen or tinned)","1½ cups",5,"until bright yellow with a few browned spots"]
  ];
  var EXTRA = [["tomatoes","Tomatoes","chop","3 medium, chopped",6,"until soft and jammy"], ["onion","Onion","slice thinly","2 medium, sliced",8,"until soft and golden"]];
  var P = V.concat(EXTRA), seq = 0, keys = {}, names = {};
  RECIPES.forEach(function (r) { keys[coreOf(r).map(function (q) { return q[0]; }).sort().join("|")] = 1; names[r.name.toLowerCase()] = 1; });
  var AR = [["garlic","2 cloves"],["chili","1"],["turmeric","¼ tsp"],["cumin seeds","½ tsp"]];
  function st(t, x, m) { return [t, x, m, "", ""]; }
  function ml(t, x) { return ["lunch", "dinner"].concat(t <= 15 ? ["quick"] : []).concat(x || []); }
  function add(name, role, req, steps, extra, dedupe) {
    if (names[name.toLowerCase()]) return;
    var tmp = { name: name, req: req }, k = coreOf(tmp).map(function (q) { return q[0]; }).sort().join("|");
    if (dedupe && keys[k]) return;
    var time = steps.reduce(function (a, s) { return a + s[2]; }, 0);
    RECIPES.push({ id: "gen-" + (++seq), name: name, role: role, meals: ml(time, extra), time: time, serves: 2, req: req, steps: steps, gen: 1 });
    names[name.toLowerCase()] = 1;
  }
  V.forEach(function (v) {
    var n = v[0], d = v[1], dl = d.toLowerCase(), q = [n, v[3]];
    add("Stir-fried " + d, "Side dish", [q, ["cooking oil", "1 tbsp"]].concat(AR), [
      st("Prep", "Wash the " + dl + " and " + v[2] + ". Mince the garlic and slice the chili, if you have them.", 3),
      st("Heat the pan", "Heat 1 tablespoon of oil in a pan over medium heat. Add cumin seeds, if using, and let them sizzle for 20 seconds, then add garlic and chili.", 1),
      st("Cook", "Add the " + dl + " with a pinch of turmeric and salt. Cook, stirring now and then, " + v[5] + ".", v[4]),
      st("Finish", "Taste, adjust the salt and pepper, and serve hot.", 1)]);
    add(d + " Fried Rice", "Main dish", [q, ["cooked rice", "2 cups"], ["onion", "1 small"], ["garlic", "2 cloves"], ["cooking oil", "1 tbsp"]], [
      st("Prep", "Wash the " + dl + " and " + v[2] + ". Chop the onion and garlic, if using. Break up any clumps in the rice.", 3),
      st("Cook the " + dl, "Heat the oil in a wide pan over medium-high heat. Soften the onion and garlic, then add the " + dl + " and cook " + v[5] + ".", v[4] + 2),
      st("Add the rice", "Add the cooked rice, season with salt and pepper and stir-fry on high heat for 3 minutes until hot and lightly toasted.", 3),
      st("Serve", "Taste, adjust the seasoning and serve straight away.", 1)], [], true);
    add(d + " Egg Scramble", "Main dish", [q, ["eggs", "3 eggs"], ["onion", "1 small"], ["cooking oil", "1 tbsp"]], [
      st("Prep", "Wash the " + dl + " and " + v[2] + ". Beat the eggs with salt and pepper.", 3),
      st("Cook the " + dl, "Heat the oil in a pan over medium heat. Soften the onion, if using, then add the " + dl + " and cook " + v[5] + ".", v[4]),
      st("Add the eggs", "Pour in the eggs and stir gently until just set, about 2 minutes.", 2),
      st("Serve", "Serve hot, straight from the pan.", 1)], ["breakfast"], true);
    add(d + " Dal", "Main dish", [["lentils", "½ cup"], q, ["turmeric", "¼ tsp"], ["cumin seeds", "1 tsp"], ["garlic", "2 cloves"], ["onion", "1 small"], ["cooking oil", "1 tbsp"]], [
      st("Cook the lentils", "Rinse the lentils and simmer them in 1½ cups of water with a pinch of turmeric and salt for 18 minutes until soft.", 18),
      st("Cook the " + dl, "In another pan, heat the oil, soften the onion, if using, and cook the " + dl + " (" + v[2] + ") " + v[5] + ".", v[4] + 2),
      st("Combine", "Stir the cooked " + dl + " into the lentils and simmer together for 5 minutes. Add water if it is too thick.", 5),
      st("Temper", "Heat a little oil, sizzle the cumin seeds and garlic for 30 seconds, then pour over the dal. Serve hot.", 1)]);
    add(d + " Toastie", "Main dish", [["bread", "4 slices"], q, ["butter", "1 tbsp"], ["cheese", "1 slice"]].slice(0, 3), [
      st("Cook the filling", "Wash the " + dl + " and " + v[2] + ". Cook in a little oil " + v[5] + ", seasoning with salt and pepper.", v[4] + 3),
      st("Assemble", "Spread the bread with butter, if using. Pile the cooked " + dl + " between two slices.", 2),
      st("Toast", "Toast in a hot pan for 2 to 3 minutes per side until golden and crisp. Cut and serve.", 5)], ["breakfast"]);
    add(d + " Pasta", "Main dish", [["pasta", "200 g"], q, ["garlic", "3 cloves"], ["cooking oil", "2 tbsp"]], [
      st("Boil the pasta", "Cook the pasta in well-salted boiling water for 10 minutes. Save a cup of the pasta water, then drain.", 10),
      st("Cook the " + dl, "Meanwhile, " + v[2] + " the " + dl + ". Heat the oil, soften the garlic, then cook the " + dl + " " + v[5] + ".", v[4] + 1),
      st("Toss", "Add the pasta to the pan with a splash of pasta water. Toss for a minute until glossy. Season and serve.", 2)]);
    add(d + " Soup", "Light meal", [q, ["onion", "1 small"], ["garlic", "2 cloves"], ["cooking oil", "1 tbsp"]], [
      st("Prep", "Wash the " + dl + " and " + v[2] + ". Chop the onion and garlic, if using.", 3),
      st("Sauté", "Heat the oil in a pot, soften the onion and garlic, then add the " + dl + " and stir for 3 minutes.", 4),
      st("Simmer", "Add 3 cups of water and salt. Simmer gently until the " + dl + " is very tender.", Math.max(12, v[4] + 6)),
      st("Finish", "Blend half the soup for a thicker texture if you like. Season with pepper and serve hot.", 2)]);
    add(d + " Tomato Curry", "Main dish", [q, ["tomatoes", "3 medium"], ["onion", "1 medium"], ["garlic", "2 cloves"], ["turmeric", "½ tsp"], ["red chili powder", "½ tsp"], ["cooking oil", "1 tbsp"]], [
      st("Prep", "Wash the " + dl + " and " + v[2] + ". Chop the tomatoes, and the onion and garlic if using.", 4),
      st("Make the base", "Heat the oil, soften the onion and garlic, then add the tomatoes, turmeric and chili powder. Cook until the tomatoes break down into a paste.", 7),
      st("Simmer", "Add the " + dl + ", salt and half a cup of water. Cover and cook " + v[5] + ".", v[4] + 4),
      st("Serve", "Taste, adjust the salt and serve hot with rice or flatbread.", 1)], [], true);
    add(d + " Noodles", "Main dish", [["noodles", "150 g"], q, ["garlic", "2 cloves"], ["cooking oil", "1 tbsp"], ["chili", "1"]], [
      st("Boil the noodles", "Cook the noodles in boiling water for 4 minutes, or as the packet says. Drain and rinse briefly under cold water.", 4),
      st("Cook the " + dl, "Wash the " + dl + " and " + v[2] + ". Heat the oil in a wide pan, add garlic and chili if using, then cook the " + dl + " " + v[5] + ".", v[4] + 1),
      st("Toss", "Add the noodles, salt and pepper and toss over high heat for 2 minutes until everything is coated and hot. Serve.", 2)]);
    add("Cheesy " + d + " Skillet", "Main dish", [q, ["cheese", "½ cup, grated"], ["garlic", "2 cloves"], ["cooking oil", "1 tbsp"]], [
      st("Prep", "Wash the " + dl + " and " + v[2] + ". Mince the garlic, if using.", 3),
      st("Cook the " + dl, "Heat the oil in a pan over medium heat, soften the garlic if using, then cook the " + dl + " with salt and pepper " + v[5] + ".", v[4]),
      st("Melt the cheese", "Scatter the cheese over the top, cover the pan and cook on low for 3 minutes until melted.", 3),
      st("Serve", "Serve hot, straight from the pan.", 1)]);
    add(d + " Raita", "Side dish", [q, ["yogurt", "1 cup"], ["cumin seeds", "½ tsp"]], [
      st("Cook the " + dl, "Wash the " + dl + " and " + v[2] + ". Steam or boil in a little salted water until tender, about " + v[4] + " minutes, then drain and let it cool.", v[4] + 3),
      st("Mix", "Beat the yogurt until smooth, season with salt and a pinch of roasted cumin if you have it, then fold in the cooled " + dl + ".", 2),
      st("Chill", "Chill for 10 minutes and serve as a cooling side.", 10)]);
    add(d + " Chickpea Masala", "Main dish", [["chickpeas", "1 cup, cooked or tinned"], q, ["onion", "1 medium"], ["garlic", "2 cloves"], ["turmeric", "½ tsp"], ["red chili powder", "½ tsp"], ["cooking oil", "1 tbsp"]], [
      st("Prep", "Drain and rinse the chickpeas. Wash the " + dl + " and " + v[2] + ". Chop the onion and garlic, if using.", 4),
      st("Cook the base", "Heat the oil, soften the onion and garlic, then add the " + dl + ", turmeric and chili powder. Cook " + v[5] + ".", v[4] + 3),
      st("Simmer", "Add the chickpeas, salt and half a cup of water. Simmer for 8 minutes, mashing a few chickpeas to thicken the sauce.", 8),
      st("Serve", "Taste, adjust the seasoning and serve hot.", 1)]);
    [["paneer", "Paneer", "150 g", "Sear the paneer cubes for 4 minutes until golden, then set aside.", 4, "Stir-fry"], ["chicken breast", "Chicken", "250 g", "Cook the bite-sized chicken pieces for 8 minutes until golden and no longer pink inside, then set aside.", 8, "Skillet"], ["tofu", "Tofu", "200 g", "Pat the tofu dry and sear the cubes for 6 minutes until golden, then set aside.", 6, "Stir-fry"]].forEach(function (pr) {
      add(pr[1] + " & " + d + " " + pr[5], "Main dish", [[pr[0], pr[2]], q, ["cooking oil", "1 tbsp"], ["garlic", "2 cloves"], ["turmeric", "¼ tsp"]], [
        st("Prep", "Wash the " + dl + " and " + v[2] + ". Cut the " + pr[1].toLowerCase() + " into bite-sized pieces and season with salt, pepper and turmeric.", 4),
        st("Cook the " + pr[1].toLowerCase(), "Heat the oil in a large pan over medium-high heat. " + pr[3], pr[4]),
        st("Cook the " + dl, "In the same pan, soften the garlic, if using, and cook the " + dl + " " + v[5] + ".", v[4]),
        st("Combine", "Return the " + pr[1].toLowerCase() + " to the pan, toss together for 2 minutes and serve hot.", 2)]);
    });
  });
  for (var i = 0; i < P.length; i++) for (var j = i + 1; j < P.length; j++) (function (a, b) {
    var first = a[4] >= b[4] ? a : b, second = first === a ? b : a, fl = first[1].toLowerCase(), sl = second[1].toLowerCase();
    add(a[1] + " & " + b[1] + " Stir-fry", "Side dish", [[a[0], a[3]], [b[0], b[3]], ["cooking oil", "1 tbsp"], ["garlic", "2 cloves"], ["turmeric", "¼ tsp"], ["cumin seeds", "½ tsp"]], [
      st("Prep", "Wash everything. For the " + fl + ", " + first[2] + ". For the " + sl + ", " + second[2] + ".", 4),
      st("Start with the " + fl, "Heat 1 tablespoon of oil in a pan over medium heat. Add cumin and garlic, if using, then the " + fl + " with turmeric and salt. Cook for " + Math.max(3, first[4] - second[4]) + " minutes.", Math.max(3, first[4] - second[4])),
      st("Add the " + sl, "Add the " + sl + " and keep cooking " + second[5] + ".", second[4]),
      st("Finish", "Season with pepper, taste and serve hot.", 1)]);
  })(P[i], P[j]);

  function pr(name, role, req, steps, extra) { add(name, role, req, steps.map(function (x) { return st(x[0], x[1], x[2]); }), extra || []); }
  pr("Cheese Pasta", "Main dish", [["pasta", "200 g"], ["cheese", "½ cup, grated"], ["garlic", "2 cloves"], ["butter", "1 tbsp"]], [["Boil the pasta", "Cook the pasta in well-salted boiling water for 10 minutes. Save a splash of the pasta water, then drain.", 10], ["Make the sauce", "Melt the butter (or heat a little oil) in the pot, soften the garlic if using, then add the pasta and a splash of pasta water.", 2], ["Add the cheese", "Take off the heat, stir in the grated cheese until melted and glossy. Season with pepper and serve.", 2]]);
  pr("Chickpea Pasta", "Main dish", [["pasta", "200 g"], ["chickpeas", "1 cup, cooked or tinned"], ["garlic", "2 cloves"], ["cooking oil", "2 tbsp"]], [["Boil the pasta", "Cook the pasta in well-salted boiling water for 10 minutes. Save a cup of pasta water, then drain.", 10], ["Warm the chickpeas", "Heat the oil, soften the garlic if using, then add the drained chickpeas with salt and pepper and cook until lightly golden.", 5], ["Toss", "Add the pasta and a splash of pasta water and toss for 2 minutes until the sauce clings. Serve.", 2]]);
  pr("Caramelised Onion Pasta", "Main dish", [["pasta", "200 g"], ["onion", "3 large"], ["cooking oil", "2 tbsp"]], [["Caramelise the onions", "Slice the onions thinly. Cook slowly in the oil over medium-low heat, stirring now and then, until deep golden and sweet.", 20], ["Boil the pasta", "While the onions cook, boil the pasta in salted water for 10 minutes. Save a cup of the water, then drain.", 10], ["Toss", "Toss the pasta with the onions and a splash of pasta water. Season with pepper and serve.", 2]]);
  pr("Avocado Pasta", "Main dish", [["pasta", "200 g"], ["avocado", "1 ripe"], ["lemon", "½"], ["garlic", "1 clove"]], [["Boil the pasta", "Cook the pasta in well-salted boiling water for 10 minutes. Save a splash of the water, then drain.", 10], ["Make the sauce", "Mash the avocado with lemon juice, garlic if using, salt and pepper until creamy.", 3], ["Toss", "Stir the avocado through the hot pasta with a splash of pasta water. Serve right away.", 2]]);
  pr("Cheesy Noodles", "Main dish", [["noodles", "150 g"], ["cheese", "½ cup, grated"], ["butter", "1 tbsp"]], [["Boil the noodles", "Cook the noodles in boiling water for 4 minutes. Drain.", 4], ["Melt the cheese", "Return the noodles to the pot with the butter or a little oil, add the cheese and stir over low heat until melted.", 2], ["Serve", "Season with pepper and serve hot.", 1]]);
  pr("Onion Noodles", "Main dish", [["noodles", "150 g"], ["onion", "2 medium"], ["garlic", "2 cloves"], ["cooking oil", "1 tbsp"]], [["Boil the noodles", "Cook the noodles in boiling water for 4 minutes. Drain and rinse briefly.", 4], ["Cook the onion", "Slice the onions. Heat the oil and cook the onions, with the garlic if using, until golden.", 8], ["Toss", "Add the noodles, salt and pepper and toss over high heat for 2 minutes. Serve.", 2]]);
  pr("Tofu Noodles", "Main dish", [["tofu", "200 g"], ["noodles", "150 g"], ["garlic", "2 cloves"], ["cooking oil", "1 tbsp"]], [["Sear the tofu", "Pat the tofu dry and cut into cubes. Sear in the oil for 6 minutes until golden on most sides.", 6], ["Boil the noodles", "Meanwhile cook the noodles in boiling water for 4 minutes. Drain.", 4], ["Toss", "Add the noodles and garlic, if using, to the pan with salt and pepper. Toss for 2 minutes and serve.", 2]]);
  pr("Tofu & Onion Stir-fry", "Main dish", [["tofu", "200 g"], ["onion", "2 medium"], ["garlic", "2 cloves"], ["cooking oil", "1 tbsp"]], [["Sear the tofu", "Pat the tofu dry, cut into cubes and sear in the oil for 6 minutes until golden. Set aside.", 6], ["Cook the onion", "Slice the onions and cook them in the same pan, with the garlic if using, until soft and golden.", 8], ["Combine", "Return the tofu, season with salt and pepper, toss for 2 minutes and serve.", 2]]);
  pr("Onion Raita", "Side dish", [["onion", "1 small"], ["yogurt", "1 cup"], ["cumin seeds", "½ tsp"]], [["Prep", "Finely chop the onion. Beat the yogurt until smooth.", 3], ["Mix", "Stir the onion into the yogurt with salt, and a pinch of roasted cumin if you have it.", 1], ["Chill", "Chill for 10 minutes before serving.", 10]], ["quick"]);
  pr("Chickpea & Onion Salad", "Side dish", [["chickpeas", "1 cup, cooked or tinned"], ["onion", "1 small"], ["lemon", "½"]], [["Prep", "Drain and rinse the chickpeas. Finely chop the onion.", 3], ["Mix", "Toss together with salt, pepper and a squeeze of lemon if you have it.", 2], ["Rest", "Let it sit for 5 minutes so the flavours mingle, then serve.", 5]], ["quick"]);
  pr("Simple Guacamole", "Side dish", [["avocado", "2 ripe"], ["onion", "½ small"], ["lemon", "½"]], [["Prep", "Halve the avocados, remove the stones and scoop the flesh into a bowl. Finely chop the onion.", 3], ["Mash", "Mash roughly with a fork, then mix in the onion, salt and a squeeze of lemon if you have it.", 2], ["Serve", "Serve straight away, as it browns quickly.", 1]], ["quick"]);
  pr("Avocado Yogurt Dip", "Side dish", [["avocado", "1 ripe"], ["yogurt", "½ cup"], ["lemon", "½"]], [["Mash", "Scoop the avocado into a bowl and mash until smooth.", 2], ["Mix", "Stir in the yogurt, salt and pepper, and lemon juice if you have it.", 1], ["Serve", "Serve with bread, vegetables or as a side.", 1]], ["quick"]);
  pr("Avocado Chickpea Salad", "Side dish", [["avocado", "1 ripe"], ["chickpeas", "1 cup, cooked or tinned"], ["lemon", "½"]], [["Prep", "Drain and rinse the chickpeas. Cube the avocado.", 3], ["Toss", "Gently toss with salt, pepper and a squeeze of lemon if you have it.", 2], ["Serve", "Serve straight away.", 1]], ["quick"]);
  var CH = ["chickpeas", "1 cup, cooked or tinned"], OIL = ["cooking oil", "1 tbsp"];
  pr("Caramelised Onion & Banana Sauté", "Side dish", [["onion", "2 medium"], ["banana", "2 firm"], ["butter", "1 tbsp"]], [["Caramelise the onion", "Slice the onions thinly and cook slowly in the butter (or oil) over medium-low heat until soft and golden.", 12], ["Add the banana", "Slice the bananas into thick coins, add to the pan with a pinch of salt and cook for 3 minutes, turning once, until golden.", 3], ["Serve", "Serve warm as a sweet-savoury side, or spooned over toast or rice.", 1]]);
  pr("Cheesy Onion Melt", "Main dish", [["onion", "3 medium"], ["cheese", "¾ cup, grated"], OIL], [["Cook the onions", "Slice the onions. Cook in the oil over medium heat, stirring often, until soft and deep golden.", 15], ["Add the cheese", "Spread the onions flat in the pan, scatter over the cheese, cover and cook on low until melted.", 4], ["Serve", "Season with pepper and serve hot, straight from the pan.", 1]]);
  pr("Seared Tofu Pasta", "Main dish", [["pasta", "200 g"], ["tofu", "200 g"], ["garlic", "3 cloves"], OIL], [["Boil the pasta", "Cook the pasta in well-salted boiling water for 10 minutes. Save a cup of the water, then drain.", 10], ["Sear the tofu", "Pat the tofu dry and cube it. Sear in the oil for 6 minutes until golden, adding the garlic, if using, for the last minute.", 6], ["Toss", "Add the pasta with a splash of pasta water, salt and pepper. Toss for 2 minutes and serve.", 2]]);
  pr("Pan-fried Tofu with Banana", "Main dish", [["tofu", "200 g"], ["banana", "1 firm"], OIL], [["Sear the tofu", "Pat the tofu dry, cut into slabs and sear in the oil for 6 minutes until golden on both sides. Season with salt and pepper.", 6], ["Fry the banana", "Slice the banana into coins and fry in the same pan for 2 minutes per side until caramelised.", 4], ["Serve", "Plate the tofu with the banana alongside.", 1]]);
  pr("Yogurt-marinated Tofu Bowl", "Main dish", [["tofu", "200 g"], ["yogurt", "½ cup"], OIL], [["Marinate", "Cube the tofu and coat in half the yogurt with salt and pepper. Leave for 10 minutes.", 10], ["Sear", "Heat the oil in a pan and sear the tofu for 6 minutes until golden on most sides.", 6], ["Serve", "Serve in a bowl with the remaining yogurt spooned over.", 1]]);
  pr("Cheesy Tofu Melt", "Main dish", [["tofu", "200 g"], ["cheese", "½ cup, grated"], OIL], [["Sear the tofu", "Pat the tofu dry and cut into slabs. Sear in the oil for 5 minutes, turning once, until golden. Season with salt and pepper.", 5], ["Add the cheese", "Scatter the cheese over the tofu, cover the pan and cook on low for 3 minutes until melted.", 3], ["Serve", "Serve hot.", 1]]);
  pr("Sweet Banana Pasta", "Light meal", [["pasta", "150 g"], ["banana", "2 ripe"], ["butter", "1 tbsp"], ["sugar", "1 tsp"]], [["Boil the pasta", "Cook the pasta in boiling water for 10 minutes. Drain.", 10], ["Fry the banana", "Slice the bananas and fry in the butter (or oil) for 2 minutes per side, with a little sugar if you like, until golden.", 4], ["Toss", "Toss the pasta with the banana and a pinch of salt. Serve warm.", 2]]);
  pr("Creamy Yogurt Pasta", "Main dish", [["pasta", "200 g"], ["yogurt", "¾ cup"], ["garlic", "2 cloves"], ["butter", "1 tbsp"]], [["Boil the pasta", "Cook the pasta in well-salted boiling water for 10 minutes. Save a splash of the water, then drain.", 10], ["Make the sauce", "Stir crushed garlic, if using, into the yogurt with salt and pepper. Melt the butter (or heat a little oil) in a small pan.", 2], ["Combine", "Spoon the yogurt over the warm pasta, loosen with pasta water and pour over the melted butter. Serve.", 2]]);
  pr("Pasta & Noodle Skillet", "Main dish", [["pasta", "100 g"], ["noodles", "100 g"], ["garlic", "2 cloves"], OIL], [["Boil", "Cook the pasta in boiling salted water for 6 minutes, add the noodles for the last 4 minutes. Drain.", 10], ["Fry", "Heat the oil, fry the garlic, if using, for 30 seconds, then add the pasta and noodles with salt and pepper.", 3], ["Toss", "Toss over high heat for 2 minutes until lightly crisp at the edges. Serve.", 2]]);
  pr("Banana & Cheese Pan Melt", "Light meal", [["banana", "2 firm"], ["cheese", "½ cup, grated"], ["butter", "1 tbsp"]], [["Fry the banana", "Slice the bananas lengthways and fry in the butter (or oil) for 2 minutes per side until golden.", 4], ["Add the cheese", "Scatter over the cheese, cover and cook on low for 2 minutes until melted.", 2], ["Serve", "Serve warm, with a pinch of pepper.", 1]], ["breakfast"]);
  pr("Banana Noodle Pan Toss", "Light meal", [["banana", "2 firm"], ["noodles", "150 g"], ["butter", "1 tbsp"], ["sugar", "1 tsp"]], [["Boil the noodles", "Cook the noodles in boiling water for 4 minutes. Drain.", 4], ["Fry the banana", "Slice the bananas and fry in the butter (or oil) with a little sugar for 3 minutes until caramelised.", 3], ["Toss", "Add the noodles and a pinch of salt and toss for 1 minute. Serve warm.", 1]]);
  pr("Banana Chickpea Sauté", "Main dish", [["banana", "2 firm"], CH, ["turmeric", "¼ tsp"], ["chili", "1"], OIL], [["Prep", "Drain and rinse the chickpeas. Peel the bananas and cut into thick coins. Slice the chili, if using.", 3], ["Cook", "Heat the oil, add the chickpeas, turmeric, chili and salt and cook for 4 minutes until lightly golden.", 4], ["Add the banana", "Add the banana, toss gently and cook for 3 more minutes until just soft. Serve hot.", 3]]);
  pr("Cheesy Yogurt Dip", "Side dish", [["yogurt", "1 cup"], ["cheese", "½ cup, grated"], ["garlic", "1 clove"]], [["Mix", "Beat the yogurt until smooth. Stir in the grated cheese, crushed garlic if using, salt and pepper.", 3], ["Chill", "Chill for 15 minutes so it thickens, then serve with bread or vegetables.", 15]], ["quick"]);
  pr("Yogurt Noodle Bowl", "Main dish", [["noodles", "150 g"], ["yogurt", "¾ cup"], ["garlic", "1 clove"]], [["Boil the noodles", "Cook the noodles for 4 minutes. Drain, rinse under cold water and let them cool.", 6], ["Make the sauce", "Beat the yogurt with salt, pepper and crushed garlic if using.", 2], ["Combine", "Toss the noodles in the yogurt sauce and serve chilled.", 1]]);
  pr("Chickpea Yogurt Bowl", "Main dish", [CH, ["yogurt", "¾ cup"], ["cumin seeds", "½ tsp"]], [["Warm the chickpeas", "Drain and rinse the chickpeas. Warm them in a pan with a little oil, salt and pepper for 4 minutes.", 4], ["Mix", "Beat the yogurt smooth and season with salt, and roasted cumin if you have it.", 2], ["Serve", "Spoon the warm chickpeas over the yogurt and serve.", 1]]);
  pr("Cheesy Chickpea Melt", "Main dish", [CH, ["cheese", "½ cup, grated"], ["garlic", "1 clove"], OIL], [["Crisp the chickpeas", "Drain and dry the chickpeas. Cook in the oil, with the garlic if using, for 6 minutes until golden.", 6], ["Melt the cheese", "Scatter the cheese over the top, cover and cook on low for 3 minutes until melted.", 3], ["Serve", "Season with pepper and serve hot.", 1]]);
  pr("Chickpea Noodle Stir-fry", "Main dish", [["noodles", "150 g"], CH, ["garlic", "2 cloves"], OIL], [["Boil the noodles", "Cook the noodles in boiling water for 4 minutes. Drain.", 4], ["Cook the chickpeas", "Heat the oil, fry the garlic, if using, then add the drained chickpeas with salt and pepper and cook for 5 minutes.", 5], ["Toss", "Add the noodles and toss over high heat for 2 minutes. Serve.", 2]]);
  pr("Tofu & Chickpea Skillet", "Main dish", [["tofu", "200 g"], ["chickpeas", "1 cup, cooked or tinned"], ["garlic", "2 cloves"], ["cooking oil", "1 tbsp"]], [["Sear the tofu", "Pat the tofu dry, cube it and sear in the oil for 6 minutes until golden.", 6], ["Add the chickpeas", "Add the drained chickpeas and garlic, if using, with salt, pepper and a pinch of any spice you like. Cook for 5 minutes.", 5], ["Serve", "Serve hot.", 1]]);
}

function mealName(id) { return MEALS.filter(function (m) { return m.id === id; })[0].name; }
function find(id) { return RECIPES.filter(function (r) { return r.id === id; })[0] || S.onlineMap[id]; }

function addIngredient(raw) {
  var k = canon(raw);
  if (!k) return;
  if (S.pantry.indexOf(k) === -1) { S.pantry.push(k); S.pop = k; invalidate(); buzz(8); }
  S.query = "";
  save();
}
