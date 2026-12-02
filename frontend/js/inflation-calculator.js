/* Calculadora de inflação — valor futuro e poder de compra. Client-side. */
(function () {
  const amount = document.getElementById('in-amount');
  if (!amount) return;
  const rate = document.getElementById('in-rate');
  const years = document.getElementById('in-years');
  const futEl = document.getElementById('in-future');
  const powEl = document.getElementById('in-power');

  const fmt = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function run() {
    const a = parseFloat(amount.value), r = parseFloat(rate.value) / 100, y = parseFloat(years.value);
    if (!isFinite(a) || !isFinite(r) || !isFinite(y)) { futEl.textContent = '—'; powEl.textContent = '—'; return; }
    const factor = Math.pow(1 + r, y);
    futEl.textContent = fmt(a * factor);
    powEl.textContent = fmt(a / factor);
  }
  [amount, rate, years].forEach((el) => el.addEventListener('input', run));
  run();
})();
