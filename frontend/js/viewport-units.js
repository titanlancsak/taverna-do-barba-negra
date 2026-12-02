/* Calculadora de unidades de viewport (vw/vh/vmin/vmax → px). Client-side. */
(function () {
  const val = document.getElementById('vp-val');
  if (!val) return;
  const unit = document.getElementById('vp-unit');
  const w = document.getElementById('vp-w');
  const h = document.getElementById('vp-h');
  const out = document.getElementById('vp-out');

  function run() {
    const v = parseFloat(val.value), W = parseFloat(w.value), H = parseFloat(h.value);
    if ([v, W, H].some(isNaN)) { out.value = ''; return; }
    let base;
    switch (unit.value) {
      case 'vw': base = W; break;
      case 'vh': base = H; break;
      case 'vmin': base = Math.min(W, H); break;
      default: base = Math.max(W, H);
    }
    out.value = `${+(v / 100 * base).toFixed(2)}px`;
  }
  [val, unit, w, h].forEach((e) => e.addEventListener('input', run));
  run();
})();
