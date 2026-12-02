/* JSON aninhado → chaves planas em dot-notation. Client-side. */
(function () {
  const inp = document.getElementById('jf-input');
  if (!inp) return;
  const out = document.getElementById('jf-output');
  const statusEl = document.getElementById('jf-status');

  function flatten(obj, prefix, res) {
    if (obj !== null && typeof obj === 'object') {
      const keys = Array.isArray(obj) ? obj.map((_, i) => i) : Object.keys(obj);
      if (keys.length === 0) { res[prefix] = Array.isArray(obj) ? [] : {}; return res; }
      keys.forEach((k) => flatten(obj[k], prefix ? prefix + '.' + k : String(k), res));
    } else {
      res[prefix] = obj;
    }
    return res;
  }

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const s = inp.value.trim();
    if (!s) { out.value = ''; return; }
    try { out.value = JSON.stringify(flatten(JSON.parse(s), '', {}), null, 2); }
    catch (_) { out.value = ''; statusEl.className = 'tool-status error'; statusEl.textContent = '無効なJSONです'; }
  }

  inp.addEventListener('input', run);
  document.getElementById('jf-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('jf-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();
