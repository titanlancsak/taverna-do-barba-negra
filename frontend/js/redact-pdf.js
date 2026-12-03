/* Redação segura de PDF — rasteriza, tarja e achata (texto removido de verdade).
   pdf.js para renderizar + pdf-lib para reconstruir. Client-side. */
(function () {
  const file = document.getElementById('red-file');
  if (!file) return;
  const pagesWrap = document.getElementById('red-pages');
  const resetBtn = document.getElementById('red-reset');
  const exportBtn = document.getElementById('red-export');
  const status = document.getElementById('red-status');
  if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = '../js/vendor/pdf.worker.min.js';
  let pages = []; // {canvas, ctx, base, rects, drag}

  function redraw(p, preview) {
    p.ctx.putImageData(p.base, 0, 0);
    p.ctx.fillStyle = '#000';
    p.rects.forEach((r) => p.ctx.fillRect(r.x, r.y, r.w, r.h));
    if (preview) { p.ctx.strokeStyle = '#ff2d55'; p.ctx.lineWidth = 2; p.ctx.strokeRect(preview.x, preview.y, preview.w, preview.h); }
  }
  function toImg(p, e) {
    const r = p.canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * p.canvas.width / r.width, y: (e.clientY - r.top) * p.canvas.height / r.height };
  }
  function wire(p) {
    p.canvas.addEventListener('pointerdown', (e) => { p.drag = toImg(p, e); });
    p.canvas.addEventListener('pointermove', (e) => {
      if (!p.drag) return; const q = toImg(p, e);
      redraw(p, { x: Math.min(p.drag.x, q.x), y: Math.min(p.drag.y, q.y), w: Math.abs(q.x - p.drag.x), h: Math.abs(q.y - p.drag.y) });
    });
    window.addEventListener('pointerup', (e) => {
      if (!p.drag) return; const q = toImg(p, e);
      const rect = { x: Math.min(p.drag.x, q.x), y: Math.min(p.drag.y, q.y), w: Math.abs(q.x - p.drag.x), h: Math.abs(q.y - p.drag.y) };
      p.drag = null;
      if (rect.w > 3 && rect.h > 3) p.rects.push(rect);
      redraw(p);
    });
  }
  file.addEventListener('change', async () => {
    const f = file.files && file.files[0]; if (!f) return;
    if (!window.pdfjsLib) { status.textContent = 'ライブラリを読み込めません'; return; }
    status.textContent = '…'; pagesWrap.innerHTML = ''; pages = [];
    try {
      const data = new Uint8Array(await f.arrayBuffer());
      const pdf = await pdfjsLib.getDocument({ data }).promise;
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const vp = page.getViewport({ scale: 1.5 });
        const c = document.createElement('canvas'); c.width = Math.ceil(vp.width); c.height = Math.ceil(vp.height);
        c.className = 'redact-canvas tool-canvas';
        const ctx = c.getContext('2d');
        await page.render({ canvasContext: ctx, viewport: vp }).promise;
        const p = { canvas: c, ctx, base: ctx.getImageData(0, 0, c.width, c.height), rects: [], drag: null };
        wire(p); pages.push(p); pagesWrap.appendChild(c);
      }
      resetBtn.disabled = false; exportBtn.disabled = false; status.textContent = '';
    } catch (e) { status.textContent = '読み込めません'; }
  });
  resetBtn.addEventListener('click', () => { pages.forEach((p) => { p.rects = []; redraw(p); }); });
  exportBtn.addEventListener('click', async () => {
    if (!pages.length || typeof PDFLib === 'undefined') { status.textContent = 'ライブラリを読み込めません'; return; }
    status.textContent = '…'; exportBtn.classList.add('is-busy');
    try {
      const doc = await PDFLib.PDFDocument.create();
      for (const p of pages) {
        redraw(p, null);
        const blob = await new Promise((r) => p.canvas.toBlob(r, 'image/jpeg', 0.9));
        const img = await doc.embedJpg(new Uint8Array(await blob.arrayBuffer()));
        const pg = doc.addPage([p.canvas.width, p.canvas.height]);
        pg.drawImage(img, { x: 0, y: 0, width: p.canvas.width, height: p.canvas.height });
      }
      const out = await doc.save();
      const blob = new Blob([out], { type: 'application/pdf' });
      const u = URL.createObjectURL(blob); const a = document.createElement('a');
      a.href = u; a.download = 'redacted.pdf'; a.click(); URL.revokeObjectURL(u);
      status.textContent = '';
    } catch (e) { status.textContent = '処理に失敗しました'; }
    exportBtn.classList.remove('is-busy');
  });
})();
