/* Ponto de equilíbrio — unidades e receita no break-even. Client-side. */
(function () {
  const fixed = document.getElementById('be-fixed');
  if (!fixed) return;
  const price = document.getElementById('be-price');
  const variable = document.getElementById('be-variable');
  const unitsEl = document.getElementById('be-units');
  const revEl = document.getElementById('be-rev');

  const fmt = (n) => isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: 2 }) : '—';

  function run() {
    const f = parseFloat(fixed.value);
    const p = parseFloat(price.value);
    const v = parseFloat(variable.value);
    if (!isFinite(f) || !isFinite(p) || !isFinite(v) || p <= v) {
      unitsEl.textContent = revEl.textContent = '—';
      return;
    }
    const units = f / (p - v);
    unitsEl.textContent = fmt(Math.ceil(units));
    revEl.textContent = fmt(units * p);
  }
  [fixed, price, variable].forEach((el) => el.addEventListener('input', run));
  run();
})();
