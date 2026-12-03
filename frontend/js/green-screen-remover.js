/* Chroma key — remove fundo verde ou azul. Canvas, client-side. */
(function () {
  const file = document.getElementById('gr-file');
  if (!file) return;
  const canvas = document.getElementById('gr-canvas');
  const dl = document.getElementById('gr-download');
  const key = document.getElementById('gr-key');
  const thr = document.getElementById('gr-thr');
  const thrVal = document.getElementById('gr-thr-val');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const t = parseInt(thr.value, 10) || 0;
    thrVal.textContent = t;
    const green = key.value === 'green';
    const w = canvas.width = img.naturalWidth, h = canvas.height = img.naturalHeight;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, w, h), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      const r = p[i], g = p[i + 1], b = p[i + 2];
      const diff = green ? g - Math.max(r, b) : b - Math.max(r, g);
      if (diff > t) p[i + 3] = 0;
    }
    ctx.putImageData(d, 0, 0);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  key.addEventListener('change', render);
  thr.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'keyed.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
