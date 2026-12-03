/* Filtro sépia — canvas, client-side. */
(function () {
  const file = document.getElementById('sp-file');
  if (!file) return;
  const canvas = document.getElementById('sp-canvas');
  const dl = document.getElementById('sp-download');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, canvas.width, canvas.height), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      const r = p[i], g = p[i + 1], b = p[i + 2];
      p[i] = Math.min(255, 0.393 * r + 0.769 * g + 0.189 * b);
      p[i + 1] = Math.min(255, 0.349 * r + 0.686 * g + 0.168 * b);
      p[i + 2] = Math.min(255, 0.272 * r + 0.534 * g + 0.131 * b);
    }
    ctx.putImageData(d, 0, 0);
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
      a.href = u; a.download = 'sepia.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
