"use strict";
/* Sound, wake lock, confetti */

/* ---------- Sound, wake lock, confetti ---------- */
function unlockAudio() { try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); if (audioCtx.state === "suspended") audioCtx.resume(); } catch (e) {} }
function beep() { try { unlockAudio(); [0, .3, .6].forEach(function (d) { var o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.type = "sine"; o.frequency.value = 880; g.gain.setValueAtTime(.0001, audioCtx.currentTime + d); g.gain.exponentialRampToValueAtTime(.2, audioCtx.currentTime + d + .02); g.gain.exponentialRampToValueAtTime(.0001, audioCtx.currentTime + d + .22); o.connect(g); g.connect(audioCtx.destination); o.start(audioCtx.currentTime + d); o.stop(audioCtx.currentTime + d + .25); }); } catch (e) {} }
var wake = null;
function keepAwake(on) { try { if (on && navigator.wakeLock) navigator.wakeLock.request("screen").then(function (l) { wake = l; }, function () {}); else if (!on && wake) { wake.release(); wake = null; } } catch (e) {} }
document.addEventListener("visibilitychange", function () { if (!document.hidden && S.fo != null) keepAwake(true); });
function confetti() {
  if (reduceMotion()) return;
  var c = document.createElement("canvas"); c.className = "confetti"; c.setAttribute("aria-hidden", "true"); document.body.appendChild(c);
  var w = c.width = window.innerWidth, h = c.height = window.innerHeight, x = c.getContext("2d"), cols = ["#244C3A", "#D88A49", "#548363", "#F2C14E", "#DDE8D5", "#E36A4F"], ps = [];
  for (var i = 0; i < 110; i++) ps.push({ x: w / 2 + (Math.random() - .5) * 120, y: h * .62, vx: (Math.random() - .5) * 12, vy: -(6 + Math.random() * 10), r: 4 + Math.random() * 5, a: Math.random() * 6, va: (Math.random() - .5) * .4, c: cols[i % cols.length] });
  var t0 = performance.now();
  (function frame(t) {
    var k = (t - t0) / 2200; x.clearRect(0, 0, w, h);
    ps.forEach(function (p) { p.vy += .32; p.x += p.vx; p.y += p.vy; p.a += p.va; x.save(); x.globalAlpha = Math.max(0, 1 - k); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); x.restore(); });
    if (k < 1) requestAnimationFrame(frame); else c.remove();
  })(t0);
  buzz([30, 40, 30, 40, 80]);
}
function cookedCount() { try { return +localStorage.getItem("mise-cooked") || 0; } catch (e) { return 0; } }
function celebrate() {
  if (!S.recipe || S.celebrated === S.recipe.id) return;
  S.celebrated = S.recipe.id;
  try { localStorage.setItem("mise-cooked", cookedCount() + 1); } catch (e) {}
  confetti();
}
