/* Ordena as chaves de um JSON (recursivo), mantendo arrays. Client-side. */
(function () {
  const inp = document.getElementById('jk-input');
  if (!inp) return;
  const out = document.getElementById('jk-output');
  const statusEl = document.getElementById('jk-status');

  function sortRec(v) {
    if (Array.isArray(v)) return v.map(sortRec);
    if (v && typeof v === 'object') {
      const o = {};
      Object.keys(v).sort().forEach((k) => { o[k] = sortRec(v[k]); });
      return o;
    }
    return v;
  }

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const s = inp.value.trim();
    if (!s) { out.value = ''; return; }
    try { out.value = JSON.stringify(sortRec(JSON.parse(s)), null, 2); }
    catch (_) { out.value = ''; statusEl.className = 'tool-status error'; statusEl.textContent = '無効なJSONです'; }
  }

  inp.addEventListener('input', run);
  document.getElementById('jk-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('jk-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();
