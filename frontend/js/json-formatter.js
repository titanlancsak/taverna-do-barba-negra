/* JSON formatter / validator — client-side. */
(function () {
  const input = document.getElementById('json-input');
  if (!input) return;

  const output = document.getElementById('json-output');
  const status = document.getElementById('status-message');

  function process(indent) {
    const raw = input.value.trim();
    if (!raw) { output.value = ''; status.textContent = ''; return; }
    try {
      const obj = JSON.parse(raw);
      output.value = JSON.stringify(obj, null, indent);
      status.textContent = '有効なJSONです ✓';
      status.style.color = 'var(--accent)';
    } catch (err) {
      output.value = '';
      status.textContent = '無効なJSONです';
      status.style.color = 'var(--danger)';
    }
  }

  document.getElementById('json-format').addEventListener('click', () => process(2));
  document.getElementById('json-minify').addEventListener('click', () => process(0));
  document.getElementById('json-clear').addEventListener('click', () => {
    input.value = ''; output.value = ''; status.textContent = '';
  });
  document.getElementById('json-copy').addEventListener('click', () => {
    if (!output.value) return;
    navigator.clipboard.writeText(output.value).then(() => {
      status.textContent = 'コピーしました';
      status.style.color = 'var(--accent)';
      setTimeout(() => { status.textContent = ''; }, 1500);
    });
  });
})();
