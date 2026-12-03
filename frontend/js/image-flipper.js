/* Espelhar imagem na horizontal ou vertical. Canvas, client-side. */
(function () {
  const file = document.getElementById('fl-file');
  if (!file) return;
  const canvas = document.getElementById('fl-canvas');
  const dl = document.getElementById('fl-download');
  const dir = document.getElementById('fl-dir');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const w = canvas.width = img.naturalWidth, h = canvas.height = img.naturalHeight;
    const horiz = dir.value === 'h';
    ctx.save();
    ctx.translate(horiz ? w : 0, horiz ? 0 : h);
    ctx.scale(horiz ? -1 : 1, horiz ? 1 : -1);
    ctx.drawImage(img, 0, 0);
    ctx.restore();
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  dir.addEventListener('change', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'flipped.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
