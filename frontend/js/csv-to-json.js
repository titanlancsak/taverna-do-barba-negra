/* CSV → JSON. Parser próprio (aspas, vírgulas e quebras dentro de campos). */
(function () {
  const inp = document.getElementById('cj-input');
  if (!inp) return;

  const out = document.getElementById('cj-output');
  const header = document.getElementById('cj-header');
  const statusEl = document.getElementById('cj-status');

  function parseCSV(text) {
    const rows = []; let row = []; let field = ''; let i = 0; let inQ = false;
    while (i < text.length) {
      const c = text[i];
      if (inQ) {
        if (c === '"') { if (text[i + 1] === '"') { field += '"'; i += 2; continue; } inQ = false; i++; continue; }
        field += c; i++; continue;
      }
      if (c === '"') { inQ = true; i++; continue; }
      if (c === ',') { row.push(field); field = ''; i++; continue; }
      if (c === '\r') { i++; continue; }
      if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; i++; continue; }
      field += c; i++;
    }
    if (field !== '' || row.length) { row.push(field); rows.push(row); }
    return rows;
  }

  function coerce(v) {
    if (v === '') return '';
    if (v === 'true') return true;
    if (v === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
    return v;
  }

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const rows = parseCSV(inp.value.replace(/\n+$/, ''));
    if (!rows.length || (rows.length === 1 && rows[0].length === 1 && rows[0][0] === '')) { out.value = ''; return; }
    let result;
    if (header.checked) {
      const keys = rows[0];
      result = rows.slice(1).map((r) => {
        const o = {};
        keys.forEach((k, idx) => { o[k] = coerce(r[idx] != null ? r[idx] : ''); });
        return o;
      });
    } else {
      result = rows.map((r) => r.map(coerce));
    }
    out.value = JSON.stringify(result, null, 2);
  }

  [inp, header].forEach((el) => el.addEventListener('input', run));
  document.getElementById('cj-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('cj-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();
