/* Sun 2 Energy Builder: Homes / Business toggle.
   Same motion as the Home page toggle: stretch-then-snap pill, headline wipe, text fade.
   Copy swap only; the calculator stays on home assumptions. */
(function () {
  function init() {
    var tg = document.querySelector('[data-bd-mode="toggle"]');
    var h = document.querySelector('.bdx-head .bdx-h2');
    var lede = document.querySelector('.bdx-head .bdx-lede');
    if (!tg || !h || !lede) return;
    var tabs = [].slice.call(tg.querySelectorAll('[data-mode]'));
    var EASE = 'cubic-bezier(.65,.05,.2,1)';
    var reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    function T(s) { return reduce ? 'none' : s; }

    var st = document.createElement('style');
    st.textContent =
      '@keyframes s2eTgToBiz{0%{left:4px;right:50%}40%{left:4px;right:4px;animation-timing-function:cubic-bezier(.3,1.15,.5,1)}100%{left:50%;right:4px}}' +
      '@keyframes s2eTgToHome{0%{left:50%;right:4px}40%{left:4px;right:4px;animation-timing-function:cubic-bezier(.3,1.15,.5,1)}100%{left:4px;right:50%}}';
    document.head.appendChild(st);

    var thumb = document.createElement('span');
    thumb.style.cssText = 'position:absolute;top:4px;bottom:4px;left:4px;right:50%;border-radius:999px;background:#f4fbfb;z-index:0';
    tg.insertBefore(thumb, tg.firstChild);

    var copy = {
      homes: { h: h.textContent, l: lede.textContent },
      business: {
        h: 'Power your business with solar and storage. Take control.',
        l: 'Generate power on site by day. Charge the battery at night on cheap off-peak rates. Store it to cover your peak demand, and keep key equipment running when the grid goes down.'
      }
    };
    var cur = null, timer = null;

    function swapText(mode, first) {
      clearTimeout(timer);
      function put() { h.textContent = copy[mode].h; lede.textContent = copy[mode].l; }
      if (first || reduce) { put(); return; }
      var dir = mode === 'business' ? 1 : -1;
      h.style.transition = 'opacity .3s ease-in';
      h.style.opacity = '0';
      lede.style.transition = 'opacity .24s ease-in, transform .24s ease-in';
      lede.style.opacity = '0';
      lede.style.transform = 'translateY(' + (dir < 0 ? '-8px' : '8px') + ')';
      timer = setTimeout(function () {
        put();
        h.style.transition = 'none';
        h.style.clipPath = 'inset(-0.3em 100% -0.3em -0.3em)';
        void h.offsetWidth;
        h.style.opacity = '1';
        h.style.transition = 'clip-path .8s ' + EASE;
        h.style.clipPath = 'inset(-0.3em -0.2em -0.3em -0.3em)';
        lede.style.transition = 'none';
        lede.style.transform = 'translateY(' + (dir < 0 ? '8px' : '-8px') + ')';
        void lede.offsetWidth;
        lede.style.transition = 'opacity .45s ease-out, transform .45s ease-out';
        lede.style.opacity = '1';
        lede.style.transform = 'none';
        timer = null;
      }, 320);
    }

    function set(mode, animate, push) {
      if (!copy[mode]) mode = 'homes';
      if (cur === mode) return;
      var first = cur === null;
      cur = mode;
      var biz = mode === 'business';
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-mode') === mode;
        t.className = on ? 'bdx-tg-on' : 'bdx-tg-b';
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.style.transition = T('color .3s');
      });
      thumb.style.left = biz ? '50%' : '4px';
      thumb.style.right = biz ? '4px' : '50%';
      thumb.style.animation = (animate && !reduce) ? ((biz ? 's2eTgToBiz' : 's2eTgToHome') + ' .75s both') : 'none';
      swapText(mode, first);
      document.documentElement.setAttribute('data-bd-audience', mode);
      if (push) {
        try {
          var u = new URL(location.href);
          if (biz) u.searchParams.set('type', 'business'); else u.searchParams.delete('type');
          history.replaceState(null, '', u.toString());
        } catch (e) {}
      }
    }
    tabs.forEach(function (t) {
      t.addEventListener('click', function () { var m = t.getAttribute('data-mode'); if (m === 'business') { set(m, true, false); setTimeout(function () { location.href = '/business-calculator'; }, 450); return; } set(m, true, true); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t.click(); }
      });
    });
    var q = '';
    try { q = new URL(location.href).searchParams.get('type') || ''; } catch (e) {}
    if (q === 'business') { location.replace('/business-calculator'); return; }
    set('homes', false, false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
