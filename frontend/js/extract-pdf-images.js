/* Extrair imagens do PDF — salva as imagens embutidas. Usa pdf.js. */
(function () {
  const file = document.getElementById('xpi-file');
  if (!file) return;
  const out = document.getElementById('xpi-out');
  const status = document.getElementById('xpi-status');

  if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = '../js/vendor/pdf.worker.min.js';

  function toCanvas(img) {
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const ctx = c.getContext('2d');
    if (img.bitmap) { ctx.drawImage(img.bitmap, 0, 0); return c; }
    const src = img.data; if (!src) return null;
    const id = ctx.createImageData(img.width, img.height); const d = id.data;
    const px = img.width * img.height;
    if (src.length >= px * 4) { d.set(src.subarray(0, px * 4)); }
    else if (src.length >= px * 3) { for (let i = 0, j = 0; i < px; i++, j += 3) { d[i * 4] = src[j]; d[i * 4 + 1] = src[j + 1]; d[i * 4 + 2] = src[j + 2]; d[i * 4 + 3] = 255; } }
    else { for (let i = 0; i < px; i++) { const v = src[i]; d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v; d[i * 4 + 3] = 255; } }
    ctx.putImageData(id, 0, 0); return c;
  }
  function getObj(page, name) {
    return new Promise((res) => { try { page.objs.get(name, res); } catch (e) { res(null); } });
  }

  file.addEventListener('change', async () => {
    const f = file.files && file.files[0]; if (!f) return;
    out.innerHTML = ''; status.textContent = '…';
    if (!window.pdfjsLib) { status.textContent = 'ライブラリを読み込めません'; return; }
    try {
      const data = new Uint8Array(await f.arrayBuffer());
      const pdf = await pdfjsLib.getDocument({ data: data }).promise;
      let n = 0;
      const OPS = pdfjsLib.OPS;
      for (let p = 1; p <= pdf.numPages; p++) {
        const page = await pdf.getPage(p);
        // renderiza para popular os objetos de imagem
        const vp = page.getViewport({ scale: 1 });
        const rc = document.createElement('canvas'); rc.width = Math.ceil(vp.width); rc.height = Math.ceil(vp.height);
        await page.render({ canvasContext: rc.getContext('2d'), viewport: vp }).promise;
        const ops = await page.getOperatorList();
        const names = [];
        for (let i = 0; i < ops.fnArray.length; i++) {
          if (ops.fnArray[i] === OPS.paintImageXObject || ops.fnArray[i] === OPS.paintJpegXObject) names.push(ops.argsArray[i][0]);
        }
        for (const name of [...new Set(names)]) {
          const img = await getObj(page, name);
          if (!img || !img.width) continue;
          const c = toCanvas(img); if (!c) continue;
          n++;
          const a = document.createElement('a');
          a.className = 'split-tile'; a.href = c.toDataURL('image/png');
          a.download = 'image-' + String(n).padStart(3, '0') + '.png'; a.title = '#' + n;
          const t = document.createElement('img'); t.src = a.href; a.appendChild(t);
          const span = document.createElement('span'); span.className = 'tile-label'; span.textContent = '#' + n; a.appendChild(span);
          out.appendChild(a);
        }
      }
      status.textContent = n > 0 ? String(n) : '画像が見つかりません';
    } catch (e) {
      status.textContent = '読み込めません';
    }
  });
})();
