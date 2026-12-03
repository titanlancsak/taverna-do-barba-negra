/* Gerador de ícones de app — todos os tamanhos iOS/Android de uma imagem. */
(function () {
  const file = document.getElementById('ai-file');
  if (!file) return;
  const out = document.getElementById('ai-out');
  const SIZES = [16, 20, 29, 40, 48, 58, 60, 72, 76, 80, 87, 120, 152, 167, 180, 192, 512, 1024];
  let img = null;

  function render() {
    if (!img) return;
    out.innerHTML = '';
    SIZES.forEach((s) => {
      const c = document.createElement('canvas'); c.width = s; c.height = s;
      const cx = c.getContext('2d'); cx.imageSmoothingQuality = 'high';
      cx.drawImage(img, 0, 0, s, s);
      const a = document.createElement('a');
      a.className = 'split-tile'; a.href = c.toDataURL('image/png');
      a.download = `icon-${s}x${s}.png`; a.title = s + '×' + s;
      const t = document.createElement('img'); t.src = a.href; a.appendChild(t);
      const span = document.createElement('span'); span.className = 'tile-label'; span.textContent = s + 'px'; a.appendChild(span);
      out.appendChild(a);
    });
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
})();
