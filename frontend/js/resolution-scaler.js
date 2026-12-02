/* Escalonador de resolução — mantém a proporção. Client-side, ao vivo. */
(function () {
  const w = document.getElementById('re-w');
  if (!w) return;
  const h = document.getElementById('re-h');
  const nw = document.getElementById('re-nw');
  const out = document.getElementById('re-out');

  function run() {
    const wv = parseFloat(w.value), hv = parseFloat(h.value), nwv = parseFloat(nw.value);
    if (!(wv > 0) || !(hv > 0) || !(nwv > 0)) { out.textContent = '—'; return; }
    const nh = Math.round(hv * nwv / wv);
    out.textContent = Math.round(nwv) + ' × ' + nh;
  }
  [w, h, nw].forEach((el) => el.addEventListener('input', run));
  run();
})();
