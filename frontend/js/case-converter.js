/* Conversor de maiúsculas/minúsculas — client-side. */
(function () {
  const input = document.getElementById('case-input');
  if (!input) return;

  const output = document.getElementById('case-output');
  const status = document.getElementById('status-message');

  function convert(mode) {
    const t = input.value;
    if (mode === 'upper') output.value = t.toUpperCase();
    else if (mode === 'lower') output.value = t.toLowerCase();
    else if (mode === 'title') output.value = t.replace(/\b\w/g, (c) => c.toUpperCase());
  }

  document.querySelectorAll('[data-case]').forEach((b) => {
    b.addEventListener('click', () => convert(b.dataset.case));
  });
  document.getElementById('case-clear').addEventListener('click', () => {
    input.value = ''; output.value = '';
  });
  document.getElementById('case-copy').addEventListener('click', () => {
    if (!output.value) return;
    navigator.clipboard.writeText(output.value).then(() => {
      status.textContent = 'コピーしました';
      setTimeout(() => { status.textContent = ''; }, 1500);
    });
  });
})();
