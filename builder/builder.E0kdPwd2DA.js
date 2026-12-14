/* Sun 2 Energy "Build your system" page hook-up. Needs calc.js loaded first (window.S2ECalc).
   Hooks: data-bd="bill|roof|batt|optimise|chart|panels|offgrid|lock|show74|ev|ev2|hp", data-val on pills, #bd-viewer iframe.
   ILLUSTRATIVE ESTIMATES: every figure must be reviewed before launch. */
(function () {
  'use strict';
  var C = window.S2ECalc; if (!C) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var gbp = function (n) { return '£' + Math.round(n).toLocaleString('en-GB'); };
  var MODES = [
    { id: 'day', time: '05:30–16:00' }, { id: 'peak', time: '16:00–19:00' },
    { id: 'offpeak', time: '00:30–05:30' }, { id: 'outage', time: 'Any time' }
  ];
  var S = { bill: 1800, panels: 10, batt: 1, offgrid: true, roof: 'S', ev: false, ev2: false, hp: false, show74: false,
    lockPanels: false, panelLimit: null, optimised: false, mode: 'day', playing: true };
  var viewerReady = false, timer = null;

  function post() {
    var f = $('#bd-viewer'); if (!f || !f.contentWindow) return;
    f.contentWindow.postMessage({ type: 's2e-config', config: { panels: S.panels, batteries: S.batt, offgrid: S.offgrid && S.batt > 0, mode: S.mode } }, '*');
  }
  window.addEventListener('message', function (e) { if (e.data && e.data.type === 's2e-ready') { viewerReady = true; post(); } });
  var vf = $('#bd-viewer'); if (vf) vf.addEventListener('load', post);

  // ---- helpers
  function leafByText(txt, root) {
    return $$('*', root || document).filter(function (el) { return !el.children.length && el.textContent.trim() === txt; });
  }
  function setRow(label, value) {
    leafByText(label).forEach(function (l) { var v = l.nextElementSibling; if (v) v.textContent = value; });
  }
  var tracked = {};
  function track(key, defaultText) { tracked[key] = leafByText(defaultText).filter(function (el) { return !el.closest('[data-bd]') || true; }); }
  function put(key, v) { (tracked[key] || []).forEach(function (el) { el.textContent = v; }); }

  // sliding thumb for pill groups
  var lastIdx = {};
  function thumb(group, n, idx) {
    var t = $('.bdx-thumb', group); if (!t) return;
    var key = group.getAttribute('data-bd'), prev = lastIdx[key];
    t.style.opacity = idx < 0 ? 0 : 1; if (idx < 0) return;
    var E = 'cubic-bezier(.3,.8,.3,1)', fwd = prev == null || idx >= prev;
    var lead = '.34s ' + E, lag = '.5s ' + E + ' .06s';
    t.style.transition = 'left ' + (fwd ? lag : lead) + ', right ' + (fwd ? lead : lag) + ', opacity .2s';
    var u = '((100% - 8px - ' + (n - 1) * 2 + 'px) / ' + n + ' + 2px)';
    t.style.left = 'calc(4px + ' + idx + ' * ' + u + ')';
    t.style.right = 'calc(4px + ' + (n - 1 - idx) + ' * ' + u + ')';
    lastIdx[key] = idx;
  }
  function markPills(group, val) {
    var pills = $$('[data-val]', group), idx = -1;
    pills.forEach(function (p, i) { var on = p.getAttribute('data-val') === String(val); p.classList.toggle('bdx-seg-on', on); if (on) idx = i; });
    thumb(group, pills.length, idx);
  }
  function setSwitch(sw, on) {
    if (!sw) return;
    var k = sw.firstElementChild; if (!k) return;
    var cs = getComputedStyle(sw), pad = (parseFloat(cs.paddingLeft) || 0) * 2;
    var travel = Math.max(0, sw.clientWidth - pad - k.offsetWidth);
    sw.style.justifyContent = 'flex-start';
    sw.style.transition = 'background-color .25s, border-color .25s';
    k.style.transition = 'transform .3s cubic-bezier(.3,.8,.3,1), background-color .25s';
    k.style.transform = 'translateX(' + (on ? travel : 0) + 'px)';
    sw.style.background = on ? '#03636a' : 'transparent';
    sw.style.borderColor = on ? '#03636a' : 'rgba(6,52,58,.35)';
    k.style.background = on ? '#f4fbfb' : '#06343a';
  }


  // ---- chart A (bills with and without solar)
  function renderChart(c) {
    var svg = $('#bd-chart svg'); if (!svg) return;
    var Y = c.years, max = Math.max.apply(null, [1].concat(Y.map(function (y) { return y.cumBefore; })));
    var X = function (yr) { return yr / 20 * 1000; }, YA = function (v) { return 280 - v / max * 268; };
    var pts = function (a) { return a.map(function (q) { return X(q[0]).toFixed(1) + ',' + YA(q[1]).toFixed(1); }).join(' '); };
    var before = [[0, 0]].concat(Y.map(function (y) { return [y.y, y.cumBefore]; }));
    var after = [[0, 0]].concat(Y.map(function (y) { return [y.y, y.cumBefore - y.cum]; }));
    var poly = $('polygon', svg), lines = $$('polyline', svg), vline = $$('line', svg)[0];
    if (poly) poly.setAttribute('points', c.saving > 0 ? pts(before.concat(after.slice().reverse())) : '');
    if (lines[0]) lines[0].setAttribute('points', pts(before));
    if (lines[1]) lines[1].setAttribute('points', pts(after));
    var pay = c.payback;
    if (vline) { var px = pay ? X(pay) : -10; vline.setAttribute('x1', px); vline.setAttribute('x2', px); }
    var pl = $('.bdx-paylab');
    if (pl) {
      pl.style.display = pay ? '' : 'none';
      if (pay) { pl.style.left = (pay / 20 * 100) + '%'; var tn = $$('*', pl).filter(function (e) { return !e.children.length; })[0] || pl; tn.textContent = 'Savings cover system cost · Year ' + Math.ceil(pay); }
    }
    var last = Y[19], rate = S.show74 ? '7.4%' : '4%';
    var L = [
      { label: S.show74 ? 'Without solar at ' + rate : 'Without solar', value: gbp(last.cumBefore), y: YA(last.cumBefore) },
      { label: S.show74 ? 'With Sun2Energy at ' + rate : 'With Sun2Energy', value: gbp(last.cumBefore - last.cum), y: YA(last.cumBefore - last.cum) }
    ].sort(function (a, b) { return a.y - b.y; });
    L.forEach(function (l, i) { l.p = Math.max(l.y, 18, i ? L[i - 1].p + 46 : 18); });
    for (var i = L.length - 1; i >= 0; i--) { var lim = i === L.length - 1 ? 262 : L[i + 1].p - 46; if (L[i].p > lim) L[i].p = lim; }
    var rows = $$('.bdx-cl2');
    // rows are in page order: without solar, with Sun2Energy
    var order = rows.map(function (r) { return /Without/i.test(r.textContent) ? 0 : 1; });
    rows.forEach(function (r, ri) {
      var want = order[ri] === 0 ? L.filter(function (l) { return /^Without/.test(l.label); })[0] : L.filter(function (l) { return /^With S/.test(l.label); })[0];
      var leaves = $$('*', r).filter(function (e) { return !e.children.length && e.textContent.trim(); });
      if (leaves[0]) leaves[0].textContent = want.label; if (leaves[1]) leaves[1].textContent = want.value;
      r.style.top = want.p + 'px';
    });
  }

  function render() {
    var c = C.calc(S), hasB = S.batt > 0, hasP = S.panels > 0;
    markPills($('[data-bd=bill]'), S.bill / 12);
    markPills($('[data-bd=roof]'), S.roof);
    markPills($('[data-bd=batt]'), S.batt);
    markPills($('[data-bd=optimise]'), S.optimised || '');
    var chartGrp = $('[data-bd=chart]');
    ['ev', 'ev2', 'hp'].forEach(function (id) {
      var el = $('[data-bd=' + id + ']'); if (!el) return;
      el.style.transition = 'background-color .25s ease, color .25s ease, border-color .25s ease';
      el.style.backgroundColor = S[id] ? 'rgba(6,52,58,1)' : 'rgba(6,52,58,0)';
      el.style.color = S[id] ? '#f4fbfb' : '#06343a';
      var bx = $('.bdx-box', el);
      if (bx) {
        bx.style.transition = 'background-color .25s ease, border-color .25s ease, background-size .25s ease';
        bx.style.backgroundColor = S[id] ? '#eafd52' : 'transparent';
        bx.style.borderColor = S[id] ? '#eafd52' : '';
        bx.style.backgroundRepeat = 'no-repeat'; bx.style.backgroundPosition = 'center';
        bx.style.backgroundImage = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 8.5l3 3 6-6.5' fill='none' stroke='%2306343a' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")";
        bx.style.backgroundSize = S[id] ? '100% 100%' : '0% 0%';
      }
      el.setAttribute('aria-pressed', S[id]);
    });
    var gate = $('[data-bd=offgrid]');
    if (gate) { setSwitch($('.bdx-sw-1,.bdx-sw', gate), c.backup); gate.style.opacity = hasB ? 1 : 0.45; gate.style.cursor = hasB ? 'pointer' : 'not-allowed'; }
    setSwitch($('.bdx-sw', $('[data-bd=lock]')), S.lockPanels);
    var b74 = $('[data-bd=show74]');
    if (b74) { setSwitch($('.bdx-sw', b74), S.show74); b74.style.background = S.show74 ? '#03636a' : 'transparent'; b74.style.color = S.show74 ? '#f4fbfb' : ''; }
    var pn = $('[data-bd=panels]');
    if (pn) { var num = $$('*', pn).filter(function (e) { return !e.children.length && /^\d+$/.test(e.textContent.trim()); })[0]; if (num) num.textContent = S.panels; }
    leafByText('Which way does your roof face?');
    // notes
    var roofPct = Math.round(C.ROOF[S.roof] * 100) + '% of south-facing output';
    $$('*').filter(function (e) { return !e.children.length && /of south-facing output$/.test(e.textContent.trim()); }).forEach(function (e) { e.textContent = roofPct; });
    $$('*').filter(function (e) { return !e.children.length && /kWp\s*·\s*about|Add panels to generate/.test(e.textContent); }).forEach(function (e) {
      e.textContent = hasP ? c.kwp.toFixed(1) + ' kWp · about ' + Math.round(c.gen).toLocaleString('en-GB') + ' kWh a year' : 'Add panels to generate your own power';
    });
    $$('*').filter(function (e) { return !e.children.length && /^(Runs your home from the battery|Without it, your home goes dark|Needs a battery)/.test(e.textContent.trim()); }).forEach(function (e) {
      e.textContent = !hasB ? 'Needs a battery. Select one above to add backup.' : (S.offgrid ? 'Runs your home from the battery in a power cut: about ' + Math.round(c.hours) + ' hours from full.' + (hasP ? ' Solar keeps recharging it by day, up to the battery’s capacity.' : '') : 'Without it, your home goes dark when the grid does.');
    });
    // results
    setRow('Monthly bill after', gbp(c.newBill / 12) + ' / month');
    setRow('Annual bill after', gbp(c.newBill) + ' / yr');
    setRow('Off-peak battery saving', hasB ? gbp(c.offSave) + ' / yr' : '—');
    setRow('Energy bought at full rate', Math.round(c.peakShare * 100) + '%');
    setRow('Payback', c.payback ? c.payback.toFixed(1) + ' yrs' : (c.cost ? '20+ yrs' : '—'));
    setRow('Power-cut backup', c.backup ? (hasP ? '~' + Math.round(c.hours) + ' hrs + solar top-up' : '~' + Math.round(c.hours) + ' hrs from full') : 'None');
    setRow('System cost', c.cost ? gbp(c.cost) : '—');
    setRow('Breaks even', c.payback ? 'Year ' + Math.ceil(c.payback) : (c.cost ? '20+' : '—'));
    setRow('20-year net return', c.cost ? gbp(c.net20) : '—');
    put('saving', gbp(c.saving)); put('net', c.cost ? gbp(c.net20) : '—'); put('total', gbp(c.total20));
    // mode caption
    var cap = $('.bdx-cap');
    if (cap) {
      var cur = MODES.filter(function (m) { return m.id === S.mode; })[0];
      var captions = {
        day: hasP ? 'Your panels power the house' + (hasB ? ', top up the battery' : '') + ' and export the surplus for SEG income.' : 'No panels yet: every unit you use comes from the grid at the full rate.',
        offpeak: hasB ? 'The battery charges from the grid at the cheap off-peak rate while you sleep.' : 'Without a battery you can’t bank cheap overnight power for later.',
        peak: hasB ? 'Your battery runs the house through the most expensive hours. The grid sits idle.' : 'Peak hours: without storage, you’re buying at the highest rate.',
        outage: c.backup ? 'The grid is down. The gateway isolates your home and runs it from the battery: about ' + Math.round(c.hours) + ' hours from full.' + (hasP ? ' By day your panels recharge it, up to its capacity, so backup keeps going.' : '') : (!hasB ? 'The grid is down. With no battery to draw on, your home goes dark with it.' : 'The grid is down, and without an off-grid gateway your home goes dark with it.')
      };
      var kids = $$('span,div,p', cap).filter(function (e) { return !e.children.length; });
      if (kids[0]) kids[0].textContent = cur.time; if (kids[1]) kids[1].textContent = captions[S.mode];
    }
    renderChart(c); renderModes(); post();
  }

  // ---- modes + auto-advance
  var slider = null, sliderReady = false;
  function moveSlider(instant) {
    var wrap = $('.bdx-modes'), cur = $('.bdx-mode-on');
    if (!wrap || !cur) return;
    if (!slider) {
      slider = document.createElement('div'); slider.className = 'bdx-mode-slider'; slider.setAttribute('aria-hidden', 'true');
      wrap.style.position = 'relative'; wrap.insertBefore(slider, wrap.firstChild);
    }
    var w = cur.offsetWidth, h = cur.offsetHeight, x = cur.offsetLeft, y = cur.offsetTop;
    if (!w) return;
    if (instant || !sliderReady) { slider.style.transition = 'none'; }
    slider.style.width = w + 'px'; slider.style.height = h + 'px';
    slider.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    if (!sliderReady) { void slider.offsetWidth; requestAnimationFrame(function () { slider.style.transition = ''; sliderReady = true; }); }
    else if (instant) { void slider.offsetWidth; slider.style.transition = ''; }
  }
  addEventListener('resize', function () { moveSlider(true); });
  addEventListener('load', function () { moveSlider(true); });
  function renderModes() {
    var pills = $$('.bdx-mode'), prog = $('.bdx-prog');
    pills.forEach(function (p, i) {
      var on = MODES[i] && MODES[i].id === S.mode;
      p.classList.toggle('bdx-mode-on', on);
      if (on && prog && prog.parentNode !== p) p.appendChild(prog);
    });
    moveSlider(false);
    if (prog) {
      prog.style.animation = 'none'; void prog.offsetWidth;
      prog.style.display = S.playing ? 'block' : 'none';
      prog.style.transformOrigin = 'left center';
      prog.style.animation = S.playing ? 'bdxProg 4500ms linear both' : 'none';
    }
  }
  function sched() {
    clearTimeout(timer);
    if (!S.playing) return;
    timer = setTimeout(function () {
      var i = MODES.map(function (m) { return m.id; }).indexOf(S.mode);
      S.mode = MODES[(i + 1) % 4].id; render(); sched();
    }, 4500);
  }
  var st = document.createElement('style');
  st.textContent = '.bdx-modes{position:relative}.bdx-mode-slider{position:absolute;left:0;top:0;width:0;height:0;border-radius:14px;background:#06343a;pointer-events:none;z-index:0;transition:transform .5s cubic-bezier(.3,.7,.2,1),width .5s cubic-bezier(.3,.7,.2,1),height .5s cubic-bezier(.3,.7,.2,1)}.bdx-mode{z-index:1;transition:color .3s!important}.bdx-mode.bdx-mode-on{background-color:transparent!important}@media (prefers-reduced-motion:reduce){.bdx-mode-slider{transition:none!important}}[data-bd],.bdx-mode,.bdx-seg-b,.bdx-seg-b-1,.bdx-step-b,.bdx-play,.bdx-bar74{-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}@keyframes bdxProg{from{transform:scaleX(0)}to{transform:scaleX(1)}}@media (prefers-reduced-motion:reduce){.bdx-prog{animation:none!important}}';
  document.head.appendChild(st);

  // ---- events (delegated)
  document.addEventListener('click', function (e) {
    var t = e.target;
    var mode = t.closest('.bdx-mode');
    if (mode) { var mi = $$('.bdx-mode').indexOf(mode); if (MODES[mi]) { S.mode = MODES[mi].id; S.playing = false; clearTimeout(timer); render(); } return; }
    if (t.closest('.bdx-play')) { S.playing = !S.playing; sched(); render(); var pl = $('.bdx-play'); if (pl) pl.setAttribute('aria-label', S.playing ? 'Pause' : 'Play the day'); return; }
    var pill = t.closest('[data-val]');
    if (pill) {
      var grp = pill.parentNode, kind = grp.getAttribute('data-bd'), v = pill.getAttribute('data-val');
      if (kind === 'bill') { S.bill = +v * 12; S.optimised = false; }
      else if (kind === 'roof') { S.roof = v; S.optimised = false; }
      else if (kind === 'batt') { S.batt = +v; S.optimised = false; }
      else if (kind === 'optimise') {
        if (S.optimised === v) S.optimised = false;
        else {
          if (S.lockPanels && S.panelLimit == null) S.panelLimit = S.panels;
          var best = C.optimise(S, v);
          if (best) { S.panels = best.p; S.batt = best.b; S.offgrid = false; S.optimised = v; S.playing = false; clearTimeout(timer); }
        }
      }
      render(); return;
    }
    var hook = t.closest('[data-bd]'); if (!hook) return;
    var k2 = hook.getAttribute('data-bd');
    if (k2 === 'ev') { S.ev = !S.ev; S.ev2 = false; S.optimised = false; }
    else if (k2 === 'ev2') { S.ev2 = !S.ev2; S.ev = false; S.optimised = false; }
    else if (k2 === 'hp') { S.hp = !S.hp; S.optimised = false; }
    else if (k2 === 'offgrid') { if (S.batt > 0) { S.offgrid = !S.offgrid; S.optimised = false; } }
    else if (k2 === 'lock') { S.lockPanels = !S.lockPanels; S.panelLimit = S.lockPanels ? S.panels : null; S.optimised = false; }
    else if (k2 === 'show74') { S.show74 = !S.show74; }
    else if (k2 === 'panels') {
      var btns = $$('.bdx-step-b', hook), bi = btns.indexOf(t.closest('.bdx-step-b'));
      if (bi === 0) S.panels = Math.max(0, S.panels - 2); else if (bi === 1) S.panels = Math.min(16, S.panels + 2); else return;
      S.optimised = false; if (S.lockPanels) S.panelLimit = S.panels;
    } else return;
    render();
  });

  // ---- report download
  function report(e) {
    e.preventDefault();
    var c = C.calc(S), esc = function (x) { return String(x).replace(/[&<>"]/g, function (q) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[q]; }); };
    var roof = { S: 'South', SESW: 'SE / SW', EW: 'East / West', N: 'North' }[S.roof];
    var loads = [S.ev2 ? 'Two electric vehicles' : S.ev ? 'Electric vehicle' : '', S.hp ? 'Heat pump' : ''].filter(Boolean).join(', ') || 'None';
    var rows = function (a) { return a.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join(''); };
    var date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    var sys = [['Monthly electricity bill', gbp(S.bill / 12)], ['Solar panels', S.panels ? S.panels + ' panels · ' + c.kwp.toFixed(1) + ' kWp · about ' + Math.round(c.gen).toLocaleString('en-GB') + ' kWh a year' : 'None'], ['Roof direction', roof], ['Battery', S.batt ? S.batt * 5 + ' kWh' : 'None'], ['Off-grid backup gateway', c.backup ? 'Yes, about ' + Math.round(c.hours) + ' hours from full' : 'No'], ['Also planned', loads]];
    var est = [['Indicative system cost', c.cost ? gbp(c.cost) : '—'], ['Estimated saving', gbp(c.saving) + ' a year'], ['Bill after', gbp(c.newBill / 12) + ' a month'], ['Payback', c.payback ? c.payback.toFixed(1) + ' years' : (c.cost ? '20+ years' : '—')], ['Saved over 20 years', gbp(c.total20)], ['Net after cost over 20 years', c.cost ? gbp(c.net20) : '—']];
    var note = 'Illustrative estimate, not a quotation. Assumes you are on, or move to, a smart time-of-use tariff: 27p/kWh standard, 7p/kWh off-peak, 15p/kWh export, £200 standing charge. 430 W panels at 950 kWh/kWp a year facing south (SE/SW 95%, E/W 82%, N 60%), degrading 0.5% a year. An EV adds 2,500 kWh a year (two add 5,000), charged overnight; a heat pump adds 4,000 kWh. Prices rise ' + (S.show74 ? '7.4' : '4') + '% a year. Your quote uses your roof, usage and tariff.';
    var css = 'body{font-family:Archivo,Helvetica,Arial,sans-serif;color:#06343a;margin:0;padding:48px;max-width:760px}h1{font-size:34px;letter-spacing:-.03em;margin:0 0 4px}h2{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#03565c;margin:32px 0 8px}p.sub{margin:0;color:#3f5b5d}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:10px 0;border-top:1px solid #c9dcdd;font-size:15px}th{font-weight:400;color:#3f5b5d;width:46%}td{font-weight:700}.bar{height:6px;background:linear-gradient(90deg,#eafd52,#00e68a);margin-bottom:24px}.note{margin-top:32px;font-size:12px;line-height:1.5;color:#3f5b5d}@media print{body{padding:0}}';
    var html = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Your Sun2Energy solar report</title><style>' + css + '</style></head><body><div class="bar"></div><h1>Your solar and battery report</h1><p class="sub">Sun2Energy · ' + date + '</p><h2>Your system</h2><table>' + rows(sys) + '</table><h2>Estimate</h2><table>' + rows(est) + '</table><p class="note">' + esc(note) + '</p></body></html>';
    var url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    var w = window.open(url, '_blank');
    if (!w) { var a = document.createElement('a'); a.href = url; a.download = 'Sun2Energy-solar-report.html'; document.body.appendChild(a); a.click(); a.remove(); }
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
  }
  var dl = $('.bdx-dl'); if (dl) dl.addEventListener('click', report);

  // capture default figure elements once (default state text on the page)
  track('saving', '£1,090'); track('net', '£19,437'); track('total', '£30,757');
  render(); sched();
})();
