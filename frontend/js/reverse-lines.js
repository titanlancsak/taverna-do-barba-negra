/* Inverter a ordem das linhas. Client-side. */
(function () {
  const inp = document.getElementById('rl-input');
  if (!inp) return;

  const out = document.getElementById('rl-output');
  const statusEl = document.getElementById('rl-status');

  function run() {
    out.value = inp.value.split('\n').reverse().join('\n');
  }

  inp.addEventListener('input', run);
  document.getElementById('rl-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });
  document.getElementById('rl-clear').addEventListener('click', () => {
    inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status';
  });
})();
