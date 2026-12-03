/* Rotacionar/espelhar em lote → ZIP. Usa zip-store.js. Client-side. */
(function () {
  const file = document.getElementById('brt-file');
  if (!file) return;
  const run = document.getElementById('brt-run');
  const status = document.getElementById('brt-status');
  const rot = document.getElementById('brt-rot');
  const flip = document.getElementById('brt-flip');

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
    const angle = parseInt(rot.value, 10) || 0;
    const fv = flip.value; // none / h / v
    const imgs = await loadAll(files);
    const out = [];
    for (const it of imgs) {
      const iw = it.img.naturalWidth, ih = it.img.naturalHeight;
      const swap = angle % 180 !== 0;
      const w = swap ? ih : iw, h = swap ? iw : ih;
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const x = c.getContext('2d');
      x.translate(w / 2, h / 2); x.rotate(angle * Math.PI / 180);
      x.scale(fv === 'h' ? -1 : 1, fv === 'v' ? -1 : 1);
      x.drawImage(it.img, -iw / 2, -ih / 2);
      const blob = await new Promise((r) => c.toBlob(r, 'image/png'));
      out.push({ name: baseName(it.name) + '.png', data: new Uint8Array(await blob.arrayBuffer()) });
    }
    const zip = window.makeZipBlob(out);
    const u = URL.createObjectURL(zip); const a = document.createElement('a');
    a.href = u; a.download = 'rotated.zip'; a.click(); URL.revokeObjectURL(u);
    status.textContent = out.length + ' / ' + out.length;
  });
})();
