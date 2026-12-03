/* Cantos arredondados — PNG transparente. Canvas, client-side. */
(function () {
  const file = document.getElementById('rc-file');
  if (!file) return;
  const canvas = document.getElementById('rc-canvas');
  const dl = document.getElementById('rc-download');
  const rad = document.getElementById('rc-radius');
  const radVal = document.getElementById('rc-radius-val');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const w = canvas.width = img.naturalWidth, h = canvas.height = img.naturalHeight;
    const pct = parseInt(rad.value, 10) || 0;
    radVal.textContent = pct + '%';
    const r = Math.min(w, h) / 2 * (pct / 100);
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(r, 0);
    ctx.arcTo(w, 0, w, h, r);
    ctx.arcTo(w, h, 0, h, r);
    ctx.arcTo(0, h, 0, 0, r);
    ctx.arcTo(0, 0, w, 0, r);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(img, 0, 0);
    ctx.restore();
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  rad.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'rounded.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
