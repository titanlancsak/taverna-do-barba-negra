/* Gerador de favicon — PNGs, apple-touch, PWA e .ico de uma imagem. */
(function () {
  const file = document.getElementById('fv-file');
  if (!file) return;
  const out = document.getElementById('fv-out');
  const code = document.getElementById('fv-code');
  const copy = document.getElementById('fv-copy');
  const status = document.getElementById('fv-status');
  const SIZES = [16, 32, 48, 180, 192, 512];
  let img = null;

  function scaled(s) { const c = document.createElement('canvas'); c.width = s; c.height = s; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, s, s); return c; }
  function buildIco(pngBytes, size) {
    const h = new Uint8Array(22), dv = new DataView(h.buffer);
    dv.setUint16(2, 1, true); dv.setUint16(4, 1, true);
    h[6] = size; h[7] = size; dv.setUint16(10, 1, true); dv.setUint16(12, 32, true);
    dv.setUint32(14, pngBytes.length, true); dv.setUint32(18, 22, true);
    const o = new Uint8Array(22 + pngBytes.length); o.set(h, 0); o.set(pngBytes, 22); return o;
  }
  function render() {
    if (!img) return;
    out.innerHTML = '';
    SIZES.forEach((s) => {
      const c = scaled(s);
      const a = document.createElement('a');
      a.className = 'split-tile'; a.href = c.toDataURL('image/png');
      a.download = (s === 180 ? 'apple-touch-icon' : 'favicon-' + s + 'x' + s) + '.png'; a.title = s + 'px';
      const t = document.createElement('img'); t.src = a.href; a.appendChild(t);
      const span = document.createElement('span'); span.className = 'tile-label'; span.textContent = s + 'px'; a.appendChild(span);
      out.appendChild(a);
    });
    // .ico (32)
    scaled(32).toBlob(async (b) => {
      const ico = buildIco(new Uint8Array(await b.arrayBuffer()), 32);
      const url = URL.createObjectURL(new Blob([ico], { type: 'image/x-icon' }));
      const a = document.createElement('a'); a.className = 'split-tile'; a.href = url; a.download = 'favicon.ico'; a.title = 'ICO';
      const span = document.createElement('span'); span.className = 'tile-label'; span.textContent = '.ico'; a.appendChild(span);
      out.appendChild(a);
    }, 'image/png');
    code.value = '<link rel="icon" href="/favicon.ico" sizes="any">\n' +
      '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">\n' +
      '<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">\n' +
      '<link rel="apple-touch-icon" href="/apple-touch-icon.png">';
    copy.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  copy.addEventListener('click', () => { navigator.clipboard.writeText(code.value || '').then(() => { status.textContent = 'コピーしました'; }); });
})();
