/* Gerador de PIN — PINs numéricos aleatórios seguros. Client-side. */
(function () {
  const lenEl = document.getElementById('pin-len');
  if (!lenEl) return;
  const lenVal = document.getElementById('pin-len-val');
  const countEl = document.getElementById('pin-count');
  const out = document.getElementById('pin-out');
  const gen = document.getElementById('pin-gen');
  const copy = document.getElementById('pin-copy');
  const status = document.getElementById('pin-status');

  function onePin(len) {
    const buf = new Uint32Array(len);
    crypto.getRandomValues(buf);
    let s = '';
    for (let i = 0; i < len; i++) s += (buf[i] % 10).toString();
    return s;
  }
  function render() {
    const len = Math.max(3, Math.min(16, parseInt(lenEl.value, 10) || 4));
    const count = Math.max(1, Math.min(50, parseInt(countEl.value, 10) || 1));
    lenVal.textContent = len + '';
    const pins = []; for (let i = 0; i < count; i++) pins.push(onePin(len));
    out.value = pins.join('\n');
  }
  [lenEl, countEl].forEach((e) => e.addEventListener('input', render));
  gen.addEventListener('click', render);
  copy.addEventListener('click', () => navigator.clipboard.writeText(out.value || '').then(() => { status.textContent = 'コピーしました'; }));
  render();
})();
