/* Calculadora de imposto (IVA/consumo) — adiciona ou remove. Client-side. */
(function () {
  const amount = document.getElementById('vt-amount');
  if (!amount) return;
  const rate = document.getElementById('vt-rate');
  const mode = document.getElementById('vt-mode');
  const netEl = document.getElementById('vt-net');
  const taxEl = document.getElementById('vt-tax');
  const totalEl = document.getElementById('vt-total');

  const fmt = (n) => isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: 2 }) : '—';

  function run() {
    const a = parseFloat(amount.value);
    const r = parseFloat(rate.value);
    if (!isFinite(a) || !isFinite(r)) { netEl.textContent = taxEl.textContent = totalEl.textContent = '—'; return; }
    let net, tax, total;
    if (mode.value === 'remove') {
      net = a / (1 + r / 100); tax = a - net; total = a;
    } else {
      net = a; tax = a * r / 100; total = a + tax;
    }
    netEl.textContent = fmt(net);
    taxEl.textContent = fmt(tax);
    totalEl.textContent = fmt(total);
  }
  [amount, rate, mode].forEach((el) => el.addEventListener('input', run));
  run();
})();
