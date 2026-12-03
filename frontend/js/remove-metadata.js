/* Remover metadados — recodifica via canvas, removendo EXIF/GPS. Client-side. */
(function () {
  const file = document.getElementById('rm-file');
  if (!file) return;
  const canvas = document.getElementById('rm-canvas');
  const dl = document.getElementById('rm-download');
  const fmt = document.getElementById('rm-fmt');
  const status = document.getElementById('rm-status');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    status.textContent = '';
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  fmt.addEventListener('change', () => { if (img) dl.disabled = false; });
  dl.addEventListener('click', () => {
    const type = fmt.value === 'jpg' ? 'image/jpeg' : 'image/png';
    const q = fmt.value === 'jpg' ? 0.92 : undefined;
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'clean.' + (fmt.value === 'jpg' ? 'jpg' : 'png'); a.click();
      URL.revokeObjectURL(u);
      status.textContent = 'EXIF/GPSを除去しました';
    }, type, q);
  });
})();
