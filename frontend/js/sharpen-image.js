/* Nitidez — kernel de convolução mesclado por intensidade. Canvas. */
(function () {
  const file = document.getElementById('sh-file');
  if (!file) return;
  const canvas = document.getElementById('sh-canvas');
  const dl = document.getElementById('sh-download');
  const str = document.getElementById('sh-strength');
  const strVal = document.getElementById('sh-strength-val');
  const ctx = canvas.getContext('2d');
  let img = null;

  function convolve(src, w, h) {
    const k = [0, -1, 0, -1, 5, -1, 0, -1, 0];
    const out = new Uint8ClampedArray(src.length);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        for (let c = 0; c < 3; c++) {
          let sum = 0, ki = 0;
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              const px = Math.min(w - 1, Math.max(0, x + dx));
              const py = Math.min(h - 1, Math.max(0, y + dy));
              sum += src[(py * w + px) * 4 + c] * k[ki++];
            }
          }
          out[(y * w + x) * 4 + c] = sum;
        }
        out[(y * w + x) * 4 + 3] = src[(y * w + x) * 4 + 3];
      }
    }
    return out;
  }
  function render() {
    if (!img) return;
    const amt = (parseInt(str.value, 10) || 0) / 100;
    strVal.textContent = (parseInt(str.value, 10) || 0) + '%';
    const w = canvas.width = img.naturalWidth, h = canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, w, h), p = d.data;
    const sharp = convolve(p, w, h);
    for (let i = 0; i < p.length; i += 4) {
      p[i] = p[i] + (sharp[i] - p[i]) * amt;
      p[i + 1] = p[i + 1] + (sharp[i + 1] - p[i + 1]) * amt;
      p[i + 2] = p[i + 2] + (sharp[i + 2] - p[i + 2]) * amt;
    }
    ctx.putImageData(d, 0, 0);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  str.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'sharpened.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
