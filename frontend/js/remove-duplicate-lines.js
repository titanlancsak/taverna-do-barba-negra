/* Remover linhas duplicadas — mantém a primeira ocorrência, na ordem. */
(function () {
  const inp = document.getElementById('dl-input');
  if (!inp) return;

  const out = document.getElementById('dl-output');
  const statusEl = document.getElementById('dl-status');

  function run() {
    const seen = new Set();
    const kept = [];
    let removed = 0;
    inp.value.split('\n').forEach((line) => {
      if (seen.has(line)) { removed++; return; }
      seen.add(line);
      kept.push(line);
    });
    out.value = kept.join('\n');
    statusEl.className = 'tool-status';
    statusEl.innerHTML = '<span>' + removed + '</span> <span>削除済み</span>';
  }

  inp.addEventListener('input', run);
  document.getElementById('dl-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });
  document.getElementById('dl-clear').addEventListener('click', () => {
    inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status';
  });
})();
