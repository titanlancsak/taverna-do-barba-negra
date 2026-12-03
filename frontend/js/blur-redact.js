/* Desfocar / tarjar regiões — arraste para ocultar rostos, nomes, números. */
(function () {
  const file = document.getElementById('rd-file');
  if (!file) return;
  const canvas = document.getElementById('rd-canvas');
  const dl = document.getElementById('rd-download');
  const mode = document.getElementById('rd-mode');
  const clear = document.getElementById('rd-clear');
  const ctx = canvas.getContext('2d');
  let img = null, rects = [], drag = null;

  function toImg(e) {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * canvas.width / r.width, y: (e.clientY - r.top) * canvas.height / r.height };
  }
  function applyRect(rx, ry, rw, rh, m) {
    rx = Math.round(rx); ry = Math.round(ry); rw = Math.round(rw); rh = Math.round(rh);
    if (rw < 1 || rh < 1) return;
    if (m === 'black') { ctx.fillStyle = '#000'; ctx.fillRect(rx, ry, rw, rh); return; }
    if (m === 'pixelate') {
      const bs = Math.max(4, Math.round(Math.min(rw, rh) / 8));
      const sw = Math.max(1, Math.round(rw / bs)), sh = Math.max(1, Math.round(rh / bs));
      const t = document.createElement('canvas'); t.width = sw; t.height = sh;
      t.getContext('2d').drawImage(canvas, rx, ry, rw, rh, 0, 0, sw, sh);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(t, 0, 0, sw, sh, rx, ry, rw, rh);
      ctx.imageSmoothingEnabled = true;
      return;
    }
    // blur
    const t = document.createElement('canvas'); t.width = canvas.width; t.height = canvas.height;
    const tx = t.getContext('2d');
    tx.filter = 'blur(' + Math.max(4, Math.round(Math.min(rw, rh) / 6)) + 'px)';
    tx.drawImage(canvas, 0, 0);
    ctx.drawImage(t, rx, ry, rw, rh, rx, ry, rw, rh);
  }
  function redraw(preview) {
    if (!img) return;
    ctx.drawImage(img, 0, 0);
    rects.forEach((r) => applyRect(r.x, r.y, r.w, r.h, r.m));
    if (preview) {
      ctx.strokeStyle = '#ff2d55'; ctx.lineWidth = Math.max(1, canvas.width / 300);
      ctx.strokeRect(preview.x, preview.y, preview.w, preview.h);
    }
    dl.disabled = rects.length === 0;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    rects = [];
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); canvas.width = img.naturalWidth; canvas.height = img.naturalHeight; redraw(); }; img.src = u;
  });
  canvas.addEventListener('pointerdown', (e) => { if (!img) return; drag = toImg(e); });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const p = toImg(e);
    redraw({ x: Math.min(drag.x, p.x), y: Math.min(drag.y, p.y), w: Math.abs(p.x - drag.x), h: Math.abs(p.y - drag.y) });
  });
  window.addEventListener('pointerup', (e) => {
    if (!drag) return;
    const p = toImg(e);
    const r = { x: Math.min(drag.x, p.x), y: Math.min(drag.y, p.y), w: Math.abs(p.x - drag.x), h: Math.abs(p.y - drag.y), m: mode.value };
    drag = null;
    if (r.w > 2 && r.h > 2) rects.push(r);
    redraw();
  });
  clear.addEventListener('click', () => { rects = []; redraw(); });
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'redacted.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
