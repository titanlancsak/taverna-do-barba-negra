/* Recortar em lote para uma proporção → ZIP. Usa zip-store.js. Client-side. */
(function () {
  const file = document.getElementById('bcr-file');
  if (!file) return;
  const run = document.getElementById('bcr-run');
  const status = document.getElementById('bcr-status');
  const ar = document.getElementById('bcr-ratio');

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
    const [rw, rh] = ar.value.split(':').map(Number);
    const r = rw / rh;
    const imgs = await loadAll(files);
    const out = [];
    for (const it of imgs) {
      const iw = it.img.naturalWidth, ih = it.img.naturalHeight;
      let cw = iw, ch = iw / r;
      if (ch > ih) { ch = ih; cw = ih * r; }
      const sx = (iw - cw) / 2, sy = (ih - ch) / 2;
      const c = document.createElement('canvas'); c.width = Math.round(cw); c.height = Math.round(ch);
      c.getContext('2d').drawImage(it.img, sx, sy, cw, ch, 0, 0, cw, ch);
      const blob = await new Promise((r2) => c.toBlob(r2, 'image/png'));
      out.push({ name: baseName(it.name) + '.png', data: new Uint8Array(await blob.arrayBuffer()) });
    }
    const zip = window.makeZipBlob(out);
    const u = URL.createObjectURL(zip); const a = document.createElement('a');
    a.href = u; a.download = 'cropped.zip'; a.click(); URL.revokeObjectURL(u);
    status.textContent = out.length + ' / ' + out.length;
  });
})();
