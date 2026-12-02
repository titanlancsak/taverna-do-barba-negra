/* Calculadora de fatorial (BigInt, exato). Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('fa-input');
  if (!inp) return;
  const out = document.getElementById('fa-output');
  const statusEl = document.getElementById('fa-status');

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const n = parseInt(inp.value, 10);
    if (!Number.isInteger(n) || n < 0) { out.value = ''; return; }
    if (n > 2000) { out.value = ''; statusEl.className = 'tool-status error'; statusEl.textContent = '無効な入力です'; return; }
    let r = 1n;
    for (let i = 2n; i <= BigInt(n); i++) r *= i;
    out.value = r.toString();
  }
  inp.addEventListener('input', run);
  document.getElementById('fa-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  run();
})();
