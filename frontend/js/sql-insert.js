/* CSV → INSERT SQL. Primeira linha = colunas. Client-side. */
(function () {
  const inp = document.getElementById('sq-input');
  if (!inp) return;

  const tableEl = document.getElementById('sq-table');
  const out = document.getElementById('sq-output');
  const statusEl = document.getElementById('sq-status');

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

  function val(v) {
    if (v == null || v === '') return 'NULL';
    if (/^-?\d+(\.\d+)?$/.test(v)) return v;
    return "'" + String(v).replace(/'/g, "''") + "'";
  }

  function run() {
    const rows = parseCSV(inp.value.replace(/\n+$/, ''));
    if (rows.length < 2) { out.value = ''; return; }
    const table = (tableEl.value.trim() || 'my_table');
    const cols = rows[0];
    const stmts = rows.slice(1).map((r) =>
      `INSERT INTO ${table} (${cols.join(', ')}) VALUES (${cols.map((_, i) => val(r[i] != null ? r[i] : '')).join(', ')});`);
    out.value = stmts.join('\n');
    statusEl.textContent = '';
  }

  [inp, tableEl].forEach((el) => el.addEventListener('input', run));
  document.getElementById('sq-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('sq-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();
