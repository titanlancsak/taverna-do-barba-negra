/* Redimensionador de imagem — canvas, download client-side. */
(function () {
  const file = document.getElementById('ir-file');
  if (!file) return;

  const wEl = document.getElementById('ir-w');
  const hEl = document.getElementById('ir-h');
  const keep = document.getElementById('ir-keep');
  const preview = document.getElementById('ir-preview');
  const dl = document.getElementById('ir-download');

  let img = null, natW = 0, natH = 0;

  file.addEventListener('change', () => {
    const f = file.files && file.files[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    img = new Image();
    img.onload = () => {
      natW = img.naturalWidth; natH = img.naturalHeight;
      wEl.value = natW; hEl.value = natH;
      preview.innerHTML = '';
      preview.appendChild(img);
      dl.disabled = false;
    };
    img.src = url;
  });

  wEl.addEventListener('input', () => {
    if (keep.checked && natW) hEl.value = Math.max(1, Math.round(wEl.value * natH / natW));
  });
  hEl.addEventListener('input', () => {
    if (keep.checked && natH) wEl.value = Math.max(1, Math.round(hEl.value * natW / natH));
  });

  dl.addEventListener('click', () => {
    if (!img) return;
    const w = Math.max(1, parseInt(wEl.value, 10) || natW);
    const h = Math.max(1, parseInt(hEl.value, 10) || natH);
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    canvas.getContext('2d').drawImage(img, 0, 0, w, h);
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `resized-${w}x${h}.png`;
      a.click();
      URL.revokeObjectURL(url);
    }, 'image/png');
  });
})();
