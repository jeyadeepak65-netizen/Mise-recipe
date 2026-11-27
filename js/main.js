"use strict";
/* Start-up: build the dish list, restore the saved session, draw the first screen.
   If a saved session from an older version breaks the first draw, clear it once and reload. */
try {
  genRecipes(); auditData(); restore(); render(); if (S.results) fetchOnline();
  window.__miseReady = true;
} catch (err) {
  try { localStorage.removeItem("mise-session-v1"); } catch (e) {}
  var tried = false; try { tried = sessionStorage.getItem("mise-retry") === "1"; sessionStorage.setItem("mise-retry", "1"); } catch (e) {}
  if (!tried) location.reload(); else window.__miseFail && window.__miseFail("The app hit an error while starting: " + (err && err.message));
}
