/* Sun 2 Energy: page slide transition (cross-document view transition).
   Pages slide: forward = new page pushes in from the right while the old one drifts back;
   going back runs the other way. The site header stays still. Reduced motion: no transition.
   Browsers without support just navigate normally. */
(function () {
  try {
    var css =
      '@media (prefers-reduced-motion:no-preference){' +
      '@view-transition{navigation:auto}' +
      '.s2e-header{view-transition-name:s2e-header}' +
      '::view-transition-group(s2e-header){animation-duration:0s}' +
      '::view-transition-old(s2e-header),::view-transition-new(s2e-header){animation:none;mix-blend-mode:normal}' +
      '::view-transition-old(root),::view-transition-new(root){mix-blend-mode:normal;opacity:1;animation-duration:.65s;animation-timing-function:cubic-bezier(.7,0,.2,1);animation-fill-mode:both}' +
      '::view-transition-old(root){z-index:1;animation-name:s2e-out}' +
      '::view-transition-new(root){z-index:2;animation-name:s2e-in}' +
      ':root:active-view-transition-type(back)::view-transition-old(root){animation-name:s2e-out-back}' +
      ':root:active-view-transition-type(back)::view-transition-new(root){animation-name:s2e-in-back}' +
      '@keyframes s2e-out{to{transform:translateX(-30%);filter:brightness(.8)}}' +
      '@keyframes s2e-in{from{transform:translateX(100%)}}' +
      '@keyframes s2e-out-back{to{transform:translateX(30%);filter:brightness(.8)}}' +
      '@keyframes s2e-in-back{from{transform:translateX(-100%)}}' +
      '}';
    var st = document.createElement('style');
    st.id = 's2e-page-transition';
    st.textContent = css;
    document.head.appendChild(st);

    // How deep a page is: Home is the base; everything else sits one or more steps forward.
    function depth(url) {
      var p = '/';
      try { p = new URL(url, location.href).pathname.toLowerCase(); } catch (e) {}
      p = p.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
      if (p === '/') return 0;
      if (p.indexOf('/thank') === 0) return 3;
      if (p.indexOf('/contact') === 0) return 2;
      if (p.indexOf('/business') === 0) return 1.5;
      return 1;
    }
    function tag(vt, fromUrl, toUrl) {
      if (!vt || !vt.types || !fromUrl || !toUrl) return;
      vt.types.add(depth(toUrl) < depth(fromUrl) ? 'back' : 'forward');
    }
    window.addEventListener('pageswap', function (e) {
      try { if (e.viewTransition && e.activation) tag(e.viewTransition, e.activation.from && e.activation.from.url, e.activation.entry && e.activation.entry.url); } catch (x) {}
    });
    window.addEventListener('pagereveal', function (e) {
      try {
        var a = window.navigation && navigation.activation;
        if (e.viewTransition && a) tag(e.viewTransition, a.from && a.from.url, a.entry && a.entry.url);
      } catch (x) {}
    });
  } catch (err) { /* never block the page */ }
})();
