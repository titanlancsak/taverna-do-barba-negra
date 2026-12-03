/* Converter em lote para um formato → ZIP. Usa zip-store.js. Client-side. */
(function () {
  const file = document.getElementById('bcv-file');
  if (!file) return;
  const run = document.getElementById('bcv-run');
  const status = document.getElementById('bcv-status');
  const fmt = document.getElementById('bcv-fmt');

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
    const ext = fmt.value, mime = ext === 'jpg' ? 'image/jpeg' : ext === 'webp' ? 'image/webp' : 'image/png';
    const imgs = await loadAll(files);
    const out = [];
    for (const it of imgs) {
      const c = document.createElement('canvas'); c.width = it.img.naturalWidth; c.height = it.img.naturalHeight;
      const x = c.getContext('2d');
      if (mime === 'image/jpeg') { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); }
      x.drawImage(it.img, 0, 0);
      const blob = await new Promise((r) => c.toBlob(r, mime, 0.92));
      out.push({ name: baseName(it.name) + '.' + ext, data: new Uint8Array(await blob.arrayBuffer()) });
    }
    const zip = window.makeZipBlob(out);
    const u = URL.createObjectURL(zip); const a = document.createElement('a');
    a.href = u; a.download = 'converted.zip'; a.click(); URL.revokeObjectURL(u);
    status.textContent = out.length + ' / ' + out.length;
  });
})();
