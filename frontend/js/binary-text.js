/* Texto ⇄ binário (UTF-8, 8 bits por byte). Client-side. */
(function () {
  const inp = document.getElementById('bt-input');
  if (!inp) return;
  const out = document.getElementById('bt-output');
  const statusEl = document.getElementById('bt-status');

  function clearStatus() { statusEl.className = 'tool-status'; statusEl.textContent = ''; }

  document.getElementById('bt-encode').addEventListener('click', () => {
    clearStatus();
    const bytes = new TextEncoder().encode(inp.value);
    out.value = [...bytes].map((b) => b.toString(2).padStart(8, '0')).join(' ');
  });
  document.getElementById('bt-decode').addEventListener('click', () => {
    clearStatus();
    const bits = inp.value.replace(/[^01]/g, '');
    if (!bits) { out.value = ''; return; }
    if (bits.length % 8 !== 0) { out.value = ''; statusEl.className = 'tool-status error'; statusEl.textContent = '無効な入力です'; return; }
    const bytes = [];
    for (let i = 0; i < bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8), 2));
    try { out.value = new TextDecoder().decode(new Uint8Array(bytes)); }
    catch (_) { out.value = ''; statusEl.className = 'tool-status error'; statusEl.textContent = '無効な入力です'; }
  });
  document.getElementById('bt-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('bt-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; clearStatus(); });
})();
