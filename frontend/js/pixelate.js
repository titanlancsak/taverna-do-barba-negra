/* Pixelizar imagem inteira — mosaico. Canvas, client-side. */
(function () {
  const file = document.getElementById('pix-file');
  if (!file) return;
  const canvas = document.getElementById('pix-canvas');
  const dl = document.getElementById('pix-download');
  const bs = document.getElementById('pix-size');
  const bsVal = document.getElementById('pix-size-val');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const block = Math.max(2, parseInt(bs.value, 10) || 10);
    bsVal.textContent = block + 'px';
    const w = canvas.width = img.naturalWidth, h = canvas.height = img.naturalHeight;
    const sw = Math.max(1, Math.round(w / block)), sh = Math.max(1, Math.round(h / block));
    const tmp = document.createElement('canvas'); tmp.width = sw; tmp.height = sh;
    tmp.getContext('2d').drawImage(img, 0, 0, sw, sh);
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(tmp, 0, 0, sw, sh, 0, 0, w, h);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  bs.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'pixelated.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
