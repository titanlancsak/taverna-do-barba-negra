/* Calculadora de proporção — A : B = C : X → resolve X. Client-side. */
(function () {
  const aEl = document.getElementById('pp-a');
  if (!aEl) return;
  const bEl = document.getElementById('pp-b');
  const cEl = document.getElementById('pp-c');
  const out = document.getElementById('pp-x');

  function run() {
    const a = parseFloat(aEl.value), b = parseFloat(bEl.value), c = parseFloat(cEl.value);
    if (!isFinite(a) || !isFinite(b) || !isFinite(c) || a === 0) { out.textContent = '—'; return; }
    out.textContent = String(Math.round((b * c / a) * 1e6) / 1e6);
  }
  [aEl, bEl, cEl].forEach((el) => el.addEventListener('input', run));
  run();
})();
