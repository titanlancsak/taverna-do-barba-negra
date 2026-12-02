/* Codificador/decodificador de URL (encodeURIComponent) — client-side. */
(function () {
  const input = document.getElementById('url-input');
  if (!input) return;

  const out = document.getElementById('url-output');
  const statusEl = document.getElementById('url-status');

  function clearStatus() { statusEl.className = 'tool-status'; statusEl.textContent = ''; }

  document.getElementById('url-encode').addEventListener('click', () => {
    clearStatus();
    out.value = encodeURIComponent(input.value);
  });

  document.getElementById('url-decode').addEventListener('click', () => {
    clearStatus();
    try { out.value = decodeURIComponent(input.value.replace(/\+/g, ' ')); }
    catch (_) { statusEl.className = 'tool-status error'; statusEl.textContent = '無効な入力です'; }
  });

  document.getElementById('url-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });

  document.getElementById('url-clear').addEventListener('click', () => {
    input.value = ''; out.value = ''; clearStatus();
  });
})();
