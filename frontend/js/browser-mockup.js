/* Mockup de navegador — screenshot numa janela de browser. Canvas. */
(function () {
  const file = document.getElementById('bm-file');
  if (!file) return;
  const canvas = document.getElementById('bm-canvas');
  const dl = document.getElementById('bm-download');
  const bg = document.getElementById('bm-bg');
  const url = document.getElementById('bm-url');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const pad = Math.round(iw * 0.06);
    const bar = Math.round(Math.max(32, iw * 0.055));
    const rad = Math.round(iw * 0.018);
    const W = canvas.width = iw + pad * 2;
    const H = canvas.height = ih + bar + pad * 2;
    ctx.fillStyle = bg.value; ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = pad * 0.8; ctx.shadowOffsetY = pad * 0.25;
    ctx.beginPath(); ctx.roundRect(pad, pad, iw, ih + bar, rad); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.roundRect(pad, pad, iw, ih + bar, rad); ctx.clip();
    ctx.fillStyle = '#ededed'; ctx.fillRect(pad, pad, iw, bar);
    const cy = pad + bar / 2, dr = bar * 0.16;
    ['#ff5f57', '#febc2e', '#28c840'].forEach((col, k) => {
      ctx.fillStyle = col; ctx.beginPath();
      ctx.arc(pad + bar * 0.5 + k * dr * 2.6, cy, dr, 0, Math.PI * 2); ctx.fill();
    });
    const pillX = pad + bar * 2.2, pillW = iw - bar * 2.6;
    ctx.fillStyle = '#ffffff'; ctx.beginPath();
    ctx.roundRect(pillX, cy - bar * 0.28, pillW, bar * 0.56, bar * 0.28); ctx.fill();
    ctx.fillStyle = '#888'; ctx.font = (bar * 0.3) + 'px sans-serif'; ctx.textBaseline = 'middle';
    ctx.fillText(url.value || 'example.com', pillX + bar * 0.4, cy);
    ctx.drawImage(img, pad, pad + bar);
    ctx.restore();
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  bg.addEventListener('input', render);
  url.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'browser-mockup.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
