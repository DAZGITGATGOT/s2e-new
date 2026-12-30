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
    lockPanels: false, panelLimit: null, optimised: false, mode: 'day', playing: true, tab: 0 };
  var viewerReady = false, timer = null;

  // Time-of-day panel under the 3D scene (time, headline, description, Solar / Battery / Grid chips).
  var capUpd = function () {};
  (function () {
    var stg = $('#bd-3d'); if (!stg || !stg.parentNode) return;
    var cp = document.createElement('div'); cp.className = 'bdx-cp'; cp.id = 'bdx-cp';
    cp.innerHTML = '<div class="bdx-cpl"><span class="bdx-cpk"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>Time of day</span><b id="bcpt"></b><div class="bdx-cpt"><i id="bcpb"></i></div><div class="bdx-cpa"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div></div>'
      + '<div class="bdx-cpm"><b id="bcpn"></b><div class="bdx-cpd" id="bcpw"><span id="bcpd" aria-live="polite"></span></div></div>'
      + '<div class="bdx-cps"><div class="bdx-chp" id="bcs1"><small>Solar</small><b></b></div><div class="bdx-chp" id="bcs2"><small>Battery</small><b></b></div><div class="bdx-chp" id="bcs3"><small>Grid</small><b></b></div></div>';
    stg.parentNode.insertBefore(cp, stg.nextSibling);
    var st = document.createElement('style');
    st.textContent = '.bdx-cap{display:none!important}'
      + '.bdx-cp{display:grid;grid-template-columns:220px minmax(0,1fr);gap:18px 32px;align-items:center;padding:22px 28px 24px;background:#f4fbfb;border-top:1px solid rgba(6,52,58,.2);font-size:15px;line-height:1.5;color:#06343a}'
      + '.bdx-cpl{display:flex;flex-direction:column;gap:5px}.bdx-cpk{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:rgba(6,52,58,.72)}'
      + '.bdx-cpl>b{font-size:24px;line-height:1.1;letter-spacing:-.02em;font-weight:800}'
      + '.bdx-cpt{position:relative;height:6px;border-radius:99px;background:rgba(6,52,58,.14);margin-top:4px}'
      + '.bdx-cpt i{position:absolute;top:0;bottom:0;left:0;width:0;border-radius:99px;background:linear-gradient(90deg,#00e68a,#eafd52);box-shadow:0 0 0 1px rgba(6,52,58,.25);transition:left .6s cubic-bezier(.3,.7,.2,1),width .6s cubic-bezier(.3,.7,.2,1)}'
      + '.bdx-cpa{display:flex;justify-content:space-between;font-size:10px;font-weight:700;color:rgba(6,52,58,.72);letter-spacing:.04em}'
      + '.bdx-cpm{display:flex;flex-direction:column;gap:6px;min-width:0}.bdx-cpm b{font-size:20px;line-height:1.2;letter-spacing:-.015em;font-weight:800}.bdx-cpm span{color:rgba(6,52,58,.72);font-size:15px;line-height:1.5;max-width:56ch}'
      + '.bdx-cps{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}'
      + '.bdx-chp{display:flex;flex-direction:column;gap:4px;padding:11px 14px;border-radius:16px;background:#dff4f5;border:1px solid rgba(6,52,58,.12);transition:background .3s,border-color .3s}'
      + '.bdx-chp small{display:flex;align-items:center;gap:7px;font-size:10px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:rgba(6,52,58,.72)}'
      + '.bdx-chp small::before{content:"";width:8px;height:8px;border-radius:50%;background:rgba(6,52,58,.3);transition:background .3s,box-shadow .3s}'
      + '.bdx-chp b{font-size:14px;line-height:1.25;font-weight:800}'
      + '.bdx-chp.on{background:#fff;border-color:rgba(6,52,58,.2)}.bdx-chp.on small::before{box-shadow:0 0 0 4px rgba(6,52,58,.06)}'
      + '#bcs1.on small::before{background:#e8a92c}#bcs2.on small::before{background:#4fb3c8}#bcs3.on small::before{background:#4cb86a}'
      + '.bdx-chp.bad{background:#fff3f1;border-color:rgba(229,72,77,.35)}.bdx-chp.bad small::before{background:#e5484d;box-shadow:0 0 0 4px rgba(229,72,77,.14)}'
      + '@media(max-width:991px){.bdx-cp{grid-template-columns:1fr;gap:16px;padding:20px}.bdx-cps{grid-template-columns:1fr}}';
    // every possible description sits in the same grid cell (hidden), so the block is always as tall as the longest one
    var ALLD = ['Your panels power the house, top up the battery and export the surplus for SEG income.', 'Your panels power the house and export the surplus for SEG income.', 'No panels yet: every unit you use comes from the grid at the full rate.',
      'The battery charges from the grid at the cheap off-peak rate while you sleep.', 'Without a battery you can’t bank cheap overnight power for later.',
      'Your battery runs the house through the most expensive hours. The grid sits idle.', 'Peak hours: without storage, you’re buying at the highest rate.',
      'The grid is down. The gateway isolates your home and runs it from the battery: about 99 hours from full. By day your panels recharge it, up to its capacity, so backup keeps going.',
      'The grid is down. With no battery to draw on, your home goes dark with it.', 'The grid is down, and without an off-grid gateway your home goes dark with it.'];
    var wrap = cp.querySelector('#bcpw');
    ALLD.forEach(function (t) { var z = document.createElement('span'); z.className = 'z'; z.setAttribute('aria-hidden', 'true'); z.textContent = t; wrap.appendChild(z); });
    st.textContent += '.bdx-cpd{display:grid}.bdx-cpd>span{grid-area:1/1}.bdx-cpd>span.z{visibility:hidden;pointer-events:none}.bdx-cpm b{min-height:1.2em}';
    document.head.appendChild(st);
    var TW = { day: [22.9, 43.8], peak: [66.7, 12.5], offpeak: [2.1, 20.8], outage: [0, 100] };
    capUpd = function (c, time, desc, hasP, hasB) {
      var m = S.mode, bk = c.backup;
      $('#bcpt').textContent = time; $('#bcpd').textContent = desc;
      var bar = $('#bcpb'), tw = TW[m] || [0, 100]; bar.style.left = tw[0] + '%'; bar.style.width = tw[1] + '%';
      var name = { day: hasP ? 'Your panels run the house' : 'No solar yet', peak: hasB ? 'The battery covers the peak' : 'Buying at the peak rate', offpeak: hasB ? 'Charging on cheap power' : 'Cheap rate overnight', outage: bk ? 'Backup keeps you running' : 'Your home goes dark' }[m];
      $('#bcpn').textContent = name;
      var cs;
      if (m === 'day') cs = [hasP ? ['on', 'Powering the home'] : ['', 'No panels'], hasB ? ['on', 'Charging'] : ['', 'No battery'], hasP ? ['on', 'Exporting spare'] : ['on', 'Buying']];
      else if (m === 'peak') cs = [['', 'Fading'], hasB ? ['on', 'Covering the home'] : ['', 'No battery'], hasB ? ['', 'Not buying'] : ['on', 'Buying at peak']];
      else if (m === 'offpeak') cs = [['', 'Idle'], hasB ? ['on', 'Charging, cheap rate'] : ['', 'No battery'], ['on', 'Cheap rate']];
      else cs = bk ? [hasP ? ['on', 'Running'] : ['', 'No panels'], ['on', 'Backup supply'], ['bad', 'Down']] : [['', hasP ? 'Shut down' : 'No panels'], ['', hasB ? 'Offline' : 'No battery'], ['bad', 'Down']];
      cs.forEach(function (a, i) { var e = $('#bcs' + (i + 1)); e.className = 'bdx-chp' + (a[0] ? ' ' + a[0] : ''); e.querySelector('b').textContent = a[1]; });
    };
  })();

  // "What your system could produce": stat strip + monthly chart, placed above the forecast heading.
  // ILLUSTRATIVE: the monthly shape is a typical UK year (placeholder); figures come from the calculator.
  var sysUpd = function () {};
  (function () {
    var fh = $('.bdx-fc-head'); if (!fh || !fh.parentNode) return;
    var MS = [2.3, 4.1, 7.9, 11.4, 13.6, 14.2, 14, 12.2, 9.4, 5.9, 3.1, 1.9], MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], ML = 'JFMAMJJASOND';
    var tot = MS.reduce(function (a, b) { return a + b; }, 0), mx = Math.max.apply(null, MS), bars = '', lets = '';
    MS.forEach(function (v, i) { bars += '<button type="button" data-m="' + i + '" aria-label="' + MN[i] + '"><i data-h="' + (v / mx * 100).toFixed(1) + '"></i></button>'; lets += '<span>' + ML.charAt(i) + '</span>'; });
    var sy = document.createElement('div'); sy.className = 'bdx-sys'; sy.id = 'bdx-sys';
    sy.innerHTML = '<div class="bdx-sysg"><div class="bdx-syc"><span class="bdx-syref">Illustrative estimate</span><h2>What your system could produce.</h2><p class="bdx-sysl">Sized from the panels, battery and roof direction you choose above. Change any of them and these figures follow.</p>'
      + '<div class="bdx-sys3"><div><b><span id="bsy1">&mdash;</span><small>kWp</small></b><span>System size</span></div><div><b><span id="bsy2">&mdash;</span><small>kWh</small></b><span>Yearly production</span></div><div><b><span id="bsy3">&mdash;</span><small>%</small></b><span>Of your solar used in your home</span></div></div>'
      + '<p class="bdx-sysn">Illustrative estimate, not a quote. Your survey confirms the layout and the yearly output for your roof.</p></div>'
      + '<div class="bdx-syc"><div class="bdx-symh"><h3>Monthly energy production</h3><span id="bsytot"></span></div><div class="bdx-symb" id="bsymb">' + bars + '</div><div class="bdx-symm">' + lets + '</div><div class="bdx-symr" id="bsymr" aria-live="polite"></div><p class="bdx-sysn">A typical UK year, shown for illustration. Real months vary with the weather.</p></div></div>';
    fh.parentNode.insertBefore(sy, fh);
    var st = document.createElement('style');
    st.textContent = '.bdx-sys{padding:72px 64px 0}.bdx-sysg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px;align-items:stretch}'
      + '.bdx-syc{display:flex;flex-direction:column;gap:22px;padding:36px 40px;border:1px solid rgba(6,52,58,.08);border-radius:28px;background:#fff;box-shadow:0 1px 2px rgba(6,52,58,.05),0 20px 44px -22px rgba(6,52,58,.22);color:#06343a}'
      + '.bdx-syref{align-self:flex-start;padding:7px 14px;border-radius:999px;background:#dff4f5;font-size:12px;font-weight:700;letter-spacing:.04em;color:#03565c}'
      + '.bdx-syc h2{margin:0;font-size:34px;line-height:1.1;letter-spacing:-.03em;font-weight:800;max-width:16ch;text-wrap:balance}'
      + '.bdx-sys3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:auto}'
      + '.bdx-sys3>div{display:flex;flex-direction:column;gap:6px;padding-top:16px;border-top:2px solid #06343a}'
      + '.bdx-sys3 b{font-size:38px;line-height:1;letter-spacing:-.03em;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}'
      + '.bdx-sys3 b small{font-size:16px;font-weight:700;letter-spacing:0;margin-left:3px;color:rgba(6,52,58,.7)}'
      + '.bdx-sys3>div>span{font-size:14px;line-height:1.35;color:rgba(6,52,58,.7)}'
      + '.bdx-sysl{margin:0;font-size:16px;line-height:1.55;color:rgba(6,52,58,.78);max-width:34ch}.bdx-sysn{margin:0;font-size:13px;line-height:1.5;color:rgba(6,52,58,.7)}'
      + '.bdx-symh{display:flex;justify-content:space-between;align-items:baseline;gap:16px;flex-wrap:wrap}.bdx-symh h3{margin:0;font-size:24px;letter-spacing:-.02em;font-weight:800}.bdx-symh span{font-size:15px;color:rgba(6,52,58,.7);font-variant-numeric:tabular-nums}'
      + '.bdx-symb{position:relative;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:8px;align-items:end;height:230px}'
      + '.bdx-symb button{appearance:none;border:0;padding:0;margin:0;height:100%;display:flex;align-items:flex-end;background:transparent;cursor:pointer;border-radius:10px}'
      + '.bdx-symb button i{display:block;width:100%;height:0;border-radius:10px 10px 6px 6px;background:rgba(3,99,106,.2);transition:height .7s cubic-bezier(.3,.7,.2,1),background-color .25s ease}'
      + '.bdx-symb button:hover i,.bdx-symb button:focus-visible i{background:rgba(3,99,106,.45)}.bdx-symb button.on i{background:#03636a}.bdx-symb button:focus-visible{outline:2px solid #00e68a;outline-offset:3px}'
      + '.bdx-symm{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:8px;font-size:12px;text-align:center;color:rgba(6,52,58,.7)}'
      + '.bdx-symr{font-size:17px;font-weight:700;letter-spacing:-.01em;min-height:1.5em;font-variant-numeric:tabular-nums}'
      + '@media(max-width:991px){.bdx-sys{padding:48px 24px 0}.bdx-fc-head{padding-top:48px!important}.bdx-sysg{grid-template-columns:1fr;gap:20px}.bdx-syc{padding:28px 24px;gap:18px}.bdx-sys3{align-items:start;gap:14px;margin-top:4px}.bdx-sys3 b{font-size:32px}.bdx-sys3 b small{font-size:14px}.bdx-sys3>div>span{font-size:13px;line-height:1.3}.bdx-syc h2{max-width:none}}'
      + '@media(max-width:479px){.bdx-syc{padding:24px 20px;border-radius:24px}.bdx-syc h2{font-size:28px}.bdx-sys3{gap:10px}.bdx-sys3 b{font-size:26px}.bdx-sys3 b small{display:block;margin:4px 0 0;font-size:13px}.bdx-sys3>div>span{font-size:12px}.bdx-symh h3{font-size:20px}.bdx-symb{height:180px;gap:5px}.bdx-symm{gap:5px}}';
    document.head.appendChild(st);
    var bs = sy.querySelectorAll('.bdx-symb button'), active = MS.indexOf(mx), gen = 0, first = true;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    function month() { var n = Math.round(gen * MS[active] / tot / 10) * 10; $('#bsymr').textContent = MN[active] + ' · about ' + n.toLocaleString('en-GB') + ' kWh'; }
    function pick(i) { active = i; Array.prototype.forEach.call(bs, function (b, j) { b.classList.toggle('on', j === i); }); month(); }
    Array.prototype.forEach.call(bs, function (b, i) { b.addEventListener('pointerenter', function () { pick(i); }); b.addEventListener('focus', function () { pick(i); }); b.addEventListener('click', function () { pick(i); }); });
    var cur = {};
    function num(id, to, fmt) {
      var el = $('#' + id); if (!el) return;
      if (to == null) { el.textContent = '—'; cur[id] = 0; return; }
      var from = cur[id] || 0; cur[id] = to;
      if (reduce || from === to) { el.textContent = fmt(to); return; }
      var t0 = null, dur = 600;
      (function step(t) { if (t0 === null) t0 = t; var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(from + (to - from) * e); if (k < 1 && cur[id] === to) requestAnimationFrame(step); else el.textContent = fmt(to); })(performance.now());
    }
    sysUpd = function (c) {
      gen = c.gen || 0;
      var has = gen > 0, used = has ? Math.max(0, Math.min(1, (c.gen - (c.exp || 0)) / c.gen)) : null;
      num('bsy1', c.kwp, function (v) { return v.toFixed(1); });
      num('bsy2', Math.round(gen / 10) * 10, function (v) { return Math.round(v).toLocaleString('en-GB'); });
      num('bsy3', used == null ? null : Math.round(used * 100), function (v) { return String(Math.round(v)); });
      $('#bsytot').textContent = (Math.round(gen / 10) * 10).toLocaleString('en-GB') + ' kWh a year';
      month();
      var f = first; first = false;
      Array.prototype.forEach.call(sy.querySelectorAll('.bdx-symb i'), function (i) { var h = (has ? i.getAttribute('data-h') : 0) + '%'; if (f && !reduce) requestAnimationFrame(function () { requestAnimationFrame(function () { i.style.height = h; }); }); else i.style.height = h; });
      if (f) pick(active);
    };
  })();

  function post() {
    var f = $('#bd-viewer'); if (!f || !f.contentWindow) return;
    f.contentWindow.postMessage({ type: 's2e-config', config: { panels: S.panels, batteries: S.batt, offgrid: S.offgrid && S.batt > 0, ev: !!(S.ev || S.ev2), mode: S.mode } }, '*');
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
    sw.style.transition = 'background-color .45s cubic-bezier(.3,.7,.2,1), border-color .45s ease';
    k.style.transition = 'transform .5s cubic-bezier(.3,.8,.3,1), background-color .45s ease';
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
    if (vline) { var px = pay ? X(Math.ceil(pay)) : -10; vline.setAttribute('x1', px); vline.setAttribute('x2', px); }
    var pl = $('.bdx-paylab');
    if (pl) {
      pl.style.display = pay ? '' : 'none';
      if (pay) { pl.style.left = (Math.ceil(pay) / 20 * 100) + '%'; var tn = $$('*', pl).filter(function (e) { return !e.children.length; })[0] || pl; tn.textContent = 'Savings cover system cost · Year ' + Math.ceil(pay); }
    }
    var last = Y[19], rate = S.show74 ? '7.4%' : '4%';
    var L = [
      { label: 'Without solar', value: gbp(last.cumBefore), y: YA(last.cumBefore) },
      { label: 'With Sun2Energy', value: gbp(last.cumBefore - last.cum), y: YA(last.cumBefore - last.cum) }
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
    chartFx(svg, c, YA);
  }

  // ---- chart polish: gradient fill, end markers, draw-on reveal, hover/touch scrubber
  var fx = null;
  function chartFx(svg, c, YA) {
    var box = svg.parentNode; if (!box) return;
    var NS = 'http://www.w3.org/2000/svg', Y = c.years;
    if (!fx) {
      fx = { box: box, svg: svg, played: false };
      var css = document.createElement('style');
      css.textContent = '#bd-chart{cursor:crosshair;touch-action:pan-y}.s2e-dot{position:absolute;width:14px;height:14px;box-sizing:border-box;border-radius:50%;transform:translate(-50%,-50%);background:#fff;border:3px solid #06343a;pointer-events:none;z-index:2}.s2e-dot.a{border-color:#00c97a}.s2e-end::after{content:"";position:absolute;inset:-9px;border-radius:50%;border:2px solid rgba(0,201,122,.55);animation:s2ePing 2.4s ease-out infinite}@keyframes s2ePing{0%{transform:scale(.55);opacity:.9}100%{transform:scale(1.5);opacity:0}}.s2e-sline{position:absolute;top:0;bottom:0;width:0;border-left:1.5px dashed rgba(6,52,58,.4);pointer-events:none;z-index:1}.s2e-tip{font-style:normal;position:absolute;top:10px;padding:12px 16px;border-radius:20px;background:rgba(6,52,58,.95);color:#f4fbfb;font-size:13px;line-height:1.55;white-space:nowrap;pointer-events:none;z-index:3}.s2e-tip b{display:block;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:rgba(244,251,251,.7);margin-bottom:2px}.s2e-tip em{font-style:normal;color:#eafd52;font-weight:800}.s2e-hint{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.85);border:1px solid rgba(6,52,58,.14);font-size:12px;color:#06343a;pointer-events:none;transition:opacity .4s;white-space:nowrap}@media (prefers-reduced-motion:reduce){.s2e-end::after{animation:none;opacity:0}}@media(max-width:479px){.s2e-hint{left:auto;right:8px;bottom:10px;transform:none;font-size:11px;padding:5px 10px}}';
      document.head.appendChild(css);
      var defs = document.createElementNS(NS, 'defs');
      defs.innerHTML = '<linearGradient id="s2eArea" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#28bec8" stop-opacity=".1"/><stop offset="1" stop-color="#00e68a" stop-opacity=".42"/></linearGradient><linearGradient id="s2eAfter" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#03636a"/><stop offset="1" stop-color="#00b97a"/></linearGradient>';
      svg.insertBefore(defs, svg.firstChild);
      var grid = '';
      [.25, .5, .75].forEach(function (g) { var y = (280 - g * 268).toFixed(1); grid += '<path d="M0 ' + y + 'H1000" stroke="rgba(6,52,58,.09)" stroke-width="1" vector-effect="non-scaling-stroke" fill="none"/>'; });
      var gg = document.createElementNS(NS, 'g'); gg.innerHTML = grid; svg.insertBefore(gg, defs.nextSibling);
      var poly = $('polygon', svg), pls = $$('polyline', svg), ln = $$('line', svg);
      if (poly) poly.setAttribute('fill', 'url(#s2eArea)'), poly.removeAttribute('fill-opacity');
      pls.forEach(function (pl) { pl.setAttribute('stroke-linecap', 'round'); pl.setAttribute('stroke-linejoin', 'round'); });
      if (pls[1]) pls[1].setAttribute('stroke', 'url(#s2eAfter)');
      if (ln[1]) { ln[1].setAttribute('stroke', 'rgba(6,52,58,.28)'); ln[1].setAttribute('stroke-width', '1'); }
      if (ln[2]) ln[2].setAttribute('stroke-opacity', '0');
      var mk = function (cls) { var d = document.createElement('i'); d.className = cls; box.appendChild(d); return d; };
      fx.endB = mk('s2e-dot'); fx.endA = mk('s2e-dot a s2e-end');
      fx.endB.style.left = fx.endA.style.left = '100%';
      fx.sl = mk('s2e-sline'); fx.dB = mk('s2e-dot'); fx.dA = mk('s2e-dot a'); fx.tip = mk('s2e-tip');
      fx.hint = mk('s2e-hint'); fx.hint.textContent = (window.matchMedia && matchMedia('(hover:none)').matches ? 'Touch' : 'Move over') + ' the chart to see any year';
      [fx.sl, fx.dB, fx.dA, fx.tip].forEach(function (e) { e.style.display = 'none'; });
      var hide = function () {
        [fx.sl, fx.dB, fx.dA, fx.tip].forEach(function (e) { e.style.display = 'none'; });
        var pl = $('.bdx-paylab'); if (pl) pl.style.opacity = '';
      };
      var move = function (e) {
        if (!fx.c) return;
        var r = box.getBoundingClientRect(), f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), n = Math.round(f * 20), Yc = fx.c.years;
        var before = n ? Yc[n - 1].cumBefore : 0, saved = n ? Yc[n - 1].cum : 0, after = before - saved, mx = fx.max, x = n / 20 * 100;
        fx.sl.style.left = x + '%'; fx.dB.style.left = fx.dA.style.left = x + '%';
        fx.dB.style.top = (fx.YA(before) / 280 * 100) + '%'; fx.dA.style.top = (fx.YA(after) / 280 * 100) + '%';
        var cover = fx.c.payback && n >= Math.ceil(fx.c.payback);
        fx.tip.innerHTML = '<b>' + (n ? 'Year ' + n : 'Today') + '</b>Without solar <em>' + gbp(before) + '</em><br>With Sun2Energy <em>' + gbp(after) + '</em><br>Saved so far <em>' + gbp(saved) + '</em>' + (cover ? '<br>✓ Savings have covered the system cost' : '');
        fx.tip.style.left = x + '%'; fx.tip.style.transform = x > 62 ? 'translateX(calc(-100% - 14px))' : 'translateX(14px)';
        [fx.sl, fx.dB, fx.dA, fx.tip].forEach(function (e) { e.style.display = ''; });
        fx.hint.style.opacity = '0';
        var pl = $('.bdx-paylab'); if (pl) pl.style.opacity = '0';
      };
      box.addEventListener('pointermove', move); box.addEventListener('pointerdown', move);
      box.addEventListener('pointerleave', hide); box.addEventListener('pointercancel', hide);
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      var play = function () {
        if (fx.played) return; fx.played = true;
        if (reduce || !svg.animate) return;
        svg.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 1500, easing: 'cubic-bezier(.3,.7,.2,1)' });
        [fx.endA, fx.endB].concat($$('.bdx-cl2'), [$('.bdx-paylab')]).forEach(function (el) { if (el && el.animate) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 1100, easing: 'ease-out', fill: 'backwards' }); });
      };
      if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { play(); io.disconnect(); } }, { threshold: .4 }); io.observe(box); } else play();
    }
    fx.c = c; fx.YA = YA;
    var last = Y[19];
    fx.endB.style.top = (YA(last.cumBefore) / 280 * 100) + '%';
    fx.endA.style.top = (YA(last.cumBefore - last.cum) / 280 * 100) + '%';
  }

  function render() {
    var c = C.calc(S), hasB = S.batt > 0, hasP = S.panels > 0;
    sysUpd(c);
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
    if (b74) { b74.style.transition = 'background-color .5s cubic-bezier(.3,.7,.2,1), color .5s ease, border-color .5s ease, box-shadow .5s ease'; setSwitch($('.bdx-sw', b74), S.show74); b74.style.background = S.show74 ? '#03636a' : 'transparent'; b74.style.color = S.show74 ? '#f4fbfb' : '';
      var sw74 = $('.bdx-sw', b74);
      if (sw74) { sw74.style.background = S.show74 ? '#eafd52' : 'transparent'; sw74.style.borderColor = S.show74 ? '#eafd52' : 'rgba(6,52,58,.35)'; if (sw74.firstElementChild) sw74.firstElementChild.style.background = S.show74 ? '#06343a' : '#06343a'; } }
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
    // battery note: encouraging, driven by the calculator's own estimate (never a hard-coded claim)
    var bnote = $('[data-bd=battnote]');
    if (bnote) {
      var r10 = function (v) { return Math.round(v / 10) * 10; };
      var noB = Object.assign({}, S, { batt: 0, offgrid: false });
      var addNow = c.saving - C.calc(noB).saving;
      var txt;
      if (!hasB) {
        var one = C.calc(Object.assign({}, S, { batt: 1 })).saving - c.saving;
        txt = one >= 20 ? 'A battery stores cheap off-peak power and spare solar, then covers the expensive evening peak. A 5 kWh battery would add about ' + gbp(r10(one)) + ' a year to your savings.' : 'A battery stores cheap off-peak power and spare solar, then covers the expensive evening peak.';
      } else {
        var base = addNow >= 20 ? 'Your ' + (S.batt * 5) + ' kWh battery adds about ' + gbp(r10(addNow)) + ' a year to your savings, by using cheap power and your spare solar instead of buying at the peak rate.' : 'Your ' + (S.batt * 5) + ' kWh battery stores cheap off-peak power and spare solar for the evening peak.';
        var more = '';
        if (S.batt < 3) {
          var up = C.calc(Object.assign({}, S, { batt: S.batt + 1 })).saving - c.saving;
          more = up >= 20 ? ' Stepping up to ' + ((S.batt + 1) * 5) + ' kWh would add about ' + gbp(r10(up)) + ' more.' : ' This size already covers most of your evening use.';
        } else { more = ' That is the largest size, storing the most for evenings and power cuts.'; }
        txt = base + more;
      }
      if (bnote.textContent !== txt) {
        if (bnote.__t) clearTimeout(bnote.__t);
        var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (rm || !bnote.__seen) { bnote.textContent = txt; bnote.__seen = true; }
        else {
          bnote.style.transition = 'opacity .18s ease-in'; bnote.style.opacity = '0';
          bnote.__t = setTimeout(function () { bnote.textContent = txt; bnote.style.transition = 'opacity .3s ease-out'; bnote.style.opacity = '1'; }, 190);
        }
      }
    }
    // results
    setRow('Monthly bill after', gbp(c.newBill / 12) + ' / month');
    setRow('Annual bill after', gbp(c.newBill) + ' / yr');
    setRow('Off-peak battery saving', hasB ? gbp(c.offSave) + ' / yr' : '—');
    setRow('Energy bought at full rate', Math.round(c.peakShare * 100) + '%');
    setRow('Payback', c.payback ? c.payback.toFixed(1) + ' yrs' : (c.cost ? '20+ yrs' : '—'));
    setRow('Power-cut backup', c.backup ? (hasP ? '~' + Math.round(c.hours) + ' hrs + solar top-up' : '~' + Math.round(c.hours) + ' hrs from full') : 'None');
    var bkn = $('.bdx-res-bk');
    if (bkn) {
      var kwh = S.batt * 5;
      bkn.textContent = !hasB ? 'Without a battery and the off-grid gateway, your home loses power when the grid does.'
        : !c.backup ? 'Add the off-grid backup gateway to run your home from the ' + kwh + ' kWh battery in a power cut.'
        : (hasP ? 'In a power cut your panels keep recharging the battery by day, up to its ' + kwh + ' kWh capacity. In good weather, backup can run for days, not hours.' : 'In a power cut the gateway runs your home from the ' + kwh + ' kWh battery: about ' + Math.round(c.hours) + ' hours from full.');
    }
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
      capUpd(c, cur.time, captions[S.mode], hasP, hasB);
    }
    renderChart(c); renderModes(); renderTabs(c); post();
  }

  // ---- modes + auto-advance
  var slider = null, sliderReady = false;
  // ---- Home-page toggle motion: the pill stretches across both tabs, then snaps to the new one (same easing and timing as the hero toggle)
  var STRETCH = 'cubic-bezier(.3,1.15,.5,1)';
  function glide(sl, x, w, h, y, instant) {
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
    var l0 = sl.offsetLeft, w0 = sl.offsetWidth;
    if (sl.__a) { try { sl.__a.cancel(); } catch (e) {} sl.__a = null; }
    sl.style.top = y + 'px'; sl.style.height = h + 'px';
    if (!instant && !reduce && sl.animate && w0 && (Math.abs(l0 - x) > 1 || Math.abs(w0 - w) > 1)) {
      var lo = Math.min(l0, x), hi = Math.max(l0 + w0, x + w);
      sl.__a = sl.animate([
        { left: l0 + 'px', width: w0 + 'px', easing: 'ease' },
        { left: lo + 'px', width: (hi - lo) + 'px', easing: STRETCH, offset: 0.4 },
        { left: x + 'px', width: w + 'px' }
      ], { duration: 750, fill: 'both' });
    }
    sl.style.left = x + 'px'; sl.style.width = w + 'px';
  }

  function moveSlider(instant) {
    var wrap = $('.bdx-modes'), cur = $('.bdx-mode-on');
    if (!wrap || !cur) return;
    if (!slider) {
      slider = document.createElement('div'); slider.className = 'bdx-mode-slider'; slider.setAttribute('aria-hidden', 'true');
      wrap.style.position = 'relative'; wrap.insertBefore(slider, wrap.firstChild);
    }
    var w = cur.offsetWidth; if (!w) return;
    glide(slider, cur.offsetLeft, w, cur.offsetHeight, cur.offsetTop, instant || !sliderReady);
    sliderReady = true;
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
  st.textContent = '.bdx-modes{position:relative}.bdx-mode-slider{position:absolute;left:0;top:0;width:0;height:0;border-radius:14px;background:#06343a;pointer-events:none;z-index:0}.bdx-mode{z-index:1;transition:color .3s!important}.bdx-mode.bdx-mode-on{background-color:transparent!important}[data-bd],.bdx-mode,.bdx-seg-b,.bdx-seg-b-1,.bdx-step-b,.bdx-play,.bdx-bar74{-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}@keyframes bdxProg{from{transform:scaleX(0)}to{transform:scaleX(1)}}@media (prefers-reduced-motion:reduce){.bdx-prog{animation:none!important}}';
  document.head.appendChild(st);

  // ---- chart tabs (bills vs savings / year by year / milestones)
  var tabAlt = null, tabSlider = null, tabReady = false, lastCalc = null;
  var tcss = document.createElement('style');
  tcss.textContent = '.bdx-seg[data-bd=chart]{display:inline-flex!important;width:auto!important;max-width:100%;position:relative;overflow-x:auto;scrollbar-width:none}.bdx-seg[data-bd=chart]::-webkit-scrollbar{display:none}.bdx-seg[data-bd=chart] .bdx-thumb{display:none!important}.bdx-seg[data-bd=chart] .bdx-seg-b{position:relative;z-index:1;flex:none!important;width:auto!important;padding:10px 20px!important;white-space:nowrap;cursor:pointer;background:transparent!important;transition:color .3s}.bdx-seg[data-bd=chart] .bdx-seg-b.bdx-seg-on{color:#eafd52!important}.bdx-tab-slider{position:absolute;left:0;top:0;width:0;height:0;border-radius:999px;background:#06343a;pointer-events:none;z-index:0}.bdx-alt{display:none}.bdx-tw{max-height:380px;overflow:auto;border-radius:20px;border:1px solid rgba(6,52,58,.1);background:#fff}.bdx-tb{width:100%;border-collapse:collapse;font-size:14px;color:#06343a}.bdx-tb th,.bdx-tb td{padding:12px 16px;text-align:right;white-space:nowrap}.bdx-tb th:first-child{text-align:left}.bdx-tb thead th{position:sticky;top:0;z-index:1;background:#f4fbfb;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#03565c}.bdx-tb tbody tr{border-top:1px solid rgba(6,52,58,.08)}.bdx-tb tbody th{font-weight:800}.bdx-tb .bdx-hit{background:rgba(234,253,82,.35)}.bdx-pill{margin-left:10px;padding:3px 10px;border-radius:999px;background:#06343a;color:#eafd52;font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}.bdx-neg{color:#9a2b1f}.bdx-alt-n{margin:12px 4px 0;font-size:12.5px;line-height:1.5;color:rgba(6,52,58,.7)}.bdx-ms{list-style:none;margin:0;padding:0;display:grid;gap:12px}.bdx-ms li{display:flex;gap:16px;align-items:center;padding:18px 22px;border-radius:22px;background:#fff;border:1px solid rgba(6,52,58,.1)}.bdx-ms-y{flex:none;min-width:88px;text-align:center;padding:8px 14px;border-radius:999px;background:#06343a;color:#eafd52;font-weight:800;font-size:13px}.bdx-ms b{display:block;font-size:17px;letter-spacing:-.01em;color:#06343a}.bdx-ms .bdx-ms-s{display:block;font-size:13.5px;line-height:1.45;color:rgba(6,52,58,.72);margin-top:2px}';
  document.head.appendChild(tcss);
  function chartTabs() { var g = $('[data-bd=chart]'); return g ? $$('.bdx-seg-b', g) : []; }
  function moveTabSlider(instant) {
    var grp = $('[data-bd=chart]'), cur = grp && $('.bdx-seg-on', grp); if (!grp || !cur) return;
    if (!tabSlider) { tabSlider = document.createElement('div'); tabSlider.className = 'bdx-tab-slider'; tabSlider.setAttribute('aria-hidden', 'true'); grp.insertBefore(tabSlider, grp.firstChild); }
    var w = cur.offsetWidth; if (!w) return;
    glide(tabSlider, cur.offsetLeft, w, cur.offsetHeight, cur.offsetTop, instant || !tabReady);
    tabReady = true;
  }
  function money(n) { return n < 0 ? '−' + gbp(-n) : gbp(n); }
  function yearsHtml(c) {
    var pay = c.cost && c.payback ? Math.ceil(c.payback) : 0;
    var rows = c.years.map(function (y) {
      var net = y.cum - y.outlay, mark = pay && y.y === pay;
      return '<tr' + (mark ? ' class="bdx-hit"' : '') + '><th scope="row">Year ' + y.y + (mark ? '<span class="bdx-pill">Breaks even</span>' : '') + '</th><td>' + gbp(y.yearSave) + '</td><td>' + gbp(y.cum) + '</td><td' + (net < 0 ? ' class="bdx-neg"' : '') + '>' + money(net) + '</td></tr>';
    }).join('');
    return '<div class="bdx-tw" tabindex="0"><table class="bdx-tb"><thead><tr><th>Year</th><th>Saved that year</th><th>Total saved</th><th>Net of system cost</th></tr></thead><tbody>' + rows + '</tbody></table></div><p class="bdx-alt-n">Illustrative estimate. Net of system cost is the total saved minus what you paid' + (c.replace ? ', including a battery replacement in year 12' : '') + '.</p>';
  }
  function milesHtml(c) {
    var Y = c.years, it = [];
    it.push([1, gbp(Y[0].yearSave) + ' saved', 'Your estimated saving in the first year.']);
    if (c.cost) {
      if (c.payback) it.push([Math.ceil(c.payback), 'Savings cover the system cost', gbp(c.cost) + ' paid back from your savings.']);
      else it.push([20, 'Not paid back within 20 years', 'On these settings the savings do not reach ' + gbp(c.cost) + '.']);
    }
    var n10 = Y[9].cum - Y[9].outlay;
    it.push([10, n10 >= 0 ? money(n10) + ' ahead' : money(-n10) + ' still to recover', 'Total saved so far, minus the system cost.']);
    if (c.replace) it.push([12, 'Battery replacement', gbp(c.replace) + ' allowed for in the figures.']);
    it.push([20, c.cost ? gbp(c.net20) + ' net return' : gbp(c.total20) + ' saved', c.cost ? gbp(c.total20) + ' saved in total, minus the system cost' + (c.replace ? ' and battery replacement' : '') + '.' : 'Total saved over 20 years.']);
    it.sort(function (a, b) { return a[0] - b[0]; });
    return '<ol class="bdx-ms">' + it.map(function (m) { return '<li><span class="bdx-ms-y">Year ' + m[0] + '</span><div><b>' + m[1] + '</b><span class="bdx-ms-s">' + m[2] + '</span></div></li>'; }).join('') + '</ol><p class="bdx-alt-n">Illustrative estimate based on the assumptions below.</p>';
  }
  var shownTab = null;
  // soft swap: glide the height from the old panel to the new one, and fade/lift the content in (items stagger)
  function softIn(el, fromH, big) {
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (reduce || !el.animate) return;
    if (el.__t) { clearTimeout(el.__t); }
    el.style.transition = 'none'; el.style.height = ''; el.style.overflow = '';
    var toH = el.offsetHeight;
    if (fromH && Math.abs(fromH - toH) > 2) {
      el.style.overflow = 'hidden'; el.style.height = fromH + 'px'; void el.offsetHeight;
      el.style.transition = 'height .55s cubic-bezier(.3,.7,.2,1)'; el.style.height = toH + 'px';
      el.__t = setTimeout(function () { el.style.height = ''; el.style.overflow = ''; el.style.transition = ''; }, 600);
    }
    var items = el.querySelectorAll('.bdx-ms li');
    if (items.length) {
      for (var i = 0; i < items.length; i++) items[i].animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: (big ? 80 : 0) + i * 55, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
    } else {
      el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 450, delay: big ? 60 : 0, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
    }
  }
  function renderTabs(c) {
    var grp = $('[data-bd=chart]'), cw = $('.bdx-chartwrap'); if (!grp || !cw) return;
    if (c) lastCalc = c; if (!lastCalc) return;
    var tabs = chartTabs(), cur = S.tab || 0;
    grp.setAttribute('role', 'tablist');
    tabs.forEach(function (b, i) { b.classList.toggle('bdx-seg-on', i === cur); b.setAttribute('role', 'tab'); b.setAttribute('tabindex', '0'); b.setAttribute('aria-selected', i === cur ? 'true' : 'false'); });
    if (!tabAlt) { tabAlt = document.createElement('div'); tabAlt.className = 'bdx-alt'; tabAlt.setAttribute('role', 'tabpanel'); cw.parentNode.insertBefore(tabAlt, cw.nextSibling); }
    var wasChart = cw.style.display !== 'none', fromH = wasChart ? cw.offsetHeight : (tabAlt.style.display === 'none' ? 0 : tabAlt.offsetHeight);
    var changed = shownTab !== cur, fresh = false;
    if (cur) {
      cw.style.display = 'none'; tabAlt.style.display = 'block';
      var h = cur === 1 ? yearsHtml(lastCalc) : milesHtml(lastCalc);
      if (tabAlt.__h !== h) { var tw = $('.bdx-tw', tabAlt), st = tw ? tw.scrollTop : 0; tabAlt.innerHTML = h; tabAlt.__h = h; tw = $('.bdx-tw', tabAlt); if (tw) tw.scrollTop = st; fresh = true; }
      if ((changed || fresh) && shownTab !== null) softIn(tabAlt, fromH, changed);
    } else {
      cw.style.display = ''; tabAlt.style.display = 'none';
      if (changed && shownTab !== null) softIn(cw, fromH, true);
    }
    ['.bdx-axis', '.bdx-legend', '.bdx-fc-l .bdx-note'].forEach(function (q) { var e = $(q); if (e) e.style.display = cur ? 'none' : ''; });
    shownTab = cur;
    moveTabSlider(false);
  }
  function pickTab(b) { var i = chartTabs().indexOf(b); if (i < 0 || i === (S.tab || 0)) return; S.tab = i; renderTabs(); }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-bd=chart] .bdx-seg-b'); if (b) pickTab(b); });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Enter' && e.key !== ' ') return; var b = e.target.closest && e.target.closest('[data-bd=chart] .bdx-seg-b'); if (b) { e.preventDefault(); pickTab(b); } });
  addEventListener('resize', function () { moveTabSlider(true); });
  addEventListener('load', function () { moveTabSlider(true); });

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
    var roof = { S: 'South', SESW: 'SE / SW', EW: 'East / West', N: 'North', MIX: 'Mixed (from your roof planner)' }[S.roof];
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
  // ---- roof planner (live: postcode > address > Google satellite + Solar API roof data; falls back to a sample roof)
  try {
    (function () {
      var sat = $('.bdx-sat'), right = $('.bdx-pc-r'), pform = $('#bd-postcode-form');
      if (!sat || !right || !pform) return;
      var NS = 'http://www.w3.org/2000/svg';
      var VW = 960, VH = 480, RC = { x: 480, y: 224 }, RW = 504, RH = 290, ROT = -14;
      var cR = Math.cos(ROT * Math.PI / 180), sR = Math.sin(ROT * Math.PI / 180);
      var PW = 42, PH = 62, GAP = 3, PX_M = 36;
      var blocks = [{ x: 470, y: 301, rot: 0, cols: 5, rows: 2, flip: false }], cur = 0, G = blocks[0];
      var found = false, confirmed = false;
      var live = false, segs = [], liveData = null, mpp = 0.05, MZ = 21, cen = { lat: 0, lng: 0 }, authBad = false;
      var el = function (n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
      var rad = function (d) { return d * Math.PI / 180; };
      var norm = function (d) { d = ((d % 360) + 360) % 360; return d; };
      var N16 = ['north', 'north-north-east', 'north-east', 'east-north-east', 'east', 'east-south-east', 'south-east', 'south-south-east', 'south', 'south-south-west', 'south-west', 'west-south-west', 'west', 'west-north-west', 'north-west', 'north-north-west'];
      var A16 = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
      var cap1 = $('.bdx-sat-c1'), cap2 = $('.bdx-sat-c2'), tag = $('.bdx-sat-tag');

      // ---- styles
      var css = document.createElement('style');
      css.textContent = '.rp-wrap{position:absolute;left:0;top:0;right:0;bottom:48px;touch-action:none}.rp-wrap svg{display:block;width:100%;height:100%}.rp-hint{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);background:rgba(244,251,251,.94);color:#06343a;font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:9px 16px;border-radius:999px;box-shadow:0 8px 24px -10px rgba(6,52,58,.5);pointer-events:none;white-space:nowrap;transition:opacity .3s}.rp-grid{cursor:grab}.rp-grid:focus{outline:none}.rp-grid:focus-visible .rp-ring{stroke:#eafd52;stroke-width:3}.rp-off .rp-grid{pointer-events:none;opacity:.55}.rp-ctl{display:flex;flex-direction:column;gap:14px;margin-top:6px}.rp-ctl[hidden]{display:none}.rp-found{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border-radius:20px;background:#fff;border:1px solid rgba(6,52,58,.12)}.rp-found b{display:block;font-size:15px;color:#06343a}.rp-found small{display:block;font-size:12.5px;line-height:1.45;color:rgba(6,52,58,.7);margin-top:2px}.rp-dot{flex:none;width:10px;height:10px;margin-top:5px;border-radius:50%;background:#00c97a;box-shadow:0 0 0 4px rgba(0,201,122,.18)}.rp-step{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;font-size:15px;font-weight:800;color:#06343a;margin-top:4px}.rp-step small{flex-basis:100%;font-weight:400;font-size:13px;line-height:1.45;color:rgba(6,52,58,.7)}.rp-k{display:inline-flex;width:22px;height:22px;border-radius:50%;background:#06343a;color:#eafd52;font-size:12px;align-items:center;justify-content:center}.rp-row{display:flex;justify-content:space-between;align-items:center;font-size:14px;color:#06343a}.rp-st{display:flex;align-items:center;gap:6px}.rp-st output{min-width:44px;text-align:center;font-weight:800}.rp-st button,.rp-flip{cursor:pointer;font:inherit;color:#06343a;background:#fff;border:1px solid rgba(6,52,58,.35);transition:background-color .2s}.rp-st button{width:34px;height:34px;border-radius:50%;font-size:18px;line-height:1;padding:0}.rp-st button:hover,.rp-flip:hover{background:rgba(6,52,58,.07)}.rp-st button:disabled{opacity:.35;cursor:not-allowed}.rp-fit{font-size:13px;line-height:1.45;color:rgba(6,52,58,.78)}.rp-fit.rp-bad{color:#9a2b1f}.rp-dial{display:flex;gap:16px;align-items:center}.rp-dial svg{flex:none;width:104px;height:104px}.rp-dial p{margin:0;font-size:13.5px;line-height:1.5;color:rgba(6,52,58,.8)}.rp-dial b{color:#06343a;font-size:16px}.rp-flip{margin-top:8px;padding:7px 14px;border-radius:999px;font-size:13px}.rp-go{cursor:pointer}.rp-go[aria-disabled=true]{opacity:.4;pointer-events:none}.rp-done{font-size:13.5px;line-height:1.5;color:#03565c;font-weight:700}.rp-err{font-size:13px;color:#9a2b1f;margin-top:8px}.rp-book{display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:56px;padding:0 26px;border-radius:999px;background-color:#eafd52;background-image:linear-gradient(90deg,#00e68a,#eafd52);background-size:0% 100%;background-repeat:no-repeat;color:#06343a;font-size:16px;font-weight:800;text-decoration:none;border:1.5px solid #06343a;transition:background-size .6s cubic-bezier(.3,.7,.2,1),color .3s}.rp-book:hover{background-size:100% 100%}.rp-reset{align-self:flex-start;background:none;border:0;padding:0;font:inherit;font-size:13px;color:#03565c;text-decoration:underline;cursor:pointer}';
      css.textContent += '.rp-live .rp-others{pointer-events:all}.rp-blocks{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.rp-chip{cursor:pointer;font:inherit;font-size:13px;color:#06343a;background:#fff;border:1px solid rgba(6,52,58,.3);border-radius:999px;padding:6px 12px;transition:background-color .2s}.rp-chip.on{background:#06343a;color:#eafd52;border-color:#06343a}.rp-chip:hover:not(.on){background:rgba(6,52,58,.07)}.rp-add{border-style:dashed}.rp-del{color:#9a2b1f;border-color:rgba(154,43,31,.4)}.rp-map{position:absolute;left:0;top:0;right:0;bottom:0;display:none;z-index:0}.rp-live .rp-map{display:block}.rp-wrap svg{position:relative;z-index:1}.rp-live svg{pointer-events:none}.rp-live .rp-grid{pointer-events:all}.rp-pick{margin-top:12px}.rp-pick[hidden]{display:none}.rp-pick p{margin:0 0 8px;font-size:14px;font-weight:800;color:#06343a}.rp-list{display:flex;flex-direction:column;gap:6px;max-height:232px;overflow:auto;padding-right:4px}.rp-addr{cursor:pointer;font:inherit;font-size:14px;text-align:left;color:#06343a;background:#fff;border:1px solid rgba(6,52,58,.25);border-radius:14px;padding:10px 14px;transition:background-color .2s}.rp-addr:hover,.rp-addr:focus-visible{background:rgba(6,52,58,.07)}';
      document.head.appendChild(css);

      // ---- scene
      var wrap = document.createElement('div'); wrap.className = 'rp-wrap rp-off';
      var svg = el('svg', { viewBox: '0 0 ' + VW + ' ' + VH, preserveAspectRatio: 'xMidYMid slice', role: 'img', 'aria-label': 'Aerial view of a sample house roof. Drag the solar panels onto the roof.' });
      var defs = el('defs', {}, svg);
      var f1 = el('filter', { id: 'rp-noise', x: '0', y: '0', width: '100%', height: '100%' }, defs);
      el('feTurbulence', { type: 'fractalNoise', baseFrequency: '.85', numOctaves: '2', seed: '4' }, f1);
      el('feColorMatrix', { type: 'saturate', values: '0' }, f1);
      var ct = el('feComponentTransfer', {}, f1); el('feFuncA', { type: 'linear', slope: '.14' }, ct);
      var f2 = el('filter', { id: 'rp-blur', x: '-10%', y: '-10%', width: '120%', height: '120%' }, defs); el('feGaussianBlur', { stdDeviation: '5' }, f2);
      var pat = el('pattern', { id: 'rp-tiles', width: '24', height: '14', patternUnits: 'userSpaceOnUse' }, defs);
      el('path', { d: 'M0 7H24M0 14H24', stroke: 'rgba(0,0,0,.22)', 'stroke-width': '1' }, pat);
      el('path', { d: 'M0 0V7M12 7V14', stroke: 'rgba(0,0,0,.16)', 'stroke-width': '1' }, pat);
      el('path', { d: 'M0 .5H24M0 7.5H24', stroke: 'rgba(255,255,255,.07)', 'stroke-width': '1' }, pat);
      var gl = el('linearGradient', { id: 'rp-lit', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
      el('stop', { offset: '0', 'stop-color': '#78898f' }, gl); el('stop', { offset: '1', 'stop-color': '#6a7b82' }, gl);
      var gd = el('linearGradient', { id: 'rp-dark', x1: '0', y1: '1', x2: '0', y2: '0' }, defs);
      el('stop', { offset: '0', 'stop-color': '#55656c' }, gd); el('stop', { offset: '1', 'stop-color': '#4a5960' }, gd);

      el('rect', { width: VW, height: VH, fill: '#86a266' }, svg);
      el('rect', { x: 0, y: 0, width: VW, height: 470, fill: '#7d9a5f', opacity: '.55' }, svg);
      el('rect', { width: VW, height: VH, filter: 'url(#rp-noise)', fill: '#000' }, svg);
      // road, pavement, driveway
      el('rect', { x: 0, y: 432, width: VW, height: 48, fill: '#6c7478' }, svg);
      el('rect', { x: 0, y: 414, width: VW, height: 18, fill: '#b9c0c2' }, svg);
      el('path', { d: 'M0 456H960', stroke: '#e6ebec', 'stroke-width': '3', 'stroke-dasharray': '34 26', opacity: '.8' }, svg);
      el('path', { d: 'M236 414V338L318 338V414Z', fill: '#aeb5b7' }, svg);
      for (var i = 0; i < 6; i++) el('path', { d: 'M236 ' + (350 + i * 12) + 'H318', stroke: 'rgba(0,0,0,.08)' }, svg);
      el('rect', { x: 380, y: 372, width: 220, height: 6, rx: 3, fill: '#c9cfd0' }, svg);
      // hedges and trees
      [[120, 392, 28], [168, 398, 22], [660, 394, 26], [716, 400, 20], [840, 330, 34], [90, 150, 40], [880, 120, 46], [60, 300, 26]].forEach(function (t) {
        el('circle', { cx: t[0] + 6, cy: t[1] + 7, r: t[2], fill: 'rgba(0,0,0,.18)', filter: 'url(#rp-blur)' }, svg);
        el('circle', { cx: t[0], cy: t[1], r: t[2], fill: '#4d7842' }, svg);
        el('circle', { cx: t[0] - t[2] * .28, cy: t[1] - t[2] * .28, r: t[2] * .62, fill: '#69934f' }, svg);
      });
      // neighbours
      [[-150, 230, 330], [1100, 246, 340]].forEach(function (n) {
        var g = el('g', { transform: 'translate(' + n[0] + ' ' + n[1] + ') rotate(' + ROT + ')' }, svg);
        el('rect', { x: -n[2] / 2 + 12, y: -110, width: n[2], height: 230, fill: 'rgba(0,0,0,.2)', filter: 'url(#rp-blur)' }, g);
        el('rect', { x: -n[2] / 2, y: -115, width: n[2], height: 115, fill: '#8a6a5c' }, g);
        el('rect', { x: -n[2] / 2, y: 0, width: n[2], height: 115, fill: '#9a7868' }, g);
        el('rect', { x: -n[2] / 2, y: -115, width: n[2], height: 230, fill: 'url(#rp-tiles)', opacity: '.7' }, g);
        el('path', { d: 'M' + (-n[2] / 2) + ' 0H' + (n[2] / 2), stroke: '#4a3a33', 'stroke-width': '5' }, g);
      });
      // house: shadow then roof
      var hg = el('g', { transform: 'translate(' + RC.x + ' ' + RC.y + ') rotate(' + ROT + ')' }, svg);
      el('rect', { x: -RW / 2 - 14, y: -RH / 2 - 12, width: RW, height: RH, fill: 'rgba(0,0,0,.26)', filter: 'url(#rp-blur)' }, hg);
      el('rect', { x: -RW / 2, y: -RH / 2, width: RW, height: RH / 2, fill: 'url(#rp-dark)' }, hg);
      el('rect', { x: -RW / 2, y: 0, width: RW, height: RH / 2, fill: 'url(#rp-lit)' }, hg);
      el('rect', { x: -RW / 2, y: -RH / 2, width: RW, height: RH, fill: 'url(#rp-tiles)' }, hg);
      el('rect', { x: -RW / 2, y: RH / 2, width: RW, height: 5, fill: '#e3e9eb' }, hg);
      el('rect', { x: -RW / 2, y: -RH / 2 - 5, width: RW, height: 5, fill: '#cfd7da' }, hg);
      el('rect', { x: -RW / 2 - 4, y: -RH / 2 - 5, width: 4, height: RH + 10, fill: '#e3e9eb' }, hg);
      el('rect', { x: RW / 2, y: -RH / 2 - 5, width: 4, height: RH + 10, fill: '#e3e9eb' }, hg);
      el('rect', { x: -RW / 2, y: -3, width: RW, height: 6, fill: '#3d4a50' }, hg);
      el('rect', { x: -RW / 2, y: -4, width: RW, height: 2, fill: 'rgba(255,255,255,.18)' }, hg);
      el('rect', { x: 150, y: -92, width: 30, height: 38, fill: 'rgba(0,0,0,.25)', transform: 'translate(8 6)' }, hg);
      el('rect', { x: 150, y: -92, width: 30, height: 38, fill: '#9c5f49' }, hg);
      el('rect', { x: 154, y: -88, width: 22, height: 30, fill: '#2f3538' }, hg);
      // scale bar and north marker
      var sb = el('g', { transform: 'translate(28 400)' }, svg);
      var sbPath = el('path', { d: 'M0 0V8H' + (5 * PX_M) + 'V0', fill: 'none', stroke: '#fff', 'stroke-width': '2.5' }, sb);
      var sbt = el('text', { x: 0, y: -6, fill: '#fff', 'font-size': '13', 'font-weight': '700', 'font-family': 'Archivo,Helvetica,Arial,sans-serif' }, sb); sbt.textContent = '5 m';
      var nm = el('g', { transform: 'translate(910 62)' }, svg);
      el('circle', { r: 26, fill: 'rgba(244,251,251,.92)' }, nm);
      el('path', { d: 'M0 -18L7 8L0 3L-7 8Z', fill: '#06343a' }, nm);
      var nt = el('text', { y: 22, 'text-anchor': 'middle', fill: '#06343a', 'font-size': '11', 'font-weight': '800', 'font-family': 'Archivo,Helvetica,Arial,sans-serif' }, nm); nt.textContent = 'N';
      nt.setAttribute('y', '-24'); nt.setAttribute('fill', '#fff'); nt.setAttribute('stroke', 'rgba(6,52,58,.6)'); nt.setAttribute('stroke-width', '3'); nt.setAttribute('paint-order', 'stroke');

      var demoEls = Array.prototype.slice.call(svg.children).filter(function (n) { return n !== defs && n !== sb && n !== nm; });
      // panel grid
      var grid = el('g', { class: 'rp-grid', tabindex: '0', role: 'application', 'aria-label': 'Solar panel grid. Arrow keys move it, the bracket keys turn it.' }, svg);
      var body = el('g', {}, grid);
      var ring = el('rect', { class: 'rp-ring', fill: 'rgba(234,253,82,.08)', stroke: '#eafd52', 'stroke-width': '2', 'stroke-dasharray': '7 5', rx: 4 }, grid);
      var stem = el('line', { stroke: '#eafd52', 'stroke-width': '2' }, grid);
      var knobHit = el('circle', { r: 24, fill: 'transparent', style: 'cursor:grab' }, grid);
      var knob = el('circle', { r: 11, fill: '#eafd52', stroke: '#06343a', 'stroke-width': '2.5', style: 'pointer-events:none' }, grid);
      var knobIc = el('path', { d: 'M-4.5 1.5A5 5 0 1 1 0 5M-4.5 -2.5V1.5H-.5', fill: 'none', stroke: '#06343a', 'stroke-width': '1.8', 'stroke-linecap': 'round', style: 'pointer-events:none' }, grid);
      var mapDiv = document.createElement('div'); mapDiv.className = 'rp-map'; wrap.appendChild(mapDiv);
      var others = el('g', { class: 'rp-others' }, svg); svg.insertBefore(others, grid);
      wrap.appendChild(svg);
      var hint = document.createElement('div'); hint.className = 'rp-hint'; hint.textContent = 'Enter your postcode to try it on a roof';
      wrap.appendChild(hint);
      var ph = $('.bdx-sat-ph'), ov = $('.bdx-ov');
      if (ph) ph.style.display = 'none'; if (ov) ov.style.display = 'none';
      sat.insertBefore(wrap, sat.firstChild);
      if (cap1) cap1.textContent = 'Example roof'; if (cap2) cap2.textContent = 'Enter your postcode to try it';

      // ---- controls
      var ctl = document.createElement('div'); ctl.className = 'rp-ctl'; ctl.hidden = true;
      ctl.innerHTML = '<div class="rp-found"><span class="rp-dot"></span><div><b data-o="addr">12 Example Road</b><small data-o="src">Example roof.</small></div></div>' +
        '<div class="rp-step"><span class="rp-k">1</span>Place your panels<small>Drag the grid onto your roof, then turn it with the round handle until it lines up with the roof edge.</small></div>' +
        '<div class="rp-blocks" data-o="blocks" role="group" aria-label="Panel blocks"></div>' +
        '<div class="rp-row"><span>Panels across</span><div class="rp-st"><button type="button" data-rp="c-" aria-label="Fewer panels across">−</button><output data-o="cols">5</output><button type="button" data-rp="c+" aria-label="More panels across">+</button></div></div>' +
        '<div class="rp-row"><span>Rows up the roof</span><div class="rp-st"><button type="button" data-rp="r-" aria-label="Fewer rows">−</button><output data-o="rows">2</output><button type="button" data-rp="r+" aria-label="More rows">+</button></div></div>' +
        '<div class="rp-row"><span>Turn</span><div class="rp-st"><button type="button" data-rp="t-" aria-label="Turn anticlockwise">−</button><output data-o="rot">0°</output><button type="button" data-rp="t+" aria-label="Turn clockwise">+</button></div></div>' +
        '<div class="rp-fit" data-o="fit" aria-live="polite"></div>' +
        '<div class="rp-step"><span class="rp-k">2</span>Confirm which way they face<small>North is up on the map. Check the arrow matches the direction your panels would face.</small></div>' +
        '<div class="rp-dial"><svg viewBox="0 0 104 104" aria-hidden="true"><circle cx="52" cy="52" r="48" fill="#fff" stroke="rgba(6,52,58,.25)" stroke-width="1.5"/><text x="52" y="15" text-anchor="middle" font-size="10" font-weight="800" fill="#06343a">N</text><text x="93" y="56" text-anchor="middle" font-size="10" fill="#6b8486">E</text><text x="52" y="97" text-anchor="middle" font-size="10" fill="#6b8486">S</text><text x="11" y="56" text-anchor="middle" font-size="10" fill="#6b8486">W</text><circle cx="52" cy="84" r="5" fill="#f7c600"/><g data-o="arrow"><path d="M52 52V20M52 18L45 30M52 18L59 30" stroke="#03636a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g><circle cx="52" cy="52" r="4" fill="#06343a"/></svg><div><p><b data-o="dir">South</b><br><span data-o="deg"></span></p><p data-o="fac"></p><button type="button" class="rp-flip" data-rp="flip">Wrong way round? Flip direction</button></div></div>' +
        '<a href="#" class="bdx-pc-b rp-go" role="button">Update my estimate<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>' +
        '<div class="rp-done" data-o="done" hidden></div>' +
        '<a href="/contact" class="rp-book" data-s2e-book="1">Book my free survey<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>' +
        '<button type="button" class="rp-reset" data-rp="reset">Try a different postcode</button>';
      var pf = $('.bdx-pc-f', right);
      (pf || pform).insertAdjacentElement('afterend', ctl);
      var err = document.createElement('div'); err.className = 'rp-err'; err.hidden = true; (pf || pform).appendChild(err);
      var q = function (n) { return $('[data-o=' + n + ']', ctl); };
      var go = $('.rp-go', ctl);

      // ---- geometry
      function gdim(g) { g = g || G; return { w: g.cols * PW + (g.cols - 1) * GAP, h: g.rows * PH + (g.rows - 1) * GAP }; }
      function toImg(lx, ly, g) { g = g || G; var r = rad(g.rot), c = Math.cos(r), s = Math.sin(r); return { x: g.x + lx * c - ly * s, y: g.y + lx * s + ly * c }; }
      function region(p) {
        var dx = p.x - RC.x, dy = p.y - RC.y, lx = dx * cR + dy * sR, ly = -dx * sR + dy * cR;
        if (lx < -RW / 2 + 8 || lx > RW / 2 - 8) return null;
        if (ly >= 8 && ly <= RH / 2 - 8) return 'L';
        if (ly <= -8 && ly >= -RH / 2 + 8) return 'U';
        return null;
      }
      function regionLive(p) {
        if (!segs.length) return 'X';
        // opposite slopes of a gable have near-identical bounding boxes, so pick the slope whose centre is nearest the point
        var m = 0.5 / mpp, best = null, ba = 1e12;
        segs.forEach(function (sg, i) {
          if (p.x >= sg.x0 - m && p.x <= sg.x1 + m && p.y >= sg.y0 - m && p.y <= sg.y1 + m) { var dx = p.x - (sg.x0 + sg.x1) / 2, dy = p.y - (sg.y0 + sg.y1) / 2, a = dx * dx + dy * dy; if (a < ba) { ba = a; best = i; } }
        });
        return best;
      }
      function calcFit(g, strict) {
        g = g || G; var len = live && !strict;
        var d = gdim(g), out = [], counts = {}, vals = {};
        for (var j = 0; j < g.rows; j++) for (var i = 0; i < g.cols; i++) {
          var x0 = -d.w / 2 + i * (PW + GAP), y0 = -d.h / 2 + j * (PH + GAP);
          var rs = [toImg(x0, y0, g), toImg(x0 + PW, y0, g), toImg(x0 + PW, y0 + PH, g), toImg(x0, y0 + PH, g)].map(live ? regionLive : region);
          var r0 = rs[0], rg;
          if (len) { var allIn = rs.every(function (v) { return v !== null; }); rg = allIn ? regionLive(toImg(x0 + PW / 2, y0 + PH / 2, g)) : null; if (allIn && rg === null) rg = r0; }
          else rg = (r0 !== null && rs.every(function (v) { return v === r0; })) ? r0 : null;
          out.push({ i: i, j: j, x0: x0, y0: y0, rg: rg });
          if (rg !== null) { counts[rg] = (counts[rg] || 0) + 1; vals[rg] = rg; }
        }
        var maj = null, mc = 0;
        Object.keys(counts).forEach(function (k) { if (counts[k] > mc) { mc = counts[k]; maj = vals[k]; } });
        var fit = 0;
        out.forEach(function (p) { p.ok = len ? p.rg !== null : (maj !== null && p.rg === maj); if (p.ok) fit++; });
        return { list: out, fit: fit, total: out.length, maj: maj };
      }
      function bearing(maj, g) {
        g = g || G;
        if (live && maj !== null && segs[maj]) return norm(segs[maj].az + (g.flip ? 180 : 0));
        return norm(180 + g.rot + (maj === 'U' ? 180 : 0) + (g.flip ? 180 : 0));
      }
      function cat(b) { var d = Math.abs(((b - 180 + 540) % 360) - 180); return d <= 30 ? 'S' : d <= 75 ? 'SESW' : d <= 120 ? 'EW' : 'N'; }
      var CATN = { S: 'South-facing', SESW: 'South-east or south-west facing', EW: 'East or west facing', N: 'North-facing' };
      var MAXP = 16, MAXB = 4;
      function planned(skip) { return blocks.reduce(function (n, g) { return n + (g === skip ? 0 : g.cols * g.rows); }, 0); }
      function setCur(i) { cur = Math.max(0, Math.min(blocks.length - 1, i)); G = blocks[cur]; }
      function totals() {
        var n = 0, w = 0, cats = {}, infos = blocks.map(function (g) {
          var r = calcFit(g), b = bearing(r.maj, g), c = cat(b); n += r.fit; w += r.fit * C.ROOF[c]; if (r.fit) cats[c] = 1;
          return { r: r, b: b, c: c };
        });
        return { n: n, factor: n ? w / n : 1, cats: Object.keys(cats), infos: infos };
      }
      function paint(parent, r) {
        r.list.forEach(function (p) {
          var pg = el('g', {}, parent);
          el('rect', { x: p.x0, y: p.y0, width: PW, height: PH, rx: 2, fill: p.ok ? '#1d2c52' : '#8a2f2b', stroke: p.ok ? '#e4edf2' : '#ffc2b8', 'stroke-width': '1.4' }, pg);
          el('path', { d: 'M' + (p.x0 + PW / 2) + ' ' + p.y0 + 'V' + (p.y0 + PH) + 'M' + p.x0 + ' ' + (p.y0 + PH / 3) + 'H' + (p.x0 + PW) + 'M' + p.x0 + ' ' + (p.y0 + 2 * PH / 3) + 'H' + (p.x0 + PW), stroke: 'rgba(255,255,255,.22)', 'stroke-width': '.8' }, pg);
        });
      }

      function draw() {
        if (live) blocks.forEach(function (g) { var m = calcFit(g).maj; if (m !== null) { if (g.lm !== undefined && g.lm !== m) g.flip = false; g.lm = m; } });
        var d = gdim(G), T = totals(), I = T.infos[cur], r = I.r, b = I.b, c = I.c;
        grid.setAttribute('transform', 'translate(' + G.x + ' ' + G.y + ') rotate(' + G.rot + ')');
        while (body.firstChild) body.removeChild(body.firstChild);
        paint(body, r);
        while (others.firstChild) others.removeChild(others.firstChild);
        blocks.forEach(function (g, i) {
          if (i === cur) return;
          var og = el('g', { 'data-bi': i, transform: 'translate(' + g.x + ' ' + g.y + ') rotate(' + g.rot + ')', style: 'cursor:pointer' }, others), dd = gdim(g);
          paint(og, T.infos[i].r);
          el('rect', { x: -dd.w / 2 - 4, y: -dd.h / 2 - 4, width: dd.w + 8, height: dd.h + 8, fill: 'transparent', stroke: 'rgba(255,255,255,.75)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4', rx: 4 }, og);
        });
        ring.setAttribute('x', -d.w / 2 - 5); ring.setAttribute('y', -d.h / 2 - 5); ring.setAttribute('width', d.w + 10); ring.setAttribute('height', d.h + 10);
        stem.setAttribute('x1', 0); stem.setAttribute('x2', 0); stem.setAttribute('y1', -d.h / 2 - 5); stem.setAttribute('y2', -d.h / 2 - 28);
        knobHit.setAttribute('cy', -d.h / 2 - 38); knob.setAttribute('cy', -d.h / 2 - 38); knobIc.setAttribute('transform', 'translate(0 ' + (-d.h / 2 - 38) + ')');
        // controls
        var ai = Math.round(b / 22.5) % 16, rotShow = Math.round(((G.rot + 540) % 360) - 180), others_n = planned(G);
        q('cols').textContent = G.cols; q('rows').textContent = G.rows; q('rot').textContent = rotShow + '°';
        $('[data-rp="c-"]', ctl).disabled = G.cols <= 1; $('[data-rp="c+"]', ctl).disabled = G.cols >= 8 || (G.cols + 1) * G.rows + others_n > MAXP;
        $('[data-rp="r-"]', ctl).disabled = G.rows <= 1; $('[data-rp="r+"]', ctl).disabled = G.rows >= 3 || G.cols * (G.rows + 1) + others_n > MAXP;
        if (live && segRects) segRects.forEach(function (rc, i) { rc.setAttribute('stroke', i === r.maj ? 'rgba(234,253,82,.95)' : 'rgba(255,255,255,.4)'); rc.setAttribute('stroke-width', i === r.maj ? 2 : 1); });
        var fe = q('fit'); fe.classList.toggle('rp-bad', r.fit < r.total);
        fe.textContent = (blocks.length > 1 ? 'This block: ' : '') + (r.fit === r.total ? r.fit + ' of ' + r.total + ' panels sit on the roof.' : r.fit + ' of ' + r.total + ' panels sit on the roof. Move or turn the grid so the red ones land on the roof.') + (blocks.length > 1 ? ' Total across all blocks: ' + T.n + ' panels.' : '');
        q('arrow').setAttribute('transform', 'rotate(' + b + ' 52 52)');
        q('dir').textContent = blocks.length > 1 ? 'Block ' + (cur + 1) + ' faces ' + N16[ai] : N16[ai].charAt(0).toUpperCase() + N16[ai].slice(1);
        q('deg').textContent = Math.round(b) + '° (' + A16[ai] + ')';
        q('fac').textContent = 'Counts as: ' + CATN[c] + ', about ' + Math.round(C.ROOF[c] * 100) + '% of south-facing output.';
        var chips = blocks.map(function (g, i) { return '<button type="button" class="rp-chip' + (i === cur ? ' on' : '') + '" data-rp="sel' + i + '" aria-pressed="' + (i === cur) + '">Block ' + (i + 1) + ' · ' + T.infos[i].r.fit + (blocks.length > 1 ? ' · ' + A16[Math.round(T.infos[i].b / 22.5) % 16] : '') + '</button>'; }).join('');
        if (blocks.length < MAXB && planned() < MAXP) chips += '<button type="button" class="rp-chip rp-add" data-rp="add">+ Add another block</button>';
        if (blocks.length > 1) chips += '<button type="button" class="rp-chip rp-del" data-rp="rem">Remove this block</button>';
        q('blocks').innerHTML = chips;
        go.setAttribute('aria-disabled', T.n < 1 ? 'true' : 'false');
        if (found) {
          C.ROOF.MIX = T.factor;
          var calc = C.calc(Object.assign({}, S, { panels: T.n, roof: 'MIX' }));
          var many = T.cats.length > 1;
          if (cap1) cap1.textContent = T.n + ' panels · ' + (T.n * 0.43).toFixed(1) + ' kWp' + (blocks.length > 1 ? ' · ' + blocks.length + ' blocks' : '');
          if (cap2) cap2.textContent = (many ? 'Mixed directions' : CATN[T.cats[0] || c]) + ' · about ' + Math.round(calc.gen).toLocaleString('en-GB') + ' kWh a year (estimate)';
        }
        draw.last = { fit: T.n, cats: T.cats, factor: T.factor, blocks: blocks.length };
      }

      // ---- pointer interaction
      var drag = null;
      function pt(e) { var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; var m = svg.getScreenCTM(); return m ? p.matrixTransform(m.inverse()) : { x: 0, y: 0 }; }
      grid.addEventListener('pointerdown', function (e) {
        if (!found) return; var p = pt(e);
        drag = (e.target === knobHit) ? { t: 'rot' } : { t: 'move', dx: G.x - p.x, dy: G.y - p.y };
        grid.setPointerCapture(e.pointerId); grid.style.cursor = 'grabbing'; e.preventDefault(); grid.focus({ preventScroll: true });
      });
      grid.addEventListener('pointermove', function (e) {
        if (!drag) return; var p = pt(e);
        if (drag.t === 'move') { G.x = Math.max(40, Math.min(VW - 40, p.x + drag.dx)); G.y = Math.max(40, Math.min(VH - 40, p.y + drag.dy)); }
        else { G.rot = Math.round(Math.atan2(p.x - G.x, -(p.y - G.y)) * 180 / Math.PI); }
        confirmed = false; draw();
      });
      var endDrag = function () { drag = null; grid.style.cursor = ''; };
      grid.addEventListener('pointerup', endDrag); grid.addEventListener('pointercancel', endDrag);
      grid.addEventListener('keydown', function (e) {
        if (!found) return; var k = e.key, s = e.shiftKey ? 12 : 3, hit = true;
        if (k === 'ArrowLeft') G.x -= s; else if (k === 'ArrowRight') G.x += s; else if (k === 'ArrowUp') G.y -= s; else if (k === 'ArrowDown') G.y += s;
        else if (k === '[') G.rot -= 1; else if (k === ']') G.rot += 1; else hit = false;
        if (hit) { e.preventDefault(); confirmed = false; draw(); }
      });

      // ---- controls events
      ctl.addEventListener('click', function (e) {
        var b = e.target.closest('[data-rp]'); if (!b || b.disabled) return; var a = b.getAttribute('data-rp');
        if (a === 'c-') G.cols--; else if (a === 'c+') G.cols++; else if (a === 'r-') G.rows--; else if (a === 'r+') G.rows++;
        else if (a === 't-') G.rot -= 1; else if (a === 't+') G.rot += 1; else if (a === 'flip') G.flip = !G.flip;
        else if (a === 'reset') { reset(); return; }
        else if (a === 'add') { addBlock(); }
        else if (a === 'rem') { blocks.splice(cur, 1); setCur(Math.max(0, cur - 1)); }
        else if (a.indexOf('sel') === 0) { setCur(+a.slice(3)); }
        confirmed = false; q('done').hidden = true; draw();
      });
      go.addEventListener('click', function (e) {
        e.preventDefault(); var d = draw.last; if (!d || d.fit < 1) return;
        S.panels = Math.min(16, d.fit);
        var many = d.cats.length > 1;
        if (many) { C.ROOF.MIX = d.factor; S.roof = 'MIX'; } else S.roof = d.cats[0];
        S.optimised = false; if (S.lockPanels) S.panelLimit = S.panels; render();
        confirmed = true; var dn = q('done'); dn.hidden = false;
        dn.textContent = many
          ? 'Added to your estimate: ' + S.panels + ' panels across ' + d.cats.length + ' roof directions, about ' + Math.round(d.factor * 100) + '% of south-facing output on average. Taking you to your updated figures.'
          : 'Added to your estimate: ' + S.panels + ' panels, ' + CATN[d.cats[0]].toLowerCase() + '. Taking you to your updated figures.';
        toResults();
      });
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      var back = document.createElement('button'); back.type = 'button'; back.textContent = '↑ Edit your roof'; back.hidden = true;
      back.setAttribute('style', 'position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:50;cursor:pointer;font:inherit;font-size:14px;font-weight:800;color:#eafd52;background:#06343a;border:0;border-radius:999px;padding:12px 20px;box-shadow:0 12px 30px -10px rgba(6,52,58,.6)');
      document.body.appendChild(back);
      back.addEventListener('click', function () { sat.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); });
      var resEl = function () { var n = $('[data-bd-out=saving]'); return n ? (n.closest('.bdx-res') || n) : null; };
      function toResults() {
        var t = resEl(); if (!t) return; back.hidden = false;
        setTimeout(function () { t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); }, 250);
      }
      if (window.IntersectionObserver) new IntersectionObserver(function (en) { if (en[0].isIntersecting) back.hidden = true; else if (confirmed) back.hidden = false; }).observe(sat);
      others.addEventListener('pointerdown', function (e) {
        var t = e.target.closest ? e.target.closest('[data-bi]') : null; if (!t) return;
        setCur(+t.getAttribute('data-bi')); confirmed = false; q('done').hidden = true; draw(); e.preventDefault();
      });

      // ---- live lookup: postcode -> addresses -> Google Solar roof data on a real satellite map (sample roof is the fallback)
      var API = 'https://s2e-roof-api.matt-572.workers.dev', MAPS_KEY = 'AIzaSyC71tC_JbWHImAi8qADwks66QIxpJnKW7M';
      var busy = false, mapsP = null, mapObj = null;
      var input = $('input', pform), btn = $('.bdx-pc-b', pform);
      if (input) { /* pulse the postcode field until the visitor first clicks or taps into it */
        var ps = document.createElement('style'); ps.textContent = '@keyframes s2ePcPulse{0%{box-shadow:0 0 0 0 rgba(3,99,106,.5)}70%{box-shadow:0 0 0 14px rgba(3,99,106,0)}100%{box-shadow:0 0 0 0 rgba(3,99,106,0)}}.s2e-pc-pulse{animation:s2ePcPulse 1.8s ease-out infinite}@media (prefers-reduced-motion:reduce){.s2e-pc-pulse{animation:none}}';
        document.head.appendChild(ps);
        input.classList.add('s2e-pc-pulse');
        var stopPulse = function () { input.classList.remove('s2e-pc-pulse'); ['focus', 'pointerdown', 'input'].forEach(function (ev) { input.removeEventListener(ev, stopPulse); }); };
        ['focus', 'pointerdown', 'input'].forEach(function (ev) { input.addEventListener(ev, stopPulse); });
      }
      var pick = document.createElement('div'); pick.className = 'rp-pick'; pick.hidden = true;
      pick.innerHTML = '<p>Choose your address</p><div class="rp-list" role="group" aria-label="Addresses at this postcode"></div>';
      (pf || pform).insertAdjacentElement('afterend', pick);
      var list = $('.rp-list', pick);
      var liveG = el('g', { style: 'pointer-events:none' }, svg); svg.insertBefore(liveG, grid);
      var DEMO_G = { x: 470, y: 301, rot: 0, cols: 5, rows: 2, flip: false };

      function say(msg, bad) { err.hidden = false; err.style.color = bad ? '' : '#03565c'; err.textContent = msg; }
      function api(path) {
        return fetch(API + path).then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (j) {
            if (!r.ok) { var e = new Error(j.error || 'http'); e.code = j.error || ('http' + r.status); throw e; }
            return j;
          });
        });
      }
      window.gm_authFailure = function () { authBad = true; if (live) startDemo('The satellite map could not load on this page, so this is an example roof.'); };
      function loadMaps() {
        if (mapsP) return mapsP;
        mapsP = new Promise(function (res, rej) {
          if (window.google && google.maps && google.maps.importLibrary) { res(); return; }
          window.__s2eMapsReady = function () { res(); };
          var sc = document.createElement('script'); sc.async = true;
          sc.src = 'https://maps.googleapis.com/maps/api/js?key=' + MAPS_KEY + '&v=weekly&loading=async&callback=__s2eMapsReady';
          sc.onerror = function () { rej(new Error('maps')); };
          document.head.appendChild(sc);
          setTimeout(function () { rej(new Error('maps-timeout')); }, 12000);
        }).then(function () { return google.maps.importLibrary('maps'); });
        mapsP.catch(function () { mapsP = null; });
        return mapsP;
      }
      function maxZoom(lib, c) {
        try { return new lib.MaxZoomService().getMaxZoomAtLatLng(c).then(function (r) { return r && r.zoom ? Math.min(21, r.zoom) : 21; }).catch(function () { return 21; }); }
        catch (e) { return Promise.resolve(21); }
      }
      function wx(lng) { return 256 * Math.pow(2, MZ) * (lng + 180) / 360; }
      function wy(lat) { var sn = Math.sin(rad(lat)); return 256 * Math.pow(2, MZ) * (0.5 - Math.log((1 + sn) / (1 - sn)) / (4 * Math.PI)); }
      function toPx(lat, lng) { return { x: VW / 2 + wx(lng) - wx(cen.lng), y: VH / 2 + wy(lat) - wy(cen.lat) }; }
      function applyScale() {
        mpp = 156543.03392 * Math.cos(rad(cen.lat)) / Math.pow(2, MZ);
        var pw = (liveData && liveData.panelWidthM) || 1.045, ph = (liveData && liveData.panelHeightM) || 1.879;
        PW = pw / mpp; PH = ph / mpp; GAP = Math.max(1, 0.02 / mpp); PX_M = 1 / mpp;
        sbPath.setAttribute('d', 'M0 0V8H' + (5 * PX_M) + 'V0');
      }
      function buildSegs() {
        segs = ((liveData && liveData.segments) || []).map(function (sg) {
          var a = toPx(sg.box.ne.latitude, sg.box.sw.longitude), b = toPx(sg.box.sw.latitude, sg.box.ne.longitude);
          return { az: sg.azimuth, pitch: sg.pitch, area: sg.areaM2, x0: a.x, y0: a.y, x1: b.x, y1: b.y };
        });
      }
      var segRects = [];
      function drawSegs() {
        while (liveG.firstChild) liveG.removeChild(liveG.firstChild);
        segRects = segs.map(function (sg) {
          return el('rect', { x: sg.x0, y: sg.y0, width: sg.x1 - sg.x0, height: sg.y1 - sg.y0, fill: 'rgba(255,255,255,.04)', stroke: 'rgba(255,255,255,.4)', 'stroke-width': 1, 'stroke-dasharray': '4 4' }, liveG);
        });
      }
      function seedBlock(skip, cap) {
        G.flip = false;
        if (!segs.length) { G.x = VW / 2 + 70 * (blocks.length - 1); G.y = VH / 2 + 50 * (blocks.length - 1); G.rot = 0; G.cols = Math.min(4, cap); G.rows = 1; return; }
        var best = -1, bs = -1;
        segs.forEach(function (sg, i) { if (skip.indexOf(i) > -1) return; var sc = sg.area * C.ROOF[cat(norm(sg.az))]; if (sc > bs) { bs = sc; best = i; } });
        if (best < 0) { segs.forEach(function (sg, i) { var sc = sg.area * C.ROOF[cat(norm(sg.az))]; if (sc > bs) { bs = sc; best = i; } }); }
        var sg = segs[best], cx = (sg.x0 + sg.x1) / 2, cy = (sg.y0 + sg.y1) / 2, st = 0.75 / mpp;
        G.rot = Math.round(sg.az - 180);
        var top = { fit: 0, c: 1, r: 1, x: cx, y: cy };
        for (var ox = -(sg.x1 - sg.x0) / 2; ox <= (sg.x1 - sg.x0) / 2; ox += st) for (var oy = -(sg.y1 - sg.y0) / 2; oy <= (sg.y1 - sg.y0) / 2; oy += st) {
          G.x = cx + ox; G.y = cy + oy;
          for (var r = 1; r <= 3; r++) for (var c = 1; c <= 8; c++) {
            if (r * c > cap || r * c <= top.fit) continue; G.cols = c; G.rows = r; var f = calcFit(G, true);
            if (f.fit === f.total && f.maj === best) top = { fit: f.fit, c: c, r: r, x: G.x, y: G.y };
          }
        }
        G.x = top.x; G.y = top.y; G.cols = top.c; G.rows = top.r;
      }
      function addBlock() {
        var left = MAXP - planned(); if (blocks.length >= MAXB || left < 1) return;
        var used = blocks.map(function (g) { return calcFit(g).maj; }).filter(function (m) { return m !== null; });
        var g = { x: VW / 2, y: VH / 2, rot: 0, cols: 2, rows: 1, flip: false };
        blocks.push(g); setCur(blocks.length - 1);
        if (live) seedBlock(used, left);
        else { G.x = 470; G.y = 150; G.cols = Math.min(4, left); G.rows = 1; }
      }
      function sizeSvg() { svg.setAttribute('viewBox', '0 0 ' + VW + ' ' + VH); }
      function leaveLive() {
        live = false; liveData = null; segs = []; wrap.classList.remove('rp-live'); ctl.classList.remove('rp-live-ui');
        demoEls.forEach(function (n) { n.style.display = ''; });
        while (liveG.firstChild) liveG.removeChild(liveG.firstChild);
        VW = 960; VH = 480; PW = 42; PH = 62; GAP = 3; PX_M = 36; sizeSvg(); svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
        svg.setAttribute('aria-label', 'Aerial view of a sample house roof. Drag the solar panels onto the roof.');
        sbPath.setAttribute('d', 'M0 0V8H' + (5 * PX_M) + 'V0');
      }
      function startDemo(note) {
        leaveLive(); blocks = [Object.assign({}, DEMO_G)]; setCur(0); err.hidden = true; pick.hidden = true;
        found = true; confirmed = false; ctl.hidden = false; wrap.classList.remove('rp-off'); hint.style.opacity = 0;
        q('addr').textContent = '12 Example Road'; q('src').textContent = note || 'Example roof.';
        if (tag) tag.textContent = 'Sample home · demo'; q('done').hidden = true; draw();
      }
      function enterLive(data, a, lib) {
        liveData = data.covered ? data : null; live = true;
        wrap.classList.add('rp-live'); wrap.classList.remove('rp-off'); ctl.classList.add('rp-live-ui');
        demoEls.forEach(function (n) { n.style.display = 'none'; });
        cen = data.covered ? { lat: data.center.latitude, lng: data.center.longitude } : { lat: a.lat, lng: a.lng };
        VW = wrap.clientWidth || 640; VH = wrap.clientHeight || 480; sizeSvg(); svg.setAttribute('preserveAspectRatio', 'none');
        svg.setAttribute('aria-label', 'Satellite view of ' + a.line + '. Drag the solar panels onto your roof.');
        var opts = { mapTypeId: 'satellite', center: cen, zoom: MZ, minZoom: MZ, maxZoom: MZ, disableDefaultUI: true, gestureHandling: 'none', keyboardShortcuts: false, clickableIcons: false, tilt: 0, draggable: false, scrollwheel: false, disableDoubleClickZoom: true };
        if (!mapObj) mapObj = new lib.Map(mapDiv, opts); else mapObj.setOptions(opts);
        applyScale(); buildSegs(); drawSegs(); blocks = [{ x: 0, y: 0, rot: 0, cols: 1, rows: 1, flip: false }]; setCur(0); seedBlock([], MAXP);
        found = true; confirmed = false; ctl.hidden = false; hint.style.opacity = 0; err.hidden = true;
        q('addr').textContent = a.line + ', ' + a.town;
        q('src').textContent = data.covered
          ? 'Dashed outlines are the roof slopes Google found. They are approximate, so check the grid sits on your actual roof.'
          : (data.failed ? 'We could not get roof data for this address just now. Place the panels by eye on the satellite image.' : 'We do not have detailed roof data for this address. Place the panels by eye on the satellite image.');
        if (tag) tag.textContent = 'Satellite view'; q('done').hidden = true; draw();
      }
      if (window.ResizeObserver) new ResizeObserver(function () {
        if (!live) return; var w = wrap.clientWidth, h = wrap.clientHeight; if (!w || !h || (w === VW && h === VH)) return;
        blocks.forEach(function (g) { g.x += (w - VW) / 2; g.y += (h - VH) / 2; }); VW = w; VH = h; sizeSvg(); buildSegs(); drawSegs(); draw();
      }).observe(wrap);

      function choose(a) {
        if (busy) return; busy = true; pick.hidden = true; say('Finding your roof…', false);
        var roofP = api('/api/roof?lat=' + a.lat + '&lng=' + a.lng).catch(function (e) { if (e && e.code === 'rate_limited') throw e; return { covered: false, failed: true }; });
        Promise.all([roofP, loadMaps()]).then(function (r) {
          if (authBad) throw new Error('auth');
          var data = r[0], c = data.covered ? { lat: data.center.latitude, lng: data.center.longitude } : { lat: a.lat, lng: a.lng };
          return maxZoom(r[1], c).then(function (z) { MZ = z; enterLive(data, a, r[1]); });
        }).catch(function (e) {
          if (e && e.code === 'rate_limited') { say('You have made several lookups in a short time. Please try again in a little while.', true); pick.hidden = false; return; }
          if (window.console) console.error('live roof', e);
          startDemo('The live satellite view is not available right now, so this is an example roof.');
        }).then(function () { busy = false; });
      }
      function showPick(addrs) {
        list.innerHTML = '';
        addrs.forEach(function (a) {
          var b = document.createElement('button'); b.type = 'button'; b.className = 'rp-addr'; b.textContent = a.line + ', ' + a.town;
          b.addEventListener('click', function () { choose(a); }); list.appendChild(b);
        });
        pick.hidden = false;
      }

      // ---- postcode step
      function reset() {
        leaveLive(); found = false; confirmed = false; ctl.hidden = true; pick.hidden = true; wrap.classList.add('rp-off'); hint.style.opacity = 1; err.hidden = true;
        blocks = [Object.assign({}, DEMO_G)]; setCur(0); if (tag) tag.textContent = 'Example roof';
        if (cap1) cap1.textContent = 'Example roof'; if (cap2) cap2.textContent = 'Enter your postcode to try it';
        q('done').hidden = true; draw(); if (input) { input.value = ''; input.focus(); }
      }
      function check(e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        if (busy) return;
        var v = (input && input.value || '').trim().toUpperCase();
        if (!/^[A-Z]{1,2}[0-9][A-Z0-9]? ?[0-9][A-Z]{2}$/.test(v)) { say('Please enter a full UK postcode, for example SK7 1AB.', true); return; }
        busy = true; pick.hidden = true; ctl.hidden = true; say('Looking up addresses…', false);
        api('/api/addresses?postcode=' + encodeURIComponent(v)).then(function (d) {
          if (!d.addresses || !d.addresses.length) { say('We could not find any addresses for that postcode. Please check it and try again.', true); return; }
          err.hidden = true; showPick(d.addresses);
        }).catch(function (er) {
          if (er && er.code === 'rate_limited') { say('You have made several lookups in a short time. Please try again in a little while.', true); return; }
          if (window.console) console.error('address lookup', er);
          startDemo('The live address lookup is not available right now, so this is an example roof.');
        }).then(function () { busy = false; });
      }
      if (btn) btn.addEventListener('click', check);
      pform.addEventListener('submit', check, true);
      if (input) input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(e); });
      draw();
    })();
  } catch (e) { if (window.console) console.error('roof planner', e); }
})();
