/* Granulado de filme — adiciona ruído analógico. Canvas, client-side. */
(function () {
  const file = document.getElementById('fg-file');
  if (!file) return;
  const canvas = document.getElementById('fg-canvas');
  const dl = document.getElementById('fg-download');
  const amt = document.getElementById('fg-amount');
  const amtVal = document.getElementById('fg-amount-val');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const a = parseInt(amt.value, 10) || 0;
    amtVal.textContent = a + '%';
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, canvas.width, canvas.height), p = d.data;
    const scale = a * 1.28;
    for (let i = 0; i < p.length; i += 4) {
      const n = (Math.random() - 0.5) * scale;
      p[i] = Math.max(0, Math.min(255, p[i] + n));
      p[i + 1] = Math.max(0, Math.min(255, p[i + 1] + n));
      p[i + 2] = Math.max(0, Math.min(255, p[i + 2] + n));
    }
    ctx.putImageData(d, 0, 0);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  amt.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'film-grain.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
