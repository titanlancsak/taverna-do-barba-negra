/* Recorte circular — PNG transparente para avatares. Canvas, client-side. */
(function () {
  const file = document.getElementById('ci-file');
  if (!file) return;
  const canvas = document.getElementById('ci-canvas');
  const dl = document.getElementById('ci-download');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const s = Math.min(img.naturalWidth, img.naturalHeight);
    const sx = (img.naturalWidth - s) / 2, sy = (img.naturalHeight - s) / 2;
    canvas.width = s; canvas.height = s;
    ctx.clearRect(0, 0, s, s);
    ctx.save();
    ctx.beginPath();
    ctx.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(img, sx, sy, s, s, 0, 0, s, s);
    ctx.restore();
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
      a.href = u; a.download = 'circle.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
