/* Juros compostos — A = P(1 + r/n)^(n·t). Client-side, cálculo ao vivo. */
(function () {
  const p = document.getElementById('ci-principal');
  if (!p) return;

  const rate = document.getElementById('ci-rate');
  const years = document.getElementById('ci-years');
  const freq = document.getElementById('ci-freq');
  const finalEl = document.getElementById('ci-final');
  const interestEl = document.getElementById('ci-interest');

  function money(n) {
    if (!isFinite(n)) return '';
    return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function run() {
    const P = parseFloat(p.value);
    const r = parseFloat(rate.value) / 100;
    const t = parseFloat(years.value);
    const n = parseInt(freq.value, 10) || 1;
    if (!isFinite(P) || !isFinite(r) || !isFinite(t)) { finalEl.textContent = '—'; interestEl.textContent = ''; return; }
    const A = P * Math.pow(1 + r / n, n * t);
    finalEl.textContent = money(A);
    interestEl.textContent = money(A - P);
  }

  [p, rate, years, freq].forEach((el) => el.addEventListener('input', run));
  run();
})();
