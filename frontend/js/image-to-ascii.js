/* Imagem → ASCII art. Canvas de amostragem + texto. Client-side. */
(function () {
  const file = document.getElementById('as-file');
  if (!file) return;
  const out = document.getElementById('as-out');
  const cols = document.getElementById('as-cols');
  const colsVal = document.getElementById('as-cols-val');
  const copy = document.getElementById('as-copy');
  const status = document.getElementById('as-status');
  const RAMP = ' .:-=+*#%@';
  let img = null;

  function render() {
    if (!img) return;
    const c = Math.max(20, parseInt(cols.value, 10) || 80);
    colsVal.textContent = c;
    const rows = Math.max(1, Math.round(img.naturalHeight / img.naturalWidth * c * 0.5));
    const cv = document.createElement('canvas'); cv.width = c; cv.height = rows;
    const x = cv.getContext('2d'); x.drawImage(img, 0, 0, c, rows);
    const p = x.getImageData(0, 0, c, rows).data;
    let s = '';
    for (let y = 0; y < rows; y++) {
      for (let i = 0; i < c; i++) {
        const o = (y * c + i) * 4;
        const lum = (0.299 * p[o] + 0.587 * p[o + 1] + 0.114 * p[o + 2]) / 255;
        s += RAMP[Math.floor((1 - lum) * (RAMP.length - 1))];
      }
      s += '\n';
    }
    out.textContent = s;
    copy.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  cols.addEventListener('input', render);
  copy.addEventListener('click', () => {
    navigator.clipboard.writeText(out.textContent || '').then(() => { status.textContent = 'コピーしました'; });
  });
})();
