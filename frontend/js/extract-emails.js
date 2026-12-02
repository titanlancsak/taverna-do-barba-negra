/* Extrair endereços de e-mail de um texto. Client-side. */
(function () {
  const inp = document.getElementById('em-input');
  if (!inp) return;

  const out = document.getElementById('em-output');
  const statusEl = document.getElementById('em-status');
  const re = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

  function run() {
    const m = inp.value.match(re) || [];
    out.value = m.join('\n');
    statusEl.className = 'tool-status';
    statusEl.innerHTML = '<span>' + m.length + '</span> <span>件</span>';
  }

  inp.addEventListener('input', run);
  document.getElementById('em-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });
  document.getElementById('em-clear').addEventListener('click', () => {
    inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status';
  });
})();
