/* Conversor de formato de imagem, dirigido por data-* na casca.
   Substitui os 11 scripts de conversor quase idênticos (jpg-to-png, etc.).
   data-mime / data-ext / data-quality em <main data-fc>. Client-side. */
(function () {
  const file = document.getElementById('fc-file');
  if (!file) return;
  const canvas = document.getElementById('fc-canvas');
  const dl = document.getElementById('fc-download');
  const root = document.querySelector('[data-fc]');
  const mime = (root && root.getAttribute('data-mime')) || 'image/png';
  const ext = (root && root.getAttribute('data-ext')) || 'png';
  const q = root && root.hasAttribute('data-quality') ? parseFloat(root.getAttribute('data-quality')) : undefined;
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    if (mime === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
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
      a.href = u; a.download = 'converted.' + ext; a.click(); URL.revokeObjectURL(u);
    }, mime, q);
  });
})();
