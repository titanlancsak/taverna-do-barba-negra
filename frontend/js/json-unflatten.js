/* JSON plano (dot-notation) → estrutura aninhada. Client-side. */
(function () {
  const inp = document.getElementById('ju-input');
  if (!inp) return;
  const out = document.getElementById('ju-output');
  const statusEl = document.getElementById('ju-status');

  function unflatten(flat) {
    const result = {};
    for (const key in flat) {
      const parts = key.split('.');
      let cur = result;
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        if (i === parts.length - 1) { cur[p] = flat[key]; }
        else {
          if (!(p in cur)) cur[p] = /^\d+$/.test(parts[i + 1]) ? [] : {};
          cur = cur[p];
        }
      }
    }
    return result;
  }

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const s = inp.value.trim();
    if (!s) { out.value = ''; return; }
    try {
      const obj = JSON.parse(s);
      if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('obj');
      out.value = JSON.stringify(unflatten(obj), null, 2);
    } catch (_) { out.value = ''; statusEl.className = 'tool-status error'; statusEl.textContent = '無効なJSONです'; }
  }

  inp.addEventListener('input', run);
  document.getElementById('ju-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('ju-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();
