/* Social image maker — fundo, foto e título para posts de qualquer plataforma. */
(function () {
  const sizeEl = document.getElementById('sm-size');
  if (!sizeEl) return;
  const c1 = document.getElementById('sm-c1');
  const c2 = document.getElementById('sm-c2');
  const photo = document.getElementById('sm-photo');
  const headline = document.getElementById('sm-headline');
  const fg = document.getElementById('sm-fg');
  const canvas = document.getElementById('sm-canvas');
  const dl = document.getElementById('sm-download');
  const ctx = canvas.getContext('2d');
  let img = null;

  function wrap(text, maxW, font) {
    ctx.font = font;
    const words = text.split(/\s+/); const lines = []; let cur = '';
    for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
    if (cur) lines.push(cur);
    return lines;
  }
  function render() {
    const [W, H] = sizeEl.value.split('x').map(Number);
    canvas.width = W; canvas.height = H;
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, c1.value); g.addColorStop(1, c2.value);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (img) {
      ctx.imageSmoothingQuality = 'high';
      const s = Math.max(W / img.naturalWidth, H / img.naturalHeight);
      ctx.drawImage(img, (W - img.naturalWidth * s) / 2, (H - img.naturalHeight * s) / 2, img.naturalWidth * s, img.naturalHeight * s);
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H);
    }
    const text = (headline.value || '').trim();
    if (text) {
      const fs = Math.round(W * 0.08);
      const font = 'bold ' + fs + 'px sans-serif';
      const lines = wrap(text, W * 0.82, font);
      ctx.font = font; ctx.fillStyle = fg.value; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const lh = fs * 1.2; const startY = H / 2 - (lines.length - 1) * lh / 2;
      lines.forEach((ln, i) => ctx.fillText(ln, W / 2, startY + i * lh));
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    }
    dl.disabled = false;
  }
  photo.addEventListener('change', () => {
    const f = photo.files && photo.files[0]; if (!f) { img = null; render(); return; }
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  [sizeEl, c1, c2, headline, fg].forEach((e) => e.addEventListener('input', render));
  sizeEl.addEventListener('change', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'social-image.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
  render();
})();
