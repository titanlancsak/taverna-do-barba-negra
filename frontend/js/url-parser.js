/* Parser de URL → partes (JSON). Usa a API URL. Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('up-input');
  if (!inp) return;
  const out = document.getElementById('up-output');
  const statusEl = document.getElementById('up-status');

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const s = inp.value.trim();
    if (!s) { out.value = ''; return; }
    let u;
    try { u = new URL(s); }
    catch (_) { out.value = ''; statusEl.className = 'tool-status error'; statusEl.textContent = '無効な入力です'; return; }
    const params = {};
    u.searchParams.forEach((v, k) => { params[k] = (k in params) ? [].concat(params[k], v) : v; });
    out.value = JSON.stringify({
      protocol: u.protocol, host: u.host, hostname: u.hostname, port: u.port,
      pathname: u.pathname, search: u.search, hash: u.hash, params,
    }, null, 2);
  }

  inp.addEventListener('input', run);
  document.getElementById('up-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('up-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();
