/* Profile picture maker — avatar quadrado ou redondo de qualquer foto. */
(function () {
  const file = document.getElementById('pp-file');
  if (!file) return;
  const shape = document.getElementById('pp-shape');
  const bg = document.getElementById('pp-bg');
  const zoom = document.getElementById('pp-zoom');
  const zoomVal = document.getElementById('pp-zoom-val');
  const canvas = document.getElementById('pp-canvas');
  const dl = document.getElementById('pp-download');
  const ctx = canvas.getContext('2d');
  const SIZE = 512;
  let img = null;

  function render() {
    const z = (parseInt(zoom.value, 10) || 100) / 100;
    zoomVal.textContent = (parseInt(zoom.value, 10) || 100) + '%';
    canvas.width = SIZE; canvas.height = SIZE;
    ctx.clearRect(0, 0, SIZE, SIZE);
    ctx.save();
    if (shape.value === 'circle') { ctx.beginPath(); ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2, 0, Math.PI * 2); ctx.clip(); }
    ctx.fillStyle = bg.value; ctx.fillRect(0, 0, SIZE, SIZE);
    if (img) {
      ctx.imageSmoothingQuality = 'high';
      const base = Math.max(SIZE / img.naturalWidth, SIZE / img.naturalHeight) * z;
      const dw = img.naturalWidth * base, dh = img.naturalHeight * base;
      ctx.drawImage(img, (SIZE - dw) / 2, (SIZE - dh) / 2, dw, dh);
    }
    ctx.restore();
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  [shape, bg, zoom].forEach((e) => e.addEventListener('input', render));
  shape.addEventListener('change', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'avatar.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
  render();
})();
