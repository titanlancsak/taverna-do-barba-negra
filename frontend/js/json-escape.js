/* Escapar / desescapar texto para string JSON. Client-side. */
(function () {
  const inp = document.getElementById('je-input');
  if (!inp) return;
  const out = document.getElementById('je-output');
  const statusEl = document.getElementById('je-status');

  function clearStatus() { statusEl.className = 'tool-status'; statusEl.textContent = ''; }

  document.getElementById('je-escape').addEventListener('click', () => {
    clearStatus();
    out.value = JSON.stringify(inp.value);
  });

  document.getElementById('je-unescape').addEventListener('click', () => {
    clearStatus();
    let s = inp.value.trim();
    if (!s) { out.value = ''; return; }
    try { out.value = JSON.parse(s[0] === '"' ? s : '"' + s + '"'); }
    catch (_) { out.value = ''; statusEl.className = 'tool-status error'; statusEl.textContent = '無効な入力です'; }
  });

  document.getElementById('je-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('je-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; clearStatus(); });
})();
