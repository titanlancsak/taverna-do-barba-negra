/* Marca d'água de texto repetida sobre a imagem. Canvas, client-side. */
(function () {
  const file = document.getElementById('wm-file');
  if (!file) return;
  const canvas = document.getElementById('wm-canvas');
  const dl = document.getElementById('wm-download');
  const txt = document.getElementById('wm-text');
  const size = document.getElementById('wm-size');
  const sizeVal = document.getElementById('wm-size-val');
  const op = document.getElementById('wm-opacity');
  const opVal = document.getElementById('wm-opacity-val');
  const col = document.getElementById('wm-color');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const w = canvas.width = img.naturalWidth, h = canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const fs = Math.max(10, parseInt(size.value, 10) || 24);
    const alpha = (parseInt(op.value, 10) || 0) / 100;
    sizeVal.textContent = fs + 'px'; opVal.textContent = (parseInt(op.value, 10) || 0) + '%';
    const text = txt.value || '';
    if (!text) { dl.disabled = false; return; }
    ctx.save();
    ctx.globalAlpha = alpha; ctx.fillStyle = col.value;
    ctx.font = 'bold ' + fs + 'px sans-serif';
    ctx.textBaseline = 'middle';
    const tw = ctx.measureText(text).width;
    const stepX = tw + fs * 3, stepY = fs * 4;
    ctx.translate(w / 2, h / 2); ctx.rotate(-Math.PI / 6); ctx.translate(-w / 2, -h / 2);
    for (let y = -h; y < h * 2; y += stepY) {
      for (let x = -w; x < w * 2; x += stepX) {
        ctx.fillText(text, x, y);
      }
    }
    ctx.restore();
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  [txt, size, op, col].forEach((e) => e.addEventListener('input', render));
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'watermarked.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
