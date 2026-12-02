/* JSON (array de objetos) → CSV. Client-side. */
(function () {
  const inp = document.getElementById('jc-input');
  if (!inp) return;

  const out = document.getElementById('jc-output');
  const statusEl = document.getElementById('jc-status');

  function esc(v) {
    if (v == null) return '';
    const s = typeof v === 'object' ? JSON.stringify(v) : String(v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const raw = inp.value.trim();
    if (!raw) { out.value = ''; return; }
    let data;
    try { data = JSON.parse(raw); }
    catch (_) { out.value = ''; statusEl.className = 'tool-status error'; statusEl.textContent = '無効なJSONです'; return; }
    if (!Array.isArray(data)) data = [data];

    const keys = []; const seen = new Set();
    data.forEach((o) => {
      if (o && typeof o === 'object' && !Array.isArray(o)) {
        Object.keys(o).forEach((k) => { if (!seen.has(k)) { seen.add(k); keys.push(k); } });
      }
    });
    if (!keys.length) { out.value = data.map(esc).join('\n'); return; }

    const lines = [keys.map(esc).join(',')];
    data.forEach((o) => { lines.push(keys.map((k) => esc(o ? o[k] : '')).join(',')); });
    out.value = lines.join('\n');
  }

  inp.addEventListener('input', run);
  document.getElementById('jc-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('jc-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();
