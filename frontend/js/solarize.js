/* Solarização — inverte os canais acima do limiar. Canvas, client-side. */
(function () {
  const file = document.getElementById('so-file');
  if (!file) return;
  const canvas = document.getElementById('so-canvas');
  const dl = document.getElementById('so-download');
  const th = document.getElementById('so-th');
  const thVal = document.getElementById('so-th-val');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const t = parseInt(th.value, 10) || 128;
    thVal.textContent = t;
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, canvas.width, canvas.height), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      p[i] = p[i] < t ? p[i] : 255 - p[i];
      p[i + 1] = p[i + 1] < t ? p[i + 1] : 255 - p[i + 1];
      p[i + 2] = p[i + 2] < t ? p[i + 2] : 255 - p[i + 2];
    }
    ctx.putImageData(d, 0, 0);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  th.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'solarize.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
