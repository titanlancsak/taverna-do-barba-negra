/* Mockup de laptop — screenshot na tela de um notebook. Canvas. */
(function () {
  const file = document.getElementById('lm-file');
  if (!file) return;
  const canvas = document.getElementById('lm-canvas');
  const dl = document.getElementById('lm-download');
  const bg = document.getElementById('lm-bg');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const bezel = Math.round(iw * 0.03) + 8;
    const screenW = iw + bezel * 2, screenH = ih + bezel * 2;
    const baseH = Math.round(screenH * 0.06);
    const baseExtra = Math.round(screenW * 0.12);
    const W = canvas.width = screenW + baseExtra, H = canvas.height = screenH + baseH + 20;
    ctx.fillStyle = bg.value; ctx.fillRect(0, 0, W, H);
    const sx = (W - screenW) / 2;
    // moldura da tela
    ctx.fillStyle = '#111317';
    ctx.beginPath(); ctx.roundRect(sx, 10, screenW, screenH, 14); ctx.fill();
    // tela
    ctx.save(); ctx.beginPath(); ctx.rect(sx + bezel, 10 + bezel, iw, ih); ctx.clip();
    ctx.drawImage(img, sx + bezel, 10 + bezel); ctx.restore();
    // base / teclado
    const by = 10 + screenH;
    ctx.fillStyle = '#c3c7cf';
    ctx.beginPath(); ctx.roundRect((W - (screenW + baseExtra)) / 2, by, screenW + baseExtra, baseH, [4, 4, 10, 10]); ctx.fill();
    // entalhe do touchpad
    ctx.fillStyle = '#a7abb4';
    ctx.beginPath(); ctx.roundRect(W / 2 - baseExtra * 0.4, by, baseExtra * 0.8, baseH * 0.5, [0, 0, 6, 6]); ctx.fill();
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  bg.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'laptop-mockup.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
