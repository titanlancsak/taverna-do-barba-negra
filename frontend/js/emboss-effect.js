/* Relevo (emboss) — kernel direcional + viés 128, em cinza. Canvas. */
(function () {
  const file = document.getElementById('em-file');
  if (!file) return;
  const canvas = document.getElementById('em-canvas');
  const dl = document.getElementById('em-download');
  const ctx = canvas.getContext('2d');
  let img = null;
  const K = [-2, -1, 0, -1, 1, 1, 0, 1, 2];

  function render() {
    if (!img) return;
    const w = canvas.width = img.naturalWidth, h = canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, w, h), p = d.data;
    const out = new Uint8ClampedArray(p.length);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let sum = 0, ki = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const px = Math.min(w - 1, Math.max(0, x + dx));
            const py = Math.min(h - 1, Math.max(0, y + dy));
            const i = (py * w + px) * 4;
            sum += (0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]) * K[ki++];
          }
        }
        const v = sum + 128, o = (y * w + x) * 4;
        out[o] = out[o + 1] = out[o + 2] = v; out[o + 3] = p[o + 3];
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
      a.href = u; a.download = 'emboss.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
