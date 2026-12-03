/* Desfoque de imagem — usa o filtro nativo do canvas. Client-side. */
(function () {
  const file = document.getElementById('bl-file');
  if (!file) return;
  const canvas = document.getElementById('bl-canvas');
  const dl = document.getElementById('bl-download');
  const rad = document.getElementById('bl-radius');
  const radVal = document.getElementById('bl-radius-val');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const r = parseInt(rad.value, 10) || 0;
    radVal.textContent = r + 'px';
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    ctx.filter = 'blur(' + r + 'px)';
    ctx.drawImage(img, 0, 0);
    ctx.filter = 'none';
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
      a.href = u; a.download = 'blurred.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
