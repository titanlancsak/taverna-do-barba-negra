/* Calculadora de empréstimo — parcela mensal (sistema francês). Client-side. */
(function () {
  const principal = document.getElementById('lp-principal');
  if (!principal) return;
  const rate = document.getElementById('lp-rate');
  const months = document.getElementById('lp-months');
  const monthlyEl = document.getElementById('lp-monthly');
  const totalEl = document.getElementById('lp-total');
  const interestEl = document.getElementById('lp-interest');

  const fmt = (n) => isFinite(n) ? n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—';

  function run() {
    const P = parseFloat(principal.value);
    const annual = parseFloat(rate.value);
    const n = parseInt(months.value, 10);
    if (!isFinite(P) || !isFinite(annual) || !isFinite(n) || n < 1) {
      monthlyEl.textContent = totalEl.textContent = interestEl.textContent = '—';
      return;
    }
    const r = annual / 100 / 12;
    const M = r === 0 ? P / n : P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
    const total = M * n;
    monthlyEl.textContent = fmt(M);
    totalEl.textContent = fmt(total);
    interestEl.textContent = fmt(total - P);
  }
  [principal, rate, months].forEach((el) => el.addEventListener('input', run));
  run();
})();
