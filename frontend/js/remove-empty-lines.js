/* Remover linhas vazias (ou só com espaços). Client-side. */
(function () {
  const inp = document.getElementById('el-input');
  if (!inp) return;

  const out = document.getElementById('el-output');
  const statusEl = document.getElementById('el-status');

  function run() {
    const lines = inp.value.split('\n');
    const kept = lines.filter((l) => l.trim() !== '');
    out.value = kept.join('\n');
    statusEl.className = 'tool-status';
    statusEl.innerHTML = '<span>' + (lines.length - kept.length) + '</span> <span>削除済み</span>';
  }

  inp.addEventListener('input', run);
  document.getElementById('el-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });
  document.getElementById('el-clear').addEventListener('click', () => {
    inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status';
  });
})();
