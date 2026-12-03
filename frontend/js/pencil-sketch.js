/* Foto → desenho a lápis — cinza + color-dodge com cinza invertido borrado. */
(function () {
  const file = document.getElementById('pe-file');
  if (!file) return;
  const canvas = document.getElementById('pe-canvas');
  const dl = document.getElementById('pe-download');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const w = canvas.width = img.naturalWidth, h = canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const base = ctx.getImageData(0, 0, w, h), bp = base.data;
    const gray = new Float32Array(w * h);
    for (let i = 0, j = 0; i < bp.length; i += 4, j++) gray[j] = 0.299 * bp[i] + 0.587 * bp[i + 1] + 0.114 * bp[i + 2];

    // canvas auxiliar: cinza invertido, borrado
    const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h;
    const tx = tmp.getContext('2d');
    const inv = new Uint8ClampedArray(bp.length);
    for (let j = 0; j < gray.length; j++) {
      const o = j * 4, v = 255 - gray[j];
      inv[o] = inv[o + 1] = inv[o + 2] = v; inv[o + 3] = 255;
    }
    tx.putImageData(new ImageData(inv, w, h), 0, 0);
    const r = Math.max(3, Math.round(Math.min(w, h) / 80));
    const tmp2 = document.createElement('canvas'); tmp2.width = w; tmp2.height = h;
    const t2 = tmp2.getContext('2d');
    t2.filter = 'blur(' + r + 'px)'; t2.drawImage(tmp, 0, 0); t2.filter = 'none';
    const blur = t2.getImageData(0, 0, w, h).data;

    const out = new Uint8ClampedArray(bp.length);
    for (let j = 0; j < gray.length; j++) {
      const o = j * 4, b = blur[o];
      const v = b >= 255 ? 255 : Math.min(255, gray[j] * 255 / (255 - b));
      out[o] = out[o + 1] = out[o + 2] = v; out[o + 3] = 255;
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
      a.href = u; a.download = 'sketch.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
