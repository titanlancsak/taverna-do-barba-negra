/* Moldura de janela macOS — barra de título com semáforo. Canvas. */
(function () {
  const file = document.getElementById('mf-file');
  if (!file) return;
  const canvas = document.getElementById('mf-canvas');
  const dl = document.getElementById('mf-download');
  const bg = document.getElementById('mf-bg');
  const title = document.getElementById('mf-title');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const pad = Math.round(iw * 0.06);
    const bar = Math.round(Math.max(30, iw * 0.05));
    const rad = Math.round(iw * 0.018);
    const W = canvas.width = iw + pad * 2;
    const H = canvas.height = ih + bar + pad * 2;
    ctx.fillStyle = bg.value; ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = pad * 0.8; ctx.shadowOffsetY = pad * 0.25;
    ctx.beginPath(); ctx.roundRect(pad, pad, iw, ih + bar, rad); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.roundRect(pad, pad, iw, ih + bar, rad); ctx.clip();
    ctx.fillStyle = '#e8e8e8'; ctx.fillRect(pad, pad, iw, bar);
    const cy = pad + bar / 2, dr = bar * 0.17;
    ['#ff5f57', '#febc2e', '#28c840'].forEach((col, k) => {
      ctx.fillStyle = col; ctx.beginPath();
      ctx.arc(pad + bar * 0.5 + k * dr * 2.6, cy, dr, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = '#555'; ctx.font = (bar * 0.34) + 'px sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(title.value || '', pad + iw / 2, cy);
    ctx.textAlign = 'left';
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
  title.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'macos-window.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
