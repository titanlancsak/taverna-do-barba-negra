/* Dividir imagem em grade de blocos. Canvas, client-side. */
(function () {
  const file = document.getElementById('is-file');
  if (!file) return;
  const canvas = document.getElementById('is-canvas');
  const cols = document.getElementById('is-cols');
  const rows = document.getElementById('is-rows');
  const split = document.getElementById('is-split');
  const out = document.getElementById('is-out');
  const ctx = canvas.getContext('2d');
  let img = null;

  function preview() {
    if (!img) return;
    const w = canvas.width = img.naturalWidth, h = canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const c = Math.max(1, parseInt(cols.value, 10) || 1), r = Math.max(1, parseInt(rows.value, 10) || 1);
    ctx.strokeStyle = 'rgba(255,0,0,0.8)'; ctx.lineWidth = Math.max(1, w / 400);
    for (let i = 1; i < c; i++) { ctx.beginPath(); ctx.moveTo(w * i / c, 0); ctx.lineTo(w * i / c, h); ctx.stroke(); }
    for (let j = 1; j < r; j++) { ctx.beginPath(); ctx.moveTo(0, h * j / r); ctx.lineTo(w, h * j / r); ctx.stroke(); }
    split.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    out.innerHTML = '';
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); preview(); }; img.src = u;
  });
  [cols, rows].forEach((e) => e.addEventListener('input', preview));
  split.addEventListener('click', () => {
    if (!img) return;
    out.innerHTML = '';
    const c = Math.max(1, parseInt(cols.value, 10) || 1), r = Math.max(1, parseInt(rows.value, 10) || 1);
    const tw = Math.floor(img.naturalWidth / c), th = Math.floor(img.naturalHeight / r);
    for (let j = 0; j < r; j++) {
      for (let i = 0; i < c; i++) {
        const t = document.createElement('canvas'); t.width = tw; t.height = th;
        t.getContext('2d').drawImage(img, i * tw, j * th, tw, th, 0, 0, tw, th);
        const a = document.createElement('a');
        a.className = 'split-tile';
        a.href = t.toDataURL('image/png');
        a.download = `tile-${j + 1}-${i + 1}.png`;
        a.title = `${j + 1}-${i + 1}`;
        const thumb = document.createElement('img'); thumb.src = a.href;
        a.appendChild(thumb);
        out.appendChild(a);
      }
    }
  });
})();
