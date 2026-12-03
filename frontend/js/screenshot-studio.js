/* Screenshot studio — fundo, sombra e cantos ao redor da imagem. Canvas. */
(function () {
  const file = document.getElementById('ss-file');
  if (!file) return;
  const canvas = document.getElementById('ss-canvas');
  const dl = document.getElementById('ss-download');
  const pad = document.getElementById('ss-pad');
  const padV = document.getElementById('ss-pad-val');
  const c1 = document.getElementById('ss-c1');
  const c2 = document.getElementById('ss-c2');
  const rad = document.getElementById('ss-radius');
  const radV = document.getElementById('ss-radius-val');
  const shadow = document.getElementById('ss-shadow');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const p = parseInt(pad.value, 10) || 0;
    const r = parseInt(rad.value, 10) || 0;
    padV.textContent = p + 'px'; radV.textContent = r + 'px';
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const W = canvas.width = iw + p * 2, H = canvas.height = ih + p * 2;
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, c1.value); g.addColorStop(1, c2.value);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save();
    if (shadow.checked) { ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = p * 0.6; ctx.shadowOffsetY = p * 0.2; }
    ctx.beginPath(); ctx.roundRect(p, p, iw, ih, r); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.roundRect(p, p, iw, ih, r); ctx.clip();
    ctx.drawImage(img, p, p);
    ctx.restore();
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  [pad, c1, c2, rad, shadow].forEach((e) => e.addEventListener('input', render));
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'screenshot.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
