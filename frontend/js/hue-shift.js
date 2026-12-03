/* Deslocamento de matiz — rotação de tom preservando luminância. Canvas. */
(function () {
  const file = document.getElementById('hu-file');
  if (!file) return;
  const canvas = document.getElementById('hu-canvas');
  const dl = document.getElementById('hu-download');
  const deg = document.getElementById('hu-deg');
  const degVal = document.getElementById('hu-deg-val');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const a = (parseInt(deg.value, 10) || 0) * Math.PI / 180;
    degVal.textContent = (parseInt(deg.value, 10) || 0) + '°';
    const c = Math.cos(a), s = Math.sin(a);
    const m = [
      0.213 + c * 0.787 - s * 0.213, 0.715 - c * 0.715 - s * 0.715, 0.072 - c * 0.072 + s * 0.928,
      0.213 - c * 0.213 + s * 0.143, 0.715 + c * 0.285 + s * 0.140, 0.072 - c * 0.072 - s * 0.283,
      0.213 - c * 0.213 - s * 0.787, 0.715 - c * 0.715 + s * 0.715, 0.072 + c * 0.928 + s * 0.072,
    ];
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, canvas.width, canvas.height), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      const r = p[i], g = p[i + 1], b = p[i + 2];
      p[i] = Math.max(0, Math.min(255, r * m[0] + g * m[1] + b * m[2]));
      p[i + 1] = Math.max(0, Math.min(255, r * m[3] + g * m[4] + b * m[5]));
      p[i + 2] = Math.max(0, Math.min(255, r * m[6] + g * m[7] + b * m[8]));
    }
    ctx.putImageData(d, 0, 0);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  deg.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'hue-shift.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
