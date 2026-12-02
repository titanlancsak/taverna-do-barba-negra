/* Gerador de endereço MAC aleatório (crypto). Client-side. */
(function () {
  const count = document.getElementById('mc-count');
  if (!count) return;
  const fmt = document.getElementById('mc-format');
  const out = document.getElementById('mc-output');
  const statusEl = document.getElementById('mc-status');

  function one(kind) {
    const b = crypto.getRandomValues(new Uint8Array(6));
    b[0] = (b[0] & 0xFE) | 0x02; // unicast + localmente administrado
    let hx = [...b].map((x) => x.toString(16).padStart(2, '0'));
    if (kind === 'cisco') {
      const j = hx.join('');
      return (j.slice(0, 4) + '.' + j.slice(4, 8) + '.' + j.slice(8, 12)).toUpperCase();
    }
    if (kind === 'none') return hx.join('').toUpperCase();
    return hx.join(kind === 'hyphen' ? '-' : ':');
  }

  function gen() {
    const n = Math.min(100, Math.max(1, parseInt(count.value, 10) || 1));
    count.value = n;
    const lines = [];
    for (let i = 0; i < n; i++) lines.push(one(fmt.value));
    out.value = lines.join('\n');
    statusEl.className = 'tool-status'; statusEl.textContent = '';
  }

  count.addEventListener('input', gen);
  fmt.addEventListener('change', gen);
  document.getElementById('mc-gen').addEventListener('click', gen);
  document.getElementById('mc-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  gen();
})();
