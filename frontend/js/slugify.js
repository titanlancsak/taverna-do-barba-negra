/* Gerador de slug para URLs. Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('sg-input');
  if (!inp) return;
  const out = document.getElementById('sg-output');
  const statusEl = document.getElementById('sg-status');

  function slug(s) {
    return s.normalize('NFKD').replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function run() { out.value = slug(inp.value); }
  inp.addEventListener('input', run);
  document.getElementById('sg-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('sg-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
  run();
})();
