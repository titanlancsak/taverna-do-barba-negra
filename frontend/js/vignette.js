/* Vinheta — escurece as bordas. Canvas, client-side. */
(function () {
  const file = document.getElementById('vg-file');
  if (!file) return;
  const canvas = document.getElementById('vg-canvas');
  const dl = document.getElementById('vg-download');
  const str = document.getElementById('vg-strength');
  const strVal = document.getElementById('vg-strength-val');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const k = (parseInt(str.value, 10) || 0) / 100;
    strVal.textContent = (parseInt(str.value, 10) || 0) + '%';
    const W = canvas.width = img.naturalWidth, H = canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, W, H), p = d.data;
    const cx = W / 2, cy = H / 2, maxD = Math.sqrt(cx * cx + cy * cy);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        const dist = Math.sqrt((x - cx) * (x - cx) + (y - cy) * (y - cy)) / maxD;
        const f = 1 - k * Math.pow(dist, 2);
        p[i] *= f; p[i + 1] *= f; p[i + 2] *= f;
      }
    }
    ctx.putImageData(d, 0, 0);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  str.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'vignette.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
