/* Moldura de janela Windows — barra de título com botões. Canvas. */
(function () {
  const file = document.getElementById('wf-file');
  if (!file) return;
  const canvas = document.getElementById('wf-canvas');
  const dl = document.getElementById('wf-download');
  const bg = document.getElementById('wf-bg');
  const title = document.getElementById('wf-title');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const pad = Math.round(iw * 0.06);
    const bar = Math.round(Math.max(30, iw * 0.05));
    const W = canvas.width = iw + pad * 2, H = canvas.height = ih + bar + pad * 2;
    ctx.fillStyle = bg.value; ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = pad * 0.8; ctx.shadowOffsetY = pad * 0.25;
    ctx.fillStyle = '#fff'; ctx.fillRect(pad, pad, iw, ih + bar);
    ctx.restore();
    ctx.fillStyle = '#f3f3f3'; ctx.fillRect(pad, pad, iw, bar);
    ctx.fillStyle = '#333'; ctx.font = (bar * 0.34) + 'px "Segoe UI", sans-serif'; ctx.textBaseline = 'middle';
    ctx.fillText(title.value || '', pad + bar * 0.4, pad + bar / 2);
    // botões min / max / close (direita)
    const by = pad + bar / 2, bw = bar * 0.5, step = bar * 0.95;
    const x0 = pad + iw - step;
    ctx.strokeStyle = '#555'; ctx.lineWidth = Math.max(1, bar * 0.03);
    ctx.beginPath(); ctx.moveTo(x0 - bw / 2, by); ctx.lineTo(x0 + bw / 2, by); ctx.stroke(); // min
    const x1 = x0 - step; ctx.strokeRect(x1 - bw / 2, by - bw / 2, bw, bw); // max
    const x2 = x0 + step; // close
    ctx.beginPath(); ctx.moveTo(x2 - bw / 2, by - bw / 2); ctx.lineTo(x2 + bw / 2, by + bw / 2);
    ctx.moveTo(x2 + bw / 2, by - bw / 2); ctx.lineTo(x2 - bw / 2, by + bw / 2); ctx.stroke();
    ctx.drawImage(img, pad, pad + bar);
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
      a.href = u; a.download = 'windows-window.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
