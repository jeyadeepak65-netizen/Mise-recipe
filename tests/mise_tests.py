"""Mise data + matching tests. Run from the project root: python3 tests/mise_tests.py
Needs: pip install playwright && playwright install chromium
Scripts are classic <script> files, so the app's globals (S, RECIPES, liveScan...) are reachable directly."""
import pathlib, random
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
random.seed(7)

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.route("**/*", lambda r: r.abort() if r.request.url.startswith("http") else r.continue_())
    pg.goto("file://" + str(ROOT / "index.html")); pg.wait_for_timeout(800)
    print("audit", pg.evaluate("window.__audit"))
    print("total", pg.evaluate("RECIPES.length"), "dup names", pg.evaluate(
        "(()=>{var m={},d=0;RECIPES.forEach(r=>{var k=r.name.toLowerCase();if(m[k])d++;m[k]=1});return d})()"))
    print("bare qty left", pg.evaluate("RECIPES.reduce((a,r)=>a+r.req.filter(q=>/^\\d+$/.test(q[1])).length,0)"))
    print("animal w/o safety", pg.evaluate(
        "RECIPES.filter(r=>r.req.some(q=>/chicken|fish|eggs|prawns|salmon/.test(q[0]))&&!r.safety).length"))
    veg = ["rice","cabbage","mushrooms","tomatoes","onion","potatoes","eggs","paneer","spinach","carrots","peas","lentils",
           "bread","pasta","chicken breast","banana","yogurt","cheese","noodles","chickpeas","brinjal","cauliflower","beans","oats"]
    bad = 0
    for _ in range(300):
        pan = random.sample(veg, random.randint(1, 5)); meal = random.choice(["any","breakfast","lunch","dinner","quick"]); mt = random.choice([0,0,15,30])
        r = pg.evaluate("""([pan,meal,mt])=>{S.pantry=pan.slice();S.meal=meal;S.maxTime=mt;S.focus=null;S.online={status:'done',list:[]};
            evaluate();return [liveScan().ready.length,choices().length,matchList().length]}""", [pan, meal, mt])
        if not (r[0] == r[1] == r[2]): bad += 1; print("MISMATCH", pan, meal, mt, r)
    print("counter-vs-results mismatches", bad, "/ 300")

    # Online lookup is off by default: no TheMealDB requests and no "Online discovery" section
    reqs = []
    pg2 = b.new_page(); pg2.on("request", lambda r: reqs.append(r.url) if "themealdb" in r.url or "/api/mealdb" in r.url else None)
    pg2.route("**/*", lambda r: r.abort() if r.request.url.startswith("http") else r.continue_())
    pg2.goto("file://" + str(ROOT / "index.html")); pg2.wait_for_timeout(600)
    pg2.evaluate("S.pantry=['rice','cabbage'];evaluate();S.online={status:'loading',list:[]};go('results');fetchOnline()"); pg2.wait_for_timeout(600)
    print("online lookup requests", len(reqs), "| online section shown", pg2.evaluate("!!document.body.innerText.match(/Online discovery/)"))
    print("errors", errs); b.close()
