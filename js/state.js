"use strict";
/* State */

/* ---------- State ---------- */
var S = { view: "inputs", pantry: [], meal: "any", maxTime: 0, query: "", results: null, recipe: null, done: [], checked: {}, timer: null, online: { status: "idle", list: [] }, onlineMap: {}, photos: {} };
var tick = null; S.people=2; S.amounts={}; S.timers={};
