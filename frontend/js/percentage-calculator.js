/* Calculadora de porcentagem — 3 cálculos comuns. Client-side, ao vivo. */
(function () {
  const root = document.getElementById('pc-root');
  if (!root) return;

  function num(id) { return parseFloat(document.getElementById(id).value); }
  function set(id, v) { document.getElementById(id).textContent = isFinite(v) ? (Math.round(v * 10000) / 10000) : '—'; }

  function run() {
    // B% de A
    set('pc-r1', (num('pc-a1') * num('pc-b1')) / 100);
    // A é quantos % de B
    set('pc-r2', (num('pc-a2') / num('pc-b2')) * 100);
    // variação de A para B
    set('pc-r3', ((num('pc-b3') - num('pc-a3')) / num('pc-a3')) * 100);
  }

  root.addEventListener('input', run);
  run();
})();
