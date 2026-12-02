/* Transpõe um CSV (troca linhas por colunas). Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('ct-input');
  if (!inp) return;
  const out = document.getElementById('ct-output');
  const statusEl = document.getElementById('ct-status');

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
  function esc(s) { return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }

  function run() {
    statusEl.textContent = '';
    const rows = parseCSV(inp.value.replace(/\n+$/, ''));
    if (!rows.length || (rows.length === 1 && rows[0].length === 1 && rows[0][0] === '')) { out.value = ''; return; }
    const cols = Math.max(...rows.map((r) => r.length));
    const t = [];
    for (let c = 0; c < cols; c++) t.push(rows.map((r) => r[c] != null ? r[c] : ''));
    out.value = t.map((r) => r.map(esc).join(',')).join('\n');
  }

  inp.addEventListener('input', run);
  document.getElementById('ct-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('ct-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();
