/* WebP→JPG converter. Canvas, client-side. */
(function () {
  const file = document.getElementById('w2j-file');
  if (!file) return;
  const canvas = document.getElementById('w2j-canvas');
  const dl = document.getElementById('w2j-download');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'converted.jpg'; a.click(); URL.revokeObjectURL(u);
    }, 'image/jpeg', 0.92);
  });
})();
