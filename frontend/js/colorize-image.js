/* Colorização — tinge a imagem inteira com uma cor. Canvas, client-side. */
(function () {
  const file = document.getElementById('cl-file');
  if (!file) return;
  const canvas = document.getElementById('cl-canvas');
  const dl = document.getElementById('cl-download');
  const col = document.getElementById('cl-color');
  const str = document.getElementById('cl-strength');
  const strVal = document.getElementById('cl-strength-val');
  const ctx = canvas.getContext('2d');
  let img = null;

  function hex(h) {
    return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  }
  function render() {
    if (!img) return;
    const [cr, cg, cb] = hex(col.value);
    const k = (parseInt(str.value, 10) || 0) / 100;
    strVal.textContent = (parseInt(str.value, 10) || 0) + '%';
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, canvas.width, canvas.height), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      const g = (0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]) / 255;
      const tr = cr * g, tg = cg * g, tb = cb * g;
      p[i] = p[i] + (tr - p[i]) * k;
      p[i + 1] = p[i + 1] + (tg - p[i + 1]) * k;
      p[i + 2] = p[i + 2] + (tb - p[i + 2]) * k;
    }
    ctx.putImageData(d, 0, 0);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  col.addEventListener('input', render);
  str.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'colorized.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
