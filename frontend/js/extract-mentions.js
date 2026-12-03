/* Extrair menções — coleta @menções do texto, sem duplicatas. Client-side. */
(function () {
  const input = document.getElementById('ems-in');
  if (!input) return;
  const out = document.getElementById('ems-out');
  const copy = document.getElementById('ems-copy');
  const status = document.getElementById('ems-status');
  function render() {
    const m = (input.value || '').match(/@[\p{L}\p{N}_.]+/gu) || [];
    const seen = {}; const tags = [];
    m.forEach((t) => { const k = t.toLowerCase(); if (!seen[k]) { seen[k] = 1; tags.push(t); } });
    out.value = tags.join(' ');
    status.textContent = tags.length ? String(tags.length) : '';
  }
  input.addEventListener('input', render);
  copy.addEventListener('click', () => navigator.clipboard.writeText(out.value || '').then(() => { status.textContent = 'コピーしました'; }));
  render();
})();
