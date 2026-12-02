/* Imagem → Base64 (data URI). Client-side (FileReader). */
(function () {
  const file = document.getElementById('ib-file');
  if (!file) return;

  const preview = document.getElementById('ib-preview');
  const out = document.getElementById('ib-output');
  const statusEl = document.getElementById('ib-status');

  file.addEventListener('change', () => {
    const f = file.files && file.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      out.value = reader.result;
      preview.innerHTML = `<img src="${reader.result}" alt="preview">`;
      statusEl.className = 'tool-status';
      statusEl.textContent = '';
    };
    reader.readAsDataURL(f);
  });

  document.getElementById('ib-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });
})();
