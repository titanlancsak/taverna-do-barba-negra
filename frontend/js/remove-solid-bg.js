/* Remover fundo sólido — cor dos cantos vira transparente. Canvas. */
(function () {
  const file = document.getElementById('rs-file');
  if (!file) return;
  const canvas = document.getElementById('rs-canvas');
  const dl = document.getElementById('rs-download');
  const tol = document.getElementById('rs-tol');
  const tolVal = document.getElementById('rs-tol-val');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const t = parseInt(tol.value, 10) || 0;
    tolVal.textContent = t;
    const w = canvas.width = img.naturalWidth, h = canvas.height = img.naturalHeight;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, w, h), p = d.data;
    const corners = [0, (w - 1) * 4, (h - 1) * w * 4, ((h - 1) * w + (w - 1)) * 4];
    let kr = 0, kg = 0, kb = 0;
    corners.forEach((o) => { kr += p[o]; kg += p[o + 1]; kb += p[o + 2]; });
    kr /= 4; kg /= 4; kb /= 4;
    const t2 = t * t * 3;
    for (let i = 0; i < p.length; i += 4) {
      const dr = p[i] - kr, dg = p[i + 1] - kg, db = p[i + 2] - kb;
      if (dr * dr + dg * dg + db * db <= t2) p[i + 3] = 0;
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
