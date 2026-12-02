/* Gerador de imagem placeholder (PNG/JPG/WebP/SVG). Client-side. */
(function () {
  const wEl = document.getElementById('pi-w');
  if (!wEl) return;
  const hEl = document.getElementById('pi-h');
  const bg = document.getElementById('pi-bg');
  const fg = document.getElementById('pi-fg');
  const fmt = document.getElementById('pi-fmt');
  const txt = document.getElementById('pi-text');
  const canvas = document.getElementById('pi-canvas');
  const dl = document.getElementById('pi-download');

  function label(W, H) { return txt.value || `${W}×${H}`; }

  function draw() {
    const W = Math.max(1, parseInt(wEl.value, 10) || 300);
    const H = Math.max(1, parseInt(hEl.value, 10) || 150);
    const fontSize = Math.max(12, Math.min(W, H) / 6);
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = bg.value; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = fg.value; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `bold ${fontSize}px sans-serif`;
    ctx.fillText(label(W, H), W / 2, H / 2);

    if (dl._u) { URL.revokeObjectURL(dl._u); dl._u = null; }
    if (fmt.value === 'svg') {
      const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}'><rect width='100%' height='100%' fill='${bg.value}'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='${fg.value}' font-family='sans-serif' font-weight='bold' font-size='${fontSize}'>${label(W, H)}</text></svg>`;
      dl._u = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
      dl.href = dl._u; dl.download = 'placeholder.svg';
      return;
    }
    const type = fmt.value === 'jpg' ? 'image/jpeg' : fmt.value === 'webp' ? 'image/webp' : 'image/png';
    canvas.toBlob((b) => {
      dl._u = URL.createObjectURL(b);
      dl.href = dl._u; dl.download = `placeholder.${fmt.value}`;
    }, type);
  }
  [wEl, hEl, bg, fg, fmt, txt].forEach((e) => e.addEventListener('input', draw));
  draw();
})();
