/* Calculadora de gorjeta e divisão de conta. Client-side, ao vivo. */
(function () {
  const bill = document.getElementById('tp-bill');
  if (!bill) return;
  const rate = document.getElementById('tp-rate');
  const people = document.getElementById('tp-people');
  const tipEl = document.getElementById('tp-tip');
  const totalEl = document.getElementById('tp-total');
  const perEl = document.getElementById('tp-per');

  const fmt = (n) => isFinite(n) ? n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—';

  function run() {
    const b = parseFloat(bill.value);
    const r = parseFloat(rate.value);
    const n = Math.max(1, parseInt(people.value, 10) || 1);
    if (!isFinite(b) || !isFinite(r)) { tipEl.textContent = totalEl.textContent = perEl.textContent = '—'; return; }
    const tip = b * r / 100;
    const total = b + tip;
    tipEl.textContent = fmt(tip);
    totalEl.textContent = fmt(total);
    perEl.textContent = fmt(total / n);
  }
  [bill, rate, people].forEach((el) => el.addEventListener('input', run));
  run();
})();
