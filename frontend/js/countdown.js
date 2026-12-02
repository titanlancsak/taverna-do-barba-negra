/* Contagem regressiva até uma data/hora. Client-side, atualiza por segundo. */
(function () {
  const target = document.getElementById('cd-target');
  if (!target) return;
  const out = document.getElementById('cd-remaining');

  function tick() {
    if (!target.value) { out.textContent = '—'; return; }
    const t = new Date(target.value).getTime();
    if (isNaN(t)) { out.textContent = '—'; return; }
    let diff = Math.floor((t - Date.now()) / 1000);
    const past = diff < 0;
    diff = Math.abs(diff);
    const d = Math.floor(diff / 86400);
    const h = Math.floor((diff % 86400) / 3600);
    const m = Math.floor((diff % 3600) / 60);
    const s = diff % 60;
    const pad = (n) => String(n).padStart(2, '0');
    out.textContent = (past ? '-' : '') + d + 'd ' + pad(h) + ':' + pad(m) + ':' + pad(s);
  }

  target.addEventListener('input', tick);
  tick();
  setInterval(tick, 1000);
})();
