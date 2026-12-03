/* Correção de gama — ajusta meios-tons. Canvas, client-side. */
(function () {
  const file = document.getElementById('ga-file');
  if (!file) return;
  const canvas = document.getElementById('ga-canvas');
  const dl = document.getElementById('ga-download');
  const gm = document.getElementById('ga-gamma');
  const gmVal = document.getElementById('ga-gamma-val');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const gamma = Math.max(0.1, (parseInt(gm.value, 10) || 100) / 100);
    gmVal.textContent = gamma.toFixed(2);
    const lut = new Uint8ClampedArray(256);
    for (let i = 0; i < 256; i++) lut[i] = 255 * Math.pow(i / 255, 1 / gamma);
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, canvas.width, canvas.height), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      p[i] = lut[p[i]]; p[i + 1] = lut[p[i + 1]]; p[i + 2] = lut[p[i + 2]];
    }
    ctx.putImageData(d, 0, 0);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  gm.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'gamma.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
