/* Visualizador de CSV — mostra o CSV como tabela. Client-side. */
(function () {
  const inp = document.getElementById('cv-input');
  if (!inp) return;

  const header = document.getElementById('cv-header');
  const table = document.getElementById('cv-table');
  const statusEl = document.getElementById('cv-status');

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

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function run() {
    const rows = parseCSV(inp.value.replace(/\n+$/, ''));
    if (!rows.length || (rows.length === 1 && rows[0].length === 1 && rows[0][0] === '')) { table.innerHTML = ''; statusEl.textContent = ''; return; }
    let html = '<table class="data-table">';
    let body = rows;
    if (header.checked) {
      html += '<thead><tr>' + rows[0].map((c) => `<th>${esc(c)}</th>`).join('') + '</tr></thead>';
      body = rows.slice(1);
    }
    html += '<tbody>' + body.map((r) => '<tr>' + r.map((c) => `<td>${esc(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table>';
    table.innerHTML = html;
    statusEl.className = 'tool-status';
    statusEl.innerHTML = '<span>' + body.length + '</span> <span>件</span>';
  }

  [inp, header].forEach((el) => el.addEventListener('input', run));
  run();
})();
