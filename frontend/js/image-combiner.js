/* Combinar imagens — lado a lado ou empilhadas. Canvas, client-side. */
(function () {
  const file = document.getElementById('cb-file');
  if (!file) return;
  const canvas = document.getElementById('cb-canvas');
  const dl = document.getElementById('cb-download');
  const dir = document.getElementById('cb-dir');
  const gap = document.getElementById('cb-gap');
  const gapVal = document.getElementById('cb-gap-val');
  const bg = document.getElementById('cb-bg');
  const ctx = canvas.getContext('2d');
  let imgs = [];

  function render() {
    if (!imgs.length) return;
    const g = parseInt(gap.value, 10) || 0;
    gapVal.textContent = g + 'px';
    const horiz = dir.value === 'h';
    let W, H;
    if (horiz) {
      W = imgs.reduce((s, im) => s + im.naturalWidth, 0) + g * (imgs.length - 1);
      H = Math.max.apply(null, imgs.map((im) => im.naturalHeight));
    } else {
      W = Math.max.apply(null, imgs.map((im) => im.naturalWidth));
      H = imgs.reduce((s, im) => s + im.naturalHeight, 0) + g * (imgs.length - 1);
    }
    canvas.width = W; canvas.height = H;
    ctx.fillStyle = bg.value; ctx.fillRect(0, 0, W, H);
    let cur = 0;
    imgs.forEach((im) => {
      if (horiz) { ctx.drawImage(im, cur, (H - im.naturalHeight) / 2); cur += im.naturalWidth + g; }
      else { ctx.drawImage(im, (W - im.naturalWidth) / 2, cur); cur += im.naturalHeight + g; }
    });
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const fs = Array.from(file.files || []); if (!fs.length) return;
    imgs = []; let left = fs.length;
    fs.forEach((f, idx) => {
      const u = URL.createObjectURL(f); const im = new Image();
      im.onload = () => { URL.revokeObjectURL(u); imgs[idx] = im; if (--left === 0) render(); };
      im.src = u;
    });
  });
  dir.addEventListener('change', render);
  gap.addEventListener('input', render);
  bg.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'combined.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
