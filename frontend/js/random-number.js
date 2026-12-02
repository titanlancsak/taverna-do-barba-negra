/* Gerador de números aleatórios (crypto). Client-side. */
(function () {
  const minEl = document.getElementById('rn-min');
  if (!minEl) return;
  const maxEl = document.getElementById('rn-max');
  const countEl = document.getElementById('rn-count');
  const uniqueEl = document.getElementById('rn-unique');
  const out = document.getElementById('rn-output');
  const statusEl = document.getElementById('rn-status');

  function randInt(min, max) {
    const range = max - min + 1;
    const u = new Uint32Array(1);
    crypto.getRandomValues(u);
    return min + (u[0] % range);
  }

  function gen() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    let min = parseInt(minEl.value, 10), max = parseInt(maxEl.value, 10);
    if (!Number.isFinite(min) || !Number.isFinite(max)) { out.value = ''; return; }
    if (min > max) { const t = min; min = max; max = t; }
    let count = Math.min(10000, Math.max(1, parseInt(countEl.value, 10) || 1));
    const range = max - min + 1;
    const nums = [];
    if (uniqueEl.checked) {
      if (count > range) { count = range; countEl.value = range; }
      const set = new Set();
      while (set.size < count) set.add(randInt(min, max));
      nums.push(...set);
    } else {
      for (let i = 0; i < count; i++) nums.push(randInt(min, max));
    }
    out.value = nums.join('\n');
  }

  [minEl, maxEl, countEl, uniqueEl].forEach((el) => el.addEventListener('input', gen));
  document.getElementById('rn-gen').addEventListener('click', gen);
  document.getElementById('rn-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  gen();
})();
