/* Calculadora de desconto — preço final e quanto economiza. Client-side. */
(function () {
  const orig = document.getElementById('dc-orig');
  if (!orig) return;
  const rate = document.getElementById('dc-rate');
  const finalEl = document.getElementById('dc-final');
  const savedEl = document.getElementById('dc-saved');

  const fmt = (n) => isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: 2 }) : '—';

  function run() {
    const o = parseFloat(orig.value);
    const r = parseFloat(rate.value);
    if (!isFinite(o) || !isFinite(r)) { finalEl.textContent = savedEl.textContent = '—'; return; }
    const saved = o * r / 100;
    finalEl.textContent = fmt(o - saved);
    savedEl.textContent = fmt(saved);
  }
  [orig, rate].forEach((el) => el.addEventListener('input', run));
  run();
})();
