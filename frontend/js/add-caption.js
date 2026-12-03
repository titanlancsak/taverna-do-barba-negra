/* Barra de legenda acima ou abaixo da imagem. Canvas, client-side. */
(function () {
  const file = document.getElementById('ac-file');
  if (!file) return;
  const canvas = document.getElementById('ac-canvas');
  const dl = document.getElementById('ac-download');
  const txt = document.getElementById('ac-text');
  const pos = document.getElementById('ac-pos');
  const bg = document.getElementById('ac-bg');
  const fg = document.getElementById('ac-fg');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const fontSize = Math.max(18, Math.round(iw * 0.05));
    const barH = Math.round(fontSize * 2.2);
    const W = canvas.width = iw, H = canvas.height = ih + barH;
    const top = pos.value === 'top';
    ctx.fillStyle = bg.value;
    ctx.fillRect(0, top ? 0 : ih, W, barH);
    ctx.drawImage(img, 0, top ? barH : 0);
    ctx.fillStyle = fg.value;
    ctx.font = 'bold ' + fontSize + 'px sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(txt.value || '', W / 2, top ? barH / 2 : ih + barH / 2);
    ctx.textAlign = 'left';
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  [txt, pos, bg, fg].forEach((e) => e.addEventListener('input', render));
  pos.addEventListener('change', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'captioned.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
