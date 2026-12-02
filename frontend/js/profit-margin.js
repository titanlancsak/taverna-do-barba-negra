/* Margem de lucro — margem %, markup % e lucro. Client-side, ao vivo. */
(function () {
  const cost = document.getElementById('pm-cost');
  if (!cost) return;
  const price = document.getElementById('pm-price');
  const marginEl = document.getElementById('pm-margin');
  const markupEl = document.getElementById('pm-markup');
  const profitEl = document.getElementById('pm-profit');

  const fmt = (n) => isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: 2 }) : '—';

  function run() {
    const c = parseFloat(cost.value);
    const p = parseFloat(price.value);
    if (!isFinite(c) || !isFinite(p)) { marginEl.textContent = markupEl.textContent = profitEl.textContent = '—'; return; }
    const profit = p - c;
    marginEl.textContent = p ? fmt(profit / p * 100) + ' %' : '—';
    markupEl.textContent = c ? fmt(profit / c * 100) + ' %' : '—';
    profitEl.textContent = fmt(profit);
  }
  [cost, price].forEach((el) => el.addEventListener('input', run));
  run();
})();
