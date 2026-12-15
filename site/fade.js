/* S2E image fade-in: photos ease in as they load instead of popping in */
(function () {
  try {
    var css = '.s2e-fade{opacity:0!important;transform:scale(1.04)}' +
      '.s2e-fade-go{opacity:1;transform:none;transition:opacity .9s cubic-bezier(.3,.7,.2,1),transform 1.2s cubic-bezier(.3,.7,.2,1)}' +
      '@media (prefers-reduced-motion:reduce){.s2e-fade{opacity:1!important;transform:none}.s2e-fade-go{transition:none}}';
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var imgs = document.querySelectorAll('.mp-img,.cs-img');
    Array.prototype.forEach.call(imgs, function (img) {
      if (img.complete && img.naturalWidth) return;
      var done = false;
      function show() {
        if (done) return; done = true;
        requestAnimationFrame(function () { img.classList.add('s2e-fade-go'); img.classList.remove('s2e-fade'); });
      }
      img.classList.add('s2e-fade');
      img.addEventListener('load', show); img.addEventListener('error', show);
      setTimeout(show, 5000); /* never leave a photo hidden */
      img.loading = 'eager'; /* start fetching now so it is ready before it scrolls into view */
    });
  } catch (e) { /* images simply show normally */ }
})();
