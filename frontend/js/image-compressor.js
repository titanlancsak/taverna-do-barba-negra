/* Compressor de imagem — JPEG via canvas. Client-side. */
(function () {
  const file = document.getElementById('ic-file');
  if (!file) return;

  const quality = document.getElementById('ic-quality');
  const qVal = document.getElementById('ic-quality-val');
  const preview = document.getElementById('ic-preview');
  const origEl = document.getElementById('ic-orig');
  const compEl = document.getElementById('ic-comp');
  const dl = document.getElementById('ic-download');

  let img = null, origSize = 0, lastBlob = null;

  function human(b) {
    if (b < 1024) return b + ' B';
    if (b < 1048576) return (b / 1024).toFixed(1) + ' KB';
    return (b / 1048576).toFixed(2) + ' MB';
  }

  function compress() {
    if (!img) return;
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height); // fundo p/ PNG transparente
    ctx.drawImage(img, 0, 0);
    const q = parseFloat(quality.value);
    if (qVal) qVal.textContent = Math.round(q * 100) + '%';
    canvas.toBlob((blob) => {
      lastBlob = blob;
      compEl.textContent = human(blob.size) + (origSize ? ` (${Math.round(blob.size / origSize * 100)}%)` : '');
      preview.innerHTML = `<img src="${URL.createObjectURL(blob)}" alt="preview">`;
      dl.disabled = false;
    }, 'image/jpeg', q);
  }

  file.addEventListener('change', () => {
    const f = file.files && file.files[0];
    if (!f) return;
    origSize = f.size;
    origEl.textContent = human(f.size);
    img = new Image();
    img.onload = compress;
    img.src = URL.createObjectURL(f);
  });

  quality.addEventListener('input', compress);
  dl.addEventListener('click', () => {
    if (!lastBlob) return;
    const url = URL.createObjectURL(lastBlob);
    const a = document.createElement('a');
    a.href = url; a.download = 'compressed.jpg';
    a.click();
    URL.revokeObjectURL(url);
  });
})();
