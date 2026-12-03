/* Meio-tom — retícula de pontos estilo quadrinho. Canvas, client-side. */
(function () {
  const file = document.getElementById('ht-file');
  if (!file) return;
  const canvas = document.getElementById('ht-canvas');
  const dl = document.getElementById('ht-download');
  const sz = document.getElementById('ht-size');
  const szVal = document.getElementById('ht-size-val');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const cell = Math.max(3, parseInt(sz.value, 10) || 6);
    szVal.textContent = cell + 'px';
    const w = canvas.width = img.naturalWidth, h = canvas.height = img.naturalHeight;
    // amostra em canvas auxiliar
    const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h;
    const tx = tmp.getContext('2d'); tx.drawImage(img, 0, 0);
    const p = tx.getImageData(0, 0, w, h).data;
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#000000';
    const max = cell / 2 * 1.4;
    for (let y = 0; y < h; y += cell) {
      for (let x = 0; x < w; x += cell) {
        const i = (Math.min(h - 1, y + (cell >> 1)) * w + Math.min(w - 1, x + (cell >> 1))) * 4;
        const lum = (0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]) / 255;
        const r = (1 - lum) * max;
        if (r > 0.3) { ctx.beginPath(); ctx.arc(x + cell / 2, y + cell / 2, r, 0, Math.PI * 2); ctx.fill(); }
      }
    }
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  sz.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'halftone.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
