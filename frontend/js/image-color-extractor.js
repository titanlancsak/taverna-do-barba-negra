/* Extrator de cores — amostra os pixels e mostra as cores dominantes. */
(function () {
  const file = document.getElementById('ie-file');
  if (!file) return;

  const preview = document.getElementById('ie-preview');
  const out = document.getElementById('ie-out');
  const statusEl = document.getElementById('ie-status');

  function hex(r, g, b) {
    return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
  }

  function extract(img) {
    const max = 64;
    const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h).data;

    const counts = {};
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 128) continue; // ignora transparente
      // quantiza para reduzir ruído (passo de 24)
      const r = Math.round(data[i] / 24) * 24;
      const g = Math.round(data[i + 1] / 24) * 24;
      const b = Math.round(data[i + 2] / 24) * 24;
      const key = r + ',' + g + ',' + b;
      counts[key] = (counts[key] || 0) + 1;
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([k]) => { const [r, g, b] = k.split(',').map(Number); return hex(Math.min(255, r), Math.min(255, g), Math.min(255, b)); });
  }

  file.addEventListener('change', () => {
    const f = file.files && file.files[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      preview.innerHTML = `<img src="${url}" alt="preview">`;
      const colors = extract(img);
      out.innerHTML = colors.map((c) =>
        `<button type="button" class="pal-swatch" data-hex="${c}" style="background:${c}"><span>${c}</span></button>`).join('');
      statusEl.className = 'tool-status';
      statusEl.textContent = '';
    };
    img.src = url;
  });

  out.addEventListener('click', (e) => {
    const sw = e.target.closest('.pal-swatch');
    if (!sw) return;
    navigator.clipboard.writeText(sw.dataset.hex).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });
})();
