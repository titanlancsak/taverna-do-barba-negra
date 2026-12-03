/* Redimensionador social — ajusta uma foto a um tamanho de plataforma.
   <main data-sr data-w="1080" data-h="1080" [data-safe="0.9"]>. Sem data-w/h usa inputs. */
(function () {
  const root = document.querySelector('[data-sr]');
  if (!root) return;
  const file = document.getElementById('sr-file');
  const fit = document.getElementById('sr-fit');
  const bg = document.getElementById('sr-bg');
  const canvas = document.getElementById('sr-canvas');
  const dl = document.getElementById('sr-download');
  const wEl = document.getElementById('sr-w');
  const hEl = document.getElementById('sr-h');
  const ctx = canvas.getContext('2d');
  const fixedW = parseInt(root.getAttribute('data-w'), 10) || 0;
  const fixedH = parseInt(root.getAttribute('data-h'), 10) || 0;
  const safe = parseFloat(root.getAttribute('data-safe')) || 0;
  let img = null;

  function dims() {
    if (fixedW && fixedH) return [fixedW, fixedH];
    return [Math.max(1, parseInt(wEl.value, 10) || 1080), Math.max(1, parseInt(hEl.value, 10) || 1080)];
  }
  function draw(guide) {
    const [W, H] = dims();
    canvas.width = W; canvas.height = H;
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = bg.value; ctx.fillRect(0, 0, W, H);
    if (img) {
      const cover = fit.value !== 'contain';
      const s = cover ? Math.max(W / img.naturalWidth, H / img.naturalHeight) : Math.min(W / img.naturalWidth, H / img.naturalHeight);
      const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
      ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
    }
    if (guide && safe) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.setLineDash([Math.max(4, W / 120), Math.max(4, W / 120)]);
      ctx.lineWidth = Math.max(2, W / 400);
      const iw = W * safe, ih = H * safe;
      ctx.strokeRect((W - iw) / 2, (H - ih) / 2, iw, ih);
      ctx.restore();
    }
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); draw(true); }; img.src = u;
  });
  [fit, bg, wEl, hEl].forEach((e) => e && e.addEventListener('input', () => draw(true)));
  fit && fit.addEventListener('change', () => draw(true));
  dl.addEventListener('click', () => {
    draw(false);
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      const [W, H] = dims(); a.href = u; a.download = 'social-' + W + 'x' + H + '.png'; a.click(); URL.revokeObjectURL(u);
      draw(true);
    }, 'image/png');
  });
  draw(true);
})();
