/* Extrair assinatura — tinta escura como PNG transparente. Canvas. */
(function () {
  const file = document.getElementById('sg-file');
  if (!file) return;
  const canvas = document.getElementById('sg-canvas');
  const dl = document.getElementById('sg-download');
  const thr = document.getElementById('sg-thr');
  const thrVal = document.getElementById('sg-thr-val');
  const col = document.getElementById('sg-color');
  const ctx = canvas.getContext('2d');
  let img = null;

  function hex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function render() {
    if (!img) return;
    const t = parseInt(thr.value, 10) || 128;
    thrVal.textContent = t;
    const [ir, ig, ib] = hex(col.value);
    const w = canvas.width = img.naturalWidth, h = canvas.height = img.naturalHeight;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, w, h), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      const lum = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2];
      if (lum < t) { p[i] = ir; p[i + 1] = ig; p[i + 2] = ib; p[i + 3] = 255; }
      else { p[i + 3] = 0; }
    }
    ctx.putImageData(d, 0, 0);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  [thr, col].forEach((e) => e.addEventListener('input', render));
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'signature.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
