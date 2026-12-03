/* Otimizador de imagem — WebP com prévia de tamanho. Client-side. */
(function () {
  const file = document.getElementById('io-file');
  if (!file) return;
  const canvas = document.getElementById('io-canvas');
  const dl = document.getElementById('io-download');
  const q = document.getElementById('io-quality');
  const qVal = document.getElementById('io-quality-val');
  const info = document.getElementById('io-info');
  const ctx = canvas.getContext('2d');
  let img = null, origSize = 0;

  function fmt(n) { return n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(2) + ' MB'; }
  function render() {
    if (!img) return;
    const quality = (parseInt(q.value, 10) || 80) / 100;
    qVal.textContent = (parseInt(q.value, 10) || 80) + '%';
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    canvas.toBlob((b) => {
      if (dl._u) URL.revokeObjectURL(dl._u);
      dl._u = URL.createObjectURL(b);
      dl.href = dl._u; dl.download = 'optimized.webp';
      const pct = origSize ? Math.round((1 - b.size / origSize) * 100) : 0;
      info.textContent = fmt(origSize) + ' → ' + fmt(b.size) + (pct > 0 ? ' (−' + pct + '%)' : '');
    }, 'image/webp', quality);
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    origSize = f.size;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  q.addEventListener('input', render);
})();
