/* Redimensionar em lote → ZIP. Usa zip-store.js. Client-side. */
(function () {
  const file = document.getElementById('br-file');
  if (!file) return;
  const run = document.getElementById('br-run');
  const status = document.getElementById('br-status');
  const maxW = document.getElementById('br-maxw');

  function loadAll(files) {
    return Promise.all(files.map((f) => new Promise((res) => {
      const u = URL.createObjectURL(f); const im = new Image();
      im.onload = () => { URL.revokeObjectURL(u); res({ img: im, name: f.name }); }; im.src = u;
    })));
  }
  function baseName(n) { return n.replace(/\.[^.]+$/, ''); }
  file.addEventListener('change', () => { run.disabled = !(file.files && file.files.length); status.textContent = ''; });
  run.addEventListener('click', async () => {
    const files = Array.from(file.files || []); if (!files.length) return;
    status.textContent = '…';
    const mw = Math.max(1, parseInt(maxW.value, 10) || 800);
    const imgs = await loadAll(files);
    const out = [];
    for (const it of imgs) {
      const scale = Math.min(1, mw / it.img.naturalWidth);
      const w = Math.round(it.img.naturalWidth * scale), h = Math.round(it.img.naturalHeight * scale);
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const cx = c.getContext('2d'); cx.imageSmoothingQuality = 'high';
      cx.drawImage(it.img, 0, 0, w, h);
      const blob = await new Promise((r) => c.toBlob(r, 'image/png'));
      out.push({ name: baseName(it.name) + '-' + w + 'x' + h + '.png', data: new Uint8Array(await blob.arrayBuffer()) });
    }
    const zip = window.makeZipBlob(out);
    const u = URL.createObjectURL(zip); const a = document.createElement('a');
    a.href = u; a.download = 'resized.zip'; a.click(); URL.revokeObjectURL(u);
    status.textContent = out.length + ' / ' + out.length;
  });
})();
