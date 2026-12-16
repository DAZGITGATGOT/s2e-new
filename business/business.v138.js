/* Sun 2 Energy: business calculator (draft page). Renders inside a shadow root so it cannot clash with site styles.
   Every number is a PLACEHOLDER assumption, see claims-to-verify-before-launch. */
(function(){
  var sec=document.querySelector('section.bd')||document.querySelector('main')||document.body;
  if(!sec||sec.getAttribute('data-s2eb'))return;sec.setAttribute('data-s2eb','1');
  [].slice.call(sec.children).forEach(function(c){c.style.display='none'});
  var host=document.createElement('div');host.style.display='block';sec.appendChild(host);
  var root=host.attachShadow({mode:'open'});
  root.innerHTML='<style>'+"\n*{box-sizing:border-box}:host{display:block}\n:host{--ink:#06343a;--mid:#03636a;--teal:#03565c;--lime:#eafd52;--mint:#00e68a;--bg:#f4fbfb;--seg:#dff4f5;--line:rgba(6,52,58,.2);--mut:rgba(6,52,58,.72)}\n:host{background:var(--bg);color:var(--ink);font-family:\"Archivo\",system-ui,-apple-system,Segoe UI,Arial,sans-serif}\nbutton{font:inherit;color:inherit;cursor:pointer}\n/* hero: dark glass with soft glow, as Home */\n.head{position:relative;overflow:hidden;display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:64px;padding:56px 64px 48px;align-items:end;background:var(--ink);color:var(--bg);\n background-image:radial-gradient(50% 80% at 90% 0%,rgba(40,190,200,.35),transparent 70%),radial-gradient(40% 70% at 0% 100%,rgba(234,253,82,.16),transparent 70%)}\n.pill{display:inline-flex;align-self:flex-start;padding:7px 14px;border:1px solid rgba(244,251,251,.2);border-radius:999px;background:rgba(244,251,251,.1);color:rgba(244,251,251,.9);font-size:12px;letter-spacing:.08em;text-transform:uppercase}\n.hl{display:flex;flex-direction:column;gap:16px}\nh1{margin:0;font-size:52px;line-height:1.02;letter-spacing:-.035em;font-weight:800}\n.hr{display:flex;flex-direction:column;gap:20px;align-items:flex-start}\n.tg{position:relative;display:grid;grid-template-columns:1fr 1fr;grid-column-gap:2px;padding:4px;border:1px solid rgba(244,251,251,.3);border-radius:999px;background:#264d53}\n.tg i{position:absolute;top:4px;bottom:4px;left:50%;right:4px;border-radius:999px;background:var(--bg)}\n.tg b{position:relative;z-index:1;display:flex;justify-content:center;padding:12px 22px;font-size:16px;font-weight:800;border-radius:999px;color:var(--bg);white-space:nowrap}\n.tg b.on{color:#03565c}\n.lede{margin:0;font-size:16px;line-height:1.6;color:rgba(244,251,251,.82)}\n/* main */\n.main{display:grid;grid-template-columns:minmax(0,7.5fr) minmax(0,4.5fr);border-bottom:1px solid var(--line)}\n.view{display:flex;flex-direction:column;border-right:1px solid var(--line);position:sticky;top:0;align-self:start}\n.modes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;padding:10px 12px;border-bottom:1px solid var(--line)}\n.mode{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:10px 18px;border:0;border-radius:14px;background:transparent;text-align:left;transition:background-color .2s,color .2s}\n.mode small{opacity:.8;font-size:11px;letter-spacing:.08em;text-transform:uppercase}.mode span{font-weight:800;font-size:16px}\n.mode.on{background:var(--ink);color:var(--lime)}\n.mode.on::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:4px;background:var(--lime);transform-origin:left;animation:prog 4.5s linear forwards}\n@keyframes prog{from{transform:scaleX(0)}to{transform:scaleX(1)}}\n.stage{position:relative;height:600px;overflow:hidden;background:#cbd6d8;transition:background .8s}\n.cap{pointer-events:none}#t20,#net20,#rs,#r1,#r2,#r3,#r4,#r5,#d1,#d3,#riseb{font-variant-numeric:tabular-nums}\n.cap{position:absolute;left:0;right:0;bottom:0;display:grid;grid-template-columns:auto 1fr;gap:20px;padding:18px 28px;background:var(--bg);border-top:1px solid var(--line);font-size:15px;line-height:1.5}\n.cap b{color:var(--teal);font-weight:800}.stage#stage{height:auto;display:flex;flex-direction:column}.stage#stage #fr{position:relative!important;inset:auto!important;flex:none;height:540px!important}.cap,.stage#stage .cap{position:static;height:auto;box-sizing:border-box;grid-template-columns:220px minmax(0,1fr);gap:18px 32px;align-items:center;padding:22px 28px 24px;font-size:15px}.cl{display:flex;flex-direction:column;gap:5px}.ck{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--mut)}.cap .cl b{font-size:24px;line-height:1.1;letter-spacing:-.02em;color:var(--ink);font-weight:800}.tl{position:relative;height:6px;border-radius:99px;background:rgba(6,52,58,.14);margin-top:4px}.tlb{position:absolute;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,#00e68a,#eafd52);box-shadow:0 0 0 1px rgba(6,52,58,.25);transition:left .6s cubic-bezier(.3,.7,.2,1),width .6s cubic-bezier(.3,.7,.2,1)}.tt{display:flex;justify-content:space-between;font-size:10px;font-weight:700;color:var(--mut);letter-spacing:.04em}.cm{display:flex;flex-direction:column;gap:6px;min-width:0}.cap .cm b{font-size:20px;line-height:1.2;letter-spacing:-.015em;color:var(--ink);font-weight:800}.cm span{color:var(--mut);font-size:15px;line-height:1.5;max-width:56ch}.cs{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.chp{display:flex;flex-direction:column;gap:4px;padding:11px 14px;border-radius:16px;background:var(--seg);border:1px solid rgba(6,52,58,.12);transition:background .3s,border-color .3s}.chp small{display:flex;align-items:center;gap:7px;font-size:10px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--mut)}.chp small::before{content:\"\";width:8px;height:8px;border-radius:50%;background:rgba(6,52,58,.3);transition:background .3s,box-shadow .3s}.chp b{font-size:14px;line-height:1.25;font-weight:800;color:var(--ink)}.chp.on{background:#fff;border-color:rgba(6,52,58,.2)}.chp.on small::before{box-shadow:0 0 0 4px rgba(6,52,58,.06)}#cs1.on small::before{background:#f5b400}#cs2.on small::before{background:#18b6c9}#cs3.on small::before{background:#27c46b}.chp.bad{background:#fff3f1;border-color:rgba(229,72,77,.35)}.chp.bad small::before{background:#e5484d;box-shadow:0 0 0 4px rgba(229,72,77,.14)}@media(max-width:700px){.cap,.stage#stage .cap{grid-template-columns:1fr;gap:16px;padding:20px}.stage#stage #fr{height:380px!important}.cs{grid-template-columns:1fr}}@media(max-width:900px){.stage#stage #fr{height:440px!important}}\n.ph{position:absolute;top:14px;right:18px;font-size:12px;color:var(--ink);background:rgba(244,251,251,.85);padding:4px 10px;border-radius:999px}\n.flow{stroke-dasharray:7 9;animation:fl 1s linear infinite}@keyframes fl{to{stroke-dashoffset:-16}}\n.g{transition:opacity .6s}\n/* controls */\n.ctrl{display:flex;flex-direction:column}\n.blk{display:flex;flex-direction:column;gap:12px;padding:22px 28px;border-bottom:1px solid var(--line)}\n.row{display:flex;justify-content:space-between;align-items:baseline;gap:12px}\n.label{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--mut)}\n.n{font-size:13px;color:var(--mut)}\n.h4{display:flex;align-items:center;gap:10px;font-weight:800;font-size:18px}.h4 i{width:10px;height:10px;background:var(--mid);display:block}\n.seg{position:relative;display:grid;grid-column-gap:2px;padding:4px;border:1px solid rgba(6,52,58,.22);border-radius:999px;background:var(--seg)}\n.seg.c5{grid-template-columns:repeat(5,minmax(0,1fr))}.seg.c4{grid-template-columns:repeat(4,minmax(0,1fr))}.seg.c3{grid-template-columns:repeat(3,minmax(0,1fr))}\n.seg .th{position:absolute;top:4px;bottom:4px;border-radius:999px;background:var(--ink);pointer-events:none;transition:left .34s cubic-bezier(.3,.8,.3,1),width .34s cubic-bezier(.3,.8,.3,1)}\n.seg b{position:relative;z-index:1;display:flex;justify-content:center;align-items:center;padding:12px 6px;border-radius:999px;font-size:14px;font-weight:800;text-align:center;transition:color .25s;cursor:pointer}\n.seg b.on{color:var(--lime)}\n.loads{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\n.load{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border:1px solid rgba(6,52,58,.22);border-radius:16px;background:transparent;text-align:left;transition:background-color .25s,color .25s}\n.load .bx{flex:none;width:18px;height:18px;margin-top:2px;border:2px solid rgba(6,52,58,.4);border-radius:6px}\n.load strong{display:block;font-size:14px;font-weight:800}.load span.s{display:block;font-size:12px;opacity:.8;margin-top:2px;line-height:1.35}\n.load.on{background:var(--ink);color:var(--bg)}.load.on .bx{background:var(--mint);border-color:var(--mint)}\n.range{width:100%;accent-color:var(--mid)}\n.bnote{min-height:68px;margin-top:2px;padding:12px 16px;border-radius:14px;background:rgba(0,230,138,.1);font-size:14px;line-height:1.5;transition:opacity .2s}\n.sw{display:flex;width:52px;height:28px;padding:3px;border:2px solid rgba(6,52,58,.35);border-radius:999px;flex:none;transition:border-color .2s}\n.sw i{width:18px;height:18px;border-radius:50%;background:var(--ink);transition:transform .25s}\n.gate{display:grid;grid-template-columns:1fr auto;gap:16px;align-items:center;width:100%;border:0;border-bottom:1px solid var(--line);background:transparent;padding:22px 28px;text-align:left}\n.gate.on .sw{border-color:var(--mid);justify-content:flex-end}.gate.on .sw i{background:var(--mid)}\n.res{display:flex;flex-direction:column;flex:1;gap:22px;padding:36px 36px 32px;background:#e6f6f7;background-image:radial-gradient(60% 45% at 100% 0%,rgba(40,190,200,.28),transparent 70%),radial-gradient(55% 40% at 0% 100%,rgba(234,253,82,.3),transparent 70%)}\n.big{display:flex;align-items:baseline;gap:10px}.big b{font-size:76px;line-height:.95;letter-spacing:-.04em;color:var(--mid);font-weight:800}.big span{font-size:18px;font-weight:800}\n.kv{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-top:1px solid rgba(6,52,58,.35);font-size:14px}.kv span{color:var(--mut)}\n.book{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:56px;margin-top:auto;padding:0 26px;border-radius:999px;background:linear-gradient(90deg,var(--mint),var(--lime));font-size:16px;font-weight:800;color:var(--ink);text-decoration:none}\n.talk{display:flex;align-items:center;justify-content:space-between;min-height:54px;padding:0 18px 0 24px;border:1px solid rgba(6,52,58,.3);border-radius:999px;background:var(--bg);font-size:15px;font-weight:800;text-decoration:none;color:var(--ink)}\n/* forecast */\n.fch{display:flex;flex-direction:column;gap:12px;padding:72px 64px 36px}\n.fch h2{margin:0 0 0 -.05em;font-size:64px;line-height:1;letter-spacing:-.04em;max-width:18ch;font-weight:800}.fch h2 em{font-style:normal;color:var(--mid)}.fch h2{max-width:none;text-wrap:balance}\n.eyebrow{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--teal)}\n.fc{display:grid;grid-template-columns:minmax(0,7.5fr) minmax(0,4.5fr);gap:20px;padding:20px 64px 72px}\n.chart{position:relative;height:280px}.chart svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}\n.axis{display:flex;justify-content:space-between;font-size:12px;color:var(--mut);margin-top:8px}\n.cw{margin-top:68px}.paylab{position:absolute;top:-46px;transform:translateX(-50%);padding:15px 30px;border-radius:999px;background:var(--ink);color:var(--bg);font-size:13px;font-weight:800;white-space:nowrap}\n.leg{display:flex;gap:8px 22px;flex-wrap:wrap;font-size:13px;color:var(--mut);margin-top:14px}.leg i{display:inline-block;width:20px;border-top:3px solid;vertical-align:middle;margin-right:8px}\n.dark{display:flex;flex-direction:column;gap:14px;padding:32px 28px;border-radius:28px;background:var(--ink);color:var(--bg);background-image:radial-gradient(60% 40% at 100% 0%,rgba(40,190,200,.3),transparent 70%)}\n.dark .b{font-size:56px;line-height:.9;letter-spacing:-.04em;color:var(--lime);font-weight:800}\n.dark .kv{border-color:rgba(244,251,251,.25)}.dark .kv span{color:rgba(244,251,251,.75)}\n.small{font-size:12px;line-height:1.5;color:rgba(244,251,251,.6)}\n/* site check */\n.pcw{display:grid;grid-template-columns:minmax(0,7.5fr) minmax(0,4.5fr);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}\n.sat{position:relative;aspect-ratio:16/9;background:#cbd6d8;border-right:1px solid var(--line);overflow:hidden}\n.sat .t{position:absolute;left:0;top:0;padding:8px 14px;background:var(--bg);font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}\n.sat .c{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;padding:14px 20px;background:var(--ink);color:var(--bg);font-size:14px}\n.pcr{display:flex;flex-direction:column;justify-content:center;gap:16px;padding:40px 28px}\n.pcr .hh{font-size:30px;line-height:1.08;letter-spacing:-.02em;font-weight:800}\n.inp{min-height:54px;padding:0 24px;border:1px solid rgba(6,52,58,.3);border-radius:999px;font:inherit;font-size:16px;background:#fff}\n.btn{display:flex;align-items:center;justify-content:space-between;min-height:54px;padding:0 24px;border:0;border-radius:999px;background:var(--ink);color:var(--lime);font-size:15px;font-weight:800}\n/* trust */\n.trust{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;padding:56px 64px 20px}\n.tc{display:flex;flex-direction:column;gap:8px;padding:32px 28px;border:1px solid rgba(6,52,58,.08);border-radius:28px;background:#fff;box-shadow:0 1px 2px rgba(6,52,58,.05),0 20px 44px -22px rgba(6,52,58,.22)}\n.tc .ic{position:relative;overflow:hidden;width:48px;height:48px;border-radius:16px;background:linear-gradient(180deg,#0b4249,#06343a);color:var(--lime);display:grid;place-items:center;box-shadow:0 12px 20px -10px rgba(6,52,58,.55)}.tc .ic::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:5px;background:linear-gradient(90deg,#00e68a,#eafd52)}.tc .ic svg{width:22px;height:22px;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;margin-top:-3px}\n.tc h5{margin:10px 0 0;font-size:20px;letter-spacing:-.01em;font-weight:800}.tc p{margin:0;font-size:14px;line-height:1.45;color:rgba(6,52,58,.78)}\n.pr{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,4fr) auto;gap:48px;align-items:center;padding:40px 64px;border-top:1px solid var(--line);margin-top:36px}\n.pr q{font-size:22px;line-height:1.25;font-weight:800;letter-spacing:-.02em;quotes:none}\n.pl{display:flex;flex-direction:column;gap:8px}.pl div{display:flex;gap:12px;padding:12px 0;border-top:1px solid rgba(6,52,58,.35);font-size:15px}.pl div{align-items:center;gap:16px}.pl div::before{content:\"\";flex:none;width:44px;height:44px;border-radius:14px;box-shadow:0 12px 20px -10px rgba(6,52,58,.55);background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23eafd52' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12.5 4.5 4.5L19 7.5'/%3E%3C/svg%3E\") center 40%/20px no-repeat,linear-gradient(90deg,#00e68a,#eafd52) bottom/100% 5px no-repeat,linear-gradient(180deg,#0b4249,#06343a)}\n.pb{display:flex;align-items:center;justify-content:center;min-height:54px;padding:0 28px;border-radius:999px;background:var(--ink);color:var(--lime);font-size:15px;font-weight:800;white-space:nowrap}\n.foot{margin:0;padding:14px 64px 28px;font-size:12px;line-height:1.5;color:var(--mut)}\n\n.tgl{position:relative;z-index:1;display:flex;justify-content:center;padding:12px 22px;font-size:16px;font-weight:800;border-radius:999px;color:var(--bg);white-space:nowrap;text-decoration:none}\n.tg{grid-template-columns:1fr 1fr}.tg b.on{color:#03565c}\n.pb{text-decoration:none}.btn{text-decoration:none}\n@media(max-width:900px){.head,.main,.fc,.pcw,.pr{grid-template-columns:1fr}.trust{grid-template-columns:1fr 1fr}.head,.fch,.fc,.trust,.pr,.foot{padding-left:20px;padding-right:20px}h1{font-size:36px}.fch h2{font-size:40px}.view{position:static;border-right:0}.stage{height:380px}.modes{grid-template-columns:1fr 1fr}.loads{grid-template-columns:1fr}}\n"+'</style>'+"<section class=\"head\">\n  <div class=\"hl\"><span class=\"pill\">Build your system \u00b7 Business</span><h1>Power your warehouse with solar and storage. Take control.</h1></div>\n  <div class=\"hr\">\n    <div class=\"tg\"><i></i><a class=\"tgl\" href=\"/builder\">For homes</a><b class=\"on\">For business</b></div>\n    <p class=\"lede\">Generate power on your roof by day. Charge the battery overnight on cheap off-peak rates. Store it to cover your peak demand, and keep chillers, lighting and loading bays running when the grid goes down.</p>\n  </div>\n</section>\n\n<section class=\"main\">\n  <div class=\"view\">\n    <div class=\"modes\" id=\"modes\">\n      <button class=\"mode on\" data-m=\"day\"><small>06:00\u201316:00</small><span>Daytime</span></button>\n      <button class=\"mode\" data-m=\"peak\"><small>16:00\u201319:00</small><span>Peak evening</span></button>\n      <button class=\"mode\" data-m=\"off\"><small>00:30\u201305:30</small><span>Off-peak</span></button>\n      <button class=\"mode\" data-m=\"cut\"><small>Any time</small><span>Power cut</span></button>\n    </div>\n    <div class=\"stage\" id=\"stage\">\n      <iframe id=\"fr\" src=\"https://dazgitgatgot.github.io/s2e-new/business/warehouse.v106.html\" title=\"3D model of a warehouse with rooftop solar, battery and backup gateway\" style=\"position:absolute;inset:0;width:100%;height:100%;border:0;display:block\"></iframe>\n      <div class=\"cap\"><div class=\"cl\"><span class=\"ck\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></svg>Time of day</span><b id=\"ct\">06:00\u201316:00</b><div class=\"tl\"><i class=\"tlb\" id=\"tlb\"></i></div><div class=\"tt\"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div></div><div class=\"cm\"><b id=\"cn\"></b><span id=\"cc\"></span></div><div class=\"cs\"><div class=\"chp\" id=\"cs1\"><small>Solar</small><b></b></div><div class=\"chp\" id=\"cs2\"><small>Battery</small><b></b></div><div class=\"chp\" id=\"cs3\"><small>Grid</small><b></b></div></div></div>\n    </div>\n  </div>\n\n  <div class=\"ctrl\">\n    <div class=\"blk\"><span class=\"label\">Your monthly electricity bill</span><div class=\"seg c5\" data-k=\"bill\"><span class=\"th\"></span><b data-v=\"1500\">\u00a31.5k</b><b data-v=\"3000\">\u00a33k</b><b data-v=\"5000\">\u00a35k</b><b data-v=\"8000\">\u00a38k</b><b data-v=\"12000\">\u00a312k</b></div></div>\n    <div class=\"blk\"><div class=\"row\"><span class=\"label\">When is the warehouse busy?</span><span class=\"n\" id=\"hrs\"></span></div><div class=\"seg c3\" data-k=\"hours\"><span class=\"th\"></span><b data-v=\"day\">Weekdays</b><b data-v=\"ext\">Extended shifts</b><b data-v=\"all\">24/7</b></div></div>\n    <div class=\"blk\"><div class=\"row\"><span class=\"label\">Usable roof area</span><span class=\"n\" id=\"roofn\"></span></div><input class=\"range\" id=\"area\" type=\"range\" min=\"500\" max=\"5000\" step=\"100\" value=\"1500\"></div>\n    <div class=\"blk\"><span class=\"label\">Do you run, or plan to add\u2026</span><div class=\"loads\" id=\"loads\">\n      <button class=\"load\" data-v=\"ev\" aria-pressed=\"false\"><span class=\"bx\"></span><span><strong>EV and forklift charging</strong><span class=\"s\">Vans, fleet, trucks</span></span></button>\n      <button class=\"load\" data-v=\"chill\" aria-pressed=\"false\"><span class=\"bx\"></span><span><strong>Chilled storage</strong><span class=\"s\">Always-on cooling</span></span></button>\n      <button class=\"load\" data-v=\"mach\" aria-pressed=\"false\"><span class=\"bx\"></span><span><strong>Heavy machinery</strong><span class=\"s\">Compressors, conveyors</span></span></button></div></div>\n    <div class=\"blk\"><div class=\"row\"><span class=\"h4\"><i></i>Battery storage</span><span class=\"n\">Charges at off-peak rates</span></div><div class=\"seg c4\" data-k=\"batt\"><span class=\"th\"></span><b data-v=\"0\">None</b><b data-v=\"50\">50 kWh</b><b data-v=\"100\">100 kWh</b><b data-v=\"200\">200 kWh</b></div><div class=\"bnote\" id=\"bnote\"></div></div>\n    <button class=\"gate on\" id=\"gate\"><span style=\"display:flex;flex-direction:column;gap:4px\"><span class=\"h4\"><i></i>Backup for critical equipment</span><span class=\"n\" id=\"bk\"></span></span><span class=\"sw\"><i></i></span></button>\n    <div class=\"res\">\n      <span class=\"label\">Estimated saving</span>\n      <div class=\"big\"><b id=\"rs\">\u2014</b><span>a year</span></div>\n      <div><div class=\"kv\"><span>System size</span><strong id=\"r1\"></strong></div><div class=\"kv\"><span>Estimated system cost</span><strong id=\"r2\"></strong></div><div class=\"kv\"><span>Pays for itself in</span><strong id=\"r3\"></strong></div><div class=\"kv\"><span>Power you make a year</span><strong id=\"r4\"></strong></div><div class=\"kv\"><span>Covered by your own solar</span><strong id=\"r5\"></strong></div></div>\n      <a class=\"book\" href=\"/contact?type=business\"><svg class=\"lead\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M8 3v4M16 3v4M3 10h18\"/><path d=\"m9 15 2 2 4-4\"/></svg><span class=\"tx\">Request a site survey</span><span class=\"ar\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/></svg></span></a>\n    </div>\n  </div>\n</section>\n\n<section>\n  <div class=\"fch\"><span class=\"eyebrow\">Your 20-year forecast</span><h2>What could your business do with an extra <em id=\"net20\">\u2014</em>?</h2></div>\n  <div class=\"fc\">\n    <div>\n      <div style=\"font-weight:800;font-size:22px;letter-spacing:-.02em;margin-bottom:26px\">Running total of your electricity bills, with and without solar</div>\n      <div class=\"chart\" id=\"chart\"></div>\n      <div class=\"axis\"><span>Today</span><span>Year 5</span><span>Year 10</span><span>Year 15</span><span>Year 20</span></div>\n      <div class=\"leg\"><span><i style=\"border-color:#06343a\"></i>Without solar</span><span><i style=\"border-color:#03636a;border-top-width:4px\"></i>With Sun2Energy, including system cost</span></div>\n    </div>\n    <div class=\"dark\"><span class=\"label\" style=\"color:rgba(244,251,251,.75)\">Total saved over 20 years</span><span class=\"b\" id=\"t20\">\u2014</span>\n      <div><div class=\"kv\"><span>System cost</span><strong id=\"d1\"></strong></div><div class=\"kv\"><span>Breaks even</span><strong id=\"d2\"></strong></div><div class=\"kv\"><span>20-year net return</span><strong id=\"d3\"></strong></div></div>\n      <span class=\"small\">Placeholder assumptions: prices rise 4% a year, panels lose 0.5% output a year, and a battery replacement is allowed for.</span></div>\n  </div>\n</section>\n\n<section class=\"pcw\">\n  <div class=\"sat\"><span class=\"t\">Your roof, from above</span><div id=\"aerial\" style=\"position:absolute;inset:0\"></div><div id=\"map\"></div><svg id=\"rsvg\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Your roof outline\"></svg><span class=\"stag\">Illustrative image, not your roof</span><div class=\"c\"><b>Flat roof, about <span id=\"satm\"></span> m\u00b2 usable</b><span style=\"opacity:.8\">Panels laid out on the largest roof sections</span></div></div>\n  <div class=\"pcr\"><span class=\"eyebrow\">Step 2</span><span class=\"hh\">Now see it on your site.</span><span style=\"font-size:15px;line-height:1.55;color:rgba(6,52,58,.78)\">Enter the site address. We review the roof from satellite imagery, then confirm usable area, roof condition and grid capacity at a site survey.</span><div class=\"sf\"><input class=\"inp\" id=\"site\" placeholder=\"Site postcode, for example MK40 1AA\" autocomplete=\"off\" aria-label=\"Site postcode\"><button class=\"fb\" id=\"find\" type=\"button\">Find site</button></div><div class=\"pk\" id=\"pick\" hidden><p>Choose the site address</p><div id=\"plist\"></div></div><span class=\"sn\" id=\"snote\" hidden></span><button class=\"upd\" id=\"upd\" type=\"button\" hidden><span>Update my estimate</span><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/></svg></button><a class=\"btn\" href=\"/contact?type=business\"><svg class=\"lead\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M8 3v4M16 3v4M3 10h18\"/><path d=\"m9 15 2 2 4-4\"/></svg><span class=\"tx\">Request a site survey</span><span class=\"ar\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/></svg></span></a></div>\n</section>\n\n<section class=\"trust\">\n  <div class=\"tc\"><span class=\"ic\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"><polygon points=\"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2\"/></svg></span><h5>5-star on Google</h5><p>Rated by homeowners and businesses we've installed for.</p></div>\n  <div class=\"tc\"><span class=\"ic\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/></svg></span><h5>MCS certified</h5><p>So you qualify for Smart Export Guarantee payments.</p></div>\n  <div class=\"tc\"><span class=\"ic\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"8\" r=\"6\"/><path d=\"M15.477 12.89 17 22l-5-3-5 3 1.523-9.11\"/></svg></span><h5>Insurance-backed</h5><p>Your deposit and workmanship warranty are protected.</p></div>\n  <div class=\"tc\"><span class=\"ic\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\"/><path d=\"M2 10h20\"/></svg></span><h5>Spread the cost</h5><p>Finance through our partner, so savings can start before it's paid for.</p></div>\n</section>\n<section class=\"pr\"><div class=\"rv\"><span class=\"eyebrow\">From our business customers</span><q>\u201c[Placeholder: a real review from a business customer goes here, with their permission, before launch.]\u201d</q><span class=\"rvby\">Placeholder, to be replaced with a real Google review</span></div><div class=\"pm\"><h3>Our promise</h3><div class=\"pl\"><div>Fixed quote. No surprise extras on install day.</div><div>Our own named engineers, never subcontracted.</div><div>Panel, battery and workmanship warranties in writing.</div><div>We plan the install around your operating hours.</div></div><a class=\"tk\" href=\"tel:01234237901\"><span>Prefer to talk? 01234 237901</span><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z\"/></svg></a></div></section>\n<p class=\"foot\" id=\"foot\"></p>\n\n";


function aerial(n){
  var cols=Math.max(1,Math.round(n/4)),pw=74,ph=46,cx=92,ry=62,i,j,o='';
  var W=1600,H=900,rx=200,rw=1200,rt=110,rh=480;
  var ax=rx+(rw-(cols-1)*cx-pw)/2,ay=rt+(rh-(3*ry+ph))/2+10;
  o+='<rect width="1600" height="900" fill="#8fa67e"/>';
  o+='<rect x="0" y="640" width="1600" height="260" fill="#5f6b6e"/><rect x="0" y="632" width="1600" height="8" fill="#a9b3b3"/>';
  for(i=0;i<9;i++)o+='<rect x="'+(60+i*180)+'" y="690" width="6" height="150" fill="#d8dfdf" opacity=".85"/>';
  [[130,705,'#c14a3f'],[310,712,'#e6e9ea'],[670,708,'#2f4f6b'],[850,712,'#d9b84a'],[1210,706,'#e6e9ea'],[1390,712,'#4a5a62']].forEach(function(c){o+='<rect x="'+c[0]+'" y="'+c[1]+'" width="96" height="46" rx="10" fill="'+c[2]+'"/><rect x="'+(c[0]+18)+'" y="'+(c[1]+8)+'" width="58" height="30" rx="6" fill="#1a2c33" opacity=".55"/>'});
  [[90,120],[1470,150],[1500,520],[60,480]].forEach(function(t){o+='<circle cx="'+t[0]+'" cy="'+t[1]+'" r="62" fill="#6e8c5e"/><circle cx="'+(t[0]-12)+'" cy="'+(t[1]-12)+'" r="40" fill="#7c9a6c"/>'});
  o+='<rect x="'+(rx+22)+'" y="'+(rt+30)+'" width="'+rw+'" height="'+(rh+40)+'" rx="6" fill="#2c3a2a" opacity=".28"/>';
  o+='<rect x="'+(rx-14)+'" y="'+(rt-14)+'" width="'+(rw+28)+'" height="'+(rh+28)+'" rx="6" fill="#aeb8ba"/>';
  o+='<rect x="'+rx+'" y="'+rt+'" width="'+rw+'" height="'+rh+'" fill="#d5dcde"/>';
  for(i=1;i<8;i++)o+='<rect x="'+(rx+i*rw/8)+'" y="'+rt+'" width="3" height="'+rh+'" fill="#c2cbce"/>';
  o+='<rect x="'+(rx+40)+'" y="'+(rt+34)+'" width="150" height="70" rx="4" fill="#e8eef0" stroke="#aab5b8" stroke-width="3"/>';
  o+='<rect x="'+(rx+rw-210)+'" y="'+(rt+rh-110)+'" width="170" height="76" rx="4" fill="#b7c2c5"/>';
  o+='<circle cx="'+(rx+rw-160)+'" cy="'+(rt+rh-72)+'" r="26" fill="#8c999d"/><circle cx="'+(rx+rw-90)+'" cy="'+(rt+rh-72)+'" r="26" fill="#8c999d"/>';
  for(j=0;j<4;j++)for(i=0;i<cols;i++){var x=ax+i*cx,y=ay+j*ry;o+='<rect x="'+x+'" y="'+y+'" width="'+pw+'" height="'+ph+'" rx="3" fill="#1d3a52" stroke="#9fb2bd" stroke-width="2"/><path d="M'+(x+pw/3)+' '+y+'v'+ph+'M'+(x+2*pw/3)+' '+y+'v'+ph+'M'+x+' '+(y+ph/2)+'h'+pw+'" stroke="#3b5b73" stroke-width="1.5"/>'}
  return '<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true">'+o+'</svg>';
}
var shownT=null;
function softIn(el,fromH){
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(reduce||!el.animate)return;
  if(el.__t)clearTimeout(el.__t);
  el.style.transition='none';el.style.height='';el.style.overflow='';
  var toH=el.offsetHeight;
  if(fromH&&Math.abs(fromH-toH)>2){
    el.style.overflow='hidden';el.style.height=fromH+'px';void el.offsetHeight;
    el.style.transition='height .55s cubic-bezier(.3,.7,.2,1)';el.style.height=toH+'px';
    el.__t=setTimeout(function(){el.style.height='';el.style.overflow='';el.style.transition=''},600);
  }
  var items=el.querySelectorAll('.ms li');
  if(items.length){for(var i=0;i<items.length;i++)items[i].animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:500,delay:80+i*55,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'});}
  else{el.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:450,delay:60,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'});}
}
var st=document.createElement('style');st.textContent=".sat .stag{position:absolute;right:14px;top:14px;padding:6px 12px;border-radius:999px;background:rgba(6,52,58,.82);color:#f4fbfb;font-size:12px;font-weight:700}.pr{grid-template-columns:minmax(0,1.9fr) minmax(0,1fr);gap:20px;align-items:stretch;padding:20px 64px 36px;border-top:0;margin-top:0}.pr .rv,.pr .pm{display:flex;flex-direction:column;border:1px solid rgba(6,52,58,.08);border-radius:36px;background:#fff;box-shadow:0 1px 2px rgba(6,52,58,.05),0 30px 60px -30px rgba(6,52,58,.25)}.pr .rv{justify-content:center;gap:18px;padding:56px 64px}.pr .rv q{font-size:40px;line-height:1.12;letter-spacing:-.03em;font-weight:800;max-width:24ch;quotes:none}.pr .rvby{font-size:14px;color:var(--mut)}.pr .pm{gap:14px;padding:32px 36px}.pr .pm h3{margin:0 0 4px;font-size:28px;letter-spacing:-.02em;font-weight:800}.pr .pl{gap:0}.pr .pl div{gap:14px;padding:13px 0;font-size:15px;line-height:1.3}.pr .pl div::before{width:26px;height:26px;border-radius:50%;box-shadow:none;background:url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2714%27 height=%2714%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%2306343a%27 stroke-width=%273%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27m5 12.5 4.5 4.5L19 7.5%27/%3E%3C/svg%3E') center/14px no-repeat,#66e394}.pr .tk{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:58px;margin-top:10px;padding:0 26px;border:1.5px solid rgba(6,52,58,.25);border-radius:999px;background-color:#f4fbfb;background-image:linear-gradient(90deg,#00e68a,#eafd52);background-size:0% 100%;background-repeat:no-repeat;color:var(--ink);font-size:16px;font-weight:800;text-decoration:none;transition:background-size .6s cubic-bezier(.3,.7,.2,1),border-color .3s}.pr .tk:hover{background-size:100% 100%;border-color:var(--ink)}.pr .tk:focus-visible{outline:3px solid var(--ink);outline-offset:3px}.inp:focus,.inp:focus-visible{outline:none;border-color:var(--ink);box-shadow:0 0 0 4px rgba(234,253,82,.7)}.inp{transition:border-color .25s,box-shadow .25s}.book,.btn,.dbook{gap:12px;justify-content:flex-start}.pbx{min-height:58px;padding:0 20px 0 26px;font-size:16px;white-space:nowrap;width:auto}.pbx .tx{flex:none}.book .tx,.btn .tx,.dbook .tx{flex:1}.book .lead,.btn .lead,.dbook .lead{flex:none}.book .ar,.btn .ar,.dbook .ar{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:rgba(6,52,58,.12);transition:background .3s,color .3s}.btn .ar{background:rgba(234,253,82,.16)}.btn{background-color:var(--ink);background-image:linear-gradient(90deg,#00e68a,#eafd52);background-size:0% 100%;background-repeat:no-repeat;color:var(--lime);transition:background-size .6s cubic-bezier(.3,.7,.2,1),color .3s}.btn:hover{background-size:100% 100%;color:var(--ink)}.btn:hover .ar{background:var(--ink);color:var(--lime)}.book{background-color:var(--ink);background-image:linear-gradient(90deg,#00e68a,#eafd52);background-size:0% 100%;background-repeat:no-repeat;color:var(--lime);border:0;transition:background-size .6s cubic-bezier(.3,.7,.2,1),color .3s}.book .ar{background:rgba(234,253,82,.16)}.book:hover{background-size:100% 100%;color:var(--ink)}.book:hover .ar{background:var(--ink);color:var(--lime)}a.dbook{background-color:#0b4249;background-image:linear-gradient(90deg,#00e68a,#eafd52);background-size:0% 100%;background-repeat:no-repeat;color:var(--lime);box-shadow:inset 0 0 0 1.5px rgba(234,253,82,.4);transition:background-size .6s cubic-bezier(.3,.7,.2,1),color .3s}.dbook .ar{background:rgba(234,253,82,.16)}.dbook:hover{background-size:100% 100%;color:var(--ink)}.dbook:hover .ar{background:var(--ink);color:var(--lime)}.book:focus-visible,.dbook:focus-visible,.btn:focus-visible{outline:3px solid var(--ink);outline-offset:3px}@media (prefers-reduced-motion:reduce){.book,.btn,.dbook,.book .ar,.btn .ar,.dbook .ar{transition:none!important}}";root.appendChild(st);

  var fsec=root.querySelector('.fch').parentNode;
  fsec.innerHTML='<div class="fch"><span class="eyebrow">Your 20-year forecast</span><h2>What could your business do with an extra <em id="net20">&mdash;</em>?</h2></div>'
  +'<div class="fcw"><div class="fcard"><div class="fctop"><h3>Bills with and without solar</h3><div class="seg c3 ftabs" data-k="ftab"><span class="th"></span><b data-v="chart" class="on">Bills vs savings</b><b data-v="year">Year by year</b><b data-v="mile">Milestones</b></div></div>'
  +'<button class="rise" id="rise" aria-pressed="false"><span><strong>What if prices keep rising 7.4% a year?</strong><span class="s">An illustrative faster rise, not a forecast. Tap to recalculate every figure at that rate.</span></span><span class="sw"><i></i></span></button>'
  +'<div id="fv-chart"><div class="cw"><div class="cc" id="chart"></div><div class="el" id="elab"></div></div><div class="axis" style="margin-right:198px"><span>Today</span><span>Year 5</span><span>Year 10</span><span>Year 15</span><span>Year 20</span></div><div class="leg"><span><i style="border-color:#06343a"></i><span id="lg1">Without solar, 4% a year</span></span><span><i style="border-color:#00c97a;border-top-width:4px"></i>With Sun2Energy</span></div><p class="cap2">Running total of your electricity bills, with and without solar and battery. The shaded gap is what you save; the marker shows when those savings have covered your system cost.</p></div>'
  +'<div id="fv-year" style="display:none"><div class="tw"><table class="tb"><thead><tr><th>Year</th><th>Bill without solar</th><th>Bill with Sun2Energy</th><th>Saved</th><th>Running net</th></tr></thead><tbody id="ytb"></tbody></table></div></div>'
  +'<div id="fv-mile" style="display:none"><ul class="ms" id="mlist"></ul></div></div>'
  +'<div class="dark"><span class="pl2">Total saved over 20 years</span><span class="b" id="t20">&mdash;</span><div><div class="kv"><span>System cost</span><strong id="d1"></strong></div><div class="kv"><span>Breaks even</span><strong id="d2"></strong></div><div class="kv"><span>20-year net return</span><strong id="d3"></strong></div></div>'
  +'<div class="stat"><b id="riseb">4%</b><span class="rt"><i id="rt0">A placeholder yearly rise in electricity prices, used for this forecast. Business tariffs differ, so your quote uses your own contract.</i><i id="rt1">The illustrative faster rise you switched on. It is not a forecast, and business tariffs differ.</i></span></div>'
  +'<span class="small">Placeholder assumptions: panels lose 0.5% output a year, and a battery replacement in year 12 is allowed for.</span>'
  +'<a class="dbook" href="/contact?type=business"><svg class="lead" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="m9 15 2 2 4-4"/></svg><span class="tx">Request a site survey</span><span class="ar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span></a></div></div>';
  var fst=document.createElement('style');fst.textContent="\n.fcw{display:grid;grid-template-columns:minmax(0,7.5fr) minmax(0,4.5fr);gap:20px;padding:20px 64px 72px;align-items:stretch}\n.fcard{display:flex;flex-direction:column;gap:20px;padding:36px 40px;border:1px solid rgba(6,52,58,.08);border-radius:36px;background:#fff;box-shadow:0 1px 2px rgba(6,52,58,.05),0 30px 60px -30px rgba(6,52,58,.25)}\n.fctop{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}.fctop h3{margin:0;font-size:28px;letter-spacing:-.02em;font-weight:800}\n.ftabs{display:inline-grid;grid-template-columns:repeat(3,auto)}.ftabs b{padding:12px 20px;white-space:nowrap}\n.rise{display:grid;grid-template-columns:1fr auto;gap:16px;align-items:center;width:100%;padding:18px 24px;border:1px solid rgba(6,52,58,.22);border-radius:24px;background:transparent;text-align:left}\n.rise strong{display:block;font-size:19px;letter-spacing:-.01em}.rise .s{display:block;font-size:14px;margin-top:2px}\n.rise.on .sw{border-color:var(--mid);justify-content:flex-end}.rise.on .sw i{background:var(--mid)}\n.cw{display:grid;grid-template-columns:minmax(0,1fr) 190px;gap:8px}\n.cc{position:relative;height:300px}.cc svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}\n.cc .pt{position:absolute;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:#fff;border:3px solid var(--ink)}.cc .pt.g{border-color:var(--mint);box-shadow:0 0 0 6px rgba(0,230,138,.18)}\n.cc .vl{position:absolute;top:0;bottom:0;width:0;border-left:2px solid rgba(6,52,58,.5);display:none;pointer-events:none}\n.cc .hint{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);padding:9px 20px;border:1px solid var(--line);border-radius:999px;background:#fff;font-size:15px;font-style:italic;white-space:nowrap;pointer-events:none}\n.el{position:relative;height:300px}.el div{position:absolute;left:0;transform:translateY(-50%);display:flex;gap:10px;align-items:center}.el i{display:block;width:16px;border-top:3px solid var(--ink)}.el .g i{border-color:var(--mint)}\n.el span{display:block;font-size:14px;color:var(--mut)}.el b{display:block;font-size:26px;letter-spacing:-.02em;color:var(--ink)}\n.cap2{margin:0;font-size:15px;line-height:1.55;color:var(--mut)}.leg{margin-top:24px}.leg+.cap2{margin-top:22px}.sf{position:relative}.upd{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:54px;padding:0 24px;border:0;border-radius:999px;color:var(--ink);font-size:15px;font-weight:800;background:linear-gradient(90deg,#00e68a,#eafd52,#00e68a);background-size:200% 100%;background-position:0 0;transition:background-position .6s cubic-bezier(.3,.7,.2,1)}.upd[hidden]{display:none}.upd:hover,.upd:focus-visible{background-position:100% 0;outline:none}.upd:focus-visible{box-shadow:0 0 0 4px rgba(234,253,82,.7)}.sf .inp:-webkit-autofill,.sf .inp:-webkit-autofill:focus{-webkit-box-shadow:0 0 0 60px #fff inset;-webkit-text-fill-color:var(--ink)}.sf .inp{width:100%;box-sizing:border-box;padding-right:136px}.fb{position:absolute;right:7px;top:7px;bottom:7px;padding:0 20px;border:0;border-radius:999px;background:var(--lime);color:var(--ink);font-weight:800;font-size:14px;transition:background-color .2s}.fb:hover,.fb:focus-visible{background:var(--mint);outline:none}.pk{border:1px solid rgba(6,52,58,.2);border-radius:22px;background:#fff;overflow:hidden}.pk[hidden]{display:none}.pk p{margin:0;padding:12px 20px 8px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--mut)}.pk div{max-height:230px;overflow:auto}.pk button{display:block;width:100%;text-align:left;padding:12px 20px;border:0;border-top:1px solid rgba(6,52,58,.1);background:none;font-size:15px;line-height:1.35}.pk button:hover,.pk button:focus-visible{background:var(--seg);outline:none}.sn{font-size:14px;line-height:1.5;color:var(--teal)}.sn[hidden]{display:none}.sn.bad{color:#b3261e}#map{position:absolute;inset:0;display:none;background:#cbd6d8}#rsvg{position:absolute;inset:0;width:100%;height:100%;display:none;pointer-events:none}#rsvg .hd{pointer-events:all;cursor:grab;touch-action:none}#rsvg .hd:active{cursor:grabbing}#rsvg .hd:focus-visible{outline:none;stroke:#fff;stroke-width:3}.sat .t,.sat .stag,.sat .c{z-index:3}@media(max-width:900px){.sat{aspect-ratio:4/3}}\n.tw{max-height:420px;overflow:auto;border-radius:20px;border:1px solid rgba(6,52,58,.1)}.tb{width:100%;border-collapse:collapse;font-size:14px}.tb th,.tb td{padding:12px 16px;text-align:right;white-space:nowrap}.tb th:first-child{text-align:left}.tb thead th{position:sticky;top:0;background:#f4fbfb;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--teal)}.tb tbody tr{border-top:1px solid rgba(6,52,58,.08)}.tb tr.hit td,.tb tr.hit th{background:rgba(234,253,82,.35)}\n.ms{list-style:none;margin:0;padding:0;display:grid;gap:12px}.ms li{display:flex;gap:16px;align-items:center;padding:16px 20px;border-radius:22px;background:#f4fbfb;border:1px solid rgba(6,52,58,.1)}.ms .y{flex:none;min-width:88px;text-align:center;padding:8px 14px;border-radius:999px;background:var(--ink);color:var(--lime);font-weight:800;font-size:13px}.ms b{display:block;font-size:17px}.ms .t{display:block;font-size:13.5px;color:var(--mut);margin-top:2px}\n.dark .pl2{align-self:flex-start;padding:8px 16px;border:1px solid rgba(244,251,251,.25);border-radius:999px;background:rgba(244,251,251,.08);font-size:12px;letter-spacing:.08em;text-transform:uppercase}\n.stat{display:flex;gap:18px;align-items:center;padding:18px 20px;border:1px solid rgba(244,251,251,.2);border-radius:22px;background:rgba(244,251,251,.06);font-size:15px;line-height:1.4}.stat b{font-size:44px;line-height:1;letter-spacing:-.03em;color:var(--lime)}.stat b{flex:none;min-width:2.5em;font-variant-numeric:tabular-nums}.stat>span{flex:1;min-width:0;display:grid;align-items:center}.rt i{grid-area:1/1;font-style:normal;transition:opacity .3s ease;opacity:0;visibility:hidden}.rt i.on{opacity:1;visibility:visible}\n.dbook{display:flex;align-items:center;justify-content:space-between;min-height:58px;margin-top:auto;padding:0 28px;border-radius:999px;background:var(--lime);color:var(--ink);font-size:17px;font-weight:800;text-decoration:none}\n@media(max-width:900px){.fcw{grid-template-columns:1fr;padding:16px 20px 48px}.fcard{padding:24px 20px}.cw{grid-template-columns:1fr}.el{display:none}}\n";root.appendChild(fst);

(function(){

var sysUpd=function(){},sysMonth=function(){},sysRef=function(){};
var REF='EST-'+Math.random().toString(36).slice(2,6).toUpperCase(),sitePlace='';
var MSHAPE=[2.3,4.1,7.9,11.4,13.6,14.2,14,12.2,9.4,5.9,3.1,1.9],MNAME=['January','February','March','April','May','June','July','August','September','October','November','December'],MLET='JFMAMJJASOND';
(function(){
  var pcw=root.querySelector('.pcw');if(!pcw)return;
  var sy=document.createElement('section');sy.className='sys';sy.id='sys';
  var tot=MSHAPE.reduce(function(a,b){return a+b},0),mx=Math.max.apply(null,MSHAPE),bars='',lets='';
  MSHAPE.forEach(function(v,i){bars+='<button type="button" data-m="'+i+'" aria-label="'+MNAME[i]+'"><i data-h="'+(v/mx*100).toFixed(1)+'"></i></button>';lets+='<span>'+MLET.charAt(i)+'</span>'});
  sy.innerHTML='<div class="sysg"><div class="syc"><span class="syref" id="syref"></span><h2>What your system could produce.</h2><p class="sysl">Sized from your electricity bill and the roof you have outlined. Change either and these figures follow.</p>'
   +'<div class="sys3"><div><b><span id="sy1">&mdash;</span><small>kWp</small></b><span>System size</span></div><div><b><span id="sy2">&mdash;</span><small>kWh</small></b><span>Yearly production</span></div><div><b><span id="sy3">&mdash;</span><small>%</small></b><span>Of your use covered by your own solar</span></div></div>'
   +'<p class="sysn">Placeholder estimate, not a quote. Your site survey confirms the layout and the yearly output for your roof.</p></div>'
   +'<div class="syc"><div class="symh"><h3>Monthly energy production</h3><span id="sytot"></span></div><div class="symb" id="symb">'+bars+'</div><div class="symm">'+lets+'</div><div class="symr" id="symr" aria-live="polite"></div><p class="sysn">A typical UK year, shown for illustration. Real months vary with the weather.</p></div></div>';
  var fh=root.querySelector('.fch'),fs=fh&&fh.parentNode;if(fs&&fs.parentNode)fs.parentNode.insertBefore(sy,fs);else pcw.parentNode.insertBefore(sy,pcw.nextSibling);

  var satEl=root.querySelector('.sat');
  if(satEl){var rd=document.createElement('div');rd.className='rd';rd.id='rd';rd.hidden=true;rd.innerHTML='<b id="rd1"></b><span id="rd2"></span><em id="rd3"></em>';satEl.appendChild(rd)}
  var updB=root.getElementById('upd');
  if(updB){var mkb=document.createElement('button');mkb.className='mk';mkb.id='mk';mkb.type='button';mkb.hidden=true;mkb.setAttribute('aria-pressed','false');mkb.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="m9 9 6 6M15 9l-6 6"/></svg><span>Mark skylights and obstructions</span>';updB.parentNode.insertBefore(mkb,updB)}
  var sst2=document.createElement('style');sst2.textContent="\n.rd{position:absolute;left:14px;top:50px;z-index:3;display:flex;flex-direction:column;gap:3px;padding:12px 16px;border-radius:18px;background:rgba(255,255,255,.88);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:0 8px 30px -10px rgba(6,52,58,.5);max-width:min(310px,calc(100% - 28px));color:var(--ink);pointer-events:none}\n.rd[hidden]{display:none}.rd b{font-size:17px;letter-spacing:-.01em;font-weight:800;font-variant-numeric:tabular-nums}.rd span{font-size:14px;color:var(--mut)}.rd em{font-style:normal;font-size:12px;line-height:1.4;color:var(--mut)}\n.mk{display:flex;align-items:center;gap:10px;align-self:flex-start;padding:10px 16px;border:1.5px solid rgba(6,52,58,.35);border-radius:999px;background:transparent;color:var(--ink);font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;transition:background-color .25s,border-color .25s,color .25s}\n.mk:hover{background:var(--seg)}.mk.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}.mk[hidden]{display:none}.mk:focus-visible{outline:2px solid var(--mint);outline-offset:3px}\n#rsvg.mkon{pointer-events:all;cursor:crosshair;touch-action:none}#rsvg.mkon .hd{pointer-events:none}\n.sat .c{gap:16px}@media(max-width:900px){.sat{aspect-ratio:1/1}.sat .c{flex-direction:column;gap:2px;padding:10px 16px}.rd{top:44px;left:10px;padding:9px 12px;border-radius:14px}.rd b{font-size:15px}.rd span{font-size:13px}}\n";root.appendChild(sst2);
  var sst=document.createElement('style');sst.textContent="\n.sys{padding:72px 64px 0}\n.sysg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;align-items:stretch}\n.syc{display:flex;flex-direction:column;gap:22px;padding:36px 40px;border:1px solid rgba(6,52,58,.08);border-radius:36px;background:#fff;box-shadow:0 1px 2px rgba(6,52,58,.05),0 30px 60px -30px rgba(6,52,58,.25)}\n.syref{align-self:flex-start;padding:7px 14px;border-radius:999px;background:var(--seg);font-size:12px;font-weight:700;letter-spacing:.04em;color:var(--teal)}\n.syc h2{margin:0;font-size:34px;line-height:1.1;letter-spacing:-.03em;font-weight:800;max-width:16ch;text-wrap:balance}\n.sys3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:auto}\n.sys3 div{display:flex;flex-direction:column;gap:6px;padding-top:16px;border-top:2px solid var(--ink)}\n.sys3 b{font-size:38px;line-height:1;letter-spacing:-.03em;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}\n.sys3 b small{font-size:16px;font-weight:700;letter-spacing:0;margin-left:3px;color:var(--mut)}\n.sys3 div>span{font-size:14px;line-height:1.35;color:var(--mut)}.sysl{margin:0;font-size:16px;line-height:1.55;color:rgba(6,52,58,.78);max-width:34ch}\n.sysn{margin:0;font-size:13px;line-height:1.5;color:var(--mut)}\n.symh{display:flex;justify-content:space-between;align-items:baseline;gap:16px;flex-wrap:wrap}.symh h3{margin:0;font-size:24px;letter-spacing:-.02em;font-weight:800}.symh span{font-size:15px;color:var(--mut);font-variant-numeric:tabular-nums}\n.symb{position:relative;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:8px;align-items:end;height:230px}\n.symb button{appearance:none;border:0;padding:0;margin:0;height:100%;display:flex;align-items:flex-end;background:transparent;cursor:pointer;border-radius:10px}\n.symb button i{display:block;width:100%;height:0;border-radius:10px 10px 6px 6px;background:rgba(3,99,106,.2);transition:height .7s cubic-bezier(.3,.7,.2,1),background-color .25s ease}\n.symb button:hover i,.symb button:focus-visible i{background:rgba(3,99,106,.45)}\n.symb button.on i{background:var(--mid)}\n.symb button:focus-visible{outline:2px solid var(--mint);outline-offset:3px}\n.symm{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:8px;font-size:12px;text-align:center;color:var(--mut)}\n.symr{font-size:17px;font-weight:700;letter-spacing:-.01em;min-height:1.5em;font-variant-numeric:tabular-nums}\n@media(max-width:900px){.sys{padding:48px 20px 0}.fch{padding-top:48px}.sysg{grid-template-columns:1fr}.syc{padding:24px 20px;border-radius:28px}.syc h2{font-size:28px}.sys3{gap:10px}.sys3 b{font-size:26px}.sys3 b small{display:block;margin:4px 0 0;font-size:13px}.symb{height:180px;gap:5px}.symm{gap:5px}}\n";root.appendChild(sst);
  root.querySelectorAll('a[href^="/contact?type=business"]').forEach(function(a){a.setAttribute('href',a.getAttribute('href')+'&ref='+REF)});
  var bs=sy.querySelectorAll('.symb button'),active=MSHAPE.indexOf(mx);
  function pickM(i){active=i;[].forEach.call(bs,function(b,j){b.classList.toggle('on',j==i)});sysMonth()}
  [].forEach.call(bs,function(b,i){b.addEventListener('pointerenter',function(){pickM(i)});b.addEventListener('focus',function(){pickM(i)});b.addEventListener('click',function(){pickM(i)})});
  var gen=0;
  window.__s2eSys=null;
  sysMonth=function(){var n=Math.round(gen*MSHAPE[active]/tot/10)*10;txt('symr',MNAME[active]+' \u00b7 about '+n.toLocaleString('en-GB')+' kWh')};
  sysUpd=function(c){
    gen=c.gen;
    num('sy1',Math.round(c.kwp),f0);num('sy2',Math.round(c.gen/100)*100,function(v){return Math.round(v).toLocaleString('en-GB')});num('sy3',Math.round(c.self*100),f0);
    $('sytot').textContent=(Math.round(c.gen/100)*100).toLocaleString('en-GB')+' kWh a year';
    sysRef();sysMonth();
    var first=!sy._ok;sy._ok=1;
    [].forEach.call(sy.querySelectorAll('.symb i'),function(i){var h=i.getAttribute('data-h')+'%';if(first&&!reduceM){requestAnimationFrame(function(){requestAnimationFrame(function(){i.style.height=h})})}else i.style.height=h});
    if(first)pickM(active);
  };
  sysRef=function(){$('syref').textContent='Estimate '+REF+' \u00b7 '+(sitePlace||'placeholder numbers')};
})();
var S={bill:3000,hours:'day',area:1500,loads:{},batt:100,backup:1};
var HRS={day:[7,18,.62],ext:[6,22,.82],all:[0,24,1]};
var P=.24,OFF=.12,EXP=.08,RISE=.04,DEG=.005,YPK=900,COSTKWP=850,COSTKWH=420;
var gbp=function(n){return '\u00a3'+Math.round(n).toLocaleString('en-GB')};
var r1=function(n){return Math.round(n/100)*100};
var $=function(i){return root.getElementById(i)};
function calc(st){
  var usage=st.bill*12/P*.9, hp=HRS[st.hours];
  var kwpRoof=st.area/6, kwpNeed=usage*.7/YPK, kwp=Math.min(kwpRoof,kwpNeed);
  var gen=kwp*YPK;
  var dayShare=Math.min(.95,.55*hp[2]/.62+(st.loads.chill?.08:0));
  var direct=Math.min(gen*.85,usage*dayShare), surplus=gen-direct;
  var bk=st.batt, bSolar=Math.min(surplus*.7,bk*.9*260), exp=surplus-bSolar;
  var bOff=bk>0?Math.min((usage-direct-bSolar)*.5,Math.max(0,bk*.9*300-bSolar)):0;
  var saving=direct*P+bSolar*P+exp*EXP+bOff*(P-OFF);saving=Math.min(saving,st.bill*12*.85);
  var cost=kwp*COSTKWP+bk*COSTKWH+(st.backup?(st.loads.chill?14000:9000):0)+(st.loads.ev?6000:0);
  var cum=0,pay=null;for(var y=1;y<=20;y++){var s=saving*Math.pow(1+RISE,y-1)*Math.pow(1-DEG,y-1);var pv=cum;cum+=s;if(pay===null&&cum>=cost)pay=y-1+(cost-pv)/s}
  var rep=bk?bk*COSTKWH*.7:0;
  return {kwp:kwp,gen:gen,saving:saving,cost:cost,pay:pay,net:cum-cost-rep,total:cum,usage:usage,direct:direct,self:(direct+bSolar)/usage,roofUsed:kwp*6};
}
var lastIx=new Map(),swInit=false;
function thumbs(){
  root.querySelectorAll('.seg').forEach(function(g){
    var bs=[].slice.call(g.querySelectorAll('b')),t=g.querySelector('.th');if(!t)return;
    var idx=-1;bs.forEach(function(b,i){if(b.classList.contains('on'))idx=i});if(idx<0)return;
    var n=bs.length,prev=lastIx.get(g),E='cubic-bezier(.3,.8,.3,1)',fwd=prev==null||idx>=prev,lead='.34s '+E,lag='.5s '+E+' .06s';
    t.style.width='auto';
    t.style.transition=prev==null?'none':'left '+(fwd?lag:lead)+', right '+(fwd?lead:lag);
    var u='((100% - 8px - '+(n-1)*2+'px) / '+n+' + 2px)';
    t.style.left='calc(4px + '+idx+' * '+u+')';t.style.right='calc(4px + '+(n-1-idx)+' * '+u+')';
    lastIx.set(g,idx);
  });
  root.querySelectorAll('.gate .sw,.rise .sw').forEach(function(sw){
    var k=sw.firstElementChild,on=sw.parentNode.classList.contains('on'),cs=getComputedStyle(sw),pad=(parseFloat(cs.paddingLeft)||0)*2;
    var travel=Math.max(0,sw.clientWidth-pad-k.offsetWidth);
    sw.style.justifyContent='flex-start';
    sw.style.transition=swInit?'background-color .45s cubic-bezier(.3,.7,.2,1), border-color .45s ease':'none';
    k.style.transition=swInit?'transform .5s cubic-bezier(.3,.8,.3,1), background-color .45s ease':'none';
    k.style.transform='translateX('+(on?travel:0)+'px)';
    sw.style.background=on?'#03636a':'transparent';sw.style.borderColor=on?'#03636a':'rgba(6,52,58,.35)';k.style.background=on?'#f4fbfb':'#06343a';
  });
  swInit=true;
}
function mark(g,v){[].forEach.call(g.querySelectorAll('b'),function(b){b.classList.toggle('on',b.getAttribute('data-v')==String(v))})}
var reduceM=false;try{reduceM=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
function num(id,val,fmt){var el=$(id);if(!el)return;
  if(el._raf){cancelAnimationFrame(el._raf);el._raf=0}
  var from=el._cur!=null?el._cur:null;
  el._tgt=val;
  if(from==null||reduceM||Math.abs(from-val)<1e-9){el._cur=val;el.textContent=fmt(val);el._txt=0;return}
  var t0=0,dur=700,span=val-from;
  function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3),v=p>=1?val:from+span*e;el._cur=v;el.textContent=fmt(v);if(p<1)el._raf=requestAnimationFrame(step);else el._raf=0}
  el._raf=requestAnimationFrame(step)}
function txt(id,t){var el=$(id);if(!el)return;
  if(el._raf){cancelAnimationFrame(el._raf);el._raf=0}
  el._cur=null;
  if(el.textContent===t)return;
  if(reduceM||!el.textContent||el.textContent==='\u2014'){el.textContent=t;return}
  clearTimeout(el._to);el.style.transition='opacity .16s ease';el.style.opacity='0';
  el._to=setTimeout(function(){el.textContent=t;el.style.opacity='1'},170)}
var f0=function(v){return Math.round(v)};
var prev={};
function render(){
  var c=calc(S),hp=HRS[S.hours];
  ['bill','hours','batt'].forEach(function(k){mark(root.querySelector('[data-k='+k+']'),S[k])});
  [].forEach.call(root.querySelectorAll('.load'),function(e){var on=!!S.loads[e.getAttribute('data-v')];e.classList.toggle('on',on);e.setAttribute('aria-pressed',on)});
  $('gate').classList.toggle('on',!!S.backup);
  $('hrs').textContent=hp[0]===0&&hp[1]===24?'Around the clock':hp[0]+':00 to '+hp[1]+':00';
  $('roofn').textContent=S.area.toLocaleString('en-GB')+' m\u00b2 \u00b7 fits about '+(Math.round(S.area/6/.43/10)*10).toLocaleString('en-GB')+' panels';
  $('bk').textContent=S.backup?(S.loads.chill?'Chillers, lighting, servers and loading doors keep running':'Lights, doors, servers and tills keep running'):'The warehouse goes dark in a power cut';
  num('rs',r1(c.saving),gbp);
  num('r1',Math.round(c.kwp),function(v){return f0(v)+' kWp'});num('r2',r1(c.cost),gbp);
  if(c.pay)num('r3',c.pay,function(v){return v.toFixed(1)+' years'});else txt('r3','20+ years');
  num('r4',Math.round(c.gen/1000),function(v){return f0(v)+' MWh'});num('r5',Math.round(c.self*100),function(v){return f0(v)+'% of your use'});sysUpd(c);
  $('satm').textContent=S.area.toLocaleString('en-GB');
  num('net20',r1(c.net),gbp);num('t20',r1(c.total),gbp);
  num('d1',r1(c.cost),gbp);txt('d2',c.pay?'Year '+Math.ceil(c.pay):'After year 20');num('d3',r1(c.net),gbp);
  // battery note
  var noB=calc(Object.assign({},S,{batt:0})).saving,add=c.saving-noB,t;
  if(!S.batt){var one=calc(Object.assign({},S,{batt:50})).saving-c.saving;t='A battery stores cheap overnight power and spare solar, then covers your expensive peak hours.'+(one>=200?' A 50 kWh battery would add about '+gbp(r1(one))+' a year to your savings.':'')}
  else{var nx=S.batt==50?100:200,up=S.batt<200?calc(Object.assign({},S,{batt:nx})).saving-c.saving:0;
    t='Your '+S.batt+' kWh battery adds about '+gbp(r1(add))+' a year to your savings, by using cheap power and spare solar instead of buying at the peak rate.'+(S.batt<200?(up>=200?' Stepping up to '+nx+' kWh would add about '+gbp(r1(up))+' more.':' This size already covers most of your evening use.'):' That is the largest size shown.')}
  var nb=$('bnote');if(nb.textContent!==t){nb.style.opacity=0;setTimeout(function(){nb.textContent=t;nb.style.opacity=1},160)}
  roofPanels(c);chart(c);scene();
  requestAnimationFrame(thumbs);
}
var frReady=false,lastCfg=null;
function postCfg(){var c=lastCfg;if(!c)return;var f=$('fr');if(f&&f.contentWindow)f.contentWindow.postMessage({type:'s2e-config',config:c},'*')}
var siteDraw=function(){},lastC=null;
function roofPanels(c){
  lastC=c;
  var mode={day:'day',peak:'peak',off:'offpeak',cut:'outage'}[M];
  lastCfg={panels:4*Math.max(1,Math.min(12,Math.round(12*S.area/5000))),batteries:S.batt/50>2?3:S.batt/50,offgrid:!!S.backup,mode:mode,ev:!!S.loads.ev,chill:!!S.loads.chill};
  var ae=$('aerial');if(ae)ae.innerHTML=aerial(lastCfg.panels);
  postCfg();siteDraw();
}
window.addEventListener('message',function(e){if(e.data&&e.data.type==='s2e-ready'){frReady=true;postCfg()}});
function chartOld(c){
  var W=1000,H=280,wo=[],wi=[],a=0,b=c.cost,mx=0,i;
  var bill=S.bill*12;wo.push(0);wi.push(c.cost);
  for(i=1;i<=20;i++){var g=Math.pow(1+RISE,i-1);a+=bill*g;b+=Math.max(0,bill*g-c.saving*g*Math.pow(1-DEG,i-1));wo.push(a);wi.push(b)}
  mx=Math.max(a,b)*1.04;
  function pts(arr){return arr.map(function(v,j){return (j/20*W)+','+(H-v/mx*H)}).join(' ')}
  var px=c.pay?(c.pay/20*W):null,svg='<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none">'
   +'<polygon points="'+pts(wo)+' '+W+','+H+' 0,'+H+'" fill="rgba(3,99,106,.10)"/>'
   +'<polyline points="'+pts(wo)+'" fill="none" stroke="#06343a" stroke-width="3" vector-effect="non-scaling-stroke"/>'
   +'<polyline points="'+pts(wi)+'" fill="none" stroke="#03636a" stroke-width="4" vector-effect="non-scaling-stroke"/>'
   +(px?'<line x1="'+px+'" x2="'+px+'" y1="0" y2="'+H+'" stroke="#06343a" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>':'')
   +'<line x1="0" x2="'+W+'" y1="'+H+'" y2="'+H+'" stroke="#06343a" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>';
  $('chart').innerHTML=svg+(px?'<div class="paylab" style="left:'+(px/W*100)+'%">Savings cover system cost \u00b7 year '+Math.ceil(c.pay)+'</div>':'');
}

function chart(c){
  var W=1000,H=300,i,bill=S.bill*12,wo=[0],wi=[c.cost],a=0,b=c.cost,rep=S.batt?S.batt*COSTKWH*.7:0;
  var rows=[],net=-c.cost;
  for(i=1;i<=20;i++){var g=Math.pow(1+RISE,i-1),bl=bill*g,sv=Math.min(bl,c.saving*g*Math.pow(1-DEG,i-1));a+=bl;b+=bl-sv;wo.push(a);wi.push(b);net+=sv-(i==12?rep:0);rows.push([i,bl,bl-sv,sv,net])}
  var mx=Math.max(a,b)*1.04,X=function(j){return j/20*W},Y=function(v){return H-v/mx*H};
  var P1=wo.map(function(v,j){return X(j)+','+Y(v)}).join(' '),P2=wi.map(function(v,j){return X(j)+','+Y(v)}).join(' ');
  var px=c.pay?X(c.pay):null;
  var svg='<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none">'
   +[.25,.5,.75].map(function(f){return '<line x1="0" x2="'+W+'" y1="'+H*f+'" y2="'+H*f+'" stroke="rgba(6,52,58,.08)" vector-effect="non-scaling-stroke"/>'}).join('')
   +'<polygon points="'+P1+' '+P2.split(' ').reverse().join(' ')+'" fill="rgba(0,230,138,.2)"/>'
   +'<polyline points="'+P1+'" fill="none" stroke="#06343a" stroke-width="3" vector-effect="non-scaling-stroke"/>'
   +'<polyline points="'+P2+'" fill="none" stroke="#00c97a" stroke-width="4" vector-effect="non-scaling-stroke"/>'
   +(px?'<line x1="'+px+'" x2="'+px+'" y1="0" y2="'+H+'" stroke="#06343a" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>':'')
   +'<line x1="0" x2="'+W+'" y1="'+H+'" y2="'+H+'" stroke="#06343a" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>';
  var ya=Y(a)/H*100,yb=Y(b)/H*100,pc=RISE==.04?'4':(RISE*100).toFixed(1);
  $('chart').innerHTML=svg+(px?'<div class="paylab" style="left:'+(px/W*100)+'%">Savings cover system cost &middot; year '+Math.ceil(c.pay)+'</div>':'')
   +'<span class="pt" style="left:100%;top:'+ya+'%"></span><span class="pt g" style="left:100%;top:'+yb+'%"></span><div class="vl" id="vl"></div><div class="hint" id="hint">Move over the chart to see any year</div>';
  $('elab').innerHTML='<div style="top:'+ya+'%"><i></i><span>Without solar<b>'+gbp(r1(a))+'</b></span></div><div class="g" style="top:'+Math.max(yb,ya+14)+'%"><i></i><span>With Sun2Energy<b>'+gbp(r1(b))+'</b></span></div>';
  $('lg1').textContent='Without solar, '+pc+'% a year';
  var cc=$('chart');cc.onmousemove=function(e){var r=cc.getBoundingClientRect(),k=Math.max(0,Math.min(20,Math.round((e.clientX-r.left)/r.width*20)));var vl=$('vl');vl.style.display='block';vl.style.left=(k/20*100)+'%';$('hint').textContent=k?('Year '+k+': without '+gbp(r1(wo[k]))+', with '+gbp(r1(wi[k]))):('Today: system cost '+gbp(r1(c.cost)))};
  cc.onmouseleave=function(){$('vl').style.display='none';$('hint').textContent='Move over the chart to see any year'};
  $('ytb').innerHTML=rows.map(function(r){return '<tr'+(c.pay&&r[0]==Math.ceil(c.pay)?' class="hit"':'')+'><th>Year '+r[0]+'</th><td>'+gbp(r1(r[1]))+'</td><td>'+gbp(r1(r[2]))+'</td><td>'+gbp(r1(r[3]))+'</td><td'+(r[4]<0?' style="color:#9a2b1f"':'')+'>'+gbp(r1(r[4]))+'</td></tr>'}).join('');
  var ml=[];if(c.pay)ml.push(['Year '+Math.ceil(c.pay),'Savings have covered the system cost','Staying as you are would now cost more than your bills with solar plus the system cost.']);
  [5,10,15].forEach(function(y){ml.push(['Year '+y,'Running net '+gbp(r1(rows[y-1][4])),'Total saved so far, minus the system cost.'])});
  if(rep)ml.push(['Year 12','Battery replacement allowance '+gbp(r1(rep)),'A placeholder allowance, included in every figure here.']);
  ml.push(['Year 20','20-year net return '+gbp(r1(c.net)),'After the system cost and any battery replacement.']);
  $('mlist').innerHTML=ml.map(function(m){return '<li><span class="y">'+m[0]+'</span><span><b>'+m[1]+'</b><span class="t">'+m[2]+'</span></span></li>'}).join('');
  var ft=S.ftab||'chart';
  var prevEl=shownT?$('fv-'+shownT):null,fromH=prevEl&&prevEl.style.display!=='none'?prevEl.offsetHeight:0,tabChanged=shownT!==null&&shownT!==ft;
  ['chart','year','mile'].forEach(function(k){$('fv-'+k).style.display=ft==k?'':'none'});
  if(tabChanged)softIn($('fv-'+ft),fromH);
  shownT=ft;
  [].forEach.call(root.querySelectorAll('[data-k=ftab] b'),function(x){x.classList.toggle('on',x.getAttribute('data-v')==ft)});
  $('rise').classList.toggle('on',RISE>.05);$('rise').setAttribute('aria-pressed',RISE>.05);
  num('riseb',parseFloat(pc),function(v){return v.toFixed(1)+'%'});
  $('rt0').classList.toggle('on',!(RISE>.05));$('rt1').classList.toggle('on',RISE>.05);
}
/* scene modes */
var M='day',CAP={day:['06:00\u201316:00','Solar runs the site directly. Spare power charges the battery, and the rest is exported for payment.'],peak:['16:00\u201319:00','Solar fades and the grid is at its most expensive. The battery covers the site instead of buying at the peak rate.'],off:['00:30\u201305:30','Cheap overnight power charges the battery, ready for tomorrow. The site draws only what it needs.'],cut:['Any time','The grid drops out. Your backup gateway keeps chosen equipment running from solar and battery.']};
var CAPN={day:'Solar runs the site',peak:'The battery covers the peak',off:'Charging on cheap power',cut:'Backup keeps you running'};
var CAPT={day:[25,41.7],peak:[66.7,12.5],off:[2.1,20.8],cut:[0,100]};
var CAPS={day:[['on','Powering the site'],['on','Charging'],['on','Exporting spare']],peak:[['','Fading'],['on','Covering the site'],['','Not buying']],off:[['','Idle'],['on','Charging, cheap rate'],['on','Cheap rate']],cut:[['on','Running'],['on','Backup supply'],['bad','Down']]};
(function(){
  var cc=root.getElementById('cc');if(!cc||!cc.parentNode)return;
  var w=document.createElement('div');w.className='cmd';cc.parentNode.insertBefore(w,cc);w.appendChild(cc);
  var all=Object.keys(CAP).map(function(k){return CAP[k][1]});all.push('The grid drops out and the site goes dark. Add backup to keep chosen equipment running.');
  all.forEach(function(t){var z=document.createElement('span');z.className='z';z.setAttribute('aria-hidden','true');z.textContent=t;w.appendChild(z)});
  var st=document.createElement('style');st.textContent='.cmd{display:grid}.cmd>span{grid-area:1/1}.cmd>span.z{visibility:hidden;pointer-events:none}.cm b{min-height:1.2em}';root.appendChild(st);
})();
function scene(){
  root.querySelectorAll('.mode').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-m')==M)});
  var ct=CAP[M][1];if(M=='cut'&&!S.backup)ct='The grid drops out and the site goes dark. Add backup to keep chosen equipment running.';
  $('ct').textContent=CAP[M][0];$('cc').textContent=ct;$('cn').textContent=(M=='cut'&&!S.backup)?'The site goes dark':CAPN[M];
  var tw=CAPT[M],tb=$('tlb');tb.style.left=tw[0]+'%';tb.style.width=tw[1]+'%';
  var cs=CAPS[M].map(function(a){return a.slice()});
  if(!S.batt){cs[1]=['','No battery'];if(M=='peak')cs[2]=['on','Buying at peak'];if(M=='off')cs[2]=['on','Cheap rate']}
  if(M=='cut'&&!S.backup){cs[0]=['','Shut down'];cs[1]=['','Offline']}
  cs.forEach(function(a,i){var e=$('cs'+(i+1));e.className='chp'+(a[0]?' '+a[0]:'');e.querySelector('b').textContent=a[1]});
  if(lastCfg){lastCfg.mode={day:'day',peak:'peak',off:'offpeak',cut:'outage'}[M];postCfg()}
}
var timer;function auto(){clearTimeout(timer);timer=setTimeout(function(){var k=['day','peak','off','cut'];M=k[(k.indexOf(M)+1)%4];scene();auto()},4500)}
$('modes').addEventListener('click',function(e){var b=e.target.closest('.mode');if(!b)return;M=b.getAttribute('data-m');scene();auto()});
root.querySelectorAll('.seg').forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('b');if(!b)return;var k=g.getAttribute('data-k'),v=b.getAttribute('data-v');S[k]=isNaN(+v)?v:+v;render()})});
root.querySelectorAll('.load').forEach(function(e){e.addEventListener('click',function(){var v=e.getAttribute('data-v');S.loads[v]=!S.loads[v];render()})});
$('gate').addEventListener('click',function(){S.backup=S.backup?0:1;render()});
$('area').addEventListener('input',function(e){S.area=+e.target.value;render()});
/* ---- real site: postcode -> addresses -> satellite map with a draggable roof outline.
   Falls back to the illustration whenever the lookup or the map is unavailable. */
(function(){
  var API='https://s2e-roof-api.matt-572.workers.dev',KEY='AIzaSyC71tC_JbWHImAi8qADwks66QIxpJnKW7M',Z=19;
  var sat=root.querySelector('.sat'),mapDiv=$('map'),svg=$('rsvg'),inp=$('site'),fb=$('find'),pk=$('pick'),pl=$('plist'),note=$('snote'),aer=$('aerial');
  var stag=root.querySelector('.sat .stag'),cb=root.querySelector('.sat .c b'),cs=root.querySelector('.sat .c > span'),survey=root.querySelector('.pcr .btn');
  if(!sat||!inp||!fb||!svg||!mapDiv)return;
  var live=false,busy=false,mapsP=null,map=null,tiles=false,poly=[],cen=null,mpp=.19,VW=800,VH=450,place='',drag=-1,raf=0,authBad=false;
  var firstTxt=cb?cb.firstChild:null,stagTxt=stag?stag.textContent:'',csTxt=cs?cs.textContent:'';
  function say(m,bad){note.hidden=!m;note.className='sn'+(bad?' bad':'');note.textContent=m||''}
  function api(p){return fetch(API+p).then(function(r){return r.json().catch(function(){return{}}).then(function(j){if(!r.ok){var e=new Error(j.error||'http');e.code=j.error||('http'+r.status);throw e}return j})})}
  window.gm_authFailure=function(){authBad=true;if(live)fallback('The satellite view could not load on this page, so the image above is an illustration.')};
  function loadMaps(){
    if(mapsP)return mapsP;
    mapsP=new Promise(function(res,rej){
      if(window.google&&google.maps&&google.maps.importLibrary){res();return}
      window.__s2eBizMaps=function(){res()};
      var sc=document.createElement('script');sc.async=true;
      sc.src='https://maps.googleapis.com/maps/api/js?key='+KEY+'&v=weekly&loading=async&callback=__s2eBizMaps';
      sc.onerror=function(){rej(new Error('maps'))};document.head.appendChild(sc);
      setTimeout(function(){rej(new Error('maps-timeout'))},12000);
    }).then(function(){return google.maps.importLibrary('maps')});
    mapsP.catch(function(){mapsP=null});return mapsP;
  }
  /* metres east/north of the map centre <-> pixels */
  function toPx(p){return{x:VW/2+p.e/mpp,y:VH/2-p.n/mpp}}
  function fromPx(x,y){return{e:(x-VW/2)*mpp,n:-(y-VH/2)*mpp}}
  function area(){var s=0,i,j;for(i=0;i<poly.length;i++){j=(i+1)%poly.length;s+=poly[i].e*poly[j].n-poly[j].e*poly[i].n}return Math.abs(s)/2}
  function inside(pt,pg){var c=false,i,j;for(i=0,j=pg.length-1;i<pg.length;j=i++){if((pg[i].n>pt.n)!==(pg[j].n>pt.n)&&pt.e<(pg[j].e-pg[i].e)*(pt.n-pg[i].n)/(pg[j].n-pg[i].n)+pg[i].e)c=!c}return c}
  function segD(p,a,b){var dx=b.e-a.e,dy=b.n-a.n,t=((p.e-a.e)*dx+(p.n-a.n)*dy)/(dx*dx+dy*dy||1);t=Math.max(0,Math.min(1,t));return Math.hypot(p.e-a.e-t*dx,p.n-a.n-t*dy)}
  function edgeD(p){var m=1e9,i;for(i=0;i<poly.length;i++)m=Math.min(m,segD(p,poly[i],poly[(i+1)%poly.length]));return m}
  /* Candidate panel slots on a fixed grid (set when the site is chosen, so slots keep their place as the outline moves).
     One panel slot is 1.0 x 1.7 m on a 1.05 x 2.58 m pitch; about 2.58 m2 of roof per panel, as in the calculator (6 m2 per kWp, 0.43 kW panels). */
  var PW=1.0,PH=1.7,PU=1.05,PV=2.58,lat=null,cleared={},slots=[],capN=0,markOn=false,paint=null,sel=0;
  function setLattice(){
    var u={e:poly[1].e-poly[0].e,n:poly[1].n-poly[0].n},L=Math.hypot(u.e,u.n)||1;u.e/=L;u.n/=L;
    var o={e:0,n:0};poly.forEach(function(p){o.e+=p.e/poly.length;o.n+=p.n/poly.length});
    lat={u:u,v:{e:-u.n,n:u.e},o:o};cleared={};
  }
  function computeSlots(){
    if(!lat||poly.length<3){slots=[];capN=0;return}
    var u=lat.u,v=lat.v,o=lat.o,umin=1e9,umax=-1e9,vmin=1e9,vmax=-1e9;
    poly.forEach(function(p){var de=p.e-o.e,dn=p.n-o.n,a=de*u.e+dn*u.n,b=de*v.e+dn*v.n;umin=Math.min(umin,a);umax=Math.max(umax,a);vmin=Math.min(vmin,b);vmax=Math.max(vmax,b)});
    var out=[],i0=Math.ceil((umin+.8)/PU),i1=Math.floor((umax-.8-PW)/PU),j0=Math.ceil((vmin+.8)/PV),j1=Math.floor((vmax-.8-PH)/PV),i,j;
    if((i1-i0+1)*(j1-j0+1)>12000){slots=[];capN=0;return}
    for(j=j0;j<=j1;j++)for(i=i0;i<=i1;i++){
      var a=i*PU,b=j*PV;
      var pts=[[a,b],[a+PW,b],[a+PW,b+PH],[a,b+PH]].map(function(q){return{e:o.e+q[0]*u.e+q[1]*v.e,n:o.n+q[0]*u.n+q[1]*v.n}});
      var c={e:(pts[0].e+pts[2].e)/2,n:(pts[0].n+pts[2].n)/2};
      if(inside(c,poly)&&pts.every(function(p){return inside(p,poly)&&edgeD(p)>=.6}))out.push({id:i+','+j,pts:pts,c:c,x:!!cleared[i+','+j]});
    }
    slots=out;capN=0;out.forEach(function(q){if(!q.x)capN++});
  }
  function layout(){
    var cp=root.querySelector('.sat .c'),ch=cp?cp.offsetHeight:0;
    mapDiv.style.bottom=ch+'px';svg.style.bottom=ch+'px';svg.style.height=Math.max(100,(sat.clientHeight||450)-ch)+'px';
    var w=sat.clientWidth||800,h=Math.max(100,(sat.clientHeight||450)-ch);
    if(w!==VW||h!==VH){VW=w;VH=h;svg.setAttribute('viewBox','0 0 '+VW+' '+VH)}
  }
  function pathOf(list){var d='';list.forEach(function(q){d+='M'+q.pts.map(function(p){var x=toPx(p);return x.x.toFixed(1)+' '+x.y.toFixed(1)}).join('L')+'Z'});return d}
  function usable(){return capN*PUSE}
  var PUSE=2.58;
  function draw(){
    if(!live||poly.length<3)return;layout();computeSlots();var sm=$('satm');if(sm)sm.textContent=outlined().toLocaleString('en-GB');
    var want=lastC&&lastC.kwp?Math.round(lastC.kwp/.43):1e9,free=slots.filter(function(q){return!q.x}),use=free.slice(0,want),rest=free.slice(use.length),gone=slots.filter(function(q){return q.x});sel=use.length;
    var pts=poly.map(toPx),path='M'+pts.map(function(p){return p.x.toFixed(1)+' '+p.y.toFixed(1)}).join('L')+'Z',h='';
    pts.forEach(function(p,i){
      var n=pts[(i+1)%pts.length];
      h+='<circle class="hd" data-m="'+i+'" cx="'+((p.x+n.x)/2).toFixed(1)+'" cy="'+((p.y+n.y)/2).toFixed(1)+'" r="6" fill="rgba(255,255,255,.9)" stroke="#06343a" stroke-width="1.5"><title>Drag to add a corner</title></circle>';
    });
    pts.forEach(function(p,i){h+='<circle class="hd" tabindex="0" role="slider" aria-label="Roof corner '+(i+1)+'. Arrow keys move it." data-i="'+i+'" cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="10" fill="#eafd52" stroke="#06343a" stroke-width="2.5"><title>Drag to fit the roof. Double-click to remove a corner.</title></circle>'});
    svg.innerHTML='<path d="'+path+'" fill="rgba(234,253,82,.1)" stroke="rgba(6,52,58,.65)" stroke-width="6" stroke-linejoin="round"/>'
      +'<path d="'+pathOf(rest)+'" fill="rgba(234,253,82,.34)" stroke="rgba(234,253,82,.9)" stroke-width=".6"/>'
      +'<path d="'+pathOf(use)+'" fill="#173a63" fill-opacity=".94" stroke="#9cc0e6" stroke-opacity=".7" stroke-width=".6"/>'
      +'<path d="'+pathOf(gone)+'" fill="rgba(226,64,48,.55)" stroke="#ff8a7d" stroke-width=".8"/>'
      +'<path d="'+path+'" fill="none" stroke="#eafd52" stroke-width="2.5" stroke-linejoin="round"/>'+h;
    var kwp=sel*.43,kwh=lastC?lastC.gen:0,rd=$('rd');
    if(rd){rd.hidden=false;
      $('rd1').textContent=sel.toLocaleString('en-GB')+' panels \u00b7 '+(Math.round(kwp*10)/10).toLocaleString('en-GB')+' kWp';
      $('rd2').textContent='about '+(Math.round(kwh/100)*100).toLocaleString('en-GB')+' kWh a year';
      $('rd3').textContent=(want>capN?'Your bill needs more roof than this outline has. ':'')+'Room for '+capN.toLocaleString('en-GB')+' panels'+(gone.length?' \u00b7 '+gone.length+' marked as obstructions':'')}
    if(cs)cs.textContent='Indicative layout, confirmed at survey';
    if(!draw.again){var pv=VH;layout();if(VH!==pv){draw.again=1;draw();draw.again=0;return}}
    if(survey){try{survey.setAttribute('href','/contact?type=business&site='+encodeURIComponent(place)+'&roof='+outlined()+'&panels='+sel+'&ref='+REF)}catch(e){}}
  }
  siteDraw=draw;
  function outlined(){return Math.max(500,Math.min(5000,Math.round(usable()/100)*100))}
  function pushArea(){var m=$('satm');if(m)m.textContent=outlined().toLocaleString('en-GB');draw()}
  function schedule(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;pushArea()})}
  /* Update my estimate: only now does the outline drive the calculator */
  $('upd').addEventListener('click',function(){
    var v=outlined();S.area=v;$('area').value=v;render();
    say('Estimate updated for about '+v.toLocaleString('en-GB')+' m\u00b2 of roof.',false);
    var t=$('sys');
    if(t&&t.scrollIntoView){try{t.scrollIntoView({behavior:reduceM?'auto':'smooth',block:'nearest'})}catch(e){t.scrollIntoView()}}
  });
  function pos(e){var r=svg.getBoundingClientRect();return{x:Math.max(8,Math.min(VW-8,(e.clientX-r.left)*VW/(r.width||VW))),y:Math.max(8,Math.min(VH-8,(e.clientY-r.top)*VH/(r.height||VH)))}}
  svg.addEventListener('pointerdown',function(e){
    var t=e.target;if(!t.classList||!t.classList.contains('hd'))return;
    e.preventDefault();
    if(t.hasAttribute('data-m')){var i=+t.getAttribute('data-m'),a=poly[i],b=poly[(i+1)%poly.length];poly.splice(i+1,0,{e:(a.e+b.e)/2,n:(a.n+b.n)/2});drag=i+1;draw();var nt=svg.querySelector('[data-i="'+drag+'"]');if(nt&&nt.setPointerCapture)nt.setPointerCapture(e.pointerId)}
    else{drag=+t.getAttribute('data-i');if(t.setPointerCapture)t.setPointerCapture(e.pointerId)}
  });
  svg.addEventListener('pointermove',function(e){if(drag<0)return;var p=pos(e);poly[drag]=fromPx(p.x,p.y);draw();schedule()});
  function end(){if(drag<0)return;drag=-1;pushArea()}
  svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
  svg.addEventListener('dblclick',function(e){var t=e.target;if(!t.hasAttribute||!t.hasAttribute('data-i')||poly.length<=3)return;poly.splice(+t.getAttribute('data-i'),1);pushArea()});
  svg.addEventListener('keydown',function(e){
    var t=e.target;if(!t.hasAttribute||!t.hasAttribute('data-i'))return;
    var i=+t.getAttribute('data-i'),st=e.shiftKey?3:.5,dx={ArrowLeft:-1,ArrowRight:1}[e.key]||0,dy={ArrowUp:1,ArrowDown:-1}[e.key]||0;
    if(!dx&&!dy)return;e.preventDefault();poly[i]={e:poly[i].e+dx*st,n:poly[i].n+dy*st};pushArea();
    var nt=svg.querySelector('[data-i="'+i+'"]');if(nt)nt.focus();
  });
  /* the Usable roof area slider scales the outline about its centre */
  $('area').addEventListener('input',function(){
    if(!live||poly.length<3)return;
    for(var n=0;n<4;n++){
      computeSlots();var a=usable();if(!a)break;var k=Math.sqrt(S.area/a);if(Math.abs(k-1)<.03)break;
      var c={e:0,n:0};poly.forEach(function(p){c.e+=p.e/poly.length;c.n+=p.n/poly.length});
      poly=poly.map(function(p){return{e:c.e+(p.e-c.e)*k,n:c.n+(p.n-c.n)*k}});
    }
    draw();
  });

  /* obstruction marker: paint over slots that would not take a panel (skylights, plant); paint again to restore */
  function setMk(){var b=$('mk');if(!b)return;b.classList.toggle('on',markOn);b.setAttribute('aria-pressed',markOn);b.querySelector('span').textContent=markOn?'Done marking':'Mark skylights and obstructions';svg.classList.toggle('mkon',markOn)}
  function brush(e){
    var p=pos(e),R=Math.max(10,Math.min(26,VW/40)),hit=false;
    slots.forEach(function(q){var x=toPx(q.c);if(Math.hypot(x.x-p.x,x.y-p.y)<=R){
      if(paint===null)paint=!q.x;
      if(q.x!==paint){q.x=paint;if(paint)cleared[q.id]=1;else delete cleared[q.id];hit=true}}});
    if(hit){capN=0;slots.forEach(function(q){if(!q.x)capN++});drawKeep()}
  }
  function drawKeep(){var keep=slots;draw();}
  $('mk').addEventListener('click',function(){markOn=!markOn;setMk();if(markOn)say('Drag over any panels that would not fit, such as skylights or plant. Drag over them again to put them back.',false)});
  svg.addEventListener('pointerdown',function(e){
    if(!markOn)return;var t=e.target;if(t.classList&&t.classList.contains('hd'))return;
    e.preventDefault();paint=null;drag=-2;if(svg.setPointerCapture)svg.setPointerCapture(e.pointerId);brush(e);
  });
  svg.addEventListener('pointermove',function(e){if(drag!==-2)return;brush(e)});
  function endMk(){if(drag!==-2)return;drag=-1;paint=null;pushArea()}
  svg.addEventListener('pointerup',endMk);svg.addEventListener('pointercancel',endMk);
  function fallback(msg){
    live=false;sitePlace='';sysRef();$('upd').hidden=true;$('mk').hidden=true;markOn=false;setMk();var rdx=$('rd');if(rdx)rdx.hidden=true;mapDiv.style.display='none';svg.style.display='none';aer.style.display='';mapDiv.style.bottom='0';svg.style.bottom='0';svg.style.height='';
    if(stag)stag.textContent=stagTxt;if(cs)cs.textContent=csTxt;if(firstTxt)firstTxt.textContent='Flat roof, about ';
    say(msg,true);
  }
  function metres(la,ln){return{e:(ln-cen.lng)*111320*Math.cos(cen.lat*Math.PI/180),n:(la-cen.lat)*111320}}
  function initPoly(data,a){
    var w=19,h=12,c={e:0,n:0};
    if(data.covered&&data.segments&&data.segments.length){
      var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
      data.segments.forEach(function(sg){if(!sg.box)return;var s=metres(sg.box.sw.latitude,sg.box.sw.longitude),n=metres(sg.box.ne.latitude,sg.box.ne.longitude);x0=Math.min(x0,s.e);x1=Math.max(x1,n.e);y0=Math.min(y0,s.n);y1=Math.max(y1,n.n)});
      if(x1>x0&&y1>y0){c={e:(x0+x1)/2,n:(y0+y1)/2};w=(x1-x0)/2*.92;h=(y1-y0)/2*.92}
    }else{c=metres(a.lat,a.lng)}
    return[{e:c.e-w,n:c.n+h},{e:c.e+w,n:c.n+h},{e:c.e+w,n:c.n-h},{e:c.e-w,n:c.n-h}];
  }
  function enter(data,a,lib){
    cen=data.covered?{lat:data.center.latitude,lng:data.center.longitude}:{lat:a.lat,lng:a.lng};
    mpp=156543.03392*Math.cos(cen.lat*Math.PI/180)/Math.pow(2,Z);
    aer.style.display='none';mapDiv.style.display='block';svg.style.display='block';
    svg.setAttribute('preserveAspectRatio','none');VW=0;VH=0;layout();
    /* zoom in as far as 19, but out to 17 if the roof would not fit the map */
    var pp=initPoly(data,a),bx0=1e9,bx1=-1e9,by0=1e9,by1=-1e9;pp.forEach(function(p){bx0=Math.min(bx0,p.e);bx1=Math.max(bx1,p.e);by0=Math.min(by0,p.n);by1=Math.max(by1,p.n)});
    var need=Math.min((VW||800)/((bx1-bx0)*1.35||1),(VH||450)/((by1-by0)*1.35||1));
    Z=Math.max(17,Math.min(19,Math.floor(Math.log(156543.03392*Math.cos(cen.lat*Math.PI/180)*need)/Math.LN2)));
    mpp=156543.03392*Math.cos(cen.lat*Math.PI/180)/Math.pow(2,Z);
    var o={mapTypeId:'satellite',center:cen,zoom:Z,minZoom:Z,maxZoom:Z,disableDefaultUI:true,gestureHandling:'none',keyboardShortcuts:false,clickableIcons:false,tilt:0,draggable:false,scrollwheel:false,disableDoubleClickZoom:true};
    tiles=false;
    if(!map){map=new lib.Map(mapDiv,o);map.addListener('tilesloaded',function(){tiles=true})}else map.setOptions(o);
    setTimeout(function(){if(live&&!tiles)fallback('The satellite view did not load, so the image above is an illustration.')},10000);
    live=true;$('upd').hidden=false;$('mk').hidden=false;markOn=false;setMk();poly=pp;setLattice();place=a.line+', '+a.town;sitePlace=place;sysRef();
    if(stag)stag.textContent='Satellite view';
    if(firstTxt)firstTxt.textContent='Your outline, about ';
    say(data.covered?'Showing '+place+'. Drag the corners so the outline covers only the roof you would want panels on. Use the marker below to ring any skylights or plant, then update your estimate.':'Showing '+place+'. We do not have detailed roof data here, so drag the corners to outline the roof yourself, then update your estimate.',false);
    pushArea();
  }
  function choose(a){
    if(busy)return;busy=true;pk.hidden=true;say('Finding the site\u2026',false);
    var roofP=api('/api/roof?lat='+a.lat+'&lng='+a.lng).catch(function(e){if(e&&e.code==='rate_limited')throw e;return{covered:false,failed:true}});
    Promise.all([roofP,loadMaps()]).then(function(r){if(authBad)throw new Error('auth');enter(r[0],a,r[1])}).catch(function(e){
      if(e&&e.code==='rate_limited'){say('That is a lot of lookups in a short time. Please try again in a little while.',true);pk.hidden=false;return}
      if(window.console)console.error('site view',e);
      fallback('The satellite view is not available right now, so the image above is an illustration. You can still request a site survey.');
    }).then(function(){busy=false});
  }
  function find(){
    if(busy)return;var v=(inp.value||'').trim().toUpperCase();
    if(!/^[A-Z]{1,2}[0-9][A-Z0-9]? ?[0-9][A-Z]{2}$/.test(v)){say('Please enter the full UK postcode of the site, for example MK40 1AA.',true);return}
    busy=true;pk.hidden=true;say('Looking up addresses\u2026',false);
    api('/api/addresses?postcode='+encodeURIComponent(v)).then(function(d){
      if(!d.addresses||!d.addresses.length){say('We could not find any addresses for that postcode. Please check it and try again.',true);return}
      say('',false);pl.innerHTML='';
      d.addresses.forEach(function(a){var b=document.createElement('button');b.type='button';b.textContent=a.line+', '+a.town;b.addEventListener('click',function(){choose(a)});pl.appendChild(b)});
      pk.hidden=false;
    }).catch(function(e){
      if(e&&e.code==='rate_limited'){say('That is a lot of lookups in a short time. Please try again in a little while.',true);return}
      if(window.console)console.error('address lookup',e);
      say('The address lookup is not available right now. You can still request a site survey below.',true);
    }).then(function(){busy=false});
  }
  if(window.ResizeObserver)new ResizeObserver(function(){if(live)draw()}).observe(sat);
  fb.addEventListener('click',find);
  inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();find()}});
})();

