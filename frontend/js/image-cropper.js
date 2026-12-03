/* Recorte por proporção — corte centralizado. Canvas, client-side. */
(function () {
  const file = document.getElementById('cr-file');
  if (!file) return;
  const canvas = document.getElementById('cr-canvas');
  const dl = document.getElementById('cr-download');
  const ar = document.getElementById('cr-ratio');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    let cw = iw, ch = ih, sx = 0, sy = 0;
    if (ar.value !== 'free') {
      const [rw, rh] = ar.value.split(':').map(Number);
      const r = rw / rh;
      cw = iw; ch = iw / r;
      if (ch > ih) { ch = ih; cw = ih * r; }
      sx = (iw - cw) / 2; sy = (ih - ch) / 2;
    }
    canvas.width = Math.round(cw); canvas.height = Math.round(ch);
    ctx.drawImage(img, sx, sy, cw, ch, 0, 0, cw, ch);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  ar.addEventListener('change', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'cropped.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
