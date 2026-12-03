/* Processador em lote — redimensiona, converte e comprime → ZIP. */
(function () {
  const file = document.getElementById('bip-file');
  if (!file) return;
  const run = document.getElementById('bip-run');
  const status = document.getElementById('bip-status');
  const maxW = document.getElementById('bip-maxw');
  const fmt = document.getElementById('bip-fmt');
  const q = document.getElementById('bip-quality');
  const qV = document.getElementById('bip-quality-val');

  function loadAll(files) {
    return Promise.all(files.map((f) => new Promise((res) => {
      const u = URL.createObjectURL(f); const im = new Image();
      im.onload = () => { URL.revokeObjectURL(u); res({ img: im, name: f.name }); }; im.src = u;
    })));
  }
  function baseName(n) { return n.replace(/\.[^.]+$/, ''); }
  q.addEventListener('input', () => { qV.textContent = q.value + '%'; });
  file.addEventListener('change', () => { run.disabled = !(file.files && file.files.length); status.textContent = ''; });
  run.addEventListener('click', async () => {
    const files = Array.from(file.files || []); if (!files.length) return;
    status.textContent = '…';
    const mw = Math.max(1, parseInt(maxW.value, 10) || 1200);
    const quality = (parseInt(q.value, 10) || 80) / 100;
    const ext = fmt.value, mime = ext === 'jpg' ? 'image/jpeg' : ext === 'webp' ? 'image/webp' : 'image/png';
    const imgs = await loadAll(files);
    const out = [];
    for (const it of imgs) {
      const scale = Math.min(1, mw / it.img.naturalWidth);
      const w = Math.round(it.img.naturalWidth * scale), h = Math.round(it.img.naturalHeight * scale);
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
      if (mime === 'image/jpeg') { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); }
      x.drawImage(it.img, 0, 0, w, h);
      const blob = await new Promise((r) => c.toBlob(r, mime, quality));
      out.push({ name: baseName(it.name) + '.' + ext, data: new Uint8Array(await blob.arrayBuffer()) });
    }
    const zip = window.makeZipBlob(out);
    const u = URL.createObjectURL(zip); const a = document.createElement('a');
    a.href = u; a.download = 'processed.zip'; a.click(); URL.revokeObjectURL(u);
    status.textContent = out.length + ' / ' + out.length;
  });
})();
