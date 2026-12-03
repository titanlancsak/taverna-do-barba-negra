/* Gerador de memes — texto em cima e embaixo, estilo Impact. Canvas. */
(function () {
  const file = document.getElementById('me-file');
  if (!file) return;
  const canvas = document.getElementById('me-canvas');
  const dl = document.getElementById('me-download');
  const top = document.getElementById('me-top');
  const bottom = document.getElementById('me-bottom');
  const ctx = canvas.getContext('2d');
  let img = null;

  function drawText(text, y, fs) {
    ctx.font = 'bold ' + fs + 'px Impact, "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = Math.max(2, fs / 14);
    ctx.strokeStyle = '#000'; ctx.fillStyle = '#fff';
    const t = (text || '').toUpperCase();
    ctx.strokeText(t, canvas.width / 2, y);
    ctx.fillText(t, canvas.width / 2, y);
  }
  function render() {
    if (!img) return;
    const w = canvas.width = img.naturalWidth, h = canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    const fs = Math.max(20, Math.round(w * 0.09));
    ctx.textBaseline = 'top'; drawText(top.value, fs * 0.2, fs);
    ctx.textBaseline = 'bottom'; drawText(bottom.value, h - fs * 0.2, fs);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  [top, bottom].forEach((e) => e.addEventListener('input', render));
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'meme.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
