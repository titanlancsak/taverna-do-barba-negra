/* Gerador de chave secreta — bytes aleatórios (crypto) em hex ou base64. */
(function () {
  const bytesEl = document.getElementById('sk-bytes');
  if (!bytesEl) return;

  const format = document.getElementById('sk-format');
  const out = document.getElementById('sk-output');
  const statusEl = document.getElementById('sk-status');

  function clamp(v, min, max, def) {
    v = parseInt(v, 10);
    if (!Number.isFinite(v)) return def;
    return Math.min(max, Math.max(min, v));
  }

  function generate() {
    const n = clamp(bytesEl.value, 1, 256, 32);
    bytesEl.value = n;
    const bytes = crypto.getRandomValues(new Uint8Array(n));
    let res;
    if (format.value === 'base64') {
      let bin = '';
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      res = btoa(bin);
    } else {
      res = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    }
    out.value = res;
    statusEl.className = 'tool-status';
    statusEl.textContent = '';
  }

  [bytesEl, format].forEach((el) => el.addEventListener('input', generate));
  document.getElementById('sk-gen').addEventListener('click', generate);
  document.getElementById('sk-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });
  generate();
})();
