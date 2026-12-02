/* JSON (objeto) → query string. Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('jq-input');
  if (!inp) return;
  const out = document.getElementById('jq-output');
  const statusEl = document.getElementById('jq-status');

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const s = inp.value.trim();
    if (!s) { out.value = ''; return; }
    let obj;
    try { obj = JSON.parse(s); }
    catch (_) { out.value = ''; statusEl.className = 'tool-status error'; statusEl.textContent = '無効なJSONです'; return; }
    if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) { out.value = ''; statusEl.className = 'tool-status error'; statusEl.textContent = '無効なJSONです'; return; }
    const params = new URLSearchParams();
    for (const k in obj) {
      const v = obj[k];
      if (Array.isArray(v)) v.forEach((x) => params.append(k, typeof x === 'object' ? JSON.stringify(x) : x));
      else if (v !== null && typeof v === 'object') params.append(k, JSON.stringify(v));
      else params.append(k, v == null ? '' : v);
    }
    out.value = params.toString();
  }

  inp.addEventListener('input', run);
  document.getElementById('jq-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('jq-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();
