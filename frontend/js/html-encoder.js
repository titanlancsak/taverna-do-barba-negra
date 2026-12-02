/* Conversor de entidades HTML — escapa/desescapa caracteres especiais. */
(function () {
  const input = document.getElementById('html-input');
  if (!input) return;

  const out = document.getElementById('html-output');
  const statusEl = document.getElementById('html-status');

  function encode(s) {
    return s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Desescapa via <textarea> destacada: o browser resolve as entidades
  // sem executar nada (textarea.innerHTML não roda scripts).
  function decode(s) {
    const t = document.createElement('textarea');
    t.innerHTML = s;
    return t.value;
  }

  function clearStatus() { statusEl.className = 'tool-status'; statusEl.textContent = ''; }

  document.getElementById('html-encode').addEventListener('click', () => {
    clearStatus();
    out.value = encode(input.value);
  });

  document.getElementById('html-decode').addEventListener('click', () => {
    clearStatus();
    out.value = decode(input.value);
  });

  document.getElementById('html-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });

  document.getElementById('html-clear').addEventListener('click', () => {
    input.value = ''; out.value = ''; clearStatus();
  });
})();
