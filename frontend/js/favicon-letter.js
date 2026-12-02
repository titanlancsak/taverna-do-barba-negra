/* Favicon a partir de uma letra, iniciais ou emoji. Client-side (canvas → PNG). */
(function () {
  const txt = document.getElementById('fv-text');
  if (!txt) return;
  const bg = document.getElementById('fv-bg');
  const fg = document.getElementById('fv-fg');
  const shape = document.getElementById('fv-shape');
  const sizeSel = document.getElementById('fv-size');
  const canvas = document.getElementById('fv-canvas');
  const dl = document.getElementById('fv-download');

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function draw() {
    const S = parseInt(sizeSel.value, 10) || 256;
    canvas.width = S; canvas.height = S;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, S, S);
    ctx.fillStyle = bg.value;
    if (shape.value === 'circle') { ctx.beginPath(); ctx.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2); ctx.fill(); }
    else if (shape.value === 'rounded') { roundRect(ctx, 0, 0, S, S, S * 0.2); ctx.fill(); }
    else ctx.fillRect(0, 0, S, S);

    const chars = [...(txt.value || 'A')].slice(0, 2);
    const str = chars.join('');
    ctx.fillStyle = fg.value;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `bold ${S * (str.length > 1 ? 0.44 : 0.6)}px sans-serif`;
    ctx.fillText(str, S / 2, S / 2 + S * 0.04);

    if (dl._u) URL.revokeObjectURL(dl._u);
    canvas.toBlob((b) => {
      dl._u = URL.createObjectURL(b);
      dl.href = dl._u; dl.download = `favicon-${S}.png`;
    });
  }
  [txt, bg, fg, shape, sizeSel].forEach((e) => e.addEventListener('input', draw));
  draw();
})();
