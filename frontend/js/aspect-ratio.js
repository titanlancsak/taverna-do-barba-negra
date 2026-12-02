/* Calculadora de proporção (aspect ratio) — W×H → "16:9" + decimal. */
(function () {
  const w = document.getElementById('ar-w');
  if (!w) return;

  const h = document.getElementById('ar-h');
  const ratioEl = document.getElementById('ar-ratio');
  const decEl = document.getElementById('ar-dec');

  function gcd(a, b) { return b ? gcd(b, a % b) : a; }

  function run() {
    const wv = Math.round(parseFloat(w.value));
    const hv = Math.round(parseFloat(h.value));
    if (!wv || !hv || wv < 1 || hv < 1) { ratioEl.textContent = '—'; decEl.textContent = ''; return; }
    const g = gcd(wv, hv);
    ratioEl.textContent = `${wv / g} : ${hv / g}`;
    decEl.textContent = (wv / hv).toFixed(4);
  }

  [w, h].forEach((el) => el.addEventListener('input', run));
  run();
})();
