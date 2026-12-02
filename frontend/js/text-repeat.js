/* Repetir texto N vezes com separador. Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('tr-input');
  if (!inp) return;
  const count = document.getElementById('tr-count');
  const sep = document.getElementById('tr-sep');
  const out = document.getElementById('tr-output');
  const statusEl = document.getElementById('tr-status');

  function run() {
    const n = Math.min(10000, Math.max(1, parseInt(count.value, 10) || 1));
    const s = sep.value === '' ? '\n' : sep.value;
    out.value = Array(n).fill(inp.value).join(s);
  }
  [inp, count, sep].forEach((el) => el.addEventListener('input', run));
  document.getElementById('tr-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('tr-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();
