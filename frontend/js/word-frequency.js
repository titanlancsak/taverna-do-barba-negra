/* Frequência de palavras — conta e ordena (desc). Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('wf-input');
  if (!inp) return;
  const out = document.getElementById('wf-output');
  const statusEl = document.getElementById('wf-status');

  function run() {
    const words = inp.value.toLowerCase().match(/[\p{L}\p{N}']+/gu) || [];
    const counts = new Map();
    words.forEach((w) => counts.set(w, (counts.get(w) || 0) + 1));
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    out.value = sorted.map(([w, n]) => `${n}\t${w}`).join('\n');
    statusEl.className = 'tool-status';
    statusEl.innerHTML = '<span>' + counts.size + '</span> <span>件</span>';
  }
  inp.addEventListener('input', run);
  document.getElementById('wf-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('wf-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();
