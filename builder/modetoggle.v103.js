/* Sun 2 Energy Builder: Homes / Business toggle (copy swap only; calculator stays on home assumptions). */
(function () {
  function init() {
    var tg = document.querySelector('[data-bd-mode="toggle"]');
    var h = document.querySelector('.bdx-head .bdx-h2');
    var lede = document.querySelector('.bdx-head .bdx-lede');
    if (!tg || !h || !lede) return;
    var tabs = [].slice.call(tg.querySelectorAll('[data-mode]'));
    var copy = {
      homes: { h: h.textContent, l: lede.textContent },
      business: {
        h: 'Power your business with solar and storage. Take control.',
        l: 'Generate power on site by day. Charge the battery at night on cheap off-peak rates. Store it to cover your peak demand, and keep key equipment running when the grid goes down.'
      }
    };
    var timer = null, reduce = false, shown = 'homes';
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    [h, lede].forEach(function (el) { el.style.transition = 'opacity .22s ease, transform .22s ease'; el.style.willChange = 'opacity, transform'; });
    function swap(mode) {
      if (mode === shown && !timer) return;
      shown = mode;
      function put() { h.textContent = copy[mode].h; lede.textContent = copy[mode].l; }
      if (reduce || !h.getAnimations) { put(); return; }
      clearTimeout(timer);
      [h, lede].forEach(function (el) { el.style.opacity = '0'; el.style.transform = 'translateY(6px)'; });
      timer = setTimeout(function () {
        timer = null;
        put();
        requestAnimationFrame(function () {
          [h, lede].forEach(function (el) { el.style.opacity = '1'; el.style.transform = 'none'; });
        });
      }, 230);
    }
    function set(mode, push) {
      if (!copy[mode]) mode = 'homes';
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-mode') === mode;
        t.className = on ? 'bdx-tg-on' : 'bdx-tg-b';
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      swap(mode);
      document.documentElement.setAttribute('data-bd-audience', mode);
      if (push) {
        try {
          var u = new URL(location.href);
          if (mode === 'business') u.searchParams.set('type', 'business'); else u.searchParams.delete('type');
          history.replaceState(null, '', u.toString());
        } catch (e) {}
      }
    }
    tabs.forEach(function (t) {
      t.addEventListener('click', function () { set(t.getAttribute('data-mode'), true); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(t.getAttribute('data-mode'), true); }
      });
    });
    var q = '';
    try { q = new URL(location.href).searchParams.get('type') || ''; } catch (e) {}
    set(q === 'business' ? 'business' : 'homes', false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
