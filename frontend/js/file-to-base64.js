/* Arquivo → Base64 (data URI). Client-side (FileReader). */
(function () {
  const file = document.getElementById('fb-file');
  if (!file) return;

  const out = document.getElementById('fb-output');
  const statusEl = document.getElementById('fb-status');

  file.addEventListener('change', () => {
    const f = file.files && file.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      out.value = reader.result;
      statusEl.className = 'tool-status'; statusEl.textContent = '';
    };
    reader.readAsDataURL(f);
  });

  document.getElementById('fb-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => {
      statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました';
    });
  });
})();
