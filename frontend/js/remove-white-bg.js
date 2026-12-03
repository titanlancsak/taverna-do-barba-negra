/* Remover fundo branco — pixels claros viram transparentes. Canvas. */
(function () {
  const file = document.getElementById('rw-file');
  if (!file) return;
  const canvas = document.getElementById('rw-canvas');
  const dl = document.getElementById('rw-download');
  const tol = document.getElementById('rw-tol');
  const tolVal = document.getElementById('rw-tol-val');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const t = parseInt(tol.value, 10) || 0;
    tolVal.textContent = t;
    const thr = 255 - t;
    const w = canvas.width = img.naturalWidth, h = canvas.height = img.naturalHeight;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, w, h), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      if (p[i] >= thr && p[i + 1] >= thr && p[i + 2] >= thr) p[i + 3] = 0;
    }
    ctx.putImageData(d, 0, 0);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  tol.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'transparent.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
