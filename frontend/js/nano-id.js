/* Gerador de Nano ID — IDs aleatórios URL-safe via crypto.getRandomValues. */
(function () {
  const sizeEl = document.getElementById('nano-size');
  if (!sizeEl) return;

  const countEl = document.getElementById('nano-count');
  const out = document.getElementById('nano-output');
  const statusEl = document.getElementById('nano-status');

  // Alfabeto padrão do nanoid (64 caracteres URL-safe).
  const ALPHABET = 'useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict';

  function nano(size) {
    const bytes = crypto.getRandomValues(new Uint8Array(size));
    let id = '';
    for (let i = 0; i < size; i++) id += ALPHABET[bytes[i] & 63];
    return id;
  }

  function clamp(v, min, max, def) {
    v = parseInt(v, 10);
    if (!Number.isFinite(v)) return def;
    return Math.min(max, Math.max(min, v));
  }

  function generate() {
    const size = clamp(sizeEl.value, 1, 256, 21);
    const count = clamp(countEl.value, 1, 100, 5);
    sizeEl.value = size;
    countEl.value = count;
    const ids = [];
    for (let i = 0; i < count; i++) ids.push(nano(size));
    out.value = ids.join('\n');
    statusEl.className = 'tool-status';
    statusEl.textContent = '';
  }

  document.getElementById('nano-gen').addEventListener('click', generate);
  document.getElementById('nano-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });

  generate(); // primeira leva ao abrir
})();
