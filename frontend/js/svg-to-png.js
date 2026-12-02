/* SVG → PNG — rasteriza o SVG na largura escolhida. Client-side (canvas). */
(function () {
  const inp = document.getElementById('sp-input');
  if (!inp) return;
  const wEl = document.getElementById('sp-w');
  const canvas = document.getElementById('sp-canvas');
  const dl = document.getElementById('sp-download');
  const statusEl = document.getElementById('sp-status');

  function render() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const svg = inp.value.trim();
    if (!svg) { statusEl.className = 'tool-status error'; statusEl.textContent = 'SVGを入力してください'; return; }
    const W = parseInt(wEl.value, 10) || 512;
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const ratio = (img.height && img.width) ? img.height / img.width : 1;
      canvas.width = W;
      canvas.height = Math.max(1, Math.round(W * ratio));
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((b) => {
        if (dl._u) URL.revokeObjectURL(dl._u);
        dl._u = URL.createObjectURL(b);
        dl.href = dl._u; dl.download = `image-${W}.png`; dl.style.display = 'inline-block';
      });
      statusEl.textContent = '変換しました';
    };
    img.onerror = () => { URL.revokeObjectURL(url); statusEl.className = 'tool-status error'; statusEl.textContent = 'SVGを読み込めません'; };
    img.src = url;
  }
  document.getElementById('sp-render').addEventListener('click', render);
})();
