/* Remove acentos/diacríticos do texto. Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('ra-input');
  if (!inp) return;
  const out = document.getElementById('ra-output');
  const statusEl = document.getElementById('ra-status');

  function run() { out.value = inp.value.normalize('NFKD').replace(/[̀-ͯ]/g, ''); }
  inp.addEventListener('input', run);
  document.getElementById('ra-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('ra-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();