$('foot').textContent='Placeholder estimate, not a quote. Assumes a smart time-of-use business tariff: '+Math.round(P*100)+'p/kWh standard, '+Math.round(OFF*100)+'p/kWh off-peak, '+Math.round(EXP*100)+'p/kWh export. Panels give '+YPK+' kWh per kWp a year, flat-roof layout about 6 m\u00b2 per kWp, system cost about \u00a3'+COSTKWP+' per kWp and \u00a3'+COSTKWH+' per kWh of battery. Prices rise 4% a year. Your quote uses your roof survey, half-hourly meter data and tariff.';
root.getElementById('rise').addEventListener('click',function(){RISE=RISE>.05?.04:.074;render()});
render();scene();auto();window.addEventListener('resize',thumbs);
})();


  (function(){
    var tg=root.querySelector('.tg'),thumb=tg&&tg.querySelector('i'),home=tg&&tg.querySelector('.tgl'),biz=tg&&tg.querySelector('b');
    if(!home||!thumb)return;
    var st=document.createElement('style');
    st.textContent='@keyframes s2eTgToHome{0%{left:50%;right:4px}40%{left:4px;right:4px;animation-timing-function:cubic-bezier(.3,1.15,.5,1)}100%{left:4px;right:50%}}.tg b,.tgl{transition:color .3s}';
    root.appendChild(st);
    var reduce=false;try{reduce=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
    home.addEventListener('click',function(e){
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
      e.preventDefault();
      if(!reduce){thumb.style.animation='s2eTgToHome .75s both';home.style.color='#03565c';biz.classList.remove('on');biz.style.color='#f4fbfb';}
      setTimeout(function(){location.href=home.getAttribute('href')},reduce?0:450);
    });
  })();
})();
