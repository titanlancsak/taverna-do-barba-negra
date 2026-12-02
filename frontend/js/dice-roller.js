/* Rolador de dados — notação NdM(+K). Client-side (crypto). */
(function () {
  const inp = document.getElementById('dr-input');
  if (!inp) return;
  const rollsEl = document.getElementById('dr-rolls');
  const totalEl = document.getElementById('dr-total');
  const statusEl = document.getElementById('dr-status');

  function d(sides) { const u = new Uint32Array(1); crypto.getRandomValues(u); return 1 + (u[0] % sides); }

  function roll() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const m = inp.value.trim().match(/^(\d+)?d(\d+)([+-]\d+)?$/i);
    if (!m) { rollsEl.textContent = ''; totalEl.textContent = '—'; if (inp.value.trim()) { statusEl.className = 'tool-status error'; statusEl.textContent = '無効な入力です'; } return; }
    const n = Math.min(100, Math.max(1, parseInt(m[1] || '1', 10)));
    const sides = parseInt(m[2], 10);
    const mod = m[3] ? parseInt(m[3], 10) : 0;
    if (sides < 1) { statusEl.className = 'tool-status error'; statusEl.textContent = '無効な入力です'; return; }
    const rolls = [];
    for (let i = 0; i < n; i++) rolls.push(d(sides));
    const total = rolls.reduce((a, b) => a + b, 0) + mod;
    rollsEl.textContent = rolls.join(' + ') + (mod ? (mod > 0 ? ' + ' + mod : ' - ' + (-mod)) : '');
    totalEl.textContent = String(total);
  }

  inp.addEventListener('input', roll);
  document.getElementById('dr-roll').addEventListener('click', roll);
  roll();
})();
