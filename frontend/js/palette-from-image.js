/* Paleta a partir de imagem — cores dominantes + CSS vars. Client-side. */
(function () {
  const file = document.getElementById('pf-file');
  if (!file) return;
  const sw = document.getElementById('pf-swatches');
  const out = document.getElementById('pf-out');
  const copy = document.getElementById('pf-copy');
  const status = document.getElementById('pf-status');
  let img = null;

  function hex2(n) { return n.toString(16).padStart(2, '0'); }
  function extract() {
    if (!img) return;
    const S = 100;
    const c = document.createElement('canvas'); c.width = S; c.height = S;
    const x = c.getContext('2d'); x.drawImage(img, 0, 0, S, S);
    const p = x.getImageData(0, 0, S, S).data;
    const map = new Map();
    for (let i = 0; i < p.length; i += 4) {
      if (p[i + 3] < 128) continue;
      const r = p[i] & 0xe0, g = p[i + 1] & 0xe0, b = p[i + 2] & 0xe0;
      const key = (r << 16) | (g << 8) | b;
      const e = map.get(key) || { n: 0, r: 0, g: 0, b: 0 };
      e.n++; e.r += p[i]; e.g += p[i + 1]; e.b += p[i + 2]; map.set(key, e);
    }
    const top = [...map.values()].sort((a, b) => b.n - a.n).slice(0, 6)
      .map((e) => '#' + hex2(Math.round(e.r / e.n)) + hex2(Math.round(e.g / e.n)) + hex2(Math.round(e.b / e.n)));
    sw.innerHTML = '';
    top.forEach((h) => { const d = document.createElement('div'); d.className = 'pf-chip'; d.style.background = h; d.title = h; sw.appendChild(d); });
    out.value = ':root {\n' + top.map((h, i) => '  --color-' + (i + 1) + ': ' + h + ';').join('\n') + '\n}';
    copy.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); extract(); }; img.src = u;
  });
  copy.addEventListener('click', () => {
    navigator.clipboard.writeText(out.value || '').then(() => { status.textContent = 'コピーしました'; });
  });
})();
