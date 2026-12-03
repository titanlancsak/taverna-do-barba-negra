/* Imagens → PDF — uma página por imagem (JPEG embutido). Client-side. */
(function () {
  const file = document.getElementById('ip-file');
  if (!file) return;
  const dl = document.getElementById('ip-download');
  const info = document.getElementById('ip-info');
  const q = document.getElementById('ip-quality');
  const qV = document.getElementById('ip-quality-val');
  let items = [];

  function buildPdf(pages) {
    const enc = new TextEncoder();
    const chunks = []; let offset = 0; const off = [];
    function put(d) { const u = typeof d === 'string' ? enc.encode(d) : d; chunks.push(u); offset += u.length; }
    function obj(n) { off[n] = offset; }
    put('%PDF-1.3\n');
    const N = pages.length, total = 2 + N * 3;
    obj(1); put('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    const kids = pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
    obj(2); put(`2 0 obj\n<< /Type /Pages /Kids [${kids}] /Count ${N} >>\nendobj\n`);
    pages.forEach((pg, i) => {
      const pageN = 3 + i * 3, imgN = 4 + i * 3, contN = 5 + i * 3;
      obj(pageN);
      put(`${pageN} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pg.w} ${pg.h}] /Resources << /XObject << /Im0 ${imgN} 0 R >> >> /Contents ${contN} 0 R >>\nendobj\n`);
      obj(imgN);
      put(`${imgN} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${pg.w} /Height ${pg.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${pg.jpeg.length} >>\nstream\n`);
      put(pg.jpeg); put('\nendstream\nendobj\n');
      const content = `q\n${pg.w} 0 0 ${pg.h} 0 0 cm\n/Im0 Do\nQ\n`;
      obj(contN);
      put(`${contN} 0 obj\n<< /Length ${content.length} >>\nstream\n${content}endstream\nendobj\n`);
    });
    const xo = offset;
    let xref = `xref\n0 ${total + 1}\n0000000000 65535 f \n`;
    for (let n = 1; n <= total; n++) xref += String(off[n]).padStart(10, '0') + ' 00000 n \n';
    put(xref);
    put(`trailer\n<< /Size ${total + 1} /Root 1 0 R >>\nstartxref\n${xo}\n%%EOF`);
    return new Blob(chunks, { type: 'application/pdf' });
  }

  file.addEventListener('change', () => {
    const fs = Array.from(file.files || []); if (!fs.length) return;
    items = []; let left = fs.length;
    fs.forEach((f, idx) => {
      const u = URL.createObjectURL(f); const im = new Image();
      im.onload = () => { URL.revokeObjectURL(u); items[idx] = im; if (--left === 0) { info.textContent = fs.length + ' / ' + fs.length; dl.disabled = false; } };
      im.src = u;
    });
  });
  q.addEventListener('input', () => { qV.textContent = q.value + '%'; });
  dl.addEventListener('click', async () => {
    if (!items.length) return;
    const quality = (parseInt(q.value, 10) || 85) / 100;
    const pages = [];
    for (const im of items) {
      const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0);
      const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', quality));
      pages.push({ jpeg: new Uint8Array(await blob.arrayBuffer()), w: c.width, h: c.height });
    }
    const pdf = buildPdf(pages);
    const u = URL.createObjectURL(pdf); const a = document.createElement('a');
    a.href = u; a.download = 'images.pdf'; a.click(); URL.revokeObjectURL(u);
  });
})();
