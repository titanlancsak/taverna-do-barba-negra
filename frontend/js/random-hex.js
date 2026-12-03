/* Hex aleatório seguro — crypto.getRandomValues. Client-side. */
(function () {
  const lenEl = document.getElementById('rh-len');
  if (!lenEl) return;
  const lenVal = document.getElementById('rh-len-val');
  const out = document.getElementById('rh-out');
  const gen = document.getElementById('rh-gen');
  const copy = document.getElementById('rh-copy');
  const status = document.getElementById('rh-status');

  function render() {
    const n = Math.max(1, parseInt(lenEl.value, 10) || 16);
    lenVal.textContent = n + ' bytes';
    const bytes = new Uint8Array(n);
    crypto.getRandomValues(bytes);
    out.value = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  lenEl.addEventListener('input', render);
  gen.addEventListener('click', render);
  copy.addEventListener('click', () => navigator.clipboard.writeText(out.value || '').then(() => { status.textContent = 'コピーしました'; }));
  render();
})();
