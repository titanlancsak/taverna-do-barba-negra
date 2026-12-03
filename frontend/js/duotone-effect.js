/* Efeito duotone — sombras e luzes mapeadas a duas cores. Canvas. */
(function () {
  const file = document.getElementById('du-file');
  if (!file) return;
  const canvas = document.getElementById('du-canvas');
  const dl = document.getElementById('du-download');
  const c1 = document.getElementById('du-c1');
  const c2 = document.getElementById('du-c2');
  const ctx = canvas.getContext('2d');
  let img = null;

  function hex(h) {
    return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  }
  function render() {
    if (!img) return;
    const dark = hex(c1.value), light = hex(c2.value);
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, canvas.width, canvas.height), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      const t = (0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]) / 255;
      p[i] = dark[0] + (light[0] - dark[0]) * t;
      p[i + 1] = dark[1] + (light[1] - dark[1]) * t;
      p[i + 2] = dark[2] + (light[2] - dark[2]) * t;
    }
    ctx.putImageData(d, 0, 0);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  c1.addEventListener('input', render);
  c2.addEventListener('input', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'duotone.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
