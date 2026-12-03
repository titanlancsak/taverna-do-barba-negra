/* Rotacionar / espelhar imagem — canvas, client-side. */
(function () {
  const file = document.getElementById('ro-file');
  if (!file) return;
  const canvas = document.getElementById('ro-canvas');
  const dl = document.getElementById('ro-download');
  const ctx = canvas.getContext('2d');
  let img = null, angle = 0, flipH = false, flipV = false;

  function render() {
    if (!img) return;
    const swap = angle % 180 !== 0;
    const w = swap ? img.naturalHeight : img.naturalWidth;
    const h = swap ? img.naturalWidth : img.naturalHeight;
    canvas.width = w; canvas.height = h;
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(angle * Math.PI / 180);
    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
    ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
    ctx.restore();
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    angle = 0; flipH = flipV = false;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  document.getElementById('ro-left').addEventListener('click', () => { angle = (angle + 270) % 360; render(); });
  document.getElementById('ro-right').addEventListener('click', () => { angle = (angle + 90) % 360; render(); });
  document.getElementById('ro-fliph').addEventListener('click', () => { flipH = !flipH; render(); });
  document.getElementById('ro-flipv').addEventListener('click', () => { flipV = !flipV; render(); });
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'rotated.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
