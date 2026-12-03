/* Adicionar texto à imagem — posição, cor, contorno. Canvas, client-side. */
(function () {
  const file = document.getElementById('at-file');
  if (!file) return;
  const canvas = document.getElementById('at-canvas');
  const dl = document.getElementById('at-download');
  const txt = document.getElementById('at-text');
  const posSel = document.getElementById('at-pos');
  const size = document.getElementById('at-size');
  const sizeVal = document.getElementById('at-size-val');
  const col = document.getElementById('at-color');
  const outline = document.getElementById('at-outline');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const W = canvas.width = img.naturalWidth, H = canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const fs = Math.max(10, Math.round(W * (parseInt(size.value, 10) || 8) / 100));
    sizeVal.textContent = (parseInt(size.value, 10) || 8) + '%';
    ctx.font = 'bold ' + fs + 'px sans-serif';
    const pad = fs * 0.5;
    const [v, h] = posSel.value.split('-');
    let x, y;
    ctx.textAlign = h === 'left' ? 'left' : h === 'right' ? 'right' : 'center';
    ctx.textBaseline = v === 'top' ? 'top' : v === 'bottom' ? 'bottom' : 'middle';
    x = h === 'left' ? pad : h === 'right' ? W - pad : W / 2;
    y = v === 'top' ? pad : v === 'bottom' ? H - pad : H / 2;
    const t = txt.value || '';
    if (outline.checked) { ctx.lineWidth = Math.max(2, fs / 10); ctx.strokeStyle = '#000'; ctx.strokeText(t, x, y); }
    ctx.fillStyle = col.value; ctx.fillText(t, x, y);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  [txt, posSel, size, col, outline].forEach((e) => e.addEventListener('input', render));
  posSel.addEventListener('change', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'text-image.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
