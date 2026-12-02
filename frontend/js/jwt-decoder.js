/* Decodificador de JWT — mostra header e payload. NÃO verifica a assinatura. */
(function () {
  const input = document.getElementById('jwt-input');
  if (!input) return;

  const header = document.getElementById('jwt-header');
  const payload = document.getElementById('jwt-payload');
  const statusEl = document.getElementById('jwt-status');

  function b64urlDecode(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    const bin = atob(s);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes); // UTF-8
  }

  function pretty(jsonStr) {
    try { return JSON.stringify(JSON.parse(jsonStr), null, 2); }
    catch (_) { return jsonStr; }
  }

  function fail() {
    statusEl.className = 'tool-status error';
    statusEl.textContent = '無効なトークンです';
  }

  function decode() {
    header.textContent = '';
    payload.textContent = '';
    statusEl.className = 'tool-status';
    statusEl.textContent = '';

    const parts = input.value.trim().split('.');
    if (parts.length < 2 || !parts[0] || !parts[1]) { fail(); return; }
    try {
      header.textContent = pretty(b64urlDecode(parts[0]));
      payload.textContent = pretty(b64urlDecode(parts[1]));
    } catch (_) {
      header.textContent = '';
      payload.textContent = '';
      fail();
    }
  }

  document.getElementById('jwt-decode').addEventListener('click', decode);
  document.getElementById('jwt-clear').addEventListener('click', () => {
    input.value = '';
    header.textContent = '';
    payload.textContent = '';
    statusEl.textContent = '';
    statusEl.className = 'tool-status';
  });
})();
