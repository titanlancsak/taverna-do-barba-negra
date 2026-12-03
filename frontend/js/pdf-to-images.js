/* PDF → imagens — rasteriza páginas em PNG. Usa pdf.js. Client-side. */
(function () {
  const file = document.getElementById('p2i-file');
  if (!file) return;
  const out = document.getElementById('p2i-out');
  const status = document.getElementById('p2i-status');
  const dpi = document.getElementById('p2i-dpi');

  if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = '../js/vendor/pdf.worker.min.js';

  file.addEventListener('change', async () => {
    const f = file.files && file.files[0]; if (!f) return;
    out.innerHTML = ''; status.textContent = '…';
    if (!window.pdfjsLib) { status.textContent = 'ライブラリを読み込めません'; return; }
    try {
      const data = new Uint8Array(await f.arrayBuffer());
      const pdf = await pdfjsLib.getDocument({ data: data }).promise;
      const scale = (parseInt(dpi.value, 10) || 150) / 72;
      for (let p = 1; p <= pdf.numPages; p++) {
        const page = await pdf.getPage(p);
        const vp = page.getViewport({ scale: scale });
        const c = document.createElement('canvas'); c.width = Math.ceil(vp.width); c.height = Math.ceil(vp.height);
        await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
        const a = document.createElement('a');
        a.className = 'split-tile'; a.href = c.toDataURL('image/png');
        a.download = 'page-' + String(p).padStart(3, '0') + '.png'; a.title = 'p.' + p;
        const t = document.createElement('img'); t.src = a.href; a.appendChild(t);
        const span = document.createElement('span'); span.className = 'tile-label'; span.textContent = 'p.' + p; a.appendChild(span);
        out.appendChild(a);
      }
      status.textContent = pdf.numPages + ' / ' + pdf.numPages;
    } catch (e) {
      status.textContent = '読み込めません';
    }
  });
})();
