/* Contact sheet — grade de miniaturas com legendas. Canvas, client-side. */
(function () {
  const file = document.getElementById('cs-file');
  if (!file) return;
  const canvas = document.getElementById('cs-canvas');
  const dl = document.getElementById('cs-download');
  const colsEl = document.getElementById('cs-cols');
  const capEl = document.getElementById('cs-caption');
  const bg = document.getElementById('cs-bg');
  const ctx = canvas.getContext('2d');
  let items = [];

  function render() {
    if (!items.length) return;
    const cols = Math.max(1, parseInt(colsEl.value, 10) || 3);
    const cell = 240, gap = 12;
    const cap = capEl.checked ? 26 : 0;
    const rows = Math.ceil(items.length / cols);
    const W = canvas.width = cols * cell + (cols + 1) * gap;
    const H = canvas.height = rows * (cell + cap) + (rows + 1) * gap;
    ctx.fillStyle = bg.value; ctx.fillRect(0, 0, W, H);
    ctx.imageSmoothingQuality = 'high';
    items.forEach((it, i) => {
      const r = Math.floor(i / cols), c = i % cols;
      const x = gap + c * (cell + gap), y = gap + r * (cell + cap + gap);
      const s = Math.min(cell / it.img.naturalWidth, cell / it.img.naturalHeight);
      const dw = it.img.naturalWidth * s, dh = it.img.naturalHeight * s;
      ctx.drawImage(it.img, x + (cell - dw) / 2, y + (cell - dh) / 2, dw, dh);
      if (cap) {
        ctx.fillStyle = '#888'; ctx.font = '13px sans-serif'; ctx.textAlign = 'center';
        let name = it.name; if (name.length > 24) name = name.slice(0, 22) + '…';
        ctx.fillText(name, x + cell / 2, y + cell + 17); ctx.textAlign = 'left';
      }
    });
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const fs = Array.from(file.files || []); if (!fs.length) return;
    items = []; let left = fs.length;
    fs.forEach((f, idx) => {
      const u = URL.createObjectURL(f); const im = new Image();
      im.onload = () => { URL.revokeObjectURL(u); items[idx] = { img: im, name: f.name }; if (--left === 0) render(); };
      im.src = u;
    });
  });
  [colsEl, capEl, bg].forEach((e) => e.addEventListener('input', render));
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'contact-sheet.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
