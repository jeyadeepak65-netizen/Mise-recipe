/* Vercel serverless proxy for TheMealDB. Keeps the API key on the server.
   Set MEALDB_KEY in Vercel -> Settings -> Environment Variables (required: the public test key is not used on the deployed site). */
const ALLOWED = /^(list|filter|lookup)\.php\?i=[\w%.\-]+$/;

module.exports = async (req, res) => {
  const path = String(req.query.path || "");
  if (!ALLOWED.test(path)) return res.status(400).json({ error: "Unsupported path" });
  const key = process.env.MEALDB_KEY;
  if (!key) return res.status(503).json({ error: "Online lookup is not configured" });
  try {
    const upstream = await fetch(`https://www.themealdb.com/api/json/v1/${key}/${path}`);
    res.setHeader("Cache-Control", "no-store"); // TheMealDB caching terms not confirmed
    res.status(upstream.status).json(await upstream.json());
  } catch (err) {
    res.status(502).json({ error: "Recipe source unavailable" });
  }
};
