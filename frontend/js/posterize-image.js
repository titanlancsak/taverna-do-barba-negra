/* Posterizar imagem — reduz níveis de cor. Canvas, client-side. */
(function () {
  const file = document.getElementById('po-file');
  if (!file) return;
  const canvas = document.getElementById('po-canvas');
  const dl = document.getElementById('po-download');
  const lv = document.getElementById('po-levels');
  const lvVal = document.getElementById('po-levels-val');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const levels = Math.max(2, parseInt(lv.value, 10) || 4);
    lvVal.textContent = levels;
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, canvas.width, canvas.height), p = d.data;
    const step = 255 / (levels - 1);
    for (let i = 0; i < p.length; i += 4) {
      p[i] = Math.round(Math.round(p[i] / step) * step);
      p[i + 1] = Math.round(Math.round(p[i + 1] / step) * step);
      p[i + 2] = Math.round(Math.round(p[i + 2] / step) * step);
    }
    ctx.putImageData(d, 0, 0);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  lv.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'posterized.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
