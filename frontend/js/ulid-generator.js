/* Gerador de ULID (timestamp + aleatório, ordenável). Client-side. */
(function () {
  const countEl = document.getElementById('ul-count');
  if (!countEl) return;
  const out = document.getElementById('ul-output');
  const statusEl = document.getElementById('ul-status');
  const ENC = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'; // Crockford base32

  function ulid() {
    let t = Date.now();
    let time = '';
    for (let i = 0; i < 10; i++) { time = ENC[t % 32] + time; t = Math.floor(t / 32); }
    const rnd = crypto.getRandomValues(new Uint8Array(16));
    let r = '';
    for (let i = 0; i < 16; i++) r += ENC[rnd[i] % 32];
    return time + r;
  }

  function gen() {
    const n = Math.min(100, Math.max(1, parseInt(countEl.value, 10) || 1));
    countEl.value = n;
    const ids = [];
    for (let i = 0; i < n; i++) ids.push(ulid());
    out.value = ids.join('\n');
    statusEl.className = 'tool-status'; statusEl.textContent = '';
  }

  countEl.addEventListener('input', gen);
  document.getElementById('ul-gen').addEventListener('click', gen);
  document.getElementById('ul-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  gen();
})();
