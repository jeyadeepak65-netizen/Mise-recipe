# Mise

**Cook more with what you already have.**

Mise is a pantry-first cooking app. You add the ingredients in your kitchen, and it shows dishes you can cook right now, what one extra ingredient would unlock, and a step-by-step cook mode with a picture and timer for every step.

It is a static site: no framework, no build step, no accounts. Everything except the optional online recipe lookup works offline.

## Project structure

```
index.html          page shell: markup, stylesheet links, script tags
css/                base, mobile, motion, hero, trust, about
js/
  config.js         API URL helper (key stays server-side)
  data.js           ingredient groups, aliases, hand-written recipes
  helpers.js        matching engine: canon, assess, eligible, ranking
  generated-dishes.js, data-audit.js
  views.js          input, results and cook screens
  photos-online.js  photo helpers + TheMealDB lookup
  *-illustrations.js, step-visuals.js   SVG scenes
  live-counter.js, focus-mode.js, timer.js, feedback.js, events.js
  main.js           start-up
images/food/        dish photos (lazy loaded, cached by the browser)
api/mealdb.js       Vercel serverless proxy that holds the API key
tests/              Playwright data + matching tests
```

Scripts are plain `<script defer>` files that share one global scope and load in the order listed in `index.html`. Moving them to ES modules with explicit imports is the next refactor.

Run locally: `npm start`, then open http://localhost:8000. Run tests: `npm test`.

## Why it exists

Recipe sites and videos start from a dish and then send you shopping. Most home cooks start the other way round, with whatever is already in the fridge. Mise reverses the flow.

## Features

- **Live match counter.** Dishes appear as you add each ingredient, with "unlock more" hints such as `+ Tomatoes  +6 dishes`.
- **Pantry-first matching.** Salt, pepper, water and oil are assumed. Onion, garlic and spices are optional unless a dish is named after them.
- **Raw vs cooked.** Raw rice and cooked rice are different; if a dish needs cooked rice or lentils, a cooking step is added automatically.
- **Regional names.** Curd = yogurt, brinjal = eggplant, jeera = cumin seeds, capsicum = bell pepper, and more.
- **Meal, time and servings filters.** Quantities scale with the number of people.
- **Cook mode.** One step at a time with swipe, timers, screen kept awake, and a finishing celebration.
- **Illustrated steps.** Every step has a generated SVG scene (vessel, ingredients, heat, steam, timer).
- **Light and dark themes**, responsive layout, reduced-motion support.
- **Hero interaction.** Tap floating ingredients to toss them into the bowl.

## How matching works

Matching is deterministic, with no AI guessing.

1. Every dish lists its ingredients with quantities.
2. Ingredients are split into **essential** and **optional**; basics are assumed.
3. A dish is shown when all essential ingredients are available (directly, as a cook-first step, or through a valid substitute).
4. Dishes are ranked by how many of your ingredients they use, then optional ingredients you have, then best-dish tier, then total time.
5. The live counter and the results screen use the same match list (`matchList`).

The "best dishes first" rule: basic and generated dishes appear only when fewer than 6 best dishes match.

## Data

| | Count |
|---|---|
| Total dishes | 510 |
| Best (hand-written, shown first) | 110 |
| Basic (simple and generated) | 400 |
| Dishes with real photos | 68 |

**Be aware:** dishes marked *Auto-suggested* are generated combinations, not tested recipes, and their times are estimates. Hand-written dishes are not independently verified against an outside source. Quantities are not checked against what you have. Most pictures are drawings.

## Tests

`tests/mise_tests.py` loads the app in Chromium and checks:

- no duplicate dish names;
- no bare quantities such as `"1"`;
- every dish with chicken, fish or eggs carries a food-safety note;
- the live counter, results screen and shared match list agree across 300 random pantries, meals and time limits.

```bash
pip install playwright && playwright install chromium
python3 tests/mise_tests.py
```

I have not run this updated test file; it needs Chromium. Safari, Firefox and real-device behaviour (vibration, wake lock, sound) are untested.

## Deploy on Vercel

The site is static, so no build is needed. The `api/` folder deploys automatically as a serverless function.

1. Put the project in a GitHub repo.
2. In Vercel choose **Add New → Project** and import the repo. Framework preset: **Other**; leave build command and output directory empty.
3. Optional: online recipes are **off** by default (`ONLINE_LOOKUP = false` in `js/config.js`). To enable them, buy a TheMealDB supporter key, add it as the `MEALDB_KEY` environment variable in Vercel, then set `ONLINE_LOOKUP = true`. The proxy refuses requests when no key is set.
4. Deploy.

The browser only calls `/api/mealdb`, so a private key is never exposed. On localhost or when opening `index.html` from disk, the app falls back to the public test key.

## Known limitations

The app is static, so no build is needed.

1. Rename `mise_v4.html` to `index.html` and put it in a GitHub repo.
2. In Vercel choose **Add New → Project**, import the repo.
3. Framework preset: **Other**. Leave the build command and output directory empty.
4. Deploy.

If you use the TheMealDB online lookup on a public site, buy a supporter key and move the request behind a Vercel serverless function. The free test key `1` is for development and personal use only, and a private key must never be placed in client-side code.

## Known limitations

- 351 dishes are generated combinations (see above).
- The pantry stores names only, so there is no "quantity insufficient" state.
- Substitutions are one global list, not per recipe.
- A few single ingredients (onion, banana, yogurt, cheese, noodles, chickpeas, tofu, milk, tortilla) give no dish on their own.
- No analytics, so there is no usage data.

## Roadmap

- Real photos for the 110 best dishes.
- Convert the scripts to ES modules and add a bundler.
- Compress dish photos further (currently ~1.8 MB across 68 files).
- Replace generated dishes with verified recipes over time.
- Optional per-ingredient quantities and per-recipe substitutions.
- A "How it matched" panel on each dish.
