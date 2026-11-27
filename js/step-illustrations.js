"use strict";
/* Step illustrations */

/* ---------- Step illustrations ---------- */
var uid = 0;
function mkRng(str) {
  var a = 7;
  for (var i = 0; i < str.length; i++) a = (Math.imul(a, 31) + str.charCodeAt(i)) >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function f1(n) { return Math.round(n * 10) / 10; }
function EL(x, y, rx, ry, rot, fill, ex) { return '<ellipse cx="' + f1(x) + '" cy="' + f1(y) + '" rx="' + rx + '" ry="' + ry + '" transform="rotate(' + Math.round(rot) + ' ' + f1(x) + ' ' + f1(y) + ')" fill="' + fill + '"' + (ex || "") + '/>'; }
function CI(x, y, r, fill, ex) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + r + '" fill="' + fill + '"' + (ex || "") + '/>'; }
function RC(x, y, w, h, rot, fill, ex) { return '<rect x="' + f1(x - w / 2) + '" y="' + f1(y - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + f1(Math.min(w, h) / 4) + '" transform="rotate(' + Math.round(rot) + ' ' + f1(x) + ' ' + f1(y) + ')" fill="' + fill + '"' + (ex || "") + '/>'; }
function rep(n, fn) { var o = ""; for (var i = 0; i < n; i++) o += fn(i); return o; }
function pick(s, raw, soft, gold) { return s === "raw" ? raw : (s === "soft" || !gold) ? soft : gold; }

var SPICE = { turmeric: "#E8B923", chilipowder: "#C8321F", masala: "#7A4A2B", mustard: "#2F241B", sugar: "#FFFFFF", flour: "#F6F1E3", salt: "#F4F4F2", coriander: "#B58B3F", tea: "#3E2A1E" };

var BASES = {
  eggraw: function (c) { return CI(120, 75, 60, "#F3D24A") + rep(10, function () { var p = c.pt(); return CI(p[0], p[1], 2 + c.r() * 2.5, "#FFF4B8", ' opacity=".7"'); }); },
  eggsoft: function (c) { return CI(120, 75, 60, "#F6DA55") + rep(14, function () { var p = c.pt(); return EL(p[0], p[1], 10, 6, c.r() * 180, "#FBE98A", ' opacity=".9"'); }); },
  eggset: function (c) { return CI(120, 75, 60, "#F1CB45") + rep(9, function () { var p = c.pt(); return EL(p[0], p[1], 11, 7, c.r() * 180, "#F7DC72"); }) + CI(120, 75, 54, "none", ' stroke="#D6A02A" stroke-width="5" opacity=".45"'); },
  sauce: function (c) { return CI(120, 75, 60, "#C03B28") + rep(10, function () { var p = c.pt(); return EL(p[0], p[1], 9, 5, c.r() * 180, "#A52E1E", ' opacity=".55"'); }) + rep(8, function () { var p = c.pt(); return CI(p[0], p[1], 2, "#E56B53", ' opacity=".8"'); }); },
  water: function (c) { return CI(120, 75, 60, "#BEE0EE", ' opacity=".85"') + rep(14, function () { var p = c.pt(); return CI(p[0], p[1], 2 + c.r() * 3, "none", ' stroke="#FFFFFF" stroke-width="1.2" opacity=".9"'); }); },
  milk: function (c) { return CI(120, 75, 60, "#F8F5EC") + rep(6, function () { var p = c.pt(); return CI(p[0], p[1], 3, "none", ' stroke="#E9E2D0" stroke-width="1"'); }); },
  dal: function (c) { return CI(120, 75, 60, "#D9A43D") + rep(12, function () { var p = c.pt(); return CI(p[0], p[1], 2 + c.r() * 3, "#EBC166", ' opacity=".8"'); }); },
  yogurt: function (c) { return CI(120, 75, 60, "#FCFCF7") + '<path d="M82 78 q20 -16 40 0 t40 0" fill="none" stroke="#EDEBDD" stroke-width="3" stroke-linecap="round"/>'; },
  porridge: function (c) { return CI(120, 75, 60, "#E9D6A9") + rep(18, function () { var p = c.pt(); return EL(p[0], p[1], 3.4, 1.8, c.r() * 180, "#F4E6C0"); }); },
  batter: function (c) { return CI(120, 75, 60, "#EBD27F") + rep(8, function () { var p = c.pt(); return CI(p[0], p[1], 2 + c.r() * 2, "#F7E8A8", ' opacity=".8"'); }); },
  chai: function (c) { return CI(120, 75, 60, "#C48A58") + CI(120, 75, 48, "#D3A06F", ' opacity=".8"') + rep(14, function () { var p = c.pt(); return CI(p[0], p[1], 2 + c.r() * 3, "#EBCBA3", ' opacity=".85"'); }); },
  dough: function (c) { return CI(120, 75, 44, "#F1E3BE", ' stroke="#E2D1A2" stroke-width="1.5"') + EL(108, 62, 16, 8, -25, "#FAF0D4", ' opacity=".8"'); },
  soup: function (c, st) { var h = /^[0-9A-Fa-f]{6}$/.test(st) ? st : "E7D9A8"; return CI(120, 75, 60, "#" + h) + rep(10, function () { var p = c.pt(); return CI(p[0], p[1], 2 + c.r() * 3, "none", ' stroke="#FFFFFF" stroke-opacity=".45" stroke-width="1"'); }); },
  oil: function (c) { return CI(120, 75, 60, "#F2D675", ' opacity=".26"') + '<path d="M78 56 q22 -16 50 -10" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".35"/>'; }
};

var ITEMS = {
  tomato: function (c, s) { return s === "raw" ? rep(c.n(9), function () { var p = c.pt(); return CI(p[0], p[1], 8, "#D9432E") + CI(p[0], p[1], 5.4, "#F08C70") + CI(p[0] + 1, p[1], 1.1, "#F7D77A"); }) : rep(c.n(12), function () { var p = c.pt(); return EL(p[0], p[1], 7, 4.8, c.r() * 180, "#B5301F") + CI(p[0] - 2, p[1] - 1.5, 1.6, "#E9674C", ' opacity=".8"'); }); },
  spinach: function (c, s) { return rep(c.n(s === "raw" ? 14 : 18), function () { var p = c.pt(); return s === "raw" ? EL(p[0], p[1], 10, 5.5, c.r() * 180, "#43964A") : EL(p[0], p[1], 6.5, 4, c.r() * 180, "#2C6B33"); }); },
  onion: function (c, s) { var col = pick(s, "#E9DCEF", "#EFD389", "#CF9638"); return rep(c.n(14), function () { var p = c.pt(); return CI(p[0], p[1], 7, "none", ' stroke="' + col + '" stroke-width="2.2"') + CI(p[0], p[1], 3.6, "none", ' stroke="' + col + '" stroke-width="1.6"'); }); },
  garlic: function (c, s) { var col = pick(s, "#F4EBC9", "#E8C468", "#C99236"); return rep(c.n(14), function () { var p = c.pt(); return EL(p[0], p[1], 3, 2.2, c.r() * 180, col); }); },
  chili: function (c, s) { var col = pick(s, "#3E9F4B", "#2F7E3B", "#2F7E3B"); return rep(c.n(9), function () { var p = c.pt(); return RC(p[0], p[1], 10, 2.8, c.r() * 180, col); }); },
  mushroom: function (c, s) { var col = pick(s, "#D8C2A5", "#B8946B", "#9A6B43"); return rep(c.n(10), function () { var p = c.pt(); return EL(p[0], p[1], 7.5, 5.5, c.r() * 180, col) + RC(p[0], p[1] + 5, 3.4, 3, 0, col); }); },
  potato: function (c, s) { var col = pick(s, "#EAD08F", "#E7C374", "#D79A3B"), ed = pick(s, "#D4B866", "#CFA24F", "#B5742A"); return rep(c.n(13), function () { var p = c.pt(); return RC(p[0], p[1], 9, 9, c.r() * 90, col, ' stroke="' + ed + '" stroke-width="1"'); }); },
  carrot: function (c, s) { var col = pick(s, "#F28C28", "#E27614", "#D26A10"); return rep(c.n(14), function () { var p = c.pt(); return RC(p[0], p[1], 6, 6, c.r() * 90, col); }); },
  bellpepper: function (c, s) { var col = pick(s, "#D6372C", "#B72B22", "#B72B22"); return rep(c.n(10), function () { var p = c.pt(); return RC(p[0], p[1], 14, 4.5, c.r() * 180, col); }); },
  chicken: function (c, s) { var col = pick(s, "#EDBFB0", "#F2DDBF", "#DCA45C"), ed = pick(s, "#D9A08F", "#D8BE96", "#B97F35"); return rep(c.n(8), function () { var p = c.pt(); return EL(p[0], p[1], 11, 4.8, c.r() * 180, col, ' stroke="' + ed + '" stroke-width=".8"'); }); },
  paneer: function (c, s) { var col = pick(s, "#F7F1DE", "#F1E2B0", "#E7C97C"); return rep(c.n(28), function () { var p = c.pt(); return RC(p[0], p[1], 6, 6, c.r() * 90, col, ' stroke="#E6DCB8" stroke-width=".6"'); }); },
  rice: function (c, s) { var col = pick(s, "#F6F3E7", "#FFFFFF", "#E6C677"); return rep(c.n(80), function () { var p = c.pt(); return EL(p[0], p[1], 3.2, 1.4, c.r() * 180, col, ' stroke="#E9E5D3" stroke-width=".4"'); }); },
  pasta: function (c, s) { var col = pick(s === "sauced" ? "soft" : s, "#E8CE80", "#F1D98C", "#F1D98C"); return rep(c.n(9), function (i) { var p = c.pt(), cc = s === "sauced" ? (i % 2 ? "#D8622E" : "#E7B64F") : col; return '<path d="M' + f1(p[0] - 14) + ' ' + f1(p[1]) + ' q7 -7 14 0 t14 0" fill="none" stroke="' + cc + '" stroke-width="3.4" stroke-linecap="round" transform="rotate(' + Math.round(c.r() * 180) + ' ' + f1(p[0]) + ' ' + f1(p[1]) + ')"/>'; }); },
  cheese: function (c, s) { return s === "melted" ? rep(3, function () { var p = c.pt(); return EL(p[0], p[1], 15, 9, c.r() * 180, "#F2B632", ' opacity=".92"') + EL(p[0] - 3, p[1] - 2, 5, 2.4, -20, "#FADB7A", ' opacity=".9"'); }) : rep(c.n(26), function () { var p = c.pt(); return RC(p[0], p[1], 7, 2, c.r() * 180, "#F5C945"); }); },
  bread: function (c, s) { var t = s === "toasted", w = c.vessel === "plate" ? 70 : 84, h = c.vessel === "plate" ? 64 : 76; return RC(120, 75, w, h, 0, t ? "#CF8F46" : "#F0D59E", ' stroke="' + (t ? "#A56C2D" : "#D8B673") + '" stroke-width="2.4"') + RC(120, 75, w - 14, h - 14, 0, t ? "#DDA45C" : "#F7E5BE"); },
  tortilla: function (c, s) {
    if (s === "folded") { var w = '<path d="M-36 0 A36 36 0 0 1 36 0 Z" fill="#DDB26B" stroke="#B9772E" stroke-width="2"/><path d="M-32 0 H32" stroke="#F2C14E" stroke-width="5" stroke-linecap="round"/>' + CI(-10, -14, 3, "#B9772E", ' opacity=".6"') + CI(12, -8, 2.6, "#B9772E", ' opacity=".6"'); return '<g transform="translate(94 82) rotate(-16)">' + w + '</g><g transform="translate(150 82) rotate(14)">' + w + '</g>'; }
    var r = c.vessel === "plate" ? 34 : 38, t = s === "toasted";
    return CI(120, 75, r, t ? "#DDB26B" : "#EBD4A2", ' stroke="' + (t ? "#B9772E" : "#D5B97F") + '" stroke-width="2"') + (t ? rep(9, function () { var a = c.r() * 6.283, d = (r - 8) * Math.sqrt(c.r()); return CI(120 + Math.cos(a) * d, 75 + Math.sin(a) * d, 2 + c.r() * 3, "#B9772E", ' opacity=".6"'); }) : "");
  },
  pancake: function (c, s) { var raw = s === "raw"; return CI(120, 75, 40, raw ? "#F2DE9A" : "#E7C56E", ' stroke="' + (raw ? "#E3C973" : "#C99E40") + '" stroke-width="2"') + rep(10, function () { var a = c.r() * 6.283, d = 32 * Math.sqrt(c.r()); return CI(120 + Math.cos(a) * d, 75 + Math.sin(a) * d, raw ? 2.4 : 3, raw ? "#FFF6CF" : "#C89235", ' opacity="' + (raw ? ".9" : ".6") + '"'); }); },
  banana: function (c) { return rep(c.n(11), function () { var p = c.pt(); return CI(p[0], p[1], 6.2, "#F8E7A0", ' stroke="#E3CB74" stroke-width="1.2"') + CI(p[0], p[1], 1.2, "#D9BE62"); }); },
  cucumber: function (c) { return rep(c.n(12), function () { var p = c.pt(); return CI(p[0], p[1], 7.2, "#DDEFC9", ' stroke="#78B05A" stroke-width="2"') + CI(p[0], p[1], 3, "#EAF6DC"); }); },
  avocado: function (c, s) { if (s === "mash") { var k = c.small ? .62 : 1; return EL(120, 75, 36 * k, 26 * k, -8, "#A6C85F") + rep(14, function () { var a = c.r() * 6.283, d = 24 * k * Math.sqrt(c.r()); return CI(120 + Math.cos(a) * d, 75 + Math.sin(a) * d, 2.4, "#C3DB86", ' opacity=".9"'); }); } return rep(c.n(7), function () { var p = c.pt(); return EL(p[0], p[1], 13, 6.5, c.r() * 180, "#B5D36C", ' stroke="#5E8A2E" stroke-width="1.6"'); }); },
  lemon: function (c) { return rep(c.n(4), function () { var p = c.pt(); return CI(p[0], p[1], 9, "#F6DB4A", ' stroke="#E2B91F" stroke-width="1.4"') + CI(p[0], p[1], 6.4, "#FBEA8A") + '<path d="M' + f1(p[0] - 6) + ' ' + f1(p[1]) + ' h12 M' + f1(p[0]) + ' ' + f1(p[1] - 6) + ' v12" stroke="#F6DB4A" stroke-width="1.2"/>'; }); },
  butter: function (c, s) { return s === "melted" ? EL(120, 75, 24, 17, 0, "#F4DC73", ' opacity=".85"') + EL(112, 70, 8, 4, -20, "#FBF0B0", ' opacity=".9"') : RC(c.small ? 120 : 120, 75, 18, 12, 0, "#F6E7A3", ' stroke="#E2CC82" stroke-width="1"'); },
  beans: function (c, s) { return s === "mash" ? EL(120, 75, 34, 24, 0, "#8A5744") + rep(12, function () { var a = c.r() * 6.283, d = 22 * Math.sqrt(c.r()); return CI(120 + Math.cos(a) * d, 75 + Math.sin(a) * d, 2.4, "#A87260", ' opacity=".9"'); }) : rep(c.n(18), function () { var p = c.pt(), r = c.r() * 180; return EL(p[0], p[1], 5.4, 3.2, r, "#8E4B37") + EL(p[0] - 1, p[1] - 1, 2, 1, r, "#B26B53"); }); },
  lentils: function (c, s) { var col = pick(s, "#E3AB3A", "#D49120"); return rep(c.n(70), function () { var p = c.pt(); return CI(p[0], p[1], 2.3, col); }); },
  oats: function (c) { return rep(c.n(44), function () { var p = c.pt(); return EL(p[0], p[1], 3.8, 2.2, c.r() * 180, "#E9D6AB", ' stroke="#CDB680" stroke-width=".6"'); }); },
  peas: function (c, s) { var col = pick(s, "#6FB75A", "#5CA148"); return rep(c.n(22), function () { var p = c.pt(); return CI(p[0], p[1], 3.4, col) + CI(p[0] - 1, p[1] - 1, 1, "#A5DB8F", ' opacity=".8"'); }); },
  ginger: function (c) { return rep(c.n(12), function () { var p = c.pt(); return RC(p[0], p[1], 6, 4, c.r() * 180, "#E6CE8F", ' stroke="#CDB36E" stroke-width=".6"'); }); },
  cumin: function (c) { return rep(c.n(26), function () { var p = c.pt(); return EL(p[0], p[1], 3, 1.3, c.r() * 180, "#7B5B38"); }); },
  poha: function (c, s) { var col = pick(s, "#F4EAC4", "#F0D45C"); return rep(c.n(36), function () { var p = c.pt(); return EL(p[0], p[1], 5, 2.4, c.r() * 180, col, ' stroke="#D7C58A" stroke-width=".5"'); }); },
  egg: function (c, s) {
    if (s === "poached") return [[-30, -14], [26, -18], [-6, 26]].map(function (o) { var x = 120 + o[0], y = 75 + o[1]; return EL(x, y, 15, 12, c.r() * 40 - 20, "#FFFFFF", ' stroke="#EFE7D8" stroke-width="1"') + CI(x, y, 6.2, "#F2A81D") + CI(x - 1.8, y - 2, 1.8, "#FAD27A"); }).join("");
    if (s === "bits") return rep(c.n(14), function () { var p = c.pt(); return RC(p[0], p[1], 6, 5, c.r() * 180, "#F5D545"); });
    if (s === "whole") return [[-24, 5], [0, -6], [26, 7]].map(function (o) { return EL(120 + o[0], 75 + o[1], 13, 16, c.r() * 30 - 15, "#F3E5CC", ' stroke="#DEC9A0" stroke-width="1.2"'); }).join("");
    return "";
  },
  cabbage: function (c, s) { return rep(c.n(34), function () { var p = c.pt(); return EL(p[0], p[1], 8.5, 2.1, c.r() * 180, c.r() < .5 ? pick(s, "#CFE6AE", "#D8EBA6", "#D6E39A") : pick(s, "#B7D98C", "#C3E093", "#C9D67E")) + (s === "golden" && c.r() < .35 ? EL(p[0] + 4, p[1], 2.5, 1.5, 0, "#B98A3E") : ""); }); },
  brinjal: function (c, s) { var fl = pick(s, "#EEE3B8", "#CDB583", "#B07E40"); return rep(c.n(13), function () { var p = c.pt(), r = c.r() * 90; return RC(p[0], p[1], 10, 10, r, "#4A2A5C") + RC(p[0], p[1], 6.5, 6.5, r, fl) + RC(p[0] - 1.5, p[1] - 1.5, 2.4, 2.4, r, "#fff", ' opacity=".35"'); }); },
  okra: function (c, s) { return rep(c.n(22), function () { var p = c.pt(); return CI(p[0], p[1], 4.6, pick(s, "#6FA13C", "#6A9A38", "#8A8B34"), ' stroke="#4F7A29" stroke-width="1"') + CI(p[0], p[1], 2.2, "#C3DC92") + CI(p[0] - .8, p[1], .6, "#7DA64A") + CI(p[0] + .9, p[1] + .4, .6, "#7DA64A"); }); },
  beetroot: function (c, s) { return rep(c.n(14), function () { var p = c.pt(), r = c.r() * 90; return RC(p[0], p[1], 9, 9, r, "#7E1745") + RC(p[0] - .5, p[1] - .5, 6, 6, r, "#B3306A") + RC(p[0] - 2, p[1] - 2, 2, 2, r, "#E47FAA", ' opacity=".6"'); }); },
  cauliflower: function (c, s) { var col = pick(s, "#F4ECD3", "#EFE2BC", "#DBA94F"); return rep(c.n(9), function () { var p = c.pt(); return CI(p[0], p[1], 7.5, "#E0D3AD") + CI(p[0] - 3, p[1] - 2, 4.8, col) + CI(p[0] + 3, p[1] - 2, 4.6, col) + CI(p[0], p[1] + 2.5, 4.9, col) + (s === "golden" ? CI(p[0] + 2, p[1] + 3, 2.4, "#B9822F", ' opacity=".7"') : ""); }); },
  gbeans: function (c, s) { return rep(c.n(18), function () { var p = c.pt(), r = c.r() * 180; return RC(p[0], p[1], 17, 3.6, r, pick(s, "#4C9A3A", "#4A8A34", "#6F8A33")) + RC(p[0], p[1] - .8, 15, 1, r, "#8BCB6B", ' opacity=".6"'); }); },
  sweetpotato: function (c, s) { return rep(c.n(13), function () { var p = c.pt(), r = c.r() * 90; return RC(p[0], p[1], 9.5, 9.5, r, pick(s, "#E48B35", "#E08A32", "#C9692A"), ' stroke="#B8571B" stroke-width="1"') + RC(p[0] - 1.5, p[1] - 1.5, 3, 3, r, "#F6BE7C", ' opacity=".6"'); }); },
  corn: function (c, s) { return rep(c.n(60), function () { var p = c.pt(); return CI(p[0], p[1], 2.7, pick(s, "#F4C531", "#F0BE2A", "#D9A022")) + CI(p[0] - .7, p[1] - .7, .8, "#FFF3B0", ' opacity=".8"'); }); },
  coconut: function (c) { return rep(c.n(36), function () { var p = c.pt(); return EL(p[0], p[1], 3.6, 1.4, c.r() * 180, "#FFFFFF", ' stroke="#EAE2D0" stroke-width=".4"'); }); },
  tofu: function (c, s) { return rep(c.n(12), function () { var p = c.pt(), r = c.r() * 40 - 20; return RC(p[0], p[1], 10, 9, r, pick(s, "#F6EBCB", "#F0DCAA", "#D9A04F"), ' stroke="' + (s === "golden" ? "#B8782E" : "#E3D4A8") + '" stroke-width="1"') + (s === "golden" ? RC(p[0], p[1], 6, 5, r, "#E8BE72", ' opacity=".7"') : ""); }); },
  noodles: function (c, s) { return rep(c.n(15), function () { var p = c.pt(), r = c.r() * 180, x = p[0], y = p[1]; return '<path d="M' + f1(x - 16) + ' ' + f1(y) + ' q8 -9 16 0 t16 0" fill="none" stroke="' + pick(s, "#EBD38C", "#E6C873", "#D9A94E") + '" stroke-width="2.7" stroke-linecap="round" transform="rotate(' + Math.round(r) + ' ' + f1(x) + ' ' + f1(y) + ')"/>'; }); },
  chickpeas: function (c, s) { return rep(c.n(20), function () { var p = c.pt(); return CI(p[0], p[1], 4.3, pick(s, "#E0BC78", "#D9B068", "#C58F3E")) + CI(p[0] - 1.2, p[1] - 1.2, 1.3, "#F7E2AD", ' opacity=".8"'); }); },
  currylf: function (c) { return rep(c.n(8), function () { var p = c.pt(); return EL(p[0], p[1], 6, 2.4, c.r() * 180, "#2F6B2A"); }); },
  herb: function (c) { return rep(4, function () { var p = c.pt(), r = c.r() * 360; return EL(p[0], p[1], 4.6, 2.6, r, "#3F9142") + EL(p[0] + 3, p[1] - 2, 4, 2.4, r + 70, "#58AA53") + EL(p[0] - 3, p[1] - 2, 3.8, 2.2, r - 60, "#2F7B38"); }); },
  omelette: function (c) { var g = '<path d="M62 82 Q120 14 178 82 Q120 98 62 82Z" fill="#F4D45A" stroke="#E2B63E" stroke-width="2.5"/><path d="M70 82 Q120 70 170 82" fill="none" stroke="#E7BD45" stroke-width="2"/>' + EL(104, 56, 12, 4, -30, "#FBE98A", ' opacity=".8"'); return c.hasBread ? '<g transform="translate(120 75) scale(.62) translate(-120 -75)">' + g + '</g>' : g; }
};

function sceneOf(spec, seed, opt) {
  var hero = !!(opt && opt.hero), dense = !!(opt && opt.dense), sc = hero ? 1.4 : dense ? 1.25 : 1, cm = hero ? 2.4 : dense ? 1.8 : 1;
  var pp = spec.split("|"), vessel = pp[0], toks = (pp[1] || "").split(",").filter(Boolean);
  var rnd = mkRng(seed), id = "k" + (++uid), cx = 120, cy = 75, inner = 52, clip = true, ves = "";
  if (vessel === "pan") { inner = 54; ves = '<rect x="176" y="68" width="58" height="14" rx="7" fill="#2A2E30"/><circle cx="120" cy="77" r="64" fill="#000" opacity=".18"/><circle cx="120" cy="75" r="63" fill="#2E3335"/><circle cx="120" cy="75" r="57" fill="url(#' + id + 'p)"/><circle cx="120" cy="75" r="63" fill="none" stroke="#5A6266" stroke-width="1.5"/>'; }
  else if (vessel === "pot") { inner = 52; ves = '<rect x="46" y="68" width="18" height="14" rx="5" fill="#8A9296"/><rect x="176" y="68" width="18" height="14" rx="5" fill="#8A9296"/><circle cx="120" cy="77" r="63" fill="#000" opacity=".16"/><circle cx="120" cy="75" r="62" fill="#B9C1C5"/><circle cx="120" cy="75" r="58" fill="#8F989D"/><circle cx="120" cy="75" r="54" fill="url(#' + id + 'p)"/>'; }
  else if (vessel === "bowl") { inner = 50; ves = '<circle cx="120" cy="79" r="64" fill="#000" opacity=".14"/><circle cx="120" cy="75" r="62" fill="#FFFFFF" stroke="#D3D9D6"/><circle cx="120" cy="75" r="55" fill="#EDF0EE"/><circle cx="120" cy="75" r="50" fill="url(#' + id + 'b)"/>'; }
  else if (vessel === "plate") { clip = false; ves = '<circle cx="120" cy="79" r="67" fill="#000" opacity=".14"/><circle cx="120" cy="75" r="66" fill="#FFFFFF" stroke="#D3D9D6"/><circle cx="120" cy="75" r="52" fill="#FBFCFB" stroke="#E4E8E6"/>'; }
  else { clip = false; ves = '<rect x="28" y="24" width="188" height="110" rx="10" fill="#000" opacity=".16"/><rect x="26" y="20" width="188" height="110" rx="10" fill="#C79B65"/><path d="M34 44 H206 M34 75 H206 M34 106 H206" stroke="#B88A55" stroke-width="1.2" opacity=".6"/><path d="M40 58 C80 52 120 64 200 56 M40 90 C90 98 140 84 200 94" stroke="#B88A55" stroke-width="1" fill="none" opacity=".5"/>'; }
  var small = toks.some(function (t) { return /^(bread|tortilla|pancake)/.test(t); });
  var c = { r: rnd, vessel: vessel, small: small, hasBread: toks.some(function (t) { return /^bread/.test(t); }),
    n: function (k) { var m = small ? Math.max(2, Math.round(k * .45)) : k; return (hero || dense) ? Math.round(m * (small ? 1.3 : cm)) : m; },
    pt: function () {
      if (vessel === "board") return small ? [cx + (rnd() * 2 - 1) * 30, cy + (rnd() * 2 - 1) * 22] : [cx + (rnd() * 2 - 1) * 72, cy + (rnd() * 2 - 1) * 38];
      var rr = (small ? 24 : (vessel === "plate" ? 38 : inner - 10)) / (small ? 1 : sc), a = rnd() * 6.283, d = rr * Math.sqrt(rnd());
      return [cx + Math.cos(a) * d, cy + Math.sin(a) * d];
    } };
  function item(x) { return '<g filter="url(#' + id + 's)"><g filter="url(#' + id + 'd)">' + (sc > 1 && !small ? '<g transform="translate(120 75) scale(' + sc + ') translate(-120 -75)">' + x + '</g>' : x) + '</g></g>'; }
  var body = "";
  toks.forEach(function (t) {
    var a = t.split(":"), nm = a[0], st = a[1] || "raw";
    if (nm === "egg" && /^(raw|soft|set|golden)$/.test(st)) nm = "egg" + (st === "golden" ? "set" : st);
    if (BASES[nm]) body += BASES[nm](c, a[1]);
    else if (ITEMS[nm]) body += item(ITEMS[nm](c, st));
    else if (SPICE[nm]) body += item(rep(c.n(30), function () { var p = c.pt(); return CI(p[0], p[1], 1.8 + c.r() * 1.2, SPICE[nm], ' opacity=".9"'); }));
    else if (/^o\d+$/.test(nm)) { var h = +nm.slice(1), l = st === "golden" ? 42 : 56; body += item(rep(c.n(14), function () { var p = c.pt(); return CI(p[0], p[1], 3.5 + c.r() * 3, "hsl(" + h + ",50%," + l + "%)"); })); }
  });
  var defs = '<defs>' +
    '<filter id="' + id + 's" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx=".4" dy="1.3" stdDeviation=".9" flood-color="#1b1208" flood-opacity=".42"/></filter>' +
    '<filter id="' + id + 'd"><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="2" seed="' + (Math.floor(rnd() * 90) + 1) + '" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter>' +
    '<radialGradient id="' + id + 'v" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></radialGradient>' +
    '<radialGradient id="' + id + 'h" cx=".3" cy=".25" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".30"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="' + id + 'p" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#5E676B"/><stop offset="1" stop-color="#2E3437"/></radialGradient>' +
    '<radialGradient id="' + id + 'b" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E1E7E4"/></radialGradient>' +
    '<clipPath id="' + id + 'c"><circle cx="120" cy="75" r="' + (inner - 1) + '"/></clipPath></defs>';
  return '<svg class="' + (hero ? "hero" : "") + '" viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + defs + (hero ? '<defs><linearGradient id="' + id + 't" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EBD9B9"/><stop offset="1" stop-color="#D3B787"/></linearGradient><radialGradient id="' + id + 'x" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#2B1B0A" stop-opacity="0"/><stop offset="1" stop-color="#2B1B0A" stop-opacity=".32"/></radialGradient></defs><rect width="240" height="150" fill="url(#' + id + 't)"/><path d="M0 30 C60 24 120 38 240 28 M0 70 C70 78 150 62 240 72 M0 112 C60 104 140 120 240 110" stroke="#B99A66" stroke-opacity=".28" stroke-width="1.4" fill="none"/><g transform="translate(120 76) scale(1.1) translate(-120 -75)">' : '<rect width="240" height="150" style="fill:var(--tile)"/>') + ves +
    (clip ? '<g clip-path="url(#' + id + 'c)">' + body + '<circle cx="120" cy="75" r="' + inner + '" fill="url(#' + id + 'v)"/><circle cx="120" cy="75" r="' + inner + '" fill="url(#' + id + 'h)"/></g>' : '<g>' + body + '</g>') + (hero ? '</g><rect width="240" height="150" fill="url(#' + id + 'x)"/>' : '') + (opt && opt.fx ? fxSvg(opt.fx, rnd, id) : '') + '</svg>';
}

var KEYS = [
  [/sweet potato/, "sweetpotato"], [/green bean|french bean/, "gbeans"], [/brinjal|eggplant|aubergine/, "brinjal"], [/cabbage/, "cabbage"], [/cauliflower/, "cauliflower"],
  [/okra|bhindi/, "okra"], [/beet/, "beetroot"], [/\bcorn\b/, "corn"], [/coconut/, "coconut"], [/tofu/, "tofu"], [/noodle/, "noodles"], [/chickpea|chana/, "chickpeas"],
  [/dosa batter|uthappam|batter/, "batter"], [/besan|gram flour/, "batter"], [/\bpoha\b/, "poha"], [/\btea\b/, "tea"], [/garam masala|masala/, "masala"], [/coriander powder|coriander seed/, "coriander"],
  [/curry leaf|curry leaves/, "currylf"], [/coriander leaf|coriander leaves|cilantro/, "herb"],
  [/egg/, "egg"], [/tomato/, "tomato"], [/spinach|kale|greens|lettuce/, "spinach"], [/onion|shallot|leek/, "onion"], [/garlic/, "garlic"], [/chil+i|jalape/, "chili"],
  [/mushroom/, "mushroom"], [/potato/, "potato"], [/carrot/, "carrot"], [/pepper|capsicum/, "bellpepper"],
  [/chicken|turkey|beef|lamb|pork|steak|mince|bacon|sausage|fish|salmon|prawn|shrimp|tuna/, "chicken"], [/paneer|tofu/, "paneer"], [/rice/, "rice"],
  [/pasta|spaghetti|noodle|macaroni|penne|linguine/, "pasta"], [/cheese|parmesan|cheddar|mozzarella|feta/, "cheese"], [/bread|toast|bun\b|baguette/, "bread"],
  [/tortilla|wrap|roti|chapati|naan/, "tortilla"], [/banana/, "banana"], [/cucumber/, "cucumber"], [/avocado/, "avocado"], [/lemon|lime/, "lemon"],
  [/butter|ghee/, "butter"], [/bean|chickpea/, "beans"], [/lentil|dal\b/, "lentils"], [/oat/, "oats"], [/\bpea/, "peas"], [/ginger/, "ginger"], [/cumin/, "cumin"],
  [/turmeric/, "turmeric"], [/mustard/, "mustard"], [/milk|cream/, "milk"], [/yogh?urt|curd/, "yogurt"], [/flour/, "flour"], [/sugar/, "sugar"]
];
function itemKey(name) {
  var n = name.toLowerCase();
  for (var i = 0; i < KEYS.length; i++) if (KEYS[i][0].test(n)) return KEYS[i][1];
  var h = 0; for (var j = 0; j < n.length; j++) h = (h * 31 + n.charCodeAt(j)) % 360;
  return "o" + h;
}

function autoScene(r, i) {
  var st = r.steps[i], t = (st[0] + " " + st[1]).toLowerCase(), total = r.steps.length;
  var vessel = /boil|simmer|stock|soup|saucepan|\bpot\b/.test(t) ? "pot" : /chop|slice|dice|\bcut\b|peel|mince|knead|roll out/.test(t) ? "board" : /mix|whisk|combine|marinat|bowl|season|batter|stir together/.test(t) ? "bowl" : /serve|plate|garnish|sprinkle|drizzle|top with|rest/.test(t) ? "plate" : "pan";
  var late = i >= Math.ceil(total / 2);
  var state = /golden|brown|crisp|sear|fry|saut|roast|bake|grill|char/.test(t) ? (late ? "golden" : "soft") : /soft|tender|simmer|cook|stew|steam|wilt|boil/.test(t) ? "soft" : "raw";
  if (vessel === "board") state = "raw";
  var toks = [], seen = {};
  r.req.forEach(function (q) {
    var k = itemKey(q[0]), word = q[0].split(" ")[0].slice(0, 5);
    if (!seen[k] && t.indexOf(word) > -1) { seen[k] = 1; toks.push(k + ":" + state); }
  });
  if (!toks.length) r.req.slice(0, 3).forEach(function (q) { var k = itemKey(q[0]); if (!seen[k]) { seen[k] = 1; toks.push(k + ":" + state); } });
  if (vessel === "pot" && /water|boil|simmer/.test(t)) toks.unshift("water");
  if (vessel === "pan" && /oil|fry|saut|sear|heat/.test(t)) toks.unshift("oil");
  return vessel + "|" + toks.slice(0, 5).join(",");
}
