"use strict";
/* Recipe lookups go through /api/mealdb (see api/mealdb.js) so a private key never ships to the browser.
   On localhost or when opened from disk there is no serverless function, so fall back to TheMealDB's public test key. */
/* Online recipe lookup (TheMealDB) is OFF by default. TheMealDB's public test key is for testing and personal use, not for a public site.
   To turn it on: get a supporter key, set MEALDB_KEY in Vercel, then set ONLINE_LOOKUP = true. */
var ONLINE_LOOKUP = false;
var MEALDB_DIRECT = "https://www.themealdb.com/api/json/v1/1/";
function mealUrl(path) {
  var local = location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  return local ? MEALDB_DIRECT + path : "/api/mealdb?path=" + encodeURIComponent(path);
}
