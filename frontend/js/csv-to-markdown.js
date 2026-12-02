/* CSV → tabela Markdown. Primeira linha = cabeçalho. Client-side. */
(function () {
  const inp = document.getElementById('cm-input');
  if (!inp) return;

  const out = document.getElementById('cm-output');
  const statusEl = document.getElementById('cm-status');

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

  function cell(s) { return String(s).replace(/\|/g, '\\|').replace(/\n/g, ' '); }

  function run() {
    const rows = parseCSV(inp.value.replace(/\n+$/, ''));
    if (!rows.length || (rows.length === 1 && rows[0].length === 1 && rows[0][0] === '')) { out.value = ''; return; }
    const cols = Math.max(...rows.map((r) => r.length));
    const pad = (r) => { const a = r.slice(); while (a.length < cols) a.push(''); return a; };
    const head = pad(rows[0]);
    const lines = [];
    lines.push('| ' + head.map(cell).join(' | ') + ' |');
    lines.push('| ' + head.map(() => '---').join(' | ') + ' |');
    rows.slice(1).forEach((r) => { lines.push('| ' + pad(r).map(cell).join(' | ') + ' |'); });
    out.value = lines.join('\n');
    statusEl.textContent = '';
  }

  inp.addEventListener('input', run);
  document.getElementById('cm-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('cm-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();
