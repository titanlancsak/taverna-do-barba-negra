/* Sprite sheet — empacota imagens num PNG + CSS + JSON. Client-side. */
(function () {
  const file = document.getElementById('spr-file');
  if (!file) return;
  const canvas = document.getElementById('spr-canvas');
  const dl = document.getElementById('spr-download');
  const out = document.getElementById('spr-out');
  const copy = document.getElementById('spr-copy');
  const status = document.getElementById('spr-status');
  const gapEl = document.getElementById('spr-gap');
  const gapV = document.getElementById('spr-gap-val');
  const ctx = canvas.getContext('2d');
  let items = [];

  function slug(s) { return s.replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase() || 'sprite'; }
  function render() {
    if (!items.length) return;
    const gap = parseInt(gapEl.value, 10) || 0;
    gapV.textContent = gap + 'px';
    const H = Math.max.apply(null, items.map((i) => i.img.naturalHeight));
    const W = items.reduce((s, i) => s + i.img.naturalWidth, 0) + gap * (items.length - 1);
    canvas.width = W; canvas.height = H;
    ctx.clearRect(0, 0, W, H);
    const meta = {};
    let x = 0;
    items.forEach((it) => {
      const w = it.img.naturalWidth, h = it.img.naturalHeight;
      ctx.drawImage(it.img, x, 0);
      meta[slug(it.name)] = { x: x, y: 0, w: w, h: h };
      x += w + gap;
    });
    let css = '.sprite { background: url(sprite.png) no-repeat; display: inline-block; }\n';
    Object.keys(meta).forEach((k) => {
      const m = meta[k];
      css += `.sprite-${k} { width: ${m.w}px; height: ${m.h}px; background-position: -${m.x}px -${m.y}px; }\n`;
    });
    out.value = css + '\n/* JSON */\n' + JSON.stringify(meta, null, 2);
    dl.disabled = false; copy.disabled = false;
  }
  file.addEventListener('change', () => {
    const fs = Array.from(file.files || []); if (!fs.length) return;
    items = []; let left = fs.length;
    fs.forEach((f, idx) => {
      const u = URL.createObjectURL(f); const im = new Image();
      im.onload = () => { URL.revokeObjectURL(u); items[idx] = { img: im, name: f.name }; if (--left === 0) render(); };
      im.src = u;
    });
  });
  gapEl.addEventListener('input', render);
  copy.addEventListener('click', () => { navigator.clipboard.writeText(out.value || '').then(() => { status.textContent = 'コピーしました'; }); });
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'sprite.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
