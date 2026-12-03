/* Limiar preto e branco — corte ajustável. Canvas, client-side. */
(function () {
  const file = document.getElementById('tb-file');
  if (!file) return;
  const canvas = document.getElementById('tb-canvas');
  const dl = document.getElementById('tb-download');
  const th = document.getElementById('tb-th');
  const thVal = document.getElementById('tb-th-val');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const t = parseInt(th.value, 10) || 128;
    thVal.textContent = t;
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, canvas.width, canvas.height), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      const g = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2];
      const v = g >= t ? 255 : 0;
      p[i] = p[i + 1] = p[i + 2] = v;
    }
    ctx.putImageData(d, 0, 0);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  th.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'threshold.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
