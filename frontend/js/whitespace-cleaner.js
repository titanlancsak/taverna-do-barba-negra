/* Limpeza de espaços — trim por linha, colapsa espaços, remove linhas vazias. */
(function () {
  const inp = document.getElementById('ws-input');
  if (!inp) return;
  const trim = document.getElementById('ws-trim');
  const collapse = document.getElementById('ws-collapse');
  const blank = document.getElementById('ws-blank');
  const out = document.getElementById('ws-output');
  const statusEl = document.getElementById('ws-status');

  function run() {
    let lines = inp.value.split('\n');
    if (collapse.checked) lines = lines.map((l) => l.replace(/[ \t]+/g, ' '));
    if (trim.checked) lines = lines.map((l) => l.trim());
    if (blank.checked) lines = lines.filter((l) => l.trim() !== '');
    out.value = lines.join('\n');
  }
  [inp, trim, collapse, blank].forEach((el) => el.addEventListener('input', run));
  document.getElementById('ws-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('ws-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();
