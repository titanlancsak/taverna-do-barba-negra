/* DPI & tamanho de impressão — pixels + DPI → polegadas e cm. Client-side. */
(function () {
  const w = document.getElementById('dp-w');
  if (!w) return;
  const h = document.getElementById('dp-h');
  const dpi = document.getElementById('dp-dpi');
  const inEl = document.getElementById('dp-inch');
  const cmEl = document.getElementById('dp-cm');
  const r = (n) => Math.round(n * 100) / 100;

  function run() {
    const wp = parseFloat(w.value), hp = parseFloat(h.value), d = parseFloat(dpi.value);
    if (!(wp > 0) || !(hp > 0) || !(d > 0)) { inEl.textContent = '—'; cmEl.textContent = '—'; return; }
    const wi = wp / d, hi = hp / d;
    inEl.textContent = r(wi) + ' × ' + r(hi) + ' in';
    cmEl.textContent = r(wi * 2.54) + ' × ' + r(hi * 2.54) + ' cm';
  }
  [w, h, dpi].forEach((el) => el.addEventListener('input', run));
  run();
})();
