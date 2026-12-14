// Sun 2 Energy system builder: calculation core (no DOM). Ported 1:1 from the approved design canvas.
// ILLUSTRATIVE ESTIMATE ONLY. Every figure must be reviewed before launch (see README).
(function (root) {
  var ROOF = { S: 1, SESW: 0.95, EW: 0.82, N: 0.6 };
  function calc(st) {
    var bill = st.bill, panels = st.panels, batt = st.batt, offgrid = st.offgrid, roof = st.roof;
    var PEAK = 0.27, OFF = 0.07, EXP = 0.15, STD = 200;
    var RISE = st.show74 ? 0.074 : 0.04, ALT = st.show74 ? 1.04 : 1.074;
    var kwp = panels * 0.43, gen = kwp * 950 * (ROOF[roof] || 1), bk = batt * 5;
    var house = Math.max(0, (bill - STD) / PEAK);
    var evK = st.ev2 ? 5000 : st.ev ? 2500 : 0, hpK = st.hp ? 4000 : 0;
    var usage = house + hpK;
    var baseline = STD + usage * PEAK + evK * OFF;
    var direct = Math.min(gen * 0.45, usage * 0.35);
    var surplus = gen - direct;
    var bSolar = Math.min(surplus * 0.65, bk * 0.9 * 200);
    var exp = surplus - bSolar;
    var evSolar = Math.min(exp * 0.35, evK * 0.3);
    exp -= evSolar;
    var rem = usage - direct - bSolar;
    var bOff = bk > 0 ? Math.min(rem * 0.85, Math.max(0, bk * 0.9 * 365 - bSolar)) : 0;
    var grid = rem - bOff;
    var newBill = Math.max(0, STD + grid * PEAK + bOff * OFF + (evK - evSolar) * OFF - exp * EXP);
    var saving = Math.max(0, baseline - newBill);
    var og = !!offgrid && batt > 0;
    var any = panels > 0 || batt > 0;
    var cost = any ? 2000 + panels * 350 + batt * 2600 + (og ? 1400 : 0) : 0;
    var hours = bk > 0 ? (bk * 0.9) / (usage / 8760) : 0;
    var years = [], cum = 0, payback = null, cumBefore = 0, cumAfter = 0, cumBefore74 = 0, cum74 = 0;
    for (var y = 1; y <= 20; y++) {
      var s = saving * Math.pow(1 + RISE, y - 1) * Math.pow(0.995, y - 1);
      var prev = cum; cum += s;
      var outlay = cost + (y >= 12 && batt > 0 ? batt * 2600 * 0.7 : 0);
      if (payback === null && cost > 0 && cum >= cost) payback = y - 1 + (cost - prev) / s;
      var before = baseline * Math.pow(1 + RISE, y - 1);
      cumBefore += before; cumAfter += before - s;
      cumBefore74 += baseline * Math.pow(ALT, y - 1); cum74 += saving * Math.pow(ALT, y - 1) * Math.pow(0.995, y - 1);
      years.push({ y: y, cum: cum, outlay: outlay, yearSave: s, cumBefore: cumBefore, cumAfter: cumAfter + outlay, cumBefore74: cumBefore74, cum74: cum74 });
    }
    var replace = batt > 0 ? batt * 2600 * 0.7 : 0;
    return { kwp: kwp, gen: gen, saving: saving, baseline: baseline, newBill: newBill, peakShare: usage ? grid / usage : 0, exp: exp, bOff: bOff, offSave: bOff * (PEAK - OFF), backup: og, hours: hours, cost: cost, replace: replace, years: years, total20: cum, net20: cum - cost - replace, payback: payback };
  }
  function optimise(st, goal) {
    var best = null, maxP = st.lockPanels ? (st.panelLimit == null ? st.panels : st.panelLimit) : 16;
    for (var p = 0; p <= maxP; p += 2) for (var b = 0; b <= 3; b++) {
      var t = {}; for (var k in st) t[k] = st[k]; t.panels = p; t.batt = b; t.offgrid = false;
      var r = calc(t);
      var sc = goal === 'roi' ? r.net20 : -r.payback;
      var bs = best && (goal === 'roi' ? best.r.net20 : -best.r.payback);
      if (r.cost > 0 && r.payback && (!best || sc > bs)) best = { p: p, b: b, r: r };
    }
    return best;
  }
  var api = { calc: calc, optimise: optimise, ROOF: ROOF };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.S2ECalc = api;
})(typeof window !== 'undefined' ? window : this);
