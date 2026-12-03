/* Detecção de bordas — operador de Sobel em cinza. Canvas, client-side. */
(function () {
  const file = document.getElementById('ed-file');
  if (!file) return;
  const canvas = document.getElementById('ed-canvas');
  const dl = document.getElementById('ed-download');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const w = canvas.width = img.naturalWidth, h = canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, w, h), p = d.data;
    const g = new Float32Array(w * h);
    for (let i = 0, j = 0; i < p.length; i += 4, j++) g[j] = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2];
    const out = new Uint8ClampedArray(p.length);
    const gx = [-1, 0, 1, -2, 0, 2, -1, 0, 1], gy = [-1, -2, -1, 0, 0, 0, 1, 2, 1];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let sx = 0, sy = 0, ki = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const px = Math.min(w - 1, Math.max(0, x + dx));
            const py = Math.min(h - 1, Math.max(0, y + dy));
            const v = g[py * w + px];
            sx += v * gx[ki]; sy += v * gy[ki]; ki++;
          }
        }
        const mag = Math.sqrt(sx * sx + sy * sy), o = (y * w + x) * 4;
        out[o] = out[o + 1] = out[o + 2] = mag; out[o + 3] = 255;
      }
    }
    ctx.putImageData(new ImageData(out, w, h), 0, 0);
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
      a.href = u; a.download = 'edges.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
