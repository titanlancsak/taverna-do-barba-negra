/* Moldura e borda — preenchimento, fundo e contorno. Canvas, client-side. */
(function () {
  const file = document.getElementById('ab-file');
  if (!file) return;
  const canvas = document.getElementById('ab-canvas');
  const dl = document.getElementById('ab-download');
  const pad = document.getElementById('ab-pad');
  const padVal = document.getElementById('ab-pad-val');
  const bg = document.getElementById('ab-bg');
  const bw = document.getElementById('ab-bw');
  const bwVal = document.getElementById('ab-bw-val');
  const bc = document.getElementById('ab-bc');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const p = parseInt(pad.value, 10) || 0;
    const b = parseInt(bw.value, 10) || 0;
    padVal.textContent = p + 'px'; bwVal.textContent = b + 'px';
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const w = canvas.width = iw + 2 * p, h = canvas.height = ih + 2 * p;
    ctx.fillStyle = bg.value; ctx.fillRect(0, 0, w, h);
    if (b > 0) {
      ctx.strokeStyle = bc.value; ctx.lineWidth = b;
      ctx.strokeRect(b / 2, b / 2, w - b, h - b);
    }
    ctx.drawImage(img, p, p);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  [pad, bg, bw, bc].forEach((e) => e.addEventListener('input', render));
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'bordered.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
