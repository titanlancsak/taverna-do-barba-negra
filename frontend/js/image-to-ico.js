/* PNG/JPG/SVG → .ico (PNG embutido). Canvas, client-side. */
(function () {
  const file = document.getElementById('ic-file');
  if (!file) return;
  const canvas = document.getElementById('ic-canvas');
  const dl = document.getElementById('ic-download');
  const sz = document.getElementById('ic-size');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const s = parseInt(sz.value, 10) || 64;
    canvas.width = s; canvas.height = s;
    ctx.clearRect(0, 0, s, s);
    ctx.drawImage(img, 0, 0, s, s);
    dl.disabled = false;
  }
  function buildIco(pngBytes, size) {
    const header = new Uint8Array(22);
    const dv = new DataView(header.buffer);
    dv.setUint16(0, 0, true);      // reserved
    dv.setUint16(2, 1, true);      // type = icon
    dv.setUint16(4, 1, true);      // count
    header[6] = size >= 256 ? 0 : size;   // width
    header[7] = size >= 256 ? 0 : size;   // height
    header[8] = 0;                 // colors
    header[9] = 0;                 // reserved
    dv.setUint16(10, 1, true);     // planes
    dv.setUint16(12, 32, true);    // bpp
    dv.setUint32(14, pngBytes.length, true); // size of png
    dv.setUint32(18, 22, true);    // offset
    const out = new Uint8Array(22 + pngBytes.length);
    out.set(header, 0); out.set(pngBytes, 22);
    return out;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  sz.addEventListener('change', render);
  dl.addEventListener('click', () => {
    canvas.toBlob(async (b) => {
      const buf = new Uint8Array(await b.arrayBuffer());
      const ico = buildIco(buf, canvas.width);
      const blob = new Blob([ico], { type: 'image/x-icon' });
      const u = URL.createObjectURL(blob); const a = document.createElement('a');
      a.href = u; a.download = 'favicon.ico'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
