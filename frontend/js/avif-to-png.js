/* AVIF→PNG converter. Canvas, client-side. */
(function () {
  const file = document.getElementById('a2p-file');
  if (!file) return;
  const canvas = document.getElementById('a2p-canvas');
  const dl = document.getElementById('a2p-download');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'converted.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
