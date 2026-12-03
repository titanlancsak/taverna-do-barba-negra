/* Filtros de imagem — looks de cinema. Canvas via ctx.filter. */
(function () {
  const file = document.getElementById('fil-file');
  if (!file) return;
  const canvas = document.getElementById('fil-canvas');
  const dl = document.getElementById('fil-download');
  const sel = document.getElementById('fil-preset');
  const ctx = canvas.getContext('2d');
  let img = null;
  const PRESETS = {
    none: 'none',
    Noir: 'grayscale(100%) contrast(125%) brightness(92%)',
    Warm: 'sepia(30%) saturate(135%) brightness(105%)',
    Matte: 'contrast(88%) brightness(106%) saturate(82%)',
    Cool: 'hue-rotate(-12deg) saturate(112%) brightness(102%)',
    Vivid: 'saturate(155%) contrast(112%)',
    Fade: 'contrast(84%) brightness(112%) saturate(78%)',
    Mono: 'grayscale(100%) brightness(105%)',
  };

  function render() {
    if (!img) return;
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    ctx.filter = PRESETS[sel.value] || 'none';
    ctx.drawImage(img, 0, 0);
    ctx.filter = 'none';
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  sel.addEventListener('change', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'filtered.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
