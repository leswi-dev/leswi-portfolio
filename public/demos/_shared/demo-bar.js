// Mantiene las cabeceras con position:fixed por debajo de la barra de demo mientras esta es visible.
(function () {
  var bar = document.querySelector('.demo-bar');
  var header = document.querySelector('.site-header');
  if (!bar || !header) return;
  if (window.getComputedStyle(header).position !== 'fixed') return;

  var update = function () {
    var offset = Math.max(0, bar.offsetHeight - window.scrollY);
    header.style.top = offset + 'px';
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
})();
