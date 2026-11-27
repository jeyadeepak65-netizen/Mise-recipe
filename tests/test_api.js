// Tests for api/mealdb.js with a mocked fetch. Run: node tests/test_api.js
const assert = require("assert");
const handler = require("../api/mealdb.js");
function mock(path) {
  const out = { headers: {} };
  const res = { status(c) { out.code = c; return res; }, json(b) { out.body = b; return res; }, setHeader(k, v) { out.headers[k] = v; } };
  return { req: { query: { path } }, res, out };
}
(async () => {
  let called = null;
  global.fetch = async (u) => { called = u; return { ok: true, status: 200, json: async () => ({ meals: [] }) }; };
  delete process.env.MEALDB_KEY;
  let m = mock("filter.php?i=rice"); await handler(m.req, m.res);
  assert.equal(m.out.code, 503); assert.equal(called, null, "must not call upstream without a key");
  process.env.MEALDB_KEY = "secret123";
  m = mock("filter.php?i=rice"); await handler(m.req, m.res);
  assert.equal(m.out.code, 200); assert(called.includes("/secret123/filter.php?i=rice"), called); assert.equal(m.out.headers["Cache-Control"], "no-store");
  for (const bad of ["../admin", "random.php?i=x", "filter.php?i=a&b=c", "filter.php", ""]) {
    m = mock(bad); await handler(m.req, m.res); assert.equal(m.out.code, 400, bad);
  }
  global.fetch = async () => { throw new Error("down"); }; m = mock("list.php?i=list"); await handler(m.req, m.res); assert.equal(m.out.code, 502);
  console.log("api tests passed");
})().catch((e) => { console.error(e); process.exit(1); });
