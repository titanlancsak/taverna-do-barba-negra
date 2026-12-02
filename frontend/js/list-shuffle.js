/* Embaralhar linhas (Fisher-Yates com crypto). Client-side. */
(function () {
  const inp = document.getElementById('ls-input');
  if (!inp) return;
  const out = document.getElementById('ls-output');
  const statusEl = document.getElementById('ls-status');

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const u = new Uint32Array(1);
      crypto.getRandomValues(u);
      const j = u[0] % (i + 1);
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function run() {
    const lines = inp.value.split('\n').filter((l) => l.trim() !== '');
    out.value = shuffle(lines.slice()).join('\n');
    statusEl.className = 'tool-status'; statusEl.textContent = '';
  }

  document.getElementById('ls-shuffle').addEventListener('click', run);
  document.getElementById('ls-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  document.getElementById('ls-clear').addEventListener('click', () => { inp.value = ''; out.value = ''; statusEl.textContent = ''; statusEl.className = 'tool-status'; });
})();
