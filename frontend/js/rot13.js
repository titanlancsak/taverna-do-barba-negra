/* ROT13 — cifra de rotação (auto-inversa). Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('r13-input');
  if (!inp) return;
  const out = document.getElementById('r13-output');
  const statusEl = document.getElementById('r13-status');

  function rot13(s) {
    return s.replace(/[a-zA-Z]/g, (c) => {
      const base = c <= 'Z' ? 65 : 97;
      return String.fromCharCode((c.charCodeAt(0) - base + 13) % 26 + base);
    });
  }

  function run() { out.value = rot13(inp.value); }
  inp.addEventListener('input', run);
  document.getElementById('r13-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('r13-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();
