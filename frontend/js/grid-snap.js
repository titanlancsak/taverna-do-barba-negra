/* Ajuste à grade (snap de valores a uma grade de N px). Client-side. */
(function () {
  const val = document.getElementById('gs-val');
  if (!val) return;
  const grid = document.getElementById('gs-grid');
  const out = document.getElementById('gs-out');
  const down = document.getElementById('gs-down');
  const up = document.getElementById('gs-up');

  function run() {
    const v = parseFloat(val.value), g = parseFloat(grid.value);
    if (isNaN(v) || isNaN(g) || g <= 0) { out.value = down.value = up.value = ''; return; }
    out.value = `${Math.round(v / g) * g}px`;
    down.value = `${Math.floor(v / g) * g}px`;
    up.value = `${Math.ceil(v / g) * g}px`;
  }
  [val, grid].forEach((e) => e.addEventListener('input', run));
  run();
})();
