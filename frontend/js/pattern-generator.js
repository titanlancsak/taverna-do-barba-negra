/* Gerador de padrão — pontos/grade/listras/xadrez exportado como PNG. */
(function () {
  const canvas = document.getElementById('pt-canvas');
  if (!canvas) return;
  const dl = document.getElementById('pt-download');
  const kind = document.getElementById('pt-kind');
  const fg = document.getElementById('pt-fg');
  const bg = document.getElementById('pt-bg');
  const size = document.getElementById('pt-size');
  const sizeVal = document.getElementById('pt-size-val');
  const wEl = document.getElementById('pt-w');
  const hEl = document.getElementById('pt-h');
  const ctx = canvas.getContext('2d');

  function render() {
    const w = Math.max(1, parseInt(wEl.value, 10) || 600);
    const h = Math.max(1, parseInt(hEl.value, 10) || 400);
    const s = Math.max(4, parseInt(size.value, 10) || 24);
    sizeVal.textContent = s + 'px';
    canvas.width = w; canvas.height = h;
    ctx.fillStyle = bg.value; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = fg.value; ctx.strokeStyle = fg.value; ctx.lineWidth = Math.max(1, s / 12);
    const k = kind.value;
    if (k === 'dots') {
      for (let y = s / 2; y < h; y += s) for (let x = s / 2; x < w; x += s) { ctx.beginPath(); ctx.arc(x, y, s / 6, 0, Math.PI * 2); ctx.fill(); }
    } else if (k === 'grid') {
      for (let x = 0; x <= w; x += s) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y <= h; y += s) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    } else if (k === 'stripes') {
      for (let x = 0; x < w + h; x += s) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x - h, h); ctx.lineWidth = s / 2; ctx.stroke(); }
    } else { // checks
      for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) if (((x / s) + (y / s)) % 2 === 0) ctx.fillRect(x, y, s, s);
    }
    dl.disabled = false;
  }
  [kind, fg, bg, size, wEl, hEl].forEach((e) => e.addEventListener('input', render));
  kind.addEventListener('change', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'pattern.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
  render();
})();
