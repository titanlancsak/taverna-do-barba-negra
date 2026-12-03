/* Editor de fotos — brilho, contraste, saturação e giro. Canvas. */
(function () {
  const file = document.getElementById('pd-file');
  if (!file) return;
  const canvas = document.getElementById('pd-canvas');
  const dl = document.getElementById('pd-download');
  const br = document.getElementById('pd-bright');
  const brV = document.getElementById('pd-bright-val');
  const co = document.getElementById('pd-contrast');
  const coV = document.getElementById('pd-contrast-val');
  const sa = document.getElementById('pd-sat');
  const saV = document.getElementById('pd-sat-val');
  const ctx = canvas.getContext('2d');
  let img = null, angle = 0;

  function render() {
    if (!img) return;
    brV.textContent = br.value + '%'; coV.textContent = co.value + '%'; saV.textContent = sa.value + '%';
    const swap = angle % 180 !== 0;
    const w = swap ? img.naturalHeight : img.naturalWidth;
    const h = swap ? img.naturalWidth : img.naturalHeight;
    canvas.width = w; canvas.height = h;
    ctx.filter = `brightness(${br.value}%) contrast(${co.value}%) saturate(${sa.value}%)`;
    ctx.save();
    ctx.translate(w / 2, h / 2); ctx.rotate(angle * Math.PI / 180);
    ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
    ctx.restore(); ctx.filter = 'none';
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    angle = 0;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  [br, co, sa].forEach((e) => e.addEventListener('input', render));
  document.getElementById('pd-rot').addEventListener('click', () => { angle = (angle + 90) % 360; render(); });
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'edited.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
